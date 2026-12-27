/* ==========================================================
   ELEVGUIDEN – MATEMATIK ÅRSKURS 6
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: taluppfattning-och-tals-anvandning === */
/* === OMRÅDE: taluppfattning-och-tals-anvandning (matematik åk 6) === */
/* Delat skrivs med / som i Lektionsguidens lektioner för åk 4–6 (till exempel 8,4 / 3). */
/* Ränder på det som är färgat, så att det syns även utan färg. Mönstret ligger i samma figur. */
var RANDER = '<defs><pattern id="randig" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" style="fill:var(--n-terracotta-soft);fill-opacity:.35"/><line x1="0" y1="0" x2="0" y2="5" stroke="currentColor" stroke-width="2.4"/></pattern></defs>';
(function(){

/* ---------- Hjälpfunktioner ---------- */
const NEG_INSTR = 'Skriv svaret som ett tal. Minustecken skriver du med -.';
/* Singular eller plural: pl(1, 'hel', 'hela') -> 1 hel */
const pl = (n, en, fler) => `${n} ${n === 1 ? en : fler}`;
const NAMN = ['Amira','Elias','Noah','Sara','Liam','Hiba','Omar','Maja','Leo','Nora','Lova','Kim','Adam','Lea','Sami','Mira'];
const tvaNamn = () => { const s = shuffle(NAMN); return [s[0], s[1]]; };
const r1 = x => Math.round(x*10)/10;
const r2 = x => Math.round(x*100)/100;
/* Två decimaler med komma: 18.5 -> 18,50 */
const D2 = x => x.toFixed(2).replace('.', ',');
/* Kronor med två decimaler när det behövs: 1850 öre -> 18,50 */
const KR = ore => ore % 100 === 0 ? numSp(ore/100) : D2(ore/100);
/* Miniräknarens display: punkt som decimaltecken, högst 8 siffror */
const disp = x => String(parseFloat(x.toPrecision(8)));
const decs = n => n === 0 ? 'inga decimaler' : pl(n, 'decimal', 'decimaler');
const lcm = (a,b) => a*b/gcd(a,b);
const DNAMN = { 2:'halvor', 3:'tredjedelar', 4:'fjärdedelar', 5:'femtedelar', 6:'sjättedelar', 8:'åttondelar', 10:'tiondelar' };
const DSTEG = { 2:'halvsteg', 3:'tredjedelssteg', 4:'fjärdedelssteg', 5:'femtedelssteg', 6:'sjättedelssteg', 10:'tiondelssteg' };
/* Täljare som inte har någon gemensam delare med nämnaren */
const relPrim = (lo, hi, d, inteMult = true) => { const a = []; for (let n = lo; n <= hi; n++) if (gcd(n, d) === 1 && (!inteMult || n % d)) a.push(n); return a; };
const blandad = (n, d) => n % d ? (n < d ? `${n}/${d}` : `${Math.floor(n/d)} ${n % d}/${d}`) : `${n/d}`;
const helaText = w => pl(w, 'hel', 'hela');

/* Figurer */
/* Tallinje för bråk: från 'fran' och W hela framåt, varje hel delad i d delar. Bara hela tal står utskrivna.
   prickar: [{ i: streck nummer från början, lbl: bokstav eller '' }] */
function tallinjeBrak(W, d, prickar = [], fran = 0){
  const n = W*d, x0 = 18, x1 = 282, X = i => x0 + i*(x1 - x0)/n;
  let t = '';
  for (let i = 0; i <= n; i++) {
    const hel = i % d === 0;
    t += `<line x1="${X(i)}" y1="${hel ? 30 : 35}" x2="${X(i)}" y2="${hel ? 54 : 49}" stroke="currentColor" stroke-width="${hel ? 2.5 : 1.5}"/>`;
    if (hel) t += `<text x="${X(i)}" y="72" text-anchor="middle">${fran + i/d}</text>`;
  }
  let besk = '';
  for (const p of prickar) {
    t += `<circle cx="${X(p.i)}" cy="42" r="6" style="fill:var(--n-terracotta)"/>`;
    if (p.lbl) t += `<text x="${X(p.i)}" y="20" text-anchor="middle" font-weight="bold">${p.lbl}</text>`;
    besk += ` ${p.lbl ? `Bokstaven ${p.lbl} och en prick` : 'En prick'} står vid streck nummer ${p.i} efter ${fran}.`;
  }
  return `<svg viewBox="0 0 300 82" role="img" aria-label="En tallinje från ${fran} till ${fran + W}. Varje hel är delad i ${d} lika delar. Bara de hela talen är utskrivna.${besk}"><line x1="8" y1="42" x2="292" y2="42" stroke="currentColor" stroke-width="2"/>${t}</svg>`;
}
/* Hundraruta där a kolumner och b rader korsas. Bara rutorna där de korsas är färgade. */
function hundrarutaKors(a, b){
  let t = '';
  for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) {
    const fyll = c < a && r >= 10 - b;
    t += `<rect x="${40 + c*14}" y="${5 + r*14}" width="14" height="14" stroke="currentColor" stroke-width="1" ${fyll ? 'style="fill:url(#randig)"' : 'fill="none"'}/>`;
  }
  t += `<line x1="40" y1="152" x2="${40 + a*14}" y2="152" stroke="currentColor" stroke-width="2.5"/><text x="${40 + a*7}" y="170" text-anchor="middle">${fmt(a/10)}</text>`;
  t += `<line x1="32" y1="${145 - b*14}" x2="32" y2="145" stroke="currentColor" stroke-width="2.5"/><text x="26" y="${149 - b*7}" text-anchor="end">${fmt(b/10)}</text>`;
  return `<svg viewBox="0 0 190 178" role="img" aria-label="En hundraruta med 10 gånger 10 små rutor. Hela rutan är 1. Längs nederkanten är ${fmt(a/10)} markerat och längs vänsterkanten ${fmt(b/10)}. Där de korsas är rutorna färgade.">${RANDER}${t}</svg>`;
}
/* Streck för hela och prickar för tiondelar */
function streckPrickar(hela, tiond){
  let t = '';
  for (let i = 0; i < hela; i++) t += `<line x1="${16 + i*16}" y1="10" x2="${16 + i*16}" y2="60" stroke="currentColor" stroke-width="3"/>`;
  const x0 = 30 + hela*16;
  for (let i = 0; i < tiond; i++) t += `<circle cx="${x0 + (i % 5)*16}" cy="${i < 5 ? 25 : 45}" r="5" style="fill:var(--n-terracotta)"/>`;
  return `<svg viewBox="0 0 ${Math.max(120, x0 + 90)} 70" role="img" aria-label="${pl(hela, 'streck', 'streck')} för hela och ${pl(tiond, 'prick', 'prickar')} för tiondelar.">${t}</svg>`;
}
/* Procentstapel: hela stapeln är N och 100 %, delad i 'delar' lika delar, 'farg' delar färgade */
function procentStapel(N, delar, farg){
  const w = 260 / delar;
  let t = `<text x="140" y="16" text-anchor="middle">${numSp(N)} = 100 %</text>`;
  for (let j = 0; j < delar; j++) t += `<rect x="${10 + j*w}" y="26" width="${w}" height="34" stroke="currentColor" stroke-width="1.5" ${j < farg ? 'style="fill:var(--n-terracotta-soft)"' : 'fill="none"'}/>`;
  return `<svg viewBox="0 0 280 70" role="img" aria-label="En stapel som är ${numSp(N)}, alltså 100 %. Den är delad i ${delar} lika delar och ${pl(farg, 'del', 'delar')} är färgad${farg === 1 ? '' : 'e'}.">${t}</svg>`;
}

/* ---------- Del 1: Bråk på tallinjen (matematik-ak6-brak-pa-tallinjen) ---------- */
const B = {
  /* Spår 1 */
  lasAv(){ const d = pick([3,4,5]), k = pick(relPrim(1, 2*d - 1, d));
    return fracQ({ instr:'Skriv svaret som ett bråk, till exempel 5/4.', prompt:`Varje hel är delad i ${d} lika delar. Vilket bråk står vid pricken?`, answer:{ n:k, d },
      figure:tallinjeBrak(2, d, [{ i:k, lbl:'' }]),
      hints:['Hur många lika delar är varje hel delad i? Det blir nämnaren.',`Räkna stegen från 0 till pricken. Varje steg är 1/${d}. Börja inte räkna på nollan.`],
      solution:`Varje hel har ${d} delar, så nämnaren är ${d}. Pricken står ${k} steg från 0. Bråket är ${k}/${d}.${k > d ? ` Det är mer än 1: 1 hel och ${k - d}/${d}.` : ''}` }); },
  helaIBrak(){ const d = rnd(2,5), w = rnd(1,3), r = rnd(1, d - 1), n = w*d + r;
    return numQ({ prompt:`Bråket ${n}/${d} är större än 1. Hur många hela finns i ${n}/${d}?`, answer:w,
      figure:tallinjeBrak(4, d),
      hints:[`Hur många ${DNAMN[d]} behövs för att det ska bli 1 hel?`,`${d}/${d} = 1. Hur många gånger får ${d} plats i ${n}?`],
      solution:`${w} · ${d} = ${w*d}, alltså ${helaText(w)}. Det blir ${n - w*d}/${d} över. ${n}/${d} = ${w} ${r}/${d}.`,
      wrongs:[[r,`${r}/${d} är det som blir över. Hur många hela ${d}/${d} får plats i ${n}/${d}?`],[n,'Det är täljaren. Hur många delar går det på en hel?']] }); },
  efterEtt(){ const ds = shuffle([3,4,5,6]), d = ds[0], n = d + pick(relPrim(1, d - 1, d)), e = ds[1], m = pick(relPrim(1, e - 1, e)), f = ds[2];
    const ratt = `${n}/${d}`;
    return choiceQ({ instr:'Välj det bråk som stämmer.', prompt:'Vilket bråk ligger efter 1 på tallinjen?', options:[ratt, `${m}/${e}`, `${f}/${f}`], answer:ratt,
      hints:['Jämför täljaren och nämnaren i varje bråk. Vilken är störst?','När täljaren är större än nämnaren är bråket mer än 1 hel.'],
      solution:`I ${n}/${d} är täljaren större än nämnaren. Därför ligger det efter 1. ${f}/${f} = 1 står precis på 1, och ${m}/${e} är mindre än 1.`,
      diagnose: () => 'Inte riktigt. Är täljaren större än nämnaren i det bråk du valde?' }); },
  repet(){ const d = pick([3,4,5]), r = pick(relPrim(1, d - 1, d)), n = d + r, sak = pick([['Ett rep','repet'],['Ett band','bandet'],['Ett snöre','snöret']]);
    return fracQ({ instr:'Skriv svaret som ett bråk, till exempel 1/4.', prompt:`${sak[0]} är ${n}/${d} m långt. Hur mycket längre än 1 m är ${sak[1]}?`, answer:{ n:r, d },
      figure:tallinjeBrak(2, d, [{ i:n, lbl:'' }]),
      hints:[`Hur skriver du 1 m som ett bråk med nämnaren ${d}?`,`1 m = ${d}/${d} m. Hur många steg är det från ${d}/${d} till ${n}/${d}?`],
      solution:`1 m = ${d}/${d} m. Från ${d}/${d} till ${n}/${d} är det ${r} steg. ${cap(sak[1])} är ${r}/${d} m längre än 1 m.` }); },

  /* Spår 2 */
  tillBrak(){ const d = pick([3,4,5,6,8]), w = rnd(1,4), r = pick(relPrim(1, d - 1, d)), n = w*d + r;
    return fracQ({ instr:'Skriv svaret som ett bråk, till exempel 7/4.', prompt:`Skriv ${w} ${r}/${d} som ett bråk.`, answer:{ n, d },
      hints:[`Hur många ${DNAMN[d]} finns det i 1 hel?`,`${helaText(w)} är ${w} · ${d} = ${w*d} ${DNAMN[d]}. Lägg till ${r}.`],
      solution:`${helaText(w)} = ${w*d}/${d}. ${w*d}/${d} + ${r}/${d} = ${n}/${d}.` }); },
  tillBlandad(){ const d = pick([3,4,5,6,8]), w = rnd(2,4), r = pick(relPrim(1, d - 1, d)), n = w*d + r, ratt = `${w} ${r}/${d}`;
    const kand = [`${w + 1} ${r}/${d}`, `${w - 1} ${r}/${d}`]; if (d - r !== r) kand.push(`${w} ${d - r}/${d}`);
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Skriv ${n}/${d} i blandad form.`, options:[ratt, ...shuffle(kand).slice(0, 2)], answer:ratt,
      hints:[`Hur många hela går det i ${n}/${d}? En hel är ${d}/${d}.`,`${w} · ${d} = ${w*d}. Hur mycket är kvar upp till ${n}?`],
      solution:`${w} · ${d} = ${w*d}, alltså ${w} hela. Kvar blir ${n} − ${w*d} = ${r}. ${n}/${d} = ${ratt}.`,
      diagnose: () => `Inte riktigt. Hur många hela ${d}/${d} får plats i ${n}/${d}? Hur många ${DNAMN[d]} blir över?` }); },
  sjattedelar(){ const typ = rnd(0,2); let f, ans, w, h1, s;
    if (typ === 0) { const n = pick([1,3,5]); f = `${n}/2`; ans = 3*n; w = [[n,'Det är täljaren. Hur många sjättedelar är en halv?']];
      h1 = 'Hur många sjättedelar är en halv?'; s = `En halv är 3 sjättedelar. ${n}/2 är ${n} · 3 = ${ans} sjättedelar.`; }
    else if (typ === 1) { const n = pick([1,2,4,5,7,8]); f = `${n}/3`; ans = 2*n; w = [[n,'Det är täljaren. Hur många sjättedelar är en tredjedel?']];
      h1 = 'Hur många sjättedelar är en tredjedel?'; s = `En tredjedel är 2 sjättedelar. ${n}/3 är ${n} · 2 = ${ans} sjättedelar.`; }
    else { const v = rnd(1,2), r = pick([1,5]); f = `${v} ${r}/6`; ans = 6*v + r; w = [[r,`Glömde du de hela? Hur många sjättedelar är ${helaText(v)}?`],[v + r,'Hur många sjättedelar är 1 hel?']];
      h1 = 'Hur många sjättedelar är 1 hel?'; s = `1 hel är 6 sjättedelar. ${helaText(v)} är ${6*v} sjättedelar. ${6*v} + ${r} = ${ans}.`; }
    return numQ({ prompt:`Tallinjen går från 0 till 3. Varje hel är delad i sex lika delar. Hur många sjättedelssteg från 0 ligger ${f}?`, answer:ans,
      figure:tallinjeBrak(3, 6), hints:[h1, 'Rita eller titta på tallinjen. Räkna stegen från 0.'], solution:s, wrongs:w }); },
  storst(){ let d1, d2, n1, n2;
    do { [d1, d2] = shuffle([2,3,4,5,6]); n1 = pick(relPrim(4*d1 + 1, 6*d1 - 1, d1)); n2 = pick(relPrim(4*d2 + 1, 6*d2 - 1, d2)); } while (n1*d2 === n2*d1);
    const f1 = `${n1}/${d1}`, f2 = `${n2}/${d2}`, m1 = blandad(n1, d1), m2 = blandad(n2, d2), stor = n1*d2 > n2*d1 ? f1 : f2;
    const w1 = Math.floor(n1/d1), w2 = Math.floor(n2/d2);
    let jfr;
    if (w1 !== w2) jfr = `${stor} har fler hela, så det är störst.`;
    else { const L = lcm(d1, d2), a = (n1 % d1)*L/d1, b = (n2 % d2)*L/d2;
      jfr = `Båda har ${w1} hela. Jämför delarna med samma nämnare: ${n1 % d1}/${d1} = ${a}/${L} och ${n2 % d2}/${d2} = ${b}/${L}. Därför är ${stor} störst.`; }
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Vilket är störst, ${f1} eller ${f2}?`, options:[f1, f2, 'De är lika stora'], answer:stor,
      hints:['Skriv båda bråken i blandad form. Hur många hela har de?',`${f1} = ${m1} och ${f2} = ${m2}.`],
      solution:`${f1} = ${m1} och ${f2} = ${m2}. ${jfr}`,
      diagnose: () => 'Inte riktigt. Ett större tal i täljaren betyder inte alltid ett större bråk. Hur många hela har varje bråk?' }); },

  /* Spår 3 */
  zooma(){ const d = pick([4,5,10]), W = rnd(1,3), k = pick(relPrim(1, d - 1, d)), ans = W + k/d;
    return numQ({ prompt:`Tallinjen visar talen mellan ${W} och ${W + 1}. Varje hel är delad i ${d} lika delar. Skriv talet vid pricken som decimaltal.`, answer:ans,
      figure:tallinjeBrak(1, d, [{ i:k, lbl:'' }], W),
      hints:[`Hur mycket är ett steg? Skriv 1/${d} som decimaltal.`,`1/${d} = ${fmt(1/d)}. Pricken står ${k} steg efter ${W}.`],
      solution:`Pricken står vid ${W} ${k}/${d}. ${k}/${d} = ${fmt(k/d)}. Talet är ${fmt(ans)}.`,
      wrongs: d !== 10 ? [[W + k/10,`Delarna är ${DNAMN[d]}, inte tiondelar. Hur mycket är 1/${d} som decimaltal?`]] : [] }); },
  narmast1(){ const b = rnd(3,7), a = pick(relPrim(b + 1, b + 4, b, false)), namn = pick(NAMN), ratt = `${b}/${a}`;
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${namn} säger: ”${a}/${b} och ${b}/${a} ligger lika långt från 1, för det är samma siffror.” Vilket bråk ligger närmast 1?`,
      options:[ratt, `${a}/${b}`, 'De ligger lika långt från 1'], answer:ratt,
      hints:[`Hur långt från 1 ligger ${a}/${b}? Skriv 1 som ${b}/${b}.`,`${a}/${b} ligger ${a - b}/${b} från 1. ${b}/${a} ligger ${a - b}/${a} från 1. Vilket avstånd är minst?`],
      solution:`${a}/${b} ligger ${a - b}/${b} från 1, och ${b}/${a} ligger ${a - b}/${a} från 1. Delarna är mindre när nämnaren är större, så ${a - b}/${a} är minst. ${b}/${a} ligger närmast 1, och ${namn} har inte rätt.`,
      diagnose: () => 'Inte riktigt. Räkna ut hur långt från 1 varje bråk ligger. Är avstånden lika stora?' }); },
  mitt(){ const d = pick([2,3,4,5]), W = pick([2,3]), p = pick(relPrim(d + 1, W*d - 1, d)), t = p + W*d, g = gcd(t, 2*d);
    return fracQ({ instr:'Skriv svaret som ett bråk, till exempel 13/8. Förkorta så långt det går.', prompt:`Vilket tal ligger mitt emellan ${p}/${d} och ${W}?`, answer:{ n:t/g, d:2*d/g },
      hints:[`Skriv båda talen med samma nämnare. Prova nämnaren ${2*d}.`,`${p}/${d} = ${2*p}/${2*d} och ${W} = ${2*W*d}/${2*d}. Vilken täljare ligger mitt emellan ${2*p} och ${2*W*d}?`],
      solution:`${p}/${d} = ${2*p}/${2*d} och ${W} = ${2*W*d}/${2*d}. Mitt emellan ${2*p} och ${2*W*d} ligger ${t}. Talet är ${t}/${2*d}${g > 1 ? ` = ${t/g}/${2*d/g}` : ''}, eller ${blandad(t/g, 2*d/g)} i blandad form.` }); },
  ordna(){ const W = rnd(1,3); let t;
    do { t = shuffle([1,2,3,4,5,6,7,8,9]).slice(0, 3); } while (t.filter(x => x % 2 === 0).length < 2);
    const jamna = t.filter(x => x % 2 === 0), udda = t.filter(x => x % 2);
    /* Ett tal som decimaltal, ett som bråk och ett i blandad form (femtedelar när det går) */
    const [a, b] = jamna, c = udda.length ? udda[0] : jamna[2];
    const text = {}, omv = {};
    text[c] = fmt(W + c/10); omv[c] = `${text[c]} är redan ett decimaltal.`;
    text[a] = `${(W*10 + a)/2}/5`; omv[a] = `${text[a]} = ${(W*10 + a)/2} femtedelar = ${W*10 + a} tiondelar = ${fmt(W + a/10)}.`;
    text[b] = `${W} ${b/2}/5`; omv[b] = `${text[b]}: ${b/2}/5 = ${b}/10 = ${fmt(b/10)}, alltså ${fmt(W + b/10)}.`;
    const s = t.slice().sort((x, y) => x - y), lista = s.map(x => text[x]);
    const ratt = lista.join(' < '), fel1 = lista.slice().reverse().join(' < '), fel2 = [lista[1], lista[0], lista[2]].join(' < ');
    return choiceQ({ instr:'Välj den rad som stämmer.', prompt:`Vilken rad visar talen ${andList(shuffle(lista))} från minst till störst?`, options:[ratt, fel1, fel2], answer:ratt,
      hints:['Skriv alla tre talen som decimaltal. Då är de enkla att jämföra.', `En femtedel är 2 tiondelar, alltså 0,2.`],
      solution:`${omv[s[0]]} ${omv[s[1]]} ${omv[s[2]]} I ordning: ${ratt}.`,
      diagnose: () => 'Inte riktigt. Skriv varje tal som decimaltal och jämför tiondelarna.' }); }
};

/* ---------- Del 2: Multiplicera decimaltal (matematik-ak6-multiplicera-decimaltal) ---------- */
const tiondel = (lo, hi) => { let a; do { a = rnd(lo, hi); } while (a % 10 === 0); return a; };
const M = {
  /* Spår 1 */
  gangerHel(){ let a, b; do { a = tiondel(11, 49); b = rnd(2,6); } while ((a*b) % 10 === 0);
    const ans = a*b/10, ov = Math.round(a/10);
    return numQ({ prompt:`Räkna ut ${fmt(a/10)} · ${b}.`, answer:ans,
      hints:[`Gör ett överslag först. Vad blir ungefär ${ov} · ${b}?`,`Räkna som heltal: ${a} · ${b} = ${a*b}. ${fmt(a/10)} har en decimal. Hur många decimaler får svaret?`],
      solution:`Överslag: ${ov} · ${b} = ${ov*b}. ${a} · ${b} = ${a*b}. En decimal i faktorerna ger en decimal i svaret: ${fmt(ans)}.`,
      wrongs:[[a*b,'Du räknade som heltal men satte inte ut decimaltecknet. Hur många decimaler har faktorerna?'],[a*b/100,'Jämför med ett överslag. Är ditt svar för litet?']] }); },
  plankor(){ let a, b; do { a = tiondel(11, 39); b = rnd(2,5); } while ((a*b) % 10 === 0);
    const ratt = `${fmt(a*b/10)} m`, ov = Math.round(a/10);
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`${cap(['två','tre','fyra','fem'][b - 2])} plankor på ${fmt(a/10)} m läggs i rad. Hur lång blir raden? Gör ett överslag.`,
      options:[ratt, `${fmt(a*b/100)} m`, `${numSp(a*b)} m`], answer:ratt,
      hints:[`Överslag: ungefär hur mycket är ${ov} · ${b}?`,`${a} · ${b} = ${a*b}. Vilket av svaren ligger nära ${ov*b}?`],
      solution:`Överslag: ${ov} · ${b} = ${ov*b}. ${a} · ${b} = ${a*b}. ${fmt(a/10)} har en decimal, så svaret har en decimal: ${ratt}.`,
      diagnose: () => 'Inte riktigt. Jämför svaret med ett överslag. Är det rimligt?' }); },
  hundraruta(){ const a = rnd(2,9), b = rnd(2,9), ans = a*b/100;
    return numQ({ prompt:`Hela rutan är 1. Där ${fmt(a/10)} och ${fmt(b/10)} korsas är rutorna färgade. Vad blir ${fmt(a/10)} · ${fmt(b/10)}? Skriv svaret som decimaltal.`, answer:ans,
      figure:hundrarutaKors(a, b),
      hints:['Hur många små rutor är färgade? Hur stor del av hela rutan är en liten ruta?',`${a} · ${b} = ${a*b} små rutor. Varje liten ruta är en hundradel.`],
      solution:`${a} · ${b} = ${a*b} rutor av 100. ${a*b} hundradelar = ${fmt(ans)}. Tiondelar gånger tiondelar blir hundradelar.`,
      wrongs:[[a*b,'Det är antalet rutor. Hur stor del av hela rutan är en liten ruta?'],[a*b/10,`Varje liten ruta är en hundradel. Hur skriver du ${a*b} hundradelar som decimaltal?`]] }); },
  priser(){ const sak = pick([['Ett paket pennor','paket',12,22],['Ett ritblock','ritblock',15,29],['Ett limstift','limstift',8,15],['En linjal','linjaler',9,19]]);
    const kr = rnd(sak[2], sak[3]), ore = pick([50,25,75]), pris = kr*100 + ore, n = rnd(2,5), tot = pris*n;
    return numQ({ prompt:`${sak[0]} kostar ${KR(pris)} kr. Vad kostar ${n} ${sak[1]}?`, answer:tot/100,
      hints:[`Gör ett överslag: ungefär ${Math.round(pris/100)} · ${n}.`,`Räkna kronorna och örena var för sig: ${kr} · ${n} = ${kr*n} kr och ${ore} öre · ${n} = ${ore*n} öre.`],
      solution:`${kr} · ${n} = ${kr*n} kr. ${ore} öre · ${n} = ${ore*n} öre = ${KR(ore*n)} kr. Tillsammans ${KR(tot)} kr.`,
      wrongs:[[tot,'Du räknade i öre. Hur skriver du det i kronor?'],[kr*n + ore*n/1000,'Kolla örena. Hur många kronor är 100 öre?']] }); },

  /* Spår 2 */
  decDec(){ let a, b; do { a = tiondel(11, 49); b = tiondel(11, 39); } while ((a*b) % 10 === 0);
    const ans = a*b/100, oa = Math.round(a/10), ob = Math.round(b/10);
    return numQ({ prompt:`Räkna ut ${fmt(a/10)} · ${fmt(b/10)}.`, answer:ans,
      hints:[`Gör ett överslag: ungefär ${oa} · ${ob}. Räkna sedan ${a} · ${b} som heltal.`,`${a} · ${b} = ${a*b}. Faktorerna har en decimal var, alltså två tillsammans.`],
      solution:`Överslag: ${oa} · ${ob} = ${oa*ob}. ${a} · ${b} = ${a*b}. Två decimaler tillsammans ger två decimaler i svaret: ${fmt(ans)}.`,
      wrongs:[[a*b/10,'Hur många decimaler har faktorerna tillsammans?'],[a*b,'Du satte inte ut decimaltecknet. Jämför med ett överslag.']] }); },
  franHeltal(){ let A, B; do { A = tiondel(12, 89); B = tiondel(12, 49); } while ((A*B) % 10 === 0);
    const P = A*B, [sa, sb] = pick([[1,0],[1,1],[0,1],[2,0],[0,2]]), k = sa + sb, ans = P/Math.pow(10, k);
    const fa = fmt(A/Math.pow(10, sa)), fb = fmt(B/Math.pow(10, sb));
    const w = [0,1,2,3,4].filter(x => x !== k).map(x => [P/Math.pow(10, x), 'Räkna decimalerna i båda faktorerna. Hur många är de tillsammans?']);
    return numQ({ prompt:`${A} · ${B} = ${numSp(P)}. Använd det och räkna ut ${fa} · ${fb}.`, answer:ans,
      hints:['Siffrorna i svaret blir desamma. Hur många decimaler har faktorerna tillsammans?',`${fa} har ${decs(sa)} och ${fb} har ${decs(sb)}. Svaret ska ha ${decs(k)}.`],
      solution:`${fa} har ${decs(sa)} och ${fb} har ${decs(sb)}, tillsammans ${decs(k)}. ${numSp(P)} med ${decs(k)} blir ${fmt(ans)}.`,
      wrongs:w }); },
  storreMindre(){ const n = rnd(4,12), f = pick([0.9,0.5,0.3,0.05,0.8,1.2,1.5,1.1,2.5,0.6,1]), v = r2(n*f);
    const ratt = f > 1 ? `Större än ${n}` : f < 1 ? `Mindre än ${n}` : `Lika med ${n}`;
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`Blir ${n} · ${fmt(f)} större än, mindre än eller lika med ${n}?`, options:[`Större än ${n}`, `Mindre än ${n}`, `Lika med ${n}`], answer:ratt,
      hints:[`Är ${fmt(f)} större eller mindre än 1?`,'Gånger ett tal mindre än 1 ger ett mindre svar. Gånger ett tal större än 1 ger ett större svar.'],
      solution:`${fmt(f)} är ${f > 1 ? 'större än' : f < 1 ? 'mindre än' : 'lika med'} 1. ${n} · ${fmt(f)} = ${fmt(v)}, och det är ${ratt.toLowerCase()}.`,
      diagnose: () => 'Inte riktigt. Tänk på 8 · 0,5. Det är hälften av 8. Blir det mer eller mindre än 8?' }); },
  tyget(){ const p = pick([20,25,30,35,40,45,50,60,80]), L = tiondel(2, 29), ans = p*L/10;
    return numQ({ prompt:`Ett tyg kostar ${p} kr per meter. Vad kostar ${fmt(L/10)} m?`, answer:ans,
      hints:[L < 10 ? `Är ${fmt(L/10)} m mer eller mindre än 1 m? Blir priset mer eller mindre än ${p} kr?` : `Gör ett överslag: ungefär ${Math.round(L/10)} · ${p}.`,`Räkna ${p} · ${L} = ${p*L}. ${fmt(L/10)} har en decimal.`],
      solution:`${p} · ${L} = ${p*L}. ${fmt(L/10)} har en decimal, så svaret blir ${fmt(ans)} kr.${L < 10 ? ` Det är mindre än ${p} kr, eftersom ${fmt(L/10)} m är mindre än 1 m.` : ''}`,
      wrongs:[[p*L,'Du satte inte ut decimaltecknet. Hur många decimaler har faktorerna?'],[p*L/100,'Jämför med ett överslag. Är ditt svar för litet?']] }); },

  /* Spår 3 */
  smaFaktorer(){ let a, b; do { a = tiondel(21, 199); b = rnd(2,9); } while ((a*b) % 10 === 0);
    const ans = a*b/100;
    return numQ({ prompt:`Räkna ut ${fmt(a/10)} · ${fmt(b/10)}.`, answer:ans,
      hints:[`Svaret ska bli mindre än ${fmt(a/10)}. Varför? Räkna ${a} · ${b} som heltal.`,`${a} · ${b} = ${a*b}. Faktorerna har två decimaler tillsammans.`],
      solution:`${a} · ${b} = ${a*b}. Två decimaler tillsammans: ${fmt(ans)}. Svaret är mindre än ${fmt(a/10)}, eftersom ${fmt(b/10)} är mindre än 1.`,
      wrongs:[[a*b/10,'Hur många decimaler har faktorerna tillsammans?'],[a*b/1000,'Hur många decimaler har faktorerna tillsammans? Räkna igen.']] }); },
  vemHarRatt(){ let a, b; do { a = rnd(2,9); b = rnd(2,9); } while (a*b < 10 || (a*b) % 10 === 0);
    const [n1, n2] = tvaNamn(), p = a*b, ratt = `${n2}, för tiondelar gånger tiondelar blir hundradelar.`;
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${n1} skriver 0,${a} · 0,${b} = ${fmt(p/10)}. ${n2} skriver 0,${a} · 0,${b} = ${fmt(p/100)}. Vem har rätt?`,
      options:[ratt, `${n1}, för ${a} · ${b} = ${p} och det ska stå en decimal.`, `${n1}, för en produkt blir alltid större än faktorerna.`], answer:ratt,
      hints:[`Båda faktorerna är mindre än 1. Kan svaret bli större än 1?`,`Tänk på hundrarutan: 0,${a} åt ena hållet och 0,${b} åt andra. Hur många små rutor av 100 blir det?`],
      solution:`0,${a} · 0,${b} är ${a} tiondelar gånger ${b} tiondelar = ${p} hundradelar = ${fmt(p/100)}. Faktorerna har två decimaler tillsammans. ${n2} har rätt.`,
      diagnose: () => 'Inte riktigt. Båda faktorerna är mindre än 1. Blir produkten större eller mindre än faktorerna då?' }); },
  mindreAnBada(){ const x = rnd(2,9), y = rnd(2,9), z = rnd(1,9), u = rnd(1,9), mindre = Math.random() < .5;
    const o1 = `0,${x} · 0,${y}`, o2 = `0,${x} · 1,${z}`, o3 = `1,${z} · 1,${u}`, ratt = mindre ? o1 : o2;
    return choiceQ({ instr:'Välj den produkt som stämmer.', prompt: mindre ? 'Vilken produkt blir mindre än båda faktorerna?' : 'Vilken produkt hamnar mellan de två faktorerna?',
      options:[o1, o2, o3], answer:ratt,
      hints:['Vad händer med ett tal när du multiplicerar det med något som är mindre än 1? Och större än 1?','Mindre än 1 ger ett mindre svar. Större än 1 ger ett större svar.'],
      solution:`${o1} = ${fmt(x*y/100)}, som är mindre än båda, eftersom båda faktorerna är mindre än 1. ${o2} = ${fmt(x*(10 + z)/100)}, som hamnar mellan faktorerna. ${o3} = ${fmt((10 + z)*(10 + u)/100)}, som är större än båda.`,
      diagnose: () => 'Inte riktigt. Titta på varje faktor. Är den större eller mindre än 1?' }); },
  saknas(){ let a, b; do { a = rnd(2,9); b = rnd(2,9); } while ((a*b) % 10 === 0);
    return numQ({ prompt:`Vilket tal saknas? ${fmt(a/10)} · ? = ${fmt(a*b/100)}`, answer:b/10,
      hints:[`Vilket tal gånger ${a} blir ${a*b}?`,`${a} · ${b} = ${a*b}. Svaret har två decimaler och ${fmt(a/10)} har en. Hur många decimaler ska det saknade talet ha?`],
      solution:`${a} · ${b} = ${a*b}. Svaret har två decimaler och ${fmt(a/10)} har en, så det saknade talet har en decimal: ${fmt(b/10)}. Kontroll: ${fmt(a/10)} · ${fmt(b/10)} = ${fmt(a*b/100)}.`,
      wrongs:[[b,`Prova: ${fmt(a/10)} · ${b} = ${fmt(a*b/10)}. Stämmer det? Hur många decimaler behövs?`],[b/100,'Räkna decimalerna. Hur många ska det saknade talet ha?']] }); }
};

/* ---------- Del 3: Dividera decimaltal (matematik-ak6-dividera-decimaltal) ---------- */
/* Kvot q i tiondelar och nämnare d så att talet som delas (q · d) får en decimal och det krävs växling */
function vaxlingsPar(dlo, dhi, qlo, qhi){ let q, d, X; do { q = tiondel(qlo, qhi); d = rnd(dlo, dhi); X = q*d; } while (X % 10 === 0 || Math.floor(X/10) % d === 0); return [q, d, X]; }
const DV = {
  /* Spår 1 */
  delaLika(){ let d, q1, q2; do { d = rnd(2,4); q1 = rnd(1,3); q2 = rnd(1,3); } while (d*q2 > 9);
    const W = d*q1, T = d*q2, ans = q1 + q2/10;
    return numQ({ prompt:`Strecken är hela och prickarna är tiondelar. Dela ${fmt(W + T/10)} i ${d} lika delar. Hur mycket blir det i varje del?`, answer:ans,
      figure:streckPrickar(W, T),
      hints:[`Dela de hela först. Hur många hela får varje del?`,`${W} hela / ${d} = ${q1}. ${T} tiondelar / ${d} = ${pl(q2, 'tiondel', 'tiondelar')}.`],
      solution:`${W} hela / ${d} = ${helaText(q1)}. ${T} tiondelar / ${d} = ${pl(q2, 'tiondel', 'tiondelar')}. Varje del: ${fmt(ans)}. ${fmt(W + T/10)} / ${d} = ${fmt(ans)}.`,
      wrongs:[[q1*10 + q2,'Du glömde decimaltecknet. Hur många hela får varje del?']] }); },
  vaxla(){ const [q, d, X] = vaxlingsPar(2, 5, 11, 39), ov = Math.round(X/10);
    return numQ({ prompt:`Räkna ut ${fmt(X/10)} / ${d}.`, answer:q/10,
      hints:[`Gör ett överslag. Ungefär hur mycket är ${ov} / ${d}?`,`${fmt(X/10)} är ${X} tiondelar. ${X} tiondelar / ${d} = ? tiondelar.`],
      solution:`${fmt(X/10)} är ${X} tiondelar. ${X} / ${d} = ${q}. ${q} tiondelar = ${fmt(q/10)}. Kontroll: ${fmt(q/10)} · ${d} = ${fmt(X/10)}.`,
      wrongs:[[q,'Du glömde decimaltecknet. Jämför med ett överslag.'],[q/100,'Jämför med ett överslag. Är ditt svar för litet?']] }); },
  bandet(){ const [q, d, X] = vaxlingsPar(2, 5, 11, 39), sak = pick([['Ett band','Det klipps'],['Ett rep','Det klipps'],['Ett snöre','Det klipps']]);
    return numQ({ prompt:`${sak[0]} är ${fmt(X/10)} m. ${sak[1]} i ${d} lika långa bitar. Hur lång blir varje bit?`, answer:q/10,
      hints:['Vilket räknesätt använder du när något delas i lika delar? Gör ett överslag.',`Räkna ${fmt(X/10)} / ${d}. Tänk på ${fmt(X/10)} som ${X} tiondelar.`],
      solution:`${fmt(X/10)} / ${d} = ${fmt(q/10)} m. Kontroll: ${fmt(q/10)} · ${d} = ${fmt(X/10)}.`,
      wrongs:[[q,'Är det rimligt att varje bit är längre än hela? Var ska decimaltecknet stå?'],[r2(X/10 - d),'Ska du dra bort eller dela?']] }); },
  rimligt(){ const [q, d, X] = vaxlingsPar(2, 5, 11, 39), ratt = fmt(q/10), ov = Math.round(X/10/d);
    return choiceQ({ instr:'Välj det svar som är rimligt.', prompt:`Vilket svar är rimligt för ${fmt(X/10)} / ${d}? Gör ett överslag.`, options:[ratt, fmt(q/100), fmt(q)], answer:ratt,
      hints:[`Avrunda ${fmt(X/10)} till ett heltal. Ungefär hur mycket blir det delat med ${d}?`,`Överslaget blir ungefär ${ov}. Vilket svar ligger nära det?`],
      solution:`Överslaget säger ungefär ${ov}. ${fmt(X/10)} / ${d} = ${ratt}. Kontroll: ${ratt} · ${d} = ${fmt(X/10)}.`,
      diagnose: () => 'Inte riktigt. Multiplicera ditt svar med nämnaren. Får du talet du delade?' }); },

  /* Spår 2 */
  overslag(){ const [q, d, X] = vaxlingsPar(6, 9, 11, 49), R = Math.max(d, Math.round(X/10/d)*d);
    return numQ({ prompt:`Gör ett överslag och räkna sedan ut ${fmt(X/10)} / ${d}.`, answer:q/10,
      hints:[`Vilket tal nära ${fmt(X/10)} går jämnt att dela med ${d}?`,`Överslag: ${R} / ${d} = ${R/d}. Räkna sedan med kort division och sätt decimaltecknet rakt ovanför.`],
      solution:`Överslag: ${R} / ${d} = ${R/d}. ${fmt(X/10)} / ${d} = ${fmt(q/10)}. Kontroll: ${fmt(q/10)} · ${d} = ${fmt(X/10)}.`,
      wrongs:[[q,'Jämför med överslaget. Var ska decimaltecknet stå?'],[q/100,'Jämför med överslaget. Är ditt svar för litet?']] }); },
  nollaISvaret(){ let w, h, d, X; do { w = rnd(1,4); h = rnd(1,9); d = rnd(2,6); X = (w*100 + h)*d; } while (X % 10 === 0);
    const ans = (w*100 + h)/100;
    return numQ({ prompt:`Räkna ut ${fmt(X/100)} / ${d}.`, answer:ans,
      hints:[`Börja med de hela: ${Math.floor(X/100)} / ${d}. Räcker tiondelarna sedan till ${d} delar?`,`Det blir ${helaText(w)}. Tiondelarna räcker inte till ${d} delar, så det blir en nolla på tiondelarnas plats. Fortsätt med hundradelarna.`],
      solution:`${Math.floor(X/100)} / ${d} = ${w}. Tiondelarna räcker inte, så det blir 0 tiondelar. Hundradelarna ger ${h}. Svaret är ${fmt(ans)}. Kontroll: ${fmt(ans)} · ${d} = ${fmt(X/100)}.`,
      wrongs:[[(w*10 + h)/10,'Du hoppade över nollan. Hur många tiondelar får varje del?']] }); },
  fyllPa(){ let x, d, txt, nollor;
    if (Math.random() < .5) { let t; do { d = pick([2,4,5]); t = rnd(11, 99); } while (t % 10 === 0 || t % d === 0 || (t*10) % d !== 0); x = t/10; txt = fmt(x); nollor = D2(x); }
    else { let n; do { d = pick([2,4,5]); n = rnd(3, 19); } while (n % d === 0); x = n; txt = `${n}`; nollor = (n/d*10) % 1 === 0 ? n.toFixed(1).replace('.', ',') : D2(n); }
    const ans = Math.round(x/d*100)/100, kort = Math.floor(ans*10)/10;
    return numQ({ prompt:`Räkna ut ${txt} / ${d}. Fyll på med nollor om det behövs.`, answer:ans,
      hints:[`Det blir en rest. Hur kan du skriva ${txt} så att du kan fortsätta dela?`,`Skriv ${txt} som ${nollor}. Nollor på slutet ändrar inte talet, men du kan fortsätta dela.`],
      solution:`${txt} = ${nollor}. ${nollor} / ${d} = ${fmt(ans)}. Kontroll: ${fmt(ans)} · ${d} = ${txt}.`,
      wrongs:[[kort,'Det blev en rest som du inte delade. Fyll på med en nolla och fortsätt.'],[Math.floor(ans),'Det blev en rest. Fyll på med en nolla och fortsätt dela.']] }); },
  granska(){ const d = rnd(3,8), q = tiondel(11, 39), X = q*d, namn = pick(NAMN);
    return numQ({ prompt:`${namn} delar ${fmt(X/10)} kg jord lika i ${d} krukor och får ${fmt(q/100)} kg i varje kruka. Gör ett överslag och kolla med gånger. Hur mycket jord blir det i varje kruka?`, answer:q/10,
      hints:[`Kolla: ${fmt(q/100)} · ${d} = ${fmt(X/100)}. Blir det ${fmt(X/10)}?`,`Gör ett överslag: ungefär ${Math.round(X/10)} / ${d}. Svaret ska vara 10 gånger större än det ${namn} fick.`],
      solution:`${fmt(q/100)} · ${d} = ${fmt(X/100)}, inte ${fmt(X/10)}. Svaret är 10 gånger för litet. ${fmt(X/10)} / ${d} = ${fmt(q/10)} kg. Kontroll: ${fmt(q/10)} · ${d} = ${fmt(X/10)}.`,
      wrongs:[[q/100,`Det är svaret som ${namn} fick. Multiplicera det med ${d}. Blir det ${fmt(X/10)}?`],[q,'Är det rimligt att en kruka får mer än all jord? Var ska decimaltecknet stå?']] }); },

  /* Spår 3 */
  storNamnare(){
    if (Math.random() < .5) { let q, d, X; do { q = tiondel(11, 49); d = pick([8,9,11,12]); X = q*d; } while (X % 10 === 0);
      return numQ({ prompt:`Räkna ut ${fmt(X/10)} / ${d}.`, answer:q/10,
        hints:[`Gör ett överslag. Vilket tal nära ${fmt(X/10)} går jämnt att dela med ${d}?`,`${fmt(X/10)} är ${X} tiondelar. ${X} / ${d} = ? tiondelar.`],
        solution:`${fmt(X/10)} = ${X} tiondelar. ${X} / ${d} = ${q}. ${q} tiondelar = ${fmt(q/10)}. Kontroll: ${fmt(q/10)} · ${d} = ${fmt(X/10)}.`,
        wrongs:[[q,'Kolla med gånger. Var ska decimaltecknet stå?'],[q/100,'Kolla med gånger. Är svaret 10 gånger för litet?']] }); }
    const k = 5*(2*rnd(1,9) + 1), d = pick([8,12]), X = k*d/10, ans = k/100;
    return numQ({ prompt:`Räkna ut ${fmt(X/10)} / ${d}.`, answer:ans,
      hints:[`Gör ett överslag. Är svaret större eller mindre än 1?`,`Skriv ${fmt(X/10)} som ${D2(X/10)}, alltså ${k*d} hundradelar. ${k*d} / ${d} = ? hundradelar.`],
      solution:`${fmt(X/10)} = ${D2(X/10)} = ${k*d} hundradelar. ${k*d} / ${d} = ${k}. ${k} hundradelar = ${fmt(ans)}. Kontroll: ${fmt(ans)} · ${d} = ${fmt(X/10)}.`,
      wrongs:[[k/10,'Kolla med gånger. Är svaret 10 gånger för stort?'],[k/1000,'Kolla med gånger. Är svaret 10 gånger för litet?']] }); },
  aldrigJamnt(){ let L, d; do { L = rnd(2, 20); d = pick([3,6,7,9]); } while (L % 3 === 0 && d !== 7 && d !== 9 || L % d === 0 || (d === 9 && L % 9 === 0));
    const ans = r2(L/d), kort = Math.floor(L/d*100)/100;
    return numQ({ instr:'Skriv svaret som ett tal med två decimaler.', prompt:`Ett band på ${L} m klipps i ${d} lika långa bitar. Hur lång blir varje bit? Avrunda till hela centimeter, alltså två decimaler.`, answer:ans,
      hints:[`Fyll på med nollor och fortsätt dela. Vad händer med siffrorna?`,`${L} / ${d} = ${String(Math.floor(L/d*10000)/10000).replace('.', ',')}… Titta på den tredje decimalen när du avrundar.`],
      solution:`${L} / ${d} = ${String(Math.floor(L/d*10000)/10000).replace('.', ',')}… Divisionen går aldrig jämnt ut. Avrundat till hela centimeter blir varje bit ${fmt(ans)} m.`,
      wrongs: kort !== ans ? [[kort,'Titta på den tredje decimalen. Ska du avrunda uppåt?']] : [] }); },
  sammaSvar(){ const x = tiondel(11, 99), d = rnd(2,9), ratt = `${x} / ${d*10}`;
    return choiceQ({ instr:'Välj den division som stämmer.', prompt:`Vilken division ger samma svar som ${fmt(x/10)} / ${d}?`, options:[ratt, `${x} / ${d}`, `${fmt(x/10)} / ${d*10}`], answer:ratt,
      hints:['Vad händer med svaret om du multiplicerar båda talen med 10?',`${fmt(x/10)} · 10 = ${x} och ${d} · 10 = ${d*10}.`],
      solution:`Om båda talen multipliceras med 10 blir svaret detsamma: ${fmt(x/10)} / ${d} = ${x} / ${d*10}. I ${x} / ${d} är bara det första talet 10 gånger större, så svaret blir 10 gånger större.`,
      diagnose: () => 'Inte riktigt. Ändras bara det ena talet blir svaret 10 gånger större eller mindre. Vad måste hända med båda talen?' }); },
  bakvand(){ const d = rnd(3,9), q = tiondel(105, 499), namn = pick(NAMN), ans = q*d/100;
    return numQ({ prompt:`${namn} tänker på ett tal. Talet delat med ${d} blir ${fmt(q/100)}. Vilket tal tänker ${namn} på?`, answer:ans,
      hints:['Vilket räknesätt gör det motsatta mot division?',`Räkna ${fmt(q/100)} · ${d}.`],
      solution:`Multiplikation är det motsatta mot division. ${fmt(q/100)} · ${d} = ${fmt(ans)}. Kontroll: ${fmt(ans)} / ${d} = ${fmt(q/100)}.`,
      wrongs:[[q*d,'Hur många decimaler har talet du multiplicerade?'],[q*d/10,'Hur många decimaler har talet du multiplicerade?']] }); }
};

/* ---------- Del 4: Miniräknare och rimlighet (matematik-ak6-miniraknare-och-rimlighet) ---------- */
const MR = {
  /* Spår 1 */
  tid(){ const h = rnd(1,2), q = rnd(1,3), min = 60*h + 15*q, FEL = { 1:[25,40], 2:[5,50], 3:[75,70] };
    const t = m => `${pl(h, 'timme', 'timmar')} och ${m} minuter`, ratt = t(15*q), sak = pick([['En film','filmen'],['En tågresa','tågresan'],['En bussresa','bussresan']]);
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`${sak[0]} är ${min} minuter. Miniräknaren visar ${disp(min/60)} när du räknar ${min} / 60. Hur lång är ${sak[1]}?`,
      options:[ratt, t(FEL[q][0]), t(FEL[q][1])], answer:ratt,
      hints:[`Displayen visar ${pl(h, 'hel timme', 'hela timmar')} och lite till. Hur stor del av en timme är 0,${String(25*q).replace(/0$/, '')}?`,`0,25 timme är en kvart, alltså 15 minuter. 0,5 timme är en halvtimme.`],
      solution:`${disp(min/60)} betyder ${pl(h, 'hel timme', 'hela timmar')} och 0,${String(25*q).replace(/0$/, '')} timme. 0,${String(25*q).replace(/0$/, '')} timme = ${15*q} minuter. Det är ${ratt}. Kontroll: ${60*h} + ${15*q} = ${min}.`,
      diagnose: () => 'Inte riktigt. Siffrorna efter punkten är inte minuter. En timme har 60 minuter. Hur stor del av en timme är det?' }); },
  bord(){ let n, k; do { n = rnd(20, 35); k = pick([4,5,6,8]); } while (n % k === 0);
    const q = Math.floor(n/k), ratt = `${q + 1} bord`;
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`${n} elever ska sitta vid bord med ${k} platser. Miniräknaren visar ${disp(n/k)}. Hur många bord behövs?`,
      options:[ratt, `${q} bord`, `${fmt(r1(n/k))} bord`], answer:ratt,
      hints:['Kan man ha en del av ett bord? Får alla plats om ni tar bort decimalerna?',`${q} bord ger ${q*k} platser. Räcker det till ${n} elever?`],
      solution:`${q} bord ger bara ${q*k} platser. Då saknas plats för ${n - q*k}. Det behövs ett bord till: ${ratt}.`,
      diagnose: () => 'Inte riktigt. Svaret måste passa frågan. Bord kommer i hela antal, och alla ska få plats.' }); },
  tryckfel(){ const a = tiondel(11, 99), b = rnd(2,9), namn = pick(NAMN), plus = Math.random() < .5;
    const visar = plus ? disp(a/10 + b) : `${a*b}`, ratt = plus ? 'Plus trycktes i stället för gånger.' : 'Decimalpunkten glömdes bort.';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${namn} räknar ${fmt(a/10)} · ${b} på miniräknaren. Displayen visar ${visar}. Vad hände?`,
      options:['Decimalpunkten glömdes bort.', 'Plus trycktes i stället för gånger.', 'Minus trycktes i stället för gånger.'], answer:ratt,
      hints:[`Gör ett överslag: ungefär ${Math.round(a/10)} · ${b}. Är ${visar} för stort eller för litet?`,`Prova: ${fmt(a/10)} + ${b} = ${fmt(a/10 + b)} och ${a} · ${b} = ${a*b}. Vilket stämmer med displayen?`],
      solution:`${plus ? `${fmt(a/10)} + ${b} = ${fmt(a/10 + b)}, så plus trycktes i stället för gånger.` : `${a} · ${b} = ${a*b}, så decimalpunkten glömdes bort.`} Rätt svar är ${fmt(a/10)} · ${b} = ${fmt(a*b/10)}.`,
      diagnose: () => 'Inte riktigt. Prova att trycka på det sätt du valde. Blir det samma tal som i displayen?' }); },
  kronor(){ const [n, t] = pick([[2,5],[4,5],[5,2],[5,4],[5,6],[5,8]]), kr = rnd(3, 30), S = n*(kr*10 + t)/10, ratt = `${kr},${t}0 kr`;
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`${cap(['två','tre','fyra','fem'][n - 2])} kompisar delar ${S} kr lika. Miniräknaren visar ${disp(S/n)}. Hur mycket får var och en?`,
      options:[ratt, `${kr},0${t} kr`, `${kr} kr och ${t} öre`], answer:ratt,
      hints:['Punkten på miniräknaren är decimaltecknet. Hur många öre är en tiondels krona?',`0.${t} är ${t} tiondelar av en krona, alltså ${t*10} öre.`],
      solution:`${disp(S/n)} betyder ${kr} kronor och ${t} tiondelar av en krona. ${t} tiondelar av en krona är ${t*10} öre. Var och en får ${ratt}.`,
      diagnose: () => 'Inte riktigt. Siffran direkt efter punkten är tiondelar. En tiondel av en krona är 10 öre.' }); },

  /* Spår 2 */
  avrunda(){ let L, d; do { L = rnd(10, 30); d = pick([3,6,7,9]); } while (L % 3 === 0 && d !== 7 || L % d === 0);
    const ans = r1(L/d), kort = Math.floor(L/d*10)/10;
    return numQ({ instr:'Skriv svaret som ett tal med en decimal.', prompt:`Ett tyg på ${L} m klipps i ${d} lika långa bitar. Använd miniräknaren. Hur lång blir varje bit, avrundat till en decimal?`, answer:ans,
      hints:[`Gör ett överslag. Ungefär hur mycket är ${L} / ${d}?`,`${L} / ${d} = ${disp(L/d)}. Titta på den andra decimalen när du avrundar.`],
      solution:`${L} / ${d} = ${disp(L/d)} på displayen. Alla decimaler behövs inte. Avrundat till en decimal: ${fmt(ans)} m.`,
      wrongs:[...(kort !== ans ? [[kort,'Titta på den andra decimalen. Ska du avrunda uppåt?']] : []), [r1(d/L),'Du delade i fel ordning. Vilket tal ska delas med vilket?']] }); },
  varv(){ const [len, bana] = pick([[400,'En löparbana'],[200,'En inomhusbana'],[250,'En cykelbana']]), km = rnd(1,10), ans = km*1000/len;
    return numQ({ prompt:`${bana} är ${len} m runt. Hur många varv är ${km} km?`, answer:ans,
      hints:['Hur många meter är 1 km?',`${km} km = ${numSp(km*1000)} m. Räkna ${numSp(km*1000)} / ${len}.`],
      solution:`${km} km = ${numSp(km*1000)} m. ${numSp(km*1000)} / ${len} = ${fmt(ans)} varv.`,
      wrongs:[[len/(km*1000),'Du delade i fel ordning. Kan det bli mindre än ett varv?'],[km/len,'Gör om kilometer till meter först.']] }); },
  timMin(){ let m; do { m = rnd(70, 230); } while (m % 60 === 0 || m % 15 === 0);
    const h = Math.floor(m/60), rest = m - 60*h, sak = pick(['En bilresa','En tågresa','En båtresa']);
    const dec = disp(m/60).split('.')[1] || '', fel = parseInt(dec.slice(0, 2), 10);
    return numQ({ prompt:`${sak} tar ${m} minuter. Miniräknaren visar ${disp(m/60)} när du räknar ${m} / 60. Det är ${pl(h, 'hel timme', 'hela timmar')} och hur många minuter?`, answer:rest,
      hints:[`Hur många minuter är ${pl(h, 'hel timme', 'hela timmar')}?`,`${pl(h, 'timme', 'timmar')} = ${60*h} minuter. Hur många minuter är kvar av ${m}?`],
      solution:`${pl(h, 'timme', 'timmar')} = ${60*h} minuter. ${m} − ${60*h} = ${rest}. Resan tar ${pl(h, 'timme', 'timmar')} och ${pl(rest, 'minut', 'minuter')}.`,
      wrongs: fel !== rest ? [[fel,'Siffrorna efter punkten är inte minuter. Hur många minuter är de hela timmarna?']] : [] }); },
  felOrdning(){ const k = pick([4,5,6,8,10,12]), n = rnd(3, 12), tot = k*n, namn = pick(NAMN);
    return numQ({ prompt:`${namn} har ${tot} pennor och lägger ${k} i varje paket. ${namn} räknar ${k} / ${tot} på miniräknaren och får ${disp(k/tot)}. Hur många paket blir det?`, answer:n,
      hints:['Kan det bli mindre än ett paket? Vilket tal ska delas med vilket?',`Antalet pennor ska delas med antalet i varje paket: ${tot} / ${k}.`],
      solution:`${namn} delade i fel ordning. ${tot} / ${k} = ${n} paket. Kontroll: ${n} · ${k} = ${tot}.`,
      wrongs:[[k/tot,`Det är svaret som ${namn} fick. Är det rimligt med mindre än ett paket?`]] }); },

  /* Spår 3 */
  utanPunkt(){ let a, b, sa, sb; do { [sa, sb] = pick([[1,1],[2,0],[1,0]]); a = tiondel(11, 99); b = tiondel(11, 99); } while ((a*b) % 10 === 0);
    const fa = fmt(a/Math.pow(10, sa)), fb = fmt(b/Math.pow(10, sb)), k = sa + sb, ans = a*b/Math.pow(10, k);
    return numQ({ prompt:`Du ska räkna ${fa} · ${fb}, men punkt-knappen fungerar inte. Du räknar ${a} · ${b} = ${numSp(a*b)} i stället. Vad är rätt svar?`, answer:ans,
      hints:[`Hur många decimaler har ${fa} och ${fb} tillsammans?`,`Tillsammans ${decs(k)}. Flytta decimaltecknet i ${numSp(a*b)} så många steg åt vänster och kolla med ett överslag.`],
      solution:`${fa} har ${decs(sa)} och ${fb} har ${decs(sb)}. Tillsammans ${decs(k)}: ${numSp(a*b)} blir ${fmt(ans)}.`,
      wrongs:[0,1,2,3,4].filter(x => x !== k).map(x => [a*b/Math.pow(10, x), 'Räkna decimalerna i båda talen. Hur många är de tillsammans?']) }); },
  resten(){ let N, k; do { N = rnd(300, 1200); k = rnd(12, 30); } while (N % k === 0);
    const q = Math.floor(N/k), r = N - q*k;
    return numQ({ prompt:`En skola ska packa ${numSp(N)} böcker i lådor med ${k} böcker i varje. Miniräknaren visar ${disp(N/k)}. Hur många böcker blir över när de fulla lådorna är packade?`, answer:r,
      hints:['Hur många fulla lådor blir det? Titta på heltalet i displayen.',`${q} lådor rymmer ${q} · ${k} = ${numSp(q*k)} böcker. Hur många är kvar av ${numSp(N)}?`],
      solution:`Det blir ${q} fulla lådor. ${q} · ${k} = ${numSp(q*k)}. ${numSp(N)} − ${numSp(q*k)} = ${r}. ${r === 1 ? '1 bok blir' : `${r} böcker blir`} över.`,
      wrongs:[[q,'Det är antalet fulla lådor. Hur många böcker ryms i dem, och hur många blir kvar?'],[k - r,'Det är så många som fattas för att fylla en låda till. Hur många blir över?']] }); },
  cykeltur(){ const h = rnd(1,4), t = pick([1,2,3,4,6,7,8,9]), namn = pick(NAMN);
    return numQ({ prompt:`En cykeltur tar ${fmt(h + t/10)} timmar. ${namn} säger: ”Det är ${pl(h, 'timme', 'timmar')} och ${t*10} minuter.” Hur många minuter är det utöver ${pl(h, 'hel timme', 'hela timmar')}?`, answer:t*6,
      hints:['Hur många minuter har en timme? Är 0,1 timme 10 minuter?',`0,1 timme är 60 / 10 = 6 minuter. Hur mycket är 0,${t} timme?`],
      solution:`En timme har 60 minuter, inte 100. 0,1 timme = 6 minuter. 0,${t} timme = ${t} · 6 = ${t*6} minuter. Turen tar ${pl(h, 'timme', 'timmar')} och ${t*6} minuter.`,
      wrongs:[[t*10,`Det är vad ${namn} sa. En timme har 60 minuter. Hur mycket är 0,${t} av 60?`]] }); },
  vilketBrak(){ const rd = pick([2,4,5,8,20,25]), rn = pick(relPrim(1, rd - 1, rd)), [d1, d2] = shuffle([3,6,7,9,11,12]).slice(0, 2), n1 = pick(relPrim(1, d1 - 1, d1)), n2 = pick(relPrim(1, d2 - 1, d2));
    const ratt = `${rn}/${rd}`;
    return choiceQ({ instr:'Välj det bråk som stämmer.', prompt:'Du delar täljaren med nämnaren på miniräknaren. Vilket bråk ger ett decimaltal som tar slut?', options:[ratt, `${n1}/${d1}`, `${n2}/${d2}`], answer:ratt,
      hints:['Prova att dela täljaren med nämnaren. Tar decimalerna slut, eller fortsätter de?','Decimalerna tar slut när nämnaren bara byggs av tvåor och femmor, som 2, 4, 5, 8, 10, 20 och 25.'],
      solution:`${ratt} = ${fmt(rn/rd)}. Decimalerna tar slut. ${n1}/${d1} = ${disp(n1/d1).replace('.', ',')}… och ${n2}/${d2} = ${disp(n2/d2).replace('.', ',')}… fortsätter. Nämnaren ${rd} byggs bara av tvåor och femmor.`,
      diagnose: () => 'Inte riktigt. Dela täljaren med nämnaren. Fortsätter decimalerna hela displayen ut?' }); }
};

/* ---------- Del 5: Under noll (matematik-ak6-negativa-tal) ---------- */
const N = {
  /* Spår 1 */
  lasPrick(){ const v = -pick([1,3,5,7,9]);
    return numQ({ instr:NEG_INSTR, prompt:'Vilket tal står pricken vid?', answer:v, figure:FIG.tallinje(-10, 10, v),
      hints:['Ligger pricken till vänster eller till höger om noll? Till vänster är talen negativa.',`Börja på noll och räkna stegen åt vänster till pricken.`],
      solution:`Pricken står ${pl(-v, 'steg', 'steg')} till vänster om noll. Talet är ${negStr(v)}.`,
      wrongs:[[-v,'Rätt antal steg, men pricken ligger till vänster om noll. Vilket tecken ska talet ha?']] }); },
  minst(){ let t; do { t = shuffle([-10,-9,-8,-7,-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6]).slice(0, 3); } while (t.filter(x => x < 0).length < 2);
    const m = Math.min(...t), mestNeg = t.filter(x => x < 0).sort((a, b) => b - a)[0];
    return choiceQ({ instr:'Välj det tal som är minst.', prompt:`Vilket tal är minst: ${andList(t.map(negStr)).replace(' och ', ' eller ')}?`, options:t.map(negStr), answer:negStr(m),
      figure:FIG.tallinje(-10, 10),
      hints:['Vilket tal ligger längst till vänster på tallinjen?','Ju längre till vänster ett tal ligger, desto mindre är det.'],
      solution:`${negStr(m)} ligger längst till vänster på tallinjen av de tre talen. Därför är ${negStr(m)} minst.`,
      diagnose: raw => raw === negStr(mestNeg) && mestNeg !== m ? `Inte riktigt. ${negStr(mestNeg)} ligger närmare noll. För negativa tal gäller: ju längre från noll, desto mindre är talet.` : 'Inte riktigt. Titta på tallinjen. Vilket tal ligger längst till vänster?' }); },
  varmare(){ const a = rnd(1,8), b = rnd(1,8);
    return numQ({ prompt:`På morgonen var det ${negStr(-a)} °C. På eftermiddagen var det ${b} °C. Hur många grader varmare blev det?`, answer:a + b,
      figure:FIG.tallinje(-10, 10, -a),
      hints:['Räkna stegen på tallinjen. Hur många steg är det upp till noll?',`Från ${negStr(-a)} till 0 är det ${a} steg. Från 0 till ${b} är det ${b} steg till.`],
      solution:`${pl(a, 'grad', 'grader')} upp till noll och ${pl(b, 'grad', 'grader')} till. ${a} + ${b} = ${a + b} grader varmare.`,
      wrongs: a !== b ? [[Math.abs(b - a),`Räknade du ${Math.max(a,b)} − ${Math.min(a,b)}? Räkna stegen på tallinjen: först upp till noll, sedan vidare.`]] : [[0,'Det blev varmare. Räkna stegen på tallinjen: först upp till noll, sedan vidare.']] }); },
  kallare(){ const a = rnd(1,6), b = rnd(a + 1, 10), ans = a - b;
    return numQ({ instr:NEG_INSTR, prompt:`Det var ${a} °C. Sedan blev det ${b} grader kallare. Vilken temperatur är det nu?`, answer:ans,
      figure:FIG.tallinje(-10, 10, a),
      hints:['Kallare betyder att du går åt vänster på tallinjen. Hur många steg är det ner till noll?',`Från ${a} till 0 är det ${a} steg. Hur många steg till ska du gå?`],
      solution:`${a} steg ner till noll och ${b - a} steg till. ${a} − ${b} = ${negStr(ans)} °C.`,
      wrongs:[[-ans,'Rätt antal steg från noll, men hamnar du över eller under noll?'],[a + b,'Kallare betyder att temperaturen går ner. Ska du lägga till eller dra bort?']] }); },

  /* Spår 2 */
  rakna(){ const typ = rnd(0,2); let x, y, expr, ans, start;
    if (typ === 0) { x = rnd(1,6); y = rnd(x + 1, 10); expr = `${x} − ${y}`; ans = x - y; start = x; }
    else if (typ === 1) { x = rnd(1,9); y = rnd(1,9); expr = `−${x} + ${y}`; ans = y - x; start = -x; }
    else { x = rnd(1,5); y = rnd(1, 10 - x); expr = `−${x} − ${y}`; ans = -x - y; start = -x; }
    return numQ({ instr:NEG_INSTR, prompt:`Räkna ut ${expr}.`, answer:ans, figure:FIG.tallinje(-10, 10),
      hints:['Börja på det första talet på tallinjen. Plus betyder åt höger och minus åt vänster.',`Börja på ${negStr(start)} och gå ${y} steg åt ${typ === 1 ? 'höger' : 'vänster'}.`],
      solution:`Från ${negStr(start)} går du ${y} steg åt ${typ === 1 ? 'höger' : 'vänster'} och hamnar på ${negStr(ans)}.`,
      wrongs: ans !== 0 ? [[-ans,'Rätt avstånd från noll, men fel tecken. Hamnar du till höger eller till vänster om noll?']] : [] }); },
  ordna(){ let t; do { t = shuffle([-10,-8,-7,-5,-4,-3,-2,0,1,3,4,6,8]).slice(0, 4); } while (t.filter(x => x < 0).length < 2 || t.filter(x => x >= 0).length < 1 || new Set(t.map(Math.abs)).size < 4);
    const s = t.slice().sort((a, b) => a - b), abs = t.slice().sort((a, b) => Math.abs(a) - Math.abs(b));
    const rad = a => a.map(negStr).join(', '), ratt = rad(s);
    const opts = [ratt, rad(abs), rad(s.slice().reverse())];
    if (new Set(opts).size < 3) opts[1] = rad([s[1], s[0], ...s.slice(2)]);
    return choiceQ({ instr:'Välj den rad som stämmer.', prompt:`Vilken rad visar talen ${andList(t.map(negStr))} från minst till störst?`, options:opts, answer:ratt,
      hints:['Vilket tal ligger längst till vänster på tallinjen? Det är minst.','Negativa tal är mindre än noll. Ju längre från noll åt vänster, desto mindre.'],
      solution:`På tallinjen från vänster till höger: ${ratt}.`,
      diagnose: () => 'Inte riktigt. Ett negativt tal med en stor siffra, som −8, ligger långt till vänster. Det är mindre än −2.' }); },
  sjonk(){ const a = rnd(1,6), b = rnd(2,9), ans = -a - b;
    return numQ({ instr:NEG_INSTR, prompt:`Det var ${negStr(-a)} °C. Sedan sjönk temperaturen ${b} grader. Vilken temperatur blev det?`, answer:ans,
      hints:['Sjönk betyder att det blev kallare. Åt vilket håll går du på tallinjen?',`Börja på ${negStr(-a)} och gå ${b} steg åt vänster.`],
      solution:`${negStr(-a)} − ${b} = ${negStr(ans)} °C.`,
      wrongs:[[b - a,'Sjönk betyder kallare. Ska du gå åt höger eller åt vänster?'],[a + b,'Rätt antal grader från noll, men är det över eller under noll?']] }); },
  mittEmellan(){ let a, b; do { a = -rnd(1,9); b = rnd(1,9); } while ((a + b) % 2 !== 0);
    const ans = (a + b)/2;
    return numQ({ instr:NEG_INSTR, prompt:`Vilken temperatur ligger mitt emellan ${negStr(a)} °C och ${b} °C?`, answer:ans,
      figure:FIG.tallinje(-10, 10),
      hints:['Hur många grader är det från det lägre talet till det högre?',`Från ${negStr(a)} till ${b} är det ${b - a} grader. Gå hälften, alltså ${(b - a)/2} steg, från ${negStr(a)}.`],
      solution:`Avståndet är ${b - a} grader. Hälften är ${(b - a)/2}. ${negStr(a)} + ${(b - a)/2} = ${negStr(ans)} °C.`,
      wrongs:[[(b - a)/2,`Det är halva avståndet. Börja på ${negStr(a)} och gå så många steg. Var hamnar du?`]] }); },

  /* Spår 3 */
  vemHarRatt(){ const [s, b] = shuffle([2,3,4,5,6,7,8,9]).slice(0, 2).sort((x, y) => x - y), namn = pick(NAMN);
    const ratt = `${namn} har fel. −${b} ligger längre till vänster på tallinjen, så −${b} är mindre.`;
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${namn} säger: ”−${b} är större än −${s}, eftersom ${b} är större än ${s}.” Vad stämmer?`,
      options:[ratt, `${namn} har rätt. ${b} är större än ${s}, så −${b} är större än −${s}.`, `${namn} har fel. −${b} och −${s} är lika stora, eftersom båda är negativa.`], answer:ratt,
      hints:['Var ligger −' + b + ' och −' + s + ' på tallinjen?',`Tänk på temperatur: är −${b} °C varmare eller kallare än −${s} °C?`],
      solution:`−${b} ligger ${b - s} steg längre till vänster än −${s}. Det är också kallare: −${b} °C är kallare än −${s} °C. Därför är −${b} mindre än −${s}.`,
      diagnose: () => 'Inte riktigt. Tänk på temperatur. Är det kallare vid −8 °C eller vid −2 °C?' }); },
  dagbok(){ let t; do { t = Array.from({ length:5 }, () => rnd(-9, 4)); } while (Math.min(...t) >= 0 || Math.max(...t) < 0 || new Set(t).size < 4 || t.filter(x => x === Math.min(...t)).length > 1);
    const dag = ['måndag','tisdag','onsdag','torsdag','fredag'], lo = Math.min(...t), hi = Math.max(...t), ans = hi - lo;
    const fel = Math.abs(Math.abs(lo) - hi);
    return numQ({ prompt:`Temperaturen klockan sju: ${andList(t.map((v, i) => `${dag[i]} ${negStr(v)} °C`))}. Hur stor var skillnaden mellan den kallaste och den varmaste dagen?`, answer:ans,
      hints:['Vilken dag var kallast och vilken var varmast?',`Kallast var ${negStr(lo)} °C och varmast ${negStr(hi)} °C. Räkna stegen från ${negStr(lo)} upp till ${negStr(hi)}.`],
      solution:`Kallast: ${negStr(lo)} °C. Varmast: ${negStr(hi)} °C. ${negStr(hi)} − (${negStr(lo)}) = ${ans}. Skillnaden är ${pl(ans, 'grad', 'grader')}.`,
      wrongs: fel !== ans ? [[fel,'Räkna stegen på tallinjen: först upp till noll, sedan vidare.']] : [] }); },
  medel(){ let t; do { t = Array.from({ length:5 }, () => rnd(-8, 4)); } while (t.reduce((s, x) => s + x, 0) % 5 !== 0 || t.reduce((s, x) => s + x, 0) >= 0);
    const sum = t.reduce((s, x) => s + x, 0), ans = sum/5;
    return numQ({ instr:NEG_INSTR, prompt:`Under fem dagar var temperaturen ${andList(t.map(v => `${negStr(v)} °C`))}. Räkna ut medeltemperaturen.`, answer:ans,
      hints:['Lägg ihop alla temperaturer och dela med antalet dagar.',`Summan är ${t.map(negPar).join(' + ')} = ${negStr(sum)}. Dela nu med 5.`],
      solution:`${t.map(negPar).join(' + ')} = ${negStr(sum)}. ${negStr(sum)} / 5 = ${negStr(ans)} °C.`,
      wrongs:[[sum,'Det är summan. Vad ska summan delas med?'],[-ans,'Kolla tecknet. Summan är negativ. Vilket tecken får medelvärdet då?']] }); },
  minusMinus(){ const a = rnd(1,8), b = rnd(1,8), ans = a + b;
    return numQ({ instr:NEG_INSTR, prompt:`Vad blir ${a} − (−${b})? Tänk på skillnaden mellan ${a} °C och −${b} °C.`, answer:ans,
      hints:[`Hur många grader är det från −${b} °C upp till ${a} °C?`,`Från −${b} till 0 är det ${pl(b, 'grad', 'grader')}, och från 0 till ${a} är det ${pl(a, 'grad', 'grader')} till.`],
      solution:`Skillnaden mellan ${a} °C och −${b} °C är ${b} + ${a} = ${ans} grader. Därför är ${a} − (−${b}) = ${ans}.`,
      wrongs:[[a - b,`Tänk på temperaturen. Hur många grader är det mellan −${b} °C och ${a} °C på termometern?`]] }); }
};

/* ---------- Del 6: Hur mycket är 25 procent? (matematik-ak6-procent-av-antal) ---------- */
const P = {
  /* Spår 1 */
  femtio(){ const N = 2*rnd(6, 60), sak = pick(['elever','kulor','böcker','pärlor']);
    return numQ({ prompt:`Det finns ${N} ${sak}. Hur mycket är 50 % av ${N}?`, answer:N/2, figure:procentStapel(N, 2, 1),
      hints:['Hur stor del av hela är 50 %?','50 % är hälften. Dela med 2.'],
      solution:`50 % är hälften. ${N} / 2 = ${N/2}.`,
      wrongs:[...(N > 50 ? [[N - 50,`Du drog bort 50. Procent betyder hundradelar. Vad är hälften av ${N}?`]] : []), [N*2,'Ska svaret bli större eller mindre än hela?']] }); },
  tio(){ const N = 10*rnd(2, 40);
    return numQ({ prompt:`Räkna ut 10 % av ${N}.`, answer:N/10, figure:procentStapel(N, 10, 1),
      hints:['Hur många lika delar är 100 % delat i om varje del är 10 %?','10 % är en tiondel. Dela med 10.'],
      solution:`10 % är en tiondel. ${N} / 10 = ${N/10}.`,
      wrongs:[[N - 10,`Du drog bort 10. Hur mycket är en tiondel av ${N}?`]] }); },
  tjugofem(){ const N = 4*rnd(3, 30);
    return numQ({ prompt:`Räkna ut 25 % av ${N}.`, answer:N/4, figure:procentStapel(N, 4, 1),
      hints:['Hur många 25 % får plats i 100 %?','25 % är en fjärdedel. Dela med 4, eller ta hälften av hälften.'],
      solution:`25 % är en fjärdedel. ${N} / 4 = ${N/4}.`,
      wrongs:[[N/2,'Det är 50 %. Hur mycket är hälften av det?'],...(N > 25 ? [[N - 25,`Du drog bort 25. Hur mycket är en fjärdedel av ${N}?`]] : [])] }); },
  somBrak(){ const BR = { 50:'1/2', 25:'1/4', 10:'1/10', 20:'1/5', 75:'3/4' }, p = +pick(Object.keys(BR)), ratt = BR[p];
    const andra = shuffle(Object.keys(BR).filter(k => +k !== p).map(k => BR[k]));
    const fel2 = p === 10 ? andra[1] : `1/${p}`;
    return choiceQ({ instr:'Välj det bråk som stämmer.', prompt:`Vilket bråk är lika mycket som ${p} %?`, options:[ratt, andra[0], fel2], answer:ratt,
      hints:['Procent betyder hundradelar. Hur skriver du ' + p + ' % som hundradelar?',`${p} % = ${p}/100. Förkorta så långt det går.`],
      solution:`${p} % = ${p}/100 = ${ratt}.`,
      diagnose: () => 'Inte riktigt. Skriv procenten som hundradelar och förkorta. Vilket bråk blir det?' }); },

  /* Spår 2 */
  huvud(){ const p = pick([20,30,40,5,15,75]); let N;
    if (p === 5 || p === 15) N = 20*rnd(2, 20); else if (p === 75) N = 4*rnd(5, 40); else N = 10*rnd(3, 40);
    const ans = N*p/100;
    const h2 = p === 5 ? `10 % av ${N} är ${N/10}. 5 % är hälften av det.` : p === 15 ? `10 % av ${N} är ${N/10} och 5 % är ${N/20}. Lägg ihop.` : p === 75 ? `25 % av ${N} är ${N/4}. 75 % är tre sådana.` : `10 % av ${N} är ${N/10}. ${p} % är ${p/10} sådana.`;
    const sol = p === 5 ? `10 % = ${N/10}. 5 % = ${N/10} / 2 = ${fmt(ans)}.` : p === 15 ? `10 % = ${N/10} och 5 % = ${N/20}. ${N/10} + ${N/20} = ${ans}.` : p === 75 ? `25 % = ${N/4}. 75 % = 3 · ${N/4} = ${ans}.` : `10 % = ${N/10}. ${p} % = ${p/10} · ${N/10} = ${ans}.`;
    return numQ({ prompt:`Räkna ut ${p} % av ${N} i huvudet.`, answer:ans,
      hints:[p === 75 ? `Hur mycket är 25 % av ${N}?` : `Hur mycket är 10 % av ${N}?`, h2], solution:sol,
      wrongs:[...(N > p ? [[N - p,`Du drog bort ${p}. Procent betyder hundradelar. Hur mycket är 10 % av ${N}?`]] : []), [N/10, p === 75 ? 'Det är 10 %. Hur mycket är 25 %?' : `Det är 10 %. Hur mycket är ${p} %?`]] }); },
  rimligt(){ let p, N, pr, Nr; do { p = pick([18,47,9,23,12,34,52,28]); N = rnd(110, 1290); pr = Math.round(p/10)*10; Nr = Math.round(N/100)*100; } while (N % 100 === 0);
    const ans = p*N/100, ov = pr*Nr/100, ratt = numSp(ans);
    return choiceQ({ instr:'Välj det svar som är rimligt.', prompt:`Vilket svar är rimligt för ${p} % av ${numSp(N)}? Gör ett överslag.`, options:[ratt, numSp(ans*10), numSp(ans/10)], answer:ratt,
      hints:[`Avrunda: ${p} % är ungefär ${pr} % och ${numSp(N)} är ungefär ${numSp(Nr)}.`,`${pr} % av ${numSp(Nr)} = ${numSp(ov)}. Vilket svar ligger nära det?`],
      solution:`Överslag: ${pr} % av ${numSp(Nr)} = ${numSp(ov)}. Med miniräknaren: ${fmt(p/100)} · ${numSp(N)} = ${numSp(ans)}.`,
      diagnose: () => 'Inte riktigt. Jämför med överslaget. Är svaret tio gånger för stort eller för litet?' }); },
  problem(){ const N = 20*rnd(10, 30), p = pick([15,35,45,5,25,55]), ans = N*p/100;
    const sak = pick([[`En skola har ${N} elever.`, `${p} % cyklar till skolan. Hur många elever cyklar?`],[`Ett bibliotek har ${N} böcker på en hylla.`, `${p} % av dem är serier. Hur många böcker är serier?`],[`En idrottsförening har ${N} medlemmar.`, `${p} % spelar innebandy. Hur många medlemmar spelar innebandy?`]]);
    return numQ({ prompt:`${sak[0]} ${sak[1]}`, answer:ans,
      hints:[`Hur mycket är 10 % av ${N}? Och 5 %?`,p > 5 ? `10 % = ${N/10} och 5 % = ${N/20}. ${p} % = ${Math.floor(p/10)} · 10 % + 5 %.` : `10 % = ${N/10}. 5 % är hälften av 10 %.`],
      solution:`10 % = ${N/10} och 5 % = ${N/20}.${p === 5 ? '' : ` ${p} % = ${Math.floor(p/10)} · ${N/10} + ${N/20} = ${ans}.`}`,
      wrongs:[[N/10,`Det är 10 %. Hur mycket är ${p} %?`]] }); },
  kvar(){ let N, p, typ; do { typ = rnd(0,1); N = typ ? 10*rnd(10, 40) : pick([80,90,100,120,140,150]); p = pick([20,25,30,35,40,60,75]); } while ((N*p) % 100 !== 0);
    const sett = N*p/100, ans = N - sett, namn = pick(NAMN);
    const t = typ ? [`En bok har ${N} sidor. ${namn} har läst ${p} %. Hur många sidor är kvar?`, 'läst', 'sidor'] : [`En film är ${N} minuter. ${namn} har sett ${p} %. Hur många minuter är kvar?`, 'sett', 'minuter'];
    return numQ({ prompt:t[0], answer:ans,
      hints:[`Hur många procent är kvar? Eller: hur mycket är ${p} % av ${N}?`,`${p} % av ${N} = ${sett}. Dra bort det från ${N}.`],
      solution:`${p} % av ${N} = ${sett} ${t[2]}. ${N} − ${sett} = ${ans} ${t[2]} kvar. Du kan också räkna ${100 - p} % av ${N} = ${ans}.`,
      wrongs:[[sett,`Det är så mycket som ${namn} har ${t[1]}. Hur mycket är kvar?`]] }); },

  /* Spår 3 */
  likaMycket(){ let p, N, q; do { p = pick([5,10,20,25,50]); N = 100*rnd(1, 8); q = pick([p*2, p*4, p/2]); } while (q >= 100 || q % 5 !== 0 || (N*p) % q !== 0 || (N*p) % 100 !== 0);
    const v = N*p/100, ans = N*p/q, k = q/p;
    return numQ({ prompt:`${p} % av ${N} är lika mycket som ${q} % av vilket tal?`, answer:ans,
      hints:[`Räkna först ${p} % av ${N}.`,`${p} % av ${N} = ${v}. ${k > 1 ? `${q} % är ${k} gånger så många procent. Ska talet då bli större eller mindre?` : `${q} % är hälften så många procent. Ska talet då bli större eller mindre?`}`],
      solution:`${p} % av ${N} = ${v}. ${k > 1 ? `Procenten blir ${k} gånger större, så talet ska bli ${k === 2 ? 'hälften så stort' : 'en fjärdedel så stort'}: ${N} / ${k} = ${ans}.` : `Procenten blir hälften, så talet ska bli dubbelt så stort: ${N} · 2 = ${ans}.`} Kontroll: ${q} % av ${ans} = ${v}.`,
      wrongs:[[N*q/p,'Åt vilket håll ska talet ändras? Kontrollera ditt svar: blir det samma värde?'],[v,`Det är ${p} % av ${N}. Vilket tal har ${q} % som är lika med ${v}?`]] }); },
  klasser(){ let tA, tB, cA, cB, pA, pB; do { [tA, tB] = shuffle([20,25,50]).slice(0, 2); cA = rnd(5, tA - 3); cB = rnd(5, tB - 3); pA = cA*100/tA; pB = cB*100/tB; } while (pA === pB && Math.random() < .7);
    const ratt = pA > pB ? 'Klass A' : pB > pA ? 'Klass B' : 'Lika stort i båda klasserna';
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`I klass A vill ${cA} av ${tA} elever ha friluftsdag. I klass B vill ${cB} av ${tB} elever det. Var är intresset störst?`,
      options:['Klass A', 'Klass B', 'Lika stort i båda klasserna'], answer:ratt,
      hints:['Klasserna är olika stora. Jämför i procent i stället för antal.',`${cA} av ${tA} = ${cA}/${tA}. Förläng så att nämnaren blir 100.`],
      solution:`Klass A: ${cA}/${tA} = ${pA}/100 = ${pA} %. Klass B: ${cB}/${tB} = ${pB}/100 = ${pB} %. ${pA === pB ? 'Intresset är lika stort.' : `Intresset är störst i ${ratt === 'Klass A' ? 'klass A' : 'klass B'}.`}`,
      diagnose: () => 'Inte riktigt. Flest elever betyder inte störst andel. Räkna om båda till procent.' }); },
  procentAvProcent(){ let p1, p2, N; do { p1 = pick([10,20,25,50]); p2 = pick([10,20,25,50]); N = pick([200,400,600,800,1000]); } while ((N*p2) % 100 !== 0 || (N*p2/100*p1) % 100 !== 0);
    const mid = N*p2/100, ans = mid*p1/100;
    return numQ({ prompt:`Räkna ut ${p1} % av ${p2} % av ${numSp(N)}.`, answer:ans,
      hints:[`Börja inifrån: hur mycket är ${p2} % av ${numSp(N)}?`,`${p2} % av ${numSp(N)} = ${mid}. Räkna nu ${p1} % av ${mid}.`],
      solution:`${p2} % av ${numSp(N)} = ${mid}. ${p1} % av ${mid} = ${fmt(ans)}. Det är samma sak som ${fmt(p1*p2/100)} % av ${numSp(N)}.`,
      wrongs:[[N*(p1 + p2)/100,'Du lade ihop procenten. Räkna i två steg: först den ena procenten, sedan den andra.'],[N*p1/100,`Det är ${p1} % av ${numSp(N)}. Ta först ${p2} % av ${numSp(N)}.`],[mid,`Det är ${p2} % av ${numSp(N)}. Ta nu ${p1} % av det.`]] }); },
  mest(){ let par; do { par = Array.from({ length:3 }, () => { const p = pick([10,20,25,30,40,50,75]); const st = p === 25 || p === 75 ? 4 : p === 50 ? 2 : 10; return [p, st*rnd(Math.ceil(20/st), Math.floor(200/st))]; }); } while (new Set(par.map(([p, n]) => p*n)).size < 3 || new Set(par.map(([p]) => p)).size < 3);
    const v = par.map(([p, n]) => p*n/100), max = Math.max(...v), txt = par.map(([p, n]) => `${p} % av ${n}`), ratt = txt[v.indexOf(max)];
    return choiceQ({ instr:'Välj det som är mest.', prompt:`Vilket är mest: ${andList(txt).replace(' och ', ' eller ')}?`, options:txt, answer:ratt,
      hints:['Räkna ut vart och ett. Börja med 10 %, hälften eller en fjärdedel.','En större procent behöver inte ge mest. Det beror också på talet.'],
      solution:`${txt.map((t, i) => `${t} = ${fmt(v[i])}`).join('. ')}. Mest är ${ratt}.`,
      diagnose: () => 'Inte riktigt. Räkna ut alla tre. Den största procenten ger inte alltid mest.' }); }
};

omrade({
  arskurs:6, amne:'matematik', omrade:'taluppfattning-och-tals-anvandning', namn:'Taluppfattning och tals användning',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak6-brak-pa-tallinjen', spar:1, uppgift:B.lasAv },
    { del:'matematik-ak6-multiplicera-decimaltal', spar:1, uppgift:M.gangerHel },
    { del:'matematik-ak6-dividera-decimaltal', spar:1, uppgift:DV.vaxla },
    { del:'matematik-ak6-miniraknare-och-rimlighet', spar:2, uppgift:MR.timMin },
    { del:'matematik-ak6-negativa-tal', spar:2, uppgift:N.rakna },
    { del:'matematik-ak6-procent-av-antal', spar:3, uppgift:P.procentAvProcent },
    { del:'matematik-ak6-brak-pa-tallinjen', spar:3, uppgift:B.mitt },
    { del:'matematik-ak6-dividera-decimaltal', spar:3, uppgift:DV.storNamnare }
  ],
  delar:{
    'matematik-ak6-brak-pa-tallinjen':{
      titel:'Bråk på tallinjen',
      forklaring:[
        'Ett [[bråk]] kan stå på en [[tallinje]]. [[Nämnaren]] säger hur många lika delar varje hel är delad i. [[Täljaren]] säger hur många sådana steg du går från 0.',
        'När täljaren är större än nämnaren hamnar bråket efter 1. Det är ett [[bråk större än 1]]. 5/3 är fem tredjedelssteg, alltså 1 hel och 2/3.',
        '1 2/3 kallas [[blandad form]]: hela tal och ett bråk tillsammans. Samma punkt kan ha flera namn: 3/3 = 1 och 6/3 = 2.'
      ],
      exempel:{ titel:'Exempel: var står 11/4?', steg:['Nämnaren är 4. Varje hel är delad i fyra delar.','Täljaren är 11. Gå 11 fjärdedelssteg från 0.','Efter 4 steg är du på 1 och efter 8 steg på 2. Tre steg till.','11/4 = 2 3/4. Det står tre streck efter 2.'] },
      ord:{
        'bråk':'Ett tal som visar delar av en hel, till exempel 3/4.',
        'tallinje':'En linje där talen står i ordning. Till höger blir talen större.',
        'nämnaren':'Talet under bråkstrecket. Det visar hur många lika delar en hel är delad i.',
        'täljaren':'Talet över bråkstrecket. Det visar hur många delar det är.',
        'bråk större än 1':'Ett bråk där täljaren är större än nämnaren, till exempel 7/4.',
        'blandad form':'Ett tal skrivet med hela och ett bråk, till exempel 1 3/4.'
      },
      antal:8,
      spar:{
        1:[B.lasAv, B.helaIBrak, B.efterEtt, B.repet],
        2:[B.tillBrak, B.tillBlandad, B.sjattedelar, B.storst],
        3:[B.zooma, B.narmast1, B.mitt, B.ordna]
      }
    },
    'matematik-ak6-multiplicera-decimaltal':{
      titel:'Multiplicera decimaltal',
      forklaring:[
        'Gör ett [[överslag]] först. Avrunda talen och räkna ungefär. Då vet du ungefär hur stort svaret ska bli.',
        'Multiplicera sedan som om talen vore heltal. Svaret får lika många decimaler som [[faktorerna|faktor]] har tillsammans. Överslaget visar att [[decimaltecknet]] står rätt.',
        'Multiplicerar du med ett tal som är mindre än 1 blir [[produkten]] mindre än det andra talet. I en [[hundraruta]] ser du varför: 0,3 · 0,2 är 6 rutor av 100.'
      ],
      exempel:{ titel:'Exempel: 2,4 · 3', steg:['Överslag: 2 · 3 = 6 och 3 · 3 = 9. Svaret ligger mellan 6 och 9.','Räkna som heltal: 24 · 3 = 72.','2,4 har en decimal. Svaret får en decimal: 7,2.'] },
      ord:{
        'överslag':'En snabb uträkning med avrundade tal, så att du vet ungefär vad svaret blir.',
        'faktor':'Ett av talen som multipliceras. I 2,4 · 3 är 2,4 och 3 faktorer.',
        'decimaltecknet':'Kommatecknet som skiljer hela från tiondelar, som i 7,2.',
        'produkten':'Svaret i en multiplikation.',
        'hundraruta':'En ruta med 10 gånger 10 små rutor. Hela rutan är 1 och varje liten ruta är en hundradel.'
      },
      antal:8,
      spar:{
        1:[M.gangerHel, M.plankor, M.hundraruta, M.priser],
        2:[M.decDec, M.franHeltal, M.storreMindre, M.tyget],
        3:[M.smaFaktorer, M.vemHarRatt, M.mindreAnBada, M.saknas]
      }
    },
    'matematik-ak6-dividera-decimaltal':{
      titel:'Dividera decimaltal',
      forklaring:[
        'Gör ett [[överslag]] först. Då ser du om svaret blir [[rimligt|rimlighet]].',
        'Dela de hela först och växla det som blir över till tiondelar. 8,4 är 84 tiondelar, och 84 tiondelar / 3 = 28 tiondelar = 2,8.',
        'I [[kort division]] står decimaltecknet i [[kvoten]] rakt ovanför decimaltecknet i talet du delar. Går det inte jämnt ut fyller du på med en nolla: 9,3 = 9,30.',
        'Kolla med gånger: 2,8 · 3 = 8,4.'
      ],
      exempel:{ titel:'Exempel: 8,4 / 3', steg:['Överslag: 9 / 3 = 3. Svaret blir ungefär 3.','8 hela / 3 = 2 hela. 2 hela blir över.','2 hela är 20 tiondelar. 20 + 4 = 24 tiondelar. 24 / 3 = 8 tiondelar.','Svaret är 2,8. Kontroll: 2,8 · 3 = 8,4.'] },
      ord:{
        'överslag':'En snabb uträkning med avrundade tal, så att du vet ungefär vad svaret blir.',
        'rimlighet':'Att svaret passar ihop med frågan och med överslaget.',
        'kort division':'Ett sätt att skriva division där du delar en siffra i taget och skriver resten som en liten siffra.',
        'kvoten':'Svaret i en division.'
      },
      antal:8,
      spar:{
        1:[DV.delaLika, DV.vaxla, DV.bandet, DV.rimligt],
        2:[DV.overslag, DV.nollaISvaret, DV.fyllPa, DV.granska],
        3:[DV.storNamnare, DV.aldrigJamnt, DV.sammaSvar, DV.bakvand]
      }
    },
    'matematik-ak6-miniraknare-och-rimlighet':{
      titel:'Miniräknare och rimlighet',
      forklaring:[
        'Gör ett [[överslag]] innan du trycker på [[miniräknaren]]. Stämmer svaret inte med överslaget, tryck igen.',
        'Läs av [[displayen]]. Punkten är decimaltecknet, en [[decimalpunkt]]: 4.5 betyder 4,5.',
        'Tolka svaret i problemet. Långa decimaler kan du [[avrunda]]. Svaret måste passa frågan: hela bord, kronor och öre, timmar och minuter. En timme har 60 minuter, så 2.25 timmar är 2 timmar och 15 minuter.'
      ],
      exempel:{ titel:'Exempel: 135 minuter i timmar', steg:['Överslag: 120 minuter är 2 timmar.','Tryck 135 / 60. Displayen visar 2.25.','2.25 är 2 hela timmar och 0,25 timme. 0,25 är en fjärdedel.','En fjärdedel av 60 minuter är 15 minuter. Svaret är 2 timmar och 15 minuter.'] },
      ord:{
        'överslag':'En snabb uträkning med avrundade tal, så att du vet ungefär vad svaret blir.',
        'miniräknaren':'En räknare där du trycker in talen och får svaret.',
        'displayen':'Rutan på miniräknaren där talen och svaret syns.',
        'decimalpunkt':'Punkten som miniräknaren använder i stället för kommatecken.',
        'avrunda':'Att byta ett tal mot ett närliggande tal med färre siffror, till exempel 2,666 till 2,7.'
      },
      antal:8,
      spar:{
        1:[MR.tid, MR.bord, MR.tryckfel, MR.kronor],
        2:[MR.avrunda, MR.varv, MR.timMin, MR.felOrdning],
        3:[MR.utanPunkt, MR.resten, MR.cykeltur, MR.vilketBrak]
      }
    },
    'matematik-ak6-negativa-tal':{
      titel:'Under noll',
      forklaring:[
        '[[Negativa tal]] är mindre än noll, till exempel −3. På [[tallinjen]] ligger de till vänster om noll.',
        'Ju längre från noll åt vänster ett tal ligger, desto mindre är det. −8 är mindre än −2. Tänk på [[temperatur]]: −8 °C är kallare än −2 °C.',
        'Plus betyder att du går åt höger på tallinjen. Minus betyder att du går åt vänster. [[Skillnaden]] mellan två tal är antalet steg mellan dem.'
      ],
      exempel:{ titel:'Exempel: från −4 °C till 3 °C', steg:['Börja på −4 på tallinjen.','Det är 4 steg upp till noll.','Från noll till 3 är det 3 steg till.','4 + 3 = 7. Det blev 7 grader varmare.'] },
      ord:{
        'negativa tal':'Tal som är mindre än noll, till exempel −3.',
        'tallinjen':'En linje där talen står i ordning. Till höger blir talen större, till vänster mindre.',
        'temperatur':'Hur varmt eller kallt det är, mätt i grader (°C).',
        'skillnaden':'Hur många steg det är mellan två tal.'
      },
      antal:8,
      spar:{
        1:[N.lasPrick, N.minst, N.varmare, N.kallare],
        2:[N.rakna, N.ordna, N.sjonk, N.mittEmellan],
        3:[N.vemHarRatt, N.dagbok, N.medel, N.minusMinus]
      }
    },
    'matematik-ak6-procent-av-antal':{
      titel:'Hur mycket är 25 procent?',
      forklaring:[
        '[[Procent]] betyder hundradelar. 100 % är hela antalet.',
        '[[Procent av ett antal]] kan räknas på flera sätt. Som bråk: 50 % är hälften och 25 % är en fjärdedel. Via 10 %: dela med 10 och räkna vidare. Som decimaltal på [[miniräknaren]]: 25 % av 80 är 0,25 · 80.',
        'Det smarta sättet beror på talen. Jämna tal räknar du ofta med [[huvudräkning]]. Med krångliga tal gör du ett [[överslag]] och använder miniräknaren.'
      ],
      exempel:{ titel:'Exempel: 25 % av 80', steg:['25 % är en fjärdedel. 80 / 4 = 20.','Ett annat sätt: 10 % av 80 är 8. 25 % är 8 + 8 + 4 = 20.','På miniräknaren: 0,25 · 80 = 20.'] },
      ord:{
        'procent':'Hundradelar. 25 % betyder 25 hundradelar.',
        'procent av ett antal':'En del av ett antal, till exempel 25 % av 80 elever.',
        'miniräknaren':'En räknare där du trycker in talen och får svaret.',
        'huvudräkning':'Att räkna i huvudet utan att skriva.',
        'överslag':'En snabb uträkning med avrundade tal, så att du vet ungefär vad svaret blir.'
      },
      antal:8,
      spar:{
        1:[P.femtio, P.tio, P.tjugofem, P.somBrak],
        2:[P.huvud, P.rimligt, P.problem, P.kvar],
        3:[P.likaMycket, P.klasser, P.procentAvProcent, P.mest]
      }
    }
  }
});

})();
/* === SLUT: taluppfattning-och-tals-anvandning (matematik åk 6) === */
/* === SLUT: taluppfattning-och-tals-anvandning === */

/* === OMRÅDE: algebra === */
/* === OMRÅDE: algebra === */
/* ==========================================================
   ELEVGUIDEN – MATEMATIK ÅRSKURS 6, OMRÅDET ALGEBRA
   Delar som i Lektionsguiden (se innehall/struktur.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje uppgift är en funktion som ger nya tal varje gång.
   Gånger skrivs · och delat skrivs / (som i Lektionsguiden åk 4–6).
   Som i lektionerna skrivs 5 · x kort som 5x.
   ========================================================== */
(function(){

/* ---------- Hjälp ---------- */
const NAMN = ['Amira','Elias','Noah','Sara','Liam','Hiba','Omar','Maja','Yusuf','Ella'];
const tvaNamn = () => shuffle(NAMN).slice(0, 2);
/* Genitiv: Omar -> Omars, Elias -> Elias */
const gen = nm => nm.endsWith('s') ? nm : nm + 's';
/* Singular eller plural: st(1, 'ruta', 'rutor') -> 1 ruta */
const st = (n, en, fler) => `${n} ${n === 1 ? en : fler}`;
/* 5 och x -> 5x, 1 och x -> x */
const kx = (p, v='x') => p === 1 ? v : `${p}${v}`;
/* Uttryck p·v + k eller p·v − k, kort skrivet: 3x + 4 */
const ut = (p, k, v='x') => kx(p, v) + (k > 0 ? ` + ${k}` : k < 0 ? ` − ${-k}` : '');
/* Ett tal minus ett annat, med riktigt minustecken */
const pm = k => k < 0 ? `− ${-k}` : `+ ${k}`;
/* Tre eller fler olika alternativ: rätt svar + felaktiga (dubbletter tas bort) */
const alt = (ratt, fel, n=3) => [ratt, ...[...new Set(fel)].filter(f => f !== ratt).slice(0, n - 1)];
const r2 = x => Math.round(x*100)/100;
const IN = '\u00a0\u00a0\u00a0\u00a0';          /* indrag för rader inuti en upprepning */
/* Programmet som en lista med rader. nr: visa radnummer. */
const kod = (rader, nr=false) => FIG.lastext('Programmet', rader.map((r, i) => nr ? `${i+1}\u00a0\u00a0${r}` : r));

/* ---------- Figurer ---------- */
/* Våg i balans: p lådor med x och k kulor på vänster sida, r kulor på höger sida */
function vag(p, k, r){
  const W = 300, half = 124, rowH = 26;
  const place = (items, x0) => { const out = []; let x = x0, row = 0;
    for (const it of items) { const w = it === 'box' ? 28 : 18; if (x + w > x0 + half) { x = x0; row++; } out.push([it, x, row]); x += w; }
    return out; };
  const L = place([...Array(p).fill('box'), ...Array(k).fill('ball')], 14), R = place(Array(r).fill('ball'), 162);
  const rows = Math.max(...[...L, ...R].map(a => a[2])) + 1, beam = 20 + rows*rowH, H = beam + 44;
  let t = `<line x1="10" y1="${beam}" x2="${W-10}" y2="${beam}" stroke="currentColor" stroke-width="3"/><polygon points="${W/2},${beam} ${W/2-16},${beam+30} ${W/2+16},${beam+30}" fill="none" stroke="currentColor" stroke-width="2.5"/>`;
  for (const [it, x, row] of [...L, ...R]) {
    const yb = beam - 2 - row*rowH;
    if (it === 'box') t += `<rect x="${x+2}" y="${yb-24}" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"/><text x="${x+14}" y="${yb-7}" text-anchor="middle">x</text>`;
    else t += `<circle cx="${x+9}" cy="${yb-9}" r="7" stroke="currentColor" stroke-width="1.5" style="fill:var(--n-terracotta-soft)"/>`;
  }
  const v = `${p === 1 ? 'en låda märkt x' : `${p} lådor märkta x`}${k ? ` och ${st(k, 'kula', 'kulor')}` : ''}`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="En våg i balans. På vänster sida ligger ${v}. På höger sida ligger ${st(r, 'kula', 'kulor')}.">${t}</svg>`;
}
/* Stapelmodell. typ 'ganger': hela stapeln är r och delas i p delar som heter x.
   typ 'delat': hela stapeln heter x och delas i p delar som är q var. */
function stapel(typ, p, v){
  const W = 300, x0 = 20, w = 260, d = w / p;
  let t = `<line x1="${x0}" y1="22" x2="${x0+w}" y2="22" stroke="currentColor" stroke-width="1.5"/><line x1="${x0}" y1="16" x2="${x0}" y2="28" stroke="currentColor" stroke-width="1.5"/><line x1="${x0+w}" y1="16" x2="${x0+w}" y2="28" stroke="currentColor" stroke-width="1.5"/>`;
  t += `<text x="${x0+w/2}" y="14" text-anchor="middle">${typ === 'ganger' ? v : 'x'}</text>`;
  for (let i = 0; i < p; i++) t += `<rect x="${x0+i*d}" y="36" width="${d}" height="34" stroke="currentColor" stroke-width="2" style="fill:var(--n-terracotta-soft);fill-opacity:.35"/><text x="${x0+i*d+d/2}" y="58" text-anchor="middle">${typ === 'ganger' ? 'x' : v}</text>`;
  const lbl = typ === 'ganger' ? `En stapel som är ${v} lång. Den är delad i ${p} lika delar som heter x.` : `En stapel som heter x. Den är delad i ${p} lika delar som är ${v} var.`;
  return `<svg viewBox="0 0 ${W} 80" role="img" aria-label="${lbl}">${t}</svg>`;
}
/* Mönster av rutor: figur 1, 2 och 3. typ 'L' (2n + 1), 'T' (3n + 1), 'plus' (4n + 1) */
const MONSTER = {
  L:{ p:2, mitt:'rutan i hörnet', besk:'Varje figur har en ruta i hörnet, en arm åt höger och en arm uppåt.', arms:[[1,0],[0,-1]] },
  T:{ p:3, mitt:'rutan i mitten', besk:'Varje figur har en ruta i mitten och armar åt vänster, åt höger och uppåt.', arms:[[1,0],[-1,0],[0,-1]] },
  plus:{ p:4, mitt:'rutan i mitten', besk:'Varje figur har en ruta i mitten och armar åt fyra håll.', arms:[[1,0],[-1,0],[0,-1],[0,1]] }
};
function monsterFig(typ){
  const M = MONSTER[typ], s = 12, gap = 22;
  const figs = [1,2,3].map(n => { const c = [[0,0]]; for (const [dx,dy] of M.arms) for (let i = 1; i <= n; i++) c.push([dx*i, dy*i]); return c; });
  const box = figs.map(c => { const xs = c.map(a => a[0]), ys = c.map(a => a[1]); return { minX:Math.min(...xs), minY:Math.min(...ys), w:Math.max(...xs)-Math.min(...xs)+1, h:Math.max(...ys)-Math.min(...ys)+1 }; });
  const totW = box.reduce((a, b) => a + b.w*s, 0) + 2*gap, maxH = Math.max(...box.map(b => b.h))*s;
  const W = 300, H = maxH + 36; let x = (W - totW) / 2, t = '';
  figs.forEach((c, i) => { const b = box[i], yTop = 6 + (maxH - b.h*s);
    for (const [cx, cy] of c) t += `<rect x="${x + (cx - b.minX)*s}" y="${yTop + (cy - b.minY)*s}" width="${s}" height="${s}" stroke="currentColor" stroke-width="1.2" style="fill:var(--n-terracotta-soft)"/>`;
    t += `<text x="${x + b.w*s/2}" y="${maxH + 28}" text-anchor="middle" font-size="13">Figur ${i+1}</text>`;
    x += b.w*s + gap; });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Tre figurer av rutor i ett mönster. ${M.besk} I figur 1 är varje arm 1 ruta, i figur 2 är den 2 rutor och i figur 3 är den 3 rutor.">${t}</svg>`;
}

/* ---------- Del 1: Sätt in värden i uttryck (matematik-ak6-satt-in-varden) ---------- */
const S = {
  /* Spår 1 */
  plus(){ const v=pick(['x','y','a','n']), k=rnd(3,15), n=rnd(2,12), ans=n+k;
    return numQ({ prompt:`Räkna ut värdet av ${v} + ${k} när ${v} = ${n}.`, answer:ans,
      hints:[`Vilket tal ska stå i stället för ${v}?`,`Skriv ${n} i stället för ${v}: ${n} + ${k}.`],
      solution:`${v} + ${k} = ${n} + ${k} = ${ans}.`,
      wrongs:[[n*k,`Det står plus mellan ${v} och ${k}. Vad blir ${n} + ${k}?`]] }); },
  ganger(){ const v=pick(['x','y','a','n']), p=rnd(2,9), n=rnd(2,9), ans=p*n;
    return numQ({ prompt:`Räkna ut värdet av ${kx(p, v)} när ${v} = ${n}.`, answer:ans,
      hints:[`Vad betyder ${kx(p, v)}? Vilket räknetecken står osynligt mellan ${p} och ${v}?`,`${kx(p, v)} betyder ${p} · ${v}. Räkna ${p} · ${n}.`],
      solution:`${kx(p, v)} = ${p} · ${n} = ${ans}.`,
      wrongs:[[+`${p}${n}`,`Du skrev siffrorna bredvid varandra. ${kx(p, v)} betyder ${p} · ${v}. Vad blir ${p} · ${n}?`],[p+n,`${kx(p, v)} betyder ${p} gånger ${v}. Vad blir ${p} · ${n}?`]] }); },
  gangerPlus(){ const v=pick(['x','y','a']), p=rnd(2,6), k=rnd(1,9), n=rnd(2,9), ans=p*n+k;
    return numQ({ prompt:`Räkna ut värdet av ${ut(p, k, v)} när ${v} = ${n}. Du kan fylla i så här: ${p} · ___ + ${k} = ___ + ${k} = ___`, answer:ans,
      hints:['Byt bokstaven mot talet. Vad räknar du först, gånger eller plus?',`${p} · ${n} = ${p*n}. Lägg sedan till ${k}.`],
      solution:`${ut(p, k, v)} = ${p} · ${n} + ${k} = ${p*n} + ${k} = ${ans}.`,
      wrongs:[[+`${p}${n}`+k,`${kx(p, v)} är ${p} · ${v}, inte siffrorna bredvid varandra. Vad blir ${p} · ${n}?`],[p*(n+k),'Vad räknar du först, gånger eller plus?']] }); },
  minus(){ const v=pick(['x','y','a']), p=rnd(2,4), n=rnd(2,6), s=p*n+rnd(3,20), ans=s-p*n;
    return numQ({ prompt:`Räkna ut värdet av ${s} − ${kx(p, v)} när ${v} = ${n}. Du kan fylla i så här: ${s} − ${p} · ___ = ${s} − ___ = ___`, answer:ans,
      hints:[`Vad betyder ${kx(p, v)}? Räkna ut det först.`,`${p} · ${n} = ${p*n}. Dra sedan bort ${p*n} från ${s}.`],
      solution:`${s} − ${p} · ${n} = ${s} − ${p*n} = ${ans}.`,
      wrongs:[[(s-p)*n,`Du räknade ${s} − ${p} först. Vilket räknesätt ska räknas före minus?`],[s-p-n,`${kx(p, v)} betyder ${p} · ${v}. Vad blir ${p} · ${n}?`]] }); },

  /* Spår 2 */
  delat(){ const d=pick([2,3,4,5]), q=rnd(2,9), n=d*q, k=rnd(1,12), ans=q+k;
    return numQ({ prompt:`Räkna ut värdet av x / ${d} + ${k} när x = ${n}.`, answer:ans,
      hints:['Byt x mot talet. Vad räknar du först, delat eller plus?',`${n} / ${d} = ${q}. Lägg sedan till ${k}.`],
      solution:`x / ${d} + ${k} = ${n} / ${d} + ${k} = ${q} + ${k} = ${ans}.`,
      wrongs: (n+k) % d === 0 ? [[(n+k)/d,'Vad räknar du först, delat eller plus?']] : [] }); },
  storst(){ let n, e, v;
    do { n=rnd(2,9); const a=rnd(2,6), b=rnd(1,12), c=rnd(3,8), f=rnd(2,4), t=f*9+rnd(1,10);
      e=[ut(a, b), kx(c), `${t} − ${kx(f)}`]; v=[a*n+b, c*n, t-f*n]; } while (new Set(v).size < 3);
    const ratt=e[v.indexOf(Math.max(...v))];
    return choiceQ({ instr:'Välj det uttryck som har störst värde.', prompt:`Vilket uttryck har störst värde när x = ${n}?`, options:e, answer:ratt,
      hints:['Sätt in talet i stället för x i varje uttryck. Vilket värde får de?',`Kom ihåg att till exempel ${kx(3)} betyder 3 · x. Räkna ut alla tre och jämför.`],
      solution:`När x = ${n}: ${e.map((u, i) => `${u} = ${v[i]}`).join(', ')}. Störst är ${ratt}.`,
      diagnose: () => 'Inte riktigt. Räkna ut värdet av varje uttryck en gång till. Vilket blev störst?' }); },
  hittaFel(){ const [nm]=tvaNamn(), p=rnd(2,9), n=rnd(2,9), k=rnd(1,9), fel=+`${p}${n}`+k, ans=p*n+k;
    return numQ({ prompt:`${nm} satte in x = ${n} i uttrycket ${ut(p, k)} och fick ${fel}. Vad är rätt värde?`, answer:ans,
      hints:[`Hur kan ${nm} ha fått ${fel}? Vad betyder ${kx(p)}?`,`${kx(p)} betyder ${p} · x, inte ${p} och ${n} bredvid varandra. Räkna ${p} · ${n} + ${k}.`],
      solution:`${nm} skrev ${p}${n} + ${k}. Men ${kx(p)} betyder ${p} · x: ${p} · ${n} + ${k} = ${p*n} + ${k} = ${ans}.`,
      wrongs:[[fel,`Det är ${gen(nm)} svar. Vad betyder ${kx(p)}?`]] }); },
  vardetabell(){ const p=rnd(2,6), k=rnd(1,9), n=pick([10,20,50,100]), ans=p*n+k;
    return numQ({ prompt:`I en värdetabell för ${ut(p, k, 'a')} står det: a = 1 ger ${p+k}, a = 2 ger ${2*p+k} och a = 5 ger ${5*p+k}. Vad ger a = ${n}?`, answer:ans,
      hints:['Du behöver inte fortsätta tabellen. Kan du sätta in talet direkt i uttrycket?',`Sätt in a = ${n}: ${p} · ${n} + ${k}.`],
      solution:`${ut(p, k, 'a')} = ${p} · ${n} + ${k} = ${p*n} + ${k} = ${ans}.`,
      wrongs:[[p*n,`Glömde du + ${k}?`],[p*(n+k),'Vad räknar du först, gånger eller plus?']] }); },

  /* Spår 3 */
  tvaVariabler(){ const a=rnd(2,6), b=rnd(2,6), x=rnd(2,9), y=rnd(2,9), ans=a*x+b*y;
    return numQ({ prompt:`Räkna ut värdet av ${kx(a, 'x')} + ${kx(b, 'y')} när x = ${x} och y = ${y}.`, answer:ans,
      hints:['Uttrycket har två variabler. Vilket tal ska stå i stället för x, och vilket i stället för y?',`${a} · ${x} = ${a*x} och ${b} · ${y} = ${b*y}. Lägg ihop.`],
      solution:`${kx(a, 'x')} + ${kx(b, 'y')} = ${a} · ${x} + ${b} · ${y} = ${a*x} + ${b*y} = ${ans}.`,
      wrongs:[[a*y+b*x,'Byt ut rätt bokstav mot rätt tal. Vilket tal hör till x?']] }); },
  likaStora(){ const p=rnd(1,3), dq=pick([1,2]), q=p+dq, x=dq===1 ? rnd(2,9) : rnd(2,9)+0.5, c=Math.round(dq*x);
    return numQ({ prompt:`För vilket värde på x blir ${ut(p, c)} och ${kx(q)} lika stora?`, answer:x,
      hints:[`Prova några värden på x i båda uttrycken. Vilket uttryck växer snabbast när x blir ett större?`,`${kx(q)} växer med ${q} och ${ut(p, c)} med ${p} när x ökar med 1. ${kx(q)} hinner ikapp med ${dq} per steg. Hur många steg behövs för att ta igen ${c}?${dq===2 ? ' Svaret kan vara ett decimaltal.' : ''}`],
      solution:`När x = ${fmt(x)}: ${ut(p, c)} = ${p === 1 ? fmt(x) : `${p} · ${fmt(x)}`} + ${c} = ${fmt(p*x+c)} och ${kx(q)} = ${q} · ${fmt(x)} = ${fmt(q*x)}. De är lika stora.`,
      wrongs:[[c,`Om x = ${c}, blir ${kx(q)} lika stort som ${ut(p, c)}? Prova.`]] }); },
  vaxer(){ const p=rnd(2,9), k=rnd(1,20), n=rnd(2,10), d=rnd(2,5), ans=p*d;
    return numQ({ prompt:`Hur mycket ökar värdet av ${ut(p, k)} när x ökar från ${n} till ${n+d}?`, answer:ans,
      hints:[`Hur mycket ökar ${kx(p)} när x blir ett större? Ändras ${k}?`,`Varje gång x ökar med 1 ökar värdet med ${p}. x ökar med ${d}. Du kan också räkna ut båda värdena och ta skillnaden.`],
      solution:`När x = ${n}: ${p*n+k}. När x = ${n+d}: ${p*(n+d)+k}. Skillnaden är ${p*(n+d)+k} − ${p*n+k} = ${ans}. Det är ${d} · ${p}, eftersom värdet ökar med ${p} för varje steg.`,
      wrongs:[[d,`x ökar med ${d}. Men hur mycket ökar ${kx(p)} för varje steg?`],[p*(n+d)+k,'Det är värdet när x är det större talet. Hur mycket har det ökat?']] }); },
  ordning(){ const p=rnd(1,3), q=p+rnd(2,4), c=rnd(q-p+1, 15), n=rnd(2, 12);
    const A=ut(p, c), B=kx(q), vA=p*n+c, vB=q*n, ratt = vA > vB ? `A: ${A}` : vB > vA ? `B: ${B}` : 'De är lika stora';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`När x = 1 är uttrycket A: ${A} större än B: ${B}. Vilket är störst när x = ${n}?`,
      options:[`A: ${A}`, `B: ${B}`, 'De är lika stora'], answer:ratt,
      hints:[`Vilket uttryck växer snabbast när x blir ett större?`,`Sätt in x = ${n} i båda: ${p === 1 ? n : `${p} · ${n}`} + ${c} och ${q} · ${n}.`],
      solution:`När x = ${n}: A = ${vA} och B = ${vB}. ${ratt === 'De är lika stora' ? 'De är lika stora.' : `Störst är ${ratt}.`} B växer med ${q} för varje steg, A bara med ${p}. Därför kan ordningen ändras när x blir större.`,
      diagnose: () => `Sätt in x = ${n} i båda uttrycken. Vilket blev störst?` }); }
};

/* ---------- Del 2: Från mönster till formel (matematik-ak6-monster-till-formel) ---------- */
const M = {
  /* Spår 1 */
  figur4(){ const typ=pick(['L','T','plus']), p=MONSTER[typ].p, ans=4*p+1;
    return numQ({ prompt:'Hur många rutor har figur 4 i mönstret?', answer:ans, figure:monsterFig(typ),
      hints:['Hur många rutor har figur 1, 2 och 3? Hur mycket fler blir det varje gång?',`Det blir ${p} rutor fler varje gång, en på varje arm. Figur 3 har ${3*p+1} rutor.`],
      solution:`Figur 1, 2 och 3 har ${p+1}, ${2*p+1} och ${3*p+1} rutor. Varje figur har ${p} rutor fler. Figur 4: ${3*p+1} + ${p} = ${ans} rutor.`,
      wrongs:[[3*p+1,'Det är figur 3. Hur många rutor fler får nästa figur?'],[3*p+2,'Det blir fler än en ruta till. Hur många armar växer?']] }); },
  formelGiven(){ const p=rnd(2,6), k=rnd(1,5), n=rnd(3,9), ans=p*n+k;
    return numQ({ prompt:`Ett mönster av rutor har formeln ${p} · n + ${k}, där n är figurens nummer. Hur många rutor har figur ${n}?`, answer:ans,
      hints:['Vilket tal ska stå i stället för n?',`n = ${n}. Räkna ${p} · ${n} + ${k}.`],
      solution:`${p} · ${n} + ${k} = ${p*n} + ${k} = ${ans} rutor.`,
      wrongs:[[p*(n+k),'Vad räknar du först, gånger eller plus?'],[p*n,`Glömde du + ${k}?`]] }); },
  vadBetyder(){ const typ=pick(['L','T','plus']), M0=MONSTER[typ], p=M0.p;
    const ratt=cap(M0.mitt), fel=['En av armarna', 'Figurens nummer'];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Mönstret har formeln ${p} · n + 1. Vad i figuren är + 1?`, figure:monsterFig(typ), options:[ratt, ...fel], answer:ratt,
      hints:[`${p} · n är ${p} armar med n rutor i varje. Vilken ruta är då inte med?`,`Titta på figur 1. Den har ${p+1} rutor: ${p} på armarna och en till. Var sitter den?`],
      solution:`${p} · n är de ${p} armarna, med n rutor var. + 1 är ${M0.mitt}, som finns i alla figurer.`,
      diagnose: () => `Räkna armarna i en figur. Hur många rutor finns det som inte hör till någon arm?` }); },
  figur100(){ const typ=pick(['L','T','plus']), p=MONSTER[typ].p, n=pick([10,25,50,100]), ans=p*n+1;
    return numQ({ prompt:`Mönstret har formeln ${p} · n + 1. Hur många rutor har figur ${n}?`, answer:ans, figure:monsterFig(typ),
      hints:['Du behöver inte rita. Vilket tal ska stå i stället för n?',`Räkna ${p} · ${n} + 1.`],
      solution:`${p} · ${n} + 1 = ${p*n} + 1 = ${ans} rutor.`,
      wrongs:[[p*n,`Glömde du + 1, ${MONSTER[typ].mitt}?`],[p*(n+1),'Vad räknar du först, gånger eller plus?']] }); },

  /* Spår 2 */
  valjFormel(){ const typ=pick(['L','T','plus']), p=MONSTER[typ].p, ratt=`${p} · n + 1`;
    return choiceQ({ instr:'Välj formeln.', prompt:'Vilken formel passar mönstret? n är figurens nummer.', figure:monsterFig(typ),
      options:[ratt, `${p+1} · n`, `n + ${p}`], answer:ratt,
      hints:['Kontrollera formeln på figur 1 och figur 2. Stämmer den på båda?',`Figur 2 har ${2*p+1} rutor. Vilken formel ger ${2*p+1} när n = 2?`],
      solution:`Figuren har ${p} armar med n rutor och en ruta till. Formeln är ${ratt}. Kontroll: figur 2 ger ${p} · 2 + 1 = ${2*p+1}.`,
      diagnose: () => 'Prova formeln du valde på figur 2. Blir det lika många rutor som i bilden?' }); },
  konstanten(){ const d=rnd(2,7), c=rnd(1,8), s=d+c, t=[s, s+d, s+2*d, s+3*d];
    return numQ({ prompt:`Talföljden ${t.join(', ')}, … har formeln ${d} · n + ?, där n är talets plats. Vilket tal ska stå där frågetecknet är?`, answer:c,
      hints:[`Vad blir ${d} · n när n = 1? Hur mycket fattas till det första talet?`,`${d} · 1 = ${d}. Det första talet är ${s}. ${s} − ${d} = ?`],
      solution:`${d} · 1 = ${d} och det första talet är ${s}. ${s} − ${d} = ${c}. Formeln är ${d} · n + ${c}. Kontroll: ${d} · 2 + ${c} = ${s+d}.`,
      wrongs:[[s,`Om formeln var ${d} · n + ${s}, vad blir det första talet då? Prova med n = 1.`]] }); },
  talNummer(){ const d=rnd(3,8), c=rnd(1,6), s=d+c, n=pick([20,30,50,100]), ans=d*n+c, t=[s, s+d, s+2*d, s+3*d];
    return numQ({ prompt:`Talföljden ${t.join(', ')}, … fortsätter på samma sätt. Vilket tal står på plats ${n}?`, answer:ans,
      hints:[`Skriv en formel med n. Hur mycket ökar talen varje gång?`,`Talen ökar med ${d}, så formeln börjar med ${d} · n. När n = 1 ska det bli ${s}: ${d} · n + ${c}.`],
      solution:`Formeln är ${d} · n + ${c}. Plats ${n}: ${d} · ${n} + ${c} = ${d*n} + ${c} = ${ans}.`,
      wrongs:[[d*n+s,`Kontrollera formeln med n = 1. Blir det ${s}?`],[d*n,`Kontrollera med n = 1. ${d} · 1 = ${d}, men det första talet är ${s}.`]] }); },
  figur50(){ const typ=pick(['L','T','plus']), p=MONSTER[typ].p, n=pick([20,30,50]), ans=p*n+1;
    return numQ({ prompt:`Hur många rutor har figur ${n} i mönstret?`, answer:ans, figure:monsterFig(typ),
      hints:['Kan du skriva en formel med n för figurens nummer? Hur många armar finns det?',`Det finns ${p} armar med n rutor i varje och en ruta till: ${p} · n + 1.`],
      solution:`Formeln är ${p} · n + 1. Figur ${n}: ${p} · ${n} + 1 = ${ans} rutor.`,
      wrongs:[[p*n,`Glömde du ${MONSTER[typ].mitt}?`],[(p+1)*n,`Kontrollera din formel på figur 2. Blir det ${2*p+1}?`]] }); },

  /* Spår 3 */
  baklanges(){ const typ=pick(['L','T','plus']), p=MONSTER[typ].p, n=rnd(8,40), A=p*n+1;
    return numQ({ prompt:`Mönstret har formeln ${p} · n + 1. En figur har ${A} rutor. Vilket nummer har figuren?`, answer:n, figure:monsterFig(typ),
      hints:['Gå baklänges. Vad var det innan + 1?',`${A} − 1 = ${A-1}. Det är ${p} · n. Vad är n?`],
      solution:`${p} · n + 1 = ${A}. Ta bort 1: ${p} · n = ${A-1}. Dela med ${p}: n = ${n}. Kontroll: ${p} · ${n} + 1 = ${A}.`,
      wrongs: (A+1) % p === 0 ? [[(A+1)/p,'Vad gör du baklänges med + 1?']] : [] }); },
  sammaMonster(){ const p=rnd(2,5), ratt=Array(p).fill('n').join(' + ') + ' + 1';
    return choiceQ({ instr:'Välj formeln som beskriver samma mönster.', prompt:`Vilken formel ger alltid samma antal som ${p} · n + 1?`,
      options:[ratt, `${p} · (n + 1)`, `n + ${p+1}`], answer:ratt,
      hints:[`Prova alla formler med n = 1 och n = 2. Vilken ger samma tal som ${p} · n + 1 båda gångerna?`,`${p} · n betyder ${p} stycken n lagda ihop.`],
      solution:`${p} · n är n lagt ihop ${p} gånger: ${ratt}. ${p} · (n + 1) blir ${p} · n + ${p}, alltså för mycket. Kontroll med n = 2: ${p} · 2 + 1 = ${2*p+1}.`,
      diagnose: () => `Prova formeln du valde med n = 2. Blir det ${2*p+1}?` }); },
  dubbla(){ const [nm]=tvaNamn(), typ=pick(['L','T','plus']), p=MONSTER[typ].p, a=pick([10,15,20,25]), fel=2*(p*a+1), ans=p*2*a+1;
    return numQ({ prompt:`Figur ${a} har ${p*a+1} rutor. ${nm} säger att figur ${2*a} har dubbelt så många, alltså ${fel}. Hur många rutor har figur ${2*a} egentligen?`, answer:ans, figure:monsterFig(typ),
      hints:[`Vad händer med ${MONSTER[typ].mitt} när ${nm} dubblar?`,`Formeln är ${p} · n + 1. Sätt in n = ${2*a}.`],
      solution:`${p} · ${2*a} + 1 = ${ans}. Armarna blir dubbelt så långa, men ${MONSTER[typ].mitt} finns bara en gång. ${nm} räknade den två gånger.`,
      wrongs:[[fel,`Det är ${gen(nm)} svar. Hur många gånger finns ${MONSTER[typ].mitt} i en figur?`]] }); },
  jamfor(){ const p=rnd(1,3), q=p+rnd(1,3), c=rnd(q-p+1, 20), ans=Math.floor(c/(q-p))+1;
    return numQ({ prompt:`Mönster A har formeln ${p === 1 ? 'n' : `${p} · n`} + ${c}. Mönster B har formeln ${q} · n. Från vilken figur har B fler rutor än A?`, answer:ans,
      hints:['Hur många rutor fler får A för varje figur? Och B?',`B får ${q-p} ${q-p === 1 ? 'ruta' : 'rutor'} mer än A för varje figur. B ska ta igen ${c} och sedan komma förbi.`],
      solution:`Figur ${ans-1}: A har ${p*(ans-1)+c} och B har ${q*(ans-1)}. Figur ${ans}: A har ${p*ans+c} och B har ${q*ans}. Från figur ${ans} har B fler.`,
      wrongs: c % (q-p) === 0 ? [[c/(q-p),`I figur ${c/(q-p)} har de lika många. Är B fler där?`]] : [[ans-1,`Räkna figur ${ans-1}. Har B fler där?`]] }); }
};

/* ---------- Del 3: Vågen i balans (matematik-ak6-ekvationer) ---------- */
const E = {
  /* Spår 1 */
  plusVag(){ const k=rnd(1,6), x=rnd(2,9), r=x+k;
    return numQ({ prompt:`Vågen är i balans: x + ${k} = ${r}. Hur många kulor väger lådan x?`, answer:x, figure:vag(1, k, r),
      hints:['Vad kan du ta bort från båda sidor utan att vågen tippar?',`Ta bort ${st(k, 'kula', 'kulor')} från båda sidor. Hur många kulor blir kvar till höger?`],
      solution:`x + ${k} = ${r}. Ta bort ${k} från båda sidor: x = ${r} − ${k} = ${x}. Kontroll: ${x} + ${k} = ${r}.`,
      wrongs:[[r+k,'Vågen tippar om du lägger till på ena sidan. Vad ska du ta bort från båda sidor?']] }); },
  plus(){ const a=rnd(3,20), x=rnd(2,30), b=x+a;
    return numQ({ prompt:`Lös ekvationen x + ${a} = ${b}.`, answer:x,
      hints:['Vad står bredvid x? Hur tar du bort det från båda sidor?',`Ta bort ${a} från båda sidor: x = ${b} − ${a}.`],
      solution:`x + ${a} = ${b}. Ta bort ${a} från båda sidor: x = ${x}. Kontroll: ${x} + ${a} = ${b}.`,
      wrongs:[[b+a,`Kontrollera: blir ${b+a} + ${a} lika med ${b}? Vad ska du göra med ${a}?`]] }); },
  minus(){ const a=rnd(2,15), x=a+rnd(2,25), b=x-a;
    return numQ({ prompt:`Lös ekvationen x − ${a} = ${b}.`, answer:x,
      hints:[`Det står − ${a} bredvid x. Vad tar bort − ${a}?`,`Lägg till ${a} på båda sidor: x = ${b} + ${a}.`],
      solution:`x − ${a} = ${b}. Lägg till ${a} på båda sidor: x = ${b} + ${a} = ${x}. Kontroll: ${x} − ${a} = ${b}.`,
      wrongs:[[b-a,`Kontrollera: blir ${b-a} − ${a} lika med ${b}? Vad tar bort minus ${a}?`]] }); },
  gangerVag(){ const p=rnd(2,3), x=rnd(2,6), r=p*x;
    return numQ({ prompt:`Vågen är i balans: ${kx(p)} = ${r}. Alla lådor väger lika mycket. Hur många kulor väger en låda?`, answer:x, figure:vag(p, 0, r),
      hints:[`Det är ${p} lådor till vänster. Hur kan du dela båda sidor så att det blir en låda kvar?`,`Dela båda sidor med ${p}: ${r} / ${p}.`],
      solution:`${kx(p)} = ${r}. Dela båda sidor med ${p}: x = ${r} / ${p} = ${x}. Kontroll: ${p} · ${x} = ${r}.`,
      wrongs:[[r-p,`Du tog bort ${p}. Men ${kx(p)} betyder ${p} · x. Vad gör du då med båda sidor?`]] }); },

  /* Spår 2 */
  tvaSteg(){ const p=rnd(2,6), k=rnd(1,12), x=rnd(2,10), r=p*x+k;
    return numQ({ prompt:`Lös ekvationen ${ut(p, k)} = ${r}.`, answer:x,
      hints:[`Vad tar du bort från båda sidor först, så att bara ${kx(p)} är kvar?`,`${kx(p)} = ${r} − ${k} = ${r-k}. Dela sedan båda sidor med ${p}.`],
      solution:`${ut(p, k)} = ${r}. Ta bort ${k} från båda sidor: ${kx(p)} = ${r-k}. Dela båda sidor med ${p}: x = ${x}. Kontroll: ${p} · ${x} + ${k} = ${r}.`,
      wrongs:[...((r+k) % p === 0 ? [[(r+k)/p,`Du lade till ${k}. Ska du lägga till eller ta bort ${k} från båda sidor?`]] : []), [r-k,`Det är ${kx(p)}. Vad är då x?`]] }); },
  tvaStegMinus(){ const p=rnd(2,6), k=rnd(1,10), x=rnd(2,10), r=p*x-k;
    return numQ({ prompt:`Lös ekvationen ${ut(p, -k)} = ${r}.`, answer:x,
      hints:[`Vad tar bort − ${k}? Gör det på båda sidor.`,`Lägg till ${k} på båda sidor: ${kx(p)} = ${r+k}. Dela sedan med ${p}.`],
      solution:`${ut(p, -k)} = ${r}. Lägg till ${k} på båda sidor: ${kx(p)} = ${r+k}. Dela båda sidor med ${p}: x = ${x}. Kontroll: ${p} · ${x} − ${k} = ${r}.`,
      wrongs:[...((r-k) % p === 0 && r-k > 0 ? [[(r-k)/p,`Du tog bort ${k}. Vad tar bort minus ${k}?`]] : []), [r+k,`Det är ${kx(p)}. Vad är då x?`]] }); },
  nastaSteg(){ const p=rnd(2,6), k=rnd(2,12), x=rnd(2,9), r=p*x+k, ratt=`${kx(p)} = ${r-k}`;
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Du löser ${ut(p, k)} = ${r} och tar bort ${k} från båda sidor. Vad står det då?`,
      options:[ratt, `${kx(p)} = ${r+k}`, `${ut(p, k)} = ${r-k}`], answer:ratt,
      hints:['Vad händer med vänster sida när du tar bort det som står bredvid x? Och med höger sida?',`Till vänster blir det ${kx(p)}. Till höger ${r} − ${k}.`],
      solution:`${ut(p, k)} − ${k} = ${kx(p)} och ${r} − ${k} = ${r-k}. Det står ${ratt}.`,
      diagnose: () => 'Gjorde du samma sak på båda sidor? Båda sidor ska bli mindre.' }); },
  vanster(){ const p=rnd(2,6), k=rnd(1,12), x=rnd(2,10), r=p*x+k;
    return numQ({ prompt:`Lös ekvationen ${r} = ${ut(p, k)}.`, answer:x,
      hints:['Spelar det någon roll på vilken sida x står? Vad står bredvid x?',`Ta bort ${k} från båda sidor: ${r-k} = ${kx(p)}. Dela sedan med ${p}.`],
      solution:`${r} = ${ut(p, k)}. Ta bort ${k} från båda sidor: ${r-k} = ${kx(p)}. Dela båda sidor med ${p}: x = ${x}. Kontroll: ${p} · ${x} + ${k} = ${r}.`,
      wrongs:[[r-k,`Det är ${kx(p)}. Vad är då x?`]] }); },

  /* Spår 3 */
  badaSidor(){ const q=rnd(1,3), d=rnd(1,4), p=q+d, x=rnd(2,9), a=rnd(1,10), b=d*x+a;
    return numQ({ prompt:`Lös ekvationen ${ut(p, a)} = ${ut(q, b)}.`, answer:x,
      hints:[`Det finns x på båda sidor. Hur många x kan du ta bort från båda sidor?`,`Ta bort ${kx(q)} från båda sidor: ${ut(d, a)} = ${b}. Lös sedan som vanligt.`],
      solution:`Ta bort ${kx(q)} från båda sidor: ${ut(d, a)} = ${b}. Ta bort ${a}: ${kx(d)} = ${b-a}.${d > 1 ? ` Dela med ${d}: x = ${x}.` : ''} Kontroll: ${p} · ${x} + ${a} = ${p*x+a} och ${q === 1 ? x : `${q} · ${x}`} + ${b} = ${q*x+b}.`,
      wrongs: (b-a) % p === 0 && (b-a)/p !== x ? [[(b-a)/p,`Kontrollera: sätt in ditt svar på båda sidor. Glömde du x på högra sidan?`]] : [] }); },
  hittaFel(){ const [nm]=tvaNamn(), p=rnd(2,5), k=p*rnd(1,3), x=rnd(2,9), r=p*x+k, fel=(r+k)%p===0 ? (r+k)/p : null;
    const felText = fel !== null ? `${kx(p)} = ${r+k}, x = ${fel}` : `${kx(p)} = ${r+k}`;
    return numQ({ prompt:`${nm} löste ${ut(p, k)} = ${r} så här: ${felText}. Vad är rätt värde på x?`, answer:x,
      hints:[`Titta på ${gen(nm)} första steg. Vad gjorde ${nm} med ${k}?`,`${nm} lade till ${k} på höger sida. Det ska tas bort från båda sidor: ${kx(p)} = ${r-k}.`],
      solution:`${nm} lade till ${k} i stället för att ta bort. Rätt: ${kx(p)} = ${r} − ${k} = ${r-k}. x = ${r-k} / ${p} = ${x}. Kontroll: ${p} · ${x} + ${k} = ${r}.`,
      wrongs: fel !== null ? [[fel,`Det är ${gen(nm)} svar. Kontrollera: blir ${p} · ${fel} + ${k} lika med ${r}?`]] : [] }); },
  tankTal(){ const [nm]=tvaNamn(), p=rnd(2,6), k=rnd(2,15), x=rnd(2,12), r=p*x+k;
    return numQ({ prompt:`${nm} tänker på ett tal. ${nm} gångrar talet med ${p} och lägger till ${k}. Då blir det ${r}. Vilket tal tänkte ${nm} på?`, answer:x,
      hints:[`Kalla talet x. Kan du skriva det ${nm} gör som en ekvation?`,`Ekvationen är ${ut(p, k)} = ${r}. Ta bort ${k} från båda sidor först.`],
      solution:`${ut(p, k)} = ${r}. ${kx(p)} = ${r-k}. x = ${x}. Kontroll: ${p} · ${x} + ${k} = ${r}.`,
      wrongs:[...((r+k) % p === 0 ? [[(r+k)/p,`Ska du lägga till eller ta bort ${k} när du går baklänges?`]] : []), [r-k,`Det är ${p} gånger talet. Vilket är talet?`]] }); },
  vilkenEkv(){ const x=rnd(2,9), mk=d => { const p=rnd(2,5), k=rnd(1,9); return `${ut(p, k)} = ${p*(x+d)+k}`; };
    const ratt=mk(0), d1=pick([-1,1,2]), d2=pick([3,-2].filter(v => x+v > 0 && v !== d1)), fel=[mk(d1), mk(d2)];
    return choiceQ({ instr:'Välj ekvationen.', prompt:`Vilken ekvation har lösningen x = ${x}?`, options:alt(ratt, fel), answer:ratt,
      hints:['Du behöver inte lösa ekvationerna. Hur kan du kontrollera om ett tal är lösningen?',`Sätt in ${x} i stället för x på vänster sida. Blir det samma tal som till höger?`],
      solution:`Sätt in x = ${x}: ${ratt.replace(/^(\d)x/, `$1 · ${x}`)} stämmer. I de andra blir vänster och höger sida olika.`,
      diagnose: () => `Sätt in ${x} i ekvationen du valde. Blir det lika på båda sidor?` }); }
};

/* ---------- Del 4: Ekvationer med multiplikation (matematik-ak6-ekvationer-med-multiplikation) ---------- */
const G = {
  /* Spår 1 */
  stapelGanger(){ const p=rnd(2,6), x=rnd(2,9), r=p*x;
    return numQ({ prompt:`Lös ekvationen ${kx(p)} = ${r}.`, answer:x, figure:stapel('ganger', p, r),
      hints:[`Stapeln är ${r} lång och delad i ${p} lika delar. Hur stor är en del?`,`Dela båda sidor med ${p}: x = ${r} / ${p}.`],
      solution:`${kx(p)} = ${r}. Dela båda sidor med ${p}: x = ${r} / ${p} = ${x}. Kontroll: ${p} · ${x} = ${r}.`,
      wrongs:[[r-p,`${kx(p)} betyder ${p} · x. Vad tar bort gånger ${p}?`],[r*p,`Kontrollera: blir ${p} · ${r*p} lika med ${r}? Ska du dela eller multiplicera?`]] }); },
  stapelDelat(){ const d=rnd(2,5), q=rnd(2,9), x=d*q;
    return numQ({ prompt:`Lös ekvationen x / ${d} = ${q}.`, answer:x, figure:stapel('delat', d, q),
      hints:[`Varje del är ${q} och det finns ${d} delar. Hur lång är hela stapeln?`,`Ta gånger ${d} på båda sidor: x = ${q} · ${d}.`],
      solution:`x / ${d} = ${q}. Gånger ${d} på båda sidor: x = ${q} · ${d} = ${x}. Kontroll: ${x} / ${d} = ${q}.`,
      wrongs:[...(q % d === 0 ? [[q/d,`Kontrollera: blir ${q/d} / ${d} lika med ${q}? Vad tar bort delat med ${d}?`]] : []), [q+d,`Vad tar bort delat med ${d}? Är det plus eller gånger?`]] }); },
  ganger(){ const p=rnd(2,9), x=rnd(2,9), r=p*x;
    return numQ({ prompt:`Lös ekvationen ${kx(p)} = ${r}.`, answer:x,
      hints:['Står det gånger eller delat med vid x? Vad gör du då med båda sidor?',`Gånger: dela båda sidor med ${p}. ${r} / ${p} = ?`],
      solution:`${kx(p)} = ${r}. Dela båda sidor med ${p}: x = ${x}. Kontroll: ${p} · ${x} = ${r}.`,
      wrongs:[[r-p,`${kx(p)} betyder ${p} · x. Vad tar bort gånger ${p}?`]] }); },
  vadGor(){ const g=Math.random()<.5, p=rnd(2,9), x=rnd(2,9), eq = g ? `${kx(p)} = ${p*x}` : `x / ${p} = ${x}`;
    const ratt = g ? `Delar båda sidor med ${p}` : `Multiplicerar båda sidor med ${p}`;
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Vad gör du med båda sidor för att lösa ${eq}?`,
      options:[`Delar båda sidor med ${p}`, `Multiplicerar båda sidor med ${p}`, `Tar bort ${p} från båda sidor`], answer:ratt,
      hints:['Står det gånger eller delat med vid x?','Gånger och delat med tar ut varandra. Vad tar bort det som står vid x?'],
      solution: g ? `${kx(p)} betyder ${p} · x. Delat med ${p} tar bort gånger ${p}. Då blir x ensamt.` : `x / ${p} betyder x delat med ${p}. Gånger ${p} tar bort delat med ${p}. Då blir x ensamt.`,
      diagnose: () => 'Det som står vid x ska bort. Vilket räknesätt gör det motsatta?' }); },

  /* Spår 2 */
  delat(){ const d=rnd(2,9), q=rnd(2,12), x=d*q;
    return numQ({ prompt:`Lös ekvationen x / ${d} = ${q}.`, answer:x,
      hints:['Står det gånger eller delat med vid x? Vad gör du då med båda sidor?',`Delat med: ta gånger ${d} på båda sidor.`],
      solution:`x / ${d} = ${q}. Gånger ${d} på båda sidor: x = ${q} · ${d} = ${x}. Kontroll: ${x} / ${d} = ${q}.`,
      wrongs:[...(q % d === 0 ? [[q/d,`Kontrollera: blir ${q/d} / ${d} lika med ${q}? Vad tar bort delat med?`]] : []), [q+d,'Vad tar bort delat med? Är det plus eller gånger?']] }); },
  decimal(){ const p=pick([2,4,6,8]), x=rnd(2,9)+0.5, r=p*x;
    return numQ({ prompt:`Lös ekvationen ${kx(p)} = ${r}.`, answer:x, instr:'Skriv svaret som ett tal. Det kan vara ett decimaltal.',
      hints:[`Vad gör du med båda sidor när det står gånger vid x? Går ${r} jämnt att dela med ${p}?`,`Dela båda sidor med ${p}: ${r} / ${p}. Svaret blir ett decimaltal.`],
      solution:`${kx(p)} = ${r}. Dela båda sidor med ${p}: x = ${fmt(x)}. Kontroll: ${p} · ${fmt(x)} = ${r}.`,
      wrongs:[[Math.floor(x),`Kontrollera: blir ${p} · ${Math.floor(x)} lika med ${r}? Det blir lite kvar.`],[r-p,`${kx(p)} betyder ${p} · x. Vad tar bort gånger ${p}?`]] }); },
  hittaFel(){ const [nm]=tvaNamn(), d=pick([2,3,4]), k=rnd(2,6), q=d*k, x=q*d;
    return numQ({ prompt:`${nm} löste x / ${d} = ${q} och fick x = ${k}. Vad är rätt värde på x?`, answer:x,
      hints:[`Kontrollera ${gen(nm)} svar: vad blir ${k} / ${d}? Är det ${q}?`,`${nm} delade med ${d}. Men delat med tas bort med gånger: x = ${q} · ${d}.`],
      solution:`${nm} delade båda sidor med ${d}. Rätt är att ta gånger ${d} på båda sidor: x = ${q} · ${d} = ${x}. Kontroll: ${x} / ${d} = ${q}.`,
      wrongs:[[k,`Det är ${gen(nm)} svar. Vad tar bort delat med ${d}?`]] }); },
  stapelEkv(){ const g=Math.random()<.5, p=rnd(2,5), v=rnd(2,9)*(g ? p : 1);
    const ratt = g ? `${kx(p)} = ${v}` : `x / ${p} = ${v}`, fel = g ? [`x / ${p} = ${v}`, `x + ${p} = ${v}`] : [`${kx(p)} = ${v}`, `x − ${p} = ${v}`];
    return choiceQ({ instr:'Välj ekvationen som passar stapeln.', prompt:'Vilken ekvation passar stapelmodellen?', figure:stapel(g ? 'ganger' : 'delat', p, v),
      options:[ratt, ...fel], answer:ratt,
      hints:['Vad står för hela stapeln, och vad står för en del?', g ? `Hela stapeln är ${v}. Den består av ${p} delar som heter x.` : `Hela stapeln heter x. Den är delad i ${p} lika delar som är ${v} var.`],
      solution: g ? `${p} delar som heter x är tillsammans ${v}: ${ratt}.` : `x delat i ${p} lika delar ger ${v} i varje del: ${ratt}.`,
      diagnose: () => 'Titta på stapeln: är x hela stapeln eller en av delarna?' }); },

  /* Spår 3 */
  sammaLosning(){ const m=rnd(2,4), x=rnd(2,9), p=2*m, r=p*x, ratt=`${kx(m)} = ${m*x}`;
    return choiceQ({ instr:'Välj ekvationen.', prompt:`Vilken ekvation har samma lösning som ${kx(p)} = ${r}? Försök utan att lösa alla.`,
      options:alt(ratt, [`${kx(m)} = ${r}`, `x / ${p} = ${r}`, `${kx(p)} = ${m*x}`]), answer:ratt,
      hints:[`Vad händer om du delar båda sidor av ${kx(p)} = ${r} med 2?`,`Hälften av ${kx(p)} är ${kx(m)}, och hälften av ${r} är ${r/2}.`],
      solution:`Dela båda sidor med 2: ${kx(p)} = ${r} blir ${ratt}. Båda har lösningen x = ${x}.`,
      diagnose: () => `Lös ekvationen du valde. Får du x = ${x}, samma som i ${kx(p)} = ${r}?` }); },
  jamfor(){ let p, r, d, q, x1, x2;
    do { p=rnd(2,8); x1=rnd(2,12); r=p*x1; d=rnd(2,5); q=rnd(2,6); x2=d*q; } while (x1 === x2);
    const e1=`${kx(p)} = ${r}`, e2=`x / ${d} = ${q}`, ratt = x1 > x2 ? e1 : e2;
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`I vilken ekvation är x störst: ${e1} eller ${e2}?`,
      options:[e1, e2, 'x är lika stort i båda'], answer:ratt,
      hints:['Lös båda ekvationerna. Vad gör du när det står gånger, och när det står delat med?',`${e1}: dela med ${p}. ${e2}: gånger ${d}.`],
      solution:`${e1} ger x = ${r} / ${p} = ${x1}. ${e2} ger x = ${q} · ${d} = ${x2}. x är störst i ${ratt}.`,
      diagnose: () => 'Lös båda ekvationerna och kontrollera svaren. Vilket x blev störst?' }); },
  varfor(){ const d=rnd(2,9), q=rnd(2,9), ratt=`Gånger ${d} tar bort delat med ${d}, så att x blir ensamt.`;
    return choiceQ({ instr:'Välj den förklaring som stämmer.', prompt:`Varför multiplicerar man båda sidor med ${d} när man löser x / ${d} = ${q}?`,
      options:[ratt, 'Man ska alltid multiplicera när man löser en ekvation.', `Då blir högra sidan mindre, och svaret ska vara mindre än ${q}.`], answer:ratt,
      hints:['Vad ska stå ensamt på vänster sida till slut?',`x / ${d} betyder att x har delats med ${d}. Vad gör det motsatta?`],
      solution:`${ratt} x / ${d} · ${d} = x. Samma sak görs på båda sidor: x = ${q} · ${d} = ${q*d}. Svaret blir större än ${q}.`,
      diagnose: () => 'Kontrollera förklaringen du valde. Stämmer den med att x = ' + (q*d) + '?' }); },
  delatPlus(){ const d=rnd(2,5), q=rnd(2,8), k=rnd(1,9), x=d*q, r=q+k;
    return numQ({ prompt:`Lös ekvationen x / ${d} + ${k} = ${r}.`, answer:x,
      hints:[`Vad tar du bort först, + ${k} eller delat med ${d}?`,`Ta bort ${k} från båda sidor: x / ${d} = ${q}. Ta sedan gånger ${d} på båda sidor.`],
      solution:`x / ${d} + ${k} = ${r}. Ta bort ${k}: x / ${d} = ${q}. Gånger ${d}: x = ${x}. Kontroll: ${x} / ${d} + ${k} = ${q} + ${k} = ${r}.`,
      wrongs:[[r*d-k,`Du tog gånger ${d} innan du tog bort ${k}. Gör man det måste hela högra sidan och ${k} multipliceras. Vad blir enklast att ta bort först?`],[q,`Det är x / ${d}. Vad är då x?`]] }); }
};

/* ---------- Del 5: Teckna ekvationer (matematik-ak6-teckna-ekvationer) ---------- */
/* Texter där något delas i lika stora grupper: [text, fråga, enhet] */
const GRUPP = [
  (p, r) => [`Stolarna står i ${p} lika långa rader. Det är ${r} stolar.`, 'Hur många stolar står i varje rad?', 'stolar'],
  (p, r) => [`I idrottshallen ligger bollarna i ${p} nät med lika många bollar i varje. Det är ${r} bollar.`, 'Hur många bollar finns i varje nät?', 'bollar'],
  (p, r) => [`Pennorna ligger i ${p} askar med lika många pennor i varje. Det är ${r} pennor.`, 'Hur många pennor finns i varje ask?', 'pennor'],
  (p, r) => [`Böckerna står på ${p} hyllor med lika många böcker på varje. Det är ${r} böcker.`, 'Hur många böcker står på varje hylla?', 'böcker']
];
/* Texter med x + a = b: [text, fråga, enhet] */
const PLUS = [
  (a, b) => [`Biblioteket fick ${a} nya böcker. Nu står det ${b} böcker på hyllan.`, 'Hur många böcker stod där innan?', 'böcker'],
  (a, b, nm) => [`${nm} hade några klistermärken och fick ${a} till. Nu har ${nm} ${b} klistermärken.`, `Hur många klistermärken hade ${nm} från början?`, 'klistermärken'],
  (a, b) => [`I en burk fanns det några kulor. Sedan lades ${a} kulor till. Nu finns det ${b} kulor i burken.`, 'Hur många kulor fanns i burken först?', 'kulor']
];
/* Texter med x − a = b */
const MINUS = [
  (a, b) => [`${a} personer går av bussen. Nu sitter ${b} personer kvar.`, 'Hur många satt i bussen först?', 'personer'],
  (a, b, nm) => [`${nm} hade en påse kulor och gav bort ${a}. Nu har ${nm} ${b} kulor kvar.`, `Hur många kulor hade ${nm} från början?`, 'kulor'],
  (a, b) => [`Ett tåg har kört ${a} km. Det är ${b} km kvar till slutstationen.`, 'Hur lång är hela resan?', 'km']
];
const K = {
  /* Spår 1 */
  valjGanger(){ const p=rnd(3,8), x=rnd(3,12), r=p*x, [t, f]=pick(GRUPP)(p, r), ratt=`${kx(p)} = ${r}`;
    return choiceQ({ instr:'Välj ekvationen. x står för det du söker.', prompt:`${t} ${f}`,
      options:[ratt, `x + ${p} = ${r}`, `x / ${p} = ${r}`], answer:ratt,
      hints:['Vad söker du? Det är x. Hur många sådana grupper finns det?',`Det finns ${p} grupper med x i varje. Tillsammans är det ${r}.`],
      solution:`x står för antalet i en grupp. ${p} grupper med x i varje är ${kx(p)}. Det är ${r}: ${ratt}. x = ${r} / ${p} = ${x}.`,
      diagnose: () => `Det är ${p} lika stora grupper. Vilket räknesätt hör till lika många i varje?` }); },
  losGanger(){ const p=rnd(3,8), x=rnd(3,12), r=p*x, [t, f, u]=pick(GRUPP)(p, r);
    return numQ({ prompt:`${t} ${f}`, answer:x,
      hints:['Vad söker du? Låt det vara x. Kan du skriva det texten säger med x och =?',`Ekvationen är ${kx(p)} = ${r}. Dela båda sidor med ${p}.`],
      solution:`x = antal i varje grupp. ${kx(p)} = ${r}. x = ${r} / ${p} = ${x}. Svar: ${x} ${u}. Kontroll: ${p} · ${x} = ${r}.`,
      wrongs:[[r-p,`Det är ${p} grupper med lika många i varje. Vilket räknesätt passar då?`]] }); },
  valjPlus(){ const [nm]=tvaNamn(), a=rnd(5,30), x=rnd(10,60), b=x+a, [t, f]=pick(PLUS)(a, b, nm), ratt=`x + ${a} = ${b}`;
    return choiceQ({ instr:'Välj ekvationen. x står för det du söker.', prompt:`${t} ${f}`,
      options:[ratt, `x − ${a} = ${b}`, `${kx(a)} = ${b}`], answer:ratt,
      hints:['Vad söker du? Blev det fler eller färre efter det som hände?',`Det blev ${a} fler. x och ${a} till är ${b}.`],
      solution:`x står för antalet från början. Sedan kom ${a} till: ${ratt}. x = ${b} − ${a} = ${x}.`,
      diagnose: () => 'Blev det fler eller färre? Vilket räknetecken passar då?' }); },
  losMinus(){ const [nm]=tvaNamn(), a=rnd(5,30), b=rnd(10,60), x=a+b, [t, f, u]=pick(MINUS)(a, b, nm);
    return numQ({ prompt:`${t} ${f}`, answer:x,
      hints:['Vad söker du? Låt det vara x. Vad händer med x i texten?',`Ekvationen är x − ${a} = ${b}. Lägg till ${a} på båda sidor.`],
      solution:`x = det du söker. x − ${a} = ${b}. x = ${b} + ${a} = ${x}. Svar: ${x} ${u}. Kontroll: ${x} − ${a} = ${b}.`,
      wrongs:[[b-a,`Är det fler eller färre från början än nu? Kontrollera i texten.`]] }); },

  /* Spår 2 */
  delas(){ const d=pick([4,5,6,8]), q=rnd(5,30), x=d*q, t=pick([
      [`Pärlorna i en låda delas lika i ${d} burkar. Varje burk får ${q} pärlor.`, 'Hur många pärlor fanns i lådan?', 'pärlor'],
      [`Ett snöre klipps i ${d} lika långa bitar. Varje bit är ${q} cm.`, 'Hur långt var snöret?', 'cm'],
      [`Kakorna från en bakplåt delas lika i ${d} påsar. Det blir ${q} kakor i varje påse.`, 'Hur många kakor fanns det?', 'kakor']]);
    return numQ({ prompt:`${t[0]} ${t[1]}`, answer:x,
      hints:['Vad söker du? Det är det som delas. Kan du skriva det som en ekvation med x?',`Ekvationen är x / ${d} = ${q}. Ta gånger ${d} på båda sidor.`],
      solution:`x = det som delades. x / ${d} = ${q}. x = ${q} · ${d} = ${x}. Svar: ${x} ${t[2]}. Kontroll: ${x} / ${d} = ${q}.`,
      wrongs:[...(q % d === 0 ? [[q/d,`Det som delades måste vara mer än en del. Ska du dela eller multiplicera?`]] : []), [q+d,'Vad tar bort delat med? Är det plus eller gånger?']] }); },
  omkrets(){ const [form, p] = pick([['En kvadrat', 4], ['En liksidig triangel', 3]]), x=rnd(4,25), O=p*x;
    return numQ({ prompt:`${form} har omkretsen ${O} cm. Hur lång är en sida?`, answer:x,
      hints:[`Hur många lika långa sidor har ${form.toLowerCase()}? Låt en sida vara x.`,`Ekvationen är ${kx(p)} = ${O}. Dela båda sidor med ${p}.`],
      solution:`x = en sida i cm. Det finns ${p} lika långa sidor: ${kx(p)} = ${O}. x = ${O} / ${p} = ${x}. Svar: ${x} cm.`,
      wrongs:[[O-p,`Det är ${p} sidor som är lika långa. Vilket räknesätt passar då?`],[O/2,'Hur många sidor har formen?']] }); },
  tvaSteg(){ const p=rnd(3,5), x=rnd(6,15), k=rnd(2,12), r=p*x+k, t=pick([
      [`${p} lika långa bitar band och ${k} cm till är tillsammans ${r} cm.`, 'Hur lång är en bit?', 'cm'],
      [`${p} lika tunga paket och en väska som väger ${k} kg väger tillsammans ${r} kg.`, 'Hur mycket väger ett paket?', 'kg']]);
    return numQ({ prompt:`${t[0]} ${t[1]}`, answer:x,
      hints:['Låt en bit eller ett paket vara x. Hur skriver du hela texten som en ekvation?',`Ekvationen är ${ut(p, k)} = ${r}. Ta bort ${k} från båda sidor först.`],
      solution:`${ut(p, k)} = ${r}. ${kx(p)} = ${r-k}. x = ${x}. Svar: ${x} ${t[2]}. Kontroll: ${p} · ${x} + ${k} = ${r}.`,
      wrongs:[...(r % p === 0 ? [[r/p,`Glömde du de ${k} ${t[2]} som inte hör till de lika delarna?`]] : []), [r-k,`Det är ${p} delar tillsammans. Hur mycket är en?`]] }); },
  avrunda(){ const [sak, plats, vad, en] = pick([['bussar', 30, 'personer', 'I varje buss'], ['bord', 6, 'gäster', 'Vid varje bord'], ['båtar', 4, 'personer', 'I varje båt']]);
    let n; do { n=rnd(plats*2+1, plats*6-1); } while (n % plats === 0);
    const ans=Math.ceil(n/plats);
    return numQ({ prompt:`${n} ${vad} ska få plats. ${en} får ${plats} ${vad} plats. Hur många ${sak} behövs?`, answer:ans,
      hints:[`Ekvationen är ${kx(plats)} = ${n}. Blir x ett heltal? Vad är rimligt?`,`${n} / ${plats} är mer än ${Math.floor(n/plats)} men mindre än ${Math.floor(n/plats)+1}. Räcker ${Math.floor(n/plats)} ${sak}, eller blir några utan plats?`],
      solution:`${kx(plats)} = ${n} ger x = ${n} / ${plats}, som är mer än ${Math.floor(n/plats)}. Med ${Math.floor(n/plats)} ${sak} får bara ${plats*Math.floor(n/plats)} ${vad} plats. Därför behövs ${ans} ${sak}.`,
      wrongs:[[Math.floor(n/plats),`Med ${Math.floor(n/plats)} ${sak} får ${plats*Math.floor(n/plats)} ${vad} plats. Får alla ${n} plats då?`]] }); },

  /* Spår 3 */
  passarInte(){ const [nm]=tvaNamn(), a=rnd(5,30), x=rnd(10,60), b=x+a, [t, f]=pick(PLUS)(a, b, nm), ratt=`x − ${a} = ${b}`;
    return choiceQ({ instr:'Välj den ekvation som INTE passar texten.', prompt:`${t} ${f} Tre elever tecknar texten. Vilken ekvation passar inte?`,
      options:[ratt, `x + ${a} = ${b}`, `${a} + x = ${b}`], answer:ratt,
      hints:['Samma text kan skrivas på flera sätt. Blev det fler eller färre efter det som hände?',`Sätt in ett tal i varje ekvation och se om det stämmer med texten. Det blev ${a} fler.`],
      solution:`Det blev ${a} fler, så x och ${a} är ${b}. Både x + ${a} = ${b} och ${a} + x = ${b} passar, eftersom ordningen inte spelar någon roll vid plus. ${ratt} säger att det blev färre.`,
      diagnose: () => 'Två av ekvationerna säger samma sak, bara i olika ordning. Vilken säger något annat?' }); },
  ganger3(){ const [a, b]=tvaNamn(), m=rnd(2,5), x=rnd(4,15), tot=(m+1)*x;
    return numQ({ prompt:`${a} har ${m} gånger så många kort som ${b}. Tillsammans har de ${tot} kort. Hur många kort har ${b}?`, answer:x,
      hints:[`Låt ${gen(b)} kort vara x. Hur många har då ${a}?`,`${a} har ${kx(m)}. Tillsammans: x + ${kx(m)} = ${tot}, alltså ${kx(m+1)} = ${tot}.`],
      solution:`x = ${gen(b)} kort. ${a} har ${kx(m)}. x + ${kx(m)} = ${kx(m+1)} = ${tot}. x = ${tot} / ${m+1} = ${x}. ${b} har ${x} kort och ${a} har ${m*x}.`,
      wrongs:[...(tot % m === 0 ? [[tot/m,`Glömde du ${gen(b)} egna kort? Hur många x är det tillsammans?`]] : []), [m*x,`Det är ${gen(a)} kort. Hur många har ${b}?`]] }); },
  rimlig(){ const p=pick([2,4]), x=rnd(3,15)+0.5, r=p*x, ratt=`${p} lika långa bitar snöre är tillsammans ${r} cm. Hur lång är en bit?`;
    return choiceQ({ instr:'Välj texten.', prompt:`Ekvationen ${kx(p)} = ${r} har lösningen x = ${fmt(x)}. Till vilken text är det svaret rimligt?`,
      options:[ratt, `${r} elever delas i ${p} lag med lika många i varje. Hur många elever blir det i varje lag?`, `${r} bollar ligger i ${p} nät med lika många i varje. Hur många bollar finns i varje nät?`], answer:ratt,
      hints:['Kan svaret vara ett decimaltal? Vad går att dela i delar och vad går inte?',`Kan det bli ${fmt(x)} elever eller ${fmt(x)} bollar? Kan en bit vara ${fmt(x)} cm?`],
      solution:`En bit snöre kan vara ${fmt(x)} cm lång. Men det kan inte finnas ${fmt(x)} elever eller ${fmt(x)} bollar. Där är svaret orimligt.`,
      diagnose: () => `Läs texten du valde. Kan det finnas ${fmt(x)} av det som texten handlar om?` }); },
  granska(){ const [nm]=tvaNamn(), d=pick([3,4,5,6]), q=rnd(8,25), x=d*q;
    return numQ({ prompt:`Ett snöre klipps i ${d} lika långa bitar. Varje bit är ${q} cm. ${nm} tecknar ${kx(d)} = ${q}. Teckna rätt ekvation och räkna ut hur långt snöret var.`, answer:x,
      hints:[`Vad står x för i texten? Är snöret längre eller kortare än en bit?`,`x är hela snöret. Det delas i ${d} bitar: x / ${d} = ${q}. Ta gånger ${d} på båda sidor.`],
      solution:`x = snörets längd. ${gen(nm)} ekvation säger att ${d} snören är ${q} cm, men det är tvärtom. Rätt: x / ${d} = ${q}. x = ${q} · ${d} = ${x} cm.`,
      wrongs:[[r2(q/d),`Det svaret får du med ${gen(nm)} ekvation. Kan hela snöret vara kortare än en bit?`]] }); }
};

/* ---------- Del 6: Programmera med variabler (matematik-ak6-programmera-med-variabler) ---------- */
const V = {
  /* Spår 1 */
  andra(){ const [v]=pick([['poäng'],['kulor'],['antal']]), s=rnd(0,10), n=rnd(2,6), d=rnd(2,6), ans=s+n*d;
    return numQ({ prompt:'Vad säger programmet?', answer:ans, figure:kod([`sätt ${v} till ${s}`, `upprepa ${n} gånger:`, IN+`ändra ${v} med ${d}`, `säg ${v}`]),
      hints:[`Vad har ${v} för värde från början? Hur mycket ändras det varje varv?`,`Variabeln ${v} börjar på ${s} och ökar med ${d} varje varv, ${st(n, 'varv', 'varv')}. Skriv värdena i ordning: ${s}, ${s+d}, …`],
      solution:`Värdena i ordning: ${[...Array(n+1).keys()].map(i => s+i*d).join(', ')}. Programmet säger ${ans}.`,
      wrongs:[...(s ? [[n*d,`Glömde du att ${v} började på ${s}?`]] : []), [s+d,'Det som står i upprepningen görs flera gånger. Hur många?']] }); },
  sattTill(){ const [v]=pick([['poäng'],['tal'],['antal']]), a=rnd(2,9), d=rnd(2,9), c=rnd(2,20);
    return numQ({ prompt:'Vad säger programmet?', answer:c, figure:kod([`sätt ${v} till ${a}`, `ändra ${v} med ${d}`, `sätt ${v} till ${c}`, `säg ${v}`]),
      hints:[`Vad är skillnaden mellan sätt och ändra? Vad gör sätt med det gamla värdet?`,`Efter rad 2 är ${v} ${a+d}. Rad 3 lägger ett nytt värde i lådan, och det gamla försvinner.`],
      solution:`Först är ${v} ${a}, sedan ${a+d}. Rad 3 sätter ${v} till ${c}, och det gamla värdet försvinner. Programmet säger ${c}.`,
      wrongs:[[a+d+c,'Sätt lägger inte till. Vad gör sätt med det gamla värdet?'],[a+d,'Det är värdet efter rad 2. Vad händer på rad 3?']] }); },
  minska(){ const n=rnd(2,4), d=rnd(2,5), s=n*d+rnd(2,15), ans=s-n*d;
    return numQ({ prompt:'Vad säger programmet?', answer:ans, figure:kod([`sätt längd till ${s}`, `upprepa ${n} gånger:`, IN+`ändra längd med −${d}`, 'säg längd']),
      hints:[`Ändra med −${d}: blir längd större eller mindre varje varv?`,`Varje varv blir längd ${d} mindre. Skriv värdena: ${s}, ${s-d}, …`],
      solution:`Värdena i ordning: ${[...Array(n+1).keys()].map(i => s-i*d).join(', ')}. Programmet säger ${ans}.`,
      wrongs:[[s+n*d,`Ändra med −${d} gör talet mindre. Åt vilket håll ändras längd?`],[s-d,'Upprepningen görs flera gånger. Hur många?']] }); },
  varvK(){ const s=rnd(0,5), d=rnd(2,6), n=rnd(4,6), k=rnd(2,n-1), ans=s+k*d;
    return numQ({ prompt:`Vilket värde har kulor efter varv ${k}?`, answer:ans, figure:kod([`sätt kulor till ${s}`, `upprepa ${n} gånger:`, IN+`ändra kulor med ${d}`, 'säg kulor']),
      hints:['Gör en spårtabell: start, varv 1, varv 2 … Vad står det i varje ruta?',`Start: ${s}. Varv 1: ${s+d}. Fortsätt till varv ${k}.`],
      solution:`Start ${s}, ${[...Array(k).keys()].map(i => `varv ${i+1}: ${s+(i+1)*d}`).join(', ')}. Efter varv ${k} är kulor ${ans}.`,
      wrongs:[[s+n*d,`Det är värdet när programmet är klart. Vad var det efter varv ${k}?`],[s+(k-1)*d,'Räknade du startvärdet som ett varv?']] }); },

  /* Spår 2 */
  spiral(){ const s=rnd(1,3), n=rnd(3,5), d=rnd(1,2), steg=[...Array(n).keys()].map(i => s+i*d), ans=steg.reduce((a, b) => a + b, 0);
    return numQ({ prompt:`Roboten följer programmet. Hur många rutor går roboten totalt?`, answer:ans, figure:kod([`sätt steg till ${s}`, `upprepa ${n} gånger:`, IN+'gå fram steg', IN+'sväng vänster', IN+`ändra steg med ${d}`]),
      hints:['Hur långt går roboten varje varv? Ändras det?',`Varv 1 går den ${s}, sedan ändras steg med ${d}. Skriv steg för varje varv och lägg ihop.`],
      solution:`Roboten går ${andList(steg.map(String))} rutor. ${steg.join(' + ')} = ${ans} rutor.`,
      wrongs:[[steg[n-1],'Det är sista sidan. Hur långt gick roboten totalt?'],[s*n,'Steg ändras varje varv. Hur långt går roboten i varv 2?']] }); },
  dubbla(){ const s=rnd(1,3), n=rnd(3,5), ans=s*2**n;
    return numQ({ prompt:'Vad säger programmet?', answer:ans, figure:kod([`sätt tal till ${s}`, `upprepa ${n} gånger:`, IN+'sätt tal till tal · 2', 'säg tal']),
      hints:['Vad gör raden "sätt tal till tal · 2" med talet?',`Talet dubblas varje varv: ${s}, ${2*s}, ${4*s}, … Hur många varv?`],
      solution:`Värdena i ordning: ${[...Array(n+1).keys()].map(i => s*2**i).join(', ')}. Programmet säger ${ans}.`,
      wrongs:[[s+2*n,'Raden lägger inte till 2. Vad betyder tal · 2?'],[s*2**(n-1),'Du har ett varv för lite. Hur många varv?']] }); },
  tvaVar(){ const a=rnd(2,9), b=rnd(2,9), d=rnd(3,10), ans=a+b;
    return numQ({ prompt:'Vad säger programmet?', answer:ans, figure:kod([`sätt a till ${a}`, `sätt b till ${b}`, 'sätt summa till a + b', `ändra a med ${d}`, 'säg summa'], true),
      hints:['När räknas summa ut? Räknas den om när a ändras?',`På rad 3 är a = ${a} och b = ${b}. Då får summa sitt värde. Ändras summa på rad 4?`],
      solution:`Variabeln summa får sitt värde på rad 3: ${a} + ${b} = ${ans}. Rad 4 ändrar bara a. Värdet i summa är kvar på ${ans}.`,
      wrongs:[[a+d+b,'Rad 4 ändrar a. Ändras summa också, eller bara a?']] }); },
  bugg(){ const v=pick(['poäng','kulor']), s=0, d=rnd(2,6), n=rnd(3,6), ratt=`rad 3: sätt ${v} till ${d}`;
    return choiceQ({ instr:'Välj raden med buggen.', prompt:`Programmet ska säga ${n*d}, men det säger ${d}. Vilken rad är buggen?`, figure:kod([`sätt ${v} till ${s}`, `upprepa ${n} gånger:`, IN+`sätt ${v} till ${d}`, `säg ${v}`], true),
      options:[ratt, `rad 1: sätt ${v} till ${s}`, `rad 2: upprepa ${n} gånger`], answer:ratt,
      hints:[`Vilket värde har variabeln ${v} efter varv 1? Efter varv 2?`,`Rad 3 lägger ${d} i lådan varje varv, och det gamla värdet försvinner. Ska det vara sätt eller ändra?`],
      solution:`Rad 3 ska vara "ändra ${v} med ${d}". Med sätt blir värdet ${d} varje varv. Med ändra blir det ${andList([...Array(n).keys()].map(i => String((i+1)*d)))}.`,
      diagnose: () => 'Följ programmet en rad i taget. Vilken rad gör att talet aldrig blir större än ' + d + '?' }); },

  /* Spår 3 */
  treVar(){ const a=rnd(0,5), b=rnd(1,4), n=rnd(3,4); let A=a, B=b; const vals=[];
    for (let i = 0; i < n; i++) { A += B; B += 1; vals.push(A); }
    return numQ({ prompt:'Vad säger programmet?', answer:A, figure:kod([`sätt a till ${a}`, `sätt b till ${b}`, `upprepa ${n} gånger:`, IN+'ändra a med b', IN+'ändra b med 1', 'säg a']),
      hints:['Gör en spårtabell med en kolumn för a och en för b. Vilket värde har b när a ändras?',`Varv 1: a = ${a} + ${b} = ${a+b}, sedan b = ${b+1}. Fortsätt.`],
      solution:`Variabeln a blir ${vals.join(', ')}. Variabeln b blir ${[...Array(n).keys()].map(i => b+i+1).join(', ')}. Programmet säger ${A}.`,
      wrongs:[[a+n*b,'b ändras varje varv. Vilket värde har b i varv 2?']] }); },
  ordning(){ const s=rnd(2,9), d=rnd(1,6), m=rnd(2,4), vA=(s+d)*m, vB=s*m+d, aMal=Math.random()<.5, mal=aMal ? vA : vB;
    const A=`sätt x till ${s} – ändra x med ${d} – sätt x till x · ${m}`, B=`sätt x till ${s} – sätt x till x · ${m} – ändra x med ${d}`;
    return choiceQ({ instr:'Välj programmet.', prompt:`Vilket program säger ${mal}? Programmen slutar med "säg x". A: ${A}. B: ${B}.`,
      options:['Program A','Program B','Båda säger samma tal'], answer:aMal ? 'Program A' : 'Program B',
      hints:['Följ båda programmen en rad i taget. Spelar ordningen någon roll?',`A: ${s} + ${d} först, sedan gånger ${m}. B: ${s} · ${m} först, sedan plus ${d}.`],
      solution:`Program A: ${s} + ${d} = ${s+d}, ${s+d} · ${m} = ${vA}. Program B: ${s} · ${m} = ${s*m}, ${s*m} + ${d} = ${s*m+d}. Ordningen spelar roll.`,
      diagnose: () => 'Följ båda programmen och skriv x efter varje rad. Vilket säger ' + mal + '?' }); },
  formel(){ const typ=pick(['L','T','plus']), p=MONSTER[typ].p, n=rnd(6,25), A=p*n+1;
    return numQ({ prompt:`Programmet räknar rutorna i mönstret med formeln ${p} · n + 1. Hur många varv ska upprepningen ha för att programmet ska säga ${A}?`, answer:n,
      figure:kod(['sätt rutor till 1', 'upprepa ___ gånger:', IN+`ändra rutor med ${p}`, 'säg rutor']),
      hints:[`Variabeln rutor börjar på 1 och ökar med ${p} varje varv. Hur mycket ska den öka totalt?`,`${A} − 1 = ${A-1}. Hur många gånger ${p} är det?`],
      solution:`Värdet i rutor ska öka från 1 till ${A}, alltså med ${A-1}. ${A-1} / ${p} = ${n} varv. Det är formeln ${p} · n + 1 med n = ${n}.`,
      wrongs:[[(A-1)/p+1,'Räknade du startvärdet 1 som ett varv?'],[A-1,`Rutor ökar med ${p} varje varv, inte med 1.`]] }); },
  summa(){ const t=rnd(1,3), d=rnd(1,3), n=rnd(3,5), tal=[...Array(n).keys()].map(i => t+i*d), ans=tal.reduce((a, b) => a + b, 0);
    return numQ({ prompt:'Vad säger programmet?', answer:ans, figure:kod(['sätt summa till 0', `sätt tal till ${t}`, `upprepa ${n} gånger:`, IN+'ändra summa med tal', IN+`ändra tal med ${d}`, 'säg summa']),
      hints:['Gör en spårtabell med summa och tal. Vilket värde har tal när det läggs till summa?',`Varv 1: summa = 0 + ${t} = ${t}, sedan tal = ${t+d}. Varv 2: summa = ${t} + ${t+d}.`],
      solution:`Talen som läggs till är ${andList(tal.map(String))}. ${tal.join(' + ')} = ${ans}. Programmet säger ${ans}.`,
      wrongs:[[ans+n*d,'Vilket värde har tal i varv 1? Läggs det till innan eller efter att tal ändras?'],[tal[n-1]+d,'Det är tal till sist. Vad säger programmet, summa eller tal?']] }); }
};

omrade({
  arskurs:6, amne:'matematik', omrade:'algebra', namn:'Algebra',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak6-satt-in-varden', spar:1, uppgift:S.ganger },
    { del:'matematik-ak6-monster-till-formel', spar:1, uppgift:M.figur100 },
    { del:'matematik-ak6-ekvationer', spar:1, uppgift:E.plus },
    { del:'matematik-ak6-ekvationer-med-multiplikation', spar:2, uppgift:G.delat },
    { del:'matematik-ak6-teckna-ekvationer', spar:2, uppgift:K.tvaSteg },
    { del:'matematik-ak6-programmera-med-variabler', spar:3, uppgift:V.formel },
    { del:'matematik-ak6-satt-in-varden', spar:3, uppgift:S.tvaVariabler },
    { del:'matematik-ak6-ekvationer', spar:3, uppgift:E.badaSidor }
  ],
  delar:{
    'matematik-ak6-satt-in-varden':{
      titel:'Sätt in värden i uttryck',
      forklaring:[
        'Ett [[uttryck]] är tal och bokstäver med räknetecken, till exempel 5x + 2. Bokstaven är en [[variabel]]. Den står för ett tal som kan ändras.',
        'Att [[sätta in]] betyder att skriva talet i stället för bokstaven. Sedan räknar du ut uttryckets [[värde]].',
        '5x betyder 5 · x. Om x = 4 blir 5x + 2 = 5 · 4 + 2 = 22. Det blir inte 54 + 2.',
        'I en [[värdetabell]] ser du vilka värden uttrycket får när variabeln ändras.'
      ],
      exempel:{ titel:'Exempel: 20 − 3x när x = 4', steg:['Skriv ut gångertecknet: 20 − 3 · x.','Sätt in 4 i stället för x: 20 − 3 · 4.','Gånger först: 3 · 4 = 12.','20 − 12 = 8. Värdet är 8.'] },
      ord:{
        'uttryck':'Tal och bokstäver med räknetecken, till exempel 5x + 2.',
        'variabel':'En bokstav som står för ett tal. Talet kan vara olika.',
        'sätta in':'Skriva talet i stället för bokstaven.',
        'värde':'Det tal du får när du har räknat ut uttrycket.',
        'värdetabell':'En tabell som visar vad uttrycket blir för olika värden på variabeln.'
      },
      antal:8,
      spar:{
        1:[S.plus, S.ganger, S.gangerPlus, S.minus],
        2:[S.delat, S.storst, S.hittaFel, S.vardetabell],
        3:[S.tvaVariabler, S.likaStora, S.vaxer, S.ordning]
      }
    },
    'matematik-ak6-monster-till-formel':{
      titel:'Från mönster till formel',
      forklaring:[
        'Ett [[mönster]] av figurer växer på samma sätt varje gång. n står för figurens nummer.',
        'En [[formel]] beskriver hela mönstret på en gång. Med formeln kan du räkna ut figur 100 utan att rita alla figurer före.',
        'Titta var figurens nummer syns i figuren. Har figuren 4 armar med n rutor och en ruta i mitten, blir formeln 4 · n + 1.',
        'Att hitta en regel som gäller alla figurer kallas att [[generalisera]]. Kontrollera alltid formeln på figur 1 och figur 2.'
      ],
      exempel:{ titel:'Exempel: L-figurer med 3, 5, 7 rutor …', steg:['Figur n har en arm åt höger och en arm uppåt med n rutor var, och en ruta i hörnet.','Formeln blir 2 · n + 1.','Kontroll: figur 2 ger 2 · 2 + 1 = 5. Det stämmer.','Figur 100: 2 · 100 + 1 = 201 rutor.'] },
      ord:{
        'mönster':'Figurer eller tal som ändras på samma sätt varje gång.',
        'formel':'En regel med n som fungerar för alla figurer, till exempel 4 · n + 1.',
        'generalisera':'Hitta en regel som gäller i alla fall, inte bara i ett.'
      },
      antal:8,
      spar:{
        1:[M.figur4, M.formelGiven, M.vadBetyder, M.figur100],
        2:[M.valjFormel, M.konstanten, M.talNummer, M.figur50],
        3:[M.baklanges, M.sammaMonster, M.dubbla, M.jamfor]
      }
    },
    'matematik-ak6-ekvationer':{
      titel:'Vågen i balans',
      forklaring:[
        'En [[ekvation]] är en likhet med ett [[obekant tal]], till exempel 2x + 1 = 7. Den är som en våg i [[balans]].',
        'Gör du samma sak på båda sidor är vågen fortfarande i balans. Så kan du få x ensamt.',
        'Ta först bort det som står ensamt bredvid x. Dela sedan med talet framför x.',
        'Talet du hittar är ekvationens [[lösning]]. Gör alltid en [[kontroll]]: sätt in talet och se att det stämmer.'
      ],
      exempel:{ titel:'Exempel: 2x + 1 = 7', steg:['Ta bort 1 från båda sidor: 2x = 6.','Dela båda sidor med 2: x = 3.','Kontroll: 2 · 3 + 1 = 7. Det stämmer.'] },
      ord:{
        'ekvation':'En likhet med ett tal som du inte vet, till exempel x + 4 = 10.',
        'obekant tal':'Talet du ska ta reda på. Det skrivs ofta x.',
        'balans':'Lika tungt på båda sidor, så att vågen inte tippar.',
        'lösning':'Det tal som gör att ekvationen stämmer.',
        'kontroll':'Du sätter in svaret i ekvationen och ser att båda sidor blir lika.'
      },
      antal:8,
      spar:{
        1:[E.plusVag, E.plus, E.minus, E.gangerVag],
        2:[E.tvaSteg, E.tvaStegMinus, E.nastaSteg, E.vanster],
        3:[E.badaSidor, E.hittaFel, E.tankTal, E.vilkenEkv]
      },
      skriv:{
        uppgift:'En kompis vet inte hur man löser 3x + 2 = 14. Förklara steg för steg hur du löser ekvationen. Använd gärna vågen när du förklarar.',
        checklista:['Har du skrivit vad du gör på båda sidor i varje steg?','Har du skrivit svaret, x = …?','Har du visat en kontroll?','Har du skrivit hela meningar, så att kompisen förstår?'],
        exempel:'Du kan börja så här: ”Tänk dig en våg. På ena sidan ligger tre lådor och två kulor …”',
        modell:{
          1:'Först tar jag bort 2 från båda sidor. Då står det 3x = 12. Sedan delar jag båda sidor med 3. Då blir x = 4. Kontroll: 3 · 4 + 2 = 14.',
          2:'Ekvationen är som en våg i balans. Till vänster ligger tre lådor och två kulor, till höger fjorton kulor. Jag tar bort två kulor från båda sidor, så det blir 3x = 12. Sedan delar jag båda sidor i tre lika delar: x = 4. Kontroll: 3 · 4 + 2 = 12 + 2 = 14. Det stämmer.',
          3:'Målet är att få x ensamt. Det som står längst från x, + 2, tar jag bort först, från båda sidor: 3x = 12. Sedan tar delat med 3 bort gånger 3: x = 4. Jag gör samma sak på båda sidor så att vågen är i balans hela tiden. Om jag bara tog bort 2 på ena sidan skulle likheten inte stämma längre. Kontroll: 3 · 4 + 2 = 14.'
        }
      }
    },
    'matematik-ak6-ekvationer-med-multiplikation':{
      titel:'Ekvationer med multiplikation',
      forklaring:[
        'Gånger och delat med tar ut varandra. Det använder du när du löser en [[ekvation]].',
        'Står det 5x = 35 delar du [[båda sidor]] med 5: x = 7.',
        'Står det x / 3 = 6 tar du gånger 3 på båda sidor: x = 18. Varje del är 6, och det finns 3 delar.',
        'En [[stapelmodell]] visar ekvationen som en stapel delad i lika delar. [[Kontrollera]] alltid genom att sätta in svaret.'
      ],
      exempel:{ titel:'Exempel: x / 4 = 5', steg:['Det står delat med 4 vid x.','Ta gånger 4 på båda sidor: x = 5 · 4 = 20.','Kontroll: 20 / 4 = 5. Det stämmer.'] },
      ord:{
        'ekvation':'En likhet med ett tal som du inte vet, till exempel 3x = 12.',
        'båda sidor':'Både till vänster och till höger om =. Gör samma sak på båda.',
        'stapelmodell':'En stapel som är delad i lika delar. Den visar hur talen hör ihop.',
        'kontrollera':'Sätta in ditt svar i ekvationen och se att det stämmer.'
      },
      antal:8,
      spar:{
        1:[G.stapelGanger, G.stapelDelat, G.ganger, G.vadGor],
        2:[G.delat, G.decimal, G.hittaFel, G.stapelEkv],
        3:[G.sammaLosning, G.jamfor, G.varfor, G.delatPlus]
      }
    },
    'matematik-ak6-teckna-ekvationer':{
      titel:'Teckna ekvationer',
      forklaring:[
        'Att [[teckna]] en ekvation är att skriva en text med matematik.',
        'Bestäm först vad [[x står för]]. Det är det [[obekanta talet]] som du söker.',
        'Skriv det texten säger med x och =. Lös ekvationen.',
        'Kontrollera i texten. Är svaret [[rimligt]]? Svara med [[enhet]], till exempel cm eller stycken.'
      ],
      exempel:{ titel:'Exempel: 15 personer går av bussen. Nu sitter 38 kvar.', steg:['Vad söker vi? x = personer från början.','Ekvationen: x − 15 = 38.','Lägg till 15 på båda sidor: x = 53.','Kontroll: 53 − 15 = 38. Svar: 53 personer.'] },
      ord:{
        'teckna':'Skriva en text med matematik, till exempel som en ekvation.',
        'x står för':'Det du inte vet och söker. Skriv vad det är, till exempel x = stolar i en rad.',
        'obekanta talet':'Talet du ska ta reda på.',
        'rimligt':'Ett svar som kan stämma i verkligheten.',
        'enhet':'Vad svaret mäts i, till exempel cm, kg eller stycken.'
      },
      antal:8,
      spar:{
        1:[K.valjGanger, K.losGanger, K.valjPlus, K.losMinus],
        2:[K.delas, K.omkrets, K.tvaSteg, K.avrunda],
        3:[K.passarInte, K.ganger3, K.rimlig, K.granska]
      }
    },
    'matematik-ak6-programmera-med-variabler':{
      titel:'Programmera med variabler',
      forklaring:[
        'En [[variabel]] i ett program är som en låda med ett namn. Den har ett [[värde]] i taget.',
        '[[Sätt till]] lägger ett nytt värde i lådan. Det gamla försvinner. [[Ändra med]] räknar ut ett nytt värde från det gamla.',
        'Det som står i en [[upprepning]] görs flera gånger. Om en variabel ändras i upprepningen blir värdet nytt varje varv.',
        'En [[spårtabell]] hjälper dig att följa programmet. Skriv variabelns värde efter varje rad eller varv.'
      ],
      exempel:{ titel:'Exempel: sätt antal till 2 – upprepa 4 gånger: ändra antal med 3 – säg antal', steg:['Från början är antal 2.','Varje varv ökar antal med 3: 5, 8, 11, 14.','Efter 4 varv säger programmet 14.'] },
      ord:{
        'variabel':'En låda med ett namn och ett värde. Värdet kan ändras.',
        'värde':'Det tal som ligger i lådan just nu.',
        'sätt till':'Lägg ett nytt värde i lådan. Det gamla försvinner.',
        'ändra med':'Räkna ut ett nytt värde från det gamla. Ändra med 3 betyder plus 3.',
        'upprepning':'Rader som görs flera gånger, till exempel upprepa 4 gånger.',
        'spårtabell':'En tabell där du skriver variabelns värde efter varje steg.'
      },
      antal:8,
      spar:{
        1:[V.andra, V.sattTill, V.minska, V.varvK],
        2:[V.spiral, V.dubbla, V.tvaVar, V.bugg],
        3:[V.treVar, V.ordning, V.formel, V.summa]
      }
    }
  }
});

})();
/* === SLUT: algebra === */

/* === OMRÅDE: geometri === */
/* === OMRÅDE: geometri === */
/* ==========================================================
   ELEVGUIDEN – MATEMATIK ÅRSKURS 6 – GEOMETRI
   Sex delar som i Lektionsguiden (se innehall/struktur.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje uppgift är en funktion som ger nya tal varje gång.
   Delat skrivs / som i Lektionsguidens lektioner för åk 4–6.
   ========================================================== */
(function(){

const NAMN = ['Amira','Elias','Noah','Sara','Liam','Hiba','Omar','Maja','Yusuf','Ella','Leo','Nora'];
const EJ_SKALA = 'Figuren är inte ritad i rätt storlek.';
const GRAD_INSTR = 'Skriv svaret i grader, som ett tal.';
const LITER_INSTR = 'Skriv svaret i liter, som ett tal.';
const st = (n, en, fler) => `${fmt(n)} ${n === 1 ? en : fler}`;
const rutor = n => st(n, 'ruta', 'rutor');
const D2R = Math.PI / 180;
const r1 = v => Math.round(v * 10) / 10;
const avr = v => Math.round(v * 100) / 100;

/* ---------- Ritverktyg ---------- */
const svg = (w, h, label, inner) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${inner}</svg>`;
const poly = (pts, fill=false, w=2.5) => `<polygon points="${pts.map(p => p.map(r1).join(',')).join(' ')}" ${fill ? 'style="fill:var(--n-terracotta-soft);fill-opacity:.15"' : 'fill="none"'} stroke="currentColor" stroke-width="${w}" stroke-linejoin="round"/>`;
const linje = (x1, y1, x2, y2, w=2.5) => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round"/>`;
const streck = (x1, y1, x2, y2, w=1.8) => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="currentColor" stroke-width="${w}" stroke-dasharray="6 4"/>`;
const txt = (x, y, s, anchor='middle', size=null) => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${anchor}"${size ? ` style="font-size:${size}px"` : ''}>${s}</text>`;
const prick = (x, y, r=4) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="currentColor"/>`;
const ratVinkel = (x, y, dx=1, dy=-1) => `<polyline points="${x+dx*10},${y} ${x+dx*10},${y+dy*10} ${x},${y+dy*10}" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
/* Synlig text om att figuren inte är ritad i rätt storlek */
const ejSkala = (W, H) => txt(W - 4, H - 5, 'Inte ritad i rätt storlek', 'end', 11);

/* Rutnät: cols · rows rutor. inner får hjälpfunktionen P(x,y) och rutans storlek S. */
function rutnat(cols, rows, label, inner, S=20){
  const W=cols*S+20, H=rows*S+20, P=(x,y) => [10+x*S, 10+y*S];
  let g='';
  for (let x=0; x<=cols; x++) g += `<line x1="${10+x*S}" y1="10" x2="${10+x*S}" y2="${10+rows*S}" stroke="currentColor" stroke-opacity=".9" stroke-width="1"/>`;
  for (let y=0; y<=rows; y++) g += `<line x1="10" y1="${10+y*S}" x2="${10+cols*S}" y2="${10+y*S}" stroke="currentColor" stroke-opacity=".9" stroke-width="1"/>`;
  return svg(W, H, label, g + inner(P, S));
}

/* ---------- Figurer: vinklar ---------- */
/* Gradskiva över en vinkel på a grader. vanster: det liggande benet pekar åt vänster (då gäller den yttre skalan). */
function gradskivaFig(a, vanster){
  const cx=150, cy=152, R=125, pt=(th, r) => [cx + r*Math.cos(th*D2R), cy - r*Math.sin(th*D2R)];
  let g = `<path d="M${cx-R},${cy} A${R},${R} 0 0 1 ${cx+R},${cy} Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-opacity=".8"/>`;
  for (let th=0; th<=180; th+=10) {
    const [x1,y1]=pt(th, R), [x2,y2]=pt(th, th % 20 ? R-7 : R-12);
    g += `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="currentColor" stroke-width="1" stroke-opacity=".8"/>`;
    if (th % 20 === 0) { const [xi,yi]=pt(th, R-24), [xo,yo]=pt(th, R+11); g += txt(xi, yi+4, th, 'middle', 10) + txt(xo, yo+4, 180-th, 'middle', 10); }
  }
  const t0 = vanster ? 180 : 0, t1 = vanster ? 180 - a : a;
  const [bx,by]=pt(t0, R), [lx,ly]=pt(t1, R), [ax0,ay0]=pt(t0, 26), [ax1,ay1]=pt(t1, 26);
  g += linje(cx, cy, bx, by, 3) + linje(cx, cy, lx, ly, 3) + prick(cx, cy, 3.5);
  g += `<path d="M${r1(ax0)},${r1(ay0)} A26,26 0 0 ${vanster ? 1 : 0} ${r1(ax1)},${r1(ay1)}" fill="none" style="stroke:var(--n-terracotta)" stroke-width="5"/>`;
  const inre = vanster ? 180 - a : a, yttre = 180 - inre;
  return svg(300, 160, `En gradskiva med två skalor ligger på en vinkel. Mitten är på vinkelns spets. Det liggande benet pekar åt ${vanster ? 'vänster och går genom 0 på den yttre skalan' : 'höger och går genom 0 på den inre skalan'}. Det andra benet korsar den inre skalan vid ${inre} och den yttre skalan vid ${yttre}.`, g);
}

/* En vinkel på a grader utan gradskiva (för att uppskatta) */
function vinkelFig(a){
  const cx = a > 90 ? 150 : 50, cy=128, L = a > 90 ? 120 : 190, M = a > 90 ? 115 : Math.min(160, 115 / Math.sin(a*D2R));
  const lx = cx + M*Math.cos(a*D2R), ly = cy - M*Math.sin(a*D2R);
  const ax0 = cx + 26, ax1 = cx + 26*Math.cos(a*D2R), ay1 = cy - 26*Math.sin(a*D2R);
  return svg(280, 145, `En vinkel. Det ena benet ligger vågrätt och pekar åt höger. Det andra benet går snett ${a < 90 ? 'uppåt åt höger' : 'uppåt åt vänster'}.`,
    linje(cx, cy, cx+L, cy, 3) + linje(cx, cy, lx, ly, 3) + prick(cx, cy, 3.5) +
    `<path d="M${ax0},${cy} A26,26 0 0 0 ${r1(ax1)},${r1(ay1)}" fill="none" style="stroke:var(--n-terracotta)" stroke-width="5"/>`);
}

/* Triangel ABC med vinkeln A och B vid basen. lbl = text i hörnen A, B, C. Ritas inte i rätt storlek. */
function triFig(A, B, lbl, label){
  const C = 180 - A - B, ac = Math.sin(B*D2R) / Math.sin(C*D2R);
  let p = [[0,0],[1,0],[ac*Math.cos(A*D2R), ac*Math.sin(A*D2R)*0.8]];
  const minX = Math.min(...p.map(q => q[0])), maxX = Math.max(...p.map(q => q[0])), maxY = Math.max(...p.map(q => q[1]));
  const s = Math.min(210 / (maxX - minX), 100 / maxY), sx = Math.max(s, 170 / (maxX - minX)), sy = Math.max(s, 70 / maxY);
  p = p.map(([x,y]) => [35 + (x - minX)*sx + (210 - (maxX - minX)*sx) / 2, 122 - y*sy]);
  const G = [(p[0][0]+p[1][0]+p[2][0])/3, (p[0][1]+p[1][1]+p[2][1])/3];
  let t = poly(p);
  p.forEach((V, i) => {
    const dx = G[0]-V[0], dy = G[1]-V[1], d = Math.hypot(dx, dy) || 1, ux = dx/d, uy = dy/d;
    t += txt(V[0] - ux*14, V[1] - uy*14 + 5, 'ABC'[i], 'middle', 13);
    if (lbl[i]) t += txt(V[0] + ux*34, V[1] + uy*34 + 5, lbl[i], 'middle', 13);
  });
  if (B === 90) t += ratVinkel(p[1][0], p[1][1], -1, -1);
  return svg(280, 160, `${label} ${EJ_SKALA}`, t + ejSkala(280, 160));
}

/* Klocka med en visare som pekar på 12, 3, 6 eller 9 */
function klockaFig(pos){
  const c=80, ang={12:-90, 3:0, 6:90, 9:180}[pos]*D2R;
  let t = `<circle cx="${c}" cy="${c}" r="66" fill="none" stroke="currentColor" stroke-width="2.5"/>`;
  for (let i=0; i<12; i++) { const v=i*30*D2R; t += linje(c+60*Math.cos(v), c+60*Math.sin(v), c+66*Math.cos(v), c+66*Math.sin(v), 1.5); }
  [[12,0,-46],[3,48,5],[6,0,54],[9,-48,5]].forEach(([n,dx,dy]) => { t += txt(c+dx, c+dy, n); });
  t += linje(c, c, c+38*Math.cos(ang), c+38*Math.sin(ang), 4) + prick(c, c, 4);
  return `<div style="max-width:180px">${svg(160, 160, `En klocka med bara en visare. Visaren pekar på ${pos}.`, t)}</div>`;
}

/* ---------- Figurer: parallellogram ---------- */
function parFig(b, h, s, u='cm'){
  return svg(280, 162, `En parallellogram med basen ${fmt(b)} ${u}, en sned sida på ${fmt(s)} ${u} och en streckad höjd på ${fmt(h)} ${u}. ${EJ_SKALA}`,
    poly([[35,120],[195,120],[255,30],[95,30]]) + streck(95,30,95,120) + ratVinkel(95,120) +
    txt(115,141,`${fmt(b)} ${u}`) + txt(58,78,`${fmt(s)} ${u}`,'end') + txt(102,84,`${fmt(h)} ${u}`,'start') + ejSkala(280,162));
}
/* Parallellogram där höjden hamnar utanför: basen b och höjden h */
function parUtanfor(b, h){
  return svg(280, 162, `En parallellogram som lutar mycket åt vänster. Basen är ${b} cm. Basen är förlängd åt vänster med en streckad linje, och höjden ${h} cm går från det övre vänstra hörnet ner till den förlängda basen, utanför figuren. ${EJ_SKALA}`,
    poly([[145,120],[250,120],[130,30],[25,30]]) + streck(25,120,145,120) + streck(25,30,25,120) + ratVinkel(25,120) +
    txt(197,141,`${b} cm`) + txt(40,84,`${h} cm`,'start') + ejSkala(280,162));
}
/* Parallellogram på rutnät: basen b rutor, höjden h rutor, lutar k rutor */
const parRutor = (b, h, k) => rutnat(b+k+2, h+2, `En parallellogram på rutnät. Den nedre sidan är ${rutor(b)} lång. Den övre sidan är lika lång men flyttad ${rutor(k)} åt höger. Parallellogrammen är ${rutor(h)} hög.`,
  P => poly([P(1,h+1), P(b+1,h+1), P(b+k+1,1), P(k+1,1)], true));

/* ---------- Figurer: rätblock ---------- */
function blockFig(l, b, h, u){
  return svg(300, 172, `Ett rätblock som är ${fmt(l)} ${u} långt, ${fmt(b)} ${u} brett och ${fmt(h)} ${u} högt. ${EJ_SKALA}`,
    poly([[40,60],[190,60],[190,130],[40,130]]) + poly([[40,60],[190,60],[240,25],[90,25]]) + poly([[190,60],[240,25],[240,95],[190,130]]) +
    streck(40,130,90,95,1.2) + streck(90,95,240,95,1.2) + streck(90,95,90,25,1.2) +
    txt(115,150,`${fmt(l)} ${u}`) + txt(46,100,`${fmt(h)} ${u}`,'start') + txt(220,125,`${fmt(b)} ${u}`,'start') + ejSkala(300,172));
}
/* Rätblock byggt av kuber: l kuber långt, b kuber djupt, h kuber högt */
function kubFig(l, b, h){
  const u=24, ex=12, ey=9, x0=12, y0=12+b*ey, W=x0*2+l*u+b*ex, H=y0+h*u+12;
  let t = poly([[x0,y0],[x0+l*u,y0],[x0+l*u+b*ex,y0-b*ey],[x0+b*ex,y0-b*ey]], true, 1.5);
  for (let i=0; i<=l; i++) t += linje(x0+i*u, y0, x0+i*u, y0+h*u, 1.5) + linje(x0+i*u, y0, x0+i*u+b*ex, y0-b*ey, 1.5);
  for (let k=0; k<=h; k++) t += linje(x0, y0+k*u, x0+l*u, y0+k*u, 1.5) + linje(x0+l*u, y0+k*u, x0+l*u+b*ex, y0+k*u-b*ey, 1.5);
  for (let j=0; j<=b; j++) t += linje(x0+j*ex, y0-j*ey, x0+l*u+j*ex, y0-j*ey, 1.5) + linje(x0+l*u+j*ex, y0-j*ey, x0+l*u+j*ex, y0-j*ey+h*u, 1.5);
  return svg(W, H, `Ett rätblock byggt av lika stora kuber. Framsidan är ${st(l,'kub','kuber')} lång och ${st(h,'kub','kuber')} hög. Rätblocket är ${st(b,'kub','kuber')} djupt.`, t);
}

/* ---------- Figurer: spegla, vrida och flytta ---------- */
/* Former av rutor som inte är symmetriska. Då syns skillnad på spegling, vridning och flyttning. */
const FORMER = [
  [[0,0],[0,1],[0,2],[1,2]],
  [[0,0],[1,0],[0,1],[1,1],[0,2]],
  [[1,0],[2,0],[0,1],[1,1],[1,2]]
];
const norm0 = c => { const mx=Math.min(...c.map(q => q[0])), my=Math.min(...c.map(q => q[1])); return c.map(([x,y]) => [x-mx, y-my]); };
const flytta = (c, dx, dy) => c.map(([x,y]) => [x+dx, y+dy]);
/* Vrid q kvarts varv medurs runt rutnätspunkten (px, py) */
const vrid = (c, q, px, py) => c.map(([x,y]) => { let u=x+.5-px, v=y+.5-py; for (let i=0; i<((q%4)+4)%4; i++) [u,v]=[-v,u]; return [Math.round(px+u-.5), Math.round(py+v-.5)]; });
/* Spegla i den lodräta linjen x = m */
const spegla = (c, m) => c.map(([x,y]) => [2*m-x-1, y]);
const bredd = c => Math.max(...c.map(q => q[0])) - Math.min(...c.map(q => q[0])) + 1;
const hojd = c => Math.max(...c.map(q => q[1])) - Math.min(...c.map(q => q[1])) + 1;
const rita = (c, P, S, fyll, namn) => c.map(([x,y]) => { const [X,Y]=P(x,y); return `<rect x="${X}" y="${Y}" width="${S}" height="${S}" ${fyll ? 'style="fill:var(--n-terracotta-soft);fill-opacity:.35"' : 'fill="none"'} stroke="currentColor" stroke-width="${fyll ? 1.5 : 2.5}"/>`; }).join('') +
  (namn ? (() => { const [x,y]=c[0], [X,Y]=P(x,y); return txt(X+S/2, Y+S/2+5, namn, 'middle', 13); })() : '');
/* Två figurer A (färgad) och B (ofärgad) på samma rutnät. Allt flyttas så att det får plats. */
function foreEfter(A, B, label, extra=() => ''){
  const all=A.concat(B), mx=Math.min(...all.map(q => q[0])), my=Math.min(...all.map(q => q[1]));
  const a=flytta(A, 1-mx, 1-my), b=flytta(B, 1-mx, 1-my), cols=Math.max(...a.concat(b).map(q => q[0]))+2, rows=Math.max(...a.concat(b).map(q => q[1]))+2;
  return rutnat(cols, rows, label, (P, S) => rita(a, P, S, true, 'A') + rita(b, P, S, false, 'B') + extra(P, S, 1-mx, 1-my));
}
const FORMBESK = 'en figur av rutor som inte är symmetrisk';

/* ---------- Figurer: liter ---------- */
const volStr = (ml, enhet) => enhet === 'l' ? `${fmt(ml/1000)} l` : enhet === 'dl' ? `${fmt(ml/100)} dl` : enhet === 'dm³' ? `${fmt(ml/1000)} dm³` : enhet === 'ml' ? `${numSp(ml)} ml` : `${numSp(ml)} cm³`;


/* ---------- Del 1: Mät och rita vinklar (matematik-ak6-gradskiva) ---------- */
const lasAvGen = vanster => function(){
  const a = pick([20,30,40,50,60,70,110,120,130,140,150,160]), skala = vanster ? 'yttre' : 'inre';
  return numQ({ instr:GRAD_INSTR, prompt:'Hur stor är vinkeln? Läs av på gradskivan.', answer:a, figure:gradskivaFig(a, vanster),
    hints:['Uppskatta först. Är vinkeln mindre eller större än en rät vinkel, 90°?', `Det liggande benet går genom 0 på den ${skala} skalan. Läs på den ${skala} skalan, där det andra benet korsar.`],
    solution:`Vinkeln är ${a < 90 ? 'spetsig, alltså mindre än 90°' : 'trubbig, alltså större än 90°'}. Det liggande benet går genom 0 på den ${skala} skalan. Där korsar det andra benet ${a}. Vinkeln är ${a}°.`,
    wrongs:[[180-a, `Inte riktigt. Du läste på den skala som inte börjar på 0 vid det liggande benet. Är vinkeln spetsig eller trubbig?`]] });
};
const G = {
  /* Spår 1 */
  lasAv: lasAvGen(false),
  vinkeltyp(){ const t=rnd(0,2), a = t===0 ? rnd(2,17)*5 : t===1 ? 90 : rnd(19,35)*5, ans=['Spetsig','Rät','Trubbig'][t];
    return choiceQ({ instr:'Välj sorts vinkel.', prompt:`En vinkel är ${a}°. Vilken sorts vinkel är det?`, options:['Spetsig','Rät','Trubbig'], answer:ans,
      hints:['Jämför med en rät vinkel. Hur många grader är en rät vinkel?', `En rät vinkel är 90°. Är ${a}° mindre än, lika med eller större än 90°?`],
      solution: t===0 ? `${a}° är mindre än 90°. Då är vinkeln spetsig.` : t===1 ? 'En vinkel på precis 90° är rät.' : `${a}° är större än 90°. Då är vinkeln trubbig.`,
      diagnose: () => 'Inte riktigt. Spetsig är mindre än 90°, rät är precis 90° och trubbig är större än 90°. Var hamnar vinkeln?' }); },
  uppskatta(){ const a=pick([20,30,40,50,60,130,140,150,160]);
    return choiceQ({ instr:'Välj det som passar bäst.', prompt:'Uppskatta. Ungefär hur stor är vinkeln?', options:[`${a}°`, `${180-a}°`, '90°'], answer:`${a}°`, figure:vinkelFig(a),
      hints:['Är vinkeln mindre eller större än ett hörn på ett papper, alltså 90°?', a < 90 ? 'Vinkeln är mindre än papperets hörn. Då är den spetsig, under 90°.' : 'Vinkeln är större än papperets hörn. Då är den trubbig, över 90°.'],
      solution:`Vinkeln är ${a < 90 ? 'spetsig, mindre än 90°' : 'trubbig, större än 90°'}. Av alternativen passar ${a}° bäst.`,
      diagnose: () => 'Inte riktigt. Jämför vinkeln med ett hörn på ett papper. Är den mindre eller större?' }); },
  steg(){ const S=['Uppskatta om vinkeln är mindre eller större än 90°.','Lägg gradskivans mitt på spetsen och 0 längs det ena benet.','Läs av där det andra benet korsar skalan.'], k=rnd(0,2), ord=['först','som steg två','sist'][k];
    return choiceQ({ instr:'Välj steget.', prompt:`Du ska mäta en vinkel med gradskiva. Vad gör du ${ord}?`, options:S, answer:S[k],
      hints:['Tänk på de tre stegen: uppskatta, lägg gradskivan, läs av. Vilket steg frågas det efter?', `Stegen är: 1. uppskatta, 2. lägg gradskivan, 3. läs av. Du ska välja steg ${k+1}.`],
      solution:`Stegen är: 1. Uppskatta. 2. Lägg mitten på spetsen och 0 längs ena benet. 3. Läs av där det andra benet korsar. ${cap(ord)}: ${S[k].charAt(0).toLowerCase() + S[k].slice(1)}`,
      diagnose: () => 'Inte riktigt. Du kan inte läsa av innan gradskivan ligger rätt. Och du uppskattar innan du mäter. Vilken ordning blir det?' }); },

  /* Spår 2 */
  lasAvVanster: lasAvGen(true),
  tredjeVinkel(){ const A=rnd(25,85), B=rnd(25, Math.min(110, 160-A)), C=180-A-B;
    return numQ({ instr:GRAD_INSTR, prompt:`Två vinklar i triangeln är ${A}° och ${B}°. Hur stor är den tredje vinkeln?`, answer:C,
      figure:triFig(A, B, [`${A}°`, `${B}°`, '?'], `En triangel ABC. Vinkel A är ${A}°, vinkel B är ${B}° och vinkel C är märkt med ett frågetecken.`),
      hints:['Hur många grader blir vinklarna i en triangel tillsammans?', `Vinkelsumman är 180°. Räkna 180 − ${A} − ${B}.`],
      solution:`Vinkelsumman i en triangel är 180°. ${A} + ${B} = ${A+B}. 180 − ${A+B} = ${C}°.`,
      wrongs:[[A+B, 'Det är de två vinklarna tillsammans. Hur mycket fattas upp till 180°?'], [360-A-B, 'Vinkelsumman i en triangel är inte 360°. Hur många grader är den?']] }); },
  tvaSkalor(){ const a=pick([20,30,40,50,60,70,110,120,130,140,150,160]), [x,y]=shuffle([a, 180-a]);
    return choiceQ({ instr:'Välj vinkelns storlek.', prompt:`Du lägger gradskivan på vinkeln. Det andra benet korsar skalorna vid ${x} och ${y}. Hur stor är vinkeln?`, options:[`${a}°`, `${180-a}°`, '180°'], answer:`${a}°`, figure:vinkelFig(a),
      hints:['Uppskatta. Är vinkeln spetsig eller trubbig?', `${a < 90 ? 'Vinkeln är spetsig. Då ska svaret vara under 90°.' : 'Vinkeln är trubbig. Då ska svaret vara över 90°.'} Vilket av talen passar?`],
      solution:`Vinkeln är ${a < 90 ? 'spetsig' : 'trubbig'}, så den är ${a}°. ${180-a} står på den andra skalan. De två talen blir alltid 180 tillsammans.`,
      diagnose: () => 'Inte riktigt. Gradskivan har två skalor. Uppskatta först: är vinkeln spetsig eller trubbig?' }); },
  ratvinklig(){ const A=rnd(20,70), C=90-A;
    return numQ({ instr:GRAD_INSTR, prompt:`Triangeln är rätvinklig. Vinkel A är ${A}°. Hur stor är vinkel C?`, answer:C,
      figure:triFig(A, 90, [`${A}°`, '', '?'], `En rätvinklig triangel ABC. Den räta vinkeln är i B. Vinkel A är ${A}° och vinkel C är märkt med ett frågetecken.`),
      hints:['Hur många grader är den räta vinkeln, och hur många blir alla tre vinklar tillsammans?', `Vinklarna blir 180° tillsammans och den räta vinkeln är 90°. Räkna 180 − 90 − ${A}.`],
      solution:`180 − 90 − ${A} = ${C}°. De två spetsiga vinklarna blir alltid 90° tillsammans i en rätvinklig triangel.`,
      wrongs:[[180-A, 'Du glömde den räta vinkeln. Hur många grader är den?']] }); },

  /* Spår 3 */
  likbent(){ const topp=Math.random()<.5;
    if (topp) { const T=pick([20,30,40,50,60,70,80,100,110,120,130,140]), b=(180-T)/2;
      return numQ({ instr:GRAD_INSTR, prompt:`En triangel är likbent. Vinkeln i toppen är ${T}°. De två vinklarna vid basen är lika stora. Hur stor är en av basvinklarna?`, answer:b,
        hints:['Hur många grader är kvar till de två basvinklarna tillsammans?', `180 − ${T} = ${180-T}. De två basvinklarna delar lika på det.`],
        solution:`180 − ${T} = ${180-T}. ${180-T} / 2 = ${b}°.`,
        wrongs:[[180-T, `Det är båda basvinklarna tillsammans. Hur stor är en av dem?`]] }); }
    const b=rnd(30,80), T=180-2*b;
    return numQ({ instr:GRAD_INSTR, prompt:`En triangel är likbent. De två vinklarna vid basen är ${b}° var. Hur stor är vinkeln i toppen?`, answer:T,
      hints:['Det finns två basvinklar. Hur mycket är de tillsammans?', `${b} + ${b} = ${2*b}. Hur mycket fattas upp till 180?`],
      solution:`${b} + ${b} = ${2*b}. 180 − ${2*b} = ${T}°.`,
      wrongs:[[180-b, 'Det finns två basvinklar som är lika stora. Har du räknat med båda?']] }); },
  garDet(){ const t=rnd(0,2); let v;
    if (t===0) { const A=rnd(20,100), B=rnd(20, 160-A); v=[A, B, 180-A-B]; }
    else if (t===1) { v = Math.random()<.5 ? [rnd(95,120), rnd(91,110), rnd(10,30)] : (() => { const A=rnd(40,80), B=rnd(40,80); return [A, B, 180-A-B+rnd(5,25)]; })(); }
    else { const A=rnd(30,70), B=rnd(30,70); v=[A, B, 180-A-B-rnd(5,25)]; }
    v = shuffle(v); const s=v[0]+v[1]+v[2];
    const J='Ja, det går.', N1='Nej, summan blir för stor.', N2='Nej, summan blir för liten.', ans=[J,N1,N2][t];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Kan en triangel ha vinklarna ${v[0]}°, ${v[1]}° och ${v[2]}°?`, options:[J,N1,N2], answer:ans,
      hints:['Vad måste vinklarna i en triangel bli tillsammans?', `Lägg ihop: ${v[0]} + ${v[1]} + ${v[2]}. Jämför med 180.`],
      solution:`${v[0]} + ${v[1]} + ${v[2]} = ${s}. ${t===0 ? 'Det är precis 180°, så det går.' : t===1 ? `Det är mer än 180°, så det går inte.${v.filter(x => x > 90).length > 1 ? ' Två trubbiga vinklar blir alltid mer än 180° tillsammans.' : ''}` : 'Det är mindre än 180°, så det går inte.'}`,
      diagnose: () => 'Inte riktigt. Lägg ihop alla tre vinklarna. Blir det 180°, mer eller mindre?' }); },
  felSkala(){ let v, i, A, B, C;
    do { A=rnd(25,80); B=rnd(25,80); C=180-A-B; i=rnd(0,2); v=[A,B,C]; v[i]=180-v[i]; } while (C < 20 || [A,B,C].includes(90) || new Set(v).size < 3);
    const s=v[0]+v[1]+v[2], n=pick(NAMN), ratt=180-v[i];
    return choiceQ({ instr:'Välj vinkeln.', prompt:`${n} mätte vinklarna i en triangel och fick ${v[0]}°, ${v[1]}° och ${v[2]}°. ${n} läste en av vinklarna på fel skala. Vilken?`, options:v.map(x => `${x}°`), answer:`${v[i]}°`,
      hints:[`Lägg ihop vinklarna. Blir det 180°?`, `Summan är ${s}°. Om du läser på fel skala får du 180 minus rätt vinkel. Testa att byta ut en vinkel i taget mot 180 minus vinkeln.`],
      solution:`Summan blir ${s}°, inte 180°. Om ${v[i]}° byts mot 180 − ${v[i]} = ${ratt}° blir summan 180°. De rätta vinklarna är ${andList([A,B,C].map(x => x + '°'))}.`,
      diagnose: () => 'Inte riktigt. Byt den vinkeln mot 180 minus vinkeln. Blir summan 180° då?' }); },
  dubbelt(){ const A=rnd(15,45), C=180-3*A, B=2*A;
    return numQ({ instr:GRAD_INSTR, prompt:`I triangeln ABC är vinkel C ${C}°. Vinkel B är dubbelt så stor som vinkel A. Hur stor är vinkel A?`, answer:A,
      hints:['Hur många grader är vinkel A och B tillsammans?', `A och B är 180 − ${C} = ${180-C}° tillsammans. B är två A, så A + B är tre A.`],
      solution:`A + B = 180 − ${C} = ${180-C}°. A + B är lika mycket som tre A. ${180-C} / 3 = ${A}°. Kontroll: B = ${B}° och ${A} + ${B} + ${C} = 180.`,
      wrongs:[[(180-C)/2, 'Då blir A och B lika stora. Men B ska vara dubbelt så stor. Hur många A är A + B?'], [B, 'Det är vinkel B. Hur stor är A?']] }); }
};

/* ---------- Del 2: Konstruera trianglar (matematik-ak6-konstruera-trianglar) ---------- */
const HORN = [['A','B','C'],['B','A','C'],['C','A','B']];
const sida = (x, y) => [x, y].sort().join('');
const TYPER = ['Två sidor och vinkeln mellan dem','En sida och vinklarna i båda ändarna','Tre sidor'];
const K = {
  /* Spår 1 */
  verktyg(){ const t=rnd(0,2), s=rnd(3,9), v=rnd(3,16)*5;
    const p=[`Du ska rita sidan AB, som är ${s} cm lång.`, `Du ska göra vinkeln ${v}° i hörnet A.`, `Du ska rita en båge där alla punkter ligger ${s} cm från B.`][t], ans=['Linjal','Gradskiva','Passare'][t];
    return choiceQ({ instr:'Välj verktyget.', prompt:`${p} Vilket verktyg använder du?`, options:['Linjal','Gradskiva','Passare'], answer:ans,
      hints:['Ska du rita en rak sträcka, en vinkel eller en båge?', 'Linjalen ritar raka sträckor. Gradskivan mäter vinklar. Passaren ritar bågar.'],
      solution:`${['En rak sträcka ritar du med linjalen.','En vinkel gör du med gradskivan.','En båge där alla punkter ligger lika långt från B ritar du med passaren.'][t]}`,
      diagnose: () => 'Inte riktigt. Tänk på vad som ska ritas: en rak sträcka, en vinkel eller en båge. Vilket verktyg gör det?' }); },
  nastaSteg(){ const c=rnd(6,9), v=rnd(6,14)*5, b=rnd(3,c-1);
    const S=['Gör en skiss och skriv ut måtten.', `Rita AB = ${c} cm med linjalen.`, `Gör vinkeln ${v}° i A med gradskivan och dra ett långt ben.`, `Ställ passaren på ${b} cm, sätt spetsen i A och rita en båge på benet. Där är C.`, 'Dra sidan BC med linjalen.'];
    const k=rnd(0,3), andra=shuffle([0,1,2,3,4].filter(i => i!==k && i!==k+1)).slice(0,2);
    return choiceQ({ instr:'Välj nästa steg.', prompt:`Du konstruerar triangeln ABC med AB = ${c} cm, vinkeln A = ${v}° och AC = ${b} cm. Du har just gjort det här: ”${S[k]}” Vad gör du sedan?`, options:[S[k+1], ...andra.map(i => S[i])], answer:S[k+1],
      hints:['Vad måste finnas på papperet innan du kan göra nästa sak?', 'Ordningen är: skiss, sidan AB, vinkeln i A, punkten C med passaren, sist sidan BC.'],
      solution:`Ordningen är: 1. skiss, 2. AB med linjalen, 3. vinkeln i A med gradskivan, 4. C med passaren, 5. BC med linjalen. Efter steg ${k+1} kommer steg ${k+2}.`,
      diagnose: () => 'Inte riktigt. Kan du göra det steget redan nu? Vad behöver finnas på papperet först?' }); },
  vilketHorn(){ const [X,Y,Z]=pick(HORN), s1=sida(X,Y), s2=sida(X,Z), x=rnd(3,9), y=rnd(3,9), v=rnd(4,16)*5;
    return choiceQ({ instr:'Välj hörnet.', prompt:`Triangeln ABC ska ha ${s1} = ${x} cm och ${s2} = ${y} cm. Vinkeln mellan de två sidorna ska vara ${v}°. I vilket hörn gör du vinkeln?`, options:['I A','I B','I C'], answer:`I ${X}`,
      hints:['Vinkeln mellan två sidor sitter i hörnet där sidorna möts. Vilken bokstav har båda sidorna?', `${s1} och ${s2}. Vilken bokstav finns i båda?`],
      solution:`Sidorna ${s1} och ${s2} möts i ${X}. Därför gör du vinkeln ${v}° i ${X}.`,
      diagnose: () => 'Inte riktigt. Vinkeln mellan sidorna sitter där de två sidorna möts. Vilken bokstav har de gemensamt?' }); },
  racker(){ const a=rnd(5,9), b=rnd(3,a-1), v=rnd(6,14)*5, w=rnd(6,14)*5, c=rnd(a-b+1, a+b-1);
    const F=[[`AB = ${a} cm och vinkeln A = ${v}°`,1],[`AB = ${a} cm och AC = ${b} cm`,1],[`vinkeln A = ${v}° och vinkeln B = ${w}°`,1],[`AB = ${a} cm`,2],
      [`AB = ${a} cm, vinkeln A = ${v}° och AC = ${b} cm`,0],[`AB = ${a} cm, vinkeln A = ${v}° och vinkeln B = ${w}°`,0],[`AB = ${a} cm, AC = ${b} cm och BC = ${c} cm`,0]];
    const [m, n]=pick(F), O=['Ja, alla får samma triangel.','Nej, det behövs ett mått till.','Nej, det behövs två mått till.'];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${pick(NAMN)} vet att ${m} i triangeln ABC. Räcker det för att alla ska rita samma triangel?`, options:O, answer:O[n],
      hints:['Hur många mått behövs för att alla ska rita samma triangel?', 'Det behövs tre mått som passar ihop: två sidor och vinkeln mellan, en sida och vinklarna i båda ändarna, eller tre sidor.'],
      solution: n===0 ? 'Ja. Med de tre måtten blir triangeln bestämd, så alla får samma triangel.' : n===1 ? `Nej. Med bara två mått kan man rita olika trianglar. Det behövs ett mått till.` : 'Nej. Med bara en sida kan man rita hur många trianglar som helst. Det behövs två mått till.',
      diagnose: () => 'Inte riktigt. Räkna måtten. Det behövs tre mått som passar ihop för att alla ska få samma triangel.' }); },

  /* Spår 2 */
  vilketSatt(){ const t=rnd(0,2), [X,Y,Z]=pick(HORN), a=rnd(4,9), b=rnd(3,8), v=rnd(6,14)*5, w=rnd(6,14)*5;
    let m;
    if (t===0) m=`${sida(X,Y)} = ${a} cm, ${sida(X,Z)} = ${b} cm och vinkeln ${X} = ${v}°`;
    else if (t===1) m=`${sida(X,Y)} = ${a} cm, vinkeln ${X} = ${v}° och vinkeln ${Y} = ${w}°`;
    else { const c=rnd(Math.abs(a-b)+1, a+b-1); m=`AB = ${a} cm, BC = ${b} cm och AC = ${c} cm`; }
    return choiceQ({ instr:'Välj sättet.', prompt:`Du ska konstruera triangeln ABC med ${m}. Vilka mått är det?`, options:TYPER, answer:TYPER[t],
      hints:['Hur många sidor och hur många vinklar är det?', t===0 ? `Två sidor och en vinkel. Sitter vinkeln där sidorna möts?` : t===1 ? 'En sida och två vinklar. Sitter vinklarna i sidans ändar?' : 'Är något av måtten en vinkel?'],
      solution: t===0 ? `Det är två sidor, ${sida(X,Y)} och ${sida(X,Z)}, och vinkeln ${X} som ligger mellan dem.` : t===1 ? `Det är sidan ${sida(X,Y)} och vinklarna i båda ändarna, ${X} och ${Y}.` : 'Alla tre måtten är sidor.',
      diagnose: () => 'Inte riktigt. Räkna sidorna och vinklarna. Var sitter vinklarna?' }); },
  saknas(){ const [X,Y,Z]=pick(HORN), a=rnd(4,9), b=rnd(3,8), v=rnd(6,14)*5, svs=Math.random()<.5, O=['Vinkeln A','Vinkeln B','Vinkeln C'];
    const m = svs ? `${sida(X,Y)} = ${a} cm och ${sida(X,Z)} = ${b} cm` : `${sida(X,Y)} = ${a} cm och vinkeln ${X} = ${v}°`;
    const satt = svs ? 'två sidor och vinkeln mellan dem' : 'en sida och vinklarna i båda ändarna', ans = svs ? X : Y;
    return choiceQ({ instr:'Välj måttet.', prompt:`Du vet att ${m} i triangeln ABC. Du vill konstruera med ${satt}. Vilket mått behöver du också?`, options:O, answer:`Vinkeln ${ans}`,
      hints: svs ? ['Var sitter vinkeln mellan två sidor?', `Sidorna ${sida(X,Y)} och ${sida(X,Z)} möts i ett hörn. Vilket?`] : ['Vilka är ändarna på sidan du vet?', `Sidan ${sida(X,Y)} har ändarna ${X} och ${Y}. Vinkeln i ${X} vet du redan.`],
      solution: svs ? `Sidorna ${sida(X,Y)} och ${sida(X,Z)} möts i ${X}. Du behöver vinkeln ${X}.` : `Sidan ${sida(X,Y)} har ändarna ${X} och ${Y}. Du vet vinkeln ${X}, så du behöver vinkeln ${Y}.`,
      diagnose: () => 'Inte riktigt. Titta på bokstäverna i sidorna du vet. Vilket hörn är det som fattas?' }); },
  tredjeVSV(){ const c=rnd(6,11), A=rnd(5,14)*5, B=rnd(5,Math.min(14, (160-A)/5))*5, C=180-A-B;
    return numQ({ instr:GRAD_INSTR, prompt:`Du konstruerar triangeln ABC med AB = ${c} cm, vinkeln A = ${A}° och vinkeln B = ${B}°. Sedan mäter du vinkel C för att kontrollera. Hur stor ska vinkel C vara?`, answer:C,
      hints:['Hur många grader blir vinklarna i en triangel tillsammans?', `Räkna 180 − ${A} − ${B}. Sidan AB behövs inte för det.`],
      solution:`180 − ${A} − ${B} = ${C}°. Mäter du ungefär ${C}° är konstruktionen bra.`,
      wrongs:[[A+B, 'Det är vinkel A och B tillsammans. Hur mycket fattas upp till 180°?'], [c, 'Det är längden på AB. Hur stor är vinkeln?']] }); },
  radie(){ let a, b, c; do { [a, b, c]=shuffle([3,4,5,6,7,8,9]).slice(0,3); } while (a+b<=c || a+c<=b || b+c<=a);
    const iA=Math.random()<.5, ans = iA ? a : b;
    return numQ({ instr:'Skriv svaret i cm, som ett tal.', prompt:`Triangeln ABC ska ha AC = ${a} cm, BC = ${b} cm och AB = ${c} cm. Du har ritat AB. Nu sätter du passarens spets i ${iA ? 'A' : 'B'}. Hur stor radie ska passaren ha?`, answer:ans,
      hints:[`Bågen ska gå genom C. Hur långt är det från ${iA ? 'A' : 'B'} till C?`, `Avståndet från ${iA ? 'A' : 'B'} till C är sidan ${iA ? 'AC' : 'BC'}.`],
      solution:`C ska ligga ${ans} cm från ${iA ? 'A' : 'B'}, eftersom ${iA ? 'AC' : 'BC'} = ${ans} cm. Radien är ${ans} cm.`,
      wrongs:[[iA ? b : a, `Det är sidan ${iA ? 'BC' : 'AC'}. Den går inte från ${iA ? 'A' : 'B'}. Vilken sida går från ${iA ? 'A' : 'B'} till C?`], [c, 'AB har du redan ritat. Vilken sida ska bågen visa?']] }); },

  /* Spår 3 */
  enEllerTva(){ const c=pick([6,8,10,12]), d=c/2, t=rnd(0,3);
    const bc = t===0 ? rnd(2, d-1) : t===1 ? d : t===2 ? rnd(d+1, c-1) : rnd(c+1, c+3);
    const O=['Ingen triangel','En triangel','Två olika trianglar'], ans=O[[0,1,2,1][t]];
    const why = [`Radien ${bc} cm är kortare än ${d} cm. Bågen når inte fram till benet.`,
      `Radien är precis ${d} cm. Bågen nuddar benet i en enda punkt. Där blir vinkeln i C rät.`,
      `Radien ${bc} cm är längre än ${d} cm men kortare än AB. Bågen skär benet på två ställen. Båda ger en triangel.`,
      `Radien ${bc} cm är längre än AB. Bågen skär benet bara en gång. Den andra skärningen hamnar på andra sidan om A, där benet inte finns.`][t];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Triangeln ABC ska ha AB = ${c} cm, vinkeln A = 30° och BC = ${bc} cm. Du ritar AB och gör vinkeln 30° i A med ett långt ben. Det kortaste avståndet från B till benet är ${d} cm. Du sätter passaren i B och ritar en båge med radien ${bc} cm. Hur många trianglar får du?`, options:O, answer:ans,
      hints:['Når bågen fram till benet? Jämför radien med det kortaste avståndet.', `Jämför ${bc} cm med ${d} cm och med AB = ${c} cm. Rita gärna en skiss.`],
      solution:why,
      diagnose: () => 'Inte riktigt. Tänk dig bågen från B. Når den benet, och i så fall hur många gånger skär den det?' }); },
  pastaende(){ const T=['Om man vet tre sidor får alla samma triangel.','Om man vet två sidor och vinkeln mellan dem får alla samma triangel.','Om man vet en sida och vinklarna i båda ändarna får alla samma triangel.'];
    const F=['Om man vet de tre vinklarna får alla samma triangel.','Om man vet två sidor och en vinkel som inte ligger mellan dem får alla alltid samma triangel.','Om man vet två mått får alla samma triangel.'];
    const ratt=pick(T), fel=shuffle(F).slice(0,2);
    return choiceQ({ instr:'Välj påståendet som stämmer.', prompt:`${pick(NAMN)} och kompisarna har skrivit påståenden om trianglar. Vilket påstående stämmer alltid?`, options:[ratt, ...fel], answer:ratt,
      hints:['Tänk på konstruktionerna. Vilka tre mått gör att det bara finns en triangel?', 'Tre vinklar ger rätt form men inte rätt storlek. Två sidor och en vinkel som inte ligger mellan dem kan ge två trianglar.'],
      solution:`${ratt} Med tre vinklar kan triangeln bli stor eller liten. Två sidor och en vinkel som inte ligger mellan dem kan ge två olika trianglar. Två mått räcker aldrig.`,
      diagnose: () => 'Inte riktigt. Kan du rita två olika trianglar med de måtten? Prova i tanken.' }); },
  storstVinkel(){ let a, b, c; do { [a, b, c]=shuffle([3,4,5,6,7,8,9]).slice(0,3); } while (a+b<=c || a+c<=b || b+c<=a);
    const s={BC:a, AC:b, AB:c}, langst=Object.keys(s).sort((p,q) => s[q]-s[p])[0], mot={BC:'A', AC:'B', AB:'C'}[langst];
    return choiceQ({ instr:'Välj vinkeln.', prompt:`Du konstruerar triangeln ABC med BC = ${a} cm, AC = ${b} cm och AB = ${c} cm. Vilken vinkel blir störst?`, options:['Vinkel A','Vinkel B','Vinkel C'], answer:`Vinkel ${mot}`,
      hints:['Vilken sida är längst? Vilket hörn ligger mitt emot den sidan?', `Den längsta sidan är ${langst}. Hörnet som inte finns i ${langst} ligger mitt emot.`],
      solution:`Den längsta sidan är ${langst} = ${s[langst]} cm. Den största vinkeln ligger mitt emot den längsta sidan, alltså vinkel ${mot}.`,
      diagnose: () => 'Inte riktigt. Den största vinkeln ligger mitt emot den längsta sidan. Vilken bokstav saknas i den längsta sidan?' }); },
  benenMots(){ const ja=Math.random()<.5, c=rnd(5,10), A=rnd(6,16)*5, B = ja ? rnd(4, Math.min(16, (170-A)/5))*5 : rnd(Math.ceil((180-A)/5), 30)*5;
    const J='Ja, benen möts och ger en triangel.', N1='Nej, benen möts aldrig.', N2='Nej, sidan AB är för kort.';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Triangeln ABC ska ha AB = ${c} cm, vinkeln A = ${A}° och vinkeln B = ${B}°. Går det att konstruera den?`, options:[J,N1,N2], answer: ja ? J : N1,
      hints:['Vad blir vinkel A och vinkel B tillsammans? Hur mycket får det högst vara?', `${A} + ${B} = ${A+B}. Det måste vara mindre än 180 för att det ska finnas plats för vinkel C.`],
      solution: ja ? `${A} + ${B} = ${A+B}, mindre än 180. Benen möts, och vinkel C blir ${180-A-B}°. Hur lång AB är spelar ingen roll för om benen möts.` : `${A} + ${B} = ${A+B}. Det är ${A+B === 180 ? 'precis 180, så benen blir parallella' : 'mer än 180, så benen går isär'} och möts aldrig. Det hjälper inte att göra AB längre.`,
      diagnose: () => 'Inte riktigt. Lägg ihop vinkel A och B. Finns det plats kvar för vinkel C?' }); }
};

/* ---------- Del 3: Parallellogrammens area (matematik-ak6-parallellogrammens-area) ---------- */
function hojdFig(bok){
  return svg(280, 150, `En parallellogram med tre sträckor märkta ${bok.sned}, ${bok.hojd} och ${bok.diag}. ${bok.sned} är den sneda sidan till vänster. ${bok.hojd} är en streckad sträcka från det övre vänstra hörnet rakt ner till basen, med en rät vinkel. ${bok.diag} är en streckad sträcka från det nedre vänstra hörnet till det övre högra hörnet.`,
    poly([[35,120],[195,120],[255,30],[95,30]]) + streck(95,30,95,120) + ratVinkel(95,120) + streck(35,120,255,30) +
    txt(56,78,bok.sned,'end') + txt(88,108,bok.hojd,'end') + txt(185,62,bok.diag,'start'));
}
const P = {
  /* Spår 1 */
  rutorArea(){ const b=rnd(3,7), h=rnd(2,4), k=rnd(1,3), ans=b*h;
    return numQ({ prompt:'Hur många rutor är parallellogrammens area? Tänk på att klippa och flytta.', answer:ans, figure:parRutor(b, h, k),
      hints:['Om du klipper av triangeln på ena sidan och flyttar den till andra sidan, vilken figur får du?', `Det blir en rektangel som är ${b} rutor lång och ${h} rutor hög. Räkna ${b} · ${h}.`],
      solution:`Klipp och flytta ger en rektangel med samma bas och höjd: ${b} · ${h} = ${ans} rutor.`,
      wrongs:[[(b+k)*h, 'Du räknade med hela bredden, även den sneda delen. Hur lång är basen?'], [b+h, 'Du lade ihop. Vilket räknesätt använder du för area?']] }); },
  klipp(){ const b=rnd(3,7), h=rnd(2,4), k=rnd(1,2), R=`${b} rutor lång och ${h} rutor hög`;
    return choiceQ({ instr:'Välj rektangeln.', prompt:'Du klipper av triangeln på vänster sida och flyttar den till höger sida. Vilken rektangel får du?', options:[R, `${b+k} rutor lång och ${h} rutor hög`, `${rutor(k)} lång och ${h} rutor hög`], answer:R, figure:parRutor(b, h, k),
      hints:['Blir rektangeln lika lång som basen eller som hela bredden?', `Triangeln fyller hålet på andra sidan. Rektangeln blir lika lång som basen, ${b} rutor, och lika hög som höjden.`],
      solution:`Rektangeln blir lika lång som basen och lika hög som parallellogrammen: ${R}. Arean är ${b} · ${h} = ${b*h} rutor.`,
      diagnose: () => 'Inte riktigt. Triangeln flyttas, den läggs inte till. Hur lång blir rektangeln då?' }); },
  vilkenHojd(){ const [x,y,z]=shuffle(['a','b','c']), bok={sned:x, hojd:y, diag:z};
    return choiceQ({ instr:'Välj sträckan.', prompt:'Vilken sträcka är parallellogrammens höjd?', options:['a','b','c'], answer:y, figure:hojdFig(bok),
      hints:['Höjden står vinkelrätt mot basen. Vilken sträcka har en rät vinkel mot basen?', 'Leta efter det lilla hörnet som visar en rät vinkel.'],
      solution:`Höjden är ${y}. Den går rakt ner från det övre hörnet och bildar en rät vinkel med basen. ${x} är den sneda sidan och ${z} är en diagonal.`,
      diagnose: () => 'Inte riktigt. Den sneda sidan och diagonalen lutar. Vilken sträcka går rakt ner, med en rät vinkel mot basen?' }); },
  areaCm(){ const b=rnd(4,12), h=rnd(2,8), s=h+rnd(1,3), ans=b*h;
    return numQ({ prompt:'Räkna ut parallellogrammens area i cm².', answer:ans, figure:parFig(b, h, s),
      hints:['Vilken formel använder du för arean av en parallellogram?', `Arean = bas · höjd = ${b} · ${h}. Den sneda sidan behövs inte.`],
      solution:`Arean = bas · höjd = ${b} · ${h} = ${ans} cm².`,
      wrongs:[[b*s, 'Du räknade med den sneda sidan. Vilken sträcka är höjden?'], [b*h/2, 'Du delade med 2, som för en triangel. Behövs det för en parallellogram?']] }); },

  /* Spår 2 */
  areaDecimal(){ const b=rnd(3,8)*2, h=rnd(3,9)+0.5, s=h+rnd(1,3), ans=avr(b*h);
    return numQ({ prompt:'Räkna ut parallellogrammens area i cm².', answer:ans, figure:parFig(b, h, s),
      hints:['Vilken sträcka är höjden, och vilken är den sneda sidan?', `Arean = bas · höjd = ${b} · ${fmt(h)}.`],
      solution:`${b} · ${fmt(h)} = ${fmt(ans)} cm².`,
      wrongs:[[avr(b*s), 'Du räknade med den sneda sidan. Vilken sträcka står vinkelrätt mot basen?']] }); },
  hittaFelet(){ const b=rnd(6,12), h=rnd(3,7), s=h+rnd(1,3), n=pick(NAMN), ans=b*h;
    return numQ({ prompt:`${n} räknar arean av en parallellogram med basen ${b} cm, den sneda sidan ${s} cm och höjden ${h} cm så här: ${b} · ${s} = ${b*s} cm². Vad är rätt area i cm²?`, answer:ans,
      hints:[`Vilken sträcka har ${n} använt? Är det höjden?`, `Höjden är ${h} cm, inte den sneda sidan. Räkna ${b} · ${h}.`],
      solution:`${n} använde den sneda sidan. Höjden står vinkelrätt mot basen och är ${h} cm. ${b} · ${h} = ${ans} cm².`,
      wrongs:[[b*s, `Det är ${n}s svar. Vilken sträcka ska du använda i stället för den sneda sidan?`]] }); },
  baklanges(){ const b=rnd(4,12), h=rnd(3,9), A=b*h;
    return numQ({ instr:'Skriv svaret i meter, som ett tal.', prompt:`Ett trädgårdsland har formen av en parallellogram. Arean är ${A} m² och basen är ${b} m. Hur stor är höjden?`, answer:h,
      hints:['Arean är bas · höjd. Vilket tal gånger basen blir arean?', `${b} · ? = ${A}. Räkna ${A} / ${b}.`],
      solution:`Bas · höjd = arean, alltså ${b} · höjden = ${A}. Höjden = ${A} / ${b} = ${h} m.`,
      wrongs:[[A-b, 'Du drog bort basen. Arean är bas gånger höjd. Vilket räknesätt går baklänges från gånger?'], [A*b, 'Du räknade gånger. Vilket räknesätt går baklänges från gånger?']] }); },
  jamfor(){ const t=rnd(0,2); let b1, h1, b2, h2;
    do { b1=rnd(4,10); h1=rnd(3,8); b2=rnd(4,10); h2=rnd(3,8); if (t===2) { const f=pick([[6,4,8,3],[6,6,9,4],[8,3,4,6],[10,3,6,5],[12,2,8,3],[9,4,6,6]]); [b1,h1,b2,h2]=f; } }
    while (t!==2 && (b1*h1 === b2*h2 || (t===0) !== (b1*h1 > b2*h2)));
    const big=b1*h1 >= b2*h2, s1 = h1 + (big ? 1 : rnd(4,6)), s2 = h2 + (big ? rnd(4,6) : 1);
    const O=['A har större area.','B har större area.','De har lika stor area.'], ans = b1*h1 === b2*h2 ? O[2] : b1*h1 > b2*h2 ? O[0] : O[1];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Parallellogram A har basen ${b1} cm, höjden ${h1} cm och den sneda sidan ${s1} cm. Parallellogram B har basen ${b2} cm, höjden ${h2} cm och den sneda sidan ${s2} cm. Vilken har störst area?`, options:O, answer:ans,
      hints:['Vilka två mått behövs för arean? Behövs den sneda sidan?', `A: ${b1} · ${h1}. B: ${b2} · ${h2}. Jämför.`],
      solution:`A: ${b1} · ${h1} = ${b1*h1} cm². B: ${b2} · ${h2} = ${b2*h2} cm². ${ans} Den sneda sidan påverkar inte arean.`,
      diagnose: () => 'Inte riktigt. Räkna bas · höjd för båda. Den sneda sidan behövs inte.' }); },

  /* Spår 3 */
  utanfor(){ const b=rnd(3,8), h=rnd(4,9), ans=b*h;
    return numQ({ prompt:'Parallellogrammen lutar så mycket att höjden hamnar utanför. Basen är förlängd med en streckad linje. Räkna ut arean i cm².', answer:ans, figure:parUtanfor(b, h),
      hints:['Gäller formeln bas · höjd fast höjden hamnar utanför figuren?', `Ja, höjden är fortfarande avståndet mellan de två långa sidorna. Räkna ${b} · ${h}.`],
      solution:`Höjden är avståndet rakt mellan basen och den övre sidan, även när den hamnar utanför. ${b} · ${h} = ${ans} cm².`,
      wrongs:[[b*h/2, 'Du delade med 2. Är figuren en triangel eller en parallellogram?']] }); },
  tryckSnett(){ const l=rnd(5,10), h=rnd(4,8), h2=rnd(2,h-1), n=pick(NAMN), ans=l*(h-h2);
    return numQ({ prompt:`${n} har en ram som är en rektangel, ${l} cm lång och ${h} cm hög. ${n} trycker ramen snett så att höjden blir ${h2} cm. Sidorna är lika långa som förut. Hur många cm² mindre blir arean?`, answer:ans,
      hints:['Vad är arean före, och vad är den efter? Vilket mått ändras?', `Före: ${l} · ${h}. Efter: ${l} · ${h2}. Basen är densamma, men höjden har ändrats.`],
      solution:`Före: ${l} · ${h} = ${l*h} cm². Efter: ${l} · ${h2} = ${l*h2} cm². Skillnaden är ${l*h} − ${l*h2} = ${ans} cm². Sidorna är lika långa, men höjden blir lägre.`,
      wrongs:[[0, 'Sidorna är lika långa, men vad händer med höjden när ramen trycks snett?'], [l*h2, 'Det är den nya arean. Hur mycket mindre är den än förut?']] }); },
  tvaTrianglar(){ let b, h; do { b=rnd(4,12); h=rnd(3,9); } while ((b*h) % 2); const ans=b*h/2;
    return numQ({ prompt:`En parallellogram har basen ${b} cm och höjden ${h} cm. En diagonal delar den i två lika stora trianglar. Hur stor är arean av en av trianglarna, i cm²?`, answer:ans,
      hints:['Hur stor är hela parallellogrammen? Hur stor del är en triangel?', `Hela: ${b} · ${h} = ${b*h} cm². En triangel är hälften.`],
      solution:`Hela parallellogrammen: ${b} · ${h} = ${b*h} cm². En triangel: ${b*h} / 2 = ${ans} cm². Det stämmer med triangelns formel bas · höjd / 2. Två sådana trianglar blir bas · höjd.`,
      wrongs:[[b*h, 'Det är hela parallellogrammen. Hur stor del av den är en triangel?']] }); },
  tvaHojder(){ let b1, b2, h1, h2; do { b1=rnd(6,12); b2=rnd(4,b1-1); h2=rnd(2,b1-1); h1=b2*h2/b1; } while (!Number.isInteger(h1) || h1 < 2);
    return numQ({ instr:'Skriv svaret i cm, som ett tal.', prompt:`En parallellogram har sidorna ${b1} cm och ${b2} cm. Höjden mot sidan ${b1} cm är ${h1} cm. Hur stor är höjden mot sidan ${b2} cm?`, answer:h2,
      hints:['Arean är densamma, vilken sida du än väljer som bas. Hur stor är arean?', `Arean är ${b1} · ${h1} = ${b1*h1} cm². Vilket tal gånger ${b2} blir ${b1*h1}?`],
      solution:`Arean = ${b1} · ${h1} = ${b1*h1} cm². Med ${b2} cm som bas: ${b2} · höjden = ${b1*h1}. Höjden = ${b1*h1} / ${b2} = ${h2} cm.`,
      wrongs:[[h1, 'Det är höjden mot den andra sidan. Blir höjden lika stor när basen är kortare?'], [b1*h1, 'Det är arean. Hur hög blir parallellogrammen med den andra sidan som bas?']] }); }
};

/* ---------- Del 4: Spegla, vrida och flytta (matematik-ak6-spegla-vrida-flytta) ---------- */
const VRIDNING = q => ['ett helt varv','ett kvarts varv medurs','ett halvt varv','ett kvarts varv moturs'][((q%4)+4)%4];
/* Fyra rutor: Före, A, B och C. Vridpunkten P står i mitten av varje ruta. */
function vridPaneler(form, kandidater){
  const S=16, rut=(ox, oy, celler, titel, fyll) => {
    const Pp=(x,y) => [ox+x*S, oy+y*S];
    let g='';
    for (let i=0; i<=6; i++) g += `<line x1="${ox+i*S}" y1="${oy}" x2="${ox+i*S}" y2="${oy+6*S}" stroke="currentColor" stroke-opacity=".9" stroke-width="1"/><line x1="${ox}" y1="${oy+i*S}" x2="${ox+6*S}" y2="${oy+i*S}" stroke="currentColor" stroke-opacity=".9" stroke-width="1"/>`;
    return g + rita(celler, Pp, S, fyll) + prick(ox+3*S, oy+3*S, 3.5) + txt(ox+3*S-7, oy+3*S-5, 'P', 'end', 11) + txt(ox+3*S, oy-6, titel, 'middle', 13);
  };
  return svg(242, 262, `Fyra rutnät. I rutnätet Före finns ${FORMBESK} med ett hörn i punkten P. I rutnäten A, B och C visas tre olika lägen för figuren runt P.`,
    rut(15, 22, form, 'Före', true) + rut(135, 22, kandidater[0], 'A', false) + rut(15, 152, kandidater[1], 'B', false) + rut(135, 152, kandidater[2], 'C', false));
}
const S = {
  /* Spår 1 */
  vadHarHant(){ const f=norm0(pick(FORMER)), t=rnd(0,2), w=bredd(f);
    let b;
    if (t===0) b=flytta(f, w+rnd(1,3), rnd(-1,1));
    else if (t===1) b=spegla(f, w+rnd(0,1));
    else { const r=norm0(vrid(f, rnd(1,3), 0, 0)); b=flytta(r, w+rnd(1,2), rnd(0,1)); }
    const O=['Den är flyttad.','Den är speglad.','Den är vriden.'];
    return choiceQ({ instr:'Välj det som har hänt.', prompt:'Figur A har blivit figur B. Vad har hänt med figuren?', options:O, answer:O[t],
      figure:foreEfter(f, b, `Ett rutnät med två figurer, A och B. Båda är ${FORMBESK}.`),
      hints:['Är B likadan som A och vänd åt samma håll, eller är den omvänd eller snurrad?', 'Flyttad: samma håll. Speglad: omvänd, som i en spegel. Vriden: snurrad runt en punkt.'],
      solution: ['B är vänd åt samma håll som A, bara på ett annat ställe. Figuren är flyttad.','B är omvänd, som en spegelbild av A. Figuren är speglad.','B är snurrad, men inte omvänd. Figuren är vriden.'][t],
      diagnose: () => 'Inte riktigt. Tänk dig att du ritar A på ett tunt papper. Måste du flytta, vända eller snurra papperet för att det ska täcka B?' }); },
  hurLangt(){ const f=norm0(pick(FORMER)), hor=Math.random()<.5, d = bredd(f)+rnd(1,4);
    const b = flytta(f, hor ? d : -d, 0), gap = d-bredd(f), rikt = hor ? 'åt höger' : 'åt vänster';
    return numQ({ prompt:`Figur A har flyttats till figur B. Hur många rutor ${rikt} har den flyttats?`, answer:d,
      figure:foreEfter(f, b, `Ett rutnät med två likadana figurer, A och B. B ligger ${hor ? 'till höger' : 'till vänster'} om A.`),
      hints:['Välj ett hörn på A. Var finns samma hörn på B?', `Räkna rutorna ${rikt} från ett hörn på A till samma hörn på B.`],
      solution:`Varje punkt flyttas lika långt. Från ett hörn på A till samma hörn på B är det ${rutor(d)} ${rikt}.`,
      wrongs: gap > 0 && gap !== d ? [[gap, 'Du räknade bara rutorna mellan figurerna. Räkna från ett hörn på A till samma hörn på B.']] : [] }); },
  speglaPunkt(){ const k=rnd(1,4), m=5, R=`${rutor(k)} till höger om linjen`;
    return choiceQ({ instr:'Välj var spegelbilden hamnar.', prompt:`Punkten A ligger ${rutor(k)} till vänster om spegellinjen. Var hamnar A när du speglar den i linjen?`, options:[R, `${rutor(k)} till vänster om linjen`, `${rutor(2*k)} till höger om linjen`], answer:R,
      figure:rutnat(10, 4, `Ett rutnät med en lodrät streckad spegellinje i mitten. Punkten A ligger ${rutor(k)} till vänster om linjen.`, P => { const [lx]=P(m,0), [ax, ay]=P(m-k, 2); return streck(lx, 6, lx, 94, 2.5) + prick(ax, ay, 5) + txt(ax, ay-9, 'A', 'middle', 13); }),
      hints:['Spegelbilden ligger lika långt från linjen som punkten, men på andra sidan. Hur långt är det?', `A ligger ${rutor(k)} från linjen. Räkna lika många rutor på andra sidan.`],
      solution:`Spegelbilden hamnar lika långt från spegellinjen, på andra sidan: ${R}.`,
      diagnose: () => 'Inte riktigt. Avståndet till linjen ska vara lika stort på båda sidorna. Är det det?' }); },
  klocka(){ const lagen=[12,3,6,9], s=pick(lagen), q=Math.random()<.7 ? 1 : 2, ans=lagen[(lagen.indexOf(s)+q)%4];
    const andra=shuffle(lagen.filter(x => x!==ans && x!==s)).slice(0,2), varv = q===1 ? 'ett kvarts varv' : 'ett halvt varv';
    return choiceQ({ instr:'Välj siffran.', prompt:`Visaren pekar på ${s}. Den vrids ${varv} medurs runt mitten. På vilken siffra pekar den då?`, options:[String(ans), ...andra.map(String)], answer:String(ans), figure:klockaFig(s),
      hints:['Medurs är samma håll som klockans visare går. Hur stort är ett kvarts varv på klockan?', `Ett kvarts varv är från 12 till 3. ${q===2 ? 'Ett halvt varv är två kvarts varv.' : 'Gå ett steg medurs.'}`],
      solution:`Medurs går visaren 12, 3, 6, 9. ${cap(varv)} från ${s} är ${ans}.`,
      diagnose: () => 'Inte riktigt. Medurs är som klockans visare: från 12 till 3. Åt vilket håll har du vridit?' }); },

  /* Spår 2 */
  beskriv(){ const f=norm0(pick(FORMER)); let dx, dy;
    do { dx=(bredd(f)+rnd(1,3))*pick([1,-1]); dy=rnd(1,3)*pick([1,-1]); } while (Math.abs(dx)===Math.abs(dy));
    const be=(x, y) => `${rutor(Math.abs(x))} åt ${x>0 ? 'höger' : 'vänster'} och ${rutor(Math.abs(y))} ${y<0 ? 'uppåt' : 'nedåt'}`;
    const R=`Flyttad ${be(dx, dy)}`;
    const O=[R, `Flyttad ${be(Math.abs(dy)*Math.sign(dx), Math.abs(dx)*Math.sign(dy))}`, `Flyttad ${be(-dx, dy)}`];
    return choiceQ({ instr:'Välj beskrivningen.', prompt:'Figur A har flyttats till figur B. Vilken beskrivning är exakt rätt?', options:O, answer:R,
      figure:foreEfter(f, flytta(f, dx, dy), 'Ett rutnät med två likadana figurer, A och B, som är vända åt samma håll.'),
      hints:['Välj ett hörn på A och samma hörn på B. Åt vilka håll har det flyttats?', 'Räkna först rutorna åt sidan, sedan rutorna uppåt eller nedåt.'],
      solution:`Från ett hörn på A till samma hörn på B: ${be(dx, dy)}.`,
      diagnose: () => 'Inte riktigt. Följ ett hörn från A till B. Räkna rutorna åt sidan och sedan uppåt eller nedåt. Åt vilket håll gick det?' }); },
  vridVilken(){ const f=flytta(norm0(pick(FORMER)), 3, 3), q=pick([1,2,3]), annan=pick([1,2,3].filter(x => x!==q));
    const lagen=shuffle([['r', vrid(f, q, 3, 3)], ['s', spegla(f, 3)], ['a', vrid(f, annan, 3, 3)]]), ratt='ABC'[lagen.findIndex(x => x[0]==='r')];
    return choiceQ({ instr:'Välj rutnätet.', prompt:`Figuren vrids ${VRIDNING(q)} runt punkten P. I vilket rutnät visas resultatet?`, options:['A','B','C'], answer:ratt,
      figure:vridPaneler(f, lagen.map(x => x[1])),
      hints:[q===2 ? 'Ett halvt varv är två kvarts varv. Var hamnar en ruta som låg till höger om P?' : `Medurs är som klockans visare. Var hamnar en ruta som låg till höger om P efter ett kvarts varv ${q===1 ? 'medurs' : 'moturs'}?`, 'Tänk dig att du ritar figuren på ett tunt papper, håller pennan på P och vrider papperet.'],
      solution:`Rätt är ${ratt}. Där har figuren snurrat ${VRIDNING(q)} runt P. Ett av de andra är en spegling, och ett är en vridning åt fel håll eller för långt.`,
      diagnose: () => 'Inte riktigt. Är figuren i det rutnätet omvänd? Då är den speglad, inte vriden. Kontrollera också åt vilket håll den har snurrat.' }); },
  moa(){ const f=norm0(pick(FORMER)), w=bredd(f), sp=Math.random()<.5, n=pick(NAMN);
    const b = sp ? spegla(f, w+1) : flytta(norm0(vrid(f, 2, 0, 0)), w+2, 0);
    const J='Ja, B är speglad.', N1='Nej, B är vriden ett halvt varv.', N2='Nej, B är flyttad.';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${n} säger: ”B är speglad, för den är omvänd.” Har ${n} rätt?`, options:[J,N1,N2], answer: sp ? J : N1,
      figure:foreEfter(f, b, `Ett rutnät med två figurer, A och B. Båda är ${FORMBESK}.`),
      hints:['Om du vrider A ett halvt varv, ser den då ut som B? Eller måste du vända den som i en spegel?', 'Tänk dig A på ett tunt papper. Vrid papperet utan att vända på det. Kan det täcka B?'],
      solution: sp ? `${n} har rätt. A går inte att vrida så att den täcker B. Man måste vända den som i en spegel.` : `${n} har inte rätt. Om du vrider A ett halvt varv täcker den B. Figuren ser upp och ner ut, men den är vriden, inte speglad.`,
      diagnose: () => 'Inte riktigt. Både spegling och vridning kan se omvänd ut. Testa: går det att vrida A så att den täcker B?' }); },
  speglaTal(){ const m=rnd(4,8), a=pick([...Array(13).keys()].filter(x => x!==m && 2*m-x >= 0 && 2*m-x <= 12 && Math.abs(x-m) >= 1)), ans=2*m-a;
    const w=[[m+a, 'Du räknade från 0 i stället för från spegellinjen. Hur långt från linjen ligger A?'], [a, 'Det är där A ligger nu. Spegelbilden hamnar på andra sidan linjen.']].filter(x => x[0]!==ans && x[0] <= 20);
    return numQ({ prompt:`Spegellinjen står vid ${m}. Punkten A står vid ${a}. Vid vilket tal hamnar A när du speglar den i linjen?`, answer:ans,
      figure:rutnat(12, 2, `Ett rutnät med talen 0 till 12 längs den nedre kanten. En streckad spegellinje står vid ${m}. Punkten A står vid ${a}.`, (Pp) => { const [lx]=Pp(m,0), [ax, ay]=Pp(a,1); let t=streck(lx, 4, lx, 56, 2.5) + prick(ax, ay, 5) + txt(ax+7, ay-7, 'A', 'start', 13); for (let i=0; i<=12; i+=2) t += txt(Pp(i,0)[0], 66, i, 'middle', 11); return t; }).replace(/viewBox="0 0 260 60"/, 'viewBox="0 0 268 72"'),
      hints:['Hur många steg är det från A till spegellinjen?', `Från ${a} till ${m} är det ${Math.abs(m-a)} steg. Gå lika många steg till på andra sidan.`],
      solution:`A ligger ${Math.abs(m-a)} steg ${a < m ? 'till vänster' : 'till höger'} om linjen. Spegelbilden hamnar ${Math.abs(m-a)} steg ${a < m ? 'till höger' : 'till vänster'} om linjen, vid ${ans}.`,
      wrongs:w }); },

  /* Spår 3 */
  tvaSpeglingar(){ const f=norm0(pick(FORMER)), d=rnd(2,4), M=bredd(f)+1;
    return numQ({ prompt:`Figuren speglas först i linjen m. Sedan speglas spegelbilden i linjen n. Linjerna står ${d} rutor från varandra. Det blir samma som att flytta figuren åt höger. Hur många rutor?`, answer:2*d,
      figure:rutnat(M+2*d+bredd(f)+2, hojd(f)+2, `Ett rutnät med ${FORMBESK} till vänster. Till höger om figuren står två lodräta streckade linjer, m och sedan n, ${d} rutor från varandra.`, (Pp, Sz) => { const [mx]=Pp(M,0), [nx]=Pp(M+d,0), H=(hojd(f)+2)*Sz+10; return rita(flytta(f,0,1), Pp, Sz, true) + streck(mx, 6, mx, H, 2.5) + streck(nx, 6, nx, H, 2.5) + txt(mx+4, 20, 'm', 'start', 13) + txt(nx+4, 20, 'n', 'start', 13); }),
      hints:['Testa med ett hörn. Var hamnar det efter den första speglingen, och var efter den andra?', `Ett hörn ${rutor(1)} till vänster om m hamnar 1 ruta till höger om m. Det är ${d-1 === 1 ? '1 ruta' : `${d-1} rutor`} till vänster om n. Var hamnar det efter nästa spegling?`],
      solution:`Två speglingar i parallella linjer blir en flyttning. Figuren flyttas dubbelt så långt som avståndet mellan linjerna: 2 · ${d} = ${2*d} rutor åt höger.`,
      wrongs:[[d, 'Det är avståndet mellan linjerna. Testa med ett hörn: hur långt flyttas det totalt?']] }); },
  motursMedurs(){ if (Math.random()<.5) { const k=pick([1,3]), ans=4-k;
      return numQ({ prompt:`En figur vrids ${k===1 ? 'ett kvarts varv' : 'tre kvarts varv'} moturs. Hur många kvarts varv medurs ger samma resultat?`, answer:ans,
        hints:['Hur många kvarts varv är ett helt varv?', `Ett helt varv är 4 kvarts varv. ${k} moturs och ${ans} medurs blir tillsammans ett helt varv.`],
        solution:`Ett helt varv är 4 kvarts varv. 4 − ${k} = ${ans}. ${k===1 ? 'Ett kvarts varv' : 'Tre kvarts varv'} moturs ger samma som ${ans} kvarts varv medurs.`,
        wrongs:[[k, 'Moturs och medurs är olika håll. Hur många kvarts varv fattas till ett helt varv?']] }); }
    const g=pick([90,180,270]), ans=360-g;
    return numQ({ instr:GRAD_INSTR, prompt:`En figur vrids ${g}° medurs. Hur många grader moturs ger samma resultat?`, answer:ans,
      hints:['Hur många grader är ett helt varv?', `Ett helt varv är 360°. Räkna 360 − ${g}.`],
      solution:`360 − ${g} = ${ans}. ${g}° medurs ger samma som ${ans}° moturs.${g===180 ? ' Ett halvt varv blir likadant åt båda hållen.' : ''}`,
      wrongs: g===180 ? [] : [[g, 'Moturs och medurs är olika håll. Hur mycket fattas till ett helt varv?']] }); },
  vridpunkt(){ const f=norm0(pick(FORMER)), cols=11, rows=9; let a, X, Y, Z, b, q, ok;
    do {
      a=flytta(f, rnd(1,3), rnd(1,4)); q=pick([1,3]);
      X=[rnd(1,cols-1), rnd(1,rows-1)]; b=vrid(a, q, X[0], X[1]);
      Y=[rnd(1,cols-1), rnd(1,rows-1)]; Z=[rnd(1,cols-1), rnd(1,rows-1)];
      const inne = c => c.every(([x,y]) => x>=0 && y>=0 && x<cols && y<rows), krock = a.some(([x,y]) => b.some(([u,v]) => u===x && v===y));
      const dist = (p, r) => Math.abs(p[0]-r[0]) + Math.abs(p[1]-r[1]);
      const ror = p => a.concat(b).some(([x,y]) => (p[0]===x || p[0]===x+1) && (p[1]===y || p[1]===y+1));
      ok = inne(b) && !krock && !ror(Y) && !ror(Z) && dist(X,Y) >= 3 && dist(X,Z) >= 3 && dist(Y,Z) >= 3;
    } while (!ok);
    const namn=shuffle(['X','Y','Z']), pts=[[X, namn[0]], [Y, namn[1]], [Z, namn[2]]];
    return choiceQ({ instr:'Välj punkten.', prompt:'B är A vriden ett kvarts varv. Vilken av punkterna är vridpunkten?', options:['X','Y','Z'], answer:namn[0],
      figure:rutnat(cols, rows, `Ett rutnät med två likadana figurer, A och B, och tre punkter märkta X, Y och Z. B är A vriden ett kvarts varv runt en av punkterna.`, (Pp, Sz) => rita(a, Pp, Sz, true, 'A') + rita(b, Pp, Sz, false, 'B') + pts.map(([p, nm]) => { const [x,y]=Pp(p[0],p[1]); return prick(x, y, 4) + txt(x+5, y-5, nm, 'start', 13); }).join('')),
      hints:['Vridpunkten står still när figuren vrids. Varje hörn ligger lika långt från den före och efter. Vilken punkt passar?', 'Testa en punkt i taget. Tänk dig A på ett tunt papper, sätt pennan på punkten och vrid papperet ett kvarts varv.'],
      solution:`Vridpunkten är ${namn[0]}. A har vridits ett kvarts varv ${q===1 ? 'medurs' : 'moturs'} runt ${namn[0]}. Varje hörn i A ligger lika långt från ${namn[0]} som samma hörn i B.`,
      diagnose: () => 'Inte riktigt. Vrid A ett kvarts varv runt den punkten i tanken. Hamnar figuren där B är?' }); },
  tvaVridningar(){ const V=[[1,'ett kvarts varv medurs'],[2,'ett halvt varv'],[3,'ett kvarts varv moturs']], [q1, t1]=pick(V), [q2, t2]=pick(V), tot=(q1+q2)%4;
    const O=['Ett kvarts varv medurs','Ett halvt varv','Ett kvarts varv moturs','Figuren hamnar där den började'], ans=[O[3], O[0], O[1], O[2]][tot];
    return choiceQ({ instr:'Välj den enda vridningen.', prompt:`En figur vrids först ${t1} runt en punkt. Sedan vrids den ${t2} runt samma punkt. Vilken enda vridning ger samma resultat?`, options:O, answer:ans,
      hints:['Räkna allt i kvarts varv medurs. Hur många kvarts varv medurs är ett kvarts varv moturs?', `Ett halvt varv är 2 kvarts varv. Ett kvarts varv moturs är som 3 kvarts varv medurs. Lägg ihop: ${q1} + ${q2}.`],
      solution:`Räknat i kvarts varv medurs: ${q1} + ${q2} = ${q1+q2}. ${q1+q2 >= 4 ? `4 kvarts varv är ett helt varv, så det blir ${tot} kvar. ` : ''}${tot===0 ? 'Figuren hamnar där den började.' : tot===3 ? '3 kvarts varv medurs är samma som ett kvarts varv moturs.' : `Det blir ${O[tot-1].toLowerCase()}.`}`,
      diagnose: () => 'Inte riktigt. Räkna om allt till kvarts varv medurs och lägg ihop. Ett helt varv är 4 kvarts varv.' }); }
};

/* ---------- Del 5: Hur mycket ryms? (matematik-ak6-volym) ---------- */
const V = {
  /* Spår 1 */
  kuber(){ const l=rnd(2,5), b=rnd(2,3), h=rnd(2,3), ans=l*b*h, syns=l*h+l*b+b*h;
    return numQ({ prompt:'Rätblocket är byggt av lika stora kuber. Det finns inga hål inuti. Hur många kuber är det?', answer:ans, figure:kubFig(l, b, h),
      hints:['Hur många kuber finns i ett lager? Hur många lager finns det?', `Ett lager är ${l} · ${b} = ${l*b} kuber. Det finns ${h} lager.`],
      solution:`Ett lager: ${l} · ${b} = ${l*b} kuber. ${h} lager: ${l*b} · ${h} = ${ans} kuber. Det är samma som längd · bredd · höjd.`,
      wrongs:[[l*b, 'Det är ett lager. Hur många lager finns det?'], [syns, 'Du räknade bara de rutor som syns utanpå. Hur många kuber finns i varje lager?']].filter(x => x[0] !== ans) }); },
  formel(){ const l=rnd(3,9), b=rnd(2,6), h=rnd(2,6), ans=l*b*h;
    return numQ({ prompt:'Räkna ut rätblockets volym i cm³. Formeln är volym = längd · bredd · höjd.', answer:ans, figure:blockFig(l, b, h, 'cm'),
      hints:['Vilka tre mått ska multipliceras?', `${l} · ${b} = ${l*b}. Multiplicera sedan med ${h}.`],
      solution:`${l} · ${b} · ${h} = ${l*b} · ${h} = ${ans} cm³.`,
      wrongs:[[l+b+h, 'Du lade ihop måtten. Vilket räknesätt finns i formeln?'], [l*b, 'Det är bottenytan. Hur många lager blir det?']] }); },
  lager(){ const l=rnd(3,6), b=rnd(2,5), h=rnd(2,6), botten=l*b, ans=botten*h;
    return numQ({ prompt:`En låda fylls med kuber. Det får plats ${botten} kuber i botten. Det får plats ${h} lager. Hur många kuber får plats i lådan?`, answer:ans,
      hints:['Varje lager har lika många kuber som botten. Hur många lager är det?', `${botten} kuber i varje lager, ${h} lager. Räkna ${botten} · ${h}.`],
      solution:`${botten} · ${h} = ${ans} kuber.`,
      wrongs:[[botten+h, 'Du lade ihop. Varje lager har lika många kuber. Vilket räknesätt passar?']] }); },
  enhet(){ const t=rnd(0,2), l=rnd(3,9), b=rnd(2,6), h=rnd(2,6);
    const R=[`${l} · ${b} · ${h}`, `${l} · ${b}`, `${l} + ${b} + ${l} + ${b}`][t], ans=['cm³','cm²','cm'][t], vad=['volymen','arean av botten','omkretsen runt botten'][t];
    return choiceQ({ instr:'Välj enheten.', prompt:`En låda är ${l} cm lång, ${b} cm bred och ${h} cm hög. Du räknar ${R}. Vilken enhet får svaret?`, options:['cm','cm²','cm³'], answer:ans,
      hints:['Hur många mått multiplicerar du med varandra?', 'Inget gånger: cm. Två mått gånger: cm². Tre mått gånger: cm³.'],
      solution:`${R} ger ${vad}. ${['Tre mått multipliceras, så det blir cm³.','Två mått multipliceras, så det blir cm².','Måtten läggs ihop, så det blir cm.'][t]}`,
      diagnose: () => 'Inte riktigt. Räkna hur många mått som multipliceras: inga, två eller tre?' }); },

  /* Spår 2 */
  akvarium(){ const l=rnd(3,8), b=rnd(2,5), h=rnd(2,5), ans=l*b*h;
    return numQ({ instr:LITER_INSTR, prompt:`Ett akvarium är ${l} dm långt, ${b} dm brett och ${h} dm högt. Hur många liter rymmer det?`, answer:ans, figure:blockFig(l, b, h, 'dm'),
      hints:['Räkna volymen i dm³ först. Hur många liter är 1 dm³?', `${l} · ${b} · ${h} dm³. 1 dm³ = 1 liter.`],
      solution:`${l} · ${b} · ${h} = ${ans} dm³. 1 dm³ = 1 liter, så akvariet rymmer ${ans} liter.`,
      wrongs:[[l+b+h, 'Du lade ihop måtten. Hur räknar du volymen?'], [ans*1000, 'Det är kubikcentimeter. Hur många liter är 1 dm³?']] }); },
  rymsLiter(){ const L=[[10,10,10],[20,10,5],[25,8,5],[20,5,10],[12,10,8],[15,10,6],[9,10,10],[15,10,8],[20,10,6],[12,12,8],[25,10,5],[30,5,6],[20,8,5],[15,15,5]], [l,b,h]=pick(L), v=l*b*h;
    const O=['Ja, den rymmer mer än 1 liter.','Ja, den rymmer precis 1 liter.','Nej, den rymmer mindre än 1 liter.'], ans = v > 1000 ? O[0] : v === 1000 ? O[1] : O[2];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`En låda är ${l} cm lång, ${b} cm bred och ${h} cm hög. Ryms 1 liter vatten i lådan?`, options:O, answer:ans,
      hints:['Hur många cm³ är 1 liter?', `1 liter = 1 000 cm³. Räkna ${l} · ${b} · ${h} och jämför.`],
      solution:`${l} · ${b} · ${h} = ${numSp(v)} cm³. 1 liter = 1 000 cm³. ${ans}`,
      diagnose: () => 'Inte riktigt. Räkna lådans volym i cm³ och jämför med 1 000 cm³.' }); },
  hojdSaknas(){ const l=rnd(4,10), b=rnd(2,6), h=rnd(2,9), Vv=l*b*h;
    return numQ({ instr:'Skriv svaret i cm, som ett tal.', prompt:`Ett rätblock har volymen ${Vv} cm³. Det är ${l} cm långt och ${b} cm brett. Hur högt är det?`, answer:h,
      hints:['Hur stor är bottenytan, längd · bredd?', `Bottenytan är ${l} · ${b} = ${l*b}. Vilket tal gånger ${l*b} blir ${Vv}?`],
      solution:`${l} · ${b} = ${l*b}. ${Vv} / ${l*b} = ${h} cm.`,
      wrongs:[[Vv/l, `Du delade bara med längden. Hur stor är bottenytan?`], [Vv-l*b, 'Du drog bort bottenytan. Vilket räknesätt går baklänges från gånger?']].filter(x => Number.isInteger(x[0]) && x[0] !== h) }); },
  kubLiter(){ const s=rnd(2,5), ans=s*s*s;
    return numQ({ instr:LITER_INSTR, prompt:`En kubformad låda är ${s} dm lång, ${s} dm bred och ${s} dm hög. Hur många liter rymmer den?`, answer:ans,
      hints:['Räkna volymen i dm³. Hur många liter är 1 dm³?', `${s} · ${s} · ${s} dm³. 1 dm³ = 1 liter.`],
      solution:`${s} · ${s} · ${s} = ${s*s} · ${s} = ${ans} dm³ = ${ans} liter.`,
      wrongs:[[3*s, 'Du lade ihop sidorna. Vilket räknesätt använder du för volym?'], [s*s, 'Det är ett lager. Hur många lager blir det?']] }); },

  /* Spår 3 */
  fordubbla(){ const k=rnd(1,3), l=rnd(2,6), b=rnd(2,5), h=rnd(2,5), ans=2**k;
    const vad=['lådan dubbelt så hög','lådan dubbelt så lång och dubbelt så bred','lådan dubbelt så lång, dubbelt så bred och dubbelt så hög'][k-1];
    const w = k===1 ? [] : k===2 ? [[2, 'Både längden och bredden fördubblas. Vad händer med bottenytan?']] : [[2, 'Alla tre måtten fördubblas. Räkna 2 · 2 · 2.'], [6, 'Du lade ihop 2 + 2 + 2. Måtten multipliceras i formeln. Vad blir 2 · 2 · 2?']];
    return numQ({ prompt:`En låda är ${l} cm lång, ${b} cm bred och ${h} cm hög. Du gör ${vad}. Hur många gånger större blir volymen?`, answer:ans,
      hints:['Räkna volymen före och efter. Hur många gånger större blev den?', `Före: ${l} · ${b} · ${h} = ${l*b*h} cm³. Räkna volymen med de nya måtten.`],
      solution:`Före: ${l*b*h} cm³. Efter: ${k>=2 ? 2*l : l} · ${k>=2 ? 2*b : b} · ${k===2 ? h : 2*h} = ${l*b*h*ans} cm³. Det är ${ans} gånger större.${k===3 ? ' Varje mått ger en faktor 2: 2 · 2 · 2 = 8.' : ''}`,
      wrongs:w }); },
  vilkenLada(){ const Vv=pick([24,36,48,60,72]); let t; do { t=[rnd(2,6), rnd(2,6), rnd(2,6)]; } while (t[0]*t[1]*t[2] !== Vv);
    const str=x => `${x[0]} cm · ${x[1]} cm · ${x[2]} cm`, fel=[];
    while (fel.length < 2) { const x=t.slice(), i=rnd(0,2); x[i]+=pick([1,-1,2]); const p=x[0]*x[1]*x[2]; if (x[i] >= 1 && p !== Vv && !fel.some(y => str(y)===str(x))) fel.push(x); }
    return choiceQ({ instr:'Välj lådan.', prompt:`Vilken låda har volymen ${Vv} cm³?`, options:[str(t), ...fel.map(str)], answer:str(t),
      hints:['Räkna längd · bredd · höjd för varje låda.', 'Multiplicera två mått först och sedan med det tredje.'],
      solution:`${t[0]} · ${t[1]} · ${t[2]} = ${Vv} cm³. ${fel.map(x => `${x[0]} · ${x[1]} · ${x[2]} = ${x[0]*x[1]*x[2]}`).join('. ')}.`,
      diagnose: () => 'Inte riktigt. Multiplicera de tre måtten för lådan du valde. Blev det rätt volym?' }); },
  jamforLiter(){ let a, b; do { a=[rnd(2,5), rnd(2,4), rnd(2,4)]; b=[rnd(2,6), rnd(2,4), rnd(2,5)]; } while (b[0]*b[1]*b[2] <= a[0]*a[1]*a[2]);
    const va=a[0]*a[1]*a[2], vb=b[0]*b[1]*b[2], ans=vb-va;
    return numQ({ instr:LITER_INSTR, prompt:`Låda A är ${a[0]} dm lång, ${a[1]} dm bred och ${a[2]} dm hög. Låda B är ${b[0]} dm lång, ${b[1]} dm bred och ${b[2]} dm hög. Hur många liter mer rymmer B än A?`, answer:ans,
      hints:['Räkna hur många liter varje låda rymmer. 1 dm³ = 1 liter.', `A: ${a.join(' · ')} = ${va} liter. Räkna B och jämför.`],
      solution:`A: ${a.join(' · ')} = ${va} liter. B: ${b.join(' · ')} = ${vb} liter. ${vb} − ${va} = ${ans} liter.`,
      wrongs:[[vb, 'Det är vad B rymmer. Hur mycket mer än A är det?']] }); },
  smaKuber(){ const l=rnd(2,6)*2, b=rnd(2,4)*2, h=rnd(1,4)*2, ans=(l/2)*(b/2)*(h/2), Vv=l*b*h;
    return numQ({ prompt:`En låda är ${l} cm lång, ${b} cm bred och ${h} cm hög. Hur många kuber med sidan 2 cm får plats i lådan?`, answer:ans,
      hints:['Hur många kuber får plats på längden, på bredden och på höjden?', `På längden: ${l} / 2 = ${l/2}. Gör likadant med bredden och höjden.`],
      solution:`${l/2} kuber på längden, ${b/2} på bredden och ${h/2} på höjden. ${l/2} · ${b/2} · ${h/2} = ${ans} kuber.`,
      wrongs:[[Vv/2, 'En kub med sidan 2 cm är inte 2 cm³. Hur många kuber får plats på längden?'], [Vv, 'Det är antalet kuber med sidan 1 cm. Hur många kuber med sidan 2 cm får plats på längden?']] }); }
};

/* ---------- Del 6: Liter och kubikdecimeter (matematik-ak6-liter-och-kubikdecimeter) ---------- */
const L = {
  /* Spår 1 */
  literCm3(){ const t=rnd(0,2), n=rnd(2,6);
    const [fran, till, ans] = [[`${n} l`, 'dm³', n], [`${n} l`, 'cm³', n*1000], [`${n} dm³`, 'cm³', n*1000]][t];
    return numQ({ prompt:`${fran} = ___ ${till}. Vilket tal ska stå på strecket?`, answer:ans,
      hints:['Hur många cm³ är 1 dm³, och hur många dm³ är 1 liter?', '1 l = 1 dm³ = 1 000 cm³.'],
      solution:`1 l = 1 dm³ = 1 000 cm³. ${t===0 ? `${n} l = ${n} dm³.` : `${fran} = ${n} · 1 000 = ${numSp(ans)} cm³.`}`,
      wrongs: t===0 ? [[n*1000, '1 liter är lika mycket som 1 dm³. Hur många dm³ är då ' + n + ' liter?']] : [[n*100, 'Du räknade gånger 100. Hur många cm³ är 1 dm³?'], [n*10, 'Du räknade gånger 10. Hur många cm³ är 1 dm³?']] }); },
  lada10(){ const h=pick([5,10,20,30,15]), Vv=100*h, ans=Vv/1000;
    return numQ({ instr:LITER_INSTR, prompt:`En låda är 10 cm lång, 10 cm bred och ${h} cm hög. Hur många liter rymmer den?`, answer:ans, figure:blockFig(10, 10, h, 'cm'),
      hints:['Räkna volymen i cm³ först. Hur många cm³ är 1 liter?', `10 · 10 · ${h} = ${numSp(Vv)} cm³. 1 liter = 1 000 cm³.`],
      solution:`10 · 10 · ${h} = ${numSp(Vv)} cm³. ${numSp(Vv)} / 1 000 = ${fmt(ans)} liter.`,
      wrongs:[[Vv, 'Det är kubikcentimeter. Hur många liter är det?']] }); },
  dlCm3(){ const n=rnd(2,9), bak=Math.random()<.5;
    if (bak) return numQ({ prompt:`${n*100} cm³ = ___ dl. Vilket tal ska stå på strecket?`, answer:n,
      hints:['Hur många cm³ är 1 dl?', `1 dl = 100 cm³. Hur många gånger ryms 100 i ${n*100}?`],
      solution:`1 dl = 100 cm³. ${n*100} / 100 = ${n} dl.`,
      wrongs:[[n*10, 'Hur många cm³ är 1 dl? Dela med det.']] });
    return numQ({ prompt:`${n} dl = ___ cm³. Vilket tal ska stå på strecket?`, answer:n*100,
      hints:['Hur många cm³ är 1 dl?', '1 l = 1 000 cm³, och 1 dl är en tiondel av en liter. Då är 1 dl = 100 cm³.'],
      solution:`1 dl = 100 cm³. ${n} · 100 = ${n*100} cm³.`,
      wrongs:[[n*10, 'Du räknade gånger 10. Hur många cm³ är 1 dl?'], [n*1000, 'Det är så många cm³ som ' + n + ' liter. Hur många cm³ är 1 dl?']] }); },
  mest(){ const a=pick([1,2,3,1.5,2.5]), t=rnd(0,2), b=a*1000 + [500,0,-500][t], e=pick(['cm³','ml']);
    const A=`${fmt(a)} l`, B=`${numSp(b)} ${e}`, O=[A, B, 'De rymmer lika mycket'], ans=O[[1,2,0][t]];
    return choiceQ({ instr:'Välj det som rymmer mest.', prompt:`Vilket rymmer mest, ${A} eller ${B}?`, options:O, answer:ans,
      hints:[`Byt till samma enhet. Hur många ${e} är 1 liter?`, `1 l = 1 000 ${e}. Då är ${A} = ${numSp(a*1000)} ${e}.`],
      solution:`${A} = ${numSp(a*1000)} ${e}. Jämför med ${B}. ${t===1 ? 'De rymmer lika mycket.' : `${ans} rymmer mest.`}`,
      diagnose: () => 'Inte riktigt. Byt till samma enhet först. 1 l = 1 000 cm³ = 1 000 ml.' }); },

  /* Spår 2 */
  bytEnhet(){ const t=rnd(0,4); let p, ans, w;
    if (t===0) { const x=pick([1.5,1.8,2.4,0.5,0.75,3.2]); ans=avr(x*1000); p=`${fmt(x)} l = ___ cm³`; w=[[avr(x*100),'Du räknade gånger 100. Hur många cm³ är 1 liter?']]; }
    else if (t===1) { const y=pick([2000,3000,7000,1500,2500,4500]); ans=y/1000; p=`${numSp(y)} cm³ = ___ l`; w=[[y/100,'Du delade med 100. Hur många cm³ är 1 liter?']]; }
    else if (t===2) { const x=pick([0.5,0.2,1.5,2.5,0.8]); ans=avr(x*1000); p=`${fmt(x)} dm³ = ___ cm³`; w=[[avr(x*10),'1 dm är 10 cm, men 1 dm³ är fler cm³ än 10. Hur många?']]; }
    else if (t===3) { const y=pick([250,150,350,450,750]); ans=y/100; p=`${y} cm³ = ___ dl`; w=[[y/10,'Du delade med 10. Hur många cm³ är 1 dl?']]; }
    else { const y=pick([60,40,80,30,90]); ans=y/10; p=`${y} cm³ = ___ cl`; w=[[y/100,'Du delade med 100. Hur många cm³ är 1 cl?']]; }
    const reg = ['1 l = 1 000 cm³.','1 l = 1 000 cm³.','1 dm³ = 1 000 cm³.','1 dl = 100 cm³.','1 cl = 10 cm³, eftersom 1 l = 100 cl = 1 000 cm³.'][t];
    return numQ({ prompt:`${p}. Vilket tal ska stå på strecket?`, answer:ans,
      hints:['Vilken regel passar? Ska talet bli större eller mindre?', reg],
      solution:`${reg} Därför är ${p.replace('___', numSp(ans))}.`,
      wrongs:w }); },
  ladaCm(){ let l, b, h, v; do { l=pick([10,15,20,25,30,40]); b=pick([5,10,15,20]); h=pick([4,5,10,12,20]); v=l*b*h; } while (v % 100 || v < 1000 || v > 12000);
    const ans=v/1000;
    return numQ({ instr:LITER_INSTR, prompt:`En låda är ${l} cm lång, ${b} cm bred och ${h} cm hög. Hur många liter rymmer den?`, answer:ans,
      hints:['Räkna volymen i cm³. Hur många cm³ är 1 liter?', `${l} · ${b} · ${h} = ${numSp(v)} cm³. Dela med 1 000.`],
      solution:`${l} · ${b} · ${h} = ${numSp(v)} cm³. ${numSp(v)} / 1 000 = ${fmt(ans)} liter.`,
      wrongs:[[v, 'Det är kubikcentimeter. Hur många liter är det?'], [v/100, 'Du delade med 100. Hur många cm³ är 1 liter?']] }); },
  vemHarRatt(){ const s=rnd(2,4), n=pick(NAMN), fel = Math.random()<.5 ? 3*s : s*s, ans=s**3;
    return numQ({ instr:LITER_INSTR, prompt:`${n} säger: ”En kub som är ${s} dm lång, ${s} dm bred och ${s} dm hög rymmer ${fel} liter.” Hur många liter rymmer kuben?`, answer:ans,
      hints:['Hur räknar du volymen av en kub? Hur många liter är 1 dm³?', `${s} · ${s} · ${s} dm³. 1 dm³ = 1 liter.`],
      solution:`${s} · ${s} · ${s} = ${ans} dm³ = ${ans} liter. ${n} har inte rätt. ${fel === 3*s ? `${n} lade ihop ${s} + ${s} + ${s}.` : `${n} räknade bara ett lager, ${s} · ${s}.`}`,
      wrongs:[[fel, `Det är ${n}s svar. Räkna ${s} · ${s} · ${s}. Vad blir det?`], [s*s, 'Det är ett lager. Hur många lager blir det?']].filter((x, i, a) => x[0] !== ans && a.findIndex(y => y[0] === x[0]) === i) }); },
  glas(){ let Lk, g; do { Lk=pick([1,1.5,2,3]); g=pick([200,250,500]); } while ((Lk*1000) % g); const ans=Lk*1000/g;
    return numQ({ prompt:`En kanna rymmer ${fmt(Lk)} liter. Ett glas rymmer ${g} cm³. Hur många glas kan du fylla med kannan?`, answer:ans,
      hints:['Byt till samma enhet. Hur många cm³ rymmer kannan?', `${fmt(Lk)} l = ${numSp(Lk*1000)} cm³. Hur många gånger ryms ${g} i ${numSp(Lk*1000)}?`],
      solution:`${fmt(Lk)} l = ${numSp(Lk*1000)} cm³. ${numSp(Lk*1000)} / ${g} = ${ans} glas.`,
      wrongs:[[Lk*1000, 'Det är hur många cm³ kannan rymmer. Hur många glas blir det?']] }); },

  /* Spår 3 */
  tank(){ const l=pick([1,1.2,1.5,2]), b=pick([40,50,60,80]), h=pick([30,40,50,60]), ld=avr(l*10), bd=b/10, hd=h/10, ans=avr(ld*bd*hd);
    return numQ({ instr:LITER_INSTR, prompt:`En vattentank är ${fmt(l)} m lång, ${b} cm bred och ${h} cm hög. Hur många liter rymmer den? Byt alla mått till dm först.`, answer:ans,
      hints:['Hur många dm är 1 m, och hur många dm är 10 cm?', `${fmt(l)} m = ${fmt(ld)} dm, ${b} cm = ${bd} dm och ${h} cm = ${hd} dm.`],
      solution:`${fmt(ld)} · ${bd} · ${hd} = ${numSp(ans)} dm³ = ${numSp(ans)} liter.`,
      wrongs:[[avr(l*b*h), 'Du räknade utan att byta enhet. Byt alla mått till dm först.']] }); },
  varfor1000(){ const n=rnd(2,9), m3=Math.random()<.5, namn=pick(NAMN);
    const p = m3 ? `${namn} säger: ”1 m är 10 dm, så ${n} m³ är ${n*10} liter.” Hur många liter är ${n} m³?` : `${namn} säger: ”1 dm är 10 cm, så ${n} dm³ är ${n*10} cm³.” Hur många cm³ är ${n} dm³?`;
    return numQ({ prompt:p, answer:n*1000,
      hints:[m3 ? 'En kub som är 1 m åt alla håll är 10 dm lång, 10 dm bred och 10 dm hög. Hur många dm³ ryms?' : 'En kub som är 1 dm åt alla håll är 10 cm lång, 10 cm bred och 10 cm hög. Hur många cm³ ryms?', `10 · 10 · 10 = 1 000. Räkna ${n} · 1 000.`],
      solution:`${m3 ? '1 m³ = 10 · 10 · 10 dm³ = 1 000 dm³ = 1 000 liter' : '1 dm³ = 10 · 10 · 10 cm³ = 1 000 cm³'}. ${namn} räknade bara med längden. ${n} · 1 000 = ${numSp(n*1000)}.`,
      wrongs:[[n*10, `Det är ${namn}s svar. Kuben är 10 lång, men också 10 bred och 10 hög. Vad blir 10 · 10 · 10?`], [n*100, 'Du räknade med två mått. Hur många mått har en kub?']] }); },
  hojdForLiter(){ let Vl, l, b, h; do { Vl=pick([1,1.5,2,3,6]); l=pick([10,15,20,25,30]); b=pick([10,15,20]); h=Vl*1000/(l*b); } while (!Number.isInteger(h) || h < 4 || h > 40);
    return numQ({ instr:'Skriv svaret i cm, som ett tal.', prompt:`En låda ska rymma precis ${fmt(Vl)} liter. Den är ${l} cm lång och ${b} cm bred. Hur hög ska den vara?`, answer:h,
      hints:['Hur många cm³ är lådans volym? Hur stor är bottenytan?', `${fmt(Vl)} l = ${numSp(Vl*1000)} cm³. Bottenytan är ${l} · ${b} = ${l*b} cm².`],
      solution:`${fmt(Vl)} l = ${numSp(Vl*1000)} cm³. ${l} · ${b} = ${l*b}. ${numSp(Vl*1000)} / ${l*b} = ${h} cm.`,
      wrongs:[[Vl*100/(l*b), 'Hur många cm³ är 1 liter? Kontrollera bytet.']].filter(x => Number.isInteger(x[0])) }); },
  ordna(){ let v; do { v=[rnd(16,40)*50, rnd(16,40)*50, rnd(16,40)*50]; } while (new Set(v).size < 3);
    const enh=shuffle(['l','dl','cm³']), str=v.map((x, i) => volStr(x, enh[i])), max=Math.random()<.5, k=v.indexOf(max ? Math.max(...v) : Math.min(...v));
    return choiceQ({ instr:'Välj volymen.', prompt:`Vilken volym är ${max ? 'störst' : 'minst'}: ${str[0]}, ${str[1]} eller ${str[2]}?`, options:str, answer:str[k],
      hints:['Byt alla till samma enhet, till exempel cm³.', '1 l = 1 000 cm³ och 1 dl = 100 cm³.'],
      solution:`I cm³: ${str.map((s, i) => enh[i] === 'cm³' ? s : `${s} = ${numSp(v[i])} cm³`).join(', ')}. ${cap(max ? 'störst' : 'minst')} är ${str[k]}.`,
      diagnose: () => 'Inte riktigt. Byt alla volymer till cm³ innan du jämför.' }); }
};

omrade({
  arskurs:6, amne:'matematik', omrade:'geometri', namn:'Geometri',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak6-gradskiva', spar:1, uppgift:G.lasAv },
    { del:'matematik-ak6-konstruera-trianglar', spar:1, uppgift:K.verktyg },
    { del:'matematik-ak6-parallellogrammens-area', spar:1, uppgift:P.areaCm },
    { del:'matematik-ak6-spegla-vrida-flytta', spar:2, uppgift:S.beskriv },
    { del:'matematik-ak6-volym', spar:2, uppgift:V.akvarium },
    { del:'matematik-ak6-liter-och-kubikdecimeter', spar:3, uppgift:L.varfor1000 },
    { del:'matematik-ak6-gradskiva', spar:3, uppgift:G.garDet },
    { del:'matematik-ak6-parallellogrammens-area', spar:3, uppgift:P.utanfor }
  ],
  delar:{
    'matematik-ak6-gradskiva':{
      titel:'Mät och rita vinklar',
      forklaring:[
        'En [[vinkel]] mäts i [[grader]], som skrivs °. En rät vinkel är 90°. En spetsig vinkel är mindre än 90° och en trubbig vinkel är större.',
        'Du mäter med en [[gradskiva]] i tre steg. Uppskatta först. Lägg sedan gradskivans mitt på spetsen och 0 längs det ena benet. Läs till sist av där det andra benet korsar skalan.',
        'Gradskivan har två skalor. Läs på den skala som börjar på 0 vid det liggande benet. Uppskattningen hjälper dig att se om svaret är rimligt.',
        'Vinklarna i en triangel blir alltid 180° tillsammans. Det kallas triangelns [[vinkelsumma]].'
      ],
      exempel:{ titel:'Exempel: två vinklar är 50° och 60°', steg:['Vinkelsumman i en triangel är 180°.','De två vinklarna är 50 + 60 = 110° tillsammans.','Den tredje vinkeln är 180 − 110 = 70°.'] },
      ord:{
        'vinkel':'Två ben (linjer) som utgår från samma punkt, spetsen. Vinkeln visar hur mycket benen öppnar sig.',
        'grader':'Enheten för vinklar. Skrivs °. En rät vinkel är 90°.',
        'gradskiva':'Ett verktyg för att mäta och rita vinklar. Den har två skalor från 0 till 180.',
        'vinkelsumma':'Alla vinklar i en figur tillsammans. I en triangel är den alltid 180°.'
      },
      antal:8,
      spar:{
        1:[G.lasAv, G.vinkeltyp, G.uppskatta, G.steg],
        2:[G.lasAvVanster, G.tredjeVinkel, G.tvaSkalor, G.ratvinklig],
        3:[G.likbent, G.garDet, G.felSkala, G.dubbelt]
      }
    },
    'matematik-ak6-konstruera-trianglar':{
      titel:'Konstruera trianglar',
      forklaring:[
        'Att [[konstruera]] är att rita exakt med verktyg: linjal, gradskiva och [[passare]]. Börja alltid med en [[skiss]] där du skriver ut måtten.',
        'En triangel blir bestämd av rätt tre mått: två sidor och [[vinkeln mellan]] dem, en sida och vinklarna i båda ändarna, eller tre sidor.',
        'Med två mått kan man rita flera olika trianglar. Alla som följer samma tre mått får samma triangel.'
      ],
      exempel:{ titel:'Exempel: AB = 7 cm, vinkeln A = 40° och AC = 5 cm', steg:['Gör en skiss och skriv ut måtten.','Rita AB = 7 cm med linjalen.','Gör vinkeln 40° i A med gradskivan och dra ett långt ben.','Ställ passaren på 5 cm, sätt spetsen i A och rita en båge på benet. Där är C.','Dra BC med linjalen. Klart!'] },
      ord:{
        'konstruera':'Rita exakt med verktyg, till exempel linjal, gradskiva och passare.',
        'passare':'Ett verktyg med en spets och en penna. Det ritar cirklar och bågar där alla punkter ligger lika långt från spetsen.',
        'skiss':'En snabb ritning som visar var måtten sitter. Den behöver inte vara i rätt storlek.',
        'vinkeln mellan':'Vinkeln i hörnet där två sidor möts. Vinkeln mellan AB och AC sitter i A.'
      },
      antal:8,
      spar:{
        1:[K.verktyg, K.nastaSteg, K.vilketHorn, K.racker],
        2:[K.vilketSatt, K.saknas, K.tredjeVSV, K.radie],
        3:[K.enEllerTva, K.pastaende, K.storstVinkel, K.benenMots]
      }
    },
    'matematik-ak6-parallellogrammens-area':{
      titel:'Parallellogrammens area',
      forklaring:[
        'En [[parallellogram]] har två par sidor som är parallella. Den ser ut som en rektangel som har lutats.',
        'Klipp av en triangel på ena sidan och flytta den till andra sidan. Då blir det en rektangel med samma [[bas]] och samma [[höjd]]. Därför är arean bas · höjd.',
        'Höjden står vinkelrätt mot basen, med en rät vinkel. Den är inte den sneda sidan. Den sneda sidan är längre än höjden.',
        'Ibland hamnar höjden utanför figuren. Formeln bas · höjd gäller ändå.'
      ],
      exempel:{ titel:'Exempel: basen 8 cm, den sneda sidan 6 cm och höjden 5 cm', steg:['Ta bort det du inte behöver: den sneda sidan, 6 cm.','Arean = bas · höjd = 8 · 5.','8 · 5 = 40. Arean är 40 cm².'] },
      ord:{
        'parallellogram':'En fyrhörning där motstående sidor är parallella och lika långa.',
        'bas':'Sidan som figuren står på.',
        'höjd':'Avståndet rakt upp från basen till den motsatta sidan. Den bildar en rät vinkel med basen.'
      },
      antal:8,
      spar:{
        1:[P.rutorArea, P.klipp, P.vilkenHojd, P.areaCm],
        2:[P.areaDecimal, P.hittaFelet, P.baklanges, P.jamfor],
        3:[P.utanfor, P.tryckSnett, P.tvaTrianglar, P.tvaHojder]
      },
      skriv:{
        uppgift:'En kompis tror att arean av en parallellogram är bas · den sneda sidan. Skriv till kompisen och förklara varför arean är bas · höjd. Använd gärna klipp och flytta.',
        checklista:['Har du förklarat vad höjden är?','Har du beskrivit hur triangeln klipps av och flyttas?','Har du skrivit varför det blir en rektangel med samma bas och höjd?','Har du skrivit hela meningar, så att kompisen förstår?'],
        exempel:'Du kan börja så här: ”Hej! Den sneda sidan är inte höjden. Om du klipper av …”',
        modell:{
          1:'Hej! Den sneda sidan är inte höjden. Höjden går rakt upp från basen. Om man klipper av triangeln på ena sidan och lägger den på andra sidan blir det en rektangel. Rektangeln är lika lång som basen och lika hög som höjden. Därför är arean bas · höjd.',
          2:'Hej! Höjden är avståndet rakt upp från basen, med en rät vinkel. Den sneda sidan lutar och är längre. Klipp av triangeln vid höjden och flytta den till andra sidan. Då blir det en rektangel med samma bas och samma höjd, och ingen yta har försvunnit. Rektangelns area är längd · bredd, alltså bas · höjd. Med den sneda sidan blir arean för stor.',
          3:'Hej! Om man klipper av triangeln vid höjden och flyttar den till andra sidan blir parallellogrammen en rektangel. Ytan är densamma, för ingenting har tagits bort eller lagts till. Rektangeln är lika lång som basen och lika hög som höjden, så arean är bas · höjd. Den sneda sidan är längre än höjden, så bas · sned sida blir för stort. Det syns också om man trycker en rektangulär ram snett: sidorna är lika långa, men höjden och arean blir mindre.'
        }
      }
    },
    'matematik-ak6-spegla-vrida-flytta':{
      titel:'Spegla, vrida och flytta',
      forklaring:[
        'När du flyttar en figur flyttas alla punkter lika långt åt samma håll. Beskriv det med rutor: till exempel 3 rutor åt höger och 2 rutor uppåt.',
        'När du [[speglar]] en figur hamnar varje punkt lika långt från [[spegellinjen]], men på andra sidan. Figuren blir omvänd.',
        'När du vrider en figur snurrar den runt en [[vridpunkt]], till exempel ett [[kvarts varv]] [[medurs]] eller [[moturs]].',
        'Figuren behåller sin form och storlek när du speglar, vrider eller flyttar den.'
      ],
      exempel:{ titel:'Exempel: spegla punkten A', steg:['A ligger 3 rutor till vänster om spegellinjen.','Spegelbilden ska ligga lika långt från linjen, på andra sidan.','Räkna 3 rutor till höger om linjen. Där är spegelbilden av A.'] },
      ord:{
        'speglar':'Vänder figuren som i en spegel. Varje punkt hamnar lika långt från spegellinjen på andra sidan.',
        'spegellinjen':'Linjen som figuren speglas i.',
        'vridpunkt':'Punkten som figuren snurrar runt. Den står still.',
        'kvarts varv':'En fjärdedel av ett helt varv, alltså 90°.',
        'medurs':'Åt samma håll som klockans visare går.',
        'moturs':'Åt motsatt håll mot klockans visare.'
      },
      antal:8,
      spar:{
        1:[S.vadHarHant, S.hurLangt, S.speglaPunkt, S.klocka],
        2:[S.beskriv, S.vridVilken, S.moa, S.speglaTal],
        3:[S.tvaSpeglingar, S.motursMedurs, S.vridpunkt, S.tvaVridningar]
      }
    },
    'matematik-ak6-volym':{
      titel:'Hur mycket ryms?',
      forklaring:[
        '[[volym]] är hur mycket som ryms i något. Den kan mätas i [[kubikcentimeter]], cm³, eller [[kubikdecimeter]], dm³.',
        'Ett [[rätblock]] kan fyllas med kuber i lager. Ett lager är längd · bredd kuber. Sedan multiplicerar du med antalet lager, höjden.',
        'Därför är rätblockets volym längd · bredd · höjd.',
        '1 dm³ rymmer precis 1 liter.'
      ],
      exempel:{ titel:'Exempel: ett akvarium som är 5 dm, 3 dm och 4 dm', steg:['Volymen = längd · bredd · höjd = 5 · 3 · 4.','5 · 3 = 15 och 15 · 4 = 60. Volymen är 60 dm³.','1 dm³ = 1 liter, så akvariet rymmer 60 liter.'] },
      ord:{
        'volym':'Hur mycket som ryms i något.',
        'kubikcentimeter':'En kub som är 1 cm lång, 1 cm bred och 1 cm hög. Skrivs cm³.',
        'kubikdecimeter':'En kub som är 1 dm lång, 1 dm bred och 1 dm hög. Skrivs dm³. Den rymmer 1 liter.',
        'rätblock':'En kropp som ser ut som en låda med raka sidor. Alla sidor är rektanglar.'
      },
      antal:8,
      spar:{
        1:[V.kuber, V.formel, V.lager, V.enhet],
        2:[V.akvarium, V.rymsLiter, V.hojdSaknas, V.kubLiter],
        3:[V.fordubbla, V.vilkenLada, V.jamforLiter, V.smaKuber]
      }
    },
    'matematik-ak6-liter-och-kubikdecimeter':{
      titel:'Liter och kubikdecimeter',
      forklaring:[
        'En kub som är 1 dm lång, bred och hög rymmer precis 1 [[liter]]. Alltså är 1 l = 1 [[dm³]].',
        '1 dm är 10 cm. Då ryms 10 · 10 · 10 = 1 000 kuber på 1 [[cm³]] i en kubikdecimeter. Därför är 1 l = 1 dm³ = 1 000 cm³.',
        '1 dl är en tiondel av en liter, alltså 100 cm³. 1 ml är en tusendel av en liter, alltså 1 cm³.',
        'Byt till samma enhet innan du jämför eller räknar.'
      ],
      exempel:{ titel:'Exempel: en låda är 20 cm, 10 cm och 5 cm', steg:['Volymen är 20 · 10 · 5 = 1 000 cm³.','1 000 cm³ = 1 dm³.','1 dm³ = 1 liter. Lådan rymmer 1 liter.'] },
      ord:{
        'liter':'En enhet för volym. Skrivs l. 1 l = 10 dl = 1 000 ml.',
        'dm³':'Kubikdecimeter. En kub som är 1 dm åt alla håll. Den rymmer 1 liter.',
        'cm³':'Kubikcentimeter. En kub som är 1 cm åt alla håll. Den rymmer 1 ml.'
      },
      antal:8,
      spar:{
        1:[L.literCm3, L.lada10, L.dlCm3, L.mest],
        2:[L.bytEnhet, L.ladaCm, L.vemHarRatt, L.glas],
        3:[L.tank, L.varfor1000, L.hojdForLiter, L.ordna]
      }
    }
  }
});

})();
/* === SLUT: geometri === */

/* === OMRÅDE: sannolikhet-och-statistik === */
/* === OMRÅDE: sannolikhet-och-statistik (matematik åk 6) === */
/* Gånger skrivs · och delat skrivs / (åk 4–6). Bråk skrivs utan mellanrum, till exempel 3/8. */
(function(){

/* ---------- Gemensamma hjälpfunktioner ---------- */
const NAMN = ['Amira','Elias','Noah','Sara','Liam','Hiba','Omar','Maja','Leo','Selma','Yusuf','Alva'];
const summa = a => a.reduce((s, v) => s + v, 0);
/* Singular eller plural: pl(1, 'kula', 'kulor') -> 1 kula */
const pl = (n, en, fler) => `${n} ${n === 1 ? en : fler}`;
const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(x); return r; };
const FARG = { 'röd':['röd','röda'], 'blå':['blå','blå'], 'grön':['grön','gröna'], 'gul':['gul','gula'], 'svart':['svart','svarta'], 'vit':['vit','vita'] };
const kulor = (n, f) => `${n} ${n === 1 ? FARG[f][0] : FARG[f][1]} ${n === 1 ? 'kula' : 'kulor'}`;
const BRAK_INSTR = 'Skriv sannolikheten som ett bråk, till exempel 1/4. Förkorta så långt det går.';
const PROC_INSTR = 'Skriv svaret i procent, till exempel 40.';
const AVR_INSTR = 'Skriv svaret i hela procent. Avrunda till närmaste hela procent.';
const TARNORD = ['etta','tvåa','trea','fyra','femma','sexa'];

/* Tabell som bild. kol: rubriker. rader: listor med text. Första kolumnen kan vara bredare. */
function rutnat(kol, rader, label, forsta=null){
  const H = 30, h = H * (rader.length + 1) + 4, W0 = forsta || 296 / kol.length, W = (296 - W0) / Math.max(1, kol.length - 1);
  const xs = kol.map((_, j) => j === 0 ? 2 : 2 + W0 + W * (j - 1)), bredd = j => j === 0 ? W0 : W;
  let t = `<rect x="2" y="2" width="296" height="${h - 4}" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
  xs.slice(1).forEach(x => { t += `<line x1="${x.toFixed(1)}" y1="2" x2="${x.toFixed(1)}" y2="${h - 2}" stroke="currentColor" stroke-width="1"/>`; });
  kol.forEach((k, j) => { t += `<text x="${(xs[j] + bredd(j) / 2).toFixed(1)}" y="22" text-anchor="middle" font-weight="bold">${esc(k)}</text>`; });
  rader.forEach((r, i) => {
    const y = 2 + H * (i + 1);
    t += `<line x1="2" y1="${y}" x2="298" y2="${y}" stroke="currentColor" stroke-width="1"/>`;
    r.forEach((c, j) => { if (c !== '') t += `<text x="${(xs[j] + bredd(j) / 2).toFixed(1)}" y="${y + 20}" text-anchor="middle">${esc(c)}</text>`; });
  });
  return `<svg viewBox="0 0 300 ${h}" role="img" aria-label="${esc(label)}">${t}</svg>`;
}

/* Staplar inom x0–x1. ticks: talen på den lodräta axeln, ritade med lika långt avstånd (även om stegen är olika). */
function staplar({x0, x1, kat, v, ticks, varden=false}){
  const Y0 = 30, Y1 = 160, n = ticks.length - 1, step = (Y1 - Y0) / n;
  const yp = val => { let i = 0; while (i < n - 1 && val > ticks[i + 1]) i++; return Y1 - (i + (val - ticks[i]) / (ticks[i + 1] - ticks[i])) * step; };
  let t = '';
  ticks.forEach((tv, i) => { const y = Y1 - i * step;
    t += `<line x1="${x0}" y1="${y.toFixed(1)}" x2="${x1}" y2="${y.toFixed(1)}" stroke="currentColor" stroke-width="0.6" stroke-opacity=".8"/>`;
    t += `<text x="${x0 - 6}" y="${(y + 5).toFixed(1)}" text-anchor="end">${numSp(tv)}</text>`; });
  t += `<line x1="${x0}" y1="${Y0 - 8}" x2="${x0}" y2="${Y1}" stroke="currentColor" stroke-width="2"/><line x1="${x0}" y1="${Y1}" x2="${x1}" y2="${Y1}" stroke="currentColor" stroke-width="2"/>`;
  const slot = (x1 - x0) / kat.length, bw = Math.min(40, slot * 0.6);
  kat.forEach((k, i) => { const cx = x0 + slot * (i + 0.5), y = yp(v[i]);
    t += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${(Y1 - y).toFixed(1)}" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`;
    t += `<text x="${cx.toFixed(1)}" y="${Y1 + 20}" text-anchor="middle">${esc(k)}</text>`;
    if (varden) t += `<text x="${cx.toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-weight="bold">${numSp(v[i])}</text>`; });
  return t;
}
const stapelBeskr = (enhet, kat, v, ticks) => `Stapeldiagram: ${enhet}. Talen på den lodräta axeln är ${ticks.join(', ')}. ${kat.map((k, i) => `${k}: ${v[i]}`).join(', ')}.`;
function stapelSvg({kat, v, ticks, enhet, varden=false}){
  return `<svg viewBox="0 0 300 190" role="img" aria-label="${esc(stapelBeskr(enhet.toLowerCase(), kat, v, ticks))}"><text x="4" y="14">${esc(enhet)}</text>${staplar({x0:50, x1:290, kat, v, ticks, varden})}</svg>`;
}

/* Linjediagram med lika långt mellan punkterna. */
function linjeSvg({xs, ymax, ystep, etikettVar, v, enhet, beskr}){
  const X0 = 50, X1 = 285, Y0 = 22, Y1 = 166, xp = i => X0 + 14 + i * (X1 - X0 - 28) / (xs.length - 1), yp = val => Y1 - val / ymax * (Y1 - Y0);
  let t = '';
  for (let val = 0; val <= ymax; val += ystep) {
    const lbl = val % etikettVar === 0;
    t += `<line x1="${X0}" y1="${yp(val)}" x2="${X1}" y2="${yp(val)}" stroke="currentColor" stroke-width="${lbl ? 0.6 : 0.4}" stroke-opacity=".8"/>`;
    if (lbl) t += `<text x="${X0 - 6}" y="${yp(val) + 5}" text-anchor="end">${val}</text>`;
  }
  t += `<line x1="${X0}" y1="${Y0 - 6}" x2="${X0}" y2="${Y1}" stroke="currentColor" stroke-width="2"/><line x1="${X0}" y1="${Y1}" x2="${X1}" y2="${Y1}" stroke="currentColor" stroke-width="2"/>`;
  xs.forEach((x, i) => { t += `<text x="${xp(i)}" y="${Y1 + 20}" text-anchor="middle">${esc(x)}</text>`; });
  t += `<text x="4" y="12">${esc(enhet)}</text>`;
  t += `<polyline points="${v.map((val, i) => `${xp(i)},${yp(val)}`).join(' ')}" fill="none" stroke="currentColor" stroke-width="2.5"/>`;
  v.forEach((val, i) => { t += `<circle cx="${xp(i)}" cy="${yp(val)}" r="4.5" fill="currentColor"/>`; });
  return `<svg viewBox="0 0 300 196" role="img" aria-label="${esc(beskr)}">${t}</svg>`;
}

/* Cirkeldiagram. delar: [{namn, n}] där n är antal av U lika stora delar. */
function cirkelSvg(delar, U, beskr){
  const cx = 150, cy = 100, R = 68;
  let t = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="currentColor" stroke-width="2.5"/>`, a = -Math.PI / 2;
  delar.forEach((d, i) => {
    const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
    t += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="currentColor" stroke-width="2"/>`;
    const m = a + d.n / U * Math.PI;
    if (i === 0) {
      const a2 = a + d.n / U * 2 * Math.PI, large = d.n / U > 0.5 ? 1 : 0;
      t += `<path d="M${cx},${cy} L${x.toFixed(1)},${y.toFixed(1)} A${R},${R} 0 ${large} 1 ${(cx + R * Math.cos(a2)).toFixed(1)},${(cy + R * Math.sin(a2)).toFixed(1)} Z" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="2"/>`;
    }
    const lx = cx + (R + 9) * Math.cos(m), ly = cy + (R + 9) * Math.sin(m) + 5 + (Math.sin(m) > 0.9 ? 8 : 0) - (Math.sin(m) < -0.9 ? 4 : 0);
    const anchor = Math.cos(m) > 0.15 ? 'start' : Math.cos(m) < -0.15 ? 'end' : 'middle';
    t += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${anchor}">${esc(d.namn)}</text>`;
    a += d.n / U * 2 * Math.PI;
  });
  const bred = delar.some(d => String(d.namn).length > 10) ? 26 : 0;
  return `<svg viewBox="${-bred} 0 ${300 + 2 * bred} 200" role="img" aria-label="${esc(beskr)}">${t}</svg>`;
}

/* Lyckohjul med n lika stora delar, där k är skuggade, och en pil i mitten. */
function hjulSvg(n, k){
  const cx = 150, cy = 95, R = 80;
  let t = '';
  for (let i = 0; i < n; i++) {
    const a0 = -Math.PI / 2 + i * 2 * Math.PI / n, a1 = a0 + 2 * Math.PI / n;
    const p0 = `${(cx + R * Math.cos(a0)).toFixed(1)},${(cy + R * Math.sin(a0)).toFixed(1)}`, p1 = `${(cx + R * Math.cos(a1)).toFixed(1)},${(cy + R * Math.sin(a1)).toFixed(1)}`;
    t += `<path d="M${cx},${cy} L${p0} A${R},${R} 0 0 1 ${p1} Z" ${i < k ? 'style="fill:url(#randig)"' : 'fill="none"'} stroke="currentColor" stroke-width="2"/>`;
  }
  const pa = -0.35 - Math.PI / 2 + 2.6, px = cx + 52 * Math.cos(pa), py = cy + 52 * Math.sin(pa);
  const h1 = `${(px + 10 * Math.cos(pa + 2.6)).toFixed(1)},${(py + 10 * Math.sin(pa + 2.6)).toFixed(1)}`, h2 = `${(px + 10 * Math.cos(pa - 2.6)).toFixed(1)},${(py + 10 * Math.sin(pa - 2.6)).toFixed(1)}`;
  t += `<line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="currentColor" stroke-width="3"/><polygon points="${px.toFixed(1)},${py.toFixed(1)} ${h1} ${h2}" fill="currentColor"/><circle cx="${cx}" cy="${cy}" r="5" fill="currentColor"/>`;
  const sk = k === 1 ? 'En av delarna är skuggad' : `${k} av delarna är skuggade`;
  return `<svg viewBox="0 0 300 190" role="img" aria-label="Ett lyckohjul med ${n} lika stora delar. ${sk}. En pil sitter i mitten.">${RANDER}${t}</svg>`;
}

/* ---------- Del 1: Välj rätt diagram (matematik-ak6-valj-ratt-diagram) ---------- */
const DIA = { tid:'linjediagram', grupper:'stapeldiagram', helhet:'cirkeldiagram' };
const SKAL = { tid:'Något förändras över tid.', grupper:'Vi jämför olika grupper med varandra.', helhet:'Det är delar av en helhet, och var och en gav bara ett svar.' };
const LEDTRAD = {
  tid:'Titta efter ord som visar tid, till exempel varje timme, varje vecka eller varje månad.',
  grupper:'Finns det någon tid här? Eller jämför vi olika lag, elever eller saker med varandra?',
  helhet:'Står det hur stor del av alla? Gav var och en bara ett svar? Då är det delar av en helhet.'
};
const DIAFEL = {
  'linjediagram':'Ett linjediagram visar hur något förändras över tid. Finns det någon tid i datan?',
  'stapeldiagram':'Ett stapeldiagram jämför olika grupper. Är det det vi vill visa här?',
  'cirkeldiagram':'Ett cirkeldiagram visar delar av en helhet. Är det delar av alla här?'
};
const DATA = {
  tid:['Temperaturen ute varje timme under en förmiddag','Hur lång en solros var varje vecka under en sommar','Antal elever i matsalen var tionde minut under lunchen','Hur lång skuggan av flaggstången var varje timme under en dag','Antal lånade böcker i skolbiblioteket varje månad under ett läsår'],
  grupper:['Antal mål som fem lag gjorde i en turnering','Hur långt fem elever hoppade i längdhopp','Hur många sidor fyra olika böcker har','Hur många sekunder fyra elever behövde för att springa 60 meter','Hur höga fem olika träd på skolgården är'],
  helhet:['Hur stor del av 24 röster varje färg fick, när klassen röstade om klassflaggans färg och alla hade en röst','Hur stor del av dygnet en elev sover, är i skolan och har fritid','Hur stor del av klassens 25 elever som går, cyklar eller åker buss till skolan, när alla svarade med ett sätt','Hur stor del av 20 elever som valde äpple, banan eller päron, när alla valde en frukt']
};
const ROSTER = [[12,6,4,2],[10,7,5,2],[9,8,4,3],[11,6,5,2],[8,7,6,3]];
const TABELLDATA = {
  tid:[
    () => { let h = rnd(10, 20); const v = [1,2,3,4,5].map(() => h += rnd(4, 12)); return { kol:['Vecka','Höjd (cm)'], rader:v.map((x, i) => [`vecka ${i + 1}`, String(x)]), intro:'Tabellen visar hur hög en solros var.' }; },
    () => { const v = [rnd(2, 6), rnd(7, 11), rnd(12, 16), rnd(13, 18), rnd(9, 14)]; return { kol:['Klockan','Grader'], rader:['8.00','9.00','10.00','11.00','12.00'].map((k, i) => [k, String(v[i])]), intro:'Tabellen visar temperaturen ute en dag i maj.' }; },
    () => { const v = [rnd(80, 120), rnd(100, 150), rnd(120, 180), rnd(90, 140), rnd(60, 100)]; return { kol:['Månad','Lånade böcker'], rader:['september','oktober','november','december','januari'].map((k, i) => [k, String(v[i])]), intro:'Tabellen visar hur många böcker skolbiblioteket lånade ut.' }; }
  ],
  grupper:[
    () => ({ kol:['Lag','Mål'], rader:['Lag A','Lag B','Lag C','Lag D','Lag E'].map(k => [k, String(rnd(1, 9))]), intro:'Tabellen visar hur många mål fem lag gjorde i en turnering.' }),
    () => ({ kol:['Elev','Längdhopp (cm)'], rader:shuffle(NAMN).slice(0, 5).map(k => [k, String(rnd(250, 380))]), intro:'Tabellen visar hur långt fem elever hoppade i längdhopp.' }),
    () => ({ kol:['Träd','Höjd (m)'], rader:['björk','ek','tall','gran','lönn'].map(k => [k, String(rnd(6, 20))]), intro:'Tabellen visar hur höga fem träd på skolgården är.' })
  ],
  helhet:[
    () => { const v = shuffle(pick(ROSTER)); return { kol:['Färg','Röster'], rader:['blå','grön','gul','röd'].map((k, i) => [k, String(v[i])]), intro:'Alla 24 elever röstade en gång på klassflaggans färg. Du vill visa hur stor del av alla röster varje färg fick.' }; },
    () => { const v = shuffle(pick([[12,8,5],[10,9,6],[13,7,5],[11,8,6]])); return { kol:['Sätt','Elever'], rader:['går','cyklar','buss'].map((k, i) => [k, String(v[i])]), intro:'Klassens 25 elever svarade på hur de tar sig till skolan. Alla gav ett svar. Du vill visa hur stor del av klassen som valde varje sätt.' }; }
  ]
};
const FELVAL = [
  { dia:'cirkeldiagram', data:'temperaturen ute varje timme under en dag', svar:0 },
  { dia:'cirkeldiagram', data:'hur lång en solros var varje vecka under en sommar', svar:0 },
  { dia:'linjediagram', data:'hur långt fem elever hoppade i längdhopp', svar:1 },
  { dia:'linjediagram', data:'antal mål som fem lag gjorde i en turnering', svar:1 },
  { dia:'cirkeldiagram', data:'vilka sporter 20 elever har provat, när de fick kryssa i alla som passade', svar:2 }
];
const FELSKAL = [
  'Det är inga delar av en helhet. Något förändras över tid, så ett linjediagram passar bättre.',
  'Det finns ingen tid mellan grupperna, så linjen betyder ingenting. Ett stapeldiagram passar bättre.',
  'Var och en kunde ge flera svar. Då blir delarna tillsammans mer än en helhet.'
];
const FELHINT = ['Står det varje timme eller varje vecka? Vad betyder det?', 'Ett linjediagram binder ihop punkterna. Finns det någon tid mellan eleverna eller lagen?', 'Hur många svar kunde varje elev ge?'];
const VARDERA = [
  { data:'temperaturen ute varje timme under en förmiddag', ratt:'linjediagram, eftersom temperaturen förändras över tid', fel:['cirkeldiagram, eftersom alla timmar tillsammans blir en hel förmiddag','stapeldiagram, eftersom det står tal i tabellen'], varfor:'Temperaturen förändras från timme till timme. Timmarna är inga delar av en helhet, och att det står tal i tabellen säger inget om vilket diagram som passar.' },
  { data:'hur långt fem elever hoppade i längdhopp', ratt:'stapeldiagram, eftersom vi jämför hur långt olika elever hoppade', fel:['linjediagram, eftersom eleverna hoppade efter varandra','cirkeldiagram, eftersom alla hopp tillsammans blir en helhet'], varfor:'Vi jämför olika elever. Det finns ingen tid mellan eleverna, och längderna är inga delar av en helhet.' },
  { data:'hur 24 elever röstade på klassflaggans färg, när alla hade en röst', ratt:'cirkeldiagram, eftersom alla 24 röster är en helhet och var och en röstade en gång', fel:['linjediagram, eftersom färgerna står i en rad','cirkeldiagram, eftersom det är det finaste diagrammet'], varfor:'Alla röster är en helhet och varje elev finns med en gång. Att färgerna står i en rad betyder inte att det finns tid mellan dem, och hur fint ett diagram är är ingen motivering.' },
  { data:'hur många besökare skolbiblioteket hade varje månad under ett läsår', ratt:'linjediagram, eftersom antalet besökare förändras över tid', fel:['cirkeldiagram, eftersom alla månader tillsammans blir ett helt läsår','stapeldiagram, eftersom det står tal i tabellen'], varfor:'Antalet besökare förändras från månad till månad. Månaderna är inga delar av en helhet av besökare, och att det står tal säger inget om vilket diagram som passar.' }
];
const PASSAR = ['hur 24 elever röstade på klassflaggans färg, en röst var','hur ett dygn delas upp i sömn, skola och fritid','hur 25 elever tar sig till skolan, ett svar var','vilken frukt 20 elever valde, en frukt var'];
const PASSARINTE = [
  ['temperaturen varje timme under en dag', 'Temperaturen förändras över tid. Den passar i ett linjediagram.'],
  ['hur lång en solros var varje vecka', 'Längden förändras över tid. Den passar i ett linjediagram.'],
  ['vilka sporter 20 elever har provat, när de fick kryssa i alla', 'Varje elev kunde ge flera svar, så delarna blir mer än en helhet.'],
  ['hur långt fem elever hoppade i längdhopp', 'Längderna är inga delar av en helhet. De passar i ett stapeldiagram.']
];

const V = {
  /* Spår 1 */
  valjTyp(){ const typ = pick(Object.keys(DIA)), d = pick(DATA[typ]);
    return choiceQ({ instr:'Välj det diagram som passar bäst.', prompt:`Data: ${d}. Vilket diagram passar bäst?`, options:Object.values(DIA), answer:DIA[typ],
      hints:['Ställ tre frågor: Förändras något över tid? Jämför vi olika grupper? Är det delar av en helhet?', LEDTRAD[typ]],
      solution:`${SKAL[typ]} Därför passar ett ${DIA[typ]}.`,
      diagnose: raw => DIAFEL[raw] || 'Läs datan en gång till. Finns det tid i den, olika grupper eller delar av en helhet?' }); },
  motivera(){ const typ = pick(Object.keys(DIA)), d = pick(DATA[typ]);
    return choiceQ({ instr:'Välj den motivering som stämmer.', prompt:`Data: ${d}. Ett ${DIA[typ]} passar bäst. Varför?`, options:Object.values(SKAL), answer:SKAL[typ],
      hints:[`Vad visar ett ${DIA[typ]}?`, LEDTRAD[typ]],
      solution:`${SKAL[typ]} Det är just det som ett ${DIA[typ]} visar.`,
      diagnose: () => 'Läs datan en gång till. Finns det tid i den, olika grupper eller delar av en helhet?' }); },
  cirkelDel(){ const N = pick([24,32,40,48]), [a, b, ord] = pick([[1,2,'halva cirkeln'],[1,4,'en fjärdedel av cirkeln'],[1,8,'en åttondel av cirkeln'],[3,4,'tre fjärdedelar av cirkeln']]);
    const sport = pick(['fotboll','simning','dans','innebandy']), ans = N * a / b;
    const w = [[b, 'Det är antalet lika delar. Hur många elever är en del värd?']];
    if (a > 1) w.push([N / b, `Det är en fjärdedel. Hur många fjärdedelar är ${sport}?`], [N - ans, `Det är resten av cirkeln. Hur många valde ${sport}?`]);
    return numQ({ prompt:`${N} elever svarade på frågan om favoritsport. I cirkeldiagrammet är ${sport} ${ord}. Hur många elever valde ${sport}?`, answer:ans,
      figure:cirkelSvg([{namn:sport, n:a}, {namn:'andra sporter', n:b - a}], b, `Cirkeldiagram: favoritsport. ${cap(sport)} är ${ord}. Resten är andra sporter.`),
      hints:['Hur stor del av alla svar är det? Skriv delen som ett bråk.', `${cap(ord)} är ${a}/${b}. Räkna ${N} / ${b}${a > 1 ? ` och gånga sedan med ${a}` : ''}.`],
      solution: a === 1 ? `${N} / ${b} = ${ans}. ${ans} elever valde ${sport}.` : `${N} / ${b} = ${N / b}. ${N / b} · ${a} = ${ans}. ${ans} elever valde ${sport}.`,
      wrongs:w }); },
  linjeFel(){ const farger = ['blå','grön','gul','röd'], v = shuffle(pick(ROSTER));
    const fig = linjeSvg({ xs:farger, ymax:14, ystep:2, etikettVar:2, v, enhet:'Röster', beskr:`Ett linjediagram över klassflaggans färg. Punkterna för ${andList(farger.map((f, i) => `${f} ${v[i]}`))} är ihopbundna med en linje.` });
    const ratt = 'Nej. Linjen mellan färgerna betyder ingenting, för det finns ingen tid mellan dem.';
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:'24 elever röstade på klassflaggans färg. Någon ritade rösterna i ett linjediagram. Passar diagrammet till datan?', options:[ratt, 'Ja. Linjen visar hur rösterna förändras över tid.', 'Ja. Ett linjediagram passar till alla sorters data.'], answer:ratt, figure:fig,
      hints:['Förändras något över tid i den här datan?', 'Ett linjediagram binder ihop punkter i tidsordning. Vad står längs den vågräta axeln här?'],
      solution:'Färgerna är olika grupper, inte tidpunkter. Linjen mellan dem betyder ingenting. Ett stapeldiagram eller ett cirkeldiagram passar bättre.',
      diagnose: () => 'Titta på den vågräta axeln. Står det tider där, eller färger?' }); },

  /* Spår 2 */
  valjTabell(){ const typ = pick(Object.keys(DIA)), T = pick(TABELLDATA[typ])();
    return choiceQ({ instr:'Välj det diagram som passar bäst.', prompt:`${T.intro} Vilket diagram passar bäst?`, options:Object.values(DIA), answer:DIA[typ],
      figure:rutnat(T.kol, T.rader, `En tabell. ${T.kol[0]} och ${T.kol[1].toLowerCase()}: ${T.rader.map(r => `${r[0]} ${r[1]}`).join(', ')}.`),
      hints:['Titta på den vänstra kolumnen. Är det tider, olika grupper eller delar av en helhet?', LEDTRAD[typ]],
      solution:`${SKAL[typ]} Därför passar ett ${DIA[typ]}.`,
      diagnose: raw => DIAFEL[raw] || 'Titta på den vänstra kolumnen i tabellen. Vad står där?' }); },
  cirkel12(){ const N = pick([24,36,48,60]), per = N / 12, k = rnd(2, 6), cnt = k * per, satt = pick(['åker buss','cyklar','går']);
    return numQ({ prompt:`En cirkel är delad i 12 lika stora delar. ${N} elever har svarat på hur de tar sig till skolan. ${cnt} av dem ${satt}. Hur många av de 12 delarna ska de som ${satt} få?`, answer:k,
      figure:`<svg viewBox="0 0 300 190" role="img" aria-label="En tom cirkel med streck som delar den i 12 lika stora delar."><circle cx="150" cy="95" r="80" fill="none" stroke="currentColor" stroke-width="2.5"/>${range(0, 11, 1).map(i => { const a = -Math.PI / 2 + i * Math.PI / 6; return `<line x1="${(150 + 70 * Math.cos(a)).toFixed(1)}" y1="${(95 + 70 * Math.sin(a)).toFixed(1)}" x2="${(150 + 80 * Math.cos(a)).toFixed(1)}" y2="${(95 + 80 * Math.sin(a)).toFixed(1)}" stroke="currentColor" stroke-width="2"/>`; }).join('')}</svg>`,
      hints:['Hur många elever är en av de 12 delarna värd?', `En del är ${N} / 12 = ${per} elever. Hur många gånger ${per} är ${cnt}?`],
      solution:`En del är ${N} / 12 = ${per} elever. ${cnt} / ${per} = ${k}. De som ${satt} får ${k} delar.`,
      wrongs:[[cnt, `Det är antalet elever. Hur många delar blir det, om en del är ${per} elever?`],[per, `Det är hur många elever en del är värd. Hur många delar behövs för ${cnt} elever?`]] }); },
  tvaFragor(){ const [a, b] = shuffle(['fotboll','kull','hopprep','pingis']), stapel = Math.random() < 0.5;
    const q = stapel ? `Hur många fler valde ${a} än ${b}?` : `Hur stor del av klassen valde ${a}?`, ans = stapel ? 'stapeldiagram' : 'cirkeldiagram';
    return choiceQ({ instr:'Välj det diagram som passar bäst till frågan.', prompt:`30 elever valde en rastaktivitet var: fotboll, kull, hopprep eller pingis. Du vill svara på frågan ”${q}” Vilket diagram passar bäst?`, options:['stapeldiagram','cirkeldiagram','linjediagram'], answer:ans,
      hints:['Två diagram passar till datan. Vad vill frågan veta?', stapel ? 'Frågan jämför antal. I vilket diagram kan du läsa av antalet för varje aktivitet?' : 'Frågan handlar om en del av alla 30 elever. Vilket diagram visar delar av en helhet?'],
      solution: stapel ? 'Frågan jämför antal i två grupper. I ett stapeldiagram kan du läsa av antalet och jämföra staplarna.' : 'Frågan handlar om hur stor del av helheten, alla 30 elever. Det visar ett cirkeldiagram. Det går eftersom var och en valde en aktivitet.',
      diagnose: raw => raw === 'linjediagram' ? 'Finns det någon tid i datan?' : 'Det diagrammet passar till datan, men läs frågan igen. Vill den jämföra antal eller visa en del av alla?' }); },
  felVal(){ const F = pick(FELVAL), namn = pick(NAMN);
    return choiceQ({ instr:'Välj den förklaring som stämmer.', prompt:`${namn} ritade ett ${F.dia} över ${F.data}. Varför passar det inte?`, options:FELSKAL, answer:FELSKAL[F.svar],
      hints:['Ställ de tre frågorna om datan: tid, grupper eller delar av en helhet?', FELHINT[F.svar]],
      solution:FELSKAL[F.svar],
      diagnose: () => 'Läs datan en gång till. Förändras något över tid? Jämför vi grupper? Kunde någon ge flera svar?' }); },

  /* Spår 3 */
  kryssaAlla(){ const N = rnd(18, 28); let v; do { v = [1,2,3,4].map(() => rnd(Math.ceil(N / 3), N - 2)); } while (new Set(v).size < 4); v.sort((x, y) => y - x);
    const S = summa(v), ratt = `Nej. Kryssen blir ${S} tillsammans, fler än de ${N} eleverna. Delarna blir ingen helhet.`;
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`${N} elever fick frågan: ”Vilka av de här fyra rastaktiviteterna har du provat? Kryssa i alla som passar.” Det blev ${andList(v)} kryss. Kan svaren visas i ett cirkeldiagram?`, options:[ratt, 'Ja. Varje aktivitet blir en del av cirkeln.', 'Nej. Ett cirkeldiagram kan inte ha fyra delar.'], answer:ratt,
      hints:['Lägg ihop alla kryss. Hur många blir det jämfört med antalet elever?', `${v.join(' + ')} = ${S}. Ett cirkeldiagram visar delar av en helhet. Är ${S} kryss en helhet av ${N} elever?`],
      solution:`${v.join(' + ')} = ${S} kryss, men det är bara ${N} elever. Var och en kunde kryssa i flera rutor, så delarna blir tillsammans mer än en hel cirkel. Ett stapeldiagram passar bättre.`,
      diagnose: () => 'Lägg ihop kryssen. Blir det lika många som eleverna?' }); },
  vardera(){ const D = pick(VARDERA), [n1, n2, n3] = shuffle(NAMN).slice(0, 3), ratt = `${n1}: ${D.ratt}.`;
    return choiceQ({ instr:'Välj det val och den motivering som stämmer.', prompt:`Tre elever valde diagram till data om ${D.data}. Vems val och motivering stämmer?`, options:[ratt, `${n2}: ${D.fel[0]}.`, `${n3}: ${D.fel[1]}.`], answer:ratt,
      hints:['Läs varje motivering. Stämmer den med datan?', 'Ställ de tre frågorna: Förändras något över tid? Jämför vi olika grupper? Är det delar av en helhet där var och en gav ett svar?'],
      solution:`${n1} har rätt. ${D.varfor}`,
      diagnose: () => 'Läs motiveringen du valde. Stämmer den med datan, eller låter den bara rätt?' }); },
  grader(){ const N = pick([20,24,30,36,40,60]), k = rnd(2, Math.floor(N / 2)), g = 360 / N, ans = k * g, spel = pick(['schack','memory','kortspel','frågesport']);
    const w = [[k, 'Det är antalet elever. Hur många grader får varje elev?'],[g, `Det är en elevs del. Hur många grader får ${k} elever?`]];
    if (k * 100 % N === 0) w.push([k * 100 / N, 'Det är procent. En hel cirkel är inte 100 grader. Hur många grader är den?']);
    return numQ({ instr:'Skriv svaret som ett tal i grader.', prompt:`Du ritar ett cirkeldiagram med gradskiva. ${N} elever svarade på vilket spel de tycker bäst om. ${k} valde ${spel}. Hur många grader ska ${spel} få?`, answer:ans,
      hints:['Hur många grader är en hel cirkel?', `En hel cirkel är 360°. En elev får 360 / ${N} = ${g}°. Hur mycket får ${k} elever?`],
      solution:`360 / ${N} = ${g}° per elev. ${k} · ${g} = ${ans}°. ${cap(spel)} får ${ans}°.`,
      wrongs:w }); },
  passarInte(){ const [ratt, varfor] = pick(PASSARINTE), [p1, p2] = shuffle(PASSAR).slice(0, 2);
    return choiceQ({ instr:'Välj den data som inte passar.', prompt:'Vilken data passar INTE i ett cirkeldiagram?', options:[cap(ratt), cap(p1), cap(p2)], answer:cap(ratt),
      hints:['Ett cirkeldiagram visar delar av en helhet. Vilken data är ingen helhet?', 'Titta efter data som förändras över tid, där någon kan ge flera svar, eller där det inte finns någon helhet.'],
      solution:`${cap(ratt)} passar inte. ${varfor} De andra är delar av en helhet där var och en finns med en gång.`,
      diagnose: () => 'Den datan är delar av en helhet, så den passar. Leta efter data som förändras över tid eller där någon kan ge flera svar.' }); }
};

/* ---------- Del 2: Kan man lita på diagrammet? (matematik-ak6-granska-diagram) ---------- */
const MAN = ['jan','feb','mar','apr','maj','jun','jul','aug','sep','okt','nov','dec'];
const MANHEL = ['januari','februari','mars','april','maj','juni','juli','augusti','september','oktober','november','december'];
function ojamnaManader(){ let idx, g;
  do { idx = shuffle([...Array(12).keys()]).slice(0, 5).sort((a, b) => a - b); g = idx.slice(1).map((x, i) => x - idx[i]); } while (!g.includes(1) || Math.max(...g) < 3);
  return { idx, g }; }
function manaderFig(){ const { idx, g } = ojamnaManader(), xs = idx.map(i => MAN[i]), v = xs.map(() => rnd(10, 45));
  const fig = linjeSvg({ xs, ymax:50, ystep:10, etikettVar:10, v, enhet:'Lånade böcker', beskr:`Ett linjediagram med rubriken Lånade böcker. Månaderna ${andList(idx.map(i => MANHEL[i]))} står med lika långt avstånd. Den lodräta axeln börjar på 0 och går i steg om 10. Värden: ${v.join(', ')}.` });
  return { idx, g, fig }; }
const VILSELED = [
  { scen:'Elevrådet vill visa att fler elever cyklar till skolan i år än förra året.', enhet:'Elever som cyklar', kat:['förra året','i år'] },
  { scen:'Skolbiblioteket vill visa att fler böcker lånas i år än förra året.', enhet:'Lånade böcker', kat:['förra året','i år'] },
  { scen:'Klass 6B vill visa att de samlade mycket mer pant än klass 6A.', enhet:'Pantburkar', kat:['6A','6B'] }
];
function tvaStaplarSvg(v, kat, t1, t2, beskr){
  return `<svg viewBox="0 0 320 196" role="img" aria-label="${esc(beskr)}"><text x="4" y="14">Diagram 1</text><text x="168" y="14">Diagram 2</text>${staplar({ x0:42, x1:150, kat, v, ticks:t1, varden:true })}${staplar({ x0:206, x1:314, kat, v, ticks:t2, varden:true })}</svg>`;
}

const G = {
  /* Spår 1 */
  lasAxel(){ const y0 = pick([20,40,50,60,80]), kat = ['Lag A','Lag B','Lag C'], v = kat.map(() => y0 + rnd(1, 9)), ticks = range(y0, y0 + 10, 2);
    return numQ({ prompt:'Diagrammet visar hur många pantburkar tre lag samlade. Vilket tal börjar den lodräta axeln på?', answer:y0,
      figure:stapelSvg({ kat, v, ticks, enhet:'Pantburkar' }),
      hints:['Den lodräta axeln är linjen med talen till vänster. Vilket tal står längst ner?', 'Titta längst ner på axeln, där staplarna börjar.'],
      solution:`Axeln börjar på ${y0}, inte på 0. Då ser skillnaderna mellan staplarna större ut än de är.`,
      wrongs:[[0, 'Titta på det understa talet vid axeln. Står det 0 där?'],[y0 + 10, 'Det är det översta talet. Vilket tal står längst ner?']] }); },
  skillnadVarden(){ const y0 = pick([40,46,50,60,80]); let a, b; do { a = y0 + rnd(1, 8); b = y0 + rnd(2, 9); } while (b <= a);
    const kat = ['Lag A','Lag B'], d = b - a;
    return numQ({ prompt:'Diagrammet visar hur många pantburkar två lag samlade. Antalet står ovanför staplarna. Hur många fler burkar samlade lag B än lag A?', answer:d,
      figure:stapelSvg({ kat, v:[a, b], ticks:range(y0, y0 + 10, 2), enhet:'Pantburkar', varden:true }),
      hints:['Vilka tal står ovanför staplarna?', `Lag B: ${b}. Lag A: ${a}. Räkna ${b} − ${a}.`],
      solution:`${b} − ${a} = ${d}. Lag B samlade bara ${pl(d, 'burk', 'burkar')} mer, fast stapeln ser mycket högre ut. Det beror på att axeln börjar på ${y0}.`,
      wrongs:[[b, 'Det är lag B:s antal. Hur många fler än lag A är det?'],[a + b, 'Du lade ihop. Hur räknar du ut hur många fler?']] }); },
  vadFel(){ const typ = pick(['axel','steg','ok']), kat = ['6A','6B','6C']; let ticks, v;
    if (typ === 'axel') { const y0 = pick([40,50,60,80]); ticks = range(y0, y0 + 10, 2); v = kat.map(() => y0 + rnd(1, 9)); }
    else if (typ === 'steg') { ticks = [0,10,20,50,100]; v = shuffle([rnd(5, 18), rnd(25, 45), rnd(60, 95)]); }
    else { ticks = range(0, 50, 10); v = kat.map(() => rnd(10, 48)); }
    const A = 'Den lodräta axeln börjar inte på 0.', B = 'Stegen på axeln är olika stora.', C = 'Diagrammet ger en rättvis bild.';
    const ans = { axel:A, steg:B, ok:C }[typ];
    const sol = { axel:`Axeln börjar på ${ticks[0]}, inte på 0. Då ser skillnaderna större ut än de är.`, steg:'Talen på axeln är 0, 10, 20, 50 och 100. Stegen är olika stora, fast de ritas lika långa. Då ger staplarna en felaktig bild.', ok:'Axeln börjar på 0 och stegen är lika stora, 10 i taget. Diagrammet ger en rättvis bild.' }[typ];
    return choiceQ({ instr:'Välj det som stämmer om diagrammet.', prompt:'Diagrammet visar hur många böcker tre klasser lånade. Gå igenom checklistan. Vad stämmer?', options:[A, B, C], answer:ans,
      figure:stapelSvg({ kat, v, ticks, enhet:'Lånade böcker' }),
      hints:['Checklistan: Börjar axeln på 0? Är stegen på axeln lika stora?', 'Titta på talen längs den lodräta axeln. Vilket tal står längst ner, och hur mycket ökar talen för varje steg?'],
      solution:sol,
      diagnose: () => 'Läs talen på den lodräta axeln nerifrån och upp. Vilket är det första talet, och är stegen lika stora?' }); },
  serUtSom(){ const y0 = pick([40,50,60,80]), ka = rnd(1, 3), kb = rnd(2 * ka + 1, 9), a = y0 + ka, b = y0 + kb, d = b - a;
    const ratt = `Nej. Lag B samlade bara ${d} fler. Axeln börjar på ${y0}.`;
    return choiceQ({ instr:'Välj det som stämmer.', prompt:'Diagrammet visar hur många pantburkar två lag samlade. Samlade lag B mycket mer än lag A?', options:[ratt, 'Ja. Lag B samlade mer än dubbelt så många.', 'Ja. Lag B samlade tre gånger så många.'], answer:ratt,
      figure:stapelSvg({ kat:['Lag A','Lag B'], v:[a, b], ticks:range(y0, y0 + 10, 2), enhet:'Pantburkar', varden:true }),
      hints:['Läs talen ovanför staplarna. Var börjar axeln?', `Lag A: ${a}. Lag B: ${b}. Hur stor är skillnaden?`],
      solution:`${b} − ${a} = ${d}. Skillnaden är liten. Staplarna ser väldigt olika ut eftersom axeln börjar på ${y0} och inte på 0.`,
      diagnose: () => 'Titta på talen, inte på hur höga staplarna ser ut. Hur stor är skillnaden?' }); },

  /* Spår 2 */
  procentenheter(){ const v = shuffle([92,94,96,98]).slice(0, 3).sort((a, b) => a - b), d = v[2] - v[0];
    return numQ({ prompt:'Diagrammet visar hur många procent av eleverna som cyklar till skolan. Hur många procentenheter ökade det från 2024 till 2026?', answer:d,
      figure:stapelSvg({ kat:['2024','2025','2026'], v, ticks:range(90, 100, 2), enhet:'Procent som cyklar' }),
      hints:['Läs av staplarna för 2024 och 2026. Var börjar axeln, och hur stora är stegen?', 'Axeln börjar på 90 och varje linje är 2 procent. Läs av båda åren och räkna skillnaden.'],
      solution:`2024: ${v[0]} %. 2026: ${v[2]} %. ${v[2]} − ${v[0]} = ${d} procentenheter. Det ser ut som en stor ökning, men axeln börjar på 90.`,
      wrongs:[[v[2], 'Det är värdet för 2026. Hur mycket mer än 2024 är det?'],[v[2] - 90, 'Det är hur långt stapeln når över 90. Hur många procent var det 2024?']] }); },
  ojamnaSteg(){ const { fig } = manaderFig(), ratt = 'Månaderna står lika långt isär, fast det är olika lång tid mellan dem.';
    return choiceQ({ instr:'Välj det som gör diagrammet vilseledande.', prompt:'Linjediagrammet visar hur många böcker skolbiblioteket lånade ut. Vad gör diagrammet vilseledande?', options:[ratt, 'Den lodräta axeln börjar inte på 0.', 'Diagrammet saknar rubrik.'], answer:ratt, figure:fig,
      hints:['Titta på månaderna längs den vågräta axeln. Saknas det några?', 'Räkna hur många månader det är mellan månaderna som står bredvid varandra. Är det lika många överallt?'],
      solution:'Några månader saknas, men avståndet är lika stort överallt. Då ser förändringen mellan två månader med lång tid emellan ut att ha gått lika fort som mellan två månader i rad.',
      diagnose: () => 'Axeln börjar på 0 och diagrammet har en rubrik. Titta på månaderna. Är det lika lång tid mellan dem?' }); },
  lasSkillnad(){ const y0 = pick([40,50,60,80]), kat = ['Lag A','Lag B','Lag C'], v = shuffle([2,4,6,8,10]).slice(0, 3).map(x => y0 + x), mx = Math.max(...v), mn = Math.min(...v);
    return numQ({ prompt:'Diagrammet visar hur många pantburkar tre lag samlade. Hur stor är skillnaden mellan laget som samlade flest och laget som samlade minst?', answer:mx - mn,
      figure:stapelSvg({ kat, v, ticks:range(y0, y0 + 12, 2), enhet:'Pantburkar' }),
      hints:['Läs av staplarna. Var börjar axeln, och hur stora är stegen?', `Axeln börjar på ${y0} och varje linje är 2 burkar. Läs av den högsta och den lägsta stapeln.`],
      solution:`Flest: ${mx}. Minst: ${mn}. ${mx} − ${mn} = ${mx - mn} burkar. Staplarna ser mycket olika ut, men axeln börjar på ${y0}.`,
      wrongs:[[mx, 'Det är det största värdet. Hur stor är skillnaden till det minsta?'],[mx - y0, 'Det är hur långt den högsta stapeln når över axelns början. Läs av båda staplarna.']] }); },
  omRita(){ const y0 = pick([46,50,60,80]), a = y0 + rnd(1, 3), b = a + rnd(3, 5);
    const ratt = 'Staplarna blir nästan lika höga.';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:'Du ritar om diagrammet så att den lodräta axeln börjar på 0. Hur ser staplarna för lag A och lag B ut då?', options:[ratt, 'Lag B:s stapel blir mer än dubbelt så hög.', 'Lag A:s stapel blir högre än lag B:s.'], answer:ratt,
      figure:stapelSvg({ kat:['Lag A','Lag B'], v:[a, b], ticks:range(y0, y0 + 10, 2), enhet:'Pantburkar', varden:true }),
      hints:['Läs talen ovanför staplarna. Hur stor är skillnaden jämfört med talen?', `${a} och ${b} skiljer bara ${b - a}. Hur höga blir staplarna om båda börjar på 0?`],
      solution:`Lag A samlade ${a} och lag B ${b}. Skillnaden ${b - a} är liten jämfört med talen. Med en axel som börjar på 0 blir staplarna nästan lika höga.`,
      diagnose: () => 'Talen ändras inte när du ritar om, bara axeln. Hur stor är skillnaden jämfört med hela talet?' }); },

  /* Spår 3 */
  serUtGanger(){ const y0 = pick([40,50,60,80]); let k, m; do { k = rnd(2, 4); m = rnd(2, 3); } while (k * m > 12);
    const a = y0 + k, b = y0 + m * k;
    return numQ({ prompt:'Antalet pantburkar står ovanför staplarna. Hur många gånger så hög som lag A:s stapel ser lag B:s stapel ut?', answer:m,
      figure:stapelSvg({ kat:['Lag A','Lag B'], v:[a, b], ticks:range(y0, y0 + 14, 2), enhet:'Pantburkar', varden:true }),
      hints:['Staplarna börjar inte på 0. Var börjar de?', `Lag A:s stapel går från ${y0} till ${a}, alltså ${k} burkar hög. Hur hög är lag B:s stapel?`],
      solution:`Lag A: ${a} − ${y0} = ${k}. Lag B: ${b} − ${y0} = ${m * k}. ${m * k} / ${k} = ${m}. Stapeln ser ${m} gånger så hög ut, men lag B samlade bara ${b - a} fler än lag A.`,
      wrongs:[[1, 'Talen är nästan lika stora, men staplarna ser inte ut så. Hur långt når varje stapel över axelns början?'],[b - a, 'Det är skillnaden i burkar. Hur många gånger så hög ser stapeln ut?']] }); },
  varfor(){ const S = pick(VILSELED), y0 = pick([40,50,60,80]), a = y0 + rnd(1, 3), b = a + rnd(3, 6);
    const ratt = 'Att skillnaden är mycket större än den är.';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${S.scen} I deras diagram börjar axeln på ${y0} och inte på 0. Vad vill diagrammet få oss att tro?`, options:[ratt, 'Att skillnaden är mindre än den är.', 'Att talen är exakta.'], answer:ratt,
      figure:stapelSvg({ kat:S.kat, v:[a, b], ticks:range(y0, y0 + 10, 2), enhet:S.enhet, varden:true }),
      hints:['Hur ser skillnaden ut i diagrammet, och hur stor är den i talen?', `Skillnaden är ${b} − ${a} = ${b - a}. Ser den större eller mindre ut än så?`],
      solution:`Skillnaden är bara ${b - a}, men eftersom axeln börjar på ${y0} ser den stor ut. Den som gör diagrammet vill visa en stor förändring. Därför ska man alltid läsa skalan.`,
      diagnose: () => 'Jämför hur höga staplarna ser ut med talen ovanför dem. Ser skillnaden större eller mindre ut än den är?' }); },
  manaderEmellan(){ const { idx, g, fig } = manaderFig(), i = g.findIndex(x => x >= 3), m1 = MANHEL[idx[i]], m2 = MANHEL[idx[i + 1]], ans = g[i];
    const j = g.indexOf(1), a1 = MANHEL[idx[j]], a2 = MANHEL[idx[j + 1]];
    return numQ({ prompt:`I diagrammet står ${m1} och ${m2} bredvid varandra, lika långt isär som ${a1} och ${a2}. Hur många månader är det från ${m1} till ${m2}?`, answer:ans, figure:fig,
      hints:[`Vilka månader kommer mellan ${m1} och ${m2}?`, `Räkna månad för månad från ${m1} till ${m2}.`],
      solution:`Från ${m1} till ${m2} är det ${ans} månader, men från ${a1} till ${a2} bara en. Ändå står de lika långt isär. Därför ger diagrammet en felaktig bild av hur fort antalet ändras.`,
      wrongs:[[1, 'Månaderna står bredvid varandra i diagrammet, men vilka månader saknas emellan?']] }); },
  tvaDiagram(){ const y0 = pick([40,50,60]), a = y0 + rnd(2, 4), b = a + rnd(3, 5), kat = ['A','B'], noll = range(0, 100, 20), skev = range(y0, y0 + 10, 2), vanster = Math.random() < 0.5;
    const [t1, t2] = vanster ? [skev, noll] : [noll, skev], sk = vanster ? 'Diagram 1' : 'Diagram 2';
    const ratt = 'Diagrammen visar samma tal. Bara skalan är olika.';
    return choiceQ({ instr:'Välj det påstående som stämmer.', prompt:`Båda diagrammen visar hur många burkar lag A och lag B samlade. I ${sk} börjar axeln på ${y0}. Vilket påstående stämmer?`, options:[ratt, 'Diagrammen visar olika tal.', `${sk} är rättvisast, eftersom skillnaden syns tydligast där.`], answer:ratt,
      figure:tvaStaplarSvg([a, b], kat, t1, t2, `Två stapeldiagram över lag A ${a} och lag B ${b}. I ${sk} börjar axeln på ${y0}. I det andra börjar axeln på 0.`),
      hints:['Läs talen ovanför staplarna i båda diagrammen. Är de samma?', 'Titta på skalan i båda diagrammen. Var börjar axeln?'],
      solution:`Båda diagrammen visar ${a} och ${b}. I ${sk} börjar axeln på ${y0}, så skillnaden ser stor ut. Diagrammet där axeln börjar på 0 ger den rättvisa bilden.`,
      diagnose: () => 'Jämför talen ovanför staplarna. Och var börjar axeln i varje diagram?' }); }
};

/* ---------- Del 3: Räkna möjligheter med tabell (matematik-ak6-rakna-mojligheter-med-tabell) ---------- */
const MYNT = { namn:'ett mynt', verb:'kastar', ut:['F','B'], rub:'Mynt' };
const TARN = { namn:'en tärning', verb:'slår', ut:['1','2','3','4','5','6'], rub:'Tärning' };
const SNURRA = n => { const ut = 'ABCD'.slice(0, n).split(''); return { namn:`en snurra med ${n === 3 ? "tre" : "fyra"} lika fält (${andList(ut)})`, verb:'snurrar', ut, rub:'Snurra' }; };
const SNURRA12 = { namn:'en snurra med två lika fält (1 och 2)', verb:'snurrar', ut:['1','2'], rub:'Snurra 2' };
const PAR = () => pick([[MYNT, TARN], [SNURRA(3), TARN], [{ ...SNURRA(4), rub:'Snurra 1' }, SNURRA12], [{ ...SNURRA(3), rub:'Snurra 1' }, SNURRA12], [SNURRA(4), TARN]]);

const best = X => ({ Mynt:"myntet", "Tärning":"tärningen", Snurra:"snurran" })[X.rub] || X.rub.toLowerCase();
const harMynt = (A, B) => (A === MYNT || B === MYNT) ? ' F är framsida och B är baksida.' : '';
function utfallSvg(A, B, cell, extra){
  const rad = A.ut, kol = B.ut, H = 30, W0 = A.rub.length + B.rub.length > 14 ? 134 : 110, W = (296 - W0) / kol.length, h = H * (rad.length + 1) + 4;
  let t = `<rect x="2" y="2" width="296" height="${h - 4}" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
  t += `<text x="8" y="21" font-size="12" font-weight="bold">${esc(A.rub)} / ${esc(B.rub.toLowerCase())}</text>`;
  kol.forEach((k, j) => { const x = 2 + W0 + W * j;
    t += `<line x1="${x.toFixed(1)}" y1="2" x2="${x.toFixed(1)}" y2="${h - 2}" stroke="currentColor" stroke-width="1"/><text x="${(x + W / 2).toFixed(1)}" y="22" text-anchor="middle" font-weight="bold">${esc(k)}</text>`; });
  rad.forEach((r, i) => { const y = 2 + H * (i + 1);
    t += `<line x1="2" y1="${y}" x2="298" y2="${y}" stroke="currentColor" stroke-width="1"/><text x="12" y="${y + 20}" font-weight="bold">${esc(r)}</text>`;
    kol.forEach((k, j) => { const s = cell ? cell(i, j) : ''; if (s) t += `<text x="${(2 + W0 + W * j + W / 2).toFixed(1)}" y="${y + 20}" text-anchor="middle"${s === '?' ? ' font-weight="bold"' : ''}>${esc(s)}</text>`; }); });
  const label = `En tabell. ${A.rub} i raderna: ${andList(rad)}. ${B.rub} i kolumnerna: ${andList(kol)}. ${extra}`;
  return `<svg viewBox="0 0 300 ${h}" role="img" aria-label="${esc(label)}">${t}</svg>`;
}
const SAK = [
  () => ({ t:'kastar ett mynt', n:2 }),
  () => ({ t:'slår en tärning', n:6 }),
  () => { const n = rnd(3, 5); return { t:`snurrar en snurra med ${n} lika fält`, n }; },
  () => { const n = rnd(3, 5); return { t:`drar en kula ur en påse med ${n} kulor i olika färger`, n }; }
];
const T1 = { ...TARN, rub:'Tärning 1', namn:'två tärningar' }, T2 = { ...TARN, rub:'Tärning 2' };
const SN3 = SNURRA(3);
const VILLKOR = [
  [MYNT, TARN, 'framsida och ett jämnt tal', (x, y) => x === 'F' && +y % 2 === 0],
  [MYNT, TARN, 'baksida och ett tal större än 4', (x, y) => x === 'B' && +y > 4],
  [MYNT, TARN, 'ett tal mindre än 3', (x, y) => +y < 3],
  [SN3, TARN, 'bokstaven A och ett udda tal', (x, y) => x === 'A' && +y % 2 === 1],
  [SN3, TARN, 'B eller C och en sexa', (x, y) => x !== 'A' && +y === 6],
  [T1, T2, 'samma tal på båda tärningarna', (x, y) => x === y],
  [T1, T2, 'summan 4', (x, y) => +x + +y === 4],
  [T1, T2, 'två jämna tal', (x, y) => +x % 2 === 0 && +y % 2 === 0]
];
const raknaPar = (A, B, f) => { let n = 0; A.ut.forEach(x => B.ut.forEach(y => { if (f(x, y)) n++; })); return n; };

const T = {
  /* Spår 1 */
  fyllRuta(){ const [A, B] = PAR(), r = rnd(0, A.ut.length - 1), c = rnd(0, B.ut.length - 1), ex = (r === 0 && c === 0) ? [A.ut.length - 1, B.ut.length - 1] : [0, 0];
    const ratt = A.ut[r] + B.ut[c], annanKol = A.ut[r] + B.ut[(c + 1) % B.ut.length], annan = A.ut[(r + 1) % A.ut.length] + B.ut[c], exT = A.ut[ex[0]] + B.ut[ex[1]];
    return choiceQ({ instr:'Välj det som ska stå i rutan.', prompt:`Du ${A.verb} ${A.namn} och ${B.verb} ${B.namn}.${harMynt(A, B)} Vad ska stå i rutan med frågetecknet?`, options:[ratt, annanKol, annan], answer:ratt,
      figure:utfallSvg(A, B, (i, j) => i === r && j === c ? '?' : (i === ex[0] && j === ex[1] ? exT : ''), `Rutan i raden ${A.ut[r]} och kolumnen ${B.ut[c]} har ett frågetecken. Rutan i raden ${A.ut[ex[0]]} och kolumnen ${B.ut[ex[1]]} är ifylld med ${exT}.`),
      hints:['I vilken rad och vilken kolumn står frågetecknet?', `Raden är ${A.ut[r]} och kolumnen är ${B.ut[c]}. Skriv radens utfall först, som i rutan ${exT}.`],
      solution:`Frågetecknet står där raden ${A.ut[r]} och kolumnen ${B.ut[c]} möts. Där ska det stå ${ratt}.`,
      diagnose: () => 'Följ raden åt vänster och kolumnen uppåt. Vad står där? Skriv dem i samma ordning som i den ifyllda rutan.' }); },
  antalRutor(){ const [A, B] = PAR(), r = A.ut.length, c = B.ut.length;
    return numQ({ prompt:`Du ${A.verb} ${A.namn} och ${B.verb} ${B.namn}. Hur många möjliga utfall finns det?`, answer:r * c,
      figure:utfallSvg(A, B, null, 'Rutorna är tomma.'),
      hints:['Varje ruta är ett möjligt utfall. Hur många rader och kolumner har tabellen?', `Det är ${r} rader och ${c} kolumner. Räkna ${r} · ${c}.`],
      solution:`${r} rader · ${c} kolumner = ${r * c} rutor. Det finns ${r * c} möjliga utfall.`,
      wrongs:[[r + c, 'Du lade ihop rader och kolumner. Räkna rutorna. Hur många blir det?']] }); },
  raknaMed(){ const [A, B] = PAR(), rad = Math.random() < 0.5, r = A.ut.length, c = B.ut.length, sym = rad ? pick(A.ut) : pick(B.ut), ans = rad ? c : r;
    return numQ({ prompt:`Du ${A.verb} ${A.namn} och ${B.verb} ${B.namn}.${harMynt(A, B)} Hur många av utfallen innehåller ${sym}?`, answer:ans,
      figure:utfallSvg(A, B, (i, j) => A.ut[i] + B.ut[j], 'Alla rutor är ifyllda.'),
      hints:[`Var i tabellen står alla utfall med ${sym}?`, rad ? `Alla utfall med ${sym} står i raden ${sym}. Räkna rutorna i den raden.` : `Alla utfall med ${sym} står i kolumnen ${sym}. Räkna rutorna i den kolumnen.`],
      solution: rad ? `Raden ${sym} har ${c} rutor: ${B.ut.map(y => sym + y).join(', ')}. Det är ${c} utfall.` : `Kolumnen ${sym} har ${r} rutor: ${A.ut.map(x => x + sym).join(', ')}. Det är ${r} utfall.`,
      wrongs:[[r * c, 'Det är alla utfall. Hur många av dem innehåller ' + sym + '?'],[1, `Det finns fler än ett utfall med ${sym}. Titta på hela ${rad ? 'raden' : 'kolumnen'}.`]] }); },
  utrakning(){ const [A, B] = PAR(), r = A.ut.length, c = B.ut.length;
    return choiceQ({ instr:'Välj den uträkning som ger antalet utfall.', prompt:`Du ${A.verb} ${A.namn} och ${B.verb} ${B.namn}. Vilken uträkning ger antalet möjliga utfall?`, options:[`${r} · ${c}`, `${r} + ${c}`, `${r} · ${r}`], answer:`${r} · ${c}`,
      figure:utfallSvg(A, B, null, 'Rutorna är tomma.'),
      hints:['Hur många rutor har tabellen? Varje ruta är ett utfall.', `Det är ${r} rader med ${c} rutor i varje. Hur räknar du ut antalet rutor?`],
      solution:`${r} rader med ${c} rutor i varje: ${r} · ${c} = ${r * c} möjliga utfall.`,
      diagnose: () => 'Räkna rutorna i tabellen. Vilken uträkning ger det antalet?' }); },

  /* Spår 2 */
  antalUtfall(){ const [i, j] = shuffle([0,1,2,3]).slice(0, 2), a = SAK[i](), b = SAK[j](), ans = a.n * b.n;
    return numQ({ prompt:`Du ${a.t} och ${b.t}. Hur många möjliga utfall finns det?`, answer:ans,
      hints:['Tänk dig en tabell. Vad står i raderna, och vad står i kolumnerna?', `Raderna blir ${a.n} och kolumnerna ${b.n}. Varje ruta är ett utfall.`],
      solution:`${a.n} · ${b.n} = ${ans} möjliga utfall.`,
      wrongs:[[a.n + b.n, 'Du lade ihop. Varje utfall för den ena kan kombineras med alla utfall för den andra. Hur många rutor blir det?']] }); },
  villkor(){ const [A, B, txt, f] = pick(VILLKOR), ans = raknaPar(A, B, f), tva = A === T1;
    return numQ({ prompt:`Du ${tva ? 'slår två tärningar' : `${A.verb} ${A.namn} och ${B.verb} ${B.namn}`}.${harMynt(A, B)} Hur många av utfallen har ${txt}?`, answer:ans,
      figure:utfallSvg(A, B, null, 'Rutorna är tomma.'),
      hints:['Fyll i tabellen i tanken, eller på ett papper. Vilka rutor passar?', `Gå igenom raderna en i taget och räkna rutorna som har ${txt}.`],
      solution:`De här utfallen har ${txt}: ${(() => { const l = []; A.ut.forEach(x => B.ut.forEach(y => { if (f(x, y)) l.push(tva ? `${x} och ${y}` : x + y); })); return l.join(', '); })()}. Det är ${ans} utfall.`,
      wrongs:[[A.ut.length * B.ut.length, 'Det är alla utfall. Hur många av dem passar?']] }); },
  pastaende(){ const namn = pick(NAMN), tvaMynt = Math.random() < 0.5;
    if (tvaMynt) { const ratt = 'Nej. Det finns 4 utfall: FF, FB, BF och BB.';
      return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`${namn} säger: ”Två mynt kan bara ge 3 utfall: två framsidor, två baksidor eller en av varje.” Stämmer det?`, options:[ratt, 'Ja. Det finns 3 utfall.', 'Nej. Det finns 2 utfall.'], answer:ratt,
        hints:['Tänk dig att mynten har olika färg. Är framsida på det första och baksida på det andra samma sak som tvärtom?', 'Gör en tabell med mynt 1 i raderna och mynt 2 i kolumnerna. Hur många rutor blir det?'],
        solution:`Med mynt 1 i raderna och mynt 2 i kolumnerna blir det 2 · 2 = 4 rutor: FF, FB, BF och BB. ”En av varje” är två olika utfall, FB och BF.`,
        diagnose: () => 'Gör en tabell med de två mynten. Hur många rutor blir det?' }); }
    const [A, B] = PAR(), r = A.ut.length, c = B.ut.length, ratt = `Nej. Det finns ${r} · ${c} = ${r * c} utfall.`;
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`${namn} ska ${A.verb.replace(/r$/, '')} ${A.namn} och ${B.verb.replace(/r$/, '')} ${B.namn}. ${namn} säger: ”Det finns ${r} + ${c} = ${r + c} möjliga utfall.” Stämmer det?`, options:[ratt, `Ja. Det finns ${r + c} utfall.`, `Nej. Det finns ${Math.max(r, c)} utfall.`], answer:ratt,
      hints:[`Hur många utfall för ${best(B)} kan kombineras med ${A.ut[0]}?`, `Gör en tabell med ${r} rader och ${c} kolumner. Hur många rutor blir det?`],
      solution:`Varje utfall för den ena kan kombineras med alla utfall för den andra. Det blir ${r} rader · ${c} kolumner = ${r * c} utfall, inte ${r + c}.`,
      diagnose: () => 'Gör en tabell. Hur många rutor blir det?' }); },
  summaSnurror(){ const A = { namn:'', ut:['1','2','3'], rub:'Snurra 1' }, B = { namn:'', ut:['1','2','3','4'], rub:'Snurra 2' }, s = rnd(3, 6), ans = raknaPar(A, B, (x, y) => +x + +y === s);
    const lista = []; A.ut.forEach(x => B.ut.forEach(y => { if (+x + +y === s) lista.push(`${x} + ${y}`); }));
    return numQ({ prompt:`Snurra 1 har fälten 1, 2 och 3. Snurra 2 har fälten 1, 2, 3 och 4. Du snurrar båda och lägger ihop talen. Hur många av utfallen ger summan ${s}?`, answer:ans,
      figure:utfallSvg(A, B, null, 'Rutorna är tomma.'),
      hints:['Skriv summan i varje ruta i tanken. I vilka rutor blir det ' + s + '?', `Gå igenom raderna: om snurra 1 visar 1, vad måste snurra 2 visa för att summan ska bli ${s}?`],
      solution:`Summan blir ${s} i de här rutorna: ${lista.join(', ')}. Det är ${ans} utfall av 12.`,
      wrongs:[[12, 'Det är alla utfall. Hur många av dem ger summan ' + s + '?'],[1, `Det finns fler än ett sätt att få summan ${s}. Prova varje rad.`]] }); },

  /* Spår 3 */
  skillnad(){ const k = rnd(0, 5), ans = k === 0 ? 6 : 2 * (6 - k);
    return numQ({ prompt:`Du slår två tärningar och räknar skillnaden mellan det största och det minsta talet. Hur många av de 36 utfallen ger skillnaden ${k}?`, answer:ans,
      figure:utfallSvg(T1, T2, null, 'Rutorna är tomma.'),
      hints:['Skriv skillnaden i varje ruta i tanken. Finns det ett mönster?', k === 0 ? 'Skillnaden 0 betyder samma tal på båda. Var i tabellen står de rutorna?' : `Skillnaden ${k} får du till exempel med 1 och ${1 + k}. Glöm inte att tärning 1 kan visa det största talet, men också tärning 2.`],
      solution: k === 0 ? 'Skillnaden 0 får du när båda visar samma tal: 1 och 1, 2 och 2, och så vidare. Det är 6 rutor, längs diagonalen i tabellen.' : `Skillnaden ${k} får du på ${6 - k} sätt när tärning 1 är störst och på ${6 - k} sätt när tärning 2 är störst. ${6 - k} + ${6 - k} = ${ans} utfall.`,
      wrongs: k === 0 ? [[1, 'Det finns fler sätt att få samma tal på båda. Hur många?']] : [[6 - k, 'Du har räknat när den ena tärningen är störst. Kan den andra också vara störst?']] }); },
  varforGanger(){ const [A, B] = PAR(), r = A.ut.length, c = B.ut.length, ratt = `Varje utfall för ${best(A)} kan kombineras med alla ${c} utfall för ${best(B)}.`;
    return choiceQ({ instr:'Välj den förklaring som stämmer.', prompt:`Du ${A.verb} ${A.namn} och ${B.verb} ${B.namn}. Antalet utfall är ${r} · ${c} = ${r * c}. Varför blir det gånger och inte plus?`, options:[ratt, `Det blir alltid gånger när man räknar utfall, oavsett vad det är.`, `${r} + ${c} blir för litet, så man väljer gånger i stället.`], answer:ratt,
      hints:[`Hur många utfall finns det som börjar med ${A.ut[0]}?`, `${A.ut[0]} kan kombineras med ${c} utfall. Det gäller för alla ${r} utfallen i raderna.`],
      solution:`Varje rad i tabellen har ${c} rutor, och det finns ${r} rader. Det blir ${r} grupper med ${c} i varje, alltså ${r} · ${c} = ${r * c}.`,
      diagnose: () => 'Titta på en rad i tabellen. Hur många rutor har den, och hur många rader finns det?' }); },
  baklanges(){ const n = rnd(3, 8), tot = 6 * n;
    return numQ({ prompt:`Du slår en tärning och snurrar en snurra med lika stora fält. Tabellen över alla utfall har ${tot} rutor. Hur många fält har snurran?`, answer:n,
      hints:['Hur räknar du ut antalet rutor i en tabell?', `Tärningen ger 6 rader. 6 · ? = ${tot}.`],
      solution:`Tärningen har 6 utfall. 6 · ${n} = ${tot}. Snurran har ${n} fält. Det kan också räknas som ${tot} / 6 = ${n}.`,
      wrongs:[[tot - 6, `Du drog bort 6. Vilket tal gånger 6 blir ${tot}?`]] }); },
  treSaker(){ const s = rnd(3, 5), p = rnd(3, 4), ans = 2 * 6 * s;
    return numQ({ prompt:`Du kastar ett mynt, slår en tärning och snurrar en snurra med ${s} lika fält. Hur många möjliga utfall finns det?`, answer:ans,
      hints:['Börja med myntet och tärningen. Hur många utfall blir det?', `Mynt och tärning: 2 · 6 = 12. Varje sådant utfall kan kombineras med ${s} fält på snurran.`],
      solution:`2 · 6 · ${s} = ${ans} möjliga utfall.`,
      wrongs:[[2 + 6 + s, 'Du lade ihop. Hur många fält kan varje utfall för mynt och tärning kombineras med?'],[12, 'Du har inte räknat med snurran. Hur många fält kan varje utfall kombineras med?']] }); }
};

/* ---------- Del 4: Chansen som bråk (matematik-ak6-sannolikhet-brak) ---------- */
const TARNHAND = [['en femma',1],['en sexa',1],['ett tal större än 4',2],['en etta eller en tvåa',2],['ett jämnt tal',3],['ett udda tal',3]];
const TARNBRAK = [['ett jämnt tal',3],['ett udda tal',3],['ett tal större än 4',2],['ett tal mindre än 3',2],['en femma',1],['ett tal större än 2',4],['ett tal som inte är en sexa',5],['en trea eller en fyra',2]];
const STOR = [[3,4],[5,8],[4,6],[7,10],[5,6],[2,3]], LITEN = [[1,4],[2,8],[1,6],[3,10],[2,6],[1,5],[2,5],[1,8]];
const SUMMOR = s => 6 - Math.abs(s - 7);
const RATTVIS = [[6,7,8],[2,3,4,5],[7],[3,5,7,9,11],[2,4,6,8,10,12],[5,6,7,8,9],[10,11,12]];

const B = {
  /* Spår 1 */
  hjul(){ const n = pick([4,5,6,8,10]); let k; do { k = rnd(1, n - 1); } while (gcd(k, n) !== 1);
    return fracQ({ instr:BRAK_INSTR, prompt:'Du snurrar lyckohjulet. Hur stor är sannolikheten att pilen stannar på ett skuggat fält?', answer:{ n:k, d:n }, figure:hjulSvg(n, k),
      hints:['Hur många delar finns det, och hur många av dem är skuggade?', `Det finns ${n} delar. Räkna de skuggade. Skriv skuggade / alla.`],
      solution:`${k} av ${n} delar är skuggad${k === 1 ? "" : "e"}. Sannolikheten är ${k}/${n}.` }); },
  tarningVal(){ const [ev, g] = pick(TARNHAND), ratt = `${g}/6`, opt = [ratt];
    for (const x of [`${6 - g}/6`, `6/${g}`, `${g}/${6 - g}`, '1/2']) if (!opt.includes(x) && opt.length < 3) opt.push(x);
    return choiceQ({ instr:'Välj det bråk som visar sannolikheten.', prompt:`Du slår en tärning. Vilket bråk visar sannolikheten att få ${ev}?`, options:opt, answer:ratt,
      hints:['Hur många möjliga utfall har en tärning? Det står under bråkstrecket.', `Räkna hur många av talen 1–6 som är ${ev}. Det står över bråkstrecket.`],
      solution:`En tärning har 6 möjliga utfall. ${g === 1 ? 'Ett av dem är gynnsamt' : g === 2 ? 'Två av dem är gynnsamma' : 'Tre av dem är gynnsamma'}. Sannolikheten är ${g}/6${g > 1 ? `, som kan förkortas till ${fracStr(g, 6)}` : ''}.`,
      diagnose: () => 'Under bråkstrecket står alla möjliga utfall. Över står de gynnsamma. Stämmer det i bråket du valde?' }); },
  namnare(){ const r = rnd(3, 7), b = rnd(3, 7), f = pick(['röd','blå']), [f1, f2] = f === 'röd' ? ['röd','blå'] : ['blå','röd'], n1 = f === 'röd' ? r : b, n2 = f === 'röd' ? b : r;
    return numQ({ prompt:`En påse har ${kulor(n1, f1)} och ${kulor(n2, f2)}. Du drar en kula utan att titta. Hur många möjliga utfall finns det? Det talet står under bråkstrecket.`, answer:r + b,
      hints:['Varje kula är ett möjligt utfall. Hur många kulor finns det?', `Lägg ihop alla kulor: ${n1} + ${n2}.`],
      solution:`${n1} + ${n2} = ${r + b}. Det finns ${r + b} möjliga utfall. Sannolikheten för ${f1} är ${n1}/${r + b}.`,
      wrongs:[[2, 'Det finns två färger, men hur många kulor kan du dra?'],[n1, `Det är de ${FARG[f1][1]} kulorna. Hur många kulor finns det sammanlagt?`]] }); },
  jamforHjul(){ const big = pick(STOR); let s1, s2; do { [s1, s2] = shuffle(LITEN).slice(0, 2); } while (s1[0] * s2[1] === s2[0] * s1[1]);
    const txt = ([k, n]) => `Hjul med ${n} lika delar, ${k} skuggad${k === 1 ? "" : "e"}`, ratt = txt(big);
    return choiceQ({ instr:'Välj hjulet med störst chans.', prompt:'Vilket lyckohjul ger störst chans att pilen stannar på skuggat?', options:[ratt, txt(s1), txt(s2)], answer:ratt,
      hints:['Är mer eller mindre än hälften skuggat i varje hjul?', 'Jämför de skuggade delarna med hälften av alla delar. Bara ett hjul har mer än hälften skuggat.'],
      solution:`${big[0]} av ${big[1]} är mer än hälften. I de andra hjulen är högst hälften skuggat. Därför är chansen störst i hjulet med ${big[1]} delar och ${big[0]} skuggade.`,
      diagnose: () => 'Är mer än hälften av delarna skuggade i hjulet du valde?' }); },

  /* Spår 2 */
  pase(){ const c = { 'röd':rnd(1, 6), 'blå':rnd(1, 6), 'grön':rnd(1, 6) }, tot = c['röd'] + c['blå'] + c['grön'], f = pick(Object.keys(c)), inte = Math.random() < 0.35;
    const g = inte ? tot - c[f] : c[f], txt = inte ? `inte ${FARG[f][0]}` : FARG[f][0];
    return fracQ({ instr:BRAK_INSTR, prompt:`En påse har ${kulor(c['röd'], 'röd')}, ${kulor(c['blå'], 'blå')} och ${kulor(c['grön'], 'grön')}. Du drar en kula utan att titta. Vad är sannolikheten att den ${inte ? "inte är " + FARG[f][0] : "är " + FARG[f][0]}?`, answer:{ n:g / gcd(g, tot), d:tot / gcd(g, tot) },
      hints:['Hur många kulor finns det sammanlagt? Hur många av dem är gynnsamma?', inte ? `Gynnsamma är alla kulor som inte är ${FARG[f][1]}: ${tot} − ${c[f]} = ${g}.` : `Det finns ${tot} kulor. ${c[f]} av dem är ${c[f] === 1 ? FARG[f][0] : FARG[f][1]}.`],
      solution:`Möjliga utfall: ${tot}. Gynnsamma: ${g}. Sannolikheten är ${g}/${tot}${gcd(g, tot) > 1 ? ` = ${fracStr(g, tot)}` : ''}.` }); },
  tarningBrak(){ const [ev, g] = pick(TARNBRAK);
    return fracQ({ instr:BRAK_INSTR, prompt:`Du slår en tärning. Vad är sannolikheten att få ${ev}?`, answer:{ n:g / gcd(g, 6), d:6 / gcd(g, 6) },
      hints:['Hur många möjliga utfall har en tärning, och hur många av dem är gynnsamma?', `Räkna vilka av talen 1, 2, 3, 4, 5 och 6 som passar. Skriv antalet / 6 och förkorta.`],
      solution:`${g} av 6 utfall är gynnsamma. ${g}/6${gcd(g, 6) > 1 ? ` = ${fracStr(g, 6)}` : ''}.` }); },
  vantas(){ const n = pick([4,5,8,10]); let k; do { k = rnd(1, n - 1); } while (gcd(k, n) !== 1); const m = rnd(3, Math.floor(60 / n)), N = n * m, ans = k * m;
    const w = [[k, `Det är antalet skuggade delar. Ungefär hur många gånger av ${N} kan ni vänta er skuggat?`]]; if (m !== ans) w.push([m, `Det är en del av ${N}. Hur många skuggade delar finns det?`]);
    return numQ({ prompt:`Sannolikheten för skuggat är ${k}/${n}. Ni snurrar hjulet ${N} gånger. Ungefär hur många gånger kan ni vänta er att pilen stannar på skuggat?`, answer:ans, figure:hjulSvg(n, k),
      hints:[`Vad är 1/${n} av ${N}?`, `${N} / ${n} = ${m}. Det är 1/${n}. Hur mycket är ${k}/${n}?`],
      solution:`${N} / ${n} = ${m}. ${k > 1 ? `${m} · ${k} = ${ans}. ` : ''}Ni kan vänta er skuggat ungefär ${ans} gånger. I ett försök kan det bli lite fler eller lite färre.`,
      wrongs:w }); },
  jamforPase(){ let p; do { p = [1,2,3].map(() => { const N = pick([4,5,8,10,20]); return [rnd(1, N - 1), N]; }); } while (new Set(p.map(([a, N]) => a / N)).size < 3);
    const best = p.reduce((x, y) => x[0] / x[1] > y[0] / y[1] ? x : y), txt = ([a, N]) => `En påse med ${N} kulor, där ${a === 1 ? "en är röd" : a + " är röda"}`;
    const g = 40; const tj = ([a, N]) => `${a}/${N} = ${a * g / N}/${g}`;
    return choiceQ({ instr:'Välj påsen med störst chans.', prompt:'Du vill dra en röd kula. I vilken påse är chansen störst?', options:p.map(txt), answer:txt(best),
      hints:['Skriv chansen som bråk för varje påse. Hur kan du jämföra bråk med olika nämnare?', 'Förläng bråken så att de får samma nämnare, till exempel 40. Jämför sedan täljarna.'],
      solution:`${p.map(tj).join('. ')}. Störst är ${best[0]}/${best[1]}. Där är chansen störst.`,
      diagnose: () => 'Jämför inte bara antalet röda. Hur många kulor finns det i varje påse? Skriv bråken med samma nämnare.' }); },

  /* Spår 3 */
  summa(){ const s = pick([2,3,4,5,6,7,8,9,10,11,12]), w = SUMMOR(s);
    return fracQ({ instr:BRAK_INSTR, prompt:`Du slår två tärningar och lägger ihop talen. Vad är sannolikheten att summan blir ${s}? Gör gärna en tabell med alla 36 utfall.`, answer:{ n:w / gcd(w, 36), d:36 / gcd(w, 36) },
      hints:['Hur många möjliga utfall finns det med två tärningar? Hur många av dem ger summan ' + s + '?', `Det finns 6 · 6 = 36 utfall. Leta upp alla par som ger summan ${s}, till exempel ${s <= 7 ? `1 och ${s - 1}` : `6 och ${s - 6}`}.`],
      solution:`Summan ${s} får du på ${w} ${w === 1 ? 'sätt' : 'sätt'} av 36. ${w}/36${gcd(w, 36) > 1 ? ` = ${fracStr(w, 36)}` : ''}.` }); },
  rattvist(){ const S = pick(RATTVIS), namn = shuffle(NAMN).slice(0, 2), a = summa(S.map(SUMMOR)), b = 36 - a;
    const ja = 'Ja. Båda har lika stor chans.', n1 = `Nej. ${namn[0]} har större chans.`, n2 = `Nej. ${namn[1]} har större chans.`, ratt = a === b ? ja : a > b ? n1 : n2;
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`${namn[0]} och ${namn[1]} slår två tärningar och lägger ihop talen. ${namn[0]} vinner om summan är ${S.length > 1 ? S.slice(0, -1).join(", ") + " eller " + S[S.length - 1] : S[0]}. ${namn[1]} vinner annars. Är spelet rättvist?`, options:[ja, n1, n2], answer:ratt,
      hints:[`På hur många av de 36 utfallen vinner ${namn[0]}?`, `Räkna sätten för varje summa: ${S.map(s => `${s} har ${SUMMOR(s)}`).join(', ')}. Lägg ihop och jämför med 36.`],
      solution:`${namn[0]} vinner på ${S.map(SUMMOR).join(' + ')} = ${a} av 36 utfall. ${namn[1]} vinner på 36 − ${a} = ${b}. ${a === b ? 'Det är lika många, så spelet är rättvist.' : `${a > b ? namn[0] : namn[1]} har större chans, så spelet är inte rättvist.`}`,
      diagnose: () => 'Räkna inte bara hur många summor var och en har. Hur många utfall ger varje summa?' }); },
  flerForsok(){ const n = pick([4,5,8]); let k; do { k = rnd(1, n - 1); } while (gcd(k, n) !== 1);
    const ratt = 'Med fler försök jämnar slumpen ut sig, så andelen hamnar oftast närmare sannolikheten.';
    return choiceQ({ instr:'Välj den förklaring som stämmer.', prompt:`Sannolikheten för skuggat är ${k}/${n}. Varje par snurrade hjulet 40 gånger. Sedan lade klassen ihop alla par. Varför hamnar klassens samlade resultat oftast närmare ${k}/${n} än varje pars resultat?`, options:[ratt, 'Hjulet blir rättvisare ju mer man snurrar det.', 'Klassen räknar mer noga än varje par.'], answer:ratt,
      hints:['Vad gör slumpen med ett försök med få omgångar?', 'Ett par kan ha tur eller otur. Vad händer med tur och otur när man lägger ihop många pars resultat?'],
      solution:'I ett litet försök kan slumpen ge många eller få skuggade. När många resultat läggs ihop tar tur och otur ut varandra. Därför hamnar andelen oftast närmare sannolikheten med fler försök. Hjulet är samma hela tiden.',
      diagnose: () => 'Hjulet ändras inte. Vad är det som skiljer ett stort försök från ett litet?' }); },
  hurMangaKulor(){ const [a, b] = pick([[1,3],[2,5],[3,8],[3,4],[2,3],[1,4],[3,5]]), m = rnd(2, 5), r = a * m, tot = b * m;
    const w = [[b, `Det är nämnaren i bråket. Hur många gånger fler röda finns det än ${a}?`],[tot - r, 'Det är de blå kulorna. Hur många kulor finns det sammanlagt?']];
    return numQ({ prompt:`En påse har bara röda och blå kulor. Sannolikheten att dra en röd är ${a}/${b}. Det finns ${r} röda kulor. Hur många kulor finns det i påsen?`, answer:tot,
      hints:[`Vad betyder ${a}/${b}? ${a} av hur många är röda?`, `${a}/${b} är samma som ${r}/?. Vad har ${a} gångats med för att bli ${r}?`],
      solution:`${a > 1 ? `${a} · ${m} = ${r}. ` : ""}Förläng med ${m}: ${a}/${b} = ${r}/${tot}. Det finns ${tot} kulor, varav ${r} röda och ${tot - r} blå.`,
      wrongs:w }); }
};

/* ---------- Del 5: Sannolikhet i procent (matematik-ak6-sannolikhet-i-procent) ---------- */
const SAKERT = [
  ['Du slår en tärning. Hur stor är chansen att du får ett tal mindre än 7?', '100 %', 'Alla tal på en tärning är mindre än 7. Det är säkert, alltså 100 %.'],
  ['Du drar en kula ur en påse med bara röda kulor. Hur stor är chansen att du får en röd kula?', '100 %', 'Alla kulor är röda. Det är säkert, alltså 100 %.'],
  ['Du slår en vanlig tärning. Hur stor är chansen att du får en sjua?', '0 %', 'En vanlig tärning har bara talen 1–6. Det är omöjligt, alltså 0 %.'],
  ['Du drar en kula ur en påse med bara svarta kulor. Hur stor är chansen att du får en vit kula?', '0 %', 'Det finns ingen vit kula. Det är omöjligt, alltså 0 %.'],
  ['Du kastar ett mynt. Hur stor är chansen att du får framsida?', '50 %', 'Ett mynt har två sidor. Framsida är 1 av 2, alltså lika stor chans: 50 %.'],
  ['Du slår en tärning. Hur stor är chansen att du får ett jämnt tal?', '50 %', 'Tre av sex tal är jämna: 3/6 = 1/2 = 50 %.']
];
const UNGEFAR = [
  ['Du slår en tärning. Hur stor är chansen att få en sexa?', 1, 6],
  ['Du slår en tärning. Hur stor är chansen att inte få en etta?', 5, 6],
  ['Du slår en tärning. Hur stor är chansen att få en etta eller en tvåa?', 2, 6],
  ['Du slår en tärning. Hur stor är chansen att få ett tal större än 2?', 4, 6],
  ['En snurra har 3 lika stora fält. Ett är skuggat. Hur stor är chansen för skuggat?', 1, 3],
  ['En påse har 3 kulor. Två är röda. Hur stor är chansen att dra en röd?', 2, 3],
  ['En påse har 6 kulor. En är grön. Hur stor är chansen att dra en grön?', 1, 6]
];
const TARNPROC = [['en etta eller en tvåa', '2/6', 33], ['en sexa', '1/6', 17], ['ett tal större än 2', '4/6', 67], ['ett jämnt tal', '3/6', 50], ['inte en sexa', '5/6', 83]];

const P = {
  /* Spår 1 */
  hjulProcent(){ const n = pick([2,4,5,10]), k = rnd(1, n - 1), ans = k * 100 / n;
    return numQ({ instr:PROC_INSTR, prompt:'Du snurrar lyckohjulet. Hur många procent är chansen att pilen stannar på skuggat?', answer:ans, figure:hjulSvg(n, k),
      hints:['Skriv chansen som bråk först: skuggade delar / alla delar.', `Chansen är ${k}/${n}. ${n} · ${100 / n} = 100. Förläng med ${100 / n}.`],
      solution:`${k}/${n} = ${k * 100 / n}/100 = ${ans} %.`,
      wrongs:[[k, `Det är antalet skuggade delar. Hur många av 100 blir det?`]] }); },
  sakertOmojligt(){ const [ev, ans, sol] = pick(SAKERT);
    return choiceQ({ instr:'Välj chansen i procent.', prompt:ev, options:['0 %','50 %','100 %'], answer:ans,
      hints:['Kan det hända? Händer det alltid? Eller är det lika stor chans åt båda hållen?', '0 % betyder omöjligt, 100 % betyder säkert och 50 % betyder lika stor chans.'],
      solution:sol,
      diagnose: () => 'Fundera först: är det omöjligt, säkert eller lika stor chans?' }); },
  forlang(){ const b = pick([2,4,5,10,20,25,50]); let a; do { a = rnd(1, b - 1); } while (b > 5 && gcd(a, b) !== 1 && Math.random() < 0.6); const f = 100 / b, ans = a * f;
    return numQ({ instr:PROC_INSTR, prompt:`Sannolikheten är ${a}/${b}. Hur många procent är det?`, answer:ans,
      hints:['Vad ska du gånga nämnaren med för att få 100?', `${b} · ${f} = 100. Gånga också täljaren med ${f}.`],
      solution:`${a}/${b} = ${a} · ${f} / ${b} · ${f} = ${ans}/100 = ${ans} %.`.replace(`${a} · ${f} / ${b} · ${f}`, `${ans}/100`).replace(`${ans}/100 = ${ans}/100`, `${ans}/100`),
      wrongs:[[a, 'Det är täljaren. Vad blir täljaren när nämnaren är 100?'],[b, 'Det är nämnaren. Förläng så att nämnaren blir 100.']] }); },
  pase20(){ const k = rnd(1, 19), ans = 5 * k, f = pick(['röd','blå','gul','grön']);
    return numQ({ instr:PROC_INSTR, prompt:`En påse har 20 kuber. ${k === 1 ? 'En kub är' : `${k} kuber är`} ${k === 1 ? FARG[f][0] : FARG[f][1]}. Du drar en kub utan att titta. Hur många procent är chansen att den är ${FARG[f][0]}?`, answer:ans,
      hints:['En kub av 20 är hur många procent?', `En kub är 100 / 20 = 5 %. Hur mycket är ${pl(k, 'kub', 'kuber')}?`],
      solution:`En kub är 5 %. ${k} · 5 = ${ans}. Chansen är ${k}/20 = ${ans}/100 = ${ans} %.`,
      wrongs:[[k, 'Det är antalet kuber. Hur många procent är en kub av 20?'],[k * 20, 'Du gångade med 20. Hur många procent är en kub av 20?']] }); },

  /* Spår 2 */
  blandat(){ const N = pick([4,5,10,20,25,50]), k = rnd(1, N - 1), ans = k * 100 / N, f = pick(['röd','blå','grön']);
    return numQ({ instr:PROC_INSTR, prompt:`En påse har ${N} kulor. ${k === 1 ? `En är ${FARG[f][0]}` : `${k} är ${FARG[f][1]}`}. Hur många procent är chansen att dra en ${FARG[f][0]} kula?`, answer:ans,
      hints:['Skriv chansen som bråk. Hur förlänger du så att nämnaren blir 100?', `Chansen är ${k}/${N}. ${N} · ${100 / N} = 100. Gånga täljaren med ${100 / N}.`],
      solution:`${k}/${N} = ${ans}/100 = ${ans} %.`,
      wrongs:[[k, 'Det är antalet kulor. Hur många av 100 blir det?']] }); },
  ungefar(){ const [txt, a, b] = pick(UNGEFAR), exakt = a * 100 / b, ans = Math.round(exakt);
    return numQ({ instr:AVR_INSTR, prompt:txt, answer:ans,
      hints:['Skriv chansen som bråk. Går nämnaren jämnt upp i 100?', `${a}/${b} = ${a} / ${b}. Räkna ut det med miniräknare och gånga med 100. Avrunda till hela procent.`],
      solution:`Räkna ${a} / ${b} ≈ ${fmt(Math.round(a / b * 10000) / 10000)}. Det är ungefär ${ans} %. Man skriver ≈ ${ans} %.`,
      wrongs:[[Math.floor(exakt), `Kontrollera avrundningen. ${fmt(Math.round(exakt * 100) / 100)} är närmare ${ans}.`],[a, 'Det är täljaren. Hur många procent blir bråket?']] }); },
  ordna(){ let A, Bq, C, v;
    do { const N = pick([10,20,25]), r = rnd(1, N - 1); A = { t:`${r} av ${N} kulor i en påse är röda. Chansen att dra en röd.`, p:r * 100 / N, s:`${r}/${N} = ${r * 100 / N} %` };
      const q = 5 * rnd(2, 18); Bq = { t:`Chansen är ${q} %.`, p:q, s:`${q} %` };
      const [ev, br, cp] = pick(TARNPROC); C = { t:`En tärning visar ${ev}.`, p:cp, s:`${br} ${cp === 50 ? "=" : "≈"} ${cp} %` };
      v = [A.p, Bq.p, C.p]; } while (new Set(v).size < 3 || Math.min(...v.map((x, i) => Math.min(...v.filter((_, j) => j !== i).map(y => Math.abs(x - y))))) < 3);
    const storst = Math.random() < 0.5, alla = [A, Bq, C], best = alla.reduce((x, y) => (storst ? x.p > y.p : x.p < y.p) ? x : y);
    return choiceQ({ instr:`Välj den chans som är ${storst ? 'störst' : 'minst'}.`, prompt:`Vilken chans är ${storst ? 'störst' : 'minst'}?`, options:alla.map(x => x.t), answer:best.t,
      hints:['Gör om alla tre till procent. Då kan du jämföra dem.', 'Kulorna: dela antalet röda med alla och gör om till procent. Tärningen: räkna de gynnsamma av 6.'],
      solution:`${A.s}. ${Bq.s}. ${C.s}. ${storst ? 'Störst' : 'Minst'} är ${best.p} %.`,
      diagnose: () => 'Gör om alla tre chanserna till procent och jämför en gång till.' }); },
  samFel(){ const namn = pick(NAMN);
    if (Math.random() < 0.5) { const k = rnd(1, 6), ord = TARNORD[k - 1], ratt = 'Nej. Chansen är 1/6, ungefär 17 %.';
      return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`${namn} säger: ”Chansen att slå en ${ord} är ${k} %, för det är en ${ord}.” Stämmer det?`, options:[ratt, `Ja. Chansen är ${k} %.`, `Nej. Chansen är ${k === 5 ? 60 : 50} %.`], answer:ratt,
        hints:['Hur många möjliga utfall har en tärning, och hur många är gynnsamma?', 'Skriv chansen som bråk: 1/6. Gör sedan om bråket till procent.'],
        solution:`Talet på tärningen säger inget om chansen. Alla sex tal är lika troliga. Chansen är 1/6, som är ungefär 17 %.`,
        diagnose: () => 'Skriv chansen som bråk först. Hur många utfall har en tärning?' }); }
    const N = pick([10,20,25,50]); let r; do { r = rnd(2, N - 1); } while (r * 100 / N === r);
    const p = r * 100 / N, ratt = `Nej. Chansen är ${r}/${N} = ${p} %.`, opt = [ratt, `Ja. Chansen är ${r} %.`];
    for (const x of [100 - r, N, p / 2]) if (opt.length < 3 && x !== p && x !== r && Number.isInteger(x)) opt.push(`Nej. Chansen är ${x} %.`);
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`En påse har ${N} kulor och ${r} av dem är röda. ${namn} säger: ”Chansen att dra en röd är ${r} %.” Stämmer det?`, options:opt, answer:ratt,
      hints:[`Procent betyder hundradelar. Är det 100 kulor i påsen?`, `Skriv chansen som bråk: ${r}/${N}. Förläng så att nämnaren blir 100.`],
      solution:`${r} % skulle stämma bara om det fanns 100 kulor. Det finns ${N}. ${r}/${N} = ${p}/100 = ${p} %.`,
      diagnose: () => `Skriv chansen som bråk med ${N} under strecket. Vad blir det i hundradelar?` }); },

  /* Spår 3 */
  sistaFargen(){ let a, b; do { a = 5 * rnd(2, 12); b = 5 * rnd(2, 12); } while (a + b >= 95 || a === b); const ans = 100 - a - b;
    return numQ({ instr:PROC_INSTR, prompt:`En påse har röda, blå och gula kulor. Chansen för röd är ${a} % och för blå ${b} %. Hur stor är chansen för gul?`, answer:ans,
      hints:['Hur många procent blir alla chanser tillsammans?', `Alla tillsammans är 100 %. Räkna 100 − ${a} − ${b}.`],
      solution:`Alla kulor tillsammans är 100 %. 100 − ${a} − ${b} = ${ans}. Chansen för gul är ${ans} %.`,
      wrongs:[[a + b, 'Det är röd och blå tillsammans. Hur mycket är kvar till 100 %?']] }); },
  minstaKulor(){ let p; do { const a = 5 * rnd(1, 14), b = 5 * rnd(1, 14); p = [a, b, 100 - a - b]; } while (p[2] < 5);
    const g = gcd(gcd(p[0], p[1]), gcd(p[2], 100)), ans = 100 / g;
    return numQ({ prompt:`En påse har bara röda, blå och gula kulor. Chansen för röd är ${p[0]} %, för blå ${p[1]} % och för gul ${p[2]} %. Hur få kulor kan påsen ha?`, answer:ans,
      hints:['Om en kula är ett visst antal procent, måste alla tre procenten gå att dela med det talet. Vilket är det största sådana talet?', `Alla tre går att dela med ${g}. Om en kula är ${g} %, hur många kulor blir 100 %?`],
      solution:`Alla procenten går att dela med ${g}. En kula kan då vara ${g} %. 100 / ${g} = ${ans} kulor: ${p[0] / g} ${p[0] === g ? "röd" : "röda"}, ${p[1] / g} blå och ${p[2] / g} ${p[2] === g ? "gul" : "gula"}.`,
      wrongs:[[100, 'Det går med 100 kulor, men det går med färre. Hur många procent kan en kula vara?'],[3, 'Det finns tre färger, men då blir varje färg ungefär 33 %. Hur många procent kan en kula vara?']] }); },
  vilkenPase(){ let p; do { p = [0,1,2].map(() => { const N = pick([10,20,25,50]), r = rnd(Math.ceil(N * 0.25), Math.floor(N * 0.5)); return [r, N, r * 100 / N]; }); } while (new Set(p.map(x => x[2])).size < 3 || new Set(p.map(x => x[1])).size < 2);
    const best = p.reduce((x, y) => x[2] > y[2] ? x : y), txt = ([r, N]) => `Påsen med ${r} röda av ${N} kulor`;
    return choiceQ({ instr:'Välj den påse där chansen är störst.', prompt:'Du vill dra en röd kula. Vilken påse väljer du? Jämför med procent.', options:p.map(txt), answer:txt(best),
      hints:['Gör om varje påse till procent. Flest röda betyder inte alltid störst chans.', 'Förläng varje bråk så att nämnaren blir 100.'],
      solution:`${p.map(([r, N, q]) => `${r}/${N} = ${q} %`).join('. ')}. Störst chans ger ${txt(best).toLowerCase()}, ${best[2]} %.`,
      diagnose: () => 'Räkna om alla tre till procent. Är det verkligen den påsen som har störst procent?' }); },
  omojlig(){ const fel = pick(['120 %','150 %','−10 %','110 %']), [o1, o2] = shuffle(['0 %','5 %','50 %','99 %','100 %','33 %']).slice(0, 2);
    return choiceQ({ instr:'Välj det som inte kan vara en sannolikhet.', prompt:'Vilket av de här kan INTE vara en sannolikhet?', options:[fel, o1, o2], answer:fel,
      hints:['Vad är den minsta och den största chansen som finns?', '0 % är omöjligt och 100 % är säkert. Kan något vara mer än säkert, eller mindre än omöjligt?'],
      solution:`${fel} går inte. En sannolikhet ligger alltid mellan 0 % (omöjligt) och 100 % (säkert). De gynnsamma utfallen kan aldrig bli fler än alla utfall, och aldrig färre än inga.`,
      diagnose: () => 'Det talet ligger mellan 0 % och 100 %, så det kan vara en sannolikhet. Leta efter ett som inte gör det.' }); }
};

/* ---------- Del 6: Försök och teori (matematik-ak6-forsok-och-teori) ---------- */
function vantaVariant(){ return pick([
  () => { const N = 10 * rnd(2, 10); return { txt:`kastar ett mynt ${N} gånger`, sak:'framsidor', teori:'Chansen för framsida är 1/2, alltså 50 %.', N, d:2, k:1, fig:null }; },
  () => { const N = pick([30,60,90,120]); return { txt:`slår en tärning ${N} gånger`, sak:'sexor', teori:'Chansen för en sexa är 1/6.', N, d:6, k:1, fig:null }; },
  () => { const N = pick([20,40,60,80,100]); return { txt:`snurrar snurran ${N} gånger`, sak:'gånger skuggat', teori:'Snurran har 4 lika stora delar och en är skuggad. Chansen för skuggat är 1/4.', N, d:4, k:1, fig:hjulSvg(4, 1) }; }
])(); }
function procentPar(Nlista, lo, hi){ const N = pick(Nlista); let x; do { x = rnd(Math.ceil(N * lo), Math.floor(N * hi)); } while (x * 100 % N); return [x, N, x * 100 / N]; }

const F = {
  /* Spår 1 */
  vantar(){ const V0 = vantaVariant(), ans = V0.N / V0.d;
    return numQ({ prompt:`${V0.teori} Du ${V0.txt}. Hur många ${V0.sak} väntar sig teorin?`, answer:ans, figure:V0.fig || undefined,
      hints:[`Hur mycket är 1/${V0.d} av ${V0.N}?`, `Räkna ${V0.N} / ${V0.d}.`],
      solution:`${V0.N} / ${V0.d} = ${ans}. Teorin väntar sig ${ans} ${V0.sak}. I ett riktigt försök blir det ofta lite fler eller lite färre.`,
      wrongs:[[V0.N, 'Det är antalet försök. Hur stor del av dem väntar sig teorin?'],[V0.d, `Det är nämnaren. Hur mycket är 1/${V0.d} av ${V0.N}?`]] }); },
  skillnadAntal(){ const namn = pick(NAMN), tarn = Math.random() < 0.5, N = tarn ? pick([30,60,90,120]) : pick([20,40,60,100]), exp = tarn ? N / 6 : N / 2;
    let x; do { x = exp + rnd(-4, 4); } while (x === exp || x < 0);
    const sak = tarn ? pl(x, 'sexa', 'sexor') : pl(x, 'framsida', 'framsidor'), vad = tarn ? 'sexor' : 'framsidor';
    return numQ({ prompt:`${namn} ${tarn ? 'slog en tärning' : 'kastade ett mynt'} ${N} gånger och fick ${sak}. Teorin väntar sig ${N} / ${tarn ? 6 : 2} ${vad}. Hur stor är skillnaden mellan försöket och teorin?`, answer:Math.abs(x - exp),
      hints:[`Hur många ${vad} väntar sig teorin? Räkna ${N} / ${tarn ? 6 : 2}.`, `Teorin väntar sig ${exp}. ${namn} fick ${x}. Hur stor är skillnaden?`],
      solution:`${N} / ${tarn ? 6 : 2} = ${exp}. Skillnaden är ${Math.max(x, exp)} − ${Math.min(x, exp)} = ${tarn ? pl(Math.abs(x - exp), "sexa", "sexor") : pl(Math.abs(x - exp), "framsida", "framsidor")}. Det är inte konstigt. Slumpen spelar in.`,
      wrongs:[[exp, `Det är vad teorin väntar sig. Hur stor är skillnaden till ${x}?`],[x, `Det är vad ${namn} fick. Hur stor är skillnaden till teorin?`]] }); },
  andel(){ const namn = pick(NAMN), [x, N, p] = procentPar([10,20,25,50], 0.3, 0.7);
    return numQ({ instr:PROC_INSTR, prompt:`${namn} kastade ett mynt ${N} gånger och fick ${x} framsidor. Hur stor andel framsidor blev det, i procent?`, answer:p,
      hints:['Skriv andelen som bråk: framsidor / alla kast. Hur gör du om det till procent?', `${x}/${N}. ${N} · ${100 / N} = 100. Gånga också ${x} med ${100 / N}.`],
      solution:`${x}/${N} = ${p}/100 = ${p} %. Teorin säger 50 %, så skillnaden är ${pl(Math.abs(p - 50), 'procentenhet', 'procentenheter')}.`,
      wrongs:[[x, 'Det är antalet framsidor. Hur många procent av kasten är det?'],[50, 'Det är teorin. Hur stor blev andelen i försöket?']].filter(w => w[0] !== p) }); },
  narmast(){ let L; do { L = [0,1,2].map(() => procentPar([10,20,25,50,100], 0.3, 0.7)); } while (new Set(L.map(x => Math.abs(x[2] - 50))).size < 3 || L.some(x => x[2] === 50));
    const namn = shuffle(NAMN).slice(0, 3), txt = i => `${namn[i]}: ${L[i][0]} framsidor på ${L[i][1]} kast`, bi = L.map(x => Math.abs(x[2] - 50)).reduce((m, v, i, a) => v < a[m] ? i : m, 0);
    return choiceQ({ instr:'Välj den som kom närmast teorin.', prompt:'Teorin för framsida är 50 %. Vem kom närmast teorin?', options:[0,1,2].map(txt), answer:txt(bi),
      hints:['Räkna om varje resultat till procent. Vilket ligger närmast 50 %?', `Till exempel: ${L[0][0]} av ${L[0][1]} är ${L[0][2]} %. Hur långt från 50 % är det?`],
      solution:`${L.map((x, i) => `${namn[i]}: ${x[2]} %`).join('. ')}. ${namn[bi]} kom närmast, bara ${pl(Math.abs(L[bi][2] - 50), 'procentenhet', 'procentenheter')} från 50 %.`,
      diagnose: () => 'Jämför inte antalet framsidor. Räkna om alla till procent och jämför med 50 %.' }); },

  /* Spår 2 */
  andelProcent(){ const namn = pick(NAMN), [x, N, p] = procentPar([20,25,50,100,200], 0.1, 0.25);
    return numQ({ instr:PROC_INSTR, prompt:`${namn} slog en tärning ${N} gånger och fick ${pl(x, 'sexa', 'sexor')}. Hur stor andel sexor blev det, i procent?`, answer:p,
      hints:['Skriv andelen som bråk: sexor / alla kast. Gör om till hundradelar.', N === 200 ? `${x}/200. Dela både täljaren och nämnaren med 2.` : `${x}/${N}. Förläng så att nämnaren blir 100.`],
      solution:`${x}/${N} = ${p}/100 = ${p} %. Teorin är 1/6, ungefär 17 %.`,
      wrongs:[[x, 'Det är antalet sexor. Hur många procent av kasten är det?'],[17, 'Det är teorin. Hur stor blev andelen i försöket?']].filter(w => w[0] !== p) }); },
  okar(){ const x1 = pick([0,4,5]), x2 = pick([5,6,14,15]), x3 = pick([96,102,108]);
    const rader = [['12', String(x1), `≈ ${Math.round(x1 / 12 * 100)} %`], ['60', String(x2), `≈ ${Math.round(x2 / 60 * 100)} %`], ['600', String(x3), `${x3 / 6} %`]];
    const ratt = 'Andelen hamnar närmare teorin, ungefär 17 %.';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:'Teorin för en sexa är 1/6, ungefär 17 %. Tabellen visar tre försök. Vad händer med andelen när antalet kast ökar?', options:[ratt, 'Andelen blir exakt 17 % till slut.', 'Andelen blir större och större.'], answer:ratt,
      figure:rutnat(['Kast','Sexor','Andel'], rader, `En tabell med tre försök. ${rader.map(r => `${r[0]} kast gav ${r[1]} sexor, andel ${r[2].replace('≈', 'ungefär')}`).join('. ')}.`),
      hints:['Jämför andelen i varje försök med 17 %. Vilket försök är närmast?', 'Titta på försöket med 12 kast och försöket med 600 kast. Hur långt från 17 % är de?'],
      solution:`Med 12 kast blev andelen ${rader[0][2].replace('≈', 'ungefär')}, långt från 17 %. Med 600 kast blev den ${rader[2][2]}, nära teorin. Med många kast hamnar andelen oftast närmare teorin, men den blir sällan exakt.`,
      diagnose: () => 'Jämför varje andel med 17 %. Blir avståndet till 17 % större eller mindre när kasten blir fler?' }); },
  procentenheter(){ const k = rnd(2, 5), teori = 10 * k; let p; do { p = teori + pick([-20,-15,-10,-5,5,10,15,20]); } while (p < 5 || p > 95);
    const x = p * 80 / 100, namn = pick(NAMN), ans = Math.abs(p - teori);
    return numQ({ prompt:`En snurra har 10 lika stora delar och ${k} är skuggade. ${namn} snurrade 80 gånger och fick skuggat ${x} gånger. Hur många procentenheter skiljer ${namn}s andel från teorin?`, answer:ans,
      hints:[`Räkna ut två procent: teorin och ${namn}s andel.`, `Teorin: ${k} av 10 = ${teori} %. ${namn}s andel: ${x} av 80. Tips: 8 av 80 är 10 %.`],
      solution:`Teorin: ${k}/10 = ${teori} %. ${namn}s andel: ${x}/80 = ${p} %. Skillnaden är ${Math.max(p, teori)} − ${Math.min(p, teori)} = ${ans} procentenheter.`,
      wrongs:[[Math.abs(x - 8 * k), 'Det är skillnaden i antal gånger. Frågan gäller procentenheter. Räkna om till procent först.'],[p, `Det är ${namn}s andel. Hur långt är det från teorin?`],[teori, `Det är teorin. Hur långt är ${namn}s andel från den?`]] }); },
  aliFel(){ const namn = pick(NAMN), [x, N] = pick([[6,30],[8,40],[3,12],[10,40],[4,20],[5,20],[3,25]]), p = x * 100 / N;
    const ratt = `Nej. ${p} % är andelen i försöket. Teorin är 1/6, ungefär 17 %.`;
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`${namn} säger: ”Vi fick ${x} sexor på ${N} kast. Alltså är chansen för en sexa ${p} %.” Stämmer det?`, options:[ratt, `Ja. Försöket visar att chansen är ${p} %.`, `Nej. Chansen är ${x} %.`], answer:ratt,
      hints:['Vad är skillnaden mellan teorin och resultatet av ett försök?', `Teorin för en sexa är 1/6. Är ${N} kast många eller få?`],
      solution:`${x}/${N} = ${p} % är andelen i just det här försöket. Chansen för en sexa är fortfarande 1/6, ungefär 17 %. Med bara ${N} kast kan slumpen ge en ganska annan andel.`,
      diagnose: () => 'Ändras chansen för en sexa av ett försök? Vad är teorin?' }); },

  /* Spår 3 */
  rattvisTarning(){ let d; do { d = [0,1,2,3,4].map(() => rnd(-8, 8)); d.push(-summa(d)); } while (Math.abs(d[5]) > 8 || d.every(x => x === 0));
    const c = d.map(x => 50 + x), mx = Math.max(...d.map(Math.abs)), w = [[50, 'Det är vad teorin väntar sig. Hur långt från 50 är det resultat som skiljer mest?']];
    if (Math.max(...c) - Math.min(...c) !== mx) w.push([Math.max(...c) - Math.min(...c), 'Det är skillnaden mellan det största och det minsta resultatet. Jämför varje resultat med teorin i stället.']);
    return numQ({ prompt:'En tärning slogs 300 gånger. Tabellen visar hur många gånger varje tal kom. Teorin väntar sig lika många av varje tal. Hur stor är den största skillnaden mellan ett resultat och teorin?', answer:mx,
      figure:rutnat(['Tal','Antal'], c.map((x, i) => [String(i + 1), String(x)]), `En tabell. ${c.map((x, i) => `talet ${i + 1}: ${x} gånger`).join(', ')}.`),
      hints:['Hur många av varje tal väntar sig teorin, när tärningen slås 300 gånger?', 'Teorin väntar sig 300 / 6 = 50 av varje tal. Jämför varje antal med 50. Vilket ligger längst ifrån?'],
      solution:`Teorin väntar sig 300 / 6 = 50 av varje. Skillnaderna är ${c.map(x => Math.abs(x - 50)).join(', ')}. Den största är ${mx}. Skillnader på några få av 300 kast är vanliga, så tärningen verkar rättvis.`,
      wrongs:w }); },
  lita(){ const [x1, N1, p1] = procentPar([20,25,50], 0.25, 0.4), x2 = pick([96,102,108]), p2 = x2 / 6, [k1, k2] = shuffle(['6A','6B']);
    const ratt = `${k2}, eftersom ${k2} slog många fler gånger.`;
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`${k1} slog en tärning ${N1} gånger och fick ${x1} sexor. ${k2} slog en tärning 600 gånger och fick ${x2} sexor. Vilket resultat litar du mest på som uppskattning av chansen för en sexa?`, options:[ratt, `${k1}, eftersom ${k1} fick störst andel sexor.`, 'Båda lika mycket, eftersom det är samma sorts tärning.'], answer:ratt,
      hints:['Räkna andelen sexor för båda. Vilket försök har flest kast?', 'Med många kast jämnar slumpen ut sig. Vilken andel ligger närmast 1/6, ungefär 17 %?'],
      solution:`${k1}: ${x1}/${N1} = ${p1} %. ${k2}: ${x2}/600 = ${p2} %. ${k2} gjorde många fler kast, och med många kast hamnar andelen oftast närmare den riktiga chansen. ${k2}:s ${p2} % ligger också nära teorin, 17 %.`,
      diagnose: () => 'Hur många kast gjorde varje klass? Vilket försök påverkas minst av slumpen?' }); },
  gissaPase(){ const r = rnd(2, 8); let cnt; do { cnt = 5 * r + rnd(-2, 2); } while (cnt === 5 * r && Math.random() < 0.5);
    return numQ({ prompt:`En påse har 10 kuber. Några är röda. Ni drar en kub, skriver färgen och lägger tillbaka kuben. Efter 50 drag har ni fått röd ${cnt} gånger. Hur många röda kuber tror ni att påsen har?`, answer:r,
      hints:['Hur stor andel av dragen blev röda? Använd samma andel av 10 kuber.', `${cnt} av 50 är ${cnt * 2} %. Hur många av 10 kuber är ungefär ${cnt * 2} %?`],
      solution:`${cnt}/50 = ${cnt * 2} %. Av 10 kuber är det ungefär ${r}, eftersom ${r} av 10 är ${r * 10} %. Påsen har troligen ${r} röda kuber. Helt säker kan man inte vara, för slumpen spelar in.`,
      wrongs:[[cnt, 'Det är antalet röda drag. Hur många av 10 kuber motsvarar det?'],[cnt * 2, 'Det är andelen i procent. Hur många av 10 kuber blir det?']].filter(w => w[0] !== r) }); },
  planera(){ const split = (tot, lo, hi) => { let v; do { v = [0,1,2].map(() => rnd(lo, hi)); v.push(tot - summa(v)); } while (v[3] < lo || v[3] > hi); return v; };
    let f1, f2; do { f1 = split(200, 46, 54); f2 = split(200, 43, 57); } while (f1.join() === f2.join());
    const u = shuffle([rnd(15, 25), rnd(85, 95)]), rest = 200 - u[0] - u[1], uf = [...u, Math.floor(rest / 2), rest - Math.floor(rest / 2)];
    const s = v => v.join(', ').replace(/, (\d+)$/, ' och $1'), ratt = s(uf);
    return choiceQ({ instr:'Välj det resultat som tyder på att snurran inte är rättvis.', prompt:'Du har ritat en snurra med fyra lika stora delar och snurrar den 200 gånger. Här är tre möjliga resultat för de fyra delarna. Vilket resultat skulle få dig att tro att snurran inte är rättvis?', options:[ratt, s(f1), s(f2)], answer:ratt,
      hints:['Hur många gånger väntar sig teorin för varje del?', 'Teorin väntar sig 200 / 4 = 50 för varje del. Små skillnader är vanliga. Vilket resultat har mycket stora skillnader?'],
      solution:`Teorin väntar sig 50 för varje del. ${ratt} ligger långt från 50, så snurran verkar inte vara rättvis. De andra resultaten ligger nära 50. Så små skillnader kan slumpen ge.`,
      diagnose: () => 'Teorin väntar sig 50 för varje del. Hur långt från 50 ligger talen i resultatet du valde?' }); }
};

omrade({
  arskurs:6, amne:'matematik', omrade:'sannolikhet-och-statistik', namn:'Sannolikhet och statistik',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak6-valj-ratt-diagram', spar:1, uppgift:V.valjTyp },
    { del:'matematik-ak6-granska-diagram', spar:1, uppgift:G.lasAxel },
    { del:'matematik-ak6-rakna-mojligheter-med-tabell', spar:1, uppgift:T.antalRutor },
    { del:'matematik-ak6-sannolikhet-brak', spar:2, uppgift:B.pase },
    { del:'matematik-ak6-sannolikhet-i-procent', spar:2, uppgift:P.blandat },
    { del:'matematik-ak6-forsok-och-teori', spar:3, uppgift:F.lita },
    { del:'matematik-ak6-valj-ratt-diagram', spar:3, uppgift:V.kryssaAlla },
    { del:'matematik-ak6-rakna-mojligheter-med-tabell', spar:3, uppgift:T.treSaker }
  ],
  delar:{
    'matematik-ak6-valj-ratt-diagram':{
      titel:'Välj rätt diagram',
      forklaring:[
        'Ett [[diagram]] visar data som en bild. Olika diagram passar till olika sorters data.',
        'Förändras något över tid? Då passar ett [[linjediagram]]. Jämför vi olika grupper, till exempel lag eller elever? Då passar ett [[stapeldiagram]].',
        'Är det delar av en helhet, där var och en bara gav ett svar? Då passar ett [[cirkeldiagram]].',
        'Ibland passar två diagram. Då bestämmer frågan du vill få svar på. Säg alltid varför du väljer ett diagram. Det kallas att [[motivera]].'
      ],
      exempel:{ titel:'Exempel: elever i matsalen', steg:['Datan: kl. 11.00 är det 10 elever i matsalen, kl. 11.10 är det 40, kl. 11.20 är det 80 och så vidare.','Fråga: Förändras något över tid? Ja, antalet ändras från klockslag till klockslag.','Välj ett linjediagram. Motivering: det passar eftersom antalet elever förändras över tid.'] },
      ord:{
        'diagram':'En bild som visar data, till exempel med staplar, en linje eller en cirkel.',
        'linjediagram':'Ett diagram med punkter som binds ihop med en linje. Visar hur något förändras över tid.',
        'stapeldiagram':'Ett diagram med staplar. Jämför antal eller mått i olika grupper.',
        'cirkeldiagram':'En cirkel som är delad i bitar. Visar delar av en helhet.',
        'motivera':'Förklara varför, till exempel med ordet eftersom.'
      },
      antal:8,
      spar:{
        1:[V.valjTyp, V.motivera, V.cirkelDel, V.linjeFel],
        2:[V.valjTabell, V.cirkel12, V.tvaFragor, V.felVal],
        3:[V.kryssaAlla, V.vardera, V.grader, V.passarInte]
      },
      skriv:{
        uppgift:'Klassen har mätt temperaturen ute varje timme under en skoldag. Vilket diagram passar bäst? Skriv vilket diagram du väljer och motivera varför. Skriv också varför ett av de andra diagrammen inte passar.',
        checklista:['Har du skrivit vilket diagram du väljer?','Har du skrivit varför det passar, till exempel med ordet eftersom?','Har du förklarat varför ett annat diagram inte passar?','Har du skrivit hela meningar?'],
        exempel:'Du kan börja så här: ”Jag väljer ett … eftersom …”',
        modell:{
          1:'Jag väljer ett linjediagram eftersom temperaturen förändras över tid. Ett cirkeldiagram passar inte, för temperaturen är inga delar av en helhet.',
          2:'Jag väljer ett linjediagram. Det passar eftersom temperaturen förändras från timme till timme, och linjen visar hur den går upp och ner under dagen. Ett cirkeldiagram passar inte, eftersom temperaturerna inte är delar av en helhet. Det går inte att lägga ihop dem till något helt.',
          3:'Jag väljer ett linjediagram, eftersom temperaturen förändras över tid och linjen visar när det blir varmare eller kallare. Ett stapeldiagram skulle också visa talen, men linjen visar förändringen tydligare. Ett cirkeldiagram passar inte alls, eftersom temperaturerna inte är delar av en helhet. Om vi i stället ville jämföra temperaturen i olika städer samma dag skulle ett stapeldiagram passa bäst, för då jämför vi grupper.'
        }
      }
    },
    'matematik-ak6-granska-diagram':{
      titel:'Kan man lita på diagrammet?',
      forklaring:[
        'Ett diagram kan visa rätt tal men ändå ge en felaktig bild. Då är diagrammet [[vilseledande]].',
        'Titta alltid på [[axeln|axel]] och dess [[skala]]. Börjar axeln på 0? Om den börjar på till exempel 46 ser små skillnader stora ut.',
        'Är stegen på axeln lika stora? Om månader står lika långt isär fast det är olika lång tid mellan dem, blir bilden fel.',
        'Skillnaden mellan två procenttal kallas [[procentenheter]]. Från 92 % till 96 % är en ökning med 4 procentenheter.'
      ],
      exempel:{ titel:'Exempel: pantburkar', steg:['Lag A samlade 48 burkar och lag B 52. Axeln börjar på 46.','Stapeln för lag A når 2 över axelns början och stapeln för lag B når 6 över. Lag B ser ut att ha samlat tre gånger så mycket.','Men skillnaden är bara 52 − 48 = 4 burkar. Med en axel som börjar på 0 blir staplarna nästan lika höga.'] },
      ord:{
        'vilseledande':'Något som ger en felaktig bild, fast talen kan vara rätt.',
        'axel':'Linjen med talen i ett diagram. Den lodräta axeln går uppåt.',
        'skala':'Talen längs axeln och hur stora stegen mellan dem är.',
        'procentenheter':'Skillnaden mellan två procenttal. Från 20 % till 25 % är 5 procentenheter.'
      },
      antal:8,
      spar:{
        1:[G.lasAxel, G.skillnadVarden, G.vadFel, G.serUtSom],
        2:[G.procentenheter, G.ojamnaSteg, G.lasSkillnad, G.omRita],
        3:[G.serUtGanger, G.varfor, G.manaderEmellan, G.tvaDiagram]
      }
    },
    'matematik-ak6-rakna-mojligheter-med-tabell':{
      titel:'Räkna möjligheter med tabell',
      forklaring:[
        'Ett [[utfall]] är ett resultat som kan hända. När du kastar ett mynt finns två [[möjliga utfall]]: framsida (F) och baksida (B).',
        'När två saker händer samtidigt kan du göra en [[tabell]]. Skriv den enas utfall i [[raderna|rad]] och den andras i [[kolumnerna|kolumn]].',
        'Varje ruta är ett möjligt utfall. Därför är antalet utfall rader gånger kolumner.',
        'I tabellen kan du också räkna hur många utfall som har något särskilt, till exempel alla med en sexa.'
      ],
      exempel:{ titel:'Exempel: två snurror', steg:['Snurra 1 har fälten A, B och C. Snurra 2 har fälten 1 och 2.','Skriv A, B och C i raderna och 1 och 2 i kolumnerna. Fyll i rutorna: A1, A2, B1, B2, C1 och C2.','3 rader · 2 kolumner = 6 möjliga utfall. Två av dem har bokstaven B: B1 och B2.'] },
      ord:{
        'utfall':'Ett resultat som kan hända, till exempel en sexa på en tärning.',
        'möjliga utfall':'Alla resultat som kan hända.',
        'tabell':'Rutor ordnade i rader och kolumner.',
        'rad':'Rutorna bredvid varandra, från vänster till höger.',
        'kolumn':'Rutorna under varandra, uppifrån och ner.'
      },
      antal:8,
      spar:{
        1:[T.fyllRuta, T.antalRutor, T.raknaMed, T.utrakning],
        2:[T.antalUtfall, T.villkor, T.pastaende, T.summaSnurror],
        3:[T.skillnad, T.varforGanger, T.baklanges, T.treSaker]
      }
    },
    'matematik-ak6-sannolikhet-brak':{
      titel:'Chansen som bråk',
      forklaring:[
        '[[Sannolikhet]] är hur stor chansen är att något händer. Den kan skrivas som ett bråk.',
        'Under bråkstrecket skriver du antalet [[möjliga utfall]], allt som kan hända. Över bråkstrecket skriver du antalet [[gynnsamma utfall]], det du hoppas på.',
        'Ett lyckohjul med 8 lika stora delar, där 3 är skuggade, ger sannolikheten 3/8 för skuggat. Det gäller när alla utfall är lika troliga.',
        'I ett [[slumpförsök]] med få omgångar kan resultatet bli annorlunda än sannolikheten. Slumpen spelar in.'
      ],
      exempel:{ titel:'Exempel: påsen', steg:['En påse har 5 röda, 3 blå och 2 gröna kulor. Du drar en kula utan att titta.','Möjliga utfall: 5 + 3 + 2 = 10 kulor. Gynnsamma utfall för röd: 5.','Sannolikheten för röd är 5/10. Förkorta: 5/10 = 1/2.'] },
      ord:{
        'sannolikhet':'Hur stor chansen är att något händer. Kan skrivas som bråk eller procent.',
        'möjliga utfall':'Allt som kan hända. Antalet skrivs under bråkstrecket.',
        'gynnsamma utfall':'Det du hoppas på. Antalet skrivs över bråkstrecket.',
        'slumpförsök':'Något du gör där slumpen avgör, till exempel att slå en tärning.'
      },
      antal:8,
      spar:{
        1:[B.hjul, B.tarningVal, B.namnare, B.jamforHjul],
        2:[B.pase, B.tarningBrak, B.vantas, B.jamforPase],
        3:[B.summa, B.rattvist, B.flerForsok, B.hurMangaKulor]
      }
    },
    'matematik-ak6-sannolikhet-i-procent':{
      titel:'Sannolikhet i procent',
      forklaring:[
        '[[Procent]] betyder hundradelar. 40 % är 40 av 100.',
        'Skriv först sannolikheten som bråk. [[Förläng|förlänga]] sedan så att det står 100 under strecket: 2/5 = 40/100 = 40 %.',
        'Omöjligt är 0 %, säkert är 100 % och lika stor chans är 50 %. Det kan du se på en [[chansskala]].',
        'Om nämnaren inte går jämnt upp i 100 blir det ungefär. 1/3 är ungefär 33 %. Då skriver man ≈ 33 %.'
      ],
      exempel:{ titel:'Exempel: 3 av 4 delar', steg:['En snurra har 4 lika stora delar. 3 är skuggade. Sannolikheten för skuggat är 3/4.','4 · 25 = 100. Förläng med 25: 3/4 = 75/100.','75/100 = 75 %. Chansen för skuggat är 75 %.'] },
      ord:{
        'procent':'Hundradelar. 40 % är 40 av 100.',
        'förlänga':'Gånga täljaren och nämnaren med samma tal. Bråket behåller sitt värde.',
        'chansskala':'En linje från 0 % (omöjligt) till 100 % (säkert), med 50 % (lika stor chans) i mitten.'
      },
      antal:8,
      spar:{
        1:[P.hjulProcent, P.sakertOmojligt, P.forlang, P.pase20],
        2:[P.blandat, P.ungefar, P.ordna, P.samFel],
        3:[P.sistaFargen, P.minstaKulor, P.vilkenPase, P.omojlig]
      }
    },
    'matematik-ak6-forsok-och-teori':{
      titel:'Försök och teori',
      forklaring:[
        '[[Teori]] är den sannolikhet du räknar ut i förväg. Chansen för framsida på ett mynt är 1/2, alltså 50 %.',
        'I ett [[försök]] provar du på riktigt. Teorin säger vad du kan vänta dig. Kastar du ett mynt 40 gånger väntar sig teorin 20 framsidor.',
        'Ett försök blir nästan aldrig exakt som teorin, eftersom slumpen spelar in. Jämför [[andelen|andel]] i försöket med teorin i procent.',
        'Med många försök hamnar andelen oftast närmare teorin. Därför litar man mer på ett försök med många omgångar.'
      ],
      exempel:{ titel:'Exempel: 60 tärningskast', steg:['Teorin för en sexa är 1/6, ungefär 17 %.','Lisa slog en tärning 60 gånger. Teorin väntar sig 60 / 6 = 10 sexor.','Lisa fick 8 sexor. Skillnaden är 10 − 8 = 2 sexor. Det är inte konstigt. Slumpen spelar in.'] },
      ord:{
        'teori':'Den chans du räknar ut innan du provar.',
        'försök':'När du provar på riktigt, till exempel slår en tärning många gånger.',
        'andel':'Hur stor del av alla gånger något hände. Skrivs ofta i procent.'
      },
      antal:8,
      spar:{
        1:[F.vantar, F.skillnadAntal, F.andel, F.narmast],
        2:[F.andelProcent, F.okar, F.procentenheter, F.aliFel],
        3:[F.rattvisTarning, F.lita, F.gissaPase, F.planera]
      }
    }
  }
});

})();
/* === SLUT: sannolikhet-och-statistik (matematik åk 6) === */
/* === SLUT: sannolikhet-och-statistik === */

/* === OMRÅDE: samband-och-forandring === */
/* === OMRÅDE: samband-och-forandring (matematik åk 6) === */
/* Delat skrivs med / som i Lektionsguidens lektioner för åk 4–6. */
(function(){

const BARA = 'Skriv svaret som ett tal, utan enhet.';
const PROC = 'Skriv svaret i procent, som ett tal.';
const KURS = 'Kursen i uppgiften är ett avrundat exempel. Skriv svaret som ett tal, utan enhet.';
const NAMN = ['Amira','Elias','Noah','Sara','Liam','Hiba','Omar','Maja'];
const namn = () => pick(NAMN);
const st = (n, en, fler) => `${fmt(n)} ${n === 1 ? en : fler}`;
/* Genitiv: Sara -> Saras, Elias -> Elias */
const gen = n => /s$/.test(n) ? n : n + 's';
const kr2 = x => Number.isInteger(x) ? fmt(x) : x.toFixed(2).replace('.', ',');

/* ---------- Figurer ---------- */
/* Remsor för blandningar: en ruta per dl. Saft är fylld, vatten är tom. rader = [{namn, saft, vatten}] */
function remsor(rader){
  const B = 24, L = 34, h = 30, gap = 12;
  let t = '';
  rader.forEach((r, i) => {
    const y = 4 + i * (h + gap);
    t += `<text x="4" y="${y + 21}">${r.namn}</text>`;
    for (let k = 0; k < r.saft + r.vatten; k++) {
      t += `<rect x="${L + k * B}" y="${y}" width="${B}" height="${h}" stroke="currentColor" stroke-width="1.5" ${k < r.saft ? 'style="fill:var(--n-terracotta-soft)"' : 'fill="none"'}/>`;
    }
  });
  const aria = rader.map(r => `Remsa${r.namn ? ' ' + r.namn : ''}: ${st(r.saft, 'ruta', 'rutor')} saft och ${st(r.vatten, 'ruta', 'rutor')} vatten`).join('. ');
  return `<svg viewBox="0 0 ${L + 10 * B + 6} ${rader.length * (h + gap) + 2}" role="img" aria-label="${aria}. Varje ruta är 1 dl.">${t}</svg>`;
}

/* Tabell med två rader: rader = [['Antal', 1, 2, '?'], ['Pris (kr)', 4, 8, '?']] */
function tabell(rader, aria){
  const kol = rader[0].length - 1, L = 112, W = 300, cw = (W - L - 4) / kol, h = 34;
  let t = '';
  rader.forEach((r, i) => {
    const y = 4 + i * h;
    t += `<rect x="2" y="${y}" width="${L - 2}" height="${h}" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
    t += `<text x="10" y="${y + 22}">${r[0]}</text>`;
    for (let k = 1; k <= kol; k++) {
      const x = L + (k - 1) * cw, v = String(r[k]);
      t += `<rect x="${x}" y="${y}" width="${cw}" height="${h}" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
      if (v === '?') t += `<circle cx="${x + cw / 2}" cy="${y + h / 2}" r="11" style="fill:var(--n-terracotta-soft);fill-opacity:.35;stroke:currentColor;stroke-width:1.5"/>`;
      t += `<text x="${x + cw / 2}" y="${y + 22}" text-anchor="middle">${v}</text>`;
    }
  });
  return `<svg viewBox="0 0 ${W} ${rader.length * h + 8}" role="img" aria-label="${aria}">${t}</svg>`;
}

/* Graf eller koordinatsystem. linjer: [{pts:[[x,y],…], namn, streckad}]. punkter: [[x,y],…] ritas som prickar. */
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
  /* Linjernas namn står till höger om slutpunkten. Ligger två namn för nära varandra flyttas de isär. */
  const namn = linjer.filter(l => l.namn).map(l => ({ s:l.namn, y:Y(l.pts[l.pts.length - 1][1]) + 5 })).sort((a, b) => a.y - b.y);
  for (let k = 1; k < namn.length; k++) if (namn[k].y - namn[k - 1].y < 16) namn[k].y = namn[k - 1].y + 16;
  const extra = namn.length ? 8 + 8 * Math.max(...namn.map(n => n.s.length)) : 0;
  for (const n of namn) t += `<text x="${R + 7}" y="${n.y}">${n.s}</text>`;
  for (const ln of linjer) {
    t += `<polyline points="${ln.pts.map(p => `${X(p[0])},${Y(p[1])}`).join(' ')}" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"${ln.streckad ? ' stroke-dasharray="7 5"' : ''}/>`;
  }
  for (const p of punkter) t += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5.5" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`;
  return `<svg viewBox="0 0 ${W + extra} ${H}" role="img" aria-label="${aria}">${t}</svg>`;
}
const punktStr = p => `(${fmt(p[0])}, ${fmt(p[1])})`;

/* ---------- Del 1: Lika starkt? (matematik-ak6-samma-forhallande) ---------- */
/* En blandning där andelen saft blir ett helt antal procent */
function blandning(Ts = [4, 5, 10, 20]){
  const T = pick(Ts), a = rnd(1, Math.max(1, Math.floor(T / 2)));
  return { a, v: T - a, T, p: a * 100 / T };
}
const glas = (g) => `${g.a} dl saft och ${g.v} dl vatten`;
const L = {
  /* Spår 1 */
  andelBrak(){ let a, b; do { a = rnd(1, 4); b = rnd(1, 6); } while (a + b > 10 || a === b); const t = a + b, g = gcd(a, t), n = namn();
    return fracQ({ instr:'Skriv svaret som ett bråk, till exempel 2/5. Förkorta så långt det går.',
      prompt:`${n} blandar ${a} dl saft och ${b} dl vatten. Hur stor andel av blandningen är saft?`, answer:{ n:a / g, d:t / g },
      figure:remsor([{ namn:'', saft:a, vatten:b }]),
      hints:['Hur många deciliter är det i hela blandningen?',`Hela blandningen är ${a} + ${b} = ${t} dl. Saften är ${a} av dem. Skriv det som ett bråk.`],
      solution:`Hela blandningen är ${t} dl. Andelen saft är ${a}/${t}${g > 1 ? ` = ${a / g}/${t / g}` : ''}.` }); },
  starkastAvTva(){ const opt = ['Kanna A', 'Kanna B', 'Lika starka'];
    if (Math.random() < .2) { let a, b; do { a = rnd(1, 2); b = rnd(1, 4); } while (a === b || a + b > 5);
      const dubbelA = Math.random() < .5, A = dubbelA ? [2*a, 2*b] : [a, b], B = dubbelA ? [a, b] : [2*a, 2*b], stor = dubbelA ? 'A' : 'B', liten = dubbelA ? 'B' : 'A';
      return choiceQ({ instr:'Välj det som stämmer.', prompt:`Kanna A har ${A[0]} dl saft och ${A[1]} dl vatten. Kanna B har ${B[0]} dl saft och ${B[1]} dl vatten. Vilken saft är starkast?`,
        options:opt, answer:opt[2], figure:remsor([{ namn:'A', saft:A[0], vatten:A[1] }, { namn:'B', saft:B[0], vatten:B[1] }]),
        hints:['Är det lika mycket blandning i båda kannorna?',`Jämför saften och vattnet i kanna ${stor} med kanna ${liten}. Hur många gånger mer är det av varje?`],
        solution:`Kanna ${stor} har dubbelt så mycket saft och dubbelt så mycket vatten som kanna ${liten}. I ${liten} är ${a} av ${a + b} delar saft, i ${stor} är ${2*a} av ${2*(a + b)} delar saft. ${a}/${a + b} = ${2*a}/${2*(a + b)}. Andelen saft är lika, så de är lika starka.`,
        diagnose: () => 'Mest saft betyder inte starkast. Jämför andelen saft. Har både saften och vattnet blivit lika många gånger större?' }); }
    const T = rnd(4, 10), h = Math.ceil(T / 2), a1 = rnd(1, h); let a2; do { a2 = rnd(1, h); } while (a2 === a1);
    const ans = a1 > a2 ? opt[0] : opt[1];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Kanna A har ${a1} dl saft och ${T - a1} dl vatten. Kanna B har ${a2} dl saft och ${T - a2} dl vatten. Vilken saft är starkast?`,
      options:opt, answer:ans, figure:remsor([{ namn:'A', saft:a1, vatten:T - a1 }, { namn:'B', saft:a2, vatten:T - a2 }]),
      hints:['Är det lika mycket blandning i båda kannorna?','Båda kannorna har lika många deciliter. Vilken kanna har flest rutor saft?'],
      solution:`Båda kannorna har ${T} dl. I A är ${a1} av ${T} delar saft, i B är ${a2} av ${T} delar saft. ${ans} har störst andel saft och är starkast.`,
      diagnose: () => 'Räkna rutorna med saft i varje remsa. Båda remsorna är lika långa.' }); },
  tillProcent(){ const T = pick([2, 4, 5, 10]), a = rnd(1, Math.max(1, Math.floor(T / 2))), v = T - a, ans = a * 100 / T;
    const w = []; if (a !== ans) w.push([a, 'Det är antalet deciliter saft. Hur stor del av hela blandningen är det?']);
    if ((a * 100) % v === 0 && a * 100 / v !== ans) w.push([a * 100 / v, 'Du jämförde saften med vattnet. Andelen ska räknas av hela blandningen. Hur många dl är det?']);
    return numQ({ instr:PROC, prompt:`En kanna innehåller ${a} dl saft och ${v} dl vatten. Hur många procent av blandningen är saft?`, answer:ans,
      figure:remsor([{ namn:'', saft:a, vatten:v }]),
      hints:['Hur stor del av hela blandningen är saft? Skriv det som ett bråk först.',`Andelen saft är ${a}/${T}. 1/${T} är ${100 / T} %.`],
      solution:`Hela blandningen är ${T} dl. Andelen saft är ${a}/${T} = ${ans} %.`, wrongs:w }); },
  likaStark(){ const a = rnd(1, 2), b = rnd(a + 1, 4), k = rnd(2, 3);
    const ratt = `${k * a} dl saft och ${k * b} dl vatten`, plus = `${k * a} dl saft och ${b + (k - 1) * a} dl vatten`, byt = `${k * b} dl saft och ${k * a} dl vatten`;
    return choiceQ({ instr:'Välj den blandning som är lika stark.', prompt:`Glas A har ${a} dl saft och ${b} dl vatten. Vilken blandning är lika stark som glas A?`,
      options:[ratt, plus, byt], answer:ratt, figure:remsor([{ namn:'A', saft:a, vatten:b }]),
      hints:[`Om saften blir ${k} gånger så mycket, hur mycket vatten behövs då?`,`Ta både saften och vattnet gånger ${k}: ${a} · ${k} och ${b} · ${k}.`],
      solution:`${a} · ${k} = ${k * a} dl saft och ${b} · ${k} = ${k * b} dl vatten. Andelen saft blir lika stor, ${a}/${a + b}.`,
      diagnose: () => 'Lägger man till lika många deciliter av båda blir blandningen inte lika stark. Har både saften och vattnet blivit lika många gånger större?' }); },

  /* Spår 2 */
  jamforProcent(){ const lika = Math.random() < .25; let A, B;
    do { A = blandning(); B = blandning(); } while (A.T === B.T || (lika ? A.p !== B.p : A.p === B.p));
    const opt = ['Kanna A', 'Kanna B', 'Lika starka'], ans = A.p > B.p ? opt[0] : B.p > A.p ? opt[1] : opt[2];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Kanna A har ${glas(A)}. Kanna B har ${glas(B)}. Vilken saft är starkast?`, options:opt, answer:ans,
      hints:['Hur många procent saft är det i varje kanna?',`Räkna andelen saft av hela blandningen: ${A.a}/${A.T} och ${B.a}/${B.T}. Gör om till procent.`],
      solution:`A: ${A.a}/${A.T} = ${A.p} %. B: ${B.a}/${B.T} = ${B.p} %. ${ans === opt[2] ? 'Andelen saft är lika, så de är lika starka.' : `${ans} har störst andel saft och är starkast.`}`,
      diagnose: () => 'Mest saft betyder inte starkast. Hur stor andel av hela kannan är saft?' }); },
  procentAndel(){ const T = pick([20, 25]), a = rnd(2, 8), v = T - a, ans = a * 100 / T, n = namn();
    const w = [[a, 'Det är antalet deciliter saft. Hur stor del av hela blandningen är det?']];
    if ((a * 100) % v === 0) w.push([a * 100 / v, 'Du jämförde saften med vattnet. Andelen ska räknas av hela blandningen.']);
    return numQ({ instr:PROC, prompt:`Till ett kalas blandar ${n} ${a} dl saft och ${v} dl vatten i en stor skål. Hur många procent av blandningen är saft?`, answer:ans,
      hints:['Hur många deciliter är hela blandningen?',`Hela blandningen är ${T} dl. Andelen saft är ${a}/${T}. Förläng så att nämnaren blir 100.`],
      solution:`Hela blandningen är ${T} dl. ${a}/${T} = ${ans}/100 = ${ans} %.`, wrongs:w }); },
  hurMycketVatten(){ const a = rnd(1, 3), b = rnd(a + 1, a + 5), k = rnd(2, 4), c = k * a, ans = k * b, n = namn();
    return numQ({ instr:BARA, prompt:`I ett recept blandar man ${a} dl saft med ${b} dl vatten. ${n} har ${c} dl saft. Hur många dl vatten behövs för att saften ska bli lika stark?`, answer:ans,
      hints:['Hur många gånger mer saft än i receptet har du?',`${c} dl är ${k} gånger så mycket som ${a} dl. Då behövs ${k} gånger så mycket vatten: ${b} · ${k}.`],
      solution:`${c} dl saft är ${k} gånger så mycket som i receptet. ${b} · ${k} = ${ans} dl vatten.`,
      wrongs:[[b + (c - a), `Du lade till lika många deciliter vatten som saft. Hur många gånger mer saft har ${n}?`],[b, 'Det är vattnet i receptet. Hur mycket vatten behövs till mer saft?']] }); },
  starkastAvTre(){ let G;
    do { G = [blandning(), blandning(), blandning()]; } while (new Set(G.map(g => g.T)).size < 2 || G.filter(g => g.p === Math.max(...G.map(x => x.p))).length > 1);
    const opt = ['Kanna A', 'Kanna B', 'Kanna C'], best = G.findIndex(g => g.p === Math.max(...G.map(x => x.p)));
    return choiceQ({ instr:'Välj den kanna som har starkast saft.', prompt:`Kanna A har ${glas(G[0])}. Kanna B har ${glas(G[1])}. Kanna C har ${glas(G[2])}. Vilken saft är starkast?`, options:opt, answer:opt[best],
      hints:['Hur många procent saft är det i varje kanna?','Dela saften med hela blandningen i varje kanna och gör om till procent.'],
      solution:`${G.map((g, i) => `${opt[i].slice(6)}: ${g.a}/${g.T} = ${g.p} %`).join('. ')}. ${opt[best]} har störst andel saft.`,
      diagnose: () => 'Mest saft eller minst vatten betyder inte starkast. Hur stor andel av hela kannan är saft?' }); },

  /* Spår 3 */
  merAvBada(){ let a, b; do { a = rnd(1, 5); b = rnd(1, 6); } while (a === b || a + b > 8); const d = rnd(1, 2), t = a + b, t2 = t + 2 * d, n = namn();
    const opt = ['Starkare', 'Svagare', 'Lika stark'], ans = b > a ? opt[0] : opt[1];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${n} har ${a} dl saft och ${b} dl vatten. Sedan häller ${n} i ${d} dl saft och ${d} dl vatten till. Hur blir saften jämfört med innan?`, options:opt, answer:ans,
      hints:['Blir andelen saft densamma bara för att du lägger till lika mycket av båda? Räkna andelen före och efter.',`Före: ${a}/${t}. Efter: ${a + d}/${t2}. Gör om till samma nämnare och jämför.`],
      solution:`Före: ${a}/${t} = ${a * t2}/${t * t2}. Efter: ${a + d}/${t2} = ${(a + d) * t}/${t * t2}. Andelen saft har blivit ${ans === opt[0] ? 'större, så saften blev starkare' : 'mindre, så saften blev svagare'}.`,
      diagnose: () => 'Det blir inte lika starkt bara för att du lägger till lika mycket av båda. Jämför andelen saft före och efter.' }); },
  vattenDecimal(){ const a = pick([2, 4]); let b; do { b = rnd(3, 9); } while (b % a === 0); const c = a === 2 ? pick([3, 5, 7]) : pick([2, 6]), ans = c * b / a, n = namn();
    return numQ({ instr:'Skriv svaret som ett tal. Decimaltal skriver du med komma.', prompt:`I ett recept blandar man ${a} dl saft med ${b} dl vatten. ${n} har ${c} dl saft. Hur många dl vatten behövs för att saften ska bli lika stark?`, answer:ans,
      hints:['Hur mycket vatten behövs till 1 dl saft?',`Till 1 dl saft behövs ${b} / ${a} = ${fmt(b / a)} dl vatten. Ta gånger ${c}.`],
      solution:`${b} / ${a} = ${fmt(b / a)} dl vatten per dl saft. ${fmt(b / a)} · ${c} = ${fmt(ans)} dl.`,
      wrongs:[[b + (c - a), `Du ändrade vattnet lika mycket som saften. Hur mycket vatten behövs till 1 dl saft?`]] }); },
  vemHarRatt(){ let X, Y;
    do { X = blandning(); Y = blandning(); } while (X.T === Y.T || !(X.a < Y.a && X.p > Y.p));
    const xA = Math.random() < .5, A = xA ? X : Y, B = xA ? Y : X, svag = xA ? 'B' : 'A', n = namn();
    const opt = ['Kanna A', 'Kanna B', 'Lika starka'], ans = xA ? opt[0] : opt[1];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Kanna A har ${glas(A)}. Kanna B har ${glas(B)}. ${n} säger: ”${svag} är starkast, för där finns mest saft.” Vilken saft är starkast?`, options:opt, answer:ans,
      hints:[`Räcker det att titta på hur mycket saft det finns? Vad mer behöver du veta?`,'Räkna andelen saft av hela blandningen i båda kannorna och gör om till procent.'],
      solution:`A: ${A.a}/${A.T} = ${A.p} %. B: ${B.a}/${B.T} = ${B.p} %. ${ans} är starkast. ${n} tittade bara på mängden saft, men andelen av hela blandningen avgör.`,
      diagnose: () => 'Mest saft betyder inte starkast. Hur stor andel av hela kannan är saft?' }); },
  forhallande(){ const T = pick([4, 5, 10, 20]), a = rnd(1, T === 4 ? 1 : 3), b = T - a, ans = a * 100 / T;
    const w = [[a, 'Det är antalet delar saft. Hur stor andel av hela blandningen är det?']];
    if ((a * 100) % b === 0 && a * 100 / b !== ans) w.push([a * 100 / b, 'Du jämförde saften med vattnet. Hur många delar är hela blandningen?']);
    return numQ({ instr:PROC, prompt:`En saft ska blandas i förhållandet ${st(a, 'del', 'delar')} saft på ${b} delar vatten. Hur många procent av den färdiga blandningen är saft?`, answer:ans,
      hints:['Hur många delar är det sammanlagt?',`Sammanlagt ${a} + ${b} = ${T} delar. Saften är ${a} av dem.`],
      solution:`Hela blandningen är ${T} delar. Andelen saft är ${a}/${T} = ${ans} %.`, wrongs:w }); }
};

/* ---------- Del 2: Proportionellt eller inte? (matematik-ak6-proportionellt-eller-inte) ---------- */
const PRIS = [
  { x:'Antal bad', y:'Pris (kr)', ks:[30, 35, 40, 45], sak:'priset för bad i en simhall', fraga:'Vad kostar 1 bad?', en:'bad', fl:'bad' },
  { x:'Antal timmar', y:'Pris (kr)', ks:[60, 70, 80, 90], sak:'priset för att hyra en kanot', fraga:'Vad kostar det att hyra kanoten i 1 timme?', en:'timme', fl:'timmar' },
  { x:'Antal block', y:'Pris (kr)', ks:[9, 11, 12, 14], sak:'priset för block', fraga:'Vad kostar 1 block?', en:'block', fl:'block' }
];
const HYRA = [
  { x:'Timmar', sak:'att hyra en kanot', en:'timme', fl:'timmar' },
  { x:'Dagar', sak:'att hyra en cykel', en:'dag', fl:'dagar' }
];
const PROP1 = ['Äpplen kostar 6 kr styck. Antal äpplen och pris.','En kran droppar 2 dl vatten i timmen. Antal timmar och mängd vatten.','Varje fotbollslag har 11 spelare. Antal lag och antal spelare.','En snigel kryper 4 cm i minuten. Antal minuter och sträcka.'];
const INTE1 = {
  'En klätterhall tar 100 kr i medlemsavgift och 20 kr per besök. Antal besök och kostnad.':'Vad kostar 0 besök? Medlemsavgiften gör att 0 inte ger 0.',
  'En pizza delas lika. Antal personer och hur stor bit var och en får.':'Fler personer ger mindre bitar. Blir det dubbelt så mycket när antalet blir dubbelt?',
  'Klockslag under en dag och temperaturen ute.':'Blir det dubbelt så varmt klockan 12 som klockan 6? Temperaturen följer inte klockan på det sättet.',
  'Ett ljus är 20 cm långt och brinner ner 2 cm i timmen. Antal timmar och ljusets längd.':'Ljuset blir kortare. Vad är längden efter 0 timmar?'
};
const PROP3 = ['Ett recept har 3 dl mjöl till 2 personer. Antal personer och mängd mjöl.','Bananer kostar 25 kr per kilo. Antal kilo och pris.','En cyklist cyklar i jämn fart, 15 km i timmen. Antal timmar och sträcka.','Varje paket har 6 burkar. Antal paket och antal burkar.'];
const INTE3 = {
  'Ett gym kostar 200 kr i månaden, hur mycket man än tränar. Antal besök och kostnad.':'Kostnaden är lika hur många gånger man än tränar. Ger dubbelt så många besök dubbelt så hög kostnad?',
  'Köp 3, betala för 2: varje glass kostar 15 kr. Antal glassar och pris.':'Vad kostar 3 glassar? Är det 3 gånger så mycket som 1 glass?',
  'En pizza delas lika. Antal personer och hur stor bit var och en får.':'Fler personer ger mindre bitar. Blir det dubbelt så mycket när antalet blir dubbelt?',
  'En taxi tar 45 kr i startavgift och 12 kr per km. Antal km och pris.':'Vad kostar 0 km? Startavgiften gör att 0 inte ger 0.',
  'En planta är 10 cm hög och växer 2 cm i veckan. Antal veckor och höjd.':'Hur hög är plantan efter 0 veckor? Ger 0 noll?'
};
/* Korta förklaringar till lösningen i hittaProp: varför sambandet är eller inte är proportionellt */
const PROP3_VARFOR = {
  [PROP3[0]]:'2 personer behöver 3 dl mjöl och 4 personer behöver 6 dl. 0 personer behöver 0 dl.',
  [PROP3[1]]:'1 kilo kostar 25 kr och 2 kilo kostar 50 kr. 0 kilo kostar 0 kr.',
  [PROP3[2]]:'På 1 timme blir det 15 km och på 2 timmar 30 km. 0 timmar ger 0 km.',
  [PROP3[3]]:'1 paket har 6 burkar och 2 paket har 12 burkar. 0 paket ger 0 burkar.'
};
const INTE3_VARFOR = {
  'Ett gym kostar 200 kr i månaden, hur mycket man än tränar. Antal besök och kostnad.':'Gymmet kostar 200 kr både för 1 och för 2 besök.',
  'Köp 3, betala för 2: varje glass kostar 15 kr. Antal glassar och pris.':'3 glassar kostar 30 kr, inte 3 · 15 = 45 kr.',
  'En pizza delas lika. Antal personer och hur stor bit var och en får.':'Fler personer ger mindre bitar, inte större.',
  'En taxi tar 45 kr i startavgift och 12 kr per km. Antal km och pris.':'0 km kostar 45 kr, inte 0 kr.',
  'En planta är 10 cm hög och växer 2 cm i veckan. Antal veckor och höjd.':'Efter 0 veckor är plantan 10 cm, inte 0 cm.'
};
const P = {
  /* Spår 1 */
  vardetFor1(){ const c = pick(PRIS), k = pick(c.ks), xs = pick([[2, 4, 6], [2, 3, 5], [3, 5, 8]]);
    return numQ({ instr:BARA, prompt:`Tabellen visar ${c.sak}. Sambandet är proportionellt. ${c.fraga}`, answer:k,
      figure:tabell([[c.x, ...xs], [c.y, ...xs.map(x => x * k)]], `En tabell. ${xs.map(x => `${st(x, c.en, c.fl)}: ${x * k} kr`).join(', ')}.`),
      hints:['I ett proportionellt samband är värdet för 1 lika i varje kolumn. Hur räknar du ut det?',`Dela priset med antalet: ${k * xs[0]} / ${xs[0]}.`],
      solution:`${k * xs[0]} / ${xs[0]} = ${k}. Det stämmer i varje kolumn, till exempel ${k * xs[2]} / ${xs[2]} = ${k}.`,
      wrongs:[[k * xs[0], `Det är priset för ${st(xs[0], c.en, c.fl)}. Hur får du priset för 1?`]] }); },
  dubbeltKoll(){ const c = pick(HYRA), prop = Math.random() < .5, S = pick([20, 30, 40]), r = pick([40, 50, 60]), k = S + r;
    const v = prop ? [k, 2 * k, 3 * k] : [S + r, S + 2 * r, S + 3 * r];
    const opt = ['Ja. Värdet för 1 är lika i varje kolumn.', `Nej. 2 ${c.fl} kostar inte dubbelt så mycket som 1 ${c.en}.`, 'Nej. Priset ökar inte lika mycket varje gång.'];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Tabellen visar vad det kostar ${c.sak}. Är sambandet proportionellt?`, options:opt, answer:prop ? opt[0] : opt[1],
      figure:tabell([[c.x, 1, 2, 3], ['Pris (kr)', ...v]], `En tabell. 1 ${c.en}: ${v[0]} kr, 2 ${c.fl}: ${v[1]} kr, 3 ${c.fl}: ${v[2]} kr.`),
      hints:[`Kostar 2 ${c.fl} dubbelt så mycket som 1 ${c.en}?`,`Räkna ${v[0]} · 2 och jämför med priset för 2 ${c.fl}.`],
      solution: prop ? `${v[0]} · 2 = ${2 * v[0]}, och 2 ${c.fl} kostar ${v[1]} kr. Värdet för 1 är ${k} kr i varje kolumn. Sambandet är proportionellt.`
        : `${v[0]} · 2 = ${2 * v[0]}, men 2 ${c.fl} kostar ${v[1]} kr. Sambandet är inte proportionellt. Priset ökar lika mycket varje gång, men det räcker inte.`,
      diagnose: () => `Använd kontrollen med dubbelt: kostar 2 ${c.fl} dubbelt så mycket som 1 ${c.en}?` }); },
  sortera(){ const p = pick(PROP1), inte = shuffle(Object.keys(INTE1)).slice(0, 2);
    return choiceQ({ instr:'Välj det samband som är proportionellt.', prompt:'Vilket samband är proportionellt?', options:[p, ...inte], answer:p,
      hints:['Om det ena blir dubbelt så stort, blir det andra också dubbelt så stort?','Pröva med tal. Vad blir det för 1 och för 2? Och ger 0 noll?'],
      solution:`”${p}” Här ger dubbelt så många dubbelt så mycket, och 0 ger 0. Det är proportionellt.`,
      diagnose: raw => INTE1[raw] || 'Pröva kontrollerna: ger 0 noll, och ger dubbelt dubbelt?' }); },
  dubbeltPris(){ const c = pick(HYRA), a = c.en === 'timme' ? 2 : rnd(2, 4), m = rnd(2, 3), k = pick([40, 50, 60, 70]), A = a * k, ans = m * A;
    const gang = m === 2 ? 'dubbelt så' : '3 gånger så';
    return numQ({ instr:BARA, prompt:`Det kostar ${A} kr ${c.sak} i ${a} ${c.fl}. Sambandet är proportionellt. Vad kostar det i ${m * a} ${c.fl}?`, answer:ans,
      hints:[`Hur många gånger fler ${c.fl} är ${m * a} än ${a}?`,`${m * a} ${c.fl} är ${gang} många. Då kostar det ${gang} mycket: ${A} · ${m}.`],
      solution:`${m * a} är ${gang} många som ${a}. ${A} · ${m} = ${ans} kr.`,
      wrongs:[[A, `Det är priset för ${a} ${c.fl}. Vad kostar fler ${c.fl}?`]] }); },

  /* Spår 2 */
  treListor(){ const k = pick([60, 70, 80, 90]), S = pick([20, 30, 40]), r = pick([40, 50]);
    const lista = v => `1 timme ${v[0]} kr, 2 timmar ${v[1]} kr, 4 timmar ${v[2]} kr`;
    const prop = lista([k, 2 * k, 4 * k]), start = lista([S + r, S + 2 * r, S + 4 * r]), fri = lista([k, 2 * k, 3 * k]);
    return choiceQ({ instr:'Välj den prislista som är proportionell.', prompt:'Tre ställen hyr ut kanoter. Vilken prislista är proportionell?', options:[prop, start, fri], answer:prop,
      hints:['Vad kostar 1 timme om du räknar från varje del av listan?','Dela priset med antalet timmar i varje del. I ett proportionellt samband blir det samma varje gång.'],
      solution:`”${prop}”: ${k} kr för 1 timme varje gång. I de andra listorna ändras priset för 1 timme.`,
      diagnose: () => 'Det räcker inte att två delar stämmer. Dela priset med antalet timmar i alla delar.' }); },
  vilkenKontroll(){ const S = pick([40, 50, 60]), r = pick([40, 50, 60]), v = [S + r, S + 2 * r, S + 3 * r], n = namn();
    const ratt = '2 dagar kostar inte dubbelt så mycket som 1 dag';
    return choiceQ({ instr:'Välj den kontroll som visar att det inte är proportionellt.', prompt:`Tabellen visar priset för att hyra en cykel. ${n} säger: ”Det är proportionellt, för det ökar med ${r} kr varje dag.” Vad visar att ${n} har fel?`,
      options:[ratt, `Priset ökar med ${r} kr varje dag`, 'Priset blir högre när man hyr fler dagar'], answer:ratt,
      figure:tabell([['Dagar', 1, 2, 3], ['Pris (kr)', ...v]], `En tabell. 1 dag: ${v[0]} kr, 2 dagar: ${v[1]} kr, 3 dagar: ${v[2]} kr.`),
      hints:['Vilken av kontrollerna kan du pröva med tabellen? Ger dubbelt dubbelt?',`1 dag kostar ${v[0]} kr. Vad borde 2 dagar kosta om det vore proportionellt?`],
      solution:`Om det vore proportionellt skulle 2 dagar kosta ${v[0]} · 2 = ${2 * v[0]} kr. Men de kostar ${v[1]} kr. Att priset ökar lika mycket varje dag räcker inte.`,
      diagnose: () => 'Det du valde stämmer, men det visar inte om sambandet är proportionellt. Vilken kontroll säger nej?' }); },
  saknas(){ const c = pick(PRIS), k = pick(c.ks), xs = pick([[2, 3, 5, 8], [3, 4, 6, 9], [2, 5, 6, 10]]), i = rnd(1, 3), ans = k * xs[i];
    const rad = xs.map((x, j) => j === i ? '?' : x * k);
    return numQ({ instr:BARA, prompt:`Tabellen visar ${c.sak}. Sambandet är proportionellt. Vilket tal ska stå i den markerade rutan?`, answer:ans,
      figure:tabell([[c.x, ...xs], [c.y, ...rad]], `En tabell. ${xs.map((x, j) => j === i ? `priset för ${st(x, c.en, c.fl)} saknas` : `${st(x, c.en, c.fl)}: ${x * k} kr`).join(', ')}.`),
      hints:['Vad är värdet för 1?',`${k * xs[0]} / ${xs[0]} = ${k}. Ta sedan ${k} · ${xs[i]}.`],
      solution:`Värdet för 1: ${k * xs[0]} / ${xs[0]} = ${k}. ${k} · ${xs[i]} = ${ans}.`,
      wrongs:[[k * xs[i - 1] + (xs[i] - xs[i - 1]), `Du lade till lika mycket som antalet ökade. Men vad kostar 1 ${c.en}?`]] }); },
  nollRacker(){ const prop = Math.random() < .5; let v, x, y, sak;
    if (prop) { const k = rnd(3, 6); v = [0, k, 2 * k, 3 * k]; x = 'Minuter'; y = 'Sträcka (cm)'; sak = 'hur långt en snigel har krupit'; }
    else { const i = rnd(1, 3), d = rnd(1, 2); v = [0, i, 2 * i + d, 3 * i + 3 * d]; x = 'Veckor'; y = 'Höjd (cm)'; sak = 'hur mycket en planta har vuxit'; }
    const opt = ['Ja. Värdet för 1 är lika i varje kolumn.', 'Nej. Värdet för 1 är inte lika i varje kolumn.', 'Ja. 0 ger 0, och då räcker det.'];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Tabellen visar ${sak}. Den börjar med 0 och 0. Är sambandet proportionellt?`, options:opt, answer:prop ? opt[0] : opt[1],
      figure:tabell([[x, 0, 1, 2, 3], [y, ...v]], `En tabell. ${[0, 1, 2, 3].map(j => `${j}: ${v[j]} cm`).join(', ')}.`),
      hints:['Räcker det att 0 ger 0? Pröva en kontroll till.','Dela värdet med antalet i varje kolumn, utom 0. Blir det lika varje gång?'],
      solution: prop ? `${v[1]} / 1 = ${v[1]}, ${v[2]} / 2 = ${v[1]} och ${v[3]} / 3 = ${v[1]}. Värdet för 1 är lika, så sambandet är proportionellt.`
        : `${v[1]} / 1 = ${v[1]}, men ${v[2]} / 2 = ${fmt(v[2] / 2)}. Värdet för 1 är inte lika, så sambandet är inte proportionellt, fast 0 ger 0.`,
      diagnose: () => 'Att 0 ger 0 räcker inte ensamt. Är värdet för 1 lika i varje kolumn?' }); },

  /* Spår 3 */
  hittaProp(){ const p = pick(PROP3), inte = shuffle(Object.keys(INTE3)).slice(0, 2);
    return choiceQ({ instr:'Välj det samband som är proportionellt.', prompt:'Vilket samband är proportionellt?', options:[p, ...inte], answer:p,
      hints:['Pröva varje samband med tal. Vad blir det för 0, för 1 och för 2?','Proportionellt betyder att 0 ger 0 och att dubbelt ger dubbelt, hela vägen.'],
      solution:`”${p}” Det sambandet är proportionellt: ${PROP3_VARFOR[p]} De andra är inte proportionella. ${inte.map(x => INTE3_VARFOR[x]).join(' ')}`,
      diagnose: raw => INTE3[raw] || 'Pröva kontrollerna: ger 0 noll, och ger dubbelt dubbelt?' }); },
  erbjudande(){ const p = pick([8, 10, 12, 15]), n = rnd(3, 4);
    const pris = [1, 2, 3, 4, 5].map(i => i < n ? i * p : (i - 1) * p);
    return numQ({ instr:'Skriv antalet som ett tal.', prompt:`Tabellen visar priset för glass i en kiosk. Kiosken har ett erbjudande: köp ${n}, betala för ${n - 1}. Vid hur många glassar slutar sambandet att vara proportionellt?`, answer:n,
      figure:tabell([['Antal glassar', 1, 2, 3, 4, 5], ['Pris (kr)', ...pris]], `En tabell. ${pris.map((v, i) => `${st(i + 1, 'glass', 'glassar')}: ${v} kr`).join(', ')}.`),
      hints:['Vad kostar 1 glass? Stämmer det i varje kolumn?','Räkna antalet · priset för en i varje kolumn och jämför med tabellen.'],
      solution:`1 glass kostar ${p} kr. Upp till ${n - 1} glassar stämmer det: ${n - 1} · ${p} = ${(n - 1) * p}. Men ${n} glassar kostar ${(n - 1) * p} kr och inte ${n * p} kr. Där slutar sambandet att vara proportionellt.`,
      wrongs:[[n - 1, `${n - 1} glassar kostar ${(n - 1) * p} kr. Det är ${n - 1} · ${p}, så där stämmer det. Titta på nästa kolumn.`],[n + 1, `Titta på kolumnen före. Kostar ${n} glassar ${n} · ${p} kr?`]] }); },
  startavgift(){ const c = pick(HYRA), S = pick([20, 30, 40, 50]), r = pick([40, 50, 60]), v = [S + r, S + 2 * r, S + 3 * r];
    return numQ({ instr:BARA, prompt:`Tabellen visar vad det kostar ${c.sak}. I priset ingår en startavgift. Hur stor är startavgiften?`, answer:S,
      figure:tabell([[c.x, 1, 2, 3], ['Pris (kr)', ...v]], `En tabell. 1 ${c.en}: ${v[0]} kr, 2 ${c.fl}: ${v[1]} kr, 3 ${c.fl}: ${v[2]} kr.`),
      hints:[`Hur mycket dyrare blir det för varje ${c.en} till?`,`Varje ${c.en} till kostar ${v[1]} − ${v[0]} = ${r} kr. Vad kostar det då för 0 ${c.fl}?`],
      solution:`Varje ${c.en} kostar ${r} kr. 1 ${c.en} kostar ${v[0]} kr, så startavgiften är ${v[0]} − ${r} = ${S} kr. Eftersom 0 ${c.fl} inte ger 0 kr är sambandet inte proportionellt.`,
      wrongs:[[r, `Det är vad varje ${c.en} kostar. Vad betalar du utöver ${c.fl === 'timmar' ? 'timmarna' : 'dagarna'}?`],[v[0], `Det är priset för 1 ${c.en}. Hur mycket av det är för själva ${c.en === 'timme' ? 'timmen' : 'dagen'}?`]].filter(x => x[0] !== S) }); },
  alltid(){ const ratt = pick(['Om antalet blir 3 gånger så stort, blir priset 3 gånger så stort.','Om antalet blir hälften så stort, blir priset hälften så stort.','Om antalet blir 10 gånger så stort, blir priset 10 gånger så stort.']);
    const fel = shuffle(['Om antalet ökar med 1, ökar priset med 1 kr.','Priset är alltid större än antalet.','Om antalet ökar med 2, blir priset dubbelt så stort.']).slice(0, 2);
    return choiceQ({ instr:'Välj det påstående som alltid stämmer.', prompt:'Ett samband mellan antal och pris är proportionellt. Vilket påstående stämmer alltid?', options:[ratt, ...fel], answer:ratt,
      hints:['Tänk på ett exempel: 1 styck kostar 5 kr. Vad kostar 3 styck? Stämmer påståendet?','Pröva varje påstående med två olika exempel. Det som stämmer alltid håller för alla.'],
      solution:`I ett proportionellt samband är priset för 1 lika hela tiden. Därför blir priset lika många gånger större eller mindre som antalet. ”${ratt}”`,
      diagnose: () => 'Pröva påståendet med ett exempel, till exempel 1 styck för 0,50 kr eller 1 styck för 20 kr. Stämmer det då?' }); }
};

/* ---------- Del 3: Från tabell till graf (matematik-ak6-tabell-till-graf) ---------- */
const SAKER = [
  { ett:'Ett klistermärke', en:'klistermärke', fl:'klistermärken' }, { ett:'En penna', en:'penna', fl:'pennor' },
  { ett:'Ett vykort', en:'vykort', fl:'vykort' }, { ett:'En bulle', en:'bulle', fl:'bullar' }
];
const prisGraf = (k, s, punkter = []) => graf({ linjer:[{ pts:[[0, 0], [10, 10 * k]] }], punkter, xmax:10, ymax:10 * k, xstep:1, ystep:k, xlabStep:2, ylabStep:2 * k,
  xlab:`Antal ${s.fl}`, ylab:'Pris (kr)',
  aria:`En graf med antal ${s.fl} från 0 till 10 och pris från 0 till ${10 * k} kr. En rak linje går från origo till ${10 * k} kr vid 10 ${s.fl}.${punkter.length ? ` Punkten ${andList(punkter.map(punktStr))} är markerad.` : ''}` });
const LINJER = {
  prop: { pts:[[0, 0], [10, 40]], txt:'en rak linje från origo till 40 vid x = 10' },
  start: S => ({ pts:[[0, S], [10, S + 20]], txt:`en rak linje som börjar vid ${S} och går till ${S + 20} vid x = 10` }),
  kurva: { pts:[[0, 0], [2, 2], [4, 8], [6, 18], [8, 32], [10, 50]], txt:'en böjd linje från origo som blir brantare och brantare, till 50 vid x = 10' }
};
const T = {
  /* Spår 1 */
  punkt(){ const s = pick(SAKER); let k, n; do { k = rnd(2, 5); n = rnd(2, 6); } while (n === 2 && k === 2);
    const ratt = `(${n}, ${n * k})`;
    return choiceQ({ instr:'Välj den punkt som stämmer.', prompt:`${s.ett} kostar ${k} kr. Du sätter ut en punkt för ${n} ${s.fl}: antal åt höger, pris uppåt. Vilken punkt är rätt?`,
      options:[ratt, `(${n * k}, ${n})`, `(${n}, ${n + k})`], answer:ratt,
      hints:[`Vad kostar ${n} ${s.fl}?`,`${n} · ${k} = ${n * k}. Först skrivs antalet, sedan priset.`],
      solution:`${n} ${s.fl} kostar ${n} · ${k} = ${n * k} kr. Antalet först, priset sedan: ${ratt}.`,
      diagnose: () => 'Först kommer talet på den vågräta axeln, alltså antalet. Sedan priset. Vad kostar alla tillsammans?' }); },
  lasAv(){ const s = pick(SAKER), k = rnd(2, 5), n = pick([3, 5, 7, 9]), ans = n * k;
    return numQ({ instr:BARA, prompt:`Grafen visar priset för ${s.fl}. Vad kostar ${st(n, s.en, s.fl)}?`, answer:ans, figure:prisGraf(k, s),
      hints:[`Hitta ${n} på den vågräta axeln. Gå rakt upp till linjen. Vilket pris står till vänster?`,`Varje steg åt höger ger ${k} kr uppåt. ${n} steg ger ${n} · ${k}.`],
      solution:`Vid ${n} på den vågräta axeln är linjen vid ${ans} kr. ${st(n, s.en, s.fl)} kostar ${ans} kr.`,
      wrongs: n === ans ? [] : [[n, 'Det är antalet. Vilket pris står till vänster, i höjd med linjen?']] }); },
  vadKostar1(){ const s = pick(SAKER), k = rnd(2, 5), m = pick([4, 5, 6, 8]);
    return numQ({ instr:BARA, prompt:`Grafen visar priset för ${s.fl}. Punkten visar att ${m} ${s.fl} kostar ${m * k} kr. Vad kostar 1 ${s.en}?`, answer:k, figure:prisGraf(k, s, [[m, m * k]]),
      hints:['Om priset delas lika på alla, hur mycket blir det för en? Du kan också gå 1 steg åt höger från origo.',`${m * k} / ${m}.`],
      solution:`${m * k} / ${m} = ${k}. 1 ${s.en} kostar ${k} kr. Det syns också i grafen: ett steg åt höger ger ${k} kr uppåt.`,
      wrongs:[[m * k, `Det är priset för ${m} ${s.fl}. Vad kostar 1?`],[m, 'Det är antalet. Vad kostar en?']] }); },
  genomOrigo(){ const s = pick(SAKER), k = rnd(2, 5), ratt = `0 ${s.fl} kostar 0 kr`;
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Grafen visar priset för ${s.fl}. Varför går linjen genom origo, punkten (0, 0)?`,
      options:[ratt, 'Alla linjer börjar i origo', `1 ${s.en} kostar 0 kr`], answer:ratt, figure:prisGraf(k, s),
      hints:['Vad betyder punkten (0, 0)? Vad är antalet och vad är priset där?','Först antalet, sedan priset. Vad kostar det om du inte köper något?'],
      solution:`Punkten (0, 0) betyder 0 ${s.fl} och 0 kr. Köper du inget kostar det inget. Därför går linjen genom origo.`,
      diagnose: () => 'Punkten (0, 0) betyder 0 på båda axlarna. Hur många köper du, och vad kostar det?' }); },

  /* Spår 2 */
  treLinjer(){ const S = pick([10, 15]), typer = shuffle(['prop', 'start', 'kurva']), bok = ['A', 'B', 'C'];
    const lin = typer.map((t, i) => { const l = t === 'start' ? LINJER.start(S) : LINJER[t]; return { pts:l.pts, namn:bok[i], txt:l.txt, t }; });
    const ratt = `Linje ${bok[typer.indexOf('prop')]}`, startL = `Linje ${bok[typer.indexOf('start')]}`;
    return choiceQ({ instr:'Välj den linje som visar ett proportionellt samband.', prompt:'Vilken linje visar ett proportionellt samband?', options:bok.map(b => `Linje ${b}`), answer:ratt,
      figure:graf({ linjer:lin, xmax:10, ymax:50, xstep:1, ystep:5, xlabStep:2, ylabStep:10, xlab:'x', ylab:'y',
        aria:`Ett koordinatsystem med tre linjer. ${lin.map(l => `Linje ${l.namn}: ${l.txt}`).join('. ')}.` }),
      hints:['Hur ser grafen ut för ett proportionellt samband? Tänk på två saker.','Linjen ska vara rak och gå genom origo, punkten (0, 0).'],
      solution:`${ratt} är rak och går genom origo. ${startL} är rak men börjar inte i origo. Linje ${bok[typer.indexOf('kurva')]} går genom origo men är böjd.`,
      diagnose: raw => raw === startL ? 'Linjen är rak, men går den genom origo?' : 'Linjen går genom origo, men är den rak?' }); },
  omvant(){ const k = pick([15, 20, 25, 30]), n = rnd(3, 9), Y = n * k;
    return numQ({ instr:BARA, prompt:`Grafen visar priset för biljetter. Hur många biljetter får du för ${Y} kr?`, answer:n,
      figure:graf({ linjer:[{ pts:[[0, 0], [10, 10 * k]] }], xmax:10, ymax:10 * k, xstep:1, ystep:k, xlabStep:2, ylabStep:2 * k, xlab:'Antal biljetter', ylab:'Pris (kr)',
        aria:`En graf med antal biljetter från 0 till 10 och pris från 0 till ${10 * k} kr. En rak linje går från origo till ${10 * k} kr vid 10 biljetter.` }),
      hints:[`Hitta ${Y} kr på den lodräta axeln. Gå rakt åt höger till linjen.`,'Gå sedan rakt ner och läs av antalet. Kontrollera med priset för 1 biljett.'],
      solution:`Vid ${Y} kr når du linjen ovanför ${n}. 1 biljett kostar ${k} kr, och ${Y} / ${k} = ${n}. Du får ${n} biljetter.`,
      wrongs:[[Y, 'Det är priset. Hur många biljetter står under den punkten?']] }); },
  taxiStart(){ const S = pick([40, 50, 60]), b = pick([8, 10]);
    return numQ({ instr:BARA, prompt:'Grafen visar priset för två taxibolag. Taxi B:s linje börjar inte i origo. Vad kostar Taxi B innan bilen har kört något?', answer:S,
      figure:graf({ linjer:[{ pts:[[0, 0], [10, 200]], namn:'Taxi A' }, { pts:[[0, S], [10, S + 10 * b]], namn:'Taxi B', streckad:true }], xmax:10, ymax:200, xstep:1, ystep:10, xlabStep:2, ylabStep:50, xlab:'Sträcka (km)', ylab:'Pris (kr)',
        aria:`En graf med sträcka från 0 till 10 km och pris från 0 till 200 kr. Taxi A: en rak linje från origo till 200 kr vid 10 km. Taxi B: en streckad rak linje från ${S} kr vid 0 km till ${S + 10 * b} kr vid 10 km.` }),
      hints:['Var på den vågräta axeln står du innan taxin har kört något?','Läs av var Taxi B:s streckade linje börjar på den lodräta axeln, vid 0 km.'],
      solution:`Taxi B:s linje börjar vid ${S} kr när sträckan är 0 km. Det är en startavgift. Därför är priset för Taxi B inte proportionellt.`,
      wrongs:[[0, 'Det gäller Taxi A. Var börjar den streckade linjen för Taxi B?']] }); },
  punktPaLinje(){ const k = rnd(2, 9), [a, b, c] = shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 3), ans = k * c;
    return numQ({ instr:BARA, prompt:`Punkterna (${a}, ${k * a}) och (${b}, ${k * b}) ligger på en rak linje genom origo. Vilket y-värde har punkten på linjen där x = ${c}?`, answer:ans,
      hints:['Hur mycket ökar y när x ökar med 1?',`${k * a} / ${a} = ${k}. Varje steg åt höger ger ${k} uppåt. Ta ${c} · ${k}.`],
      solution:`y är ${k} gånger x, eftersom ${k * a} / ${a} = ${k}. När x = ${c} är y = ${c} · ${k} = ${ans}.`,
      wrongs:[[k * b + (c - b), `Du ändrade y lika mycket som x. Hur mycket ökar y när x ökar med 1?`]] }); },

  /* Spår 3 */
  lutning(){ const k = pick([22, 24, 26, 28]);
    return numQ({ instr:BARA, prompt:'Grafen visar priset för äpplen. Vad kostar 1 kg?', answer:k,
      figure:graf({ linjer:[{ pts:[[0, 0], [10, 10 * k]] }], xmax:10, ymax:300, xstep:1, ystep:20, xlabStep:2, ylabStep:100, xlab:'Vikt (kg)', ylab:'Pris (kr)',
        aria:`En graf med vikt från 0 till 10 kg och pris från 0 till 300 kr, med rutlinjer var 20:e krona. En rak linje går från origo till ${10 * k} kr vid 10 kg.` }),
      hints:['Var går linjen genom en punkt där du kan läsa av exakt?',`Vid 10 kg är priset ${10 * k} kr. Dela med 10.`],
      solution:`Linjen går genom (10, ${10 * k}). 10 kg kostar ${10 * k} kr, så 1 kg kostar ${10 * k} / 10 = ${k} kr. Varje steg åt höger ger ${k} kr uppåt.`,
      wrongs:[[10 * k, 'Det är priset för 10 kg. Vad kostar 1 kg?']] }); },
  korsas(){ let a, b, x0, S;
    do { a = pick([15, 20, 25]); b = pick([5, 10]); x0 = rnd(2, 8); S = x0 * (a - b); } while (b >= a || S > 90 || S + 10 * b > 250);
    const ymax = Math.ceil(Math.max(10 * a, S + 10 * b) / 50) * 50;
    return numQ({ instr:BARA, prompt:`Taxi A kostar ${a} kr per km. Taxi B kostar ${S} kr i startavgift och ${b} kr per km. Vid hur många km kostar de lika mycket?`, answer:x0,
      figure:graf({ linjer:[{ pts:[[0, 0], [10, 10 * a]], namn:'Taxi A' }, { pts:[[0, S], [10, S + 10 * b]], namn:'Taxi B', streckad:true }], xmax:10, ymax, xstep:1, ystep:10, xlabStep:2, ylabStep:50, xlab:'Sträcka (km)', ylab:'Pris (kr)',
        aria:`En graf med sträcka från 0 till 10 km och pris från 0 till ${ymax} kr. Taxi A: en rak linje från origo till ${10 * a} kr vid 10 km. Taxi B: en streckad rak linje från ${S} kr vid 0 km till ${S + 10 * b} kr vid 10 km.` }),
      hints:['Var korsar linjerna varandra? Läs av på den vågräta axeln.',`Du kan också räkna: Taxi B börjar ${S} kr dyrare, men blir ${a - b} kr billigare för varje km. Hur många km tar det att ta igen ${S} kr?`],
      solution:`Linjerna korsas vid ${x0} km. Då kostar båda ${a * x0} kr: ${x0} · ${a} = ${a * x0} och ${S} + ${x0} · ${b} = ${a * x0}. På kortare resor är Taxi A billigast, på längre resor Taxi B.`,
      wrongs:[[S, 'Det är startavgiften för Taxi B. Var korsar linjerna varandra?']] }); },
  arDetProp(){ const t = pick(['prop', 'start', 'kurva']), S = pick([10, 15, 20]), l = t === 'start' ? LINJER.start(S) : LINJER[t];
    const opt = ['Ja. Linjen är rak och går genom origo.', 'Nej. Linjen går inte genom origo.', 'Nej. Linjen är inte rak.', 'Ja. Det räcker att linjen går uppåt.'];
    const ans = t === 'prop' ? opt[0] : t === 'start' ? opt[1] : opt[2];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:'Grafen visar ett samband. Är sambandet proportionellt?', options:opt, answer:ans,
      figure:graf({ linjer:[{ pts:l.pts }], xmax:10, ymax:50, xstep:1, ystep:5, xlabStep:2, ylabStep:10, xlab:'x', ylab:'y', aria:`Ett koordinatsystem med ${l.txt}.` }),
      hints:['Vilka två saker gäller för grafen till ett proportionellt samband?','Är linjen rak? Går den genom origo? Båda måste stämma.'],
      solution: t === 'prop' ? 'Linjen är rak och går genom origo. Sambandet är proportionellt.' : t === 'start' ? `Linjen är rak, men den börjar vid ${S} och inte i origo. Sambandet är inte proportionellt.` : 'Linjen går genom origo, men den är böjd. Sambandet är inte proportionellt.',
      diagnose: () => 'Kontrollera båda sakerna: är linjen rak, och går den genom origo?' }); },
  felPunkt(){ const k = rnd(2, 5), j = rnd(2, 5), d = pick([-2, -1, 1, 2, 3]), n = namn();
    const pts = [1, 2, 3, 4, 5].map(x => [x, x === j ? x * k + d : x * k]), fel = j * k + d, ans = j * k;
    return numQ({ instr:BARA, prompt:`${n} ritar grafen för ett proportionellt samband och sätter ut punkterna ${andList(pts.map(punktStr))}. En punkt är fel. Vilket y-värde ska den punkten ha?`, answer:ans,
      figure:graf({ punkter:pts, xmax:6, ymax:6 * k, xstep:1, ystep:1, ylabStep:k, xlab:'x', ylab:'y', aria:`Ett koordinatsystem med punkterna ${andList(pts.map(punktStr))}.` }),
      hints:['Hur mycket ökar y när x ökar med 1? Gäller det för alla punkter?','Räkna y / x för varje punkt. Den punkt som inte stämmer med de andra är fel.'],
      solution:`För de flesta punkterna är y = ${k} · x. Punkten (${j}, ${fel}) stämmer inte. Den ska vara (${j}, ${ans}), eftersom ${j} · ${k} = ${ans}.`,
      wrongs:[[fel, `Det är ${gen(n)} punkt. Vad blir y om x = ${j} och y ökar med ${k} för varje steg?`],[j, 'Det är x-värdet. Vilket y-värde ska punkten ha?']] }); }
};

/* ---------- Del 4: Grafen över en resa (matematik-ak6-grafen-over-en-resa) ---------- */
const MAL = [['en sjö', 'sjön'], ['en badplats', 'badplatsen'], ['en marknad', 'marknaden']];
function resa(villkor){
  for (let f = 0; f < 20000; f++) {
    const t1 = pick([10, 20, 30]), d1 = rnd(2, 8), p1 = pick([10, 20]), t2 = pick([10, 20, 30]), e2 = rnd(1, 5), p2 = pick([10, 20, 30]), t3 = pick([20, 30, 40]);
    const D = d1 + e2, v1 = d1 * 60 / t1, v2 = e2 * 60 / t2, v3 = D * 60 / t3, tot = t1 + p1 + t2 + p2 + t3;
    if (D > 10 || tot > 120) continue;
    if (![v1, v2, v3].every(v => Number.isInteger(v) && v >= 8 && v <= 22)) continue;
    const r = { t1, d1, p1, t2, e2, p2, t3, D, v1, v2, v3, tot };
    r.T = [0, t1, t1 + p1, t1 + p1 + t2, t1 + p1 + t2 + p2, tot]; r.Y = [0, d1, d1, D, D, 0];
    r.pts = r.T.map((t, i) => [t, r.Y[i]]);
    if (!villkor || villkor(r)) return r;
  }
}
const resaGraf = (r, n, gar = false) => graf({ linjer:[{ pts:r.pts }], xmax:120, ymax:r.ymax || 10, xstep:10, ystep:1, xlabStep:20, ylabStep:r.ymax ? 1 : 2, xlab:'Tid (minuter)', ylab:'Avstånd hemifrån (km)',
  aria:`En graf över ${gen(n)} ${gar ? 'promenad' : 'cykeltur'}, med tid från 0 till 120 minuter och avstånd hemifrån från 0 till ${r.ymax || 10} km. Linjen går genom ${r.pts.map(p => `${p[1]} km vid ${p[0]} minuter`).join(', ')}.` });
const R = {
  /* Spår 1 */
  lasAvAvstand(){ const r = resa(), n = namn(), m = pick(MAL), i = rnd(1, 4), t = r.T[i], ans = r.Y[i];
    return numQ({ instr:BARA, prompt:`Grafen visar ${gen(n)} cykeltur till ${m[0]} och hem igen. Hur långt hemifrån är ${n} efter ${t} minuter?`, answer:ans, figure:resaGraf(r, n),
      hints:[`Hitta ${t} minuter på den vågräta axeln. Gå rakt upp till linjen.`,'Gå sedan rakt åt vänster och läs av avståndet i kilometer.'],
      solution:`Efter ${t} minuter är ${n} ${ans} km hemifrån.`,
      wrongs: t === ans ? [] : [[t, 'Det är tiden. Hur många kilometer står till vänster, i höjd med linjen?']] }); },
  vadGor(){ const r = resa(), n = namn(), m = pick(MAL), i = rnd(0, 4), a = r.T[i], b = r.T[i + 1];
    const opt = [`${n} cyklar bort hemifrån`, `${n} står still`, `${n} cyklar hem`], ans = i === 4 ? opt[2] : i % 2 === 0 ? opt[0] : opt[1];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Grafen visar ${gen(n)} cykeltur till ${m[0]} och hem igen. Vad gör ${n} mellan ${a} och ${b} minuter?`, options:opt, answer:ans, figure:resaGraf(r, n),
      hints:[`Titta på linjen mellan ${a} och ${b} minuter. Går den uppåt, är den vågrät eller går den nedåt?`,'Uppåt: längre från hemmet. Vågrät: samma avstånd, alltså står still. Nedåt: närmare hemmet.'],
      solution:`Mellan ${a} och ${b} minuter går avståndet från ${r.Y[i]} km till ${r.Y[i + 1]} km. ${ans}.`,
      diagnose: () => 'Grafen visar avståndet hemifrån. Blir avståndet större, mindre eller lika stort i den delen?' }); },
  paus(){ const r = resa(), n = namn(), m = pick(MAL), andra = Math.random() < .5, i = andra ? 3 : 1, p = r.T[i + 1] - r.T[i];
    const w = [[r.T[i + 1], 'Det är när pausen slutar. När började den?'], [r.T[i], 'Det är när pausen börjar. Hur länge är linjen vågrät?']].filter(x => x[0] !== p);
    return numQ({ instr:'Skriv svaret som ett tal (minuter).', prompt: andra ? `Grafen visar ${gen(n)} cykeltur till ${m[0]} och hem igen. Hur många minuter är ${n} vid ${m[1]}?` : `Grafen visar ${gen(n)} cykeltur till ${m[0]} och hem igen. På vägen dit stannar ${n} en gång. Hur många minuter står ${n} still då?`, answer:p, figure:resaGraf(r, n),
      hints:['Hur ser linjen ut när man står still? Avståndet ändras inte.',`Linjen är vågrät från ${r.T[i]} till ${r.T[i + 1]} minuter. Hur lång tid är det?`],
      solution:`Linjen är vågrät mellan ${r.T[i]} och ${r.T[i + 1]} minuter. ${r.T[i + 1]} − ${r.T[i]} = ${p} minuter.`, wrongs:w }); },
  fartForsta(){ const r = resa(), n = namn(), m = pick(MAL), g = 60 / r.t1;
    return numQ({ instr:BARA, prompt:`Grafen visar ${gen(n)} cykeltur till ${m[0]}. ${n} cyklar ${r.d1} km på de första ${r.t1} minuterna. En timme är ${g} gånger ${r.t1} minuter. Vilken fart har ${n} i km/h?`, answer:r.v1, figure:resaGraf(r, n),
      hints:[`Hur långt hade ${n} kommit på en hel timme i samma fart?`,`På en timme hinner ${n} ${g} gånger så långt: ${r.d1} · ${g}.`],
      solution:`${r.d1} km på ${r.t1} minuter. En timme är ${g} gånger så lång tid: ${r.d1} · ${g} = ${r.v1} km/h.`,
      wrongs:[[r.d1, `Det är sträckan på ${r.t1} minuter. Hur långt hade ${n} kommit på en hel timme?`]] }); },

  /* Spår 2 */
  fartDel(){ const r = resa(), n = namn(), m = pick(MAL), hem = Math.random() < .5;
    const d = hem ? r.D : r.e2, t = hem ? r.t3 : r.t2, v = hem ? r.v3 : r.v2, g = 60 / t;
    const del = hem ? 'på väg hem' : `mellan ${r.T[2]} och ${r.T[3]} minuter`;
    return numQ({ instr:BARA, prompt:`Grafen visar ${gen(n)} cykeltur till ${m[0]} och hem igen. Vilken fart har ${n} ${del}? Svara i km/h.`, answer:v, figure:resaGraf(r, n),
      hints:[`Hur långt cyklar ${n} i den delen, och hur lång tid tar det?`,`${d} km på ${t} minuter. Hur många gånger ${t} minuter går det på en timme?`],
      solution:`${d} km på ${t} minuter. En timme är ${fmt(g)} gånger så lång tid. ${d} · ${fmt(g)} = ${v} km/h.`,
      wrongs: d === v ? [] : [[d, `Det är sträckan på ${t} minuter. Hur långt hade ${n} kommit på en hel timme?`]] }); },
  fortast(){ const r = resa(x => { const mx = Math.max(x.v1, x.v2, x.v3); return [x.v1, x.v2, x.v3].filter(v => v === mx).length === 1; }), n = namn(), m = pick(MAL);
    const opt = ['Före den första pausen', 'Mellan pauserna', 'På väg hem'], v = [r.v1, r.v2, r.v3], ans = opt[v.indexOf(Math.max(...v))];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Grafen visar ${gen(n)} cykeltur till ${m[0]} och hem igen. När cyklar ${n} fortast?`, options:opt, answer:ans, figure:resaGraf(r, n),
      hints:['Var är linjen brantast? Både uppåt och nedåt räknas.','Räkna farten i varje del: hur långt kommer man på en timme?'],
      solution:`Före den första pausen: ${r.d1} km på ${r.t1} minuter, ${r.v1} km/h. Mellan pauserna: ${r.e2} km på ${r.t2} minuter, ${r.v2} km/h. På väg hem: ${r.D} km på ${r.t3} minuter, ${r.v3} km/h. ${n} cyklar fortast ${ans.toLowerCase()}.`,
      diagnose: () => 'En linje som går nedåt kan också vara brant. Räkna farten på väg hem också.' }); },
  mellan(){ const r = resa(), n = namn(), m = pick(MAL), i = pick([0, 2, 4]), a = r.T[i], b = r.T[i + 1], tm = (a + b) / 2, ya = r.Y[i], yb = r.Y[i + 1], ans = (ya + yb) / 2;
    return numQ({ instr:'Skriv svaret som ett tal, utan enhet. Decimaltal skriver du med komma.', prompt:`Grafen visar ${gen(n)} cykeltur till ${m[0]} och hem igen. Hur långt hemifrån är ${n} efter ${tm} minuter?`, answer:ans, figure:resaGraf(r, n),
      hints:[`Linjen är rak mellan ${a} och ${b} minuter. ${tm} minuter är mitt emellan. Var är linjen då?`,`Vid ${a} minuter: ${ya} km. Vid ${b} minuter: ${yb} km. Mitt emellan är (${ya} + ${yb}) / 2.`],
      solution:`${tm} minuter är mitt mellan ${a} och ${b}. Linjen är rak, så avståndet är mitt mellan ${ya} km och ${yb} km: ${fmt(ans)} km.`,
      wrongs:[[ya, `Det är avståndet vid ${a} minuter. Hur långt har ${n} kommit efter ${tm} minuter?`],[yb, `Det är avståndet vid ${b} minuter. Var är ${n} mitt emellan?`]] }); },
  vilkenMening(){ const r = resa(), n = namn(), m = pick(MAL), sann = rnd(0, 2);
    const S = [
      [`${cap(m[1])} ligger ${r.D} km hemifrån.`, `${cap(m[1])} ligger ${r.d1} km hemifrån.`],
      [`${n} är vid ${m[1]} i ${r.p2} minuter.`, `${n} är vid ${m[1]} i ${r.p2 + 10} minuter.`],
      [`Hela cykelturen tar ${r.tot} minuter.`, `Hela cykelturen tar ${r.tot - 10} minuter.`]
    ];
    const opt = S.map((s, i) => i === sann ? s[0] : s[1]);
    return choiceQ({ instr:'Välj den mening som stämmer.', prompt:`Grafen visar ${gen(n)} cykeltur till ${m[0]} och hem igen. Vilken mening stämmer med grafen?`, options:opt, answer:opt[sann], figure:resaGraf(r, n),
      hints:['Pröva varje mening mot grafen. Läs av tid och avstånd.','Målet är den högsta delen av linjen. Turen slutar när linjen är tillbaka på 0.'],
      solution:`”${opt[sann]}” stämmer. ${cap(m[1])} ligger ${r.D} km hemifrån, ${n} är där i ${r.p2} minuter och hela turen tar ${r.tot} minuter.`,
      diagnose: () => 'Läs av talen i den mening du valde. Stämmer de med grafen?' }); },

  /* Spår 3 */
  medelfart(){ const r = resa(x => (2 * x.D * 60) % (x.t1 + x.t2 + x.t3) === 0), n = namn(), m = pick(MAL), tc = r.t1 + r.t2 + r.t3, ans = 2 * r.D * 60 / tc;
    const w = [[2 * r.D, 'Det är hela sträckan. Hur långt hade det blivit på en timme?']].filter(x => x[0] !== ans);
    if ((2 * r.D * 60) % r.tot === 0 && 2 * r.D * 60 / r.tot !== ans) w.push([2 * r.D * 60 / r.tot, `Du räknade med pauserna. Hur lång tid cyklar ${n} sammanlagt?`]);
    return numQ({ instr:BARA, prompt:`Grafen visar ${gen(n)} cykeltur till ${m[0]} och hem igen. Vilken medelfart har ${n} under tiden ${n} cyklar, utan pauserna? Svara i km/h.`, answer:ans, figure:resaGraf(r, n),
      hints:[`Hur långt cyklar ${n} sammanlagt, och hur länge cyklar ${n} utan pauserna?`,`Sträcka: ${r.D} + ${r.D} = ${2 * r.D} km. Tid: ${r.t1} + ${r.t2} + ${r.t3} = ${tc} minuter.`],
      solution: tc === 60 ? `${2 * r.D} km på 60 minuter, alltså en timme. Medelfarten är ${ans} km/h.` : `${2 * r.D} km på ${tc} minuter. På 60 minuter blir det ${2 * r.D} · 60 / ${tc} = ${ans} km/h.`, wrongs:w }); },
  backe(){ const r = resa(), [n, B] = shuffle(NAMN).slice(0, 2), m = pick(MAL), a = r.T[4], b = r.T[5];
    const opt = [`${n} är på väg hem`, `${n} cyklar nedför en backe`, `${n} står still`];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Grafen visar ${gen(n)} cykeltur till ${m[0]} och hem igen. ${B} säger: ”Mellan ${a} och ${b} minuter cyklar ${n} nedför en backe, för linjen lutar nedåt.” Vad visar grafen egentligen?`, options:opt, answer:opt[0], figure:resaGraf(r, n),
      hints:['Vad står på den lodräta axeln? Visar grafen hur vägen ser ut?','Den lodräta axeln visar avståndet hemifrån. Blir avståndet större eller mindre när linjen går nedåt?'],
      solution:`Den lodräta axeln visar avståndet hemifrån, inte hur vägen ser ut. Linjen går från ${r.D} km till 0 km, så ${n} är på väg hem. Grafen säger ingenting om backar.`,
      diagnose: () => 'Grafen visar inte backar eller vägens form. Den visar avståndet hemifrån.' }); },
  skillnad(){ const r = resa(x => x.v3 > x.v1), n = namn(), m = pick(MAL), ans = r.v3 - r.v1;
    return numQ({ instr:BARA, prompt:`Grafen visar ${gen(n)} cykeltur till ${m[0]} och hem igen. Hur många km/h fortare cyklar ${n} på väg hem än före den första pausen?`, answer:ans, figure:resaGraf(r, n),
      hints:['Räkna farten i båda delarna först.',`Före pausen: ${r.d1} km på ${r.t1} minuter. På väg hem: ${r.D} km på ${r.t3} minuter. Räkna om båda till km/h.`],
      solution:`Före pausen: ${r.d1} · ${60 / r.t1} = ${r.v1} km/h. På väg hem: ${r.D} km på ${r.t3} minuter, ${r.v3} km/h. ${r.v3} − ${r.v1} = ${ans} km/h.`,
      wrongs:[[r.v3, `Det är farten på väg hem. Hur mycket fortare är det än ${r.v1} km/h?`],[r.v1, 'Det är farten före pausen. Hur mycket fortare cyklar man hem?']].filter(x => x[0] !== ans) }); },
  promenad(){ const n = namn(), d = rnd(1, 3), [a, b] = shuffle([20, 30, 40]).slice(0, 2), p = pick([10, 20, 30]);
    const r = { pts:[[0, 0], [a, d], [a + p, d], [a + p + b, 0]], ymax:4 };
    const ord = b < a ? 'fortare' : 'långsammare', mot = b < a ? 'långsammare' : 'fortare', p2 = p === 30 ? 20 : p + 10;
    const txt = (pp, o) => `${n} går ${d} km på ${a} minuter, stannar i ${pp} minuter och går sedan hem ${o} än på vägen dit.`;
    const ratt = txt(p, ord);
    return choiceQ({ instr:'Välj den berättelse som passar grafen.', prompt:`Grafen visar ${gen(n)} promenad. Vilken berättelse passar?`, options:[ratt, txt(p, mot), txt(p2, ord)], answer:ratt, figure:resaGraf(r, n, true),
      hints:['Följ linjen bit för bit. Hur länge är den vågrät?','Jämför hur brant linjen är på väg bort och på väg hem. Brantare betyder fortare.'],
      solution:`Linjen är vågrät i ${p} minuter. Vägen hem tar ${b} minuter och vägen dit ${a} minuter, så ${n} går hem ${ord}.`,
      diagnose: () => 'Kontrollera både pausens längd och vilken del av linjen som är brantast.' }); }
};

/* ---------- Del 5: Procent och rabatt (matematik-ak6-procent-och-rabatt) ---------- */
const VAROR = [['En ryggsäck', 'den', 300, 600], ['En tröja', 'den', 200, 500], ['En keps', 'den', 120, 260], ['En bok', 'den', 120, 300], ['Ett spel', 'det', 200, 600], ['En lampa', 'den', 200, 400], ['Ett par skor', 'det', 400, 900]];
const pris = (v, steg) => { const lo = Math.ceil(v[2] / steg), hi = Math.floor(v[3] / steg); return rnd(lo, hi) * steg; };
const K = {
  /* Spår 1 */
  tioProcent(){ const v = pick(VAROR), X = pris(v, 10), ans = X / 10;
    return numQ({ instr:BARA, prompt:`${v[0]} kostar ${X} kr. Rabatten är 10 %. Hur många kronor är rabatten?`, answer:ans,
      hints:['10 % är en tiondel. Hur delar du ett pris i tio lika delar?',`Flytta decimalkommat ett steg åt vänster: ${X} / 10.`],
      solution:`10 % av ${X} kr = ${X} / 10 = ${ans} kr.`,
      wrongs:[[10, `Det är procenten. Hur många kronor är 10 % av ${X} kr?`],[X - ans, 'Det är det nya priset. Frågan gäller rabatten, alltså hur mycket billigare det blir.']] }); },
  nyttPris(){ const v = pick(VAROR), X = pris(v, 10), p = pick([10, 20]), rab = X * p / 100, ans = X - rab;
    return numQ({ instr:BARA, prompt:`${v[0]} kostar ${X} kr. Rabatten är ${p} %. Vad kostar ${v[1]} nu?`, answer:ans,
      hints:[`Hur många kronor är ${p} %? Börja med 10 %.`,`10 % av ${X} kr är ${X / 10} kr.${p === 20 ? ` 20 % är dubbelt så mycket: ${rab} kr.` : ''} Dra bort rabatten från priset.`],
      solution:`Rabatten: ${p} % av ${X} kr = ${rab} kr. Nytt pris: ${X} − ${rab} = ${ans} kr.`,
      wrongs:[[rab, `Det är rabatten. Vad kostar ${v[1]} när rabatten är borttagen?`],[X - p, `Du drog bort ${p} kr. Hur många kronor är ${p} % av ${X} kr?`]] }); },
  halva(){ const v = pick(VAROR), X = Math.max(120, pris(v, 20)), ratt = `${X / 2} kr`;
    return choiceQ({ instr:'Välj det nya priset.', prompt:`${v[0]} kostar ${X} kr. Rabatten är 50 %. Vad kostar ${v[1]} nu?`, options:[ratt, `${X - 50} kr`, '50 kr'], answer:ratt,
      hints:['Hur stor del av priset är 50 %?','50 % är hälften. Dela priset med 2.'],
      solution:`50 % är hälften. ${X} / 2 = ${X / 2} kr.`,
      diagnose: () => '50 % betyder inte 50 kr. Hur mycket är hälften av priset?' }); },
  fjardedel(){ const v = pick(VAROR), X = pris(v, 40), ans = X / 4;
    return numQ({ instr:BARA, prompt:`${v[0]} kostar ${X} kr. Rabatten är 25 %. Hur många kronor sparar du?`, answer:ans,
      hints:['25 % är en fjärdedel. Hur delar du priset i fyra lika delar?',`Dela ${X} med 4. Du kan också ta hälften två gånger: ${X} / 2 = ${X / 2}.`],
      solution:`25 % är en fjärdedel. ${X} / 4 = ${ans} kr.`,
      wrongs:[[25, `Det är procenten. Hur många kronor är 25 % av ${X} kr?`],[X - ans, 'Det är det nya priset. Hur mycket billigare blir det?']] }); },

  /* Spår 2 */
  rabattKr(){ const v = pick(VAROR), X = pris(v, 20), p = pick([15, 30, 35, 40, 60]), ans = X * p / 100, tio = Math.floor(p / 10), fem = p % 10 === 5;
    const del = tio === 1 ? `10 % av ${X} kr = ${X / 10} kr.` : `${tio * 10} % av ${X} kr = ${tio} · ${X / 10} = ${tio * X / 10} kr.`;
    return numQ({ instr:BARA, prompt:`${v[0]} kostar ${X} kr. Rabatten är ${p} %. Hur många kronor är rabatten?`, answer:ans,
      hints:[`Kan du dela upp ${p} % i delar du kan räkna, till exempel 10 % och 5 %?`,`10 % av ${X} kr är ${X / 10} kr. 5 % är hälften av det: ${X / 20} kr.`],
      solution:`${fem ? `${p} % = ${tio * 10} % + 5 %. ` : ''}${del}${fem ? ` 5 % = ${X / 20} kr.` : ''} Rabatten är ${ans} kr.`,
      wrongs:[[p, `Det är procenten. Hur många kronor är ${p} % av ${X} kr?`],[X - ans, 'Det är det nya priset. Frågan gäller rabatten.']] }); },
  tvaSatt(){ const v = pick(VAROR), X = pris(v, 20), p = pick([20, 25, 30, 40]), rab = X * p / 100, ans = X - rab;
    return numQ({ instr:BARA, prompt:`${v[0]} kostar ${X} kr. Rabatten är ${p} %. Vad kostar ${v[1]} nu?`, answer:ans,
      hints:[`Med ${p} % rabatt, hur många procent av priset betalar du?`,`Du betalar ${100 - p} % av ${X} kr. Börja med 10 %: ${X / 10} kr.`],
      solution:`Sätt 1: ${p} % av ${X} kr = ${rab} kr. ${X} − ${rab} = ${ans} kr. Sätt 2: 100 % − ${p} % = ${100 - p} %. ${100 - p} % av ${X} kr = ${ans} kr.`,
      wrongs:[[rab, `Det är rabatten. Vad kostar ${v[1]} när rabatten är borttagen?`],[X - p, `Du drog bort ${p} kr. Hur många kronor är ${p} % av ${X} kr?`]] }); },
  tvaButiker(){ const v = pick([['jacka', 'den'], ['ryggsäck', 'den'], ['lampa', 'den'], ['spel', 'det']]), lika = Math.random() < .2; let X, Y, p, q, nA, nB;
    do { X = rnd(15, 40) * 20; Y = X + rnd(-8, 8) * 20; p = pick([10, 20, 25, 30, 40, 50]); q = pick([10, 20, 25, 30, 40, 50]); nA = X * (100 - p) / 100; nB = Y * (100 - q) / 100; }
    while (p === q || X === Y || (lika ? nA !== nB : nA === nB));
    const opt = ['Butik A', 'Butik B', 'Lika dyrt i båda'], ans = nA < nB ? opt[0] : nB < nA ? opt[1] : opt[2];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Samma ${v[0]} kostar ${X} kr med ${p} % rabatt i butik A och ${Y} kr med ${q} % rabatt i butik B. Var är ${v[1]} billigast nu?`, options:opt, answer:ans,
      hints:['Räkna det nya priset i båda butikerna.',`A: du betalar ${100 - p} % av ${X} kr. B: du betalar ${100 - q} % av ${Y} kr.`],
      solution:`A: ${X} − ${X - nA} = ${nA} kr. B: ${Y} − ${Y - nB} = ${nB} kr. ${ans === opt[2] ? 'Det är lika dyrt i båda butikerna.' : `${ans} är billigast.`}`,
      diagnose: () => 'Högst procent ger inte alltid lägst pris. Räkna det nya priset i båda butikerna.' }); },
  storPris(){ const v = pick([['En cykel', 'den'], ['En soffa', 'den'], ['En dator', 'den']]), X = rnd(5, 15) * 400, p = pick([15, 35, 45]), rab = X * p / 100, ans = X - rab, tio = Math.floor(p / 10);
    return numQ({ instr:BARA, prompt:`${v[0]} kostar ${numSp(X)} kr. Rabatten är ${p} %. Vad kostar ${v[1]} nu?`, answer:ans,
      hints:[`Dela upp ${p} %: ${tio * 10} % + 5 %. Hur mycket är 10 %?`,`10 % av ${numSp(X)} kr är ${numSp(X / 10)} kr. 5 % är hälften: ${numSp(X / 20)} kr.`],
      solution:`${tio === 1 ? `10 % = ${numSp(X / 10)} kr.` : `${tio * 10} % = ${tio} · ${numSp(X / 10)} = ${numSp(tio * X / 10)} kr.`} 5 % = ${numSp(X / 20)} kr. Rabatten: ${numSp(rab)} kr. Nytt pris: ${numSp(X)} − ${numSp(rab)} = ${numSp(ans)} kr.`,
      wrongs:[[rab, `Det är rabatten. Vad kostar ${v[1]} när rabatten är borttagen?`],[X - p, `Du drog bort ${p} kr. Hur många kronor är ${p} % av priset?`]] }); },

  /* Spår 3 */
  rabattPaRabatt(){ const X = pick([400, 800, 1200, 1600, 2000]), p = pick([10, 20, 25]), n1 = X * (100 - p) / 100, ans = n1 * (100 - p) / 100;
    return numQ({ instr:BARA, prompt:`En butik skriver: ”Först ${p} % rabatt, sedan ${p} % rabatt till på det nya priset!” En vara kostar ${numSp(X)} kr. Vad kostar den till slut?`, answer:ans,
      hints:['Vilket pris räknas den andra rabatten av?',`Efter den första rabatten kostar varan ${100 - p} % av ${numSp(X)} kr = ${numSp(n1)} kr. Räkna sedan ${p} % rabatt på ${numSp(n1)} kr.`],
      solution:`Först: ${numSp(X)} − ${numSp(X - n1)} = ${numSp(n1)} kr. Sedan: ${p} % av ${numSp(n1)} kr = ${fmt(n1 - ans)} kr, och ${numSp(n1)} − ${fmt(n1 - ans)} = ${numSp(ans)} kr. Det blir inte samma sak som ${2 * p} % rabatt, eftersom den andra rabatten räknas på ett lägre pris.`,
      wrongs:[[X * (100 - 2 * p) / 100, `Det är ${2 * p} % rabatt på en gång. Den andra rabatten räknas på det nya priset. Hur stort är det?`],[n1, 'Det är priset efter den första rabatten. Det kommer en rabatt till.']] }); },
  brakEllerProcent(){ const par = pick([['En tredjedel', 3, 30], ['En fjärdedel', 4, 30], ['En femtedel', 5, 25], ['Hälften', 2, 45], ['En fjärdedel', 4, 25], ['En tiondel', 10, 10], ['En tredjedel', 3, 35]]);
    const [brak, d, q] = par, X = rnd(4, 15) * 60, rA = X / d, rB = X * q / 100;
    const opt = ['Butik A', 'Butik B', 'Lika mycket'], ans = rA > rB ? opt[0] : rB > rA ? opt[1] : opt[2];
    const proc = d === 3 ? 'ungefär 33 %' : `${100 / d} %`;
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Butik A: ”${brak} av priset bort!” Butik B: ”${q} % rabatt!” En vara kostar ${X} kr. Vilken butik ger mest rabatt?`, options:opt, answer:ans,
      hints:['Räkna rabatten i kronor i båda butikerna, eller gör om bråket till procent.',`A: ${X} / ${d}. B: ${q} % av ${X} kr.`],
      solution:`A: ${X} / ${d} = ${rA} kr. B: ${q} % av ${X} kr = ${rB} kr. ${ans === opt[2] ? 'Rabatten är lika stor.' : `${ans} ger mest rabatt.`} ${brak} är ${proc}, så det blir likadant för alla priser.`,
      diagnose: () => `Gör om bråket till procent. ${brak} är ${proc}. Vilket är störst?` }); },
  ordinarie(){ const v = pick(VAROR), p = pick([10, 20, 25, 50]), X = pris(v, 40), N = X * (100 - p) / 100;
    const steg = { 50:`50 % är hälften. Det ordinarie priset är dubbelt så mycket som ${N} kr.`, 25:`${N} kr är tre fjärdedelar av priset. En fjärdedel är ${N} / 3 = ${N / 3} kr.`,
      20:`${N} kr är 80 %, alltså 8 tiondelar. En tiondel är ${N} / 8 = ${N / 8} kr.`, 10:`${N} kr är 90 %, alltså 9 tiondelar. En tiondel är ${N} / 9 = ${N / 9} kr.` }[p];
    const w = []; const fel = N + N * p / 100; if (Number.isInteger(fel) && fel !== X) w.push([fel, `Du räknade ${p} % av det nya priset. Rabatten räknas på det ordinarie priset. Hur många procent av det ordinarie priset är ${N} kr?`]);
    w.push([N - N * p / 100, 'Priset före rabatten var högre, inte lägre. Ska svaret bli större eller mindre än det nya priset?']);
    return numQ({ instr:BARA, prompt:`${v[0]} kostar ${N} kr efter ${p} % rabatt. Vad var det ordinarie priset?`, answer:X,
      hints:[`Hur många procent av det ordinarie priset är ${N} kr?`, steg],
      solution:`${steg} Det ordinarie priset är ${X} kr. Kontroll: ${p} % av ${X} kr är ${X - N} kr, och ${X} − ${X - N} = ${N} kr.`, wrongs:w }); },
  mestKronor(){ const saker = ['Jacka', 'Cykelhjälm', 'Ryggsäck', 'Spel', 'Lampa', 'Skor']; let k;
    do { const s = shuffle(saker).slice(0, 3); k = s.map(namnet => { const X = rnd(2, 10) * 100, p = pick([10, 20, 25, 30, 40, 50]); return { namnet, X, p, r: X * p / 100 }; }); }
    while (new Set(k.map(x => x.r)).size < 3 || new Set(k.map(x => x.p)).size < 3 || k.indexOf(k.reduce((a, b) => b.r > a.r ? b : a)) === k.indexOf(k.reduce((a, b) => b.p > a.p ? b : a)));
    const txt = x => `${x.namnet}: ${numSp(x.X)} kr, ${x.p} % rabatt`, best = k.reduce((a, b) => b.r > a.r ? b : a), hogP = k.reduce((a, b) => b.p > a.p ? b : a);
    return choiceQ({ instr:'Välj det kort som ger mest rabatt i kronor.', prompt:`Tre rea-kort: ${k.map(txt).join('. ')}. Vilket kort ger mest rabatt i kronor?`, options:k.map(txt), answer:txt(best),
      hints:['Räkna rabatten i kronor på varje kort.','Högst procent betyder inte alltid flest kronor. Det beror också på priset.'],
      solution:`${k.map(x => `${x.namnet}: ${x.p} % av ${numSp(x.X)} kr = ${x.r} kr`).join('. ')}. Kortet ”${best.namnet}” ger mest rabatt i kronor, fast kortet ”${hogP.namnet}” har högst procent.`,
      diagnose: () => 'Högst procent betyder inte flest kronor. Räkna rabatten i kronor på varje kort.' }); }
};

/* ---------- Del 6: Växelkurs (matematik-ak6-vaxelkurs) ---------- */
/* Kurserna är avrundade exempel och skrivs alltid som "Säg att 1 … kostar … kr". */
const VALUTOR = [{ en:'en euro', namn:'euro', fl:'euro', k:11 }, { en:'en dollar', namn:'dollar', fl:'dollar', k:10 }, { en:'ett pund', namn:'pund', fl:'pund', k:13 }];
const sag = v => `Säg att 1 ${v.namn} kostar ${v.k} kr.`;
const V = {
  /* Spår 1 */
  tillKronor(){ const s = pick([['en glass', 2, 4], ['ett vykort', 2, 3], ['en t-shirt', 10, 20], ['en smörgås', 4, 8]]), e = rnd(s[1], s[2]), ans = e * 11;
    return numQ({ instr:KURS, prompt:`Säg att 1 euro kostar 11 kr. På en resa kostar ${s[0]} ${e} euro. Vad är det i kronor?`, answer:ans,
      hints:[`Varje euro kostar 11 kr. Hur många euro är det?`,`Ta gånger kursen: ${e} · 11.`],
      solution:`${e} euro · 11 = ${ans} kr.`,
      wrongs:[[e, 'Det är priset i euro. Vad är det i kronor?'],[e + 11, `Du lade till 11. Varje euro kostar 11 kr. Vad kostar ${e} euro?`]].filter(x => x[0] !== ans) }); },
  franKronor(){ const n = rnd(2, 9), kr = n * 11;
    return numQ({ instr:KURS, prompt:`Säg att 1 euro kostar 11 kr. Du har ${kr} kr och växlar till euro. Hur många euro får du?`, answer:n,
      hints:[`Hur många gånger får 11 kr plats i ${kr} kr?`,`Dela med kursen: ${kr} / 11.`],
      solution:`${kr} / 11 = ${n}. Du får ${n} euro.`,
      wrongs:[[kr * 11, 'Blir det fler eller färre euro än kronor? En euro kostar mer än en krona.'],[kr - 11, 'Du drog bort 11. Hur många gånger får 11 kr plats?']] }); },
  rimligt(){ const v = pick(VALUTOR), n = rnd(3, 9), ratt = `${n * v.k} kr`;
    return choiceQ({ instr:'Välj det svar som är rimligt.', prompt:`${sag(v)} Du räknar om ${n} ${v.fl} till kronor. Vilket svar är rimligt?`, options:[ratt, `${n + v.k} kr`, `${n} kr`], answer:ratt,
      hints:[`Är ${v.en} värd mer eller mindre än en krona? Ska det bli fler eller färre kronor?`,`Varje ${v.namn} kostar ${v.k} kr. Ta ${n} · ${v.k}.`],
      solution:`1 ${v.namn} kostar ${v.k} kr, så det blir fler kronor än ${v.fl}. ${n} · ${v.k} = ${n * v.k} kr.`,
      diagnose: () => 'När en annan valuta kostar mer än en krona blir det fler kronor. Tog du gånger kursen?' }); },
  tabellKurs(){ const n = pick([3, 4, 6, 10, 20]), ans = n * 11;
    return numQ({ instr:KURS, prompt:'Säg att 1 euro kostar 11 kr. Fyll i det som saknas i tabellen.', answer:ans,
      figure:tabell([['Euro', 1, 2, 5, n], ['Kronor', 11, 22, 55, '?']], `En tabell. 1 euro: 11 kr, 2 euro: 22 kr, 5 euro: 55 kr. Hur många kronor ${n} euro är saknas.`),
      hints:['Vad kostar 1 euro? Hur många euro är det i den tomma kolumnen?',`${n} · 11.`],
      solution:`${n} euro · 11 = ${ans} kr.`,
      wrongs:[[55 + (n - 5), 'Du ändrade kronorna lika mycket som euron. Men varje euro kostar 11 kr.'],[n, 'Det är antalet euro. Vad är det i kronor?']].filter(x => x[0] !== ans) }); },

  /* Spår 2 */
  tillKronorStor(){ const v = pick(VALUTOR), s = pick([['En cykel', 'den', 100, 200, 5], ['En hotellnatt', 'den', 60, 120, 10], ['En konsertbiljett', 'den', 30, 80, 5]]), a = rnd(s[2] / s[4], s[3] / s[4]) * s[4], ans = a * v.k;
    const w = [[a + v.k, `Du lade till ${v.k}. Varje ${v.namn} kostar ${v.k} kr. Vad kostar ${a} ${v.fl}?`]]; if (a % v.k === 0) w.push([a / v.k, 'Du delade med kursen. Blir det fler eller färre kronor?']);
    return numQ({ instr:KURS, prompt:`${sag(v)} ${s[0]} kostar ${a} ${v.fl}. Vad kostar ${s[1]} i kronor?`, answer:ans,
      hints:['Ska du ta gånger eller dela med kursen? Blir det fler eller färre kronor?',`Från ${v.fl} till kronor tar du gånger kursen: ${a} · ${v.k}.`],
      solution:`${a} · ${v.k} = ${numSp(ans)} kr.`, wrongs:w }); },
  franKronorStor(){ const v = pick(VALUTOR), n = rnd(4, 18) * 5, kr = n * v.k, N = namn();
    return numQ({ instr:KURS, prompt:`${sag(v)} ${N} växlar ${numSp(kr)} kr till ${v.fl}. Hur många ${v.fl} får ${N}?`, answer:n,
      hints:[`Blir det fler eller färre ${v.fl} än kronor?`,`Från kronor till ${v.fl} delar du med kursen: ${numSp(kr)} / ${v.k}.`],
      solution:`${numSp(kr)} / ${v.k} = ${n}. ${N} får ${n} ${v.fl}.`,
      wrongs:[[kr * v.k, `Blir det fler eller färre ${v.fl} än kronor? ${cap(v.en)} kostar mer än en krona.`]] }); },
  billigast(){ const lika = Math.random() < .2; let a, b;
    do { a = rnd(10, 40); b = rnd(10, 45); } while (lika ? a * 11 !== b * 10 : a * 11 === b * 10 || a === b);
    const opt = ['I Tyskland', 'I USA', 'Lika dyr'], ans = a * 11 < b * 10 ? opt[0] : b * 10 < a * 11 ? opt[1] : opt[2];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Säg att 1 euro kostar 11 kr och 1 dollar kostar 10 kr. Samma tröja kostar ${a} euro i Tyskland och ${b} dollar i USA. Var är den billigast räknat i kronor?`, options:opt, answer:ans,
      hints:['Räkna om båda priserna till kronor.',`Tyskland: ${a} · 11. USA: ${b} · 10.`],
      solution:`Tyskland: ${a} · 11 = ${a * 11} kr. USA: ${b} · 10 = ${b * 10} kr. ${ans === opt[2] ? 'Tröjan kostar lika mycket.' : `Den är billigast ${ans.replace('I ', 'i ')}.`}`,
      diagnose: () => 'Ett lägre tal betyder inte lägre pris, när valutorna är olika. Räkna om båda till kronor.' }); },
  danska(){ const tillSv = Math.random() < .5;
    if (tillSv) { const n = rnd(2, 20) * 10, ans = n * 1.5; const w = [[n, 'Det är antalet danska kronor. Vad är det i svenska kronor?']]; if (n % 3 === 0) w.push([n / 1.5, 'Du delade med kursen. Är en dansk krona värd mer eller mindre än en svensk?']);
      return numQ({ instr:KURS, prompt:`Säg att 1 dansk krona kostar 1,50 kr. En glass i Köpenhamn kostar ${n} danska kronor. Vad är det i svenska kronor?`, answer:ans,
        hints:['En dansk krona kostar mer än en svensk. Blir det fler eller färre svenska kronor?',`${n} · 1,5. Tänk: ${n} kr plus hälften av ${n} kr.`],
        solution:`${n} · 1,5 = ${n} + ${n / 2} = ${fmt(ans)} kr.`, wrongs:w }); }
    const kr = rnd(4, 40) * 3, ans = kr / 1.5;
    return numQ({ instr:KURS, prompt:`Säg att 1 dansk krona kostar 1,50 kr. Du växlar ${kr} svenska kronor till danska. Hur många danska kronor får du?`, answer:ans,
      hints:['Blir det fler eller färre danska kronor än svenska?',`${kr} / 1,5. Tänk: varje 3 kr ger 2 danska kronor. Hur många gånger 3 kr är ${kr} kr?`],
      solution:`${kr} / 1,5 = ${fmt(ans)}. Kontroll: ${fmt(ans)} · 1,5 = ${kr}. Du får ${fmt(ans)} danska kronor.`,
      wrongs:[[kr * 1.5, 'Du tog gånger kursen. Blir det fler eller färre danska kronor än svenska?'],[kr, 'Det är antalet svenska kronor. Hur många danska blir det?']] }); },

  /* Spår 3 */
  viaKronor(){ const N = pick([22, 33, 44, 55, 66, 77, 88, 99, 110, 220]), ans = N * 10 / 11;
    return numQ({ instr:KURS, prompt:`Säg att 1 dollar kostar 10 kr och 1 euro kostar 11 kr. Hur många euro får man för ${N} dollar?`, answer:ans,
      hints:[`Vad är ${N} dollar i kronor?`,`${N} · 10 = ${numSp(N * 10)} kr. Dela sedan med euro-kursen 11.`],
      solution:`${N} dollar = ${N} · 10 = ${numSp(N * 10)} kr. ${numSp(N * 10)} kr / 11 = ${ans} euro.`,
      wrongs:[[N, `Euro och dollar är inte värda lika mycket. Vad är ${N} dollar i kronor?`],[N * 10, 'Det är beloppet i kronor. Hur många euro är det?']] }); },
  avgift(){ const v = pick(VALUTOR), x = pick([0.5, 1, 1.5]), N = rnd(2, 10) * 20, ans = N * x, kontor = v.k + x;
    return numQ({ instr:KURS, prompt:`${sag(v)} Ett växlingskontor tar ${kr2(kontor)} kr för varje ${v.namn}. Hur mycket mer betalar du för ${N} ${v.fl} på kontoret än med kursen?`, answer:ans,
      hints:[`Hur mycket mer kostar 1 ${v.namn} på kontoret?`,`1 ${v.namn} kostar ${kr2(x)} kr mer. Ta gånger ${N}.`],
      solution:`Med kursen: ${N} · ${v.k} = ${numSp(N * v.k)} kr. På kontoret: ${N} · ${kr2(kontor)} = ${numSp(N * kontor)} kr. Skillnaden är ${fmt(ans)} kr. Det är så kontoret tjänar pengar.`,
      wrongs:[[N * kontor, 'Det är vad du betalar på kontoret. Hur mycket är det mer än med kursen?'],[x, `Det är skillnaden för 1 ${v.namn}. Hur mycket blir det för ${N}?`]] }); },
  kursAndras(){ const upp = Math.random() < .5, K = pick([600, 1200, 1800, 2400]), fore = upp ? 10 : 12, nu = upp ? 12 : 10, ans = Math.abs(K / fore - K / nu);
    return numQ({ instr:KURS, prompt:`Säg att 1 dollar kostade ${fore} kr förra året och kostar ${nu} kr i år. Hur många ${upp ? 'färre' : 'fler'} dollar får du för ${numSp(K)} kr i år än förra året?`, answer:ans,
      hints:['Räkna hur många dollar du får för pengarna med varje kurs.',`Förra året: ${numSp(K)} / ${fore}. I år: ${numSp(K)} / ${nu}.`],
      solution:`Förra året: ${numSp(K)} / ${fore} = ${K / fore} dollar. I år: ${numSp(K)} / ${nu} = ${K / nu} dollar. Skillnaden är ${ans} dollar. ${upp ? 'Dollarn har blivit dyrare, så du får färre.' : 'Dollarn har blivit billigare, så du får fler.'}`,
      wrongs:[[K / nu, 'Det är antalet dollar i år. Hur många fick man förra året?'],[2, 'Det är skillnaden i kurs. Hur många dollar får man för hela beloppet?']] }); },
  hittaFel(){ const n = namn(), tillEuro = Math.random() < .5, m = rnd(3, 9);
    const opt = ['Det ska vara delat med 11', 'Det ska vara gånger 11', 'Det ska vara plus 11'];
    const kr = m * 11, rakn = tillEuro ? `${kr} kr blir ${kr} · 11 = ${numSp(kr * 11)} euro.` : `${kr} euro blir ${kr} / 11 = ${m} kr.`;
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Säg att 1 euro kostar 11 kr. ${n} räknar: ”${rakn}” Vad har ${n} gjort fel?`, options:opt, answer:tillEuro ? opt[0] : opt[1],
      hints:['Kostar en euro mer eller mindre än en krona? Ska det bli fler eller färre euro än kronor?','Från kronor till euro delar man med kursen. Från euro till kronor tar man gånger kursen.'],
      solution: tillEuro ? `En euro kostar mer än en krona, så det blir färre euro än kronor. ${kr} / 11 = ${m} euro.` : `En euro kostar mer än en krona, så det blir fler kronor än euro. ${kr} · 11 = ${numSp(kr * 11)} kr.`,
      diagnose: () => 'Fråga dig: blir det fler eller färre? En euro kostar mer än en krona.' }); }
};

omrade({
  arskurs:6, amne:'matematik', omrade:'samband-och-forandring', namn:'Samband och förändring',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak6-samma-forhallande', spar:1, uppgift:L.tillProcent },
    { del:'matematik-ak6-proportionellt-eller-inte', spar:1, uppgift:P.sortera },
    { del:'matematik-ak6-tabell-till-graf', spar:1, uppgift:T.punkt },
    { del:'matematik-ak6-grafen-over-en-resa', spar:2, uppgift:R.fartDel },
    { del:'matematik-ak6-procent-och-rabatt', spar:2, uppgift:K.rabattKr },
    { del:'matematik-ak6-vaxelkurs', spar:3, uppgift:V.viaKronor },
    { del:'matematik-ak6-samma-forhallande', spar:3, uppgift:L.forhallande },
    { del:'matematik-ak6-tabell-till-graf', spar:3, uppgift:T.korsas }
  ],
  delar:{
    'matematik-ak6-samma-forhallande':{
      titel:'Lika starkt?',
      forklaring:[
        'En [[blandning]] av saft och vatten kan vara stark eller svag. Det beror inte på hur mycket saft det finns, utan på hur stor [[andel]] av hela blandningen som är saft.',
        'Andelen saft = saft / hela blandningen. Har du 1 dl saft och 4 dl vatten är blandningen 5 dl. Andelen saft är 1/5.',
        'Gör om andelen till [[procent]] när du jämför: 1/5 = 20 %. Den blandning som har störst andel saft är starkast.',
        'Två blandningar är lika starka när andelen saft är lika. Dubbelt så mycket saft behöver dubbelt så mycket vatten. Då har de samma [[förhållande]].'
      ],
      exempel:{ titel:'Exempel: A har 1 dl saft och 4 dl vatten, B har 2 dl saft och 6 dl vatten', steg:['A: 1 av 5 delar är saft. 1/5 = 20 %.','B: 2 av 8 delar är saft. 2/8 = 1/4 = 25 %.','B är starkast, eftersom B har störst andel saft.'] },
      ord:{
        'blandning':'Saft och vatten tillsammans.',
        'andel':'Hur stor del av det hela något är, till exempel 1/5.',
        'procent':'Hundradelar. 20 % betyder 20 av 100.',
        'förhållande':'Hur mycket det finns av en sak jämfört med en annan, till exempel 1 del saft på 4 delar vatten.'
      },
      antal:8,
      spar:{
        1:[L.andelBrak, L.starkastAvTva, L.tillProcent, L.likaStark],
        2:[L.jamforProcent, L.procentAndel, L.hurMycketVatten, L.starkastAvTre],
        3:[L.merAvBada, L.vattenDecimal, L.vemHarRatt, L.forhallande]
      }
    },
    'matematik-ak6-proportionellt-eller-inte':{
      titel:'Proportionellt eller inte?',
      forklaring:[
        'Ett samband är [[proportionellt|proportionellt samband]] när [[värdet för 1]] är lika i varje kolumn i tabellen. Då ger dubbelt så mycket av det ena dubbelt så mycket av det andra.',
        'Tre kontroller: 1. Ger 0 noll? 2. Ger dubbelt dubbelt? 3. Är värdet för 1 lika i varje kolumn? Säger en kontroll nej är sambandet inte proportionellt.',
        'Det räcker inte att båda talen ökar, eller att de ökar lika mycket varje gång. En [[startavgift]] gör till exempel att sambandet inte är proportionellt.'
      ],
      exempel:{ titel:'Exempel: en kanot kostar 80 kr för 1 timme, 130 kr för 2 timmar och 180 kr för 3 timmar', steg:['Ger dubbelt dubbelt? 80 · 2 = 160, men 2 timmar kostar 130 kr.','Kontrollen säger nej. Sambandet är inte proportionellt.','Priset ökar med 50 kr för varje timme. Resten, 30 kr, är en startavgift.'] },
      ord:{
        'proportionellt samband':'Ett samband där dubbelt så mycket av det ena ger dubbelt så mycket av det andra, och 0 ger 0.',
        'värdet för 1':'Vad 1 styck kostar eller ger, till exempel priset för 1 bad.',
        'startavgift':'En summa man betalar en gång, hur mycket man än köper eller åker.'
      },
      antal:8,
      spar:{
        1:[P.vardetFor1, P.dubbeltKoll, P.sortera, P.dubbeltPris],
        2:[P.treListor, P.vilkenKontroll, P.saknas, P.nollRacker],
        3:[P.hittaProp, P.erbjudande, P.startavgift, P.alltid]
      },
      skriv:{
        uppgift:'En cykeluthyrning tar 100 kr för 1 dag, 150 kr för 2 dagar och 200 kr för 3 dagar. Kim säger: ”Det är proportionellt, för det ökar med 50 kr varje dag.” Skriv till Kim och förklara om Kim har rätt. Använd minst en av kontrollerna.',
        checklista:['Har du skrivit om Kim har rätt eller fel?','Har du använt en kontroll, till exempel om dubbelt ger dubbelt?','Har du visat med tal från prislistan?','Har du skrivit hela meningar?'],
        exempel:'Du kan börja så här: ”Hej Kim! Jag har prövat om 2 dagar kostar dubbelt så mycket som 1 dag …”',
        modell:{
          1:'Hej Kim! Du har fel. 1 dag kostar 100 kr. Om det var proportionellt skulle 2 dagar kosta 200 kr. Men 2 dagar kostar 150 kr. Därför är det inte proportionellt.',
          2:'Hej Kim! Priset ökar lika mycket varje dag, men det räcker inte. I ett proportionellt samband kostar dubbelt så många dagar dubbelt så mycket. 1 dag kostar 100 kr, men 2 dagar kostar 150 kr och inte 200 kr. Värdet för 1 dag är inte heller lika: 100 kr, 75 kr och ungefär 67 kr. Alltså är sambandet inte proportionellt.',
          3:'Hej Kim! Det stämmer att priset ökar med 50 kr varje dag, men det betyder inte att sambandet är proportionellt. Räknar vi bakåt skulle 0 dagar kosta 50 kr. Det är som en startavgift, och i ett proportionellt samband ger 0 alltid 0. Kontrollen med dubbelt säger också nej: 2 dagar borde kosta 200 kr, men de kostar 150 kr. Ett samband som ökar lika mycket varje gång är bara proportionellt om det börjar på 0, till exempel 50 kr, 100 kr och 150 kr.'
        }
      }
    },
    'matematik-ak6-tabell-till-graf':{
      titel:'Från tabell till graf',
      forklaring:[
        'Ett proportionellt samband kan visas i en [[graf]]. Varje kolumn i tabellen blir en [[punkt]]: antalet åt höger och priset uppåt.',
        'Punkterna hamnar på en [[rät linje]] som går genom [[origo]]. Linjen går genom origo eftersom 0 kostar 0 kr.',
        'Linjen blir rak eftersom varje steg åt höger ger lika stort steg uppåt. Steget uppåt är priset för 1.',
        'Börjar linjen ovanför origo, till exempel för en taxi med startavgift, är sambandet inte proportionellt.'
      ],
      exempel:{ titel:'Exempel: pennor som kostar 4 kr styck', steg:['Tabell: 0 pennor 0 kr, 1 penna 4 kr, 2 pennor 8 kr, 3 pennor 12 kr.','Punkterna blir (0, 0), (1, 4), (2, 8) och (3, 12).','Dra en rak linje genom punkterna. Läs av vid 5 pennor: 20 kr.'] },
      ord:{
        'graf':'En linje som visar ett samband.',
        'punkt':'En prick för ett par av tal, till exempel (2, 8). Först talet åt höger, sedan talet uppåt.',
        'rät linje':'En helt rak linje.',
        'origo':'Punkten (0, 0), där axlarna möts.'
      },
      antal:8,
      spar:{
        1:[T.punkt, T.lasAv, T.vadKostar1, T.genomOrigo],
        2:[T.treLinjer, T.omvant, T.taxiStart, T.punktPaLinje],
        3:[T.lutning, T.korsas, T.arDetProp, T.felPunkt]
      }
    },
    'matematik-ak6-grafen-over-en-resa':{
      titel:'Grafen över en resa',
      forklaring:[
        'I en graf över en resa visar den vågräta axeln [[tiden|tid]] och den lodräta axeln [[avståndet hemifrån|avstånd hemifrån]].',
        'Linjen uppåt: på väg bort. [[Vågrät]] linje: står still. Linjen nedåt: på väg hem.',
        'Ju brantare linjen är, desto högre [[fart]]. Farten i en del = sträckan / tiden. Den skrivs ofta i [[km/h]].',
        '[[Medelfart]] är hela sträckan / hela tiden. Det är farten man hade haft om man åkt lika fort hela vägen.'
      ],
      exempel:{ titel:'Exempel: Elin cyklar 4 km på 20 minuter', steg:['Linjen går uppåt från 0 till 4 km de första 20 minuterna. Elin cyklar bort hemifrån.','En timme är 3 gånger 20 minuter. På en timme hade Elin kommit 4 · 3 = 12 km. Farten är 12 km/h.','Sedan är linjen vågrät. Då står Elin still.'] },
      ord:{
        'tid':'Hur många minuter eller timmar som har gått.',
        'avstånd hemifrån':'Hur långt från hemmet man är.',
        'vågrät':'Rak åt sidan. I grafen betyder det att man står still.',
        'fart':'Hur långt man kommer på en timme.',
        'km/h':'Kilometer per timme. h betyder timme.',
        'medelfart':'Hela sträckan delat med hela tiden.'
      },
      antal:8,
      spar:{
        1:[R.lasAvAvstand, R.vadGor, R.paus, R.fartForsta],
        2:[R.fartDel, R.fortast, R.mellan, R.vilkenMening],
        3:[R.medelfart, R.backe, R.skillnad, R.promenad]
      }
    },
    'matematik-ak6-procent-och-rabatt':{
      titel:'Procent och rabatt',
      forklaring:[
        '[[Rabatt]] är hur mycket billigare något blir. Det vanliga priset kallas [[ordinarie pris]].',
        'Rabatten i kronor är procenten av det ordinarie priset. Börja gärna med 10 %: flytta decimalkommat ett steg åt vänster.',
        '[[Nytt pris]] = ordinarie pris − rabatt.',
        'Du kan också räkna direkt: med 25 % rabatt betalar du 75 % av priset.'
      ],
      exempel:{ titel:'Exempel: en ryggsäck kostar 400 kr och har 25 % rabatt', steg:['Sätt 1: 25 % av 400 kr = 100 kr. 400 − 100 = 300 kr.','Sätt 2: 100 % − 25 % = 75 %. 75 % av 400 kr = 300 kr.','Båda sätten ger samma nya pris: 300 kr.'] },
      ord:{
        'rabatt':'Hur mycket billigare något blir.',
        'ordinarie pris':'Det vanliga priset, före rabatten.',
        'nytt pris':'Priset efter rabatten.'
      },
      antal:8,
      spar:{
        1:[K.tioProcent, K.nyttPris, K.halva, K.fjardedel],
        2:[K.rabattKr, K.tvaSatt, K.tvaButiker, K.storPris],
        3:[K.rabattPaRabatt, K.brakEllerProcent, K.ordinarie, K.mestKronor]
      }
    },
    'matematik-ak6-vaxelkurs':{
      titel:'Växelkurs',
      forklaring:[
        'Varje land har sin [[valuta]], till exempel euro, dollar eller pund. [[Växelkursen|växelkurs]] säger hur många kronor 1 av en annan valuta kostar.',
        'Från den andra valutan till kronor tar du gånger kursen. Från kronor till den andra valutan delar du med kursen.',
        'Fråga dig: blir det fler eller färre? Kostar 1 euro mer än 1 krona blir det fler kronor än euro.',
        'Kurserna i uppgifterna är avrundade exempel. Den riktiga kursen ändras varje dag.'
      ],
      exempel:{ titel:'Exempel: säg att 1 euro kostar 11 kr', steg:['En glass kostar 3 euro. I kronor: 3 · 11 = 33 kr.','Du har 110 kr att [[växla]]. I euro: 110 / 11 = 10 euro.','Kontroll: 10 · 11 = 110 kr. Det stämmer.'] },
      ord:{
        'valuta':'Ett lands pengar, till exempel kronor eller euro.',
        'växelkurs':'Hur många kronor 1 av en annan valuta kostar.',
        'växla':'Byta pengar till en annan valuta.'
      },
      antal:8,
      spar:{
        1:[V.tillKronor, V.franKronor, V.rimligt, V.tabellKurs],
        2:[V.tillKronorStor, V.franKronorStor, V.billigast, V.danska],
        3:[V.viaKronor, V.avgift, V.kursAndras, V.hittaFel]
      }
    }
  }
});

})();
/* === SLUT: samband-och-forandring === */

/* === OMRÅDE: problemlosning === */
/* === OMRÅDE: problemlosning === */
/* ==========================================================
   ELEVGUIDEN – MATEMATIK ÅRSKURS 6, PROBLEMLÖSNING
   Sex delar som i Lektionsguiden (se innehall/struktur.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje uppgift är en funktion som ger nya tal varje gång.
   Gånger skrivs · och delat skrivs / som i Lektionsguidens lektioner.
   ========================================================== */
(function(){

const NAMN = ['Amira','Elias','Noah','Sara','Liam','Hiba','Omar','Maja','Leo','Nora','Adam','Ella','Yusuf','Alva','Ali','Saga','Dana','Eli','Fia','Gus'];
const namn = () => pick(NAMN);
const flera = n => shuffle(NAMN).slice(0, n);
/* Rätt böjning: st(1,'paket','paket') */
const st = (n, en, fler) => `${n} ${n === 1 ? en : fler}`;
/* Klockslag i minuter efter midnatt -> 9.05 */
const klocka = min => `${Math.floor(min / 60)}.${String(min % 60).padStart(2, '0')}`;
/* Tid i minuter -> 1 timme och 35 minuter */
const langd = min => { const h = Math.floor(min / 60), m = min % 60; return [h ? st(h, 'timme', 'timmar') : '', m ? st(m, 'minut', 'minuter') : ''].filter(Boolean).join(' och '); };
const uppat = (a, b) => Math.ceil(a / b);
const kr = n => `${numSp(n)} kr`;
const ellerList = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' eller ' + a[a.length - 1];
const r2 = x => Math.round(x * 100) / 100;
/* Alla ordningar av talen 0 … n−1 */
const perms = n => { if (n === 1) return [[0]]; const ut = []; perms(n - 1).forEach(p => { for (let i = 0; i <= p.length; i++) ut.push([...p.slice(0, i), n - 1, ...p.slice(i)]); }); return ut; };
const PERM = { 3: perms(3), 4: perms(4) };

/* ---------- Figurer (bara currentColor och terrakotta, så att de syns i nattläge) ---------- */
const FIGP = {
  /* Tabell: kolumnrubriker och rader */
  tabell(kol, rader, label){
    const W = 300, h = 28, cw = W / kol.length, H = h * (rader.length + 1) + 4;
    let t = '';
    kol.forEach((k, i) => { t += `<text x="${i*cw + cw/2}" y="${h - 9}" text-anchor="middle" font-weight="bold">${k}</text>`; });
    rader.forEach((r, j) => r.forEach((v, i) => { t += `<text x="${i*cw + cw/2}" y="${h*(j+2) - 9}" text-anchor="middle">${v}</text>`; }));
    let l = `<rect x="1" y="1" width="${W-2}" height="${H-4}" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
    for (let j = 1; j <= rader.length; j++) l += `<line x1="1" y1="${h*j}" x2="${W-1}" y2="${h*j}" stroke="currentColor" stroke-width="${j === 1 ? 2 : 1}"/>`;
    for (let i = 1; i < kol.length; i++) l += `<line x1="${i*cw}" y1="1" x2="${i*cw}" y2="${H-3}" stroke="currentColor" stroke-width="1"/>`;
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">${l}${t}</svg>`;
  },
  /* Logiktabell: namn i raderna, saker i kolumnerna. mark[i][j] är '✗', '✓' eller '' */
  logik(rad, kol, mark){
    const nw = 70, cw = Math.min(62, 230 / kol.length), h = 30, W = nw + cw*kol.length + 2, H = h*(rad.length + 1) + 2;
    let t = '', l = `<rect x="1" y="1" width="${W-2}" height="${H-2}" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
    kol.forEach((k, j) => { t += `<text x="${nw + j*cw + cw/2}" y="${h - 10}" text-anchor="middle" font-size="12">${k}</text>`; l += `<line x1="${nw + j*cw}" y1="1" x2="${nw + j*cw}" y2="${H-1}" stroke="currentColor" stroke-width="1"/>`; });
    rad.forEach((r, i) => {
      t += `<text x="8" y="${h*(i+2) - 10}">${r}</text>`;
      l += `<line x1="1" y1="${h*(i+1)}" x2="${W-1}" y2="${h*(i+1)}" stroke="currentColor" stroke-width="${i === 0 ? 2 : 1}"/>`;
      kol.forEach((k, j) => { const m = mark[i][j]; if (m) t += `<text x="${nw + j*cw + cw/2}" y="${h*(i+2) - 9}" text-anchor="middle" font-size="16">${m}</text>`; });
    });
    const lasbar = rad.map((r, i) => { const x = kol.filter((k, j) => mark[i][j] === '✗'), v = kol.filter((k, j) => mark[i][j] === '✓');
      return `${r}: ${v.length ? `bock för ${andList(v)}` : ''}${v.length && x.length ? ', ' : ''}${x.length ? `kryss för ${andList(x)}` : ''}${!v.length && !x.length ? 'inget ifyllt' : ''}`; }).join('. ');
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="En logiktabell med namnen i raderna och ${andList(kol)} i kolumnerna. ${lasbar}.">${l}${t}</svg>`;
  },
  /* Rutor med tal (till exempel en del av hundrarutan eller kalendern) */
  rutor(tal, label){
    const s = 52, n = tal[0].length, W = Math.max(300, n*s + 20), x0 = (W - n*s) / 2; let t = '';
    tal.forEach((rad, i) => rad.forEach((v, j) => { t += `<rect x="${x0 + j*s}" y="${6 + i*s}" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"/><text x="${x0 + j*s + s/2}" y="${6 + i*s + s/2 + 6}" text-anchor="middle" font-size="18">${v}</text>`; }));
    return `<svg viewBox="0 0 ${W} ${tal.length*s + 12}" role="img" aria-label="${label}">${t}</svg>`;
  },
  /* Stapel i lika delar: de första 'fyll' delarna är markerade */
  stapel(d, fyll, over, under1, under2){
    const x0 = 20, bw = 260, w = bw / d; let t = '';
    for (let i = 0; i < d; i++) t += `<rect x="${x0 + i*w}" y="30" width="${w}" height="34" ${i < fyll ? 'style="fill:var(--n-terracotta-soft)"' : 'fill="none"'} stroke="currentColor" stroke-width="2"/>`;
    t += `<text x="${x0 + fyll*w/2}" y="84" text-anchor="middle">${under1}</text><text x="${x0 + fyll*w + (d - fyll)*w/2}" y="84" text-anchor="middle">${under2}</text>`;
    return `<svg viewBox="0 0 300 92" role="img" aria-label="En stapel som visar ${over}, delad i ${d} lika delar. ${st(fyll, 'del är', 'delar är')} ${under1} och ${st(d - fyll, 'del är', 'delar är')} ${under2}."><text x="150" y="18" text-anchor="middle">${over}</text><line x1="${x0}" y1="23" x2="${x0 + bw}" y2="23" stroke="currentColor" stroke-width="1.5"/>${t}</svg>`;
  }
};

/* ---------- Del 1: Vad saknas? (matematik-ak6-vad-saknas) ---------- */
const V = {
  /* Spår 1 */
  vilkenSaknas(){ const t = rnd(0,4), b = rnd(28,40), L = rnd(12,25), S = 13*60 + pick([0,5,10,15,20,30]), e = rnd(22,28);
    const fall = [
      { p:`Skolans bibliotek ska få nya hyllor. På varje hylla får det plats ${b} böcker. Hur många hyllor behövs?`, saknas:'Hur många böcker biblioteket har', finns:'Hur många böcker det får plats på en hylla', onodig:'Hur höga hyllorna är' },
      { p:'Klassen ska ha fruktstund. Varje elev får 2 äpplen. Äpplena köps i påsar med 10 äpplen. Hur många påsar behövs?', saknas:'Hur många elever det är', finns:'Hur många äpplen det är i en påse', onodig:'Vad äpplena kostar' },
      { p:`Skolans grönsaksland är en rektangel. Det ska få staket runt om. Landet är ${L} m långt. Hur många meter staket behövs?`, saknas:'Hur brett landet är', finns:'Hur långt landet är', onodig:'Hur högt staketet är' },
      { p:`Klassen tittar på en film i aulan. Filmen börjar kl. ${klocka(S)}. När slutar filmen?`, saknas:'Hur lång filmen är', finns:'När filmen börjar', onodig:'Hur många elever som tittar' },
      { p:`Klassen ska plantera tulpanlökar. Klassen har ${e} elever, och alla planterar lika många lökar. Hur många lökar planterar varje elev?`, saknas:'Hur många lökar det finns', finns:'Hur många elever det är', onodig:'Vilken färg tulpanerna får' }
    ][t];
    return choiceQ({ instr:'Välj det som saknas.', prompt:`${fall.p} Vad behöver du veta för att kunna räkna ut svaret?`, options:[fall.saknas, fall.finns, fall.onodig], answer:fall.saknas,
      hints:['Vad vet du redan, och vad söker du? Vilket tal fattas för att du ska kunna räkna?', 'Skriv upp: "Jag vet …" och "Jag söker …". Det som behövs men inte står i texten är det som saknas.'],
      solution:`Det som saknas är: ${fall.saknas.toLowerCase()}. ${fall.finns} står redan i problemet. ${fall.onodig} behövs inte för att räkna ut svaret.`,
      diagnose: () => 'Inte riktigt. Står det redan i texten, eller behövs det inte alls? Vilket tal fattas för att du ska kunna räkna?' }); },
  gaAttLosa(){ const t = rnd(0,3), kan = Math.random() < .5, v = rnd(4,8), g = rnd(30,48), e = rnd(22,28), k = rnd(4,7), L = rnd(12,25), B = rnd(6,11);
    const fall = [
      { med:`Efter lunch diskas ${v} vagnar med ${g} glas på varje vagn. Hur många glas diskas?`, utan:`Efter lunch diskas ${v} vagnar med glas. Hur många glas diskas?`, saknas:'hur många glas det står på varje vagn', onodig:'hur många som hjälper till att diska', svar:`${v} · ${g} = ${v*g} glas` },
      { med:`Klassen har ${e} elever. De planterar ${e*k} tulpanlökar, och alla planterar lika många. Hur många lökar planterar varje elev?`, utan:`Klassen har ${e} elever. De planterar tulpanlökar, och alla planterar lika många. Hur många lökar planterar varje elev?`, saknas:'hur många lökar det finns', onodig:'hur stor rabatten är', svar:`${e*k} / ${e} = ${k} lökar` },
      { med:`Ett rektangulärt grönsaksland är ${L} m långt och ${B} m brett. Hur många meter staket behövs runt om?`, utan:`Ett rektangulärt grönsaksland är ${L} m långt. Hur många meter staket behövs runt om?`, saknas:'hur brett landet är', onodig:'hur högt staketet ska vara', svar:`${L} + ${B} + ${L} + ${B} = ${2*L + 2*B} m` },
      { med:`En låda har ${k*8} pennor. Pennorna delas lika i ${k} grupper. Hur många pennor får varje grupp?`, utan:`En låda har pennor. Pennorna delas lika i ${k} grupper. Hur många pennor får varje grupp?`, saknas:'hur många pennor lådan har', onodig:'vad pennorna kostar', svar:`${k*8} / ${k} = 8 pennor` }
    ][t];
    const ja = 'Ja, allt som behövs finns med', nej = `Nej, det saknas ${fall.saknas}`, nej2 = `Nej, det saknas ${fall.onodig}`;
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${kan ? fall.med : fall.utan} Går det att lösa problemet?`, options:[ja, nej, nej2], answer: kan ? ja : nej,
      hints:['Räkna inte än. Vilka tal behöver du för att räkna ut svaret?', 'Skriv vad du vet och vad du söker. Finns alla tal du behöver i texten?'],
      solution: kan ? `Allt som behövs finns med: ${fall.svar}. ${cap(fall.onodig)} behövs inte.` : `Det går inte att lösa ännu. Det saknas ${fall.saknas}. ${cap(fall.onodig)} behövs inte för svaret.`,
      diagnose: () => kan ? 'Inte riktigt. Titta en gång till i texten. Står talet du behöver där?' : 'Inte riktigt. Vilket tal måste du ha för att kunna räkna? Står det i texten?' }); },
  lappen(){ if (Math.random() < .5) { const e = rnd(20,28), k = rnd(4,8), N = e*k;
      return numQ({ prompt:`Klassen ska plantera tulpanlökar. Klassen har ${e} elever, och alla planterar lika många lökar. Hur många lökar planterar varje elev? Det saknas hur många lökar det finns. På informationslappen står det: "Det finns ${N} tulpanlökar."`, answer:k,
        hints:['Nu vet du både hur många lökar och hur många elever det är. Vilket räknesätt passar när något delas lika?', `Dela lökarna lika på eleverna: ${N} / ${e}.`],
        solution:`${N} / ${e} = ${k}. Varje elev planterar ${k} lökar. Kontroll: ${e} · ${k} = ${N}.`,
        wrongs:[[N - e,'Du drog bort. Lökarna ska delas lika. Vilket räknesätt passar då?']] }); }
    const L = rnd(12,25), B = rnd(6,11), ans = 2*L + 2*B;
    return numQ({ prompt:`Skolans grönsaksland är en rektangel och ska få staket runt om. Landet är ${L} m långt. Hur många meter staket behövs? Det saknas hur brett landet är. På informationslappen står det: "Landet är ${B} m brett."`, answer:ans,
      hints:['Staket runt om betyder runt alla fyra sidorna. Hur många sidor är långa och hur många är korta?', `Två sidor är ${L} m och två sidor är ${B} m. Lägg ihop alla fyra.`],
      solution:`${L} + ${B} + ${L} + ${B} = ${ans} m. Det behövs ${ans} m staket.`,
      wrongs:[[L + B,'Det är bara två av sidorna. Hur många sidor har en rektangel?'],[L*B,'Det är arean. Staketet går runt kanten. Vad ska du lägga ihop?']] }); },
  taget(){ const T = 9*60 + pick([10,15,20,25,30,35,40]), w = pick([10,12,15,18,20,25]), A = T - w, resa = pick([95,100,110,115]);
    return numQ({ prompt:`Tåget till museet går kl. ${klocka(T)}. Resan tar ${langd(resa)}. Hur många minuter väntar klassen på perrongen innan tåget går? Det saknas när klassen kommer till perrongen. På informationslappen står det: "Klassen kommer till perrongen kl. ${klocka(A)}."`, answer:w,
      hints:['Vilka två klockslag behöver du? Behövs tiden för resan?', `Räkna från kl. ${klocka(A)} till kl. ${klocka(T)}.`],
      solution:`Från kl. ${klocka(A)} till kl. ${klocka(T)} är det ${w} minuter. Hur lång resan är behövs inte för frågan.`,
      wrongs:[[resa,'Det är hur lång resan är. Frågan gäller väntan på perrongen. Vilka klockslag behöver du?']] }); },

  /* Spår 2 */
  skrivSaknas(){ const t = rnd(0,3), N = namn(), v = rnd(4,9), h = rnd(3,4), u = pick([8,10]), p = pick([12,15]);
    const fall = [
      { p:'Klassen beställer pizza. Varje pizza delas i 8 bitar. Varje elev äter 3 bitar. Hur många pizzor behövs?', saknas:'Hur många elever det är', finns:'Hur många bitar en pizza delas i', onodig:'Vad en pizza kostar' },
      { p:`${N} springer ${v} varv runt skolgården. Hur många meter springer ${N}?`, saknas:'Hur långt ett varv är', finns:`Hur många varv ${N} springer`, onodig:'Hur lång tid ett varv tar' },
      { p:`En vägg i klassrummet ska målas. Väggen är ${h} m hög. En burk färg räcker till ${u} m². Hur många burkar behövs?`, saknas:'Hur bred väggen är', finns:'Hur mycket en burk räcker till', onodig:'Vilken färg väggen ska få' },
      { p:`En förpackning har ${p} penslar. Klassen behöver en pensel per elev. Hur många förpackningar behövs?`, saknas:'Hur många elever det är', finns:'Hur många penslar det är i en förpackning', onodig:'Hur långa penslarna är' }
    ][t];
    return choiceQ({ instr:'Välj det som saknas.', prompt:`${fall.p} Vad saknas för att du ska kunna lösa problemet?`, options:[fall.saknas, fall.finns, fall.onodig], answer:fall.saknas,
      hints:['Tänk dig att du ska räkna. Vilken uträkning gör du, och vilket tal har du inte?', 'Skriv "Jag vet …" och "Jag söker …". Pröva sedan att räkna. Var tar det stopp?'],
      solution:`Det som saknas är: ${fall.saknas.toLowerCase()}. ${fall.finns} står redan i problemet. ${fall.onodig} behövs inte.`,
      diagnose: () => 'Inte riktigt. Står det redan i texten, eller behövs det inte för att räkna? Var tar det stopp när du räknar?' }); },
  antagande(){ if (Math.random() < .5) { const h = pick([30,35,40]); let N; do { N = rnd(45,90)*10; } while (N % h === 0);
      const ans = uppat(N, h);
      return numQ({ prompt:`Skolans bibliotek ska få nya hyllor. På varje hylla får det plats ${h} böcker. Hur många hyllor behövs? Det saknas hur många böcker biblioteket har. Gör antagandet att biblioteket har ${numSp(N)} böcker.`, answer:ans,
        hints:['Hur många hela hyllor räcker inte? Vad händer med böckerna som blir över?', `Räkna ${numSp(N)} / ${h} = ${fmt(r2(N/h))}. Svaret är inte ett helt tal. Ska du avrunda uppåt eller nedåt?`],
        solution:`${numSp(N)} / ${h} ≈ ${fmt(r2(N/h))}. ${ans - 1} hyllor räcker inte, så det behövs ${ans} hyllor. Antagande: ${numSp(N)} böcker.`,
        wrongs:[[ans - 1,'Med så många hyllor får inte alla böcker plats. Ska du avrunda uppåt eller nedåt?']] }); }
    const p = pick([10,12]); let e; do { e = rnd(22,32); } while (e % p === 0);
    const ans = uppat(e, p);
    return numQ({ prompt:`En förpackning har ${p} penslar. Klassen behöver en pensel per elev. Hur många förpackningar behövs? Det saknas hur många elever det är. Gör antagandet att klassen har ${e} elever.`, answer:ans,
      hints:['Räcker det med ett helt antal förpackningar om du avrundar nedåt? Kan man köpa en halv förpackning?', `Räkna ${e} / ${p}. Avrunda uppåt till hela förpackningar.`],
      solution:`${e} / ${p} ≈ ${fmt(r2(e/p))}. Man kan bara köpa hela förpackningar, så det behövs ${ans}. Antagande: ${e} elever.`,
      wrongs:[[ans - 1,'Då får inte alla elever en pensel. Ska du avrunda uppåt eller nedåt?']] }); },
  detBeror(){ const p = pick([10,12]); let e; do { e = rnd(22,34); } while (e % p === 0);
    const r = uppat(e, p), f = Math.floor(e / p);
    const ratt = `Det beror på hur många elever det är. Om de är ${e} behövs ${st(r, 'förpackning', 'förpackningar')}.`;
    const opt = [ratt, `Det beror på hur många elever det är. Om de är ${e} behövs ${st(f, 'förpackning', 'förpackningar')}.`, `Det beror på vilken färg penslarna har. Om de är röda behövs ${st(r, 'förpackning', 'förpackningar')}.`];
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`En förpackning har ${p} penslar. Klassen behöver en pensel per elev. Hur många förpackningar behövs? Det saknas information. Vilket "det beror på"-svar stämmer?`, options:opt, answer:ratt,
      hints:['Vad beror svaret på? Vilken information saknas i problemet?', `Det som saknas är antalet elever. Räkna ${e} / ${p} och avrunda uppåt till hela förpackningar.`],
      solution:`Svaret beror på hur många elever det är. Med ${e} elever: ${e} / ${p} ≈ ${fmt(r2(e/p))}, alltså ${st(r, 'förpackning', 'förpackningar')}. Med ${st(f, 'förpackning', 'förpackningar')} får inte alla en pensel. Färgen påverkar inte antalet.`,
      diagnose: () => 'Inte riktigt. Beror antalet förpackningar på det som står i svaret? Och får alla elever en pensel?' }); },
  grind(){ const L = rnd(12,25), B = rnd(6,11), g = pick([1,2,3]), ans = 2*L + 2*B - g;
    return numQ({ prompt:`Ett rektangulärt grönsaksland ska få staket runt om. Landet är ${L} m långt. Det saknas hur brett landet är. På informationslappen står det: "Landet är ${B} m brett." Det ska också finnas en grind som är ${g} m bred, och där behövs inget staket. Hur många meter staket behövs?`, answer:ans,
      hints:['Planera i två steg. Hur lång är kanten runt hela landet?', `Runt om: ${L} + ${B} + ${L} + ${B} = ${2*L + 2*B} m. Vad gör du med grinden?`],
      solution:`Runt om: ${L} + ${B} + ${L} + ${B} = ${2*L + 2*B} m. Grinden behöver inget staket: ${2*L + 2*B} − ${g} = ${ans} m.`,
      wrongs:[[2*L + 2*B,'Det är kanten runt hela landet. Vad händer där grinden sitter?'],[L + B - g,'Har du räknat med alla fyra sidorna?']] }); },

  /* Spår 3 */
  allInfo(){ const t = rnd(0,3);
    const fall = [
      { p:'Klassen ska ha fruktstund med äpplen. Hur mycket kostar äpplena?', beh:['hur många elever det är','hur många äpplen varje elev får','hur många äpplen det är i en påse','vad en påse kostar'], onodig:'hur stora äpplena är' },
      { p:'Ett rektangulärt grönsaksland ska få staket runt om, utom där grinden sitter. Hur många meter staket behövs?', beh:['hur långt landet är','hur brett landet är','hur bred grinden är'], onodig:'hur högt staketet är' },
      { p:'Klassen ska åka minibuss till museet, och minibussen får köra flera turer. Hur lång tid tar det att köra alla?', beh:['hur många elever det är','hur många som får plats i minibussen','hur lång tid en tur tar'], onodig:'vilken färg minibussen har' },
      { p:'En vägg i klassrummet ska målas. Hur många burkar färg behövs?', beh:['hur hög väggen är','hur bred väggen är','hur många m² en burk räcker till'], onodig:'vad en pensel kostar' }
    ][t];
    const [a, b] = shuffle([...fall.beh.keys()]).slice(0, 2);
    const ratt = cap(andList(fall.beh)), d1 = cap(andList(fall.beh.filter((x, i) => i !== a))), d2 = cap(andList([...fall.beh.filter((x, i) => i !== b), fall.onodig]));
    return choiceQ({ instr:'Välj den lista som räcker för att lösa problemet.', prompt:`${fall.p} Vilken information behöver du?`, options:[ratt, d1, d2], answer:ratt,
      hints:['Tänk dig uträkningen steg för steg. Vilket tal behöver du i varje steg?', 'Kontrollera varje lista: saknas något tal som behövs i ett steg?'],
      solution:`Du behöver veta ${andList(fall.beh)}. Saknas något av det kan du inte räkna. ${cap(fall.onodig)} behövs inte.`,
      diagnose: () => 'Inte riktigt. Gå igenom stegen i uträkningen. Saknas det ett tal i någon av stegen med den listan?' }); },
  garAnda(){ const t = rnd(0,3), m = rnd(9,30), P = 4*rnd(6,15);
    const fall = [
      { p:`Ett kvadratiskt land har omkretsen ${P} m. Hur lång är en sida?`, kan:true, ja:'Ja, eftersom alla fyra sidor i en kvadrat är lika långa', nej:'Nej, det saknas hur bred den är', tre:'Nej, det går bara att lösa med en ritning', svar:`${P} / 4 = ${P/4} m.` },
      { p:`Ett rektangulärt land har omkretsen ${P} m. Hur långt är det?`, kan:false, ja:'Ja, eftersom alla fyra sidor är lika långa', nej:'Nej, det saknas hur brett det är', tre:'Nej, det går bara att lösa med en ritning', svar:`Längden kan vara olika: till exempel ${P/2 - 2} m och 2 m eller ${P/2 - 5} m och 5 m ger samma omkrets.` },
      { p:`Tre tal i följd har summan ${3*m}. Vilket är det största talet?`, kan:true, ja:'Ja, eftersom talen kommer direkt efter varandra', nej:'Nej, det saknas vilket det minsta talet är', tre:'Nej, det finns för många tal', svar:`Mittentalet är ${3*m} / 3 = ${m}, så talen är ${m-1}, ${m} och ${m+1}. Det största är ${m+1}.` },
      { p:`Två tal har summan ${3*m}. Vilket är det största talet?`, kan:false, ja:'Ja, eftersom talen kommer direkt efter varandra', nej:'Nej, det saknas hur talen hänger ihop', tre:'Nej, det finns för många tal', svar:`Talen kan vara till exempel ${3*m - 1} och 1 eller ${2*m} och ${m}. Det finns många svar.` }
    ][t];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${fall.p} Går det att lösa problemet, fast det ser ut som om något saknas?`, options:[fall.ja, fall.nej, fall.tre], answer: fall.kan ? fall.ja : fall.nej,
      hints:['Vad vet du om formen eller talen, även om det inte står ett tal för det?', 'Pröva med två olika svar. Stämmer båda med texten? Då saknas något.'],
      solution: fall.kan ? `Det går att lösa. ${fall.svar}` : `Det går inte att lösa. ${fall.svar}`,
      diagnose: () => 'Inte riktigt. Pröva om det finns mer än ett svar som stämmer med texten.' }); },
  tvaAntaganden(){ const [A, O] = flera(2), p = 12; let e1, e2;
    do { e1 = rnd(18,26); e2 = rnd(27,40); } while (uppat(e2, p) === uppat(e1, p) || e1 % p === 0 || e2 % p === 0);
    const ans = uppat(e2, p) - uppat(e1, p);
    return numQ({ prompt:`En förpackning har ${p} penslar. Klassen behöver en pensel per elev. Hur många förpackningar behövs? Antalet elever saknas. ${A} antar ${e1} elever och ${O} antar ${e2} elever. Hur många fler förpackningar behöver ${O} räkna med än ${A}?`, answer:ans,
      hints:['Räkna ut svaret för varje antagande först. Ska du avrunda uppåt eller nedåt?', `${A}: ${e1} / ${p}, avrunda uppåt. ${O}: ${e2} / ${p}, avrunda uppåt. Jämför sedan.`],
      solution:`${A}: ${e1} / ${p} ≈ ${fmt(r2(e1/p))}, alltså ${uppat(e1, p)} förpackningar. ${O}: ${e2} / ${p} ≈ ${fmt(r2(e2/p))}, alltså ${uppat(e2, p)} förpackningar. Skillnaden är ${ans}. Svaren blir olika för att antagandena är olika.`,
      wrongs:[[e2 - e1,'Det är skillnaden i antal elever. Frågan gäller förpackningar.'],[Math.floor(e2/p) - Math.floor(e1/p) === ans ? NaN : Math.floor(e2/p) - Math.floor(e1/p),'Avrundade du nedåt? Kan man köpa en del av en förpackning?']].filter(w => Number.isFinite(w[0])) }); },
  film(){ const S = 13*60 + pick([0,5,10,15,20,30]), L = pick([80,85,90,95,100,105]), w = pick([5,10]), k = pick([10,15,20,25]), T = S + L + w + k;
    return numQ({ prompt:`Klassen tittar på en film i aulan. Filmen börjar kl. ${klocka(S)}. Klassen ska vara tillbaka i klassrummet kl. ${klocka(T)}, och det tar ${w} minuter att gå dit. Hur många minuter kan klassen stanna kvar i aulan efter filmen? Det saknas hur lång filmen är. På informationslappen står det: "Filmen är ${langd(L)} lång."`, answer:k,
      hints:['Planera: när slutar filmen, och när måste klassen gå från aulan?', `Filmen slutar kl. ${klocka(S + L)}. Klassen måste gå senast kl. ${klocka(T - w)}.`],
      solution:`Filmen slutar kl. ${klocka(S)} + ${langd(L)} = kl. ${klocka(S + L)}. Klassen måste gå kl. ${klocka(T)} − ${w} minuter = kl. ${klocka(T - w)}. Från kl. ${klocka(S + L)} till kl. ${klocka(T - w)} är det ${k} minuter.`,
      wrongs:[[k + w,`Du har glömt att det tar ${w} minuter att gå till klassrummet.`]] }); }
};

/* ---------- Del 2: Steg för steg (matematik-ak6-flera-steg) ---------- */
const S = {
  /* Spår 1 */
  minibuss(){ const k = rnd(6,9); let e; do { e = rnd(18,30); } while (e % k === 0);
    const t = pick([15,20,25]), n = uppat(e, k), ans = n*t;
    return numQ({ prompt:`Klassen har ${e} elever. En minibuss tar ${k} elever åt gången. Varje tur tar ${t} minuter. Hur många minuter tar det att köra alla?`, answer:ans,
      hints:['Steg 1: hur många turer behövs? Får alla plats om du avrundar nedåt?', `${e} / ${k} är inte ett helt tal. Det behövs ${n} turer. Steg 2: gångra med ${t} minuter.`],
      solution:`Steg 1: ${e} / ${k} ≈ ${fmt(r2(e/k))}, så det behövs ${n} turer. Steg 2: ${n} · ${t} = ${ans} minuter. Rimligt: ${n} turer på ${t} minuter blir lite mer än ${n - 1} · ${t} = ${(n-1)*t}.`,
      wrongs:[[(n-1)*t,'Då kommer inte alla elever med. Hur många elever är kvar efter de hela turerna?']] }); },
  bussVanta(){ const D = 7*60 + pick([25,30,35,40,45]), r = pick([20,25,30,35,40]), w = pick([5,10,15,20]), L = D + r + w;
    return numQ({ prompt:`Bussen går kl. ${klocka(D)}. Resan tar ${r} minuter. Lektionen börjar kl. ${klocka(L)}. Hur många minuter väntar eleverna innan lektionen börjar?`, answer:w,
      hints:['Steg 1: när kommer bussen fram?', `Bussen kommer fram kl. ${klocka(D)} + ${r} minuter = kl. ${klocka(D + r)}. Steg 2: hur långt är det till kl. ${klocka(L)}?`],
      solution:`Steg 1: bussen kommer fram kl. ${klocka(D + r)}. Steg 2: från kl. ${klocka(D + r)} till kl. ${klocka(L)} är det ${w} minuter.`,
      wrongs:[[r + w,'Det är tiden från att bussen går. Eleverna sitter på bussen en del av den tiden. När kommer bussen fram?']] }); },
  forstaSteg(){ const t = rnd(0,2), e = rnd(20,28), k = rnd(6,8), n = rnd(3,6), p = rnd(12,25), s = rnd(4,7);
    const fall = [
      { p:`Klassen har ${e} elever. En minibuss tar ${k} elever åt gången, och varje tur tar 20 minuter. Hur lång tid tar det att köra alla?`, forst:'Räkna ut hur många turer som behövs', sen:'Räkna ut hur lång tid alla turer tar', onodig:'Räkna ut hur många elever som är kvar i skolan' },
      { p:`Du köper ${n} pennor för ${p} kr styck och betalar med en 200-lapp. Hur mycket får du tillbaka?`, forst:'Räkna ut vad pennorna kostar', sen:'Räkna ut hur mycket du får tillbaka', onodig:'Räkna ut hur många pennor du får för 200 kr' },
      { p:`En idrottsdag har ${s} stationer med 12 minuter på varje station och 3 minuter för varje byte. Hur lång tid tar idrottsdagen?`, forst:'Räkna ut hur många byten det blir', sen:'Lägg ihop tiden för stationer och byten', onodig:'Räkna ut hur många elever som är på varje station' }
    ][t];
    return choiceQ({ instr:'Välj det steg som kommer först.', prompt:`${fall.p} Vilket steg i planen gör du först?`, options:[fall.forst, fall.sen, fall.onodig], answer:fall.forst,
      hints:['Vad måste du veta innan du kan räkna ut svaret på frågan?', 'Det sista steget ger svaret på frågan. Vilket tal behöver du för att kunna göra det sista steget?'],
      solution:`Först: ${fall.forst.toLowerCase()}. Sedan: ${fall.sen.toLowerCase()}. Steget ”${fall.onodig}” behövs inte för frågan.`,
      diagnose: () => 'Inte riktigt. Kan du göra det steget direkt, eller behöver du ett annat tal först? Behövs steget alls?' }); },
  handla(){ const n = rnd(2,4), p = rnd(8,18), m = rnd(2,3), q = rnd(5,12), sum = n*p + m*q, sedel = sum < 100 ? 100 : 200, ans = sedel - sum, N = namn();
    const sak = pick([['pennor','sudd'],['block','linjaler'],['bullar','frukter']]);
    return numQ({ prompt:`${N} köper ${n} ${sak[0]} för ${p} kr styck och ${m} ${sak[1]} för ${q} kr styck. ${N} betalar med en ${sedel}-lapp. Hur mycket får ${N} tillbaka?`, answer:ans,
      hints:['Steg 1: vad kostar allt tillsammans?', `${n} · ${p} = ${n*p} kr och ${m} · ${q} = ${m*q} kr. Lägg ihop och dra bort från ${sedel}.`],
      solution:`Steg 1: ${n} · ${p} + ${m} · ${q} = ${n*p} + ${m*q} = ${sum} kr. Steg 2: ${sedel} − ${sum} = ${ans} kr.`,
      wrongs:[[sum,`Det är vad allt kostar. Hur mycket blir kvar av ${sedel}-lappen?`],[sedel - n*p,`Har du räknat med ${sak[1]} också?`]] }); },

  /* Spår 2 */
  idrottsdag(){ const s = rnd(4,7), m = pick([8,10,12,15]), b = rnd(2,5), ans = s*m + (s-1)*b;
    return numQ({ prompt:`En idrottsdag har ${s} stationer. Klassen är ${m} minuter på varje station, och varje byte till nästa station tar ${b} minuter. Hur många minuter tar idrottsdagen från första stationen till slutet av den sista?`, answer:ans,
      hints:['Hur många byten blir det mellan stationerna? Rita gärna en tidslinje.', `Det blir ett byte färre än stationer: ${s - 1} byten. Räkna ${s} · ${m} och ${s - 1} · ${b}.`],
      solution:`Stationer: ${s} · ${m} = ${s*m} minuter. Byten: ${s - 1} · ${b} = ${(s-1)*b} minuter, eftersom det blir ett byte färre än stationer. Totalt ${s*m} + ${(s-1)*b} = ${ans} minuter.`,
      wrongs:[[s*m + s*b,'Hur många byten blir det? Efter den sista stationen behövs inget byte.'],[s*m,'Har du räknat med tiden för bytena?']] }); },
  rimligt(){ const p = pick([11,12,13,14,17,18,19,21,22,23,24,27,28,29]), q = pick([18,19,21,22,23,24,27,28,29,31,32,33,34,37,38,39,41,42,43,44,47,48,49]), E = p*q, sak = pick(['paket servetter','paket muggar','påsar popcorn']);
    const opt = [E, E*10, Math.round(E/10)].map(numSp);
    return choiceQ({ instr:'Välj det svar som är rimligt.', prompt:`Klassen köper ${p} ${sak} för ${q} kr styck. Tre elever har räknat. Vilket svar är rimligt? Gör ett överslag.`, options:opt.map(x => x + ' kr'), answer:numSp(E) + ' kr',
      hints:['Avrunda talen till tiotal. Ungefär hur mycket blir det då?', `${p} är ungefär ${Math.round(p/10)*10} och ${q} är ungefär ${Math.round(q/10)*10}. Räkna ${Math.round(p/10)*10} · ${Math.round(q/10)*10}.`],
      solution:`Överslag: ${Math.round(p/10)*10} · ${Math.round(q/10)*10} = ${numSp(Math.round(p/10)*10 * Math.round(q/10)*10)}. Det exakta svaret ${p} · ${q} = ${numSp(E)} kr ligger nära överslaget. De andra svaren är ungefär tio gånger för stora eller för små.`,
      diagnose: () => 'Inte riktigt. Jämför med ditt överslag. Hur många siffror ska svaret ha?' }); },
  fruktstund(){ const e = rnd(20,30), a = 2, k = pick([6,8,10,12]), c = pick([25,29,32,35]), n = uppat(e*a, k), ans = n*c;
    return numQ({ prompt:`Klassen har ${e} elever. Varje elev får ${a} äpplen. En påse har ${k} äpplen och kostar ${c} kr. Hur mycket kostar äpplena?`, answer:ans,
      hints:['Planera tre steg: hur många äpplen, hur många påsar och vad det kostar.', `${e} · ${a} = ${e*a} äpplen. ${e*a} / ${k}, avrunda uppåt till hela påsar. Gångra sedan med ${c} kr.`],
      solution:`Steg 1: ${e} · ${a} = ${e*a} äpplen. Steg 2: ${e*a} / ${k}${(e*a) % k ? ` ≈ ${fmt(r2(e*a/k))}, alltså ${n} påsar` : ` = ${n} påsar`}. Steg 3: ${n} · ${c} = ${ans} kr.`,
      wrongs:[[uppat(e, k)*c,'Varje elev får två äpplen. Hur många äpplen behövs då?'],[(n-1)*c === ans ? NaN : (n-1)*c,'Räcker äpplena till alla? Ska du avrunda uppåt eller nedåt?']].filter(w => Number.isFinite(w[0])) }); },
  planen(){ if (Math.random() < .5) { const k = rnd(6,9), e = rnd(20,30), t = pick([15,20]);
      const ratt = `Dela ${e} med ${k} och avrunda uppåt. Gångra antalet turer med ${t}.`, gangraForst = `Gångra ${e} med ${t}. Dela svaret med ${k}.`;
      return choiceQ({ instr:'Välj den plan som fungerar.', prompt:`Klassen har ${e} elever. En minibuss tar ${k} elever åt gången. Varje tur tar ${t} minuter. Hur lång tid tar det att köra alla? Vilken plan fungerar?`,
        options:[ratt, `Dela ${e} med ${k} och avrunda nedåt. Gångra antalet turer med ${t}.`, gangraForst], answer:ratt,
        hints:['Hur många turer behövs om några elever blir kvar efter de hela turerna?', 'Alla elever ska komma med. Därför avrundas antalet turer uppåt. Sedan räknar du tiden.'],
        solution:`${ratt} Avrundar du nedåt kommer inte alla med. Planen ”${gangraForst}” räknar som om det gick att köra delar av en tur.`,
        diagnose: () => 'Inte riktigt. Kommer alla elever med med den planen? Pröva att räkna med den.' }); }
    const s = rnd(4,7), m = pick([10,12,15]), b = pick([2,3,4]);
    const ratt = `Räkna ${s} · ${m} och ${s - 1} · ${b}. Lägg ihop.`;
    return choiceQ({ instr:'Välj den plan som fungerar.', prompt:`En idrottsdag har ${s} stationer med ${m} minuter på varje station och ${b} minuter för varje byte. Hur lång tid tar idrottsdagen? Vilken plan fungerar?`,
      options:[ratt, `Räkna ${s} · ${m} och ${s} · ${b}. Lägg ihop.`, `Räkna ${s} · ${m + b}. Lägg till ${b}.`], answer:ratt,
      hints:['Hur många byten blir det mellan stationerna?', `Med ${s} stationer blir det ${s - 1} byten, ett byte färre än stationer.`],
      solution:`${ratt} Det blir ${s - 1} byten, eftersom inget byte behövs efter den sista stationen.`,
      diagnose: () => 'Inte riktigt. Räkna bytena på en tidslinje. Hur många blir det?' }); },

  /* Spår 3 */
  overflodig(){ const e = rnd(20,30), u = pick([8,10,12]), c = pick([22,25,28,32]), D = 8*60 + pick([5,10,15,20]), r = pick([35,40,45]);
    const n = uppat(2*e, u), ans = n*c;
    return numQ({ prompt:`Klassen har ${e} elever och ska på utflykt. Bussen går kl. ${klocka(D)} och resan tar ${r} minuter. Varje elev ska ha 2 smörgåsar och en frukt. Ett paket bröd räcker till ${u} smörgåsar och kostar ${c} kr. Hur mycket kostar brödet?`, answer:ans,
      hints:['Vilken information behövs för frågan, och vilken kan du stryka?', `Bussen och frukten behövs inte. Räkna ${e} · 2 smörgåsar, dela med ${u} och avrunda uppåt.`],
      solution:`Bussen och frukten behövs inte. ${e} · 2 = ${2*e} smörgåsar. ${2*e} / ${u}${(2*e) % u ? ` ≈ ${fmt(r2(2*e/u))}, alltså ${n} paket` : ` = ${n} paket`}. ${n} · ${c} = ${ans} kr.`,
      wrongs:[[uppat(e, u)*c,'Varje elev ska ha två smörgåsar. Hur många smörgåsar blir det?'],[(n-1)*c === ans ? NaN : (n-1)*c,'Räcker brödet till alla? Ska du avrunda uppåt eller nedåt?']].filter(w => Number.isFinite(w[0])) }); },
  hittaFelet(){ const s = rnd(5,8), m = pick([8,10,12,15]), b = rnd(2,5), fel = s*m + s*b, ans = s*m + (s-1)*b, N = namn();
    return numQ({ prompt:`En idrottsdag har ${s} stationer med ${m} minuter på varje station och ${b} minuter för varje byte. ${N} räknar ${s} · ${m} + ${s} · ${b} = ${fel} minuter. ${N} har gjort ett fel. Hur många minuter tar idrottsdagen?`, answer:ans,
      hints:[`Rita en tidslinje med ${s} stationer. Hur många byten finns det mellan dem?`, `Det blir ${s - 1} byten. Räkna ${s} · ${m} + ${s - 1} · ${b}.`],
      solution:`Det blir ${s - 1} byten, eftersom inget byte behövs efter den sista stationen. ${s} · ${m} + ${s - 1} · ${b} = ${s*m} + ${(s-1)*b} = ${ans} minuter. ${N} räknade ett byte för mycket.`,
      wrongs:[[fel,`Det är ${N}s svar. Hur många byten finns det mellan ${s} stationer?`]] }); },
  sistaTuren(){ const k = rnd(7,9); let e; do { e = rnd(22,34); } while ((e + 2) % k === 0);
    const tot = e + 2, n = uppat(tot, k), ans = tot - (n-1)*k;
    return numQ({ prompt:`Klassen har ${e} elever, och 2 lärare ska också med. En minibuss har ${k} platser utöver föraren. Den kör fulla turer så länge det går. Hur många personer åker i den sista turen?`, answer:ans,
      hints:['Hur många personer ska åka totalt? Glöm inte lärarna.', `${tot} personer. ${n - 1} fulla turer tar ${(n-1)*k} personer. Hur många är kvar?`],
      solution:`${e} + 2 = ${tot} personer. ${tot} / ${k} ≈ ${fmt(r2(tot/k))}, alltså ${n} turer. ${n - 1} fulla turer tar ${n - 1} · ${k} = ${(n-1)*k}. I den sista turen åker ${tot} − ${(n-1)*k} = ${ans}.`,
      wrongs:[[e - (uppat(e, k) - 1)*k === ans ? NaN : e - (uppat(e, k) - 1)*k,'Har du räknat med de två lärarna?'],[k,'Är den sista turen full? Hur många personer är kvar efter de fulla turerna?']].filter(w => Number.isFinite(w[0])) }); },
  schema(){ const Sx = 8*60 + pick([0,10,15,20,30]), L = pick([40,45,50,60]), b = pick([5,10,15]), lu = pick([30,40,45]);
    const ratt = klocka(Sx + 4*L + 2*b + lu), opt = [ratt, klocka(Sx + 4*L + 3*b + lu), klocka(Sx + 4*L + 2*b)];
    return choiceQ({ instr:'Välj den tid som stämmer.', prompt:`Skoldagen börjar kl. ${klocka(Sx)} och har 4 lektioner på ${L} minuter. Mellan lektion 1 och 2 och mellan lektion 3 och 4 är det rast i ${b} minuter. Mellan lektion 2 och 3 är det lunch i ${lu} minuter, och då är det ingen rast. När slutar skoldagen?`, options:opt, answer:ratt,
      hints:['Planera: hur lång tid tar lektionerna, rasterna och lunchen var för sig?', `Lektioner: 4 · ${L} = ${4*L} minuter. Raster: 2 · ${b} = ${2*b} minuter. Lunch: ${lu} minuter.`],
      solution:`4 · ${L} + 2 · ${b} + ${lu} = ${4*L} + ${2*b} + ${lu} = ${4*L + 2*b + lu} minuter, alltså ${langd(4*L + 2*b + lu)}. Kl. ${klocka(Sx)} + ${langd(4*L + 2*b + lu)} = kl. ${ratt}.`,
      diagnose: () => 'Inte riktigt. Hur många raster finns det? Har du räknat med lunchen?' }); }
};

/* ---------- Del 3: Logiska problem (matematik-ak6-logiska-problem) ---------- */
const TEMA = [
  { kol:['schack','kör','simning','dans','teater'], pos:x => `går på ${x}`, neg:x => `går inte på ${x}`, flera:a => a.length === 2 ? `går varken på ${a[0]} eller på ${a[1]}` : `går inte på ${ellerList(a)}`, fraga:n => `Vad går ${n} på?`, vem:x => `Vem går på ${x}?`, intro:(n, k) => `${andList(n)} går på var sin aktivitet: ${ellerList(k)}.` },
  { kol:['gitarr','piano','trummor','fiol','flöjt'], pos:x => `spelar ${x}`, neg:x => `spelar inte ${x}`, flera:a => a.length === 2 ? `spelar varken ${a[0]} eller ${a[1]}` : `spelar inte ${ellerList(a)}`, fraga:n => `Vad spelar ${n}?`, vem:x => `Vem spelar ${x}?`, intro:(n, k) => `${andList(n)} spelar var sitt instrument: ${ellerList(k)}.` }
];
/* Löser ett problem med ledtrådar av sorten "person i har inte sak j" (typ 'neg') eller "har sak j" (typ 'pos').
   Ger stegen med eftersom, eller null om det inte går att lösa på det sättet. */
function losLogik(n, kl, rad, kol, T){
  const c = Array.from({length:n}, () => Array(n).fill(0)), steg = [];
  kl.forEach(([typ, i, j]) => { c[i][j] = typ === 'pos' ? 1 : -1; });
  for (let varv = 0; varv < 30; varv++) {
    let ny = false;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (c[i][j] === 1) for (let x = 0; x < n; x++) { if (x !== j && c[i][x] === 0) { c[i][x] = -1; ny = true; } if (x !== i && c[x][j] === 0) { c[x][j] = -1; ny = true; } }
    for (let i = 0; i < n && !ny; i++) { const tom = [...Array(n).keys()].filter(j => c[i][j] === 0); if (!c[i].includes(1) && tom.length === 1) { c[i][tom[0]] = 1; ny = true; steg.push(`${rad[i]} ${T.pos(kol[tom[0]])}, eftersom det är det enda som är kvar för ${rad[i]}.`); } }
    for (let j = 0; j < n && !ny; j++) { const tom = [...Array(n).keys()].filter(i => c[i][j] === 0); if (!c.some(r => r[j] === 1) && tom.length === 1) { c[tom[0]][j] = 1; ny = true; steg.push(`${rad[tom[0]]} ${T.pos(kol[j])}, eftersom ingen annan kan ${T === TEMA[0] ? 'gå på' : 'spela'} ${kol[j]}.`); } }
    if (!ny) break;
  }
  return c.every(r => r.includes(1)) ? steg : null;
}
const antalLos = (n, kl) => PERM[n].filter(p => kl.every(([typ, i, j]) => typ === 'pos' ? p[i] === j : p[i] !== j)).length;
/* Ett nytt problem med n personer: ledtrådar som går att lösa med eftersom, utan onödiga ledtrådar */
function nyttLogik(n){
  for (;;) {
    const T = pick(TEMA), rad = flera(n), kol = shuffle(T.kol).slice(0, n), sol = shuffle([...Array(n).keys()]);
    let fakta = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (sol[i] !== j) fakta.push(['neg', i, j]);
    fakta = shuffle(fakta); const kl = [];
    for (const f of fakta) { kl.push(f); if (losLogik(n, kl, rad, kol, T)) break; }
    for (const f of shuffle(kl.slice())) { const utan = kl.filter(x => x !== f); if (losLogik(n, utan, rad, kol, T)) kl.splice(kl.indexOf(f), 1); }
    if (kl.length > n + 2) continue;
    const steg = losLogik(n, kl, rad, kol, T);
    /* Ledtrådar som gäller samma person skrivs ihop */
    const text = []; rad.forEach((r, i) => { const s = kl.filter(x => x[1] === i).map(x => kol[x[2]]); if (s.length === 1) text.push(`${r} ${T.neg(s[0])}.`); else if (s.length) text.push(`${r} ${T.flera(s)}.`); });
    return { T, rad, kol, sol, kl, steg, text:shuffle(text) };
  }
}
const ledtradar = text => text.map((t, i) => `Ledtråd ${i + 1}: ${t}`).join(' ');

/* Våningar: vem bor var? */
function nyttHus(relativa){
  const n = 4;
  for (;;) {
    const rad = flera(n), sol = shuffle([0,1,2,3]); /* sol[i] = våning − 1 */
    const pool = [];
    for (let i = 0; i < n; i++) {
      if (!relativa) {
        pool.push({ t:`${rad[i]} bor på en våning med ${(sol[i] + 1) % 2 ? 'udda' : 'jämnt'} nummer.`, f:p => (p[i] + 1) % 2 === (sol[i] + 1) % 2 });
        for (let v = 0; v < n; v++) if (v !== sol[i]) pool.push({ t:`${rad[i]} bor inte på våning ${v + 1}.`, f:p => p[i] !== v });
        if (sol[i] !== 3) pool.push({ t:`${rad[i]} bor inte högst upp.`, f:p => p[i] !== 3 });
        if (sol[i] !== 0) pool.push({ t:`${rad[i]} bor inte längst ner.`, f:p => p[i] !== 0 });
      }
      for (let j = 0; j < n; j++) if (i !== j) {
        if (sol[i] > sol[j]) pool.push({ t:`${rad[i]} bor högre upp än ${rad[j]}.`, f:p => p[i] > p[j] });
        if (relativa && sol[i] === sol[j] + 1) pool.push({ t:`${rad[i]} bor direkt ovanför ${rad[j]}.`, f:p => p[i] === p[j] + 1 });
        if (relativa && i < j && Math.abs(sol[i] - sol[j]) > 1) pool.push({ t:`${rad[i]} och ${rad[j]} bor inte på våningar bredvid varandra.`, f:p => Math.abs(p[i] - p[j]) > 1 });
      }
    }
    const kl = [], antal = k => PERM[4].filter(p => k.every(c => c.f(p))).length;
    for (const c of shuffle(pool)) { kl.push(c); if (antal(kl) === 1) break; }
    for (const c of shuffle(kl.slice())) { const utan = kl.filter(x => x !== c); if (antal(utan) === 1) kl.splice(kl.indexOf(c), 1); }
    if (kl.length > 4) continue;
    return { rad, sol, kl };
  }
}

/* Talgåta: ledtrådar tills bara ett tal passar */
function nyTalgata(lo, hi, maxLed){
  const siff = x => String(x).split('').map(Number);
  for (;;) {
    const mal = rnd(lo, hi), d = siff(mal), pool = [];
    pool.push(mal % 2 ? { t:'Talet är udda.', f:x => x % 2 === 1 } : { t:'Talet är jämnt.', f:x => x % 2 === 0 });
    [3,4,5,6].forEach(k => { if (mal % k === 0) pool.push({ t:`Talet kan delas med ${k} utan rest.`, f:x => x % k === 0 }); });
    const ss = d.reduce((a, b) => a + b, 0); pool.push({ t:`Siffrorna i talet blir ${ss} tillsammans.`, f:x => siff(x).reduce((a, b) => a + b, 0) === ss });
    const sto = mal - rnd(2, Math.max(3, Math.floor((hi - lo) / 3))); if (sto > lo) pool.push({ t:`Talet är större än ${sto}.`, f:x => x > sto });
    const min = mal + rnd(2, Math.max(3, Math.floor((hi - lo) / 3))); if (min < hi) pool.push({ t:`Talet är mindre än ${min}.`, f:x => x < min });
    const e = d[d.length - 1], t = d[d.length - 2];
    if (t > e) pool.push({ t:'Tiotalssiffran är större än entalssiffran.', f:x => { const q = siff(x); return q[q.length - 2] > q[q.length - 1]; } });
    if (t < e) pool.push({ t:'Tiotalssiffran är mindre än entalssiffran.', f:x => { const q = siff(x); return q[q.length - 2] < q[q.length - 1]; } });
    if (d.length === 3) {
      if (new Set(d).size === 3) pool.push({ t:'Alla siffror i talet är olika.', f:x => new Set(siff(x)).size === 3 });
      if (d[0] === e) pool.push({ t:'Hundratalssiffran och entalssiffran är lika.', f:x => { const q = siff(x); return q[0] === q[2]; } });
      pool.push({ t:`Hundratalssiffran är ${d[0]}.`, f:x => siff(x)[0] === d[0] });
    }
    const alla = []; for (let x = lo; x <= hi; x++) alla.push(x);
    const kvar = k => alla.filter(x => k.every(c => c.f(x)));
    const kl = [];
    for (const c of shuffle(pool)) { kl.push(c); if (kvar(kl).length === 1) break; }
    if (kvar(kl).length !== 1) continue;
    for (const c of shuffle(kl.slice())) { const utan = kl.filter(x => x !== c); if (kvar(utan).length === 1) kl.splice(kl.indexOf(c), 1); }
    if (kl.length > maxLed || kl.length < 2) continue;
    /* Ordna så att den ledtråd som stryker flest tal kommer först i lösningen */
    const ord = kl.slice().sort((a, b) => kvar([a]).length - kvar([b]).length);
    const steg = []; const anv = [];
    ord.forEach(c => { anv.push(c); const k = kvar(anv); steg.push(`"${c.t}" ${k.length === 1 ? `Då är bara ${k[0]} kvar.` : k.length <= 10 ? `Kvar: ${andList(k.map(String))}.` : `Då är ${k.length} tal kvar.`}`); });
    return { mal, kl:shuffle(kl), steg, forsta:ord[0], forstaKvar:kvar([ord[0]]) };
  }
}
const talgataQ = (lo, hi, maxLed) => { const g = nyTalgata(lo, hi, maxLed);
  return numQ({ prompt:`Jag tänker på ett tal från ${lo} till ${hi}. ${g.kl.map(c => c.t).join(' ')} Vilket tal tänker jag på?`, answer:g.mal,
    hints:['Vilken ledtråd stryker flest tal? Börja med den.', `Börja med "${g.forsta.t}" ${g.forstaKvar.length <= 12 ? `Då är ${andList(g.forstaKvar.map(String))} kvar.` : `Då är ${g.forstaKvar.length} tal kvar.`} Pröva de andra ledtrådarna på dem.`],
    solution:`${g.steg.join(' ')} Talet är ${g.mal}.` }); };

const G = {
  /* Spår 1 */
  tre(){ const P = nyttLogik(3), i = rnd(0,2), svar = P.kol[P.sol[i]];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${P.T.intro(P.rad, P.kol)} ${ledtradar(P.text)} ${P.T.fraga(P.rad[i])}`, options:P.kol.slice(), answer:svar,
      figure:FIGP.logik(P.rad, P.kol, P.rad.map(() => P.kol.map(() => ''))),
      hints:['Använd logiktabellen. Sätt ✗ för det som är omöjligt enligt ledtrådarna. Finns det en rad med bara en tom ruta kvar?', `Sätt först alla ✗ från ledtrådarna. ${P.steg[0]}`],
      solution:`${P.steg.join(' ')} Svaret: ${P.rad[i]} ${P.T.pos(svar)}.`,
      diagnose: () => 'Inte riktigt. Sätt ✗ från varje ledtråd i tabellen. Ett ✓ i en ruta ger ✗ i resten av raden och kolumnen.' }); },
  sistaRutan(){ return sistaRutanQ(3); },
  slutsats(){ const T = pick(TEMA), [A, B, C] = flera(3), [x, y, z] = shuffle(T.kol).slice(0, 3);
    if (Math.random() < .5) {
      const ratt = `${C} ${T.pos(z)}`;
      return choiceQ({ instr:'Välj den slutsats som är säker.', prompt:`${T.intro([A, B, C], [x, y, z])} Ledtråd: ${C} ${T.flera([x, y])}. Vilken slutsats kan du dra säkert?`, options:[ratt, `${A} ${T.pos(z)}`, `${C} ${T.pos(x)}`], answer:ratt,
        hints:[`Vad finns kvar för ${C} när ${x} och ${y} är omöjliga?`, `${C} har ✗ för ${x} och ${y}. Bara en ruta är tom i raden för ${C}.`],
        solution:`${C} ${T.pos(z)}, eftersom det är det enda som är kvar för ${C}. Då kan inte ${A} heller ${T === TEMA[0] ? 'gå på' : 'spela'} ${z}.`,
        diagnose: () => `Inte riktigt. Läs ledtråden igen. Vad är omöjligt för ${C}, och vad blir kvar?` }); }
    const ratt = `${C} ${T.pos(z)}`;
    return choiceQ({ instr:'Välj den slutsats som är säker.', prompt:`${T.intro([A, B, C], [x, y, z])} Ledtråd: varken ${A} eller ${B} ${T.pos(z)}. Vilken slutsats kan du dra säkert?`, options:[ratt, `${A} ${T.pos(x)}`, `${B} ${T.pos(z)}`], answer:ratt,
      hints:[`Vem kan ${T === TEMA[0] ? 'gå på' : 'spela'} ${z} när ${A} och ${B} inte gör det?`, `Kolumnen för ${z} har ✗ för ${A} och ${B}. Bara en ruta är tom.`],
      solution:`${C} ${T.pos(z)}, eftersom ingen annan kan göra det. Om ${A} och ${B} vet vi ännu inte säkert.`,
      diagnose: () => 'Inte riktigt. Är den slutsatsen säker, eller kan det vara på ett annat sätt? Titta på vem som är kvar.' }); },
  talgata(){ return talgataQ(10, 40, 3); },

  /* Spår 2 */
  fyra(){ const P = nyttLogik(4), i = rnd(0,3), svar = P.kol[P.sol[i]];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${P.T.intro(P.rad, P.kol)} ${ledtradar(P.text)} ${P.T.fraga(P.rad[i])}`, options:P.kol.slice(), answer:svar,
      figure:FIGP.logik(P.rad, P.kol, P.rad.map(() => P.kol.map(() => ''))),
      hints:['Sätt ✗ från alla ledtrådar i logiktabellen först. Finns det en rad eller kolumn med bara en tom ruta?', `${P.steg[0]} Sätt sedan ✗ i resten av den kolumnen.`],
      solution:`${P.steg.join(' ')} Svaret: ${P.rad[i]} ${P.T.pos(svar)}.`,
      diagnose: () => 'Inte riktigt. Ett ✓ ger ✗ i resten av raden och kolumnen. Gå igenom tabellen en gång till.' }); },
  vaningar(){ const H = nyttHus(false), v = rnd(0,3), i = H.sol.indexOf(v), ordning = [0,1,2,3].map(f => `våning ${f + 1}: ${H.rad[H.sol.indexOf(f)]}`);
    return choiceQ({ instr:'Välj den person som stämmer.', prompt:`${andList(H.rad)} bor i samma hus. Huset har våning 1, 2, 3 och 4. Var och en bor på sin egen våning. ${ledtradar(H.kl.map(c => c.t))} Vem bor på våning ${v + 1}?`, options:H.rad.slice(), answer:H.rad[i],
      hints:['Gör en tabell med namnen och våningarna. Vilken ledtråd ger flest ✗?', 'Pröva varje möjlighet som är kvar. Om ett antagande leder till något omöjligt, kan du sätta ✗ där.'],
      solution:`Lösningen: ${ordning.join(', ')}. Alla ledtrådar stämmer, och ingen annan ordning gör det. Alltså bor ${H.rad[i]} på våning ${v + 1}.`,
      diagnose: () => 'Inte riktigt. Pröva ditt svar mot varje ledtråd. Stämmer alla?' }); },
  sistaRutan4(){ return sistaRutanQ(4); },
  talgata2(){ return talgataQ(10, 99, 4); },

  /* Spår 3 */
  husRelativ(){ const H = nyttHus(true), v = rnd(0,3), i = H.sol.indexOf(v), ordning = [0,1,2,3].map(f => `våning ${f + 1}: ${H.rad[H.sol.indexOf(f)]}`);
    return choiceQ({ instr:'Välj den person som stämmer.', prompt:`${andList(H.rad)} bor i ett hus med våning 1, 2, 3 och 4. Var och en bor på sin egen våning. ${ledtradar(H.kl.map(c => c.t))} Vem bor på våning ${v + 1}?`, options:H.rad.slice(), answer:H.rad[i],
      hints:['Anta att en person bor på en viss våning. Går ledtrådarna ihop då? Om inte, sätt ✗.', 'Börja med en ledtråd om "direkt ovanför" eller "högre upp". Vilka våningar är omöjliga för personerna i den?'],
      solution:`Lösningen: ${ordning.join(', ')}. Alla ledtrådar stämmer, och alla andra ordningar bryter mot någon ledtråd. Alltså bor ${H.rad[i]} på våning ${v + 1}.`,
      diagnose: () => 'Inte riktigt. Pröva ditt svar mot varje ledtråd. Vilken ledtråd stämmer inte?' }); },
  enSanning(){ const B = ['A','B','C'];
    for (;;) {
      const sk = B.map((self, b) => { const andra = B.filter(x => x !== self), x = pick(andra), typ = rnd(0,3);
        return [
          { t:'Skatten ligger i den här lådan.', f:L => L === b },
          { t:'Skatten ligger inte i den här lådan.', f:L => L !== b },
          { t:`Skatten ligger i låda ${x}.`, f:L => B[L] === x },
          { t:`Skatten ligger inte i låda ${x}.`, f:L => B[L] !== x }
        ][typ]; });
      const sanna = [0,1,2].map(L => sk.filter(s => s.f(L)).length), ok = [0,1,2].filter(L => sanna[L] === 1);
      if (ok.length !== 1) continue;
      const L = ok[0];
      return choiceQ({ instr:'Välj den låda som stämmer.', prompt:`I ett spel finns tre lådor, A, B och C. En skatt ligger i en av dem. Varje låda har en skylt. Bara en av skyltarna talar sanning. Skylt A: "${sk[0].t}" Skylt B: "${sk[1].t}" Skylt C: "${sk[2].t}" Var ligger skatten?`, options:B.map(x => `I låda ${x}`), answer:`I låda ${B[L]}`,
        hints:['Anta att skatten ligger i låda A. Hur många skyltar talar sanning då?', 'Pröva alla tre lådorna. Bara för en låda blir det exakt en sann skylt.'],
        solution:`${[0,1,2].map(x => `Om skatten ligger i ${B[x]} är ${st(sanna[x], 'skylt', 'skyltar')} sanna.`).join(' ').replace(/1 skylt sanna/g, '1 skylt sann')} Bara när skatten ligger i ${B[L]} talar exakt en skylt sanning.`,
        diagnose: () => 'Inte riktigt. Anta att skatten ligger i den lådan du valde. Räkna hur många skyltar som då är sanna.' }); } },
  vilkenLedtrad(){ for (;;) {
      const T = pick(TEMA), rad = flera(3), kol = shuffle(T.kol).slice(0, 3), sol = shuffle([0,1,2]);
      let fakta = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (sol[i] !== j) fakta.push(['neg', i, j]);
      fakta = shuffle(fakta); const kl = [];
      for (const f of fakta) { kl.push(f); if (antalLos(3, kl) === 1) break; }
      for (const f of shuffle(kl.slice())) { const utan = kl.filter(x => x !== f); if (antalLos(3, utan) === 1) kl.splice(kl.indexOf(f), 1); }
      if (kl.length < 2) continue;
      const bort = pick(kl), kvar = kl.filter(x => x !== bort), txt = ([typ, i, j]) => `${rad[i]} ${typ === 'pos' ? T.pos(kol[j]) : T.neg(kol[j])}.`;
      const kand = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (const typ of ['pos', 'neg']) kand.push([typ, i, j]);
      const dist = shuffle(kand.filter(c => antalLos(3, [...kvar, c]) !== 1 && txt(c) !== txt(bort)));
      if (dist.length < 2) continue;
      const [d1, d2] = dist, varfor = c => antalLos(3, [...kvar, c]) === 0 ? 'går inte ihop med de andra ledtrådarna' : 'ger fortfarande mer än en lösning';
      return choiceQ({ instr:'Välj den ledtråd som behövs.', prompt:`${T.intro(rad, kol)} ${ledtradar(kvar.map(txt))} Ledtrådarna räcker inte för att veta vem som gör vad. Vilken ledtråd till gör att det finns exakt en lösning?`, options:[txt(bort), txt(d1), txt(d2)], answer:txt(bort),
        hints:['Hur många lösningar finns det nu? Skriv upp dem.', 'Pröva varje ny ledtråd tillsammans med de gamla. Blir det exakt en lösning, ingen alls eller flera?'],
        solution:`Med "${txt(bort)}" blir det bara en lösning: ${rad.map((r, i) => `${r} ${T.pos(kol[sol[i]])}`).join(', ')}. "${txt(d1)}" ${varfor(d1)}. "${txt(d2)}" ${varfor(d2)}.`,
        diagnose: () => 'Inte riktigt. Lägg till den ledtråden och pröva. Finns det fortfarande flera lösningar, eller går ledtrådarna inte ihop?' }); } },
  talgata3(){ return talgataQ(100, 999, 5); }
};
/* Tabell med ✗ där exakt en ruta kan få ✓ nu */
function sistaRutanQ(n){
  for (;;) {
    const T = pick(TEMA), rad = flera(n), kol = shuffle(T.kol).slice(0, n), sol = shuffle([...Array(n).keys()]);
    const m = rad.map(() => kol.map(() => ''));
    const viaRad = n === 3 || Math.random() < .5, r = rnd(0, n-1);
    if (viaRad) { for (let j = 0; j < n; j++) if (j !== sol[r]) m[r][j] = '✗'; }
    else { const j = sol[r]; for (let i = 0; i < n; i++) if (i !== r) m[i][j] = '✗'; }
    const fel = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (sol[i] !== j && !m[i][j]) fel.push([i, j]);
    shuffle(fel).slice(0, n - 2).forEach(([i, j]) => { m[i][j] = '✗'; });
    const radT = [...Array(n).keys()].filter(i => m[i].filter(x => !x).length === 1), kolT = [...Array(n).keys()].filter(j => m.filter(row => !row[j]).length === 1);
    if (radT.length + kolT.length !== 1) continue;
    const tomma = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (!m[i][j] && sol[i] !== j) tomma.push([i, j]);
    if (tomma.length < 2) continue;
    const opt = (i, j) => `${rad[i]} och ${kol[j]}`, ratt = opt(r, sol[r]), [a, b] = shuffle(tomma);
    const why = viaRad ? `Raden för ${rad[r]} har ✗ i alla rutor utom en. Det är det enda som är kvar för ${rad[r]}.` : `Kolumnen för ${kol[sol[r]]} har ✗ för alla utom ${rad[r]}. Ingen annan kan ha ${kol[sol[r]]}.`;
    return choiceQ({ instr:'Välj den ruta som får ✓.', prompt:`${T.intro(rad, kol)} Tabellen visar vad någon har kommit fram till hittills. ✗ betyder omöjligt. I vilken ruta kan du säkert sätta ✓ nu?`, options:[ratt, opt(...a), opt(...b)], answer:ratt,
      figure:FIGP.logik(rad, kol, m),
      hints:['Finns det en rad eller en kolumn där bara en ruta är tom?', 'Räkna de tomma rutorna i varje rad och i varje kolumn. Där det bara finns en tom ruta måste ✓ stå.'],
      solution:`${why} Därför kan du sätta ✓ för ${ratt}. Om de andra rutorna vet du ännu inte säkert.`,
      diagnose: () => 'Inte riktigt. I den raden och kolumnen finns fler tomma rutor. Var finns det bara en tom ruta kvar?' });
  }
}

/* ---------- Del 4: Vilken väg är bäst? (matematik-ak6-vardera-strategier) ---------- */
const W = {
  /* Spår 1 */
  mittentalet(){ const m = rnd(10,40), Sm = 3*m;
    return numQ({ prompt:`Tre tal i följd har summan ${Sm}. Vilket är talet i mitten?`, answer:m,
      hints:['Tal i följd kommer direkt efter varandra, till exempel 7, 8 och 9. Vad händer om du delar summan lika på tre?', `Mittentalet är summan delat med 3: ${Sm} / 3.`],
      solution:`${Sm} / 3 = ${m}. Talen är ${m-1}, ${m} och ${m+1}. Kontroll: ${m-1} + ${m} + ${m+1} = ${Sm}.`,
      wrongs:[[m-1,'Det är det minsta talet. Frågan gäller talet i mitten.'],[m+1,'Det är det största talet. Frågan gäller talet i mitten.']] }); },
  vilkenStrategi(){ const m = rnd(12,30), Sm = 3*m, N = namn(), t = rnd(0,2);
    const besk = [
      `${N} prövar ${m-2} + ${m-1} + ${m} = ${Sm-3}. Det är för lite, så ${N} prövar ${m-1} + ${m} + ${m+1} = ${Sm}.`,
      `${N} räknar ${Sm} / 3 = ${m}. Det är talet i mitten, så talen är ${m-1}, ${m} och ${m+1}.`,
      `${N} skriver x + (x + 1) + (x + 2) = ${Sm} och får 3x + 3 = ${Sm}, alltså x = ${m-1}.`
    ][t];
    const opt = ['Pröva och justera', 'Resonera om talet i mitten', 'Skriva en ekvation'];
    return choiceQ({ instr:'Välj strategin.', prompt:`Tre tal i följd har summan ${Sm}. ${besk} Vilken strategi använder ${N}?`, options:opt, answer:opt[t],
      hints:[`Vad gör ${N} först: gissar ${N}, delar ${N} eller skriver ${N} en bokstav?`, 'Pröva betyder att gissa och rätta. Talet i mitten får man genom att dela. En ekvation har en bokstav, till exempel x.'],
      solution:`${N} använder strategin "${opt[t].toLowerCase()}". Alla tre strategierna ger samma svar: ${m-1}, ${m} och ${m+1}.`,
      diagnose: () => `Inte riktigt. Läs vad ${N} gör i första steget. Vilken strategi passar det?` }); },
  minstaTalet(){ const m = rnd(10,40), Sm = 3*m;
    return numQ({ prompt:`Tre tal i följd har summan ${Sm}. Vilket är det minsta talet?`, answer:m-1,
      hints:['Börja med talet i mitten. Hur hittar du det?', `Mittentalet är ${Sm} / 3 = ${m}. Det minsta talet är 1 mindre.`],
      solution:`${Sm} / 3 = ${m}, och det är talet i mitten. Talen är ${m-1}, ${m} och ${m+1}. Det minsta är ${m-1}.`,
      wrongs:[[m,'Det är talet i mitten. Vilket tal kommer före det?']] }); },
  biljetterStapel(){ const v = rnd(20,50), T = 3*v;
    return numQ({ prompt:`Till skolans konsert såldes ${T} biljetter. Det såldes dubbelt så många elevbiljetter som vuxenbiljetter. Hur många vuxenbiljetter såldes? Stapeln visar en strategi.`, answer:v,
      figure:FIGP.stapel(3, 1, `${T} biljetter`, 'vuxna', 'elever'),
      hints:['I stapeln är biljetterna delade i tre lika delar. Hur många delar är vuxenbiljetter?', `En del är vuxenbiljetter. Räkna ${T} / 3.`],
      solution:`Vuxna är 1 del och elever 2 delar, alltså 3 delar. ${T} / 3 = ${v} vuxenbiljetter. Kontroll: ${v} + ${2*v} = ${T}.`,
      wrongs:[[T/2 === Math.round(T/2) ? T/2 : NaN,'Biljetterna är inte delade i två lika delar. Hur många delar visar stapeln?'],[2*v,'Det är elevbiljetterna. Frågan gäller vuxenbiljetterna.']].filter(w => Number.isFinite(w[0])) }); },

  /* Spår 2 */
  femIFoljd(){ const m = rnd(12,40), Sm = 5*m;
    return numQ({ prompt:`Fem tal i följd har summan ${Sm}. Vilket är det minsta talet?`, answer:m-2,
      hints:['Vilken strategi går snabbast: pröva, eller dela summan med antalet tal?', `${Sm} / 5 = ${m} är talet i mitten. Hur många steg ner är det minsta talet?`],
      solution:`${Sm} / 5 = ${m}, och det är talet i mitten. Talen är ${m-2}, ${m-1}, ${m}, ${m+1} och ${m+2}. Det minsta är ${m-2}.`,
      wrongs:[[m,'Det är talet i mitten. Det finns två tal före det.'],[m-1,'Det finns två tal före talet i mitten.']] }); },
  biljetter(){ const k = rnd(2,4), v = rnd(15,40), T = (k+1)*v, ord = ['','','dubbelt','tre gånger','fyra gånger'][k];
    return numQ({ prompt:`Till skolans konsert såldes ${T} biljetter. Det såldes ${ord} så många elevbiljetter som vuxenbiljetter. Hur många elevbiljetter såldes?`, answer:k*v,
      hints:['Rita en stapel. Hur många lika delar blir det om vuxna är en del?', `Vuxna är 1 del och elever ${k} delar. ${T} / ${k + 1} = ${v} är en del.`],
      solution:`1 + ${k} = ${k + 1} delar. ${T} / ${k + 1} = ${v} vuxenbiljetter. Elevbiljetter: ${k} · ${v} = ${k*v}. Kontroll: ${v} + ${k*v} = ${T}.`,
      wrongs:[[v,'Det är vuxenbiljetterna. Hur många delar är elevbiljetter?'],[T % k === 0 ? T/k : NaN,'Hur många delar är det sammanlagt, vuxna och elever?']].filter(w => Number.isFinite(w[0])) }); },
  provaForsok(){ const m = rnd(15,40), Sm = 3*m, N = namn();
    return numQ({ prompt:`Tre tal i följd har summan ${Sm}. ${N} prövar sig fram. Första försöket är 1 + 2 + 3, andra 2 + 3 + 4, och så vidare ett steg i taget. På vilket försök hittar ${N} rätt tal?`, answer:m-1,
      hints:['Vilket tal börjar försöket med? Försök 1 börjar med 1, försök 2 med 2.', `Rätt tal är ${m-1}, ${m} och ${m+1} (${Sm} / 3 = ${m}). Försöket börjar med samma tal som numret.`],
      solution:`Talen är ${m-1}, ${m} och ${m+1}, eftersom ${Sm} / 3 = ${m}. Försöket som börjar med ${m-1} är försök nummer ${m-1}. Att dela med 3 går mycket snabbare än att pröva.`,
      wrongs:[[m,'Försök nummer 1 börjar med talet 1. Vilket tal börjar det rätta försöket med?']] }); },
  motivera(){ const Sm = 3*rnd(300,1000);
    const ratt = 'Att dela med 3 är effektivast, eftersom en division räcker även när summan är stor.';
    const opt = [ratt, 'Att pröva är effektivast, eftersom man alltid hittar svaret på första försöket.', 'En ekvation är effektivast, eftersom den ger ett annat svar än de andra strategierna.'];
    return choiceQ({ instr:'Välj den motivering som stämmer.', prompt:`Tre tal i följd har summan ${numSp(Sm)}. Tre elever använder olika strategier: pröva, dela med 3 eller skriva en ekvation. Vilken motivering stämmer?`, options:opt, answer:ratt,
      hints:['En effektiv strategi är snabb, säker och fungerar även med stora tal. Vilken motivering stämmer med det?', 'Kontrollera om det som står efter "eftersom" är sant. Ger strategierna olika svar? Hittar man alltid rätt direkt när man prövar?'],
      solution:`${numSp(Sm)} / 3 = ${numSp(Sm/3)}, och talen är ${numSp(Sm/3 - 1)}, ${numSp(Sm/3)} och ${numSp(Sm/3 + 1)}. Det går med en enda division. Att pröva tar många försök med stora tal, och alla rätta strategier ger samma svar.`,
      diagnose: () => 'Inte riktigt. Är det som står efter "eftersom" sant? Pröva tanken med stora tal.' }); },

  /* Spår 3 */
  fyraIFoljd(){ const k = rnd(10,40), Sm = 4*k + 6;
    return numQ({ prompt:`Fyra tal i följd har summan ${Sm}. Vilket är det minsta talet?`, answer:k,
      hints:[`Pröva att dela med antalet: ${Sm} / 4. Vad betyder det att svaret inte är ett helt tal?`, `${Sm} / 4 = ${fmt(Sm/4)}. Med fyra tal finns inget tal i mitten. ${fmt(Sm/4)} ligger mitt emellan de två mittersta talen, ${k+1} och ${k+2}.`],
      solution:`${Sm} / 4 = ${fmt(Sm/4)}. De två mittersta talen är ${k+1} och ${k+2}. Talen är ${k}, ${k+1}, ${k+2} och ${k+3}. Kontroll: ${k} + ${k+1} + ${k+2} + ${k+3} = ${Sm}. Det minsta är ${k}.`,
      wrongs:[[k+1,'Det är det näst minsta talet. Talen ligger två på var sida om mitten.'],[Math.floor(Sm/4) === k+1 ? NaN : Math.floor(Sm/4),'Med fyra tal finns inget tal i mitten. Var ligger mitten?']].filter(w => Number.isFinite(w[0])) }); },
  garDet(){ let Sm = rnd(40,300); const N = namn(); const m = Math.round(Sm/3), kan = Sm % 3 === 0;
    const ja = `Ja, talen är ${m-1}, ${m} och ${m+1}`, nej = `Nej, eftersom ${Sm} inte går att dela med 3`, nej2 = 'Nej, eftersom summan av tre tal i följd alltid är udda';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${N} undrar: kan tre tal i följd ha summan ${Sm}? Vilket svar stämmer?`, options:[ja, nej, nej2], answer: kan ? ja : nej,
      hints:['Summan av tre tal i följd är alltid 3 gånger talet i mitten. Vad betyder det för summan?', `Pröva att dela: ${Sm} / 3. Blir det ett helt tal?`],
      solution: kan ? `${Sm} / 3 = ${m}, ett helt tal. Talen är ${m-1}, ${m} och ${m+1}. Kontroll: summan blir ${Sm}.` : `${Sm} / 3 ≈ ${fmt(r2(Sm/3))}, inget helt tal. Summan av tre tal i följd är alltid 3 · mittentalet, så det går inte. Summan kan också vara jämn, till exempel 1 + 2 + 3 = 6.`,
      diagnose: () => 'Inte riktigt. Dela summan med 3. Vad säger svaret? Och är summan av tre tal i följd alltid udda? Pröva 1 + 2 + 3.' }); },
  ekvation(){ const x = rnd(15,90), Sm = 3*x + 3, N = namn();
    return numQ({ prompt:`Tre tal i följd har summan ${Sm}. ${N} kallar det minsta talet x och skriver ekvationen x + (x + 1) + (x + 2) = ${Sm}. Vad är x?`, answer:x,
      hints:['Förenkla vänstra ledet. Hur många x finns det, och vad blir talen tillsammans?', `x + x + x + 1 + 2 = 3x + 3. Lös 3x + 3 = ${Sm}.`],
      solution:`3x + 3 = ${Sm}. 3x = ${Sm - 3}. x = ${Sm - 3} / 3 = ${x}. Kontroll: ${x} + ${x+1} + ${x+2} = ${Sm}.`,
      wrongs:[[x+1,'Det är talet i mitten. Vilket tal står x för i ekvationen?'],[Sm % 3 === 0 && Sm/3 !== x+1 ? Sm/3 : NaN,'Du delade summan med 3. Glöm inte de 3 som står i 3x + 3.']].filter(w => Number.isFinite(w[0])) }); },
  skillnad(){ const v = rnd(20,60), d = 2*rnd(5,20), e = v + d, T = v + e;
    return numQ({ prompt:`Till skolans konsert såldes ${T} biljetter. Det såldes ${d} fler elevbiljetter än vuxenbiljetter. Hur många elevbiljetter såldes?`, answer:e,
      hints:[`Ta bort de ${d} biljetter som är skillnaden. Hur många är kvar att dela lika?`, `${T} − ${d} = ${T - d}. Dela lika: ${T - d} / 2 = ${v} vuxenbiljetter. Lägg till ${d} för eleverna.`],
      solution:`${T} − ${d} = ${T - d}. ${T - d} / 2 = ${v} vuxenbiljetter. Elevbiljetter: ${v} + ${d} = ${e}. Kontroll: ${v} + ${e} = ${T}.`,
      wrongs:[[v,'Det är vuxenbiljetterna. Eleverna fick fler.'],[T/2,'Då blir det lika många av varje. Det ska vara fler elevbiljetter.']] }); }
};

/* ---------- Del 5: Generalisera (matematik-ak6-generalisera) ---------- */
const Z = {
  /* Spår 1 */
  hundraruta(){ let a; do { a = rnd(12,78); } while (a % 10 === 0 || a % 10 === 9);
    const d1 = a + (a + 11), ans = (a + 1) + (a + 10);
    return numQ({ prompt:`Rutorna är en bit av hundrarutan. På den ena diagonalen är summan ${a} + ${a + 11} = ${d1}. Vad blir summan på den andra diagonalen?`, answer:ans,
      figure:FIGP.rutor([[a, a + 1], [a + 10, a + 11]], `Fyra rutor ur hundrarutan: ${a} och ${a + 1} överst, ${a + 10} och ${a + 11} underst.`),
      hints:['Vilka två tal ligger på den andra diagonalen, från uppe till höger till nere till vänster?', `Räkna ${a + 1} + ${a + 10}. Jämför med ${d1}.`],
      solution:`${a + 1} + ${a + 10} = ${ans}. Summorna på diagonalerna är lika. Det gäller i alla rutor med 2 · 2 tal i hundrarutan.`,
      wrongs:[[a + (a + 1),'Det är talen i den översta raden. En diagonal går snett över rutan.']] }); },
  talmagi(){ const k = rnd(2,9), t = rnd(5,40);
    return numQ({ prompt:`Talmagi: tänk på ett tal. Gångra med 2. Lägg till ${2*k}. Dela med 2. Dra bort talet du tänkte på. Pröva med talet ${t}. Vad blir svaret?`, answer:k,
      hints:['Gör ett steg i taget och skriv upp svaret efter varje steg.', `${t} · 2 = ${2*t}. ${2*t} + ${2*k} = ${2*t + 2*k}. Dela med 2 och dra sedan bort ${t}.`],
      solution:`${t} · 2 = ${2*t}. ${2*t} + ${2*k} = ${2*t + 2*k}. ${2*t + 2*k} / 2 = ${t + k}. ${t + k} − ${t} = ${k}. Pröva med ett annat tal: svaret blir ${k} igen. Regeln: svaret är alltid hälften av talet du lade till.`,
      wrongs:[[2*k,`Har du delat allt med 2, även de ${2*k} du lade till?`],[t + k,`Glöm inte sista steget: dra bort talet du tänkte på, ${t}.`]] }); },
  lagga9(){ const ex = shuffle([23,34,45,58,67,71,86]).slice(0, 3);
    const ratt = 'Lägg till 10 och dra bort 1', opt = [ratt, 'Lägg till 10 och lägg till 1', 'Dra bort 10 och lägg till 1'];
    return choiceQ({ instr:'Välj den regel som stämmer för alla exemplen.', prompt:`Titta på exemplen: ${ex.map(x => `${x} + 9 = ${x + 9}`).join(', ')}. Vilken regel stämmer för att lägga till 9?`, options:opt, answer:ratt,
      hints:['9 är nära 10. Hur mycket mindre än 10 är 9?', `Pröva varje regel på ${ex[0]}. Vilken ger ${ex[0] + 9}?`],
      solution:`9 är 1 mindre än 10. Därför kan du lägga till 10 och sedan dra bort 1: ${ex[0]} + 10 − 1 = ${ex[0] + 9}. Regeln fungerar för alla tal.`,
      diagnose: () => `Inte riktigt. Pröva regeln på ${ex[0]}. Blir det ${ex[0] + 9}?` }); },
  udda(){ const u = () => 2*rnd(1,20) + 1, ex = [[u(), u()], [u(), u()], [u(), u()]];
    const ratt = 'Summan blir alltid jämn', opt = [ratt, 'Summan blir alltid udda', 'Summan blir ibland udda och ibland jämn'];
    return choiceQ({ instr:'Välj den regel som stämmer.', prompt:`Titta på exemplen: ${ex.map(([a, b]) => `${a} + ${b} = ${a + b}`).join(', ')}. Vad gäller när du lägger ihop två udda tal?`, options:opt, answer:ratt,
      hints:['Är summorna i exemplen udda eller jämna?', 'Ett udda tal är ett jämnt tal plus 1. Två udda tal ger två ettor. Vad blir 1 + 1?'],
      solution:`Alla summor i exemplen är jämna. Förklaring: varje udda tal är ett jämnt tal plus 1. Två udda tal ger jämnt + jämnt + 1 + 1, och det är jämnt. Därför gäller regeln alltid.`,
      diagnose: () => 'Inte riktigt. Titta på summorna i exemplen. Slutar de på 0, 2, 4, 6 eller 8?' }); },

  /* Spår 2 */
  talmagiM(){ const m = rnd(3,5), k = rnd(2,9), t = rnd(10,150);
    return numQ({ prompt:`Talmagi: tänk på ett tal. Gångra med ${m}. Lägg till ${m*k}. Dela med ${m}. Dra bort talet du tänkte på. Vilket svar får du, vilket tal du än börjar med? Pröva till exempel med ${t}.`, answer:k,
      hints:['Pröva med två olika tal. Blir svaret samma?', `Tänk på talet som en påse. Gånger ${m} ger ${m} påsar. Plus ${m*k} ger ${m*k} klossar till. Delat med ${m} ger en påse och ${k} klossar. Vad blir kvar när påsen tas bort?`],
      solution:`Med ${t}: ${t} · ${m} = ${t*m}, + ${m*k} = ${t*m + m*k}, / ${m} = ${t + k}, − ${t} = ${k}. Med påsar: ${m} påsar och ${m*k} klossar delat med ${m} blir 1 påse och ${k} klossar. När påsen tas bort blir ${k} kvar, vilket tal som än är i påsen.`,
      wrongs:[[m*k,`Har du delat de ${m*k} klossarna med ${m}?`],[t + k,'Glöm inte sista steget: dra bort talet du tänkte på.']] }); },
  kalender(){ const a = rnd(1,22);
    return numQ({ prompt:`I en kalender väljer du en ruta med 2 · 2 dagar. Talet uppe till vänster är ${a}. Vad blir summan på en diagonal?`, answer:2*a + 8,
      figure:FIGP.rutor([[a, '?'], ['?', '?']], `Fyra rutor ur en kalender. Uppe till vänster står ${a}. De andra rutorna har frågetecken.`),
      hints:['Hur mycket större är talet till höger? Och talet under, en vecka senare?', `Till höger: ${a} + 1. Under: ${a} + 7, eftersom en vecka har 7 dagar. Snett under: ${a} + 8.`],
      solution:`Rutan är ${a}, ${a + 1}, ${a + 7} och ${a + 8}. Diagonalerna: ${a} + ${a + 8} = ${2*a + 8} och ${a + 1} + ${a + 7} = ${2*a + 8}. Regeln: summan på en diagonal är alltid 2 · talet uppe till vänster + 8.`,
      wrongs:[[2*a + 11,'Det gäller i hundrarutan, där en rad har 10 tal. Hur många dagar har en rad i kalendern?'],[2*a + 2,'Talet under är en vecka senare. Hur många dagar är en vecka?']] }); },
  gangertabell(){ const r = rnd(2,6), c = rnd(2,6), A = r*c, B = r*(c+1), C = (r+1)*c, D = (r+1)*(c+1);
    const ratt = 'Produkterna korsvis är alltid lika', opt = [ratt, 'Summorna korsvis är alltid lika', 'Produkterna korsvis skiljer sig alltid med 1'];
    return choiceQ({ instr:'Välj den regel som stämmer.', prompt:`Rutorna är en bit av gångertabellen. Gångra talen korsvis: ${A} · ${D} och ${B} · ${C}. Lägg också ihop dem korsvis. Vilken regel gäller i gångertabellen?`, options:opt, answer:ratt,
      figure:FIGP.rutor([[A, B], [C, D]], `Fyra rutor ur gångertabellen: ${A} och ${B} överst, ${C} och ${D} underst.`),
      hints:['Räkna ut båda produkterna och båda summorna. Vilka är lika?', `${A} · ${D} = ${numSp(A*D)} och ${B} · ${C} = ${numSp(B*C)}. ${A} + ${D} = ${A + D} och ${B} + ${C} = ${B + C}.`],
      solution:`${A} · ${D} = ${numSp(A*D)} och ${B} · ${C} = ${numSp(B*C)}, lika. Summorna blir ${A + D} och ${B + C}, och de skiljer sig med 1. Regeln om lika summor gäller i hundrarutan, men inte i gångertabellen.`,
      diagnose: () => 'Inte riktigt. Räkna ut båda produkterna och båda summorna. Vilka blir lika?' }); },
  uddaSumma(){ const n = rnd(6,12), led = []; for (let i = 0; i < n; i++) led.push(2*i + 1);
    return numQ({ prompt:`Titta på mönstret: 1 + 3 = 4, 1 + 3 + 5 = 9, 1 + 3 + 5 + 7 = 16. Vad blir summan av de ${n} första udda talen, 1 + 3 + … + ${2*n - 1}?`, answer:n*n,
      hints:['Känner du igen talen 4, 9 och 16? Hur många udda tal är med varje gång?', `2 tal ger 2 · 2 = 4, 3 tal ger 3 · 3 = 9, 4 tal ger 4 · 4 = 16. Vad ger ${n} tal?`],
      solution:`Summan av de n första udda talen är n · n. ${n} · ${n} = ${n*n}. Kontroll: ${led.join(' + ')} = ${n*n}.`,
      wrongs:[[2*n - 1,'Det är det sista udda talet. Frågan gäller summan.'],[n*(n+1),'Kontrollera regeln med 1 + 3 = 4. Vad ger din regel för 2 tal?']] }); },

  /* Spår 3 */
  allaRutnat(){ const k = pick([5,6,8,9,12]), a = rnd(2,30);
    return numQ({ prompt:`Talen står i ordning i ett rutnät med ${k} tal i varje rad. I en ruta med 2 · 2 tal är talet uppe till vänster ${a}. Vad blir summan på en diagonal?`, answer:2*a + k + 1,
      hints:['Kalendern har 7 tal i varje rad och hundrarutan 10. Hur mycket större är talet rakt under?', `Rutan är ${a}, ${a} + 1, ${a} + ${k} och ${a} + ${k + 1}. Lägg ihop ${a} och ${a + k + 1}.`],
      solution:`Talet under är ${k} större, eftersom en rad har ${k} tal. Rutan är ${a}, ${a + 1}, ${a + k} och ${a + k + 1}. Diagonalen: ${a} + ${a + k + 1} = ${2*a + k + 1}. Regeln för alla rutnät: 2 · talet uppe till vänster + antalet tal i en rad + 1.`,
      wrongs:[[2*a + 11,'Det gäller i hundrarutan. Hur många tal har varje rad här?'],[2*a + 8,'Det gäller i kalendern. Hur många tal har varje rad här?'],[2*a + k,'Talet snett under är en rad och ett steg bort. Hur mycket större är det?']] }); },
  egenMagi(){ const m = rnd(2,5), T = rnd(3,9);
    return numQ({ prompt:`Saga gör en egen talmagi: tänk på ett tal. Gångra med ${m}. Lägg till ett tal. Dela med ${m}. Dra bort talet du tänkte på. Svaret ska alltid bli ${T}. Vilket tal ska Saga lägga till?`, answer:m*T,
      hints:['Tänk på påsar och klossar. Hur många klossar blir kvar efter att du har delat med ' + m + '?', `Efter delat med ${m} ska det vara 1 påse och ${T} klossar. Före delningen var det ${m} påsar och hur många klossar?`],
      solution:`Efter delat med ${m} ska ${T} klossar bli kvar. Då måste det ha varit ${m} · ${T} = ${m*T} klossar före. Saga lägger till ${m*T}. Kontroll med talet 10: 10 · ${m} = ${10*m}, + ${m*T} = ${10*m + m*T}, / ${m} = ${10 + T}, − 10 = ${T}.`,
      wrongs:[[T,`Det du lägger till delas också med ${m}. Hur stort måste det vara då?`],[T + m,'Pröva ditt tal med talmagin. Blir svaret rätt?']] }); },
  nioTal(){ const m = rnd(9,22), rutor = [[m-8, m-7, m-6], [m-1, m, m+1], [m+6, m+7, m+8]];
    return numQ({ prompt:`I en kalender väljer du en ruta med 3 · 3 dagar. Talet i mitten är ${m}. Vad blir summan av alla nio talen? Leta efter en regel som bara använder talet i mitten.`, answer:9*m,
      figure:FIGP.rutor([['?','?','?'], ['?', m, '?'], ['?','?','?']], `Nio rutor ur en kalender. I mitten står ${m}. De andra rutorna har frågetecken.`),
      hints:['Para ihop talen som ligger mittemot varandra runt mitten. Vad blir varje par?', `${m - 8} och ${m + 8} ligger mittemot varandra. Deras summa är 2 · ${m}. Hur många sådana par finns det?`],
      solution:`Talen mittemot varandra blir 2 · ${m} = ${2*m} tillsammans, till exempel ${m - 8} + ${m + 8} och ${m - 1} + ${m + 1}. Fyra par och mitten ger 9 · ${m} = ${9*m}. Kontroll: ${rutor.flat().join(' + ')} = ${9*m}.`,
      wrongs:[[3*m,'Det finns nio tal, inte tre. Hur många gånger ska mitten räknas?'],[8*m,'Har du räknat med talet i mitten också?']] }); },
  motexempel(){ const t = rnd(0,3);
    const fall = [
      { p:'Alla tal som slutar på 4 går att dela med 4.', mot:String(pick([14,34,54,74])), bra:shuffle(['24','44','64','84']).slice(0, 2), why:x => `${x} / 4 blir inte ett helt tal` },
      { p:'Om man gångrar två tal blir svaret alltid större än båda talen.', mot:`1 · ${rnd(3,9)}`, bra:shuffle(['3 · 4','2 · 9','5 · 6','4 · 7']).slice(0, 2), why:x => `${x} = ${x.split(' · ')[1]}, och det är inte större än ${x.split(' · ')[1]}` },
      { p:'Summan av tre tal i följd är alltid jämn.', mot:(k => `${k} + ${k+1} + ${k+2}`)(2*rnd(1,8)), bra:[1,3,5,7,9,11].map(k => `${k} + ${k+1} + ${k+2}`).sort(() => Math.random() - .5).slice(0, 2), why:x => `${x} = ${x.split(' + ').reduce((a, b) => a + +b, 0)}, och det är udda` },
      { p:'Alla tal som går att dela med 3 är udda.', mot:String(pick([6,12,18,24,30])), bra:shuffle(['9','15','21','27']).slice(0, 2), why:x => `${x} går att dela med 3, men ${x} är jämnt` }
    ][t];
    return choiceQ({ instr:'Välj exemplet som visar att påståendet inte alltid stämmer.', prompt:`Omar påstår: "${fall.p}" Vilket exempel visar att påståendet inte alltid stämmer?`, options:[fall.mot, ...fall.bra], answer:fall.mot,
      hints:['Pröva påståendet på varje exempel. Stämmer det för alla?', 'Ett enda exempel där påståendet inte stämmer räcker för att visa att det inte gäller alltid.'],
      solution:`${cap(fall.why(fall.mot))}. Ett sådant exempel kallas motexempel. De andra exemplen stämmer med påståendet, men exempel kan aldrig visa att något gäller alltid.`,
      diagnose: () => 'Inte riktigt. Det exemplet stämmer med påståendet. Vilket exempel stämmer inte?' }); }
};

/* ---------- Del 6: Planera ett evenemang (matematik-ak6-planera-ett-evenemang) ---------- */
const P = {
  /* Spår 1 */
  paket(){ const e = rnd(40,52), v = rnd(3,6), k = pick([6,8,10,12]); let n = e + v; if (n % k === 0) n++;
    const e2 = n - v, ans = uppat(n, k);
    return numQ({ prompt:`Till en prova-på-eftermiddag kommer ${e2} barn och ${v} vuxna. Alla ska få en dricka. Drickan säljs i paket med ${k} st. Hur många paket behövs?`, answer:ans,
      hints:['Steg 1: hur många personer ska ha dricka? Steg 2: hur många paket?', `${e2} + ${v} = ${n} personer. Räkna ${n} / ${k} och avrunda uppåt till hela paket.`],
      solution:`${e2} + ${v} = ${n} personer. ${n} / ${k} ≈ ${fmt(r2(n/k))}. Man köper hela paket, så det behövs ${ans} paket.`,
      wrongs:[[ans - 1,'Räcker det till alla? Ska du avrunda uppåt eller nedåt?'],[uppat(e2, k) === ans ? NaN : uppat(e2, k),'Ska de vuxna också ha dricka?']].filter(w => Number.isFinite(w[0])) }); },
  servetter(){ const k = pick([10,12,20,25]), p = rnd(3,6), n = k*p, c = pick([14,15,18,20]);
    return numQ({ prompt:`Det kommer ${n} personer. Alla ska få en servett. Ett paket har ${k} servetter och kostar ${c} kr. Vad kostar servetterna?`, answer:p*c,
      hints:['Steg 1: hur många paket behövs?', `${n} / ${k} = ${p} paket. Gångra sedan med ${c} kr.`],
      solution:`${n} / ${k} = ${p} paket. ${p} · ${c} = ${p*c} kr.`,
      wrongs:[[n*c,'Det är priset om varje servett kostade ' + c + ' kr. Priset gäller ett helt paket.'],[p,'Det är antalet paket. Vad kostar de?']] }); },
  reserv(){ const B = pick([1200,1500,1800,2000,2400]), R = B/10;
    return numQ({ prompt:`Budgeten för eftermiddagen är ${kr(B)}. ${kr(R)} ska vara kvar som reserv, om något oväntat händer. Hur mycket får planen kosta högst?`, answer:B - R,
      hints:['Reserven ska inte användas. Hur mycket blir kvar till planen?', `Dra bort reserven från budgeten: ${numSp(B)} − ${R}.`],
      solution:`${numSp(B)} − ${R} = ${kr(B - R)}. Planen får kosta högst ${kr(B - R)}.`,
      wrongs:[[B + R,'Reserven ska vara kvar, inte läggas till. Ska du lägga ihop eller dra bort?'],[R,'Det är reserven. Hur mycket får planen kosta?']] }); },
  ryms(){ const B = pick([1200,1500,1800,2000]), R = B/10, fall = rnd(0,2);
    let rader, sum;
    do { rader = [['Saft', 32*rnd(8,12)], ['Muggar', 18*rnd(2,4)], ['Pärlplattor', 45*rnd(5,9)], ['Ballonger', 39*rnd(1,3)]].slice(0, 3);
      const bas = rader.reduce((a, r) => a + r[1], 0), mal = [rnd(Math.min(bas, B - R - 200), B - R - 20), rnd(B - R + 10, B - 10), rnd(B + 20, B + 250)][fall];
      rader.push(['Aktiviteter', Math.max(50, Math.round((mal - bas) / 10) * 10)]);
      sum = rader.reduce((a, r) => a + r[1], 0);
    } while ((fall === 0 && sum > B - R) || (fall === 1 && (sum <= B - R || sum > B)) || (fall === 2 && sum <= B));
    const opt = ['Ja, planen ryms och reserven finns kvar', 'Nej, planen ryms i budgeten, men reserven blir för liten', 'Nej, planen kostar mer än hela budgeten'];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Budgeten är ${kr(B)}, och ${kr(R)} ska vara kvar som reserv. Tabellen visar inköpslistan. Ryms planen?`, options:opt, answer:opt[fall],
      figure:FIGP.tabell(['Vara', 'Kostnad'], rader.map(r => [r[0], kr(r[1])]), `En inköpslista. ${rader.map(r => `${r[0]}: ${r[1]} kronor`).join('. ')}.`),
      hints:['Steg 1: vad kostar allt tillsammans? Steg 2: hur mycket får planen kosta högst?', `Lägg ihop raderna. Jämför med ${numSp(B)} − ${R} = ${kr(B - R)} och med hela budgeten.`],
      solution:`Summan är ${rader.map(r => r[1]).join(' + ')} = ${kr(sum)}. Planen får kosta högst ${kr(B - R)} om reserven ska finnas kvar. ${opt[fall]}.`,
      diagnose: () => 'Inte riktigt. Lägg ihop alla rader en gång till. Jämför sedan med budgeten minus reserven.' }); },

  /* Spår 2 */
  paketKostnad(){ let n; const v = pick([['ett glas saft','En flaska saft räcker till 10 glas och kostar 32 kr.',10,32,'flaskor'],['ett äpple','En påse har 12 äpplen och kostar 29 kr.',12,29,'påsar'],['en mugg','Ett paket har 25 muggar och kostar 18 kr.',25,18,'paket']]), k = v[2], c = v[3]; do { n = rnd(41,58); } while (n % k === 0); const p = uppat(n, k);
    return numQ({ prompt:`Det kommer ${n} gäster till prova-på-eftermiddagen. Alla ska få ${v[0]}. ${v[1]} Vad kostar det?`, answer:p*c,
      hints:[`Planera: hur många ${v[4]} behövs, och vad kostar de?`, `${n} / ${k} ≈ ${fmt(r2(n/k))}. Avrunda uppåt till ${p} ${v[4]} och gångra med ${c} kr.`],
      solution:`${n} / ${k} ≈ ${fmt(r2(n/k))}. Man köper hela ${v[4]}, så det behövs ${p}. ${p} · ${c} = ${p*c} kr.`,
      wrongs:[[(p-1)*c,'Räcker det till alla? Ska du avrunda uppåt eller nedåt?'],[n*c,`Priset gäller en hel förpackning, inte en per gäst.`]] }); },
  reserv10(){ const B = pick([1200,1400,1500,1600,1800,2000,2200,2500,3000]);
    return numQ({ prompt:`Budgeten är ${kr(B)}. Minst 10 % av budgeten ska vara kvar som reserv. Hur mycket får planen kosta högst?`, answer:B*0.9,
      hints:['Hur mycket är 10 % av budgeten? Det är en tiondel.', `10 % av ${numSp(B)} = ${numSp(B)} / 10 = ${B/10} kr. Dra bort det från budgeten.`],
      solution:`10 % av ${kr(B)} är ${kr(B/10)}. ${numSp(B)} − ${B/10} = ${kr(B*0.9)}. Planen får kosta högst ${kr(B*0.9)}.`,
      wrongs:[[B/10,'Det är reserven. Hur mycket blir kvar till planen?'],[B - 10,'10 % är inte 10 kr. Hur mycket är en tiondel av budgeten?']] }); },
  overslag(){ const rader = [['Saft', rnd(28,42)*10 - 2], ['Muggar', rnd(5,9)*10 - 6], ['Pärlplattor', rnd(25,40)*10 - 5], ['Diplom', rnd(8,12)*10 - 3]];
    const sum = rader.reduce((a, r) => a + r[1], 0), opt = [sum, sum + 400, sum - 300];
    return choiceQ({ instr:'Välj den summa som är rimlig.', prompt:'Tabellen visar en inköpslista. Tre elever har räknat ut summan. Gör ett överslag. Vilken summa är rimlig?', options:opt.map(kr), answer:kr(sum),
      figure:FIGP.tabell(['Vara', 'Kostnad'], rader.map(r => [r[0], kr(r[1])]), `En inköpslista. ${rader.map(r => `${r[0]}: ${r[1]} kronor`).join('. ')}.`),
      hints:['Avrunda varje kostnad till närmaste tiotal. Vad blir summan ungefär?', `Ungefär ${rader.map(r => Math.round(r[1]/10)*10).join(' + ')}.`],
      solution:`Överslag: ${rader.map(r => Math.round(r[1]/10)*10).join(' + ')} = ${kr(rader.reduce((a, r) => a + Math.round(r[1]/10)*10, 0))}. Den exakta summan ${kr(sum)} ligger nära överslaget. De andra är flera hundra kronor fel.`,
      diagnose: () => 'Inte riktigt. Jämför med ditt överslag. Hur långt ifrån ligger summan du valde?' }); },
  kvar(){ const B = pick([1500,1800,2000]), n = rnd(44,56), k = 10, cs = 32, d = 10, cd = 20, saft = uppat(2*n, k), dipl = uppat(n, d), kost = saft*cs + dipl*cd, ans = B - kost;
    return numQ({ prompt:`Budgeten är ${kr(B)}. ${n} gäster ska få 2 glas saft var. En flaska saft räcker till ${k} glas och kostar ${cs} kr. Alla gäster ska också få ett diplom. Ett paket har ${d} diplom och kostar ${cd} kr. Hur mycket finns kvar av budgeten efter inköpen?`, answer:ans,
      hints:['Planera: hur många flaskor, hur många paket diplom, vad det kostar och vad som blir kvar.', `${n} · 2 = ${2*n} glas, alltså ${saft} flaskor. ${n} diplom, alltså ${dipl} paket. Räkna kostnaden och dra bort från ${numSp(B)}.`],
      solution:`Saft: ${2*n} / ${k}${(2*n) % k ? ` ≈ ${fmt(r2(2*n/k))}, alltså ${saft}` : ` = ${saft}`} flaskor. ${saft} · ${cs} = ${saft*cs} kr. Diplom: ${n} / ${d} ≈ ${fmt(r2(n/d))}, alltså ${dipl} paket. ${dipl} · ${cd} = ${dipl*cd} kr. Totalt ${kost} kr. ${numSp(B)} − ${kost} = ${kr(ans)}.`,
      wrongs:[[kost,'Det är vad inköpen kostar. Hur mycket blir kvar av budgeten?'],[B - uppat(n, k)*cs - dipl*cd,'Varje gäst ska ha två glas saft. Hur många glas blir det?']] }); },

  /* Spår 3 */
  flerGaster(){ const n = rnd(40,52), k = 10, cs = 32, dp = 2, hyra = pick([150,250]), x = 12;
    const fore = uppat(2*n, k)*cs + n*dp + hyra, efter = uppat(2*(n + x), k)*cs + (n + x)*dp + hyra, ans = efter - fore;
    return numQ({ prompt:`Planen för ${n} gäster: 2 glas saft per gäst (en flaska räcker till ${k} glas och kostar ${cs} kr), ett diplom per gäst för ${dp} kr styck och hyra av en ljudanläggning för ${hyra} kr. Nu vill ${x} gäster till komma. Hur mycket mer kostar planen?`, answer:ans,
      hints:['Vilka kostnader växer när det kommer fler gäster, och vilken står still?', `Hyran står still. Räkna om saften: ${2*(n + x)} glas i stället för ${2*n}. Diplomen: ${x} · ${dp} kr till.`],
      solution:`Saft före: ${uppat(2*n, k)} flaskor. Efter: ${2*(n + x)} glas, alltså ${uppat(2*(n + x), k)} flaskor. Det är ${uppat(2*(n + x), k) - uppat(2*n, k)} flaskor till: ${(uppat(2*(n + x), k) - uppat(2*n, k))*cs} kr. Diplom: ${x} · ${dp} = ${x*dp} kr. Hyran ändras inte. Totalt ${ans} kr mer.`,
      wrongs:[[ans + hyra,'Hyran är lika stor oavsett hur många som kommer. Ska den räknas igen?'],[x*dp,'Behövs det mer saft också?'],[efter,'Det är vad hela planen kostar nu. Hur mycket mer är det än förut?']] }); },
  erbjudande(){ const L = rnd(4,9), p = 45, gratis = Math.floor(L/3), ans = (L - gratis)*p;
    return numQ({ prompt:`Klassen behöver ${L} lådor pärlplattor. En låda kostar ${p} kr. Butiken har ett erbjudande: köp 3 lådor och betala för 2. Vad kostar lådorna med erbjudandet?`, answer:ans,
      hints:[`Hur många hela grupper med 3 lådor finns det i ${L} lådor?`, `${L} lådor är ${st(gratis, 'grupp', 'grupper')} med 3${L % 3 ? ` och ${st(L % 3, 'låda', 'lådor')} till` : ''}. I varje grupp betalar ni för 2 lådor.`],
      solution:`${L} lådor = ${st(gratis, 'grupp', 'grupper')} med 3${L % 3 ? ` och ${L % 3} till` : ''}. Ni betalar för ${gratis} · 2${L % 3 ? ` + ${L % 3}` : ''} = ${L - gratis} lådor. ${L - gratis} · ${p} = ${ans} kr. Utan erbjudandet: ${L} · ${p} = ${L*p} kr. Erbjudandet sparar ${gratis*p} kr.`,
      wrongs:[[L*p,'Det är priset utan erbjudandet. Hur många lådor slipper ni betala för?'],[gratis*p,'Det är vad ni sparar. Vad kostar lådorna?']] }); },
  rymsReserv(){ const B = pick([1500,1800,2000,2400]), fall = rnd(0,2), n = rnd(40,52), cs = 32, dp = 2;
    const saft = uppat(2*n, 10), bas = saft*cs + n*dp; let F, sum;
    do { const mal = [rnd(bas + 200, B*0.9 - 20), rnd(B*0.9 + 10, B - 10), rnd(B + 20, B + 200)][fall]; F = Math.max(50, Math.round((mal - bas) / 10) * 10); sum = bas + F; }
    while ((fall === 0 && sum > B*0.9) || (fall === 1 && (sum <= B*0.9 || sum > B)) || (fall === 2 && sum <= B));
    const opt = ['Ja, planen ryms och reserven på 10 % finns kvar', 'Nej, planen ryms i budgeten, men reserven blir för liten', 'Nej, planen kostar mer än hela budgeten'];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Budgeten är ${kr(B)}, och minst 10 % ska vara kvar som reserv. ${n} gäster ska få 2 glas saft var (en flaska räcker till 10 glas och kostar ${cs} kr) och ett diplom för ${dp} kr. Aktiviteterna kostar ${kr(F)}. Ryms planen?`, options:opt, answer:opt[fall],
      hints:['Planera: vad kostar saften, diplomen och aktiviteterna? Hur mycket får planen kosta högst?', `${2*n} glas ger ${saft} flaskor. Gränsen med reserv är ${numSp(B)} − ${B/10} = ${kr(B*0.9)}.`],
      solution:`Saft: ${saft} · ${cs} = ${saft*cs} kr. Diplom: ${n} · ${dp} = ${n*dp} kr. Aktiviteter: ${kr(F)}. Totalt ${kr(sum)}. Med reserv får planen kosta högst ${kr(B*0.9)}. ${opt[fall]}.`,
      diagnose: () => 'Inte riktigt. Räkna summan igen och jämför både med budgeten och med budgeten minus 10 %.' }); },
  maxGaster(){ const B = pick([1500,1800,2000,2400]), F = pick([250,300,400]); let c, ans;
    do { c = pick([12,14,15,16,18,22,24]); ans = Math.floor((B*0.9 - F) / c); } while ((B*0.9 - F) % c === 0);
    return numQ({ prompt:`Budgeten är ${kr(B)}, och minst 10 % ska vara kvar som reserv. Hyra och pynt kostar ${F} kr, vilket antal gäster det än blir. Mat och material kostar ${c} kr per gäst. Hur många gäster kan komma som mest?`, answer:ans,
      hints:['Hur mycket pengar finns kvar till gästerna när reserven och de fasta kostnaderna är borta?', `${numSp(B)} − ${B/10} − ${F} = ${kr(B*0.9 - F)}. Dela med ${c} och avrunda.`],
      solution:`Högst ${kr(B*0.9)} får användas. Minus ${F} kr blir ${kr(B*0.9 - F)} kvar till gästerna. ${numSp(B*0.9 - F)} / ${c} ≈ ${fmt(r2((B*0.9 - F)/c))}. ${ans + 1} gäster skulle kosta för mycket, så som mest ${ans} gäster.`,
      wrongs:[[ans + 1,'Då blir det för dyrt. Ska du avrunda uppåt eller nedåt när pengarna inte får ta slut?'],[Math.floor((B - F) / c),'Har du sparat reserven på 10 %?']] }); }
};

omrade({
  arskurs:6, amne:'matematik', omrade:'problemlosning', namn:'Problemlösning',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak6-vad-saknas', spar:1, uppgift:V.vilkenSaknas },
    { del:'matematik-ak6-flera-steg', spar:1, uppgift:S.minibuss },
    { del:'matematik-ak6-logiska-problem', spar:1, uppgift:G.tre },
    { del:'matematik-ak6-vardera-strategier', spar:2, uppgift:W.femIFoljd },
    { del:'matematik-ak6-generalisera', spar:2, uppgift:Z.kalender },
    { del:'matematik-ak6-planera-ett-evenemang', spar:3, uppgift:P.rymsReserv },
    { del:'matematik-ak6-vad-saknas', spar:3, uppgift:V.tvaAntaganden },
    { del:'matematik-ak6-logiska-problem', spar:3, uppgift:G.enSanning }
  ],
  delar:{
    'matematik-ak6-vad-saknas':{
      titel:'Vad saknas?',
      forklaring:[
        'Räkna inte direkt. Fråga först: vad vet jag, vad söker jag och vad behöver jag veta? Ibland har ett problem för lite [[information]].',
        'Saknas något säger du exakt vad som [[saknas]]. Ett problem som saknar något är inte fel. Det är en signal att fråga.',
        'Du kan göra på tre sätt: fråga eller ta reda på det som saknas, göra ett [[antagande]] och skriva ut det, eller svara [[det beror på]].'
      ],
      exempel:{ titel:'Exempel: nya hyllor i biblioteket', steg:['Problemet: på varje hylla får det plats 35 böcker. Hur många hyllor behövs?','Jag vet: 35 böcker per hylla. Jag söker: antal hyllor. Det saknas: hur många böcker biblioteket har.','Antagande: biblioteket har 600 böcker. 600 / 35 ≈ 17,1. 17 hyllor räcker inte, så det behövs 18 hyllor.'] },
      ord:{
        'information':'Det som står i problemet, till exempel tal och fakta.',
        'saknas':'Fattas, finns inte med.',
        'antagande':'Ett tal du väljer själv när något saknas. Du skriver ut det, så att andra förstår ditt svar.',
        'det beror på':'Ett svar som visar att svaret ändras med det som saknas: om … så …'
      },
      antal:8,
      spar:{
        1:[V.vilkenSaknas, V.gaAttLosa, V.lappen, V.taget],
        2:[V.skrivSaknas, V.antagande, V.detBeror, V.grind],
        3:[V.allInfo, V.garAnda, V.tvaAntaganden, V.film]
      }
    },
    'matematik-ak6-flera-steg':{
      titel:'Steg för steg',
      forklaring:[
        'Ett problem med flera steg blir enklare om du delar upp det. Arbeta i fyra steg: förstå, [[planera]], lös och kontrollera.',
        'Förstå: skriv vad du vet och vad du ska ta reda på. Planera: skriv stegen i ordning innan du räknar.',
        'Kontrollera till sist att svaret är [[rimligt]]. Gör gärna ett [[överslag]] med runda tal.'
      ],
      exempel:{ titel:'Exempel: idrottsdagen', steg:['Problemet: 6 stationer, 12 minuter per station och 3 minuter för varje byte. Start kl. 9.00. När är klassen klar?','Plan: räkna tiden för stationerna, sedan bytena, och lägg ihop. Det blir ett byte färre än stationer: 5 byten.','6 · 12 = 72 minuter och 5 · 3 = 15 minuter. 72 + 15 = 87 minuter, alltså 1 timme och 27 minuter.','Klassen är klar kl. 10.27. Rimligt: lite mindre än en och en halv timme.'] },
      ord:{
        'planera':'Bestämma vad du ska göra först och sedan.',
        'rimligt':'Svaret kan stämma. Det är inte alldeles för stort eller för litet.',
        'överslag':'En snabb uträkning med runda tal, för att se ungefär vad svaret blir.'
      },
      antal:8,
      spar:{
        1:[S.minibuss, S.bussVanta, S.forstaSteg, S.handla],
        2:[S.idrottsdag, S.rimligt, S.fruktstund, S.planen],
        3:[S.overflodig, S.hittaFelet, S.sistaTuren, S.schema]
      }
    },
    'matematik-ak6-logiska-problem':{
      titel:'Logiska problem',
      forklaring:[
        'I ett logiskt problem ger [[ledtrådarna]] tillsammans svaret. Du behöver inte gissa.',
        'Ordna informationen i en [[logiktabell]]. Sätt ✗ för det som är omöjligt och ✓ för det som är säkert.',
        'Ett ✓ ger ✗ i resten av raden och kolumnen. Säg varje [[slutsats]] med "eftersom", till exempel: "Cleo går på schack, eftersom det är det enda som är kvar."'
      ],
      exempel:{ titel:'Exempel: vem går på vad?', steg:['Ali, Bea och Cleo går på schack, kör eller simning. Ledtråd 1: Ali går inte på simning. Ledtråd 2: Cleo går varken på kör eller på simning.','Sätt ✗ från ledtrådarna. Cleo har bara schack kvar, alltså ✓. Då får Ali och Bea ✗ för schack.','Ali har bara kör kvar, alltså ✓. Då går Bea på simning, eftersom det är det enda som är kvar.'] },
      ord:{
        'ledtrådarna':'Meningar som hjälper dig att hitta svaret.',
        'logiktabell':'En tabell med till exempel namn i raderna och saker i kolumnerna, där du fyller i ✗ och ✓.',
        'slutsats':'Något du har kommit fram till och kan förklara med eftersom.'
      },
      antal:8,
      spar:{
        1:[G.tre, G.sistaRutan, G.slutsats, G.talgata],
        2:[G.fyra, G.vaningar, G.sistaRutan4, G.talgata2],
        3:[G.husRelativ, G.enSanning, G.vilkenLedtrad, G.talgata3]
      }
    },
    'matematik-ak6-vardera-strategier':{
      titel:'Vilken väg är bäst?',
      forklaring:[
        'Ett problem kan ofta lösas på flera rätta sätt. Varje sätt kallas en [[strategi]], till exempel att pröva, att resonera eller att skriva en ekvation.',
        'En [[effektiv]] strategi är snabb, säker och fungerar även när talen blir större.',
        'Jämför strategierna och [[motivera]] ditt val med "eftersom".'
      ],
      exempel:{ titel:'Exempel: tre tal i följd har summan 48', steg:['Pröva: 14 + 15 + 16 = 45 är för lite. 15 + 16 + 17 = 48 stämmer.','Resonera om talet i mitten: 48 / 3 = 16. Talen är 15, 16 och 17.','Ekvation: x + (x + 1) + (x + 2) = 48. 3x + 3 = 48, så x = 15.','Alla är rätt. Att dela med 3 är snabbast och fungerar lika bra för summan 3 000.'] },
      ord:{
        'strategi':'Ett sätt att lösa ett problem.',
        'effektiv':'Snabb och säker, och fungerar även med stora tal.',
        'motivera':'Förklara varför, till exempel med eftersom.'
      },
      antal:8,
      spar:{
        1:[W.mittentalet, W.vilkenStrategi, W.minstaTalet, W.biljetterStapel],
        2:[W.femIFoljd, W.biljetter, W.provaForsok, W.motivera],
        3:[W.fyraIFoljd, W.garDet, W.ekvation, W.skillnad]
      },
      skriv:{
        uppgift:'Tre tal i följd har summan 3 000. Lös problemet. Skriv sedan vilken strategi du väljer och motivera varför den är effektivast. Jämför med en annan strategi.',
        checklista:['Har du skrivit vilka de tre talen är?','Har du skrivit vilken strategi du valde?','Har du motiverat med "eftersom"?','Har du jämfört med en annan strategi?','Har du kontrollerat att summan blir 3 000?'],
        exempel:'Du kan börja så här: "Jag väljer att dela summan med 3, eftersom …"',
        modell:{
          1:'Jag delar med 3: 3 000 / 3 = 1 000. Det är talet i mitten. Talen är 999, 1 000 och 1 001. Jag valde den strategin eftersom den går snabbt. Att pröva skulle ta lång tid. Kontroll: 999 + 1 000 + 1 001 = 3 000.',
          2:'Talen är 999, 1 000 och 1 001. Jag delade summan med 3: 3 000 / 3 = 1 000, och det är talet i mitten. Den strategin är effektivast eftersom det räcker med en uträkning, hur stor summan än är. Om jag prövade skulle jag behöva gissa många gånger innan jag kom rätt. Kontroll: 999 + 1 000 + 1 001 = 3 000.',
          3:'Talen är 999, 1 000 och 1 001. Summan av tre tal i följd är alltid 3 gånger talet i mitten, eftersom det minsta är 1 mindre och det största 1 större. Därför delar jag med 3: 3 000 / 3 = 1 000. Strategin är effektivast eftersom den är lika snabb för alla summor, och den visar direkt när det inte går, till exempel för 3 001. En ekvation ger samma svar, men tar fler steg. Att pröva fungerar för små tal men blir långsamt för stora. Kontroll: 999 + 1 000 + 1 001 = 3 000.'
        }
      }
    },
    'matematik-ak6-generalisera':{
      titel:'Generalisera',
      forklaring:[
        'Att [[generalisera]] betyder att gå från några exempel till en [[regel]] som gäller allmänt.',
        'Pröva några exempel och se vad som händer varje gång. Skriv regeln med ord eller med en bokstav, en [[variabel]].',
        'Exemplen visar att regeln verkar stämma. En förklaring som gäller för vilket tal som helst visar att den alltid gäller. Ett enda exempel där regeln inte stämmer visar att den inte gäller alltid.'
      ],
      exempel:{ titel:'Exempel: diagonaler i kalendern', steg:['Välj en ruta med 2 · 2 dagar, till exempel 9, 10, 16 och 17. Diagonalerna: 9 + 17 = 26 och 10 + 16 = 26.','Kalla talet uppe till vänster för a. Till höger står a + 1. Under står a + 7, eftersom en vecka har 7 dagar. Snett under står a + 8.','a + (a + 8) = a + a + 8 och (a + 1) + (a + 7) = a + a + 8. Summorna är alltid lika, för alla a.'] },
      ord:{
        'generalisera':'Gå från några exempel till en regel som gäller allmänt.',
        'regel':'Något som gäller varje gång, till exempel: summan blir alltid jämn.',
        'variabel':'En bokstav, till exempel a, som kan stå för vilket tal som helst.'
      },
      antal:8,
      spar:{
        1:[Z.hundraruta, Z.talmagi, Z.lagga9, Z.udda],
        2:[Z.talmagiM, Z.kalender, Z.gangertabell, Z.uddaSumma],
        3:[Z.allaRutnat, Z.egenMagi, Z.nioTal, Z.motexempel]
      }
    },
    'matematik-ak6-planera-ett-evenemang':{
      titel:'Planera ett evenemang',
      forklaring:[
        'När du planerar något, till exempel en eftermiddag för en annan klass, har du en [[budget]]. Det är de pengar som finns att använda.',
        'Planera i fyra steg. 1: Hur många personer? 2: Hur mycket behövs? Varor säljs i hela paket, så du [[avrundar uppåt]]. 3: Vad kostar det? 4: Ryms det i budgeten?',
        'Spara en [[reserv]], till exempel 10 % av budgeten, om något oväntat händer. Skriv ner uträkningarna så att andra kan kontrollera planen.'
      ],
      exempel:{ titel:'Exempel: servetter till 66 personer', steg:['Ett paket har 12 servetter och kostar 14 kr.','66 / 12 = 5,5. Man kan inte köpa ett halvt paket, så det behövs 6 paket.','6 · 14 kr = 84 kr.','Budgeten är 1 800 kr. 10 % reserv är 180 kr, så allt får kosta högst 1 620 kr.'] },
      ord:{
        'budget':'De pengar som finns att använda till något.',
        'avrundar uppåt':'Väljer det närmaste hela talet som är större, så att det räcker till alla.',
        'reserv':'Pengar som sparas och inte används, om något oväntat händer.'
      },
      antal:8,
      spar:{
        1:[P.paket, P.servetter, P.reserv, P.ryms],
        2:[P.paketKostnad, P.reserv10, P.overslag, P.kvar],
        3:[P.flerGaster, P.erbjudande, P.rymsReserv, P.maxGaster]
      }
    }
  }
});

})();
/* === SLUT: problemlosning === */
