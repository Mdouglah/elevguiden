/* ==========================================================
   ELEVGUIDEN – MATEMATIK ÅRSKURS 4
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: taluppfattning-och-tals-anvandning === */
/* ==========================================================
   ELEVGUIDEN – MATEMATIK ÅRSKURS 4
   Område: Taluppfattning och tals användning (6 delar).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje uppgift är en funktion som ger nya tal varje gång.
   Gånger skrivs · och delat skrivs / som i Lektionsguidens lektioner.
   ========================================================== */
/* Ränder på det som är färgat, så att det syns även utan färg. Mönstret ligger i samma figur. */
var RANDER = '<defs><pattern id="randig" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" style="fill:var(--n-terracotta-soft);fill-opacity:.35"/><line x1="0" y1="0" x2="0" y2="5" stroke="currentColor" stroke-width="2.4"/></pattern></defs>';
(function(){

const NAMN = ['Amira','Elias','Noah','Sara','Liam','Hiba','Omar','Maja','Leo','Ida','Ali','Ella'];
const tvaNamn = () => shuffle(NAMN).slice(0, 2);
const rund = (n, p) => Math.round(n / p) * p;

/* ---------- Tal med ord (upp till en miljon) ---------- */
const ORD = ['noll','ett','två','tre','fyra','fem','sex','sju','åtta','nio','tio','elva','tolv','tretton','fjorton','femton','sexton','sjutton','arton','nitton'];
const TIOTAL = ['','','tjugo','trettio','fyrtio','femtio','sextio','sjuttio','åttio','nittio'];
const under100 = n => n < 20 ? ORD[n] : TIOTAL[Math.floor(n/10)] + (n % 10 ? ORD[n % 10] : '');
const under1000 = n => { const h = Math.floor(n/100), r = n % 100;
  return (h ? (h === 1 ? 'etthundra' : ORD[h] + 'hundra') : '') + (r ? under100(r) : ''); };
function talOrd(n){
  if (n === 1000000) return 'en miljon';
  const t = Math.floor(n/1000), r = n % 1000;
  if (!t) return under1000(r);
  return (t === 1 ? 'ettusen' : under1000(t) + 'tusen') + (r ? ' ' + under1000(r) : '');
}

/* ---------- Figurer (färgerna följer temat, även i nattläge) ---------- */
const F = {
  /* Positionstabell med talet n (högst sex siffror) */
  pos(n){
    const kol = ['100 000','10 000','1 000','100','10','1'], s = String(n).padStart(6, ' '), cw = 46, x0 = 12;
    let t = '';
    kol.forEach((k, i) => { const x = x0 + i*cw;
      t += `<rect x="${x}" y="6" width="${cw}" height="60" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="${x}" y1="28" x2="${x+cw}" y2="28" stroke="currentColor" stroke-width="1.5"/><text x="${x+cw/2}" y="22" text-anchor="middle" style="font-size:11px">${k}</text>`;
      if (s[i] !== ' ') t += `<text x="${x+cw/2}" y="56" text-anchor="middle" style="font-size:20px">${s[i]}</text>`; });
    return `<svg viewBox="0 0 300 72" role="img" aria-label="En positionstabell med talet ${numSp(n)}. Kolumnerna visar hundratusental, tiotusental, tusental, hundratal, tiotal och ental.">${t}</svg>`;
  },
  /* Tallinje från a till b med ett streck för varje steg och en prick vid mark */
  linje(a, b, steg, mark){
    const n = (b - a) / steg, W = 300, x0 = 24, d = (W - 2*x0) / n, X = v => x0 + (v - a) / steg * d;
    let t = '';
    for (let i = 0; i <= n; i++) { const v = a + i*steg, stor = i === 0 || i === n;
      t += `<line x1="${X(v)}" y1="${stor ? 20 : 25}" x2="${X(v)}" y2="${stor ? 44 : 39}" stroke="currentColor" stroke-width="${stor ? 2.5 : 1.5}"/>`;
      if (stor) t += `<text x="${X(v)}" y="62" text-anchor="middle">${numSp(v)}</text>`; }
    const m = mark != null ? `<circle cx="${X(mark)}" cy="32" r="6" style="fill:var(--n-terracotta)"/>` : '';
    return `<svg viewBox="0 0 ${W} 72" role="img" aria-label="En tallinje från ${numSp(a)} till ${numSp(b)} med ${n + 1} streck${mark != null ? `. En prick sitter vid ${numSp(mark)}` : ''}."><line x1="${x0 - 10}" y1="32" x2="${W - x0 + 10}" y2="32" stroke="currentColor" stroke-width="2"/>${t}${m}</svg>`;
  },
  /* Bråkremsor: lista med [antal delar, antal färgade] */
  remsor(lista){
    const x0 = 20, bw = 260, h = 26; let t = '', y = 8;
    lista.forEach(([d, n]) => { const w = bw / d;
      for (let i = 0; i < d; i++) t += `<rect x="${x0 + i*w}" y="${y}" width="${w}" height="${h}" ${i < n ? 'style="fill:url(#randig)"' : 'fill="none"'} stroke="currentColor" stroke-width="1.5"/>`;
      y += h + 12; });
    const beskr = lista.map(([d, n]) => `en remsa delad i ${d} lika stora delar där ${n} ${n === 1 ? 'är färgad' : 'är färgade'}`);
    return `<svg viewBox="0 0 300 ${y}" role="img" aria-label="${cap(andList(beskr))}.">${RANDER}${t}</svg>`;
  },
  /* Prickar i rader om tio (inte grupperade, så att svaret inte syns) */
  prickar(antal, sak){
    let t = ''; const rader = Math.ceil(antal / 10);
    for (let i = 0; i < antal; i++) t += `<circle cx="${22 + (i % 10)*28}" cy="${18 + Math.floor(i/10)*28}" r="9" fill="none" stroke="currentColor" stroke-width="2"/>`;
    return `<svg viewBox="0 0 300 ${rader*28 + 8}" role="img" aria-label="${antal} ${sak} i rader.">${t}</svg>`;
  },
  /* Stapelmodell: en stapel för hela antalet, delad i d lika stora rutor */
  stapel(antal, d){
    const x0 = 20, bw = 260, w = bw / d; let t = '';
    for (let i = 0; i < d; i++) t += `<rect x="${x0 + i*w}" y="34" width="${w}" height="30" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
    return `<svg viewBox="0 0 300 72" role="img" aria-label="En stapelmodell. Hela stapeln är ${antal} och den är delad i ${d} lika stora rutor."><line x1="${x0}" y1="22" x2="${x0 + bw}" y2="22" stroke="currentColor" stroke-width="1.5"/><line x1="${x0}" y1="16" x2="${x0}" y2="28" stroke="currentColor" stroke-width="1.5"/><line x1="${x0 + bw}" y1="16" x2="${x0 + bw}" y2="28" stroke="currentColor" stroke-width="1.5"/><text x="150" y="16" text-anchor="middle">${antal}</text>${t}</svg>`;
  },
  /* Uppställning för multiplikation */
  uppst(a, b){
    return `<svg viewBox="0 0 220 96" role="img" aria-label="Uppställning: ${numSp(a)} gånger ${b}, med entalen under varandra."><text x="160" y="34" text-anchor="end" style="font-size:24px;font-family:monospace;letter-spacing:4px">${a}</text><text x="160" y="66" text-anchor="end" style="font-size:24px;font-family:monospace;letter-spacing:4px">· ${b}</text><line x1="70" y1="78" x2="168" y2="78" stroke="currentColor" stroke-width="2"/></svg>`;
  }
};

/* ---------- Vanliga fel i skriftlig multiplikation ---------- */
const siffror = a => String(a).split('').map(Number);
/* Glömmer att lägga till minnessiffran: 38 · 2 blir 66 */
function glomtMinne(a, b){ const s = siffror(a).reverse(); let r = 0;
  s.forEach((d, i) => { const p = d*b; r += (i === s.length - 1 ? p : p % 10) * 10**i; }); return r; }
/* Skriver hela produkten för varje siffra: 65 · 4 blir 2420 */
const skrivAlla = (a, b) => +siffror(a).map(d => String(d*b)).join('');
/* Lägger till minnessiffran före multiplikationen: 38 · 2 blir 86 */
function minneForst(a, b){ const s = siffror(a).reverse(); let r = 0, c = 0;
  s.forEach((d, i) => { const p = (d + c)*b; if (i === s.length - 1) r += p * 10**i; else { r += (p % 10) * 10**i; c = Math.floor(p/10); } }); return r; }
const minnesFel = (a, b) => [
  [glomtMinne(a, b), 'Det ser ut som att minnessiffran försvann. Har du lagt till den efter att du multiplicerade nästa siffra?'],
  [minneForst(a, b), 'Minnessiffran läggs till efter att du har multiplicerat, inte före. Vad blir det då?'],
  [skrivAlla(a, b), 'Du skrev hela produkten för varje siffra. Vad gör du när det blir tio eller fler?']
];

/* ---------- Del 1: Hur stort är en miljon? (matematik-ak4-stora-tal) ---------- */
const PLATS = ['ental','tiotal','hundratal','tusental','tiotusental','hundratusental'];
function olikaSiffror(len){ let ds;
  do { ds = shuffle([1,2,3,4,5,6,7,8,9]).slice(0, len); } while (ds[0] === 0);
  return +ds.join(''); }
const vardeFel = (dig, v) => [[dig, `${dig} är siffran. Vad är den värd på sin plats?`],
  [v*10, 'Det är en plats för långt åt vänster. Räkna platserna från höger: ental, tiotal, hundratal …'],
  [v/10, 'Det är en plats för långt åt höger. Räkna platserna från höger: ental, tiotal, hundratal …']];

const S = {
  /* Spår 1 */
  siffransVarde1(){ const n = olikaSiffror(5), s = String(n), i = rnd(0, 3), p = 4 - i, dig = +s[i], v = dig * 10**p;
    return numQ({ prompt:`Vad är siffran ${dig} värd i talet ${numSp(n)}?`, answer:v, figure:F.pos(n),
      hints:[`I vilken kolumn i tabellen står siffran ${dig}?`, `Siffran ${dig} står bland ${PLATS[p]}en. Den är värd ${dig} · ${numSp(10**p)}.`],
      solution:`${dig} står på ${PLATS[p]}ens plats. Den är värd ${dig} · ${numSp(10**p)} = ${numSp(v)}.`,
      wrongs:vardeFel(dig, v) }); },
  skrivSiffror1(){ const t = rnd(2, 99), r = pick([rnd(1, 9)*100, rnd(1, 9)*10, rnd(1, 9)*100 + rnd(1, 9)*10, rnd(1, 9)]), n = t*1000 + r;
    return numQ({ prompt:`Skriv talet med siffror: ${talOrd(n)}.`, answer:n,
      hints:['Hur många tusen är det? Skriv det först.', `Först ${talOrd(t*1000)} = ${numSp(t*1000)}. Efter tusentalen ska det alltid stå tre siffror.`],
      solution:`${cap(talOrd(t*1000))} är ${numSp(t*1000)}. ${cap(talOrd(r))} är ${r}. Tillsammans: ${numSp(n)}.`,
      wrongs:[[+(String(t) + String(r)), 'Efter tusentalen ska det alltid stå tre siffror. Vilken plats behöver en nolla?'],
              [+(String(t) + '000' + String(r)), 'Du skrev tusentalen och resten var för sig. Hur många siffror ska det vara efter tusentalen?']] }); },
  jamfor1(){ let d; do { d = [rnd(1, 9), rnd(0, 9), rnd(0, 9), rnd(0, 9)]; } while (d[1] === d[2]);
    const A = +d.join(''), B = +[d[0], d[2], d[1], d[3]].join(''), st = Math.max(A, B);
    return choiceQ({ instr:'Välj det tal som är störst.', prompt:`Vilket tal är störst: ${numSp(A)} eller ${numSp(B)}?`,
      options:[numSp(A), numSp(B), 'De är lika stora'], answer:numSp(st),
      hints:['Jämför siffrorna från vänster. Var finns den första skillnaden?', `Tusentalen är lika. Titta på hundratalen: ${d[1]} och ${d[2]}.`],
      solution:`Båda talen har ${d[0]} tusental. ${numSp(st)} har fler hundratal, så det är störst.`,
      diagnose:() => 'Inte riktigt. Börja från vänster och jämför plats för plats. Vilken plats skiljer sig först?' }); },
  merMindre1(){ const st = pick([10, 100, 1000]), mer = Math.random() < .5; let n, dig;
    do { n = rnd(1000, 9999); dig = Math.floor(n/st) % 10; } while (mer ? dig > 8 : dig < 1);
    const ans = mer ? n + st : n - st, plats = {10:'tiotalen', 100:'hundratalen', 1000:'tusentalen'}[st];
    return numQ({ prompt:`Vilket tal är ${numSp(st)} ${mer ? 'mer' : 'mindre'} än ${numSp(n)}?`, answer:ans,
      hints:[`Vilken plats ändras när du ${mer ? 'lägger till' : 'tar bort'} ${numSp(st)}?`, `Bara ${plats} ändras. Siffran ${dig} blir ${mer ? dig + 1 : dig - 1}.`],
      solution:`${numSp(n)} ${mer ? '+' : '−'} ${numSp(st)} = ${numSp(ans)}. Bara ${plats} ändras.`,
      wrongs:[[mer ? n + st*10 : n - st*10, `Du ändrade fel plats. Vilken plats är värd ${numSp(st)}?`],
              [mer ? n + st/10 : n - st/10, `Du ändrade fel plats. Vilken plats är värd ${numSp(st)}?`]] }); },

  /* Spår 2 */
  siffransVarde2(){ const p = rnd(1, 5); let s;
    do { s = Array.from({length:6}, () => pick([0,1,2,3,4,5,6,8,9])); } while (s[0] === 0);
    s[5 - p] = 7; const n = +s.join(''), v = 7 * 10**p;
    return numQ({ prompt:`Vad är siffran 7 värd i talet ${numSp(n)}?`, answer:v,
      hints:['Räkna platserna från höger: ental, tiotal, hundratal … Var står 7?', `7 står bland ${PLATS[p]}en. Den är värd 7 · ${numSp(10**p)}.`],
      solution:`7 står på ${PLATS[p]}ens plats. Den är värd ${numSp(v)}.`,
      wrongs:vardeFel(7, v) }); },
  skrivSiffror2(){
    if (Math.random() < .08) return numQ({ prompt:'Skriv talet med siffror: en miljon.', answer:1000000,
      hints:['En miljon är tusen tusen. Hur många nollor har tusen?', 'En miljon är en etta och sex nollor.'],
      solution:'En miljon skrivs 1 000 000. Det är en etta och sex nollor.',
      wrongs:[[100000, 'Det är hundratusen. En miljon är tio gånger mer. Hur många nollor behövs?'], [10000000, 'Det är en nolla för mycket. Hur många nollor har en miljon?']] });
    const t = rnd(1, 9)*100 + pick([0, rnd(1, 9)*10, rnd(1, 9)*10 + rnd(1, 9), rnd(1, 9)]);
    const r = pick([0, rnd(1, 9)*100, rnd(1, 9)*10, rnd(1, 9)*10 + rnd(1, 9), rnd(1, 9)*100 + rnd(1, 9)]), n = t*1000 + r;
    return numQ({ prompt:`Skriv talet med siffror: ${talOrd(n)}.`, answer:n,
      hints:['Hur många tusen är det? Skriv det först.', `Först ${talOrd(t*1000)} = ${numSp(t*1000)}. Efter tusentalen ska det alltid stå tre siffror.`],
      solution:r ? `${cap(talOrd(t*1000))} är ${numSp(t*1000)}. ${cap(talOrd(r))} är ${r}. Tillsammans: ${numSp(n)}.` : `${cap(talOrd(n))} är ${numSp(n)}.`,
      wrongs:[[+(String(t) + String(r)), 'Efter tusentalen ska det alltid stå tre siffror. Vilken plats behöver en nolla?'],
              [+(String(t) + '000' + String(r)), 'Du skrev tusentalen och resten var för sig. Hur många siffror ska det vara efter tusentalen?']] }); },
  minstStorst2(){ const B = rnd(1, 9)*100000, minst = Math.random() < .5; let tal;
    do { tal = [...new Set(Array.from({length:4}, () => B + rnd(-60, 60)*50))]; } while (tal.length < 4 || !tal.some(x => x < B) || !tal.some(x => x > B));
    const ans = minst ? Math.min(...tal) : Math.max(...tal);
    return choiceQ({ instr:`Välj det tal som är ${minst ? 'minst' : 'störst'}.`, prompt:`Vilket tal är ${minst ? 'minst' : 'störst'}: ${andList(tal.map(numSp)).replace(' och ', ' eller ')}?`,
      options:tal.map(numSp), answer:numSp(ans),
      hints:['Har alla talen lika många siffror? Ett tal med fler siffror är större.', 'Jämför sedan från vänster, plats för plats.'],
      solution:`${numSp(ans)} är ${minst ? 'minst' : 'störst'}. Jämför först antalet siffror och sedan siffrorna från vänster.`,
      diagnose:() => 'Inte riktigt. Börja med hundratusentalen och tiotusentalen. Var skiljer sig talen först?' }); },
  merMindre2(){ const st = pick([1000, 10000, 100000]), mer = Math.random() < .5; let n;
    do { n = rnd(10000, 999999); } while (mer ? n + st > 1000000 : n - st < 1000);
    const ans = mer ? n + st : n - st;
    return numQ({ prompt:`Vilket tal är ${numSp(st)} ${mer ? 'mer' : 'mindre'} än ${numSp(n)}?`, answer:ans,
      hints:[`Vilken plats är värd ${numSp(st)}?`, `Ändra den platsen med ett. Om siffran är ${mer ? '9' : '0'} måste du växla med platsen till vänster.`],
      solution:`${numSp(n)} ${mer ? '+' : '−'} ${numSp(st)} = ${numSp(ans)}.`,
      wrongs:[[mer ? n + st*10 : n - st*10, `Du ändrade fel plats. Vilken plats är värd ${numSp(st)}?`],
              [mer ? n + st/10 : n - st/10, `Du ändrade fel plats. Vilken plats är värd ${numSp(st)}?`]] }); },

  /* Spår 3 */
  byggTal3(){ const ds = shuffle([0,1,2,3,4,5,6,7,8,9]).slice(0, 6), storst = Math.random() < .5;
    const ned = ds.slice().sort((a, b) => b - a), upp = ds.slice().sort((a, b) => a - b);
    let ans;
    if (storst) ans = +ned.join('');
    else { const forsta = upp.find(x => x > 0), rest = upp.slice(); rest.splice(rest.indexOf(forsta), 1); ans = +[forsta, ...rest].join(''); }
    return numQ({ prompt:`Använd siffrorna ${andList(ds)} en gång var. Vilket är det ${storst ? 'största' : 'minsta'} sexsiffriga talet du kan bygga?`, answer:ans,
      hints:[`Vilken siffra ska stå längst till vänster, på den plats som är värd mest?`, storst ? 'Sätt den största siffran först och fortsätt sedan nedåt.' : 'Sätt den minsta siffran först, men ett tal kan inte börja med 0.'],
      solution:storst ? `Störst blir det när siffrorna står från störst till minst: ${numSp(ans)}.` : `Minst blir det när siffrorna står från minst till störst, men 0 kan inte stå först: ${numSp(ans)}.`,
      wrongs:[[+upp.join(''), 'Ett tal kan inte börja med 0. Då har det bara fem siffror. Vilken siffra kan stå först?'],
              [storst ? +upp.join('') : +ned.join(''), `Det är det ${storst ? 'minsta' : 'största'} talet. Vilken siffra ska stå först?`]] }); },
  vemHarRatt3(){ const namn = pick(NAMN), sexsiffrigt = Math.random() < .5; let X, Y;
    if (sexsiffrigt) { const a = rnd(1, 8); X = a*100000 + 99000 + rnd(0, 9)*100 + 99; Y = (a+1)*100000 + rnd(0, 9)*1000; }
    else { X = 99000 + rnd(0, 9)*100 + 99; Y = 100000 + rnd(0, 9)*1000; }
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`${namn} säger: ”${numSp(X)} är större än ${numSp(Y)}, för det har fler nior.” Har ${namn} rätt?`,
      options:['Nej. Man jämför från vänster, och första platsen som skiljer avgör.', 'Ja. Fler nior gör talet större.', 'Ja. Nio är den största siffran, så talet är störst.'],
      answer:'Nej. Man jämför från vänster, och första platsen som skiljer avgör.',
      hints:['Hur många siffror har talen? Börja jämföra från vänster.', sexsiffrigt ? `Titta på hundratusentalen: ${Math.floor(X/100000)} och ${Math.floor(Y/100000)}.` : `${numSp(Y)} har sex siffror och ${numSp(X)} har fem.`],
      solution:`${numSp(Y)} är störst. ${sexsiffrigt ? 'Hundratusentalen avgör' : 'Det har en siffra till, ett hundratusental'}. Hur många nior det finns spelar ingen roll.`,
      diagnose:() => 'Inte riktigt. En siffra är värd olika mycket beroende på platsen. Vilken plats är värd mest?' }); },
  hurManga3(){ const p = pick([10, 100, 1000]), namn = {10:'tiotal', 100:'hundratal', 1000:'tusental'}[p];
    const N = Math.random() < .25 ? 1000000 : rnd(2, 99)*10000, ans = N / p;
    return numQ({ prompt:`Hur många ${namn} behöver du för att få ${numSp(N)}?`, answer:ans,
      hints:[`Hur många ${namn} går det på tusen? Eller på tiotusen?`, `Ett ${namn} är ${p}. Ta bort ${String(p).length - 1} ${p === 10 ? 'nolla' : 'nollor'} från ${numSp(N)}.`],
      solution:`${numSp(N)} / ${numSp(p)} = ${numSp(ans)}. Det behövs ${numSp(ans)} ${namn}.`,
      wrongs:[[N/(p*10), `Räkna igen. Hur många ${namn} går det på tusen?`], [N/(p/10), `Räkna igen. Hur många ${namn} går det på tusen?`]] }); },
  mittEmellan3(){ const st = pick([100, 1000]), m = rnd(1, 6); let A;
    do { A = rnd(1, 900)*st; } while (A + 2*m*st > 1000000 || A < 1000);
    const B = A + 2*m*st, ans = A + m*st;
    return numQ({ prompt:`Vilket tal ligger mitt emellan ${numSp(A)} och ${numSp(B)}?`, answer:ans,
      hints:['Hur långt är det från det ena talet till det andra?', `Det är ${numSp(B - A)} mellan talen. Gå halva vägen, ${numSp(m*st)}, från ${numSp(A)}.`],
      solution:`Avståndet är ${numSp(B - A)}. Hälften är ${numSp(m*st)}. ${numSp(A)} + ${numSp(m*st)} = ${numSp(ans)}.`,
      wrongs:[[B - A, 'Det är avståndet mellan talen. Vilket tal ligger halvvägs?'], [m*st, `Det är halva avståndet. Vilket tal får du om du går så långt från ${numSp(A)}?`]] }); }
};

/* ---------- Del 2: Avrunda och uppskatta (matematik-ak4-avrunda-och-uppskatta) ---------- */
const A = {
  /* Spår 1 */
  tiotal1(){ let n; do { n = rnd(11, 399); } while (n % 10 === 0);
    const lag = Math.floor(n/10)*10, ans = rund(n, 10), u = n % 10;
    return numQ({ prompt:`Avrunda ${n} till närmaste tiotal.`, answer:ans, figure:F.linje(lag, lag + 10, 1, n),
      hints:['Vilka två tiotal ligger talet mellan? Vilket av dem ligger närmast?', `Titta på entalssiffran ${u}. 0–4 avrundas nedåt och 5–9 uppåt.`],
      solution:`${n} ligger mellan ${lag} och ${lag + 10}. Entalssiffran är ${u}, så ${n} avrundas ${ans > n ? 'uppåt' : 'nedåt'} till ${ans}.`,
      wrongs:[[ans === lag ? lag + 10 : lag, `Titta på entalssiffran ${u}. Ska du avrunda uppåt eller nedåt?`], [rund(n, 100), 'Du avrundade till hundratal. Vilket tiotal ligger närmast?']] }); },
  hundraLinje1(){ const bas = rnd(1, 9)*100, v = bas + rnd(1, 9)*10, ans = rund(v, 100);
    return numQ({ prompt:`Punkten på tallinjen visar ${v}. Avrunda ${v} till närmaste hundratal.`, answer:ans, figure:F.linje(bas, bas + 100, 10, v),
      hints:['Vilket av hundratalen i ändarna ligger närmast punkten?', `Titta på tiotalssiffran ${(v/10) % 10}. 0–4 avrundas nedåt och 5–9 uppåt.`],
      solution:`${v} ligger mellan ${bas} och ${bas + 100}. Tiotalssiffran är ${(v/10) % 10}, så det blir ${ans}.`,
      wrongs:[[ans === bas ? bas + 100 : bas, `Titta på tiotalssiffran ${(v/10) % 10}. Ska du avrunda uppåt eller nedåt?`], [v, 'Det är talet du började med. Vilket hundratal ligger närmast?']] }); },
  vilkenSiffra1(){ const n = rnd(101, 999), s = siffror(n), tiotal = Math.random() < .5;
    const opt = [`Entalssiffran, ${s[2]}`, `Tiotalssiffran, ${s[1]}`, `Hundratalssiffran, ${s[0]}`], ans = tiotal ? opt[0] : opt[1];
    return choiceQ({ instr:'Välj den siffra du tittar på.', prompt:`Du ska avrunda ${n} till närmaste ${tiotal ? 'tiotal' : 'hundratal'}. Vilken siffra ska du titta på?`,
      options:opt, answer:ans,
      hints:[`Sätt fingret på ${tiotal ? 'tiotalen' : 'hundratalen'}. Vilken siffra står till höger om den?`, `Du tittar alltid på siffran till höger om platsen du avrundar till.`],
      solution:`När du avrundar till ${tiotal ? 'tiotal' : 'hundratal'} tittar du på siffran till höger om ${tiotal ? 'tiotalen' : 'hundratalen'}. Det är ${tiotal ? 'entalssiffran ' + s[2] : 'tiotalssiffran ' + s[1]}.`,
      diagnose:() => 'Inte riktigt. Du tittar på siffran till höger om platsen du avrundar till. Vilken är det?' }); },
  overslag1(){ const ok = () => { let x; do { x = rnd(11, 89); } while (x % 10 === 0 || x % 10 === 5); return x; };
    const a = ok(), b = ok(), ra = rund(a, 10), rb = rund(b, 10), ans = ra + rb;
    return numQ({ instr:'Skriv ditt överslag som ett tal.', prompt:`Ungefär hur mycket är ${a} + ${b}? Avrunda båda talen till närmaste tiotal först.`, answer:ans,
      hints:[`Vad blir ${a} avrundat till närmaste tiotal?`, `${a} ≈ ${ra} och ${b} ≈ ${rb}. Lägg ihop dem.`],
      solution:`${a} + ${b} ≈ ${ra} + ${rb} = ${ans}.`,
      wrongs:[[a + b, `Det är det exakta svaret. Avrunda båda talen först. Vad blir ${a} avrundat?`]] }); },

  /* Spår 2 */
  hundratal2(){ let n; do { n = rnd(101, 9999); } while (n % 100 === 0);
    const ans = rund(n, 100), t = Math.floor(n/10) % 10, lag = Math.floor(n/100)*100;
    return numQ({ prompt:`Avrunda ${numSp(n)} till närmaste hundratal.`, answer:ans,
      hints:['Vilka två hundratal ligger talet mellan?', `Titta på tiotalssiffran ${t}. 0–4 avrundas nedåt och 5–9 uppåt.`],
      solution:`${numSp(n)} ligger mellan ${numSp(lag)} och ${numSp(lag + 100)}. Tiotalssiffran är ${t}, så det blir ${numSp(ans)}.`,
      wrongs:[[ans === lag ? lag + 100 : lag, `Titta på tiotalssiffran ${t}. Ska du avrunda uppåt eller nedåt?`], [rund(n, 10), 'Du avrundade till tiotal. Vilket hundratal ligger närmast?'], [rund(n, 1000), 'Du avrundade till tusental. Vilket hundratal ligger närmast?']] }); },
  tusental2(){ let n; do { n = rnd(1001, 19999); } while (n % 1000 === 0);
    const ans = rund(n, 1000), h = Math.floor(n/100) % 10, lag = Math.floor(n/1000)*1000;
    return numQ({ prompt:`Avrunda ${numSp(n)} till närmaste tusental.`, answer:ans,
      hints:['Vilka två tusental ligger talet mellan?', `Titta på hundratalssiffran ${h}. 0–4 avrundas nedåt och 5–9 uppåt.`],
      solution:`${numSp(n)} ligger mellan ${numSp(lag)} och ${numSp(lag + 1000)}. Hundratalssiffran är ${h}, så det blir ${numSp(ans)}.`,
      wrongs:[[ans === lag ? lag + 1000 : lag, `Titta på hundratalssiffran ${h}. Ska du avrunda uppåt eller nedåt?`], [rund(n, 100), 'Du avrundade till hundratal. Vilket tusental ligger närmast?']] }); },
  overslagHundra2(){ const ok = () => { let x; do { x = rnd(110, 980); } while ([4, 5].includes(Math.floor(x/10) % 10) || x % 100 === 0); return x; };
    const plus = Math.random() < .5; let a, b;
    do { a = ok(); b = ok(); } while (!plus && rund(a, 100) <= rund(b, 100));
    const ra = rund(a, 100), rb = rund(b, 100), ans = plus ? ra + rb : ra - rb, op = plus ? '+' : '−';
    return numQ({ instr:'Skriv ditt överslag som ett tal.', prompt:`Gör ett överslag: ${a} ${op} ${b}. Avrunda båda talen till närmaste hundratal.`, answer:ans,
      hints:[`Vad blir ${a} avrundat till närmaste hundratal?`, `${a} ≈ ${ra} och ${b} ≈ ${rb}. Räkna ${ra} ${op} ${rb}.`],
      solution:`${a} ${op} ${b} ≈ ${ra} ${op} ${rb} = ${numSp(ans)}.`,
      wrongs:[[plus ? a + b : a - b, 'Det är det exakta svaret. Avrunda båda talen först.']] }); },
  ungefarTusen2(){ const ok = () => { let x; do { x = rnd(1100, 4900); } while ([4, 5].includes(Math.floor(x/100) % 10) || x % 1000 === 0); return x; };
    const a = ok(), b = ok(), ra = rund(a, 1000), rb = rund(b, 1000), ans = ra + rb;
    const sak = pick([
      [`Ett bibliotek har ${numSp(a)} böcker om djur och ${numSp(b)} böcker om sport.`, 'Ungefär hur många böcker är det tillsammans?'],
      [`På lördagen badade ${numSp(a)} personer i badhuset. På söndagen badade ${numSp(b)} personer.`, 'Ungefär hur många badade det sammanlagt?'],
      [`Klass 4A gick ${numSp(a)} steg på förmiddagen och ${numSp(b)} steg på eftermiddagen.`, 'Ungefär hur många steg gick klassen sammanlagt?']]);
    return numQ({ instr:'Avrunda till närmaste tusental. Skriv ditt överslag som ett tal.', prompt:`${sak[0]} ${sak[1]}`, answer:ans,
      hints:[`Vad blir ${numSp(a)} avrundat till närmaste tusental?`, `${numSp(a)} ≈ ${numSp(ra)} och ${numSp(b)} ≈ ${numSp(rb)}. Lägg ihop dem.`],
      solution:`${numSp(a)} + ${numSp(b)} ≈ ${numSp(ra)} + ${numSp(rb)} = ${numSp(ans)}.`,
      wrongs:[[a + b, 'Det är det exakta svaret. Avrunda båda talen till tusental först.']] }); },

  /* Spår 3 */
  gransTal3(){ const p = pick([10, 100, 1000]), namn = {10:'tiotal', 100:'hundratal', 1000:'tusental'}[p], T = rnd(2, 9)*p, storst = Math.random() < .5;
    const lo = T - p/2, hi = T + p/2 - 1, ans = storst ? hi : lo;
    return numQ({ prompt:`Vilket är det ${storst ? 'största' : 'minsta'} heltal som blir ${numSp(T)} när du avrundar till närmaste ${namn}?`, answer:ans,
      hints:['Vilka tal avrundas till det här talet? Var går gränsen?', `Talet mitt emellan två ${namn} avrundas uppåt. ${numSp(T - p/2)} avrundas till ${numSp(T)}, men ${numSp(T + p/2)} avrundas till ${numSp(T + p)}.`],
      solution:`Talen från ${numSp(lo)} till ${numSp(hi)} blir ${numSp(T)}. Det ${storst ? 'största' : 'minsta'} är ${numSp(ans)}.`,
      wrongs:[[T + p/2, `Avrundas ${numSp(T + p/2)} till ${numSp(T)} eller till ${numSp(T + p)}?`], [T - p/2 - 1, `Avrundas ${numSp(T - p/2 - 1)} till ${numSp(T)} eller till ${numSp(T - p)}?`], [T, `${numSp(T)} är talet efter avrundningen. Vilka andra tal avrundas till det?`]] }); },
  tvaVillkor3(){ const X = rnd(10, 98)*100 + 50, upp = Math.random() < .5, H = upp ? X + 50 : X - 50, minst = Math.random() < .5;
    const lo = upp ? X : X - 5, hi = upp ? X + 4 : X - 1, ans = minst ? lo : hi;
    return numQ({ prompt:`Ett heltal blir ${numSp(X)} när du avrundar till närmaste tiotal. Det blir ${numSp(H)} när du avrundar till närmaste hundratal. Vilket är det ${minst ? 'minsta' : 'största'} tal det kan vara?`, answer:ans,
      hints:[`Vilka tal blir ${numSp(X)} när du avrundar till tiotal?`, `Det är talen ${numSp(X - 5)} till ${numSp(X + 4)}. Vilka av dem blir ${numSp(H)} när du avrundar till hundratal?`],
      solution:`Talen ${numSp(X - 5)} till ${numSp(X + 4)} blir ${numSp(X)}. Av dem blir ${numSp(lo)} till ${numSp(hi)} också ${numSp(H)}. Det ${minst ? 'minsta' : 'största'} är ${numSp(ans)}.`,
      wrongs:[[minst ? X - 5 : X + 4, `Det talet blir ${numSp(X)}, men vad blir det när du avrundar till hundratal?`]] }); },
  rimligt3(){ const ok = () => { let x; do { x = rnd(110, 890); } while ([4, 5].includes(Math.floor(x/10) % 10)); return x; };
    const a = ok(), b = ok(), s = a + b, ratt = Math.random() < .5, sv = ratt ? s : s + 1000, ov = rund(a, 100) + rund(b, 100), namn = pick(NAMN);
    const opt = [`Ja. Överslaget är ungefär ${numSp(ov)}.`, `Nej. Överslaget är ungefär ${numSp(ov)}.`, 'Det går inte att veta utan att räkna exakt.'];
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`${namn} räknade ${a} + ${b} och fick ${numSp(sv)}. Gör ett överslag med hundratal. Är svaret rimligt?`,
      options:opt, answer:ratt ? opt[0] : opt[1],
      hints:[`Vad blir ${a} och ${b} avrundade till hundratal?`, `${a} + ${b} ≈ ${rund(a, 100)} + ${rund(b, 100)} = ${numSp(ov)}. Ligger ${numSp(sv)} nära det?`],
      solution:`Överslaget är ${rund(a, 100)} + ${rund(b, 100)} = ${numSp(ov)}. ${ratt ? `${numSp(sv)} ligger nära, så svaret är rimligt.` : `${numSp(sv)} är ungefär tusen för mycket, så svaret är inte rimligt. Rätt svar är ${numSp(s)}.`}`,
      diagnose:() => 'Inte riktigt. Ett överslag visar ungefär hur stort svaret ska vara. Ligger svaret nära överslaget?' }); },
  overslagGanger3(){ const h = rnd(2, 9), a = h*100 + pick([-3, -2, -1, 1, 2, 3]), n = rnd(3, 9), ans = n*h*100;
    return numQ({ instr:'Skriv ditt överslag som ett tal.', prompt:`Gör ett överslag: ungefär hur mycket är ${n} · ${a}? Avrunda ${a} till närmaste hundratal först.`, answer:ans,
      hints:[`Vad blir ${a} avrundat till närmaste hundratal?`, `${a} ≈ ${h*100}. Räkna ${n} · ${h*100}, alltså ${n} · ${h} hundratal.`],
      solution:`${n} · ${a} ≈ ${n} · ${h*100} = ${numSp(ans)}.`,
      wrongs:[[n*a, 'Det är det exakta svaret. Avrunda först, så blir det enklare att räkna i huvudet.'], [n*h, `${n} · ${h} = ${n*h}, men det är hundratal. Hur mycket är ${n*h} hundratal?`]] }); }
};

/* ---------- Del 3: Skriftlig multiplikation (matematik-ak4-skriftlig-multiplikation) ---------- */
const M = {
  /* Spår 1 */
  utanVaxling1(){ const b = rnd(2, 4), max = Math.floor(9/b), len = rnd(2, 3);
    const ds = Array.from({length:len}, (_, i) => rnd(i === 0 ? 1 : 0, max)); if (ds[len - 1] === 0) ds[len - 1] = 1;
    const a = +ds.join(''), ans = a*b, plats = ['entalen','tiotalen','hundratalen'];
    const steg = ds.slice().reverse().map((d, i) => `${plats[i]}: ${d} · ${b} = ${d*b}`);
    return numQ({ prompt:`Räkna ${a} · ${b} med uppställning.`, answer:ans, figure:F.uppst(a, b),
      hints:['Vilken plats börjar du med i uppställningen?', `Börja med entalen: ${ds[len - 1]} · ${b} = ${ds[len - 1]*b}. Fortsätt med tiotalen.`],
      solution:`${cap(steg.join(', '))}. Svaret är ${ans}.`,
      wrongs:[[a + b, 'Du räknade plus. Tecknet · betyder gånger.']] }); },
  medVaxling1(){ const b = rnd(2, 4); let t, u;
    do { t = rnd(1, 4); u = rnd(2, 9); } while (u*b < 10 || (t*10 + u)*b >= 100);
    const a = t*10 + u, ans = a*b, p = u*b;
    return numQ({ prompt:`Räkna ${a} · ${b} med uppställning.`, answer:ans, figure:F.uppst(a, b),
      hints:[`Börja med entalen: ${u} · ${b} = ${p}. Blir det tio eller fler?`, `Skriv ${p % 10} under entalen och minnessiffran ${Math.floor(p/10)} ovanför tiotalen. Räkna ${t} · ${b} och lägg till ${Math.floor(p/10)}.`],
      solution:`${u} · ${b} = ${p}: skriv ${p % 10}, minnessiffra ${Math.floor(p/10)}. ${t} · ${b} = ${t*b}, och ${t*b} + ${Math.floor(p/10)} = ${t*b + Math.floor(p/10)}. Svaret är ${ans}.`,
      wrongs:minnesFel(a, b) }); },
  delaUpp1(){ const t = rnd(2, 9), u = rnd(1, 9), b = rnd(2, 6), a = t*10 + u, ans = a*b;
    return numQ({ prompt:`Räkna ${a} · ${b}. Dela upp ${a} i ${t*10} och ${u}.`, answer:ans,
      hints:[`Vad blir ${t*10} · ${b}? Och vad blir ${u} · ${b}?`, `${t*10} · ${b} = ${t*10*b} och ${u} · ${b} = ${u*b}. Lägg ihop.`],
      solution:`${t*10} · ${b} = ${t*10*b}. ${u} · ${b} = ${u*b}. ${t*10*b} + ${u*b} = ${ans}.`,
      wrongs:[[t*10*b, `Det är bara tiotalen. Vad blir ${u} · ${b}?`], [u*b, `Det är bara entalen. Vad blir ${t*10} · ${b}?`], [t*b + u*b, `Du räknade ${t} · ${b}. Men det är ${t} tiotal, alltså ${t*10}. Vad blir ${t*10} · ${b}?`]] }); },
  minnessiffra1(){ const b = rnd(3, 9); let u; do { u = rnd(2, 9); } while (u*b < 10);
    const a = rnd(1, 9)*10 + u, p = u*b, e = p % 10, c = Math.floor(p/10);
    const opt = [`Skriv ${e} under entalen och minnessiffran ${c} ovanför tiotalen.`, `Skriv ${p} under entalen.`, `Skriv ${c} under entalen och minnessiffran ${e} ovanför tiotalen.`];
    return choiceQ({ instr:'Välj det du gör nu.', prompt:`Du räknar ${a} · ${b} med uppställning. Först entalen: ${u} · ${b} = ${p}. Vad gör du nu?`,
      options:opt, answer:opt[0],
      hints:[`${p} är ${c} tiotal och ${e} ental. Vilken del hör till entalen?`, `Entalen ${e} skrivs under entalen. Tiotalen ${c} blir en minnessiffra.`],
      solution:`${p} = ${c} tiotal och ${e} ental. Du skriver ${e} under entalen och växlar ${c} tiotal. Minnessiffran ${c} skrivs ovanför tiotalen.`,
      diagnose:() => 'Inte riktigt. Bara en siffra får stå på varje plats. Vilken siffra hör till entalen?' }); },

  /* Spår 2 */
  treSiffror2(){ let a, b; do { a = rnd(102, 989); b = rnd(3, 9); } while (glomtMinne(a, b) === a*b);
    const ans = a*b;
    return numQ({ prompt:`Räkna ${a} · ${b} med uppställning.`, answer:ans,
      hints:['Gör ett överslag först. Ungefär hur stort blir svaret?', `Börja med entalen: ${a % 10} · ${b} = ${(a % 10)*b}. Glöm inte minnessiffrorna.`],
      solution:`Entalen: ${a % 10} · ${b} = ${(a % 10)*b}. Tiotalen: ${Math.floor(a/10) % 10} · ${b} plus minnessiffran. Hundratalen: ${Math.floor(a/100)} · ${b} plus minnessiffran. Svaret är ${numSp(ans)}. Överslag: ${b} · ${rund(a, 100)} = ${numSp(b*rund(a, 100))}.`,
      wrongs:minnesFel(a, b) }); },
  nollMitten2(){ const b = rnd(3, 9); let u; do { u = rnd(2, 9); } while (u*b < 10);
    const h = rnd(1, 9), a = h*100 + u, ans = a*b, p = u*b;
    return numQ({ prompt:`Räkna ${a} · ${b} med uppställning.`, answer:ans,
      hints:['Vad är 0 · ' + b + '? Vad händer med minnessiffran då?', `${u} · ${b} = ${p}. Skriv ${p % 10} och minnessiffran ${Math.floor(p/10)}. Tiotalen: 0 · ${b} = 0, plus ${Math.floor(p/10)}.`],
      solution:`${u} · ${b} = ${p}: skriv ${p % 10}, minnessiffra ${Math.floor(p/10)}. 0 · ${b} = 0, och 0 + ${Math.floor(p/10)} = ${Math.floor(p/10)}. ${h} · ${b} = ${h*b}. Svaret är ${numSp(ans)}.`,
      wrongs:[[(h*10 + u)*b, 'Nollan håller platsen för tiotalen. Hur många hundratal finns det i talet?'], ...minnesFel(a, b)] }); },
  fyraSiffror2(){ let a, b; do { a = rnd(1012, 4989); b = rnd(2, 9); } while (glomtMinne(a, b) === a*b);
    const ans = a*b;
    return numQ({ prompt:`Räkna ${numSp(a)} · ${b} med uppställning.`, answer:ans,
      hints:['Gör ett överslag först. Ungefär hur stort blir svaret?', `Börja med entalen och gå åt vänster. Överslag: ${b} · ${numSp(rund(a, 1000))} = ${numSp(b*rund(a, 1000))}.`],
      solution:`Räkna plats för plats från entalen och lägg till minnessiffrorna. ${numSp(a)} · ${b} = ${numSp(ans)}.`,
      wrongs:minnesFel(a, b) }); },
  vardag2(){ let a; do { a = rnd(24, 98); } while (a % 10 === 0);
    const b = rnd(3, 9), ans = a*b;
    const t = pick([
      `En buss har ${a} platser. Skolan hyr ${b} bussar till en utflykt. Hur många platser finns det?`,
      `I en låda finns ${a} pennor. Skolan köper ${b} lådor. Hur många pennor blir det?`,
      `I en sal finns ${b} rader med ${a} stolar i varje rad. Hur många stolar finns det?`,
      `Ett pussel har ${a} bitar. Klassen har ${b} likadana pussel. Hur många bitar är det sammanlagt?`]);
    return numQ({ prompt:t, answer:ans,
      hints:['Vilket räknesätt passar när det är lika många i varje grupp?', `Räkna ${a} · ${b} med uppställning.`],
      solution:`${a} · ${b} = ${ans}.`,
      wrongs:[[a + b, 'Du räknade plus. Det är lika många i varje grupp. Vilket räknesätt passar då?'], ...minnesFel(a, b)] }); },

  /* Spår 3 */
  hittaFelet3(){ let t, u, b; do { t = rnd(2, 9); u = rnd(2, 9); b = rnd(3, 9); } while (u*b < 10 || t*b < 10);
    const a = t*10 + u, fel = skrivAlla(a, b), ans = a*b, namn = pick(NAMN);
    return numQ({ prompt:`${namn} räknade ${a} · ${b} och fick ${numSp(fel)}. Ett överslag visar att det inte stämmer. Vad är rätt svar?`, answer:ans,
      hints:[`Gör ett överslag: ${b} · ${rund(a, 10)}. Ungefär hur stort ska svaret vara?`, `${namn} skrev hela ${u*b} under entalen. Skriv ${(u*b) % 10} och gör ${Math.floor(u*b/10)} till minnessiffra.`],
      solution:`Överslaget ${b} · ${rund(a, 10)} = ${b*rund(a, 10)} visar att ${numSp(fel)} är alldeles för mycket. ${u} · ${b} = ${u*b}: skriv ${(u*b) % 10}, minnessiffra ${Math.floor(u*b/10)}. ${t} · ${b} + ${Math.floor(u*b/10)} = ${t*b + Math.floor(u*b/10)}. Rätt svar är ${ans}.`,
      wrongs:[[fel, `Det är ${namn}s svar. Vad ska du göra när entalen blir tio eller fler?`], [glomtMinne(a, b), 'Har du lagt till minnessiffran?']] }); },
  saknadSiffra3(){ const b = rnd(3, 9), tre = Math.random() < .5, a = tre ? rnd(102, 989) : rnd(12, 98); let s = String(a);
    const i = rnd(0, s.length - 1), ans = +s[i];
    if (ans === 0) return M.saknadSiffra3();
    const vis = s.slice(0, i) + '☐' + s.slice(i + 1);
    return numQ({ instr:'Skriv siffran som saknas.', prompt:`Vilken siffra ska stå i rutan? ${vis} · ${b} = ${numSp(a*b)}`, answer:ans,
      hints:['Gör ett överslag. Ungefär hur stort måste talet vara?', `Prova olika siffror i rutan och räkna gånger ${b}. Eller räkna ${numSp(a*b)} / ${b}.`],
      solution:`${numSp(a*b)} / ${b} = ${a}. Kontroll: ${a} · ${b} = ${numSp(a*b)}. Siffran i rutan är ${ans}.`,
      wrongs:[] }); },
  storstaProdukt3(){ const ds = shuffle([2,3,4,5,6,7,8,9]).slice(0, 4); let best = 0;
    for (const p of [[0,1,2,3],[0,1,3,2],[0,2,1,3],[0,2,3,1],[0,3,1,2],[0,3,2,1]]) for (let r = 0; r < 4; r++) {
      const o = p.map(i => ds[(i + r) % 4]); best = Math.max(best, (o[0]*100 + o[1]*10 + o[2]) * o[3]); }
    const ned = ds.slice().sort((x, y) => y - x), fel = (ned[0]*100 + ned[1]*10 + ned[2]) * ned[3];
    return numQ({ prompt:`Använd siffrorna ${andList(ds)} en gång var: ☐☐☐ · ☐. Vilken är den största produkten du kan få?`, answer:best,
      hints:['Den ensamma siffran multipliceras med alla de andra. Vilken siffra gör mest nytta där?', `Sätt ${ned[0]} som den ensamma faktorn och de andra siffrorna från störst till minst.`],
      solution:`Störst blir ${ned[1]}${ned[2]}${ned[3]} · ${ned[0]} = ${numSp(best)}. Den största siffran ska vara den ensamma faktorn, eftersom den multipliceras med hela det tresiffriga talet.`,
      wrongs:[[fel, `${ned[0]}${ned[1]}${ned[2]} · ${ned[3]} är stort, men går det att få mer? Prova att flytta ${ned[0]}.`]] }); },
  femGanger3(){ const a = rnd(51, 499)*2, namn = pick(NAMN), ans = a*5;
    return numQ({ prompt:`${namn} säger: ”Att räkna gånger 5 är samma sak som att räkna gånger 10 och sedan ta hälften.” Använd det och räkna ${a} · 5.`, answer:ans,
      hints:[`Vad blir ${a} · 10?`, `${a} · 10 = ${numSp(a*10)}. Vad är hälften av det?`],
      solution:`${a} · 10 = ${numSp(a*10)}. Hälften av ${numSp(a*10)} är ${numSp(ans)}. Det fungerar eftersom 5 är hälften av 10.`,
      wrongs:[[a*10, `Det är ${a} · 10. Vad är hälften av det?`], [a/2, 'Du tog hälften av talet. Vad ska du göra först?']] }); }
};

/* ---------- Del 4: Division med rest (matematik-ak4-division-med-rest) ---------- */
const delning = (perMin, perMax, qMin, qMax, rMin = 1) => { const per = rnd(perMin, perMax), q = rnd(qMin, qMax), r = rnd(rMin, per - 1); return { per, q, r, tot:q*per + r }; };
const SAK1 = { kulor:'kula', pennor:'penna', kritor:'krita', kort:'kort' };
const PASAR = [['kulor','påsar','påse','påsen'], ['pennor','burkar','burk','burken'], ['kritor','askar','ask','asken'], ['kort','högar','hög','högen']];

const D = {
  /* Spår 1 */
  restKulor1(){ const { per, q, r, tot } = delning(2, 5, 2, 5), [sak, grupp, en, den] = pick(PASAR);
    return numQ({ prompt:`${tot} ${sak} läggs i ${grupp} med ${per} i varje. Hur många ${sak} blir över?`, answer:r, figure:F.prickar(tot, sak),
      hints:[`Räkna ${per} i taget i bilden. Hur många blir kvar?`, `${q} ${grupp} med ${per} i varje är ${q*per} ${sak}. Hur många är kvar av ${tot}?`],
      solution:`${tot} / ${per} = ${q} rest ${r}. Det blir ${q} ${grupp} och ${r} ${r === 1 ? SAK1[sak] : sak} över.`,
      wrongs:[[q, `${q} är antalet ${grupp}. Hur många ${sak} räckte inte till en ${en} till?`]] }); },
  helaGrupper1(){ const { per, q, r, tot } = delning(2, 5, 2, 5), [sak, grupp, en, den] = pick(PASAR);
    return numQ({ prompt:`${tot} ${sak} läggs i ${grupp} med ${per} i varje. Hur många fulla ${grupp} blir det?`, answer:q, figure:F.prickar(tot, sak),
      hints:[`Räkna ${per} i taget i bilden. Hur många grupper blir det?`, `Hur många gånger får ${per} plats i ${tot}? ${q} · ${per} = ${q*per}.`],
      solution:`${tot} / ${per} = ${q} rest ${r}. Det blir ${q} fulla ${grupp}.`,
      wrongs:[[q + 1, `Blir den sista ${den} full? Det är bara ${r} kvar.`], [r, `${r} är det som blir över. Hur många fulla ${grupp} blir det?`]] }); },
  restDelat1(){ const { per, q, r, tot } = delning(2, 6, 2, 9);
    return numQ({ prompt:`Räkna ${tot} / ${per}. Svaret blir ${q} rest något. Hur stor är resten?`, answer:r,
      hints:[`Hur mycket är ${q} · ${per}?`, `${q} · ${per} = ${q*per}. Hur mycket fattas upp till ${tot}?`],
      solution:`${q} · ${per} = ${q*per}. ${tot} − ${q*per} = ${r}. Resten är ${r}.`,
      wrongs:[[q, `${q} är svaret före resten. Hur mycket blir över?`], [per, 'Resten måste vara mindre än det du delar med. Hur mycket blir över?']] }); },
  hurMangaBehovs1(){ let d; do { d = delning(3, 6, 2, 5, 2); } while (new Set([d.q, d.q + 1, d.r]).size < 3);
    const { per, q, r, tot } = d;
    const [t, enh] = pick([[`${tot} böcker ska ställas på hyllor. Det får plats ${per} böcker på varje hylla. Hur många hyllor behövs?`, 'hyllor'],
      [`${tot} elever ska sitta vid bord. Det får plats ${per} elever vid varje bord. Hur många bord behövs?`, 'bord'],
      [`${tot} ägg ska läggas i kartonger. Det får plats ${per} ägg i varje kartong. Hur många kartonger behövs?`, 'kartonger']]);
    return choiceQ({ instr:'Välj rätt svar.', prompt:t, options:[String(q), String(q + 1), String(r)], answer:String(q + 1),
      hints:[`Räkna ${tot} / ${per}. Hur många blir över?`, `Det blir ${q} rest ${r}. Alla måste få plats. Var hamnar de ${r} som blir över?`],
      solution:`${tot} / ${per} = ${q} rest ${r}. De ${r} som blir över behöver också plats, så det behövs ${q + 1} ${enh}. Du avrundar uppåt.`,
      diagnose:() => 'Inte riktigt. Alla måste få plats. Vad händer med dem som blir över?' }); },

  /* Spår 2 */
  kortDivision2(){ const { per, q, r, tot } = delning(3, 9, 12, 99);
    return numQ({ prompt:`Räkna ${tot} / ${per}. Det blir ☐ rest ${r}. Vilket tal ska stå i rutan?`, answer:q,
      hints:[`Hur många ${per} får plats i ${Math.floor(tot/10) >= per ? 'de första siffrorna' : 'talet'}? Dela siffra för siffra.`, `Kontrollera: talet · ${per} + ${r} ska bli ${tot}.`],
      solution:`${tot} / ${per} = ${q} rest ${r}. Kontroll: ${q} · ${per} + ${r} = ${q*per} + ${r} = ${tot}.`,
      wrongs:[[q + 1, `Kontrollera: ${q + 1} · ${per} = ${(q + 1)*per}. Det är mer än ${tot}.`], [q - 1, `Kontrollera: ${q - 1} · ${per} + ${r} blir inte ${tot}. Får det plats en grupp till?`]] }); },
  avrundaUpp2(){ const { per, q, r, tot } = delning(3, 8, 3, 12, 2);
    const t = pick([`${tot} elever ska åka bil till en match. Det får plats ${per} elever i varje bil. Hur många bilar behövs?`,
      `${tot} barn ska åka båt över sjön. Båten tar ${per} barn varje tur. Hur många turer behöver båten åka?`,
      `${tot} böcker ska bäras i lådor. Det får plats ${per} böcker i varje låda. Hur många lådor behövs?`]);
    return numQ({ prompt:t, answer:q + 1,
      hints:[`Räkna ${tot} / ${per}. Vad ska du göra med resten?`, `${tot} / ${per} = ${q} rest ${r}. Alla måste med. Behövs det en till?`],
      solution:`${tot} / ${per} = ${q} rest ${r}. De ${r} som blir över måste också med, så svaret är ${q + 1}. Du avrundar uppåt.`,
      wrongs:[[q, `Då kommer inte alla med. Var ska de ${r} som blir över ta vägen?`], [r, `${r} är resten. Vad betyder resten i den här frågan?`]] }); },
  avrundaNed2(){ const { per, q, r, tot } = delning(3, 9, 3, 12);
    const t = pick([`Ett paket har ${tot} kex. Varje påse ska ha ${per} kex. Hur många fulla påsar blir det?`,
      `Ett band är ${tot} cm långt. Hur många bitar som är ${per} cm långa kan du klippa?`,
      `${tot} elever delas in i lag med ${per} i varje lag. Hur många hela lag blir det?`]);
    return numQ({ prompt:t, answer:q,
      hints:[`Räkna ${tot} / ${per}. Vad ska du göra med resten?`, `${tot} / ${per} = ${q} rest ${r}. Räcker resten till en hel grupp till?`],
      solution:`${tot} / ${per} = ${q} rest ${r}. Resten ${r} räcker inte till en hel grupp, så svaret är ${q}. Du avrundar nedåt.`,
      wrongs:[[q + 1, `Blir den sista gruppen hel? Det är bara ${r} kvar.`], [r, `${r} är resten. Frågan gäller hela grupper.`]] }); },
  restenSvaret2(){ const { per, q, r, tot } = delning(3, 8, 3, 9);
    const t = pick([`${tot} elever spelar i lag med ${per} i varje lag. De som blir över är domare. Hur många blir domare?`,
      `Elias har ${tot} kort. Elias lägger dem i rader med ${per} i varje rad. Hur många kort blir över?`,
      `${tot} äpplen läggs i påsar med ${per} i varje. Äpplena som blir över äter klassen upp. Hur många äpplen äter klassen?`]);
    return numQ({ prompt:t, answer:r,
      hints:[`Räkna ${tot} / ${per}. Vad frågar uppgiften efter?`, `${tot} / ${per} = ${q} rest ${r}. Frågan gäller det som blir över.`],
      solution:`${tot} / ${per} = ${q} rest ${r}. Här är resten själva svaret: ${r}.`,
      wrongs:[[q, `${q} är antalet hela grupper. Frågan gäller det som blir över.`], [q + 1, 'Frågan gäller det som blir över. Hur stor är resten?']] }); },

  /* Spår 3 */
  vilketTal3(){ const d = rnd(3, 9), q = rnd(4, 12), r = rnd(1, d - 1), ans = q*d + r;
    return numQ({ prompt:`När jag delar ett tal med ${d} blir det ${q} rest ${r}. Vilket är talet?`, answer:ans,
      hints:['Räkna baklänges. Hur kan du kontrollera en division?', `${q} grupper med ${d} i varje är ${q*d}. Lägg till resten.`],
      solution:`${q} · ${d} + ${r} = ${q*d} + ${r} = ${ans}. Kontroll: ${ans} / ${d} = ${q} rest ${r}.`,
      wrongs:[[q*d, 'Du glömde resten. Vad ska läggas till?'], [q*d - r, 'Resten ska läggas till, inte dras bort.'], [q + r, `${q} är antalet grupper med ${d} i varje. Hur många är det sammanlagt?`]] }); },
  boken3(){ const per = rnd(6, 12), q = rnd(12, 30), r = rnd(2, per - 1), sid = q*per + r, namn = pick(NAMN), dagar = Math.random() < .5;
    return numQ({ prompt:`En bok har ${sid} sidor. ${namn} läser ${per} sidor varje dag. ${dagar ? 'Hur många dagar tar det att läsa ut boken?' : 'Hur många sidor läser ' + namn + ' den sista dagen?'}`, answer:dagar ? q + 1 : r,
      hints:[`Räkna ${sid} / ${per}. Vad betyder resten här?`, `${sid} / ${per} = ${q} rest ${r}. ${dagar ? `De sista ${r} sidorna tar en dag till.` : `Efter ${q} dagar är det ${r} sidor kvar.`}`],
      solution:`${sid} / ${per} = ${q} rest ${r}. ${dagar ? `Det tar ${q} hela dagar och en dag till för de sista ${r} sidorna: ${q + 1} dagar.` : `De sista ${r} sidorna läses den sista dagen.`}`,
      wrongs:dagar ? [[q, `Då är det ${r} sidor kvar. Behövs det en dag till?`], [r, `${r} är resten. Hur många dagar blir det?`]] : [[q, `${q} är antalet hela dagar. Hur många sidor är kvar sedan?`], [per, `Läser ${namn} ${per} sidor den sista dagen? Hur många sidor är kvar?`]] }); },
  sammaRest3(){ const [a, b] = pick([[3, 4], [3, 5], [4, 5], [2, 5], [2, 3]]), l = a*b, r = rnd(1, Math.min(a, b) - 1);
    const x = l*rnd(2, 5) + r, L = x - rnd(1, l - 1), H = L + l, mx = Math.max(a, b), mn = Math.min(a, b);
    const lista = []; for (let v = L + 1; v < H; v++) if (v % mx === r) lista.push(v);
    return numQ({ prompt:`Vilket tal mellan ${L} och ${H} ger resten ${r} både när du delar med ${a} och när du delar med ${b}?`, answer:x,
      hints:[`Vilka tal mellan ${L} och ${H} ger resten ${r} när du delar med ${mx}?`, `Det är ${andList(lista)}. Vilket av dem ger också resten ${r} när du delar med ${mn}?`],
      solution:`${x} / ${a} = ${(x - r)/a} rest ${r} och ${x} / ${b} = ${(x - r)/b} rest ${r}.`,
      wrongs:lista.filter(v => v !== x).map(v => [v, `Kontrollera ${v} / ${mn}. Blir resten ${r}?`]) }); },
  forStorRest3(){ const d = rnd(4, 9), q = rnd(3, 9), r = rnd(1, d - 2), n = q*d + r, namn = pick(NAMN);
    const opt = [`Resten är för stor. Det räcker till en grupp till, så svaret är ${q} rest ${r}.`, `Svaret är rätt, eftersom ${q - 1} · ${d} + ${r + d} = ${n}.`, `Resten ska alltid vara 0, så svaret är ${q}.`];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${namn} räknade ${n} / ${d} och fick ${q - 1} rest ${r + d}. Vad stämmer?`, options:opt, answer:opt[0],
      hints:[`Jämför resten ${r + d} med ${d}. Vad märker du?`, `Resten måste vara mindre än det du delar med. Får ${d} plats i ${r + d} en gång till?`],
      solution:`Resten ${r + d} är större än ${d}. Då ryms det en grupp till: ${n} / ${d} = ${q} rest ${r}. Resten måste alltid vara mindre än det du delar med.`,
      diagnose:() => `Inte riktigt. Kontrollen stämmer, men resten måste vara mindre än ${d}. Är den det?` }); }
};

/* ---------- Del 5: Vem fick mest? (matematik-ak4-brak-del-av-helhet) ---------- */
const MAT = ['pizza', 'pannkaka', 'tårta', 'chokladkaka'];
const B = {
  /* Spår 1 */
  fargad1(){ let d, n; do { d = rnd(3, 8); n = rnd(1, d - 1); } while (2*n === d);
    return choiceQ({ instr:'Välj det bråk som stämmer.', prompt:'Hur stor del av remsan är färgad?', figure:F.remsor([[d, n]]),
      options:[`${n}/${d}`, `${d - n}/${d}`, `${d}/${n}`], answer:`${n}/${d}`,
      hints:['Hur många lika stora delar är remsan delad i? Det blir nämnaren.', `Remsan har ${d} delar och ${n} av dem ${n === 1 ? 'är färgad' : 'är färgade'}.`],
      solution:`Remsan är delad i ${d} lika stora delar. ${n} ${n === 1 ? 'är färgad' : 'är färgade'}. Det är ${n}/${d}.`,
      diagnose:() => 'Inte riktigt. Nämnaren är alla delar. Täljaren är de färgade delarna. Räkna båda.' }); },
  taljareNamnare1(){ const d = rnd(3, 9), n = rnd(1, d - 1), nam = Math.random() < .5;
    const opt = ['Hur många lika stora delar helheten är delad i', 'Hur många av delarna vi har', 'Hur många hela saker det finns'];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Titta på bråket ${n}/${d}. Vad visar ${nam ? 'nämnaren ' + d : 'täljaren ' + n}?`, options:opt, answer:nam ? opt[0] : opt[1],
      hints:['Nämnaren står under strecket. Täljaren står över strecket.', nam ? 'Nämnaren säger hur många lika stora delar det finns.' : 'Täljaren säger hur många delar vi har.'],
      solution:nam ? `Nämnaren ${d} visar att helheten är delad i ${d} lika stora delar.` : `Täljaren ${n} visar att vi har ${n} av delarna.`,
      diagnose:() => 'Inte riktigt. Tänk på en pizza som är delad i bitar. Vilket tal visar antalet bitar, och vilket visar hur många du tar?' }); },
  jamforStambrak1(){ const [a, b] = shuffle([2,3,4,5,6,8]).slice(0, 2), st = Math.min(a, b);
    return choiceQ({ instr:'Välj det bråk som är störst.', prompt:`Vilket bråk är störst: 1/${a} eller 1/${b}?`, figure:F.remsor([[a, 1], [b, 1]]),
      options:[`1/${a}`, `1/${b}`, 'De är lika stora'], answer:`1/${st}`,
      hints:['Titta på remsorna. Vilken färgad bit är längst?', 'Ju fler delar helheten delas i, desto mindre blir varje del.'],
      solution:`1/${st} är störst. Helheten är delad i färre delar, så varje del blir större.`,
      diagnose:() => 'Inte riktigt. En större nämnare betyder fler delar. Blir delarna då större eller mindre?' }); },
  delAvAntal1(){ let tot, n; do { tot = rnd(5, 9); n = rnd(2, tot - 2); } while (2*n === tot);
    const [helt, del] = pick([[`I en skål ligger ${tot} frukter. ${n} av dem är äpplen.`, 'frukterna är äpplen'],
      [`I ett pennskrin finns ${tot} pennor. ${n} av dem är blå.`, 'pennorna är blå'],
      [`I en låda finns ${tot} bollar. ${n} av dem är fotbollar.`, 'bollarna är fotbollar']]);
    return choiceQ({ instr:'Välj det bråk som stämmer.', prompt:`${helt} Hur stor del av ${del}?`,
      options:[`${n}/${tot}`, `${tot - n}/${tot}`, `${tot}/${n}`], answer:`${n}/${tot}`,
      hints:['Hur många är det sammanlagt? Det blir nämnaren.', `Det är ${tot} sammanlagt och ${n} av dem det gäller.`],
      solution:`Det är ${tot} sammanlagt, så nämnaren är ${tot}. ${n} av dem det gäller, så täljaren är ${n}. Svaret är ${n}/${tot}.`,
      diagnose:() => 'Inte riktigt. Nämnaren är hur många det är sammanlagt. Täljaren är hur många det gäller.' }); },

  /* Spår 2 */
  tecken2(){ const typ = rnd(0, 2); let A, B, ans, why;
    if (typ === 0) { const [a, b] = shuffle([3,4,5,6,8,10]).slice(0, 2), n = rnd(1, 2); A = `${n}/${a}`; B = `${n}/${b}`; ans = a < b ? '>' : '<'; why = 'Täljarna är lika. Den med minst nämnare har störst delar.'; }
    else if (typ === 1) { const d = rnd(5, 10), [x, y] = shuffle(Array.from({length:d - 1}, (_, i) => i + 1)).slice(0, 2); A = `${x}/${d}`; B = `${y}/${d}`; ans = x > y ? '>' : '<'; why = 'Nämnarna är lika, så delarna är lika stora. Den med flest delar är störst.'; }
    else { const [a, b] = pick([[1, 2], [1, 3], [1, 4], [2, 3], [3, 4], [2, 5]]), m = rnd(2, 3); [A, B] = shuffle([`${a}/${b}`, `${a*m}/${b*m}`]); ans = '='; why = `${a}/${b} och ${a*m}/${b*m} är lika stora. Varje del är delad i ${m} mindre delar.`; }
    return choiceQ({ instr:'Välj <, > eller =.', prompt:`Vilket tecken ska stå i rutan? ${A} ☐ ${B}`, options:['<', '>', '='], answer:ans,
      hints:['Är täljarna lika, eller är nämnarna lika? Rita gärna två remsor.', typ === 2 ? 'Rita båda bråken på lika långa remsor. Är de färgade delarna lika långa?' : why],
      solution:`${A} ${ans} ${B}. ${why}`,
      diagnose:() => 'Inte riktigt. Tecknet öppnar sig mot det största talet. Vilket bråk är störst?' }); },
  vemMest2(){ const [p, q] = tvaNamn(), mat = pick(MAT), typ = rnd(0, 2); let f1, f2, v;
    if (typ === 0) { const [a, b] = shuffle([3,4,5,6,8]).slice(0, 2); f1 = `1/${a}`; f2 = `1/${b}`; v = a < b ? 1 : 2; }
    else if (typ === 1) { const d = pick([5, 6, 8]), [x, y] = shuffle(Array.from({length:d - 1}, (_, i) => i + 1)).slice(0, 2); f1 = `${x}/${d}`; f2 = `${y}/${d}`; v = x > y ? 1 : 2; }
    else { f1 = '1/2'; f2 = pick(['2/4', '3/6', '4/8']); v = 0; }
    const opt = [p, q, 'De åt lika mycket'], ans = v === 1 ? p : v === 2 ? q : opt[2];
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`${p} äter ${f1} av en ${mat}. ${q} äter ${f2} av en likadan ${mat}. Vem äter mest?`, options:opt, answer:ans,
      hints:['Rita två lika stora remsor och färga bråken.', typ === 0 ? 'Ju fler delar helheten delas i, desto mindre blir varje del.' : typ === 1 ? 'Delarna är lika stora. Vem har flest delar?' : 'Hur många fjärdedelar, sjättedelar eller åttondelar är en halv?'],
      solution:v ? `${v === 1 ? p : q} äter mest. ${v === 1 ? f1 : f2} är större än ${v === 1 ? f2 : f1}.` : `De äter lika mycket. ${f2} är lika mycket som 1/2.`,
      diagnose:() => 'Inte riktigt. Jämför bråken. Är täljarna eller nämnarna lika?' }); },
  minstStorst2(){ const minst = Math.random() < .5, enhet = Math.random() < .5; let br, val;
    if (enhet) { const ds = shuffle([2,3,4,5,6,8,10]).slice(0, 3); br = ds.map(d => `1/${d}`); val = br[ds.indexOf(minst ? Math.max(...ds) : Math.min(...ds))]; }
    else { const d = pick([5, 6, 8, 10]), ns = shuffle(Array.from({length:d - 1}, (_, i) => i + 1)).slice(0, 3); br = ns.map(n => `${n}/${d}`); val = br[ns.indexOf(minst ? Math.min(...ns) : Math.max(...ns))]; }
    return choiceQ({ instr:`Välj det bråk som är ${minst ? 'minst' : 'störst'}.`, prompt:`Vilket bråk är ${minst ? 'minst' : 'störst'}: ${andList(br).replace(' och ', ' eller ')}?`, options:br, answer:val,
      hints:['Är täljarna lika eller nämnarna lika?', enhet ? 'Täljarna är lika. Ju större nämnare, desto mindre delar.' : 'Nämnarna är lika, så delarna är lika stora. Räkna delarna.'],
      solution:`${val} är ${minst ? 'minst' : 'störst'}. ${enhet ? 'Alla har täljaren 1, så det beror på hur stora delarna är.' : 'Alla har samma nämnare, så det beror på hur många delar det är.'}`,
      diagnose:() => enhet ? 'Inte riktigt. En stor nämnare ger många små delar. Vilken del är minst?' : 'Inte riktigt. Delarna är lika stora. Vilket bråk har minst eller flest delar?' }); },
  inteDel2(){ let tot, n; do { tot = rnd(6, 12); n = rnd(2, tot - 2); } while (2*n === tot);
    const sak = pick([['kulor', 'blå'], ['pennor', 'röda'], ['elever i gruppen', 'cyklar till skolan'], ['blommor', 'gula']]);
    const verb = sak[0] === 'elever i gruppen' ? `${n} av dem ${sak[1]}` : `${n} av dem är ${sak[1]}`;
    const fraga = sak[0] === 'elever i gruppen' ? 'Hur stor del av eleverna cyklar inte?' : `Hur stor del av ${sak[0]}na är inte ${sak[1]}?`;
    return choiceQ({ instr:'Välj det bråk som stämmer.', prompt:`Det finns ${tot} ${sak[0]}. ${cap(verb)}. ${fraga}`,
      options:[`${tot - n}/${tot}`, `${n}/${tot}`, `${tot}/${tot - n}`], answer:`${tot - n}/${tot}`,
      hints:['Hur många gäller frågan? Det är inte de som nämns i texten.', `${tot} − ${n} = ${tot - n}. Hur många är det sammanlagt?`],
      solution:`${tot} − ${n} = ${tot - n}. ${tot - n} av ${tot} gäller frågan, alltså ${tot - n}/${tot}.`,
      diagnose:() => 'Inte riktigt. Läs frågan igen. Den handlar om dem som inte nämns. Hur många är de?' }); },

  /* Spår 3 */
  saknadBit3(){ const [a, b] = shuffle([3,4,5,6,8,10]).slice(0, 2), st = Math.max(a, b);
    return choiceQ({ instr:'Välj det bråk som är störst.', prompt:`Vilket bråk är störst: ${a - 1}/${a} eller ${b - 1}/${b}?`,
      options:[`${a - 1}/${a}`, `${b - 1}/${b}`, 'De är lika stora'], answer:`${st - 1}/${st}`,
      hints:['Hur stor bit saknas till en hel i varje bråk?', `Det saknas 1/${a} och 1/${b}. Vilken bit är minst?`],
      solution:`Till en hel saknas 1/${a} och 1/${b}. 1/${st} är den minsta biten. Därför är ${st - 1}/${st} störst.`,
      diagnose:() => 'Inte riktigt. Båda bråken saknar en bit för att bli en hel. Där den saknade biten är minst är bråket störst.' }); },
  ella3(){ const namn = pick(NAMN); let s, q, p;
    do { s = rnd(2, 4); q = rnd(s + 1, 8); p = rnd(2, q - 1); } while (p*s <= q);
    const [x, y] = shuffle([2,3,4,5,6]).slice(0, 2), m = rnd(2, 3), [u, v] = shuffle([3,4,5,7,9].filter(z => z > m)).slice(0, 2);
    const ratt = `${p}/${q} och 1/${s}`;
    return choiceQ({ instr:'Välj det par som visar det.', prompt:`${namn} säger: ”Ju större nämnare, desto mindre bråk.” Vilket par visar att det inte alltid stämmer?`,
      options:[ratt, `1/${x} och 1/${y}`, `${m}/${u} och ${m}/${v}`], answer:ratt,
      hints:['I vilket par har bråket med den största nämnaren ändå störst värde?', `Jämför ${p}/${q} och 1/${s}. Rita gärna remsor.`],
      solution:`${p}/${q} har större nämnare än 1/${s}, men ${p}/${q} är ändå större. Regeln gäller bara när täljarna är lika.`,
      diagnose:() => 'Inte riktigt. När täljarna är lika stämmer regeln. Leta efter ett par där täljarna är olika.' }); },
  delaRattvist3(){ const [p, q, r] = shuffle(NAMN).slice(0, 3), [[a, b], c] = pick([[[2, 4], [1, 4]], [[3, 6], [1, 2]], [[2, 3], [1, 6]], [[4, 4], [1, 2]]]);
    const l = a === b ? a : Math.max(a, b) % Math.min(a, b) === 0 ? Math.max(a, b) : a*b;
    const tot = l*rnd(2, Math.floor(48/l)), pa = tot/a, pb = tot/b, ans = tot - pa - pb;
    return numQ({ prompt:`${tot} kulor ska delas. ${p} får 1/${a}, ${q} får 1/${b} och ${r} får resten. Hur många kulor får ${r}?`, answer:ans,
      hints:[`Hur många är 1/${a} av ${tot}? Och 1/${b} av ${tot}?`, `${p} får ${pa} och ${q} får ${pb}. Hur många är kvar av ${tot}?`],
      solution:`1/${a} av ${tot} är ${pa}. 1/${b} av ${tot} är ${pb}. ${tot} − ${pa} − ${pb} = ${ans}. Det är ${c[0]}/${c[1]} av kulorna.`,
      wrongs:[[pa, `Det är vad ${p} får. Hur många blir kvar till ${r}?`], [pb, `Det är vad ${q} får. Hur många blir kvar till ${r}?`], [pa + pb, `Det är vad ${p} och ${q} får tillsammans. Hur många blir kvar?`]] }); },
  likaMycket3(){ const [p, q] = tvaNamn(), mat = pick(MAT), [a, b] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5]]), m = rnd(2, 3), lika = Math.random() < .5;
    const f2 = lika ? `${a*m}/${b*m}` : `${a*m + pick([1, -1])}/${b*m}`, n2 = +f2.split('/')[0];
    if (n2 <= 0 || n2 >= b*m) return B.likaMycket3();
    const v = lika ? 0 : (n2 > a*m ? 2 : 1), opt = [p, q, 'De har lika mycket'], ans = v === 0 ? opt[2] : v === 1 ? p : q;
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`${p} har ${a}/${b} av en ${mat}. ${q} har ${f2} av en likadan ${mat}. Vem har mest?`, options:opt, answer:ans,
      hints:[`Dela varje del i ${a}/${b} i ${m} mindre delar. Hur många av de ${b*m} delarna har du då?`, `${a}/${b} är lika mycket som ${a*m}/${b*m}. Jämför med ${f2}.`],
      solution:`${a}/${b} = ${a*m}/${b*m}. ${v === 0 ? 'De har alltså lika mycket.' : `${f2} är ${v === 2 ? 'mer' : 'mindre'} än ${a*m}/${b*m}, så ${v === 1 ? p : q} har mest.`}`,
      diagnose:() => 'Inte riktigt. Gör om bråken så att de har samma nämnare. Jämför sedan täljarna.' }); }
};

/* ---------- Del 6: Bråk av ett antal (matematik-ak4-brak-av-ett-antal) ---------- */
const BA = {
  /* Spår 1 */
  enDel1(){ const d = rnd(2, 5), k = rnd(2, 6), tot = d*k;
    return numQ({ prompt:`Hur mycket är 1/${d} av ${tot}?`, answer:k, figure:F.prickar(tot, 'prickar'),
      hints:[`Om du delar ${tot} i ${d} lika stora grupper, hur många blir det i varje grupp?`, `Räkna ${tot} / ${d}.`],
      solution:`1/${d} av ${tot} är en av ${d} lika stora grupper. ${tot} / ${d} = ${k}.`,
      wrongs:[[tot - d, 'Du drog bort. Dela i lika stora grupper i stället.'], [tot*d, `Du räknade gånger. 1/${d} är en del, så det blir mindre än ${tot}.`]] }); },
  stolar1(){ const d = rnd(3, 8), k = rnd(2, 6), tot = d*k;
    const [helt, del] = pick([[`Det finns ${tot} stolar i salen. 1/${d} av stolarna är blå.`, 'Hur många stolar är blå?'],
      [`Det finns ${tot} böcker på hyllan. 1/${d} av böckerna handlar om djur.`, 'Hur många böcker handlar om djur?'],
      [`I en burk finns ${tot} knappar. 1/${d} av knapparna är röda.`, 'Hur många knappar är röda?']]);
    return numQ({ prompt:`${helt} ${del}`, answer:k,
      hints:[`1/${d} betyder en av ${d} lika stora grupper. Vilket räknesätt passar?`, `Räkna ${tot} / ${d}.`],
      solution:`${tot} / ${d} = ${k}. 1/${d} av ${tot} är ${k}.`,
      wrongs:[[tot - k, `Det är de som inte är det frågan gäller. Hur många är 1/${d}?`], [d, `${d} är nämnaren. Hur många blir det i varje grupp?`]] }); },
  delaForst1(){ const d = pick([3, 5]), n = rnd(2, d - 1), k = rnd(2, 5), tot = d*k, ans = n*k;
    return numQ({ prompt:`Räkna ${n}/${d} av ${tot}. Dela först med nämnaren och räkna sedan gånger täljaren.`, answer:ans,
      hints:[`Vad blir ${tot} / ${d}? Det är 1/${d}.`, `${tot} / ${d} = ${k}. Du ska ha ${n} sådana grupper: ${k} · ${n}.`],
      solution:`${tot} / ${d} = ${k}. ${k} · ${n} = ${ans}. ${n}/${d} av ${tot} är ${ans}.`,
      wrongs:[[k, `Det är 1/${d}. Hur många grupper ska du ta?`], [tot - ans, `Det är det som blir kvar. Hur mycket är ${n}/${d}?`]] }); },
  inteDetDar1(){ const d = rnd(3, 8), k = rnd(2, 6), tot = d*k, ans = tot - k;
    return numQ({ prompt:`Det finns ${tot} stolar i salen. 1/${d} av stolarna är blå. Hur många stolar är inte blå?`, answer:ans,
      hints:[`Hur många stolar är blå? Räkna ${tot} / ${d}.`, `${k} stolar är blå. Hur många är kvar av ${tot}?`],
      solution:`${tot} / ${d} = ${k} blå stolar. ${tot} − ${k} = ${ans} stolar är inte blå.`,
      wrongs:[[k, `${k} stolar är blå. Frågan gäller de stolar som inte är blå.`]] }); },

  /* Spår 2 */
  fleraDelar2(){ let d, n; do { d = rnd(3, 10); n = rnd(2, d - 1); } while (gcd(n, d) !== 1);
    const k = rnd(2, 10), tot = d*k, ans = n*k;
    return numQ({ prompt:`Hur mycket är ${n}/${d} av ${tot}?`, answer:ans,
      hints:[`Börja med 1/${d}. Vad blir ${tot} / ${d}?`, `1/${d} av ${tot} är ${k}. Ta ${n} sådana: ${k} · ${n}.`],
      solution:`${tot} / ${d} = ${k}. ${k} · ${n} = ${ans}.`,
      wrongs:[[k, `Det är 1/${d}. Hur många delar ska du ta?`], [tot/n, `Dela först med nämnaren ${d}, inte med täljaren.`]] }); },
  kritor2(){ const [[a, b], [c, e]] = pick([[[3, 8], [1, 4]], [[1, 3], [1, 6]], [[2, 5], [1, 10]], [[1, 2], [1, 3]], [[1, 4], [1, 2]]]);
    const l = Math.max(b, e) % Math.min(b, e) === 0 ? Math.max(b, e) : b*e, tot = l*rnd(2, Math.floor(60/l));
    const r = tot/b*a, g = tot/e*c, ans = tot - r - g;
    return numQ({ prompt:`I en låda finns ${tot} kritor. ${a}/${b} av kritorna är röda och ${c}/${e} är gula. Resten är blå. Hur många kritor är blå?`, answer:ans,
      hints:['Hur många röda och hur många gula kritor finns det?', `${a}/${b} av ${tot} är ${r} och ${c}/${e} av ${tot} är ${g}. Hur många är kvar?`],
      solution:`Röda: ${tot} / ${b} · ${a} = ${r}. Gula: ${tot} / ${e} · ${c} = ${g}. Blå: ${tot} − ${r} − ${g} = ${ans}.`,
      wrongs:[[r, 'Det är de röda. Hur många är blå?'], [g, 'Det är de gula. Hur många är blå?'], [r + g, 'Det är de röda och gula tillsammans. Hur många är kvar?']] }); },
  stapel2(){ const d = rnd(3, 8), n = rnd(2, d - 1), k = rnd(2, 9), tot = d*k, ans = n*k;
    return numQ({ prompt:`Stapelmodellen visar ${tot} uppdelat i ${d} lika stora rutor. Hur mycket är ${n}/${d} av ${tot}?`, answer:ans, figure:F.stapel(tot, d),
      hints:[`Hur mycket är en ruta värd? Räkna ${tot} / ${d}.`, `En ruta är ${k}. Du ska ha ${n} rutor.`],
      solution:`En ruta är ${tot} / ${d} = ${k}. ${n} rutor är ${n} · ${k} = ${ans}.`,
      wrongs:[[k, `Det är en ruta. Hur många rutor ska du ta?`], [tot - ans, `Det är rutorna som blir kvar. Hur mycket är ${n} rutor?`]] }); },
  jamforAntal2(){ let a, b, A, B; do { a = rnd(2, 6); b = rnd(2, 6); A = a*rnd(2, 8); B = b*rnd(2, 8); } while (a === b);
    const va = A/a, vb = B/b, opt = [`1/${a} av ${A}`, `1/${b} av ${B}`, 'De är lika mycket'], ans = va > vb ? opt[0] : vb > va ? opt[1] : opt[2];
    return choiceQ({ instr:'Välj det som är mest.', prompt:`Vilket är mest: 1/${a} av ${A} eller 1/${b} av ${B}?`, options:opt, answer:ans,
      hints:['Räkna ut båda innan du väljer.', `1/${a} av ${A} är ${A} / ${a}. 1/${b} av ${B} är ${B} / ${b}.`],
      solution:`1/${a} av ${A} = ${va}. 1/${b} av ${B} = ${vb}. ${va === vb ? 'De är lika mycket.' : `${va > vb ? opt[0] : opt[1]} är mest.`}`,
      diagnose:() => 'Inte riktigt. Det räcker inte att titta på bråket. Räkna ut båda delarna.' }); },

  /* Spår 3 */
  baklanges3(){ let d, n; do { d = rnd(3, 8); n = rnd(2, d - 1); } while (gcd(n, d) !== 1);
    const k = rnd(2, 8), x = d*k, v = n*k;
    return numQ({ prompt:`${n}/${d} av ett tal är ${v}. Vilket är talet?`, answer:x,
      hints:[`${v} är ${n} delar. Hur mycket är en del?`, `En del är ${v} / ${n} = ${k}. Hela talet är ${d} delar.`],
      solution:`${n} delar är ${v}, så en del är ${v} / ${n} = ${k}. Hela talet är ${d} · ${k} = ${x}.`,
      wrongs:[[v*d, `Du räknade ${v} · ${d}. Men ${v} är ${n} delar, inte en. Hur mycket är en del?`], [k, `${k} är en del. Hur många delar är hela talet?`]] }); },
  miraJamfor3(){ const namn = pick(NAMN); let n1, d1, n2, d2, A, B;
    do { [d1, d2] = [rnd(3, 6), rnd(3, 6)]; n1 = rnd(1, d1 - 1); n2 = rnd(1, d2 - 1); A = d1*rnd(3, 9); B = d2*rnd(2, 6); }
    while (n1*d2 >= n2*d1 || A <= B || gcd(n1, d1) !== 1 || gcd(n2, d2) !== 1);
    const va = A/d1*n1, vb = B/d2*n2, opt = [`${n1}/${d1} av ${A}`, `${n2}/${d2} av ${B}`, 'De är lika mycket'], ans = va > vb ? opt[0] : vb > va ? opt[1] : opt[2];
    return choiceQ({ instr:'Räkna ut båda och välj.', prompt:`${namn} säger: ”${n1}/${d1} av ${A} måste vara mindre än ${n2}/${d2} av ${B}, för ${n1}/${d1} är mindre än ${n2}/${d2}.” Vilket är mest?`, options:opt, answer:ans,
      hints:['Räcker det att jämföra bråken? Antalen är ju olika.', `Räkna: ${A} / ${d1} · ${n1} och ${B} / ${d2} · ${n2}.`],
      solution:`${n1}/${d1} av ${A} = ${va}. ${n2}/${d2} av ${B} = ${vb}. ${va === vb ? 'De är lika mycket.' : `${va > vb ? opt[0] : opt[1]} är mest.`} Det beror både på bråket och på antalet.`,
      diagnose:() => 'Inte riktigt. Räkna ut båda delarna. Antalet spelar också roll.' }); },
  helaKlossar3(){ const [a, b] = pick([[3, 4], [2, 5], [3, 5], [4, 6], [2, 7]]), l = a*b/gcd(a, b), x = l*rnd(1, Math.floor(60/l)), L = x - rnd(1, l - 1), H = L + l;
    return numQ({ prompt:`Ett antal klossar ligger mellan ${L} och ${H}. Det går att ta 1/${a} av klossarna och 1/${b} av klossarna, och det blir hela klossar varje gång. Hur många klossar är det?`, answer:x,
      hints:[`Antalet måste gå att dela med både ${a} och ${b}. Vilka tal går att dela med ${Math.max(a, b)}?`, `Leta efter tal i ${a}:ans tabell som också finns i ${b}:ans tabell.`],
      solution:`${x} / ${a} = ${x/a} och ${x} / ${b} = ${x/b}. Båda går jämnt ut. Det är ${x} klossar.`,
      wrongs:[] }); },
  tvaSteg3(){ const namn = pick(NAMN), [a, b] = pick([[3, 4], [4, 3], [2, 3], [3, 2], [5, 2], [2, 5]]), t = a*b*rnd(2, Math.floor(60/(a*b)));
    const g1 = t/a, kvar = t - g1, g2 = kvar/b, ans = kvar - g2;
    return numQ({ prompt:`${namn} har ${t} klistermärken. ${namn} ger bort 1/${a} av dem till en kompis. Sedan ger ${namn} bort 1/${b} av dem som är kvar till en annan kompis. Hur många klistermärken har ${namn} kvar?`, answer:ans,
      hints:[`Ta det i två steg. Hur många är kvar efter första gången?`, `Först ${t} / ${a} = ${g1}, och ${t} − ${g1} = ${kvar}. Ta sedan 1/${b} av ${kvar}.`],
      solution:`${t} / ${a} = ${g1}. ${t} − ${g1} = ${kvar}. ${kvar} / ${b} = ${g2}. ${kvar} − ${g2} = ${ans}.`,
      wrongs:[[kvar, 'Det är kvar efter första gången. Vad händer sedan?'], [t - t/a - t/b, `Den andra gången är det 1/${b} av dem som är kvar, inte av alla ${t}.`]] }); }
};

omrade({
  arskurs:4, amne:'matematik', omrade:'taluppfattning-och-tals-anvandning', namn:'Taluppfattning och tals användning',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak4-stora-tal', spar:1, uppgift:S.siffransVarde1 },
    { del:'matematik-ak4-avrunda-och-uppskatta', spar:1, uppgift:A.tiotal1 },
    { del:'matematik-ak4-skriftlig-multiplikation', spar:1, uppgift:M.medVaxling1 },
    { del:'matematik-ak4-division-med-rest', spar:2, uppgift:D.avrundaUpp2 },
    { del:'matematik-ak4-brak-del-av-helhet', spar:2, uppgift:B.tecken2 },
    { del:'matematik-ak4-brak-av-ett-antal', spar:3, uppgift:BA.baklanges3 },
    { del:'matematik-ak4-stora-tal', spar:3, uppgift:S.byggTal3 },
    { del:'matematik-ak4-skriftlig-multiplikation', spar:3, uppgift:M.saknadSiffra3 }
  ],
  delar:{
    'matematik-ak4-stora-tal':{
      titel:'Hur stort är en miljon?',
      forklaring:[
        'Vi skriver tal med siffrorna 0–9. Det är [[positionssystemet]]: siffrans plats bestämmer vad den är värd.',
        'Platserna heter ental, tiotal, hundratal, [[tusental]] och så vidare. Varje plats åt vänster är värd tio gånger mer.',
        'En nolla håller platsen. I 40 500 visar nollorna att det inte finns några tusental, tiotal eller ental.',
        'När du jämför tal börjar du till vänster. Ett tal med fler siffror är större. En [[miljon]] skrivs 1 000 000.'
      ],
      exempel:{ titel:'Exempel: Vad är 4 värd i 304 052?', steg:['Räkna platserna från höger: ental 2, tiotal 5, hundratal 0, tusental 4.','4 står på tusentalens plats.','4 är värd 4 000.'] },
      ord:{
        'positionssystemet':'Sättet vi skriver tal på. Siffrans plats bestämmer vad den är värd.',
        'tusental':'Platsen som är värd tusen. I 4 052 är 4 tusentalssiffran.',
        'miljon':'Tusen tusen. Skrivs 1 000 000.'
      },
      antal:8,
      spar:{
        1:[S.siffransVarde1, S.skrivSiffror1, S.jamfor1, S.merMindre1],
        2:[S.siffransVarde2, S.skrivSiffror2, S.minstStorst2, S.merMindre2],
        3:[S.byggTal3, S.vemHarRatt3, S.hurManga3, S.mittEmellan3]
      }
    },
    'matematik-ak4-avrunda-och-uppskatta':{
      titel:'Avrunda och uppskatta',
      forklaring:[
        'Att [[avrunda]] är att byta ett tal mot det närmaste tiotalet, hundratalet eller tusentalet.',
        'Titta på siffran till höger om platsen du avrundar till. 0–4 avrundas nedåt. 5–9 avrundas uppåt. En [[tallinje]] visar vilket tal som ligger närmast.',
        'Avrundade tal är enkla att räkna med i huvudet. Då gör du ett [[överslag]]. Svaret blir ungefär, och det skrivs med tecknet ≈.'
      ],
      exempel:{ titel:'Exempel: Ungefär hur mycket är 296 + 413?', steg:['Avrunda till närmaste hundratal. 296 har tiotalssiffran 9, så det blir 300.','413 har tiotalssiffran 1, så det blir 400.','300 + 400 = 700. Alltså är 296 + 413 ≈ 700.'] },
      ord:{
        'avrunda':'Byta ett tal mot det närmaste tiotalet, hundratalet eller tusentalet.',
        'tallinje':'En linje där talen står i ordning. Till höger blir talen större.',
        'överslag':'En ungefärlig uträkning med avrundade tal.'
      },
      antal:8,
      spar:{
        1:[A.tiotal1, A.hundraLinje1, A.vilkenSiffra1, A.overslag1],
        2:[A.hundratal2, A.tusental2, A.overslagHundra2, A.ungefarTusen2],
        3:[A.gransTal3, A.tvaVillkor3, A.rimligt3, A.overslagGanger3]
      }
    },
    'matematik-ak4-skriftlig-multiplikation':{
      titel:'Skriftlig multiplikation',
      forklaring:[
        'I en [[uppställning]] skriver du talen under varandra, ental under ental.',
        'Börja med entalen, sedan tiotalen och hundratalen. Blir det tio eller fler [[växlar|växla]] du. Då skriver du en [[minnessiffra]] ovanför nästa plats.',
        'Minnessiffran läggs till efter att du har multiplicerat nästa siffra.',
        'Gör ett [[överslag]] först. Då ser du om svaret är rimligt.'
      ],
      exempel:{ titel:'Exempel: 38 · 2', steg:['Överslag: 40 · 2 = 80.','Entalen: 8 · 2 = 16. Skriv 6 och minnessiffran 1 ovanför tiotalen.','Tiotalen: 3 · 2 = 6. Lägg till minnessiffran: 6 + 1 = 7.','Svaret är 76. Det ligger nära 80, så det är rimligt.'] },
      ord:{
        'uppställning':'Talen skrivs under varandra, ental under ental och tiotal under tiotal.',
        'växla':'Byta tio ental mot ett tiotal, eller tio tiotal mot ett hundratal.',
        'minnessiffra':'Den lilla siffran ovanför nästa plats. Den läggs till efter multiplikationen.',
        'överslag':'En ungefärlig uträkning med avrundade tal.'
      },
      antal:8,
      spar:{
        1:[M.utanVaxling1, M.medVaxling1, M.delaUpp1, M.minnessiffra1],
        2:[M.treSiffror2, M.nollMitten2, M.fyraSiffror2, M.vardag2],
        3:[M.hittaFelet3, M.saknadSiffra3, M.storstaProdukt3, M.femGanger3]
      }
    },
    'matematik-ak4-division-med-rest':{
      titel:'Division med rest',
      forklaring:[
        'Ibland går en [[division]] inte jämnt ut. Det som blir över kallas [[rest]]. Resten är alltid mindre än det du delar med.',
        '17 / 5 = 3 rest 2. Det blir 3 grupper med 5 i varje, och 2 blir över.',
        'Frågan avgör vad du gör med resten. Ibland [[avrundar du uppåt|avrunda uppåt]], så att alla får plats. Ibland [[avrundar du nedåt|avrunda nedåt]], för att bara hela grupper räknas. Ibland är resten själva svaret.',
        'Du kan kontrollera med gånger: 3 · 5 + 2 = 17.'
      ],
      exempel:{ titel:'Exempel: 17 böcker, 5 på varje hylla', steg:['17 / 5 = 3 rest 2.','3 hyllor blir fulla. 2 böcker blir över.','Alla böcker ska få plats, så det behövs en hylla till.','Svaret är 4 hyllor. Du avrundar uppåt.'] },
      ord:{
        'division':'Att dela. Tecknet är /.',
        'rest':'Det som blir över när det inte räcker till en grupp till.',
        'avrunda uppåt':'Räkna en grupp till, så att alla får plats.',
        'avrunda nedåt':'Räkna bara de hela grupperna. Resten räcker inte.'
      },
      antal:8,
      spar:{
        1:[D.restKulor1, D.helaGrupper1, D.restDelat1, D.hurMangaBehovs1],
        2:[D.kortDivision2, D.avrundaUpp2, D.avrundaNed2, D.restenSvaret2],
        3:[D.vilketTal3, D.boken3, D.sammaRest3, D.forStorRest3]
      },
      skriv:{
        uppgift:'45 elever ska åka minibuss till en utflykt. Varje minibuss har 8 platser. Skriv hur många minibussar som behövs. Förklara vad resten betyder och varför du avrundar som du gör.',
        checklista:['Har du skrivit divisionen och svaret med rest?','Har du skrivit vad resten betyder?','Har du förklarat om du avrundar uppåt eller nedåt, och varför?','Har du skrivit hur många minibussar som behövs?'],
        exempel:'Du kan börja så här: ”Jag räknar 45 / 8. Det blir …”',
        modell:{
          1:'45 / 8 = 5 rest 5. Det blir 5 fulla minibussar. 5 elever blir över. De måste också få åka. Därför behövs det 6 minibussar.',
          2:'Jag räknar 45 / 8 = 5 rest 5, eftersom 5 · 8 = 40 och 45 − 40 = 5. Resten betyder att 5 elever inte får plats i de fem bussarna. Alla ska med, så jag avrundar uppåt. Det behövs 6 minibussar.',
          3:'45 / 8 = 5 rest 5. Kontroll: 5 · 8 + 5 = 45. Resten är 5 elever som inte ryms i fem bussar. Eftersom alla ska med avrundar jag uppåt till 6 minibussar, även om den sista bara blir lite mer än halvfull. Om frågan i stället hade varit hur många bussar som blir helt fulla, hade svaret varit 5. Frågan avgör vad man gör med resten.'
        }
      }
    },
    'matematik-ak4-brak-del-av-helhet':{
      titel:'Vem fick mest?',
      forklaring:[
        'Ett [[bråk]] visar en del av något, till exempel 1/4. Helheten är delad i lika stora delar.',
        '[[Nämnaren|nämnare]] står under strecket. Den visar hur många lika stora delar helheten är delad i. [[Täljaren|täljare]] står över strecket. Den visar hur många delar vi har.',
        'Ju fler delar helheten delas i, desto mindre blir varje del. Därför är 1/3 större än 1/5.',
        'Ett bråk kan också vara en del av ett antal. Om 3 av 7 frukter är äpplen, är 3/7 av frukterna äpplen.'
      ],
      exempel:{ titel:'Exempel: 1/3 eller 1/5 av en pizza?', steg:['Nämnarna är 3 och 5.','En pizza i 3 delar ger större bitar än en pizza i 5 delar.','1/3 är större än 1/5. Det skrivs 1/3 > 1/5.'] },
      ord:{
        'bråk':'En del av något, till exempel 1/4.',
        'nämnare':'Talet under strecket. Det visar hur många lika stora delar det finns.',
        'täljare':'Talet över strecket. Det visar hur många delar vi har.'
      },
      antal:8,
      spar:{
        1:[B.fargad1, B.taljareNamnare1, B.jamforStambrak1, B.delAvAntal1],
        2:[B.tecken2, B.vemMest2, B.minstStorst2, B.inteDel2],
        3:[B.saknadBit3, B.ella3, B.delaRattvist3, B.likaMycket3]
      }
    },
    'matematik-ak4-brak-av-ett-antal':{
      titel:'Bråk av ett antal',
      forklaring:[
        '1/3 av 12 betyder en av tre lika stora grupper av 12. Du delar 12 i 3 grupper: 12 / 3 = 4.',
        'Att ta en del av ett antal är alltså [[division]]. Du delar med [[nämnaren|nämnare]].',
        '2/3 av 12 är två sådana grupper. Dela först med nämnaren och räkna sedan gånger [[täljaren|täljare]]: 12 / 3 = 4 och 4 · 2 = 8.',
        'En [[stapelmodell]] hjälper dig att se delarna.'
      ],
      exempel:{ titel:'Exempel: 3/4 av 20', steg:['Dela först med nämnaren: 20 / 4 = 5. Det är 1/4.','Räkna sedan gånger täljaren: 5 · 3 = 15.','3/4 av 20 är 15.'] },
      ord:{
        'division':'Att dela. Tecknet är /.',
        'nämnare':'Talet under strecket. Det visar hur många lika stora grupper.',
        'täljare':'Talet över strecket. Det visar hur många grupper vi tar.',
        'stapelmodell':'En stapel som är delad i lika stora rutor. Den visar delarna av ett antal.'
      },
      antal:8,
      spar:{
        1:[BA.enDel1, BA.stolar1, BA.delaForst1, BA.inteDetDar1],
        2:[BA.fleraDelar2, BA.kritor2, BA.stapel2, BA.jamforAntal2],
        3:[BA.baklanges3, BA.miraJamfor3, BA.helaKlossar3, BA.tvaSteg3]
      }
    }
  }
});

})();
/* === SLUT: taluppfattning-och-tals-anvandning === */

/* === OMRÅDE: algebra === */
/* ==========================================================
   ELEVGUIDEN – MATEMATIK ÅRSKURS 4, OMRÅDET ALGEBRA
   Delar som i Lektionsguiden (se innehall/struktur.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje uppgift är en funktion som ger nya tal varje gång.
   Delat skrivs med / och gånger med · (som i Lektionsguiden för åk 4–6).
   ========================================================== */
(function(){

/* ---------- Figurer ---------- */
/* Balansvåg med text på vänster och höger sida */
function vag(v, h, aria){
  const sida = (x, t) => `<line x1="${x}" y1="40" x2="${x-48}" y2="82" stroke="currentColor" stroke-width="1.5"/><line x1="${x}" y1="40" x2="${x+48}" y2="82" stroke="currentColor" stroke-width="1.5"/><path d="M${x-55} 82 Q${x} 108 ${x+55} 82" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="${x}" y="78" text-anchor="middle">${t}</text>`;
  return `<svg viewBox="0 0 300 150" role="img" aria-label="${aria}"><line x1="150" y1="40" x2="150" y2="135" stroke="currentColor" stroke-width="3"/><line x1="115" y1="135" x2="185" y2="135" stroke="currentColor" stroke-width="3"/><line x1="60" y1="40" x2="240" y2="40" stroke="currentColor" stroke-width="3"/><circle cx="150" cy="40" r="5" style="fill:var(--n-terracotta)"/>${sida(60, v)}${sida(240, h)}</svg>`;
}
/* Rektangel av rutor: r rader med c i varje rad */
function rutnat(r, c){
  const s = Math.min(26, 240 / c, 120 / r), x0 = (280 - c*s) / 2;
  let t = '';
  for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) t += `<rect x="${x0 + j*s}" y="${10 + i*s}" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
  return `<svg viewBox="0 0 280 ${20 + r*s}" role="img" aria-label="En rektangel av rutor med ${r} rader och ${c} rutor i varje rad">${t}</svg>`;
}
/* En rad kuber syns, resten är gömt under ett papper (alltid lika stort, så att antalet rader inte syns) */
function gomda(c, p){
  const s = Math.min(26, 220 / c), x0 = (280 - c*s) / 2;
  let t = '';
  for (let j = 0; j < c; j++) t += `<rect x="${x0 + j*s}" y="10" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
  return `<svg viewBox="0 0 280 130" role="img" aria-label="En rad med ${c} kuber syns. Resten av de ${p} kuberna är gömda under ett papper."><rect x="${x0 - 6}" y="${16 + s}" width="${c*s + 12}" height="80" rx="6" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="1.5"/>${t}<text x="140" y="${62 + s}" text-anchor="middle">Gömda rader</text></svg>`;
}
/* Figurer i rad. Varje figur: { sq:[[x,y],…] } (kuber, y uppåt) eller { ln:[[x1,y1,x2,y2],…] } (stickor). */
function figurRad(figs, aria){
  const bb = figs.map(f => {
    const xs = [], ys = [];
    (f.sq || []).forEach(([x, y]) => { xs.push(x + 1); ys.push(y + 1); });
    (f.ln || []).forEach(([a, b, c, d]) => { xs.push(a, c); ys.push(b, d); });
    return { w: Math.max(...xs), h: Math.max(...ys) };
  });
  const gap = 1.4, totW = bb.reduce((s, b) => s + b.w, 0) + gap * (figs.length - 1), maxH = Math.max(...bb.map(b => b.h));
  const u = Math.min(26, 290 / totW, 100 / maxH), H = maxH * u + 40, base = maxH * u + 8;
  let x = (300 - totW * u) / 2, t = '';
  figs.forEach((f, i) => {
    (f.sq || []).forEach(([a, b]) => t += `<rect x="${x + a*u}" y="${base - (b+1)*u}" width="${u}" height="${u}" fill="none" stroke="currentColor" stroke-width="1.5"/>`);
    (f.ln || []).forEach(([a, b, c, d]) => t += `<line x1="${x + a*u}" y1="${base - b*u}" x2="${x + c*u}" y2="${base - d*u}" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>`);
    t += `<text x="${x + bb[i].w*u/2}" y="${base + 24}" text-anchor="middle">Figur ${i + 1}</text>`;
    x += (bb[i].w + gap) * u;
  });
  return `<svg viewBox="0 0 300 ${H}" role="img" aria-label="${aria}">${t}</svg>`;
}
const FORM = {
  torn(h, n){ const sq = []; for (let i = 0; i < n; i++) for (let j = 0; j < h; j++) sq.push([i*1.15, j]); return { sq }; },
  T(w, n){ const sq = [], m = (w - 1) / 2; for (let i = 0; i < w; i++) sq.push([i, n]); for (let j = 0; j < n; j++) sq.push([m, j]); return { sq }; },
  plus(n){ const sq = [[n, n]]; for (let k = 1; k <= n; k++) sq.push([n - k, n], [n + k, n], [n, n - k], [n, n + k]); return { sq }; },
  trappa(n){ const sq = []; for (let j = 0; j < n; j++) for (let i = 0; i < n - j; i++) sq.push([i, j]); return { sq }; },
  rutor(n){ const ln = [[0,0,n,0],[0,1,n,1]]; for (let i = 0; i <= n; i++) ln.push([i,0,i,1]); return { ln }; },
  trianglar(n){ const ln = [[0,0,0.5,0.9]]; for (let i = 0; i < n; i++) { if (i % 2 === 0) ln.push([i/2+0.5, 0.9, i/2+1, 0]); else ln.push([(i+1)/2, 0, (i+1)/2+0.5, 0.9]); }
    for (let i = 0; i < n; i++) ln.push(i % 2 === 0 ? [i/2, 0, i/2+1, 0] : [i/2, 0.9, i/2+1, 0.9]); return { ln }; },
  hus(n){ const ln = [[0,0,n,0],[0,1,n,1]]; for (let i = 0; i <= n; i++) ln.push([i,0,i,1]); for (let i = 0; i < n; i++) ln.push([i,1,i+0.5,1.7],[i+0.5,1.7,i+1,1]); return { ln }; }
};
const ALG = (steg) => FIG.lastext('Algoritmen', steg.map((s, i) => `${i + 1}. ${s}`));

/* ---------- Del 1: Lika mycket på båda sidor (matematik-ak4-likhetstecknet) ---------- */
const L = {
  /* Spår 1 */
  santVal(){ const a=rnd(2,6), b=rnd(2,6), s=a+b, c=rnd(1,s-1), d=rnd(1,4);
    const sann=`${a} + ${b} = ${c} + ${s-c}`;
    return choiceQ({ instr:'Välj den likhet som är sann.', prompt:'Vilken likhet är sann?',
      options:[sann, `${a} + ${b} = ${c} + ${s-c+1}`, `${a} + ${b} = ${s} + ${d}`], answer:sann,
      hints:['Räkna ut båda sidorna i varje likhet. Är det lika mycket?',`Vänster sida är ${a} + ${b} = ${s}. Vilken höger sida blir också ${s}?`],
      solution:`${a} + ${b} = ${s} och ${c} + ${s-c} = ${s}. Det är lika mycket på båda sidor, så likheten är sann.`,
      diagnose: () => `Räkna ut höger sida i den likhet du valde. Blir den ${s}?` }); },
  fattasHoger(){ const a=rnd(2,9), b=rnd(2,9), c=rnd(1,a+b-2), ans=a+b-c;
    return numQ({ prompt:`Vilket tal ska stå i rutan? ${a} + ${b} = ☐ + ${c}`, answer:ans,
      figure:vag(`${a} + ${b}`, `☐ + ${c}`, `En balansvåg. På vänster sida ligger ${a} och ${b}. På höger sida ligger en ruta och ${c}.`),
      hints:[`Hur mycket är det på vänster sida?`,`Vänster sida är ${a+b}. Vilket tal plus ${c} blir ${a+b}?`],
      solution:`${a} + ${b} = ${a+b}. ${ans} + ${c} = ${a+b}. Rutan är ${ans}.`,
      wrongs:[[a+b,`${a+b} är vänster sida. Men på höger sida ska ${c} också läggas till. Vilket tal plus ${c} blir ${a+b}?`],[a+b+c,`Likhetstecknet betyder ”är lika mycket som”. Vilket tal plus ${c} blir ${a+b}?`]] }); },
  fattasEnsam(){ const a=rnd(1,8), s=rnd(a+2,a+9), ans=s-a;
    return numQ({ prompt:`Vilket tal ska stå i rutan? ${s} = ${a} + ☐`, answer:ans,
      hints:[`Vilket tal plus ${a} blir ${s}?`,`Räkna från ${a} upp till ${s}. Hur många steg är det?`],
      solution:`${a} + ${ans} = ${s}. Det är lika mycket på båda sidor. Rutan är ${ans}.`,
      wrongs:[[s+a,`Du lade ihop talen. Men ${s} ska vara lika mycket som ${a} + ☐. Vilket tal plus ${a} blir ${s}?`]] }); },
  vagen(){ const a=rnd(3,9), b=rnd(2,8), c=rnd(1,a+b-2), ans=a+b-c;
    return numQ({ prompt:`På vänster sida av vågen ligger ${a} och ${b}. På höger sida ligger ${c} och ett tal till. Vilket tal behövs för att vågen ska väga jämnt?`, answer:ans,
      figure:vag(`${a} + ${b}`, `${c} + ?`, `En balansvåg. På vänster sida ligger ${a} och ${b}. På höger sida ligger ${c} och ett frågetecken.`),
      hints:['Väger vågen jämnt när det är lika mycket på båda sidor?',`Vänster sida väger ${a+b}. Hur mycket fattas från ${c} upp till ${a+b}?`],
      solution:`${a} + ${b} = ${a+b}. ${c} + ${ans} = ${a+b}. Talet är ${ans}.`,
      wrongs:[[a+b,`${a+b} är hela vänster sida. På höger sida ligger redan ${c}. Hur mycket fattas?`]] }); },

  /* Spår 2 */
  santVal2(){ const a=rnd(10,20), b=rnd(3,9), s=a+b, q=rnd(2,9), c=rnd(10,s-3);
    const sann=`${a} + ${b} = ${s+q} − ${q}`;
    return choiceQ({ instr:'Välj den likhet som är sann.', prompt:'Vilken likhet är sann?',
      options:[sann, `${a} + ${b} = ${s} + ${q}`, `${a} + ${b} = ${c} + ${s-c+1}`], answer:sann,
      hints:['Räkna ut båda sidorna i varje likhet. Är det lika mycket?',`Vänster sida är ${s}. Vilken höger sida blir också ${s}?`],
      solution:`${a} + ${b} = ${s} och ${s+q} − ${q} = ${s}. Det är lika mycket på båda sidor.`,
      diagnose: () => `Räkna ut höger sida i den likhet du valde. Blir den ${s}?` }); },
  fattas2(){ const a=rnd(11,19), b=rnd(5,9), c=pick([10,10,12,15].filter(x => x < a+b)), ans=a+b-c;
    return numQ({ prompt:`Vilket tal ska stå i rutan? ${a} + ${b} = ☐ + ${c}`, answer:ans,
      hints:['Hur mycket är vänster sida?',`Vänster sida är ${a+b}. Vilket tal plus ${c} blir ${a+b}?`],
      solution:`${a} + ${b} = ${a+b}. ${ans} + ${c} = ${a+b}. Rutan är ${ans}.`,
      wrongs:[[a+b,`${a+b} är vänster sida. Läs höger sida med ${a+b} i rutan: blir det lika mycket?`],[a+b+c,'Likhetstecknet betyder ”är lika mycket som”. Vilket tal plus ' + c + ' blir ' + (a+b) + '?']] }); },
  fattasMinus(){ const c=rnd(5,10), d=rnd(2,6), x=rnd(c+d+2,30), ans=x-c-d;
    return numQ({ prompt:`Vilket tal ska stå i rutan? ${x} − ☐ = ${c} + ${d}`, answer:ans,
      hints:['Hur mycket är höger sida?',`Höger sida är ${c+d}. Vilket tal ska du dra bort från ${x} för att få ${c+d}?`],
      solution:`${c} + ${d} = ${c+d}. ${x} − ${ans} = ${c+d}. Rutan är ${ans}.`,
      wrongs:[[c+d,`${c+d} är höger sida. Vad blir ${x} − ${c+d}? Är det lika mycket som ${c+d}?`],[x+c+d,'Vänster sida är ett minus. Vilket tal ska bort från ' + x + '?']] }); },
  fattasGanger(){ const a=rnd(2,5), b=rnd(2,5), c=rnd(1,a*b-2), ans=a*b-c;
    return numQ({ prompt:`Vilket tal ska stå i rutan? ☐ + ${c} = ${a} · ${b}`, answer:ans,
      hints:['Hur mycket är höger sida?',`${a} · ${b} = ${a*b}. Vilket tal plus ${c} blir ${a*b}?`],
      solution:`${a} · ${b} = ${a*b}. ${ans} + ${c} = ${a*b}. Rutan är ${ans}.`,
      wrongs:[[a*b,`${a*b} är höger sida. Men på vänster sida står också + ${c}. Vilket tal plus ${c} blir ${a*b}?`],[a*b+c,`Vilket tal plus ${c} blir ${a*b}?`]] }); },

  /* Spår 3 */
  utanSumma(){ const a=rnd(21,49), b=rnd(15,39), k=rnd(1,3), upp=Math.random()<.5, ans=upp ? b-k : b+k, a2=upp ? a+k : a-k;
    return numQ({ prompt:`Hitta talet utan att räkna ut summan: ${a} + ${b} = ${a2} + ☐`, answer:ans,
      hints:[`Jämför ${a} och ${a2}. Blev talet större eller mindre?`,`${a2} är ${k} ${upp ? 'mer' : 'mindre'} än ${a}. Då ska rutan vara ${k} ${upp ? 'mindre' : 'mer'} än ${b}.`],
      solution:`${a2} är ${k} ${upp ? 'mer' : 'mindre'} än ${a}. För att det ska bli lika mycket måste rutan vara ${k} ${upp ? 'mindre' : 'mer'} än ${b}: ${ans}. Kolla: ${a} + ${b} = ${a+b} och ${a2} + ${ans} = ${a+b}.`,
      wrongs:[[a+b,'Det är summan av vänster sida. Vilket tal plus ' + a2 + ' blir lika mycket?'],[upp ? b+k : b-k,`Åt vilket håll ändrades ${a}? Då ska det andra talet ändras åt andra hållet.`]] }); },
  kimFel(){ const a=rnd(11,19), b=rnd(5,9), c=rnd(10,15);
    const ratt=`Vänster sida är ${a+b} och höger sida är ${a+b+c}. Det är inte lika mycket.`;
    return choiceQ({ instr:'Välj den förklaring som stämmer.', prompt:`Kim skrev ${a} + ${b} = ${a+b} + ${c}. Varför stämmer det inte?`,
      options:[ratt, `Kim har räknat ${a} + ${b} fel.`, 'Det får inte stå plus efter likhetstecknet.'], answer:ratt,
      hints:['Räkna ut båda sidorna. Är det lika mycket?',`Kim tänkte att svaret kommer efter =. Men vad betyder likhetstecknet?`],
      solution:`${a} + ${b} = ${a+b}, men ${a+b} + ${c} = ${a+b+c}. Likhetstecknet betyder ”är lika mycket som”. Kim borde ha skrivit ${a} + ${b} + ${c} = ${a+b+c}, eller ${a} + ${b} = ${a+b}.`,
      diagnose: () => 'Räkna ut höger sida i Kims likhet. Är den lika mycket som vänster sida?' }); },
  tvaRutor(){ const n=rnd(8,15), ans=n-1;
    return numQ({ prompt:`☐ + △ = ${n}. ☐ och △ är hela tal som är minst 1. ☐ = 1 och △ = ${n-1} är en lösning. ☐ = ${n-1} och △ = 1 är en annan. Hur många lösningar finns det?`, answer:ans,
      hints:['Vilka tal kan ☐ vara? Börja med 1 och gå uppåt.',`☐ kan vara 1, 2, 3 … Hur stort kan ☐ bli om △ ska vara minst 1?`],
      solution:`☐ kan vara 1, 2, 3 och så vidare upp till ${n-1}. Då är △ = ${n} − ☐. Det blir ${ans} lösningar.`,
      wrongs:[[n,`Kan ☐ vara ${n}? Vad blir △ då?`],[n+1,'Får talen vara 0? Läs villkoret igen.'],[Math.floor(ans/2),'☐ = 1 och △ = ' + (n-1) + ' är en annan lösning än ☐ = ' + (n-1) + ' och △ = 1. Räknade du båda?']] }); },
  lurar(){ const a=rnd(20,60), b=rnd(15,40), x=rnd(50,90), y=rnd(15,40), k=rnd(1,5), plus=Math.random()<.5;
    const sann = plus ? `${a} + ${b} = ${a+k} + ${b-k}` : `${x} − ${y} = ${x+k} − ${y+k}`;
    const opt = plus ? [sann, `${a} + ${b} = ${a+k} + ${b+k}`, `${x} − ${y} = ${x+k} − ${y-k}`] : [sann, `${a} + ${b} = ${a+k} + ${b+k}`, `${x} − ${y} = ${x+k} − ${y-k}`];
    return choiceQ({ instr:'Välj den likhet som är sann. Försök utan att räkna ut summorna.', prompt:'Vilken likhet är sann?', options:opt, answer:sann,
      hints:['Titta på hur talen ändras från vänster till höger sida. Hur mycket större eller mindre blir de?','Vid plus: blir ett tal större måste det andra bli lika mycket mindre. Vid minus: båda talen ska ändras lika mycket åt samma håll.'],
      solution: plus ? `${a+k} är ${k} mer än ${a}, och ${b-k} är ${k} mindre än ${b}. Summan blir lika: ${a+b}.` : `Båda talen är ${k} större. Då blir skillnaden lika: ${x-y}.`,
      diagnose: () => 'Räkna ut båda sidorna i likheten du valde. Blir det lika mycket?' }); }
};

/* ---------- Del 2: Multiplikation och division hör ihop ---------- */
const M = {
  /* Spår 1 */
  rader(){ const r=rnd(2,5), c=rnd(3,7), p=r*c;
    return numQ({ prompt:`Rektangeln har ${r} rader med ${c} rutor i varje rad. Det är ${p} rutor. Räkna ut ${p} / ${r}.`, answer:c,
      figure:rutnat(r, c),
      hints:[`${p} rutor delas i ${r} rader. Hur många blir det i varje rad?`,`Tänk: ${r} · ☐ = ${p}. Titta på en rad i rektangeln.`],
      solution:`${r} · ${c} = ${p}. Därför är ${p} / ${r} = ${c}.`,
      wrongs:[[p-r,`Du räknade minus. Delat med ${r} betyder: hur många blir det i varje rad?`]] }); },
  familj(){ let a, b; do { a=rnd(2,9); b=rnd(2,9); } while (a===b); const p=a*b;
    return numQ({ prompt:`${a} · ${b} = ${p}. Då vet du också att ${p} / ${b} = ☐. Vilket tal står i rutan?`, answer:a,
      hints:[`Vilket tal gånger ${b} blir ${p}?`,`Talen ${a}, ${b} och ${p} hör till samma talfamilj. Det tal som inte syns i divisionen är svaret.`],
      solution:`${a} · ${b} = ${p}. Därför är ${p} / ${b} = ${a}.`,
      wrongs:[[b,`${b} är talet du delar med. Vilket tal gånger ${b} blir ${p}?`]] }); },
  kollaVal(){ const a=rnd(2,9), b=rnd(2,9), p=a*b, ratt=`${a} · ${b} = ${p}`;
    return choiceQ({ instr:'Välj den räkning som kollar divisionen.', prompt:`Vilken multiplikation kollar att ${p} / ${a} = ${b}?`,
      options:[ratt, `${p} · ${a} = ${p*a}`, `${p} + ${a} = ${p+a}`], answer:ratt,
      hints:['När du kollar en division multiplicerar du svaret med talet du delade med.',`Svaret är ${b}. Du delade med ${a}. Vad blir ${a} · ${b}?`],
      solution:`${a} · ${b} = ${p}. Det är talet du började med, så divisionen stämmer.`,
      diagnose: () => 'Kolla: multiplikationen ska ge talet du började dela, ' + p + '.' }); },
  stammer(){ const a=rnd(2,9), b=rnd(3,9), p=a*b, s=pick([b, b, b-1, b+1]), ok=s===b;
    return choiceQ({ instr:'Kolla med multiplikation.', prompt:`${p} / ${a} = ${s}. Stämmer det?`,
      options:['Ja, det stämmer.', 'Nej, det stämmer inte.', 'Det går inte att kolla.'], answer: ok ? 'Ja, det stämmer.' : 'Nej, det stämmer inte.',
      hints:[`Vad blir ${a} · ${s}? Är det ${p}?`,`Räkna ${a} · ${s} = ${a*s}. Jämför med ${p}.`],
      solution: ok ? `${a} · ${s} = ${p}. Divisionen stämmer.` : `${a} · ${s} = ${a*s}, inte ${p}. Rätt är ${p} / ${a} = ${b}, eftersom ${a} · ${b} = ${p}.`,
      diagnose: () => `Räkna ${a} · ${s}. Blir det ${p}?` }); },

  /* Spår 2 */
  helFamilj(){ let a, b; do { a=rnd(6,12); b=rnd(6,12); } while (a===b); const p=a*b;
    return numQ({ prompt:`${a} · ${b} = ${p}. Skriv talet som fattas: ${p} / ☐ = ${b}`, answer:a,
      hints:[`${p} delat med något blir ${b}. Vilket tal gånger ${b} blir ${p}?`,'Alla fyra räkningarna i en talfamilj har samma tre tal.'],
      solution:`Talfamiljen: ${a} · ${b} = ${p}, ${b} · ${a} = ${p}, ${p} / ${a} = ${b} och ${p} / ${b} = ${a}. Rutan är ${a}.`,
      wrongs:[[b,`Om rutan är ${b} står det ${p} / ${b}. Blir det ${b}?`]] }); },
  ratta(){ const a=rnd(3,9), b=rnd(4,9), p=a*b, s=b+pick([-1,1]);
    return numQ({ prompt:`${p} / ${a} = ${s} stämmer inte. Kolla med multiplikation. Vad är rätt svar?`, answer:b,
      hints:[`Vad blir ${a} · ${s}? Är det ${p}?`,`${a} · ${s} = ${a*s}. Vilket tal gånger ${a} blir ${p}?`],
      solution:`${a} · ${s} = ${a*s}, inte ${p}. ${a} · ${b} = ${p}, så rätt svar är ${p} / ${a} = ${b}.`,
      wrongs:[[s,`Det är svaret som inte stämmer. Vad blir ${a} · ${s}?`]] }); },
  stolar(){ const r=rnd(3,9), k=rnd(4,9), p=r*k, sak=pick([['stolar','står'],['bänkar','står'],['plantor','står']]);
    return numQ({ prompt:`Det ${sak[1]} ${p} ${sak[0]} i ${r} lika långa rader. Hur många ${sak[0]} ${sak[1]} i varje rad?`, answer:k,
      hints:['Vilken räkning delar alla i lika långa rader?',`Räkna ${p} / ${r}. Kolla med ${r} · ☐ = ${p}.`],
      solution:`${p} / ${r} = ${k}. Kolla: ${r} · ${k} = ${p}.`,
      wrongs:[[p-r,`Du räknade minus. ${p} ska delas i ${r} rader. Vilken räkning gör det?`]] }); },
  familjVal(){ let a, b; do { a=rnd(3,9); b=rnd(3,9); } while (a===b); const p=a*b, ratt=`${p} / ${b} = ${a}`;
    return choiceQ({ instr:'Välj räkningen som hör till samma talfamilj.', prompt:`Vilken räkning hör till samma talfamilj som ${a} · ${b} = ${p}?`,
      options:[ratt, `${p} − ${b} = ${p-b}`, `${a} + ${b} = ${a+b}`], answer:ratt,
      hints:['En talfamilj har två multiplikationer och två divisioner med samma tre tal.',`Vilka tre tal finns i ${a} · ${b} = ${p}?`],
      solution:`Talfamiljen har talen ${a}, ${b} och ${p}: ${a} · ${b} = ${p}, ${b} · ${a} = ${p}, ${p} / ${a} = ${b} och ${p} / ${b} = ${a}.`,
      diagnose: () => 'En talfamilj har bara gånger och delat. Vilken räkning är en division med samma tre tal?' }); },

  /* Spår 3 */
  antalRekt(){ const n=pick([12,16,18,20,24,28,30,36]); let par=0, del=0;
    for (let i=1; i<=n; i++) if (n % i === 0) { del++; if (i*i <= n) par++; }
    return numQ({ prompt:`Du har ${n} kuber. Hur många olika rektanglar kan du bygga med alla kuberna? En rad med ${n} kuber räknas också. 2 rader med ${n/2} och ${n/2} rader med 2 räknas som samma rektangel.`, answer:par,
      hints:['Vilka tal kan du dela ' + n + ' med så att det går jämnt ut?',`Börja med 1 rad, sedan 2 rader, 3 rader … Skriv en multiplikation för varje: 1 · ${n}, 2 · ${n/2} …`],
      solution:`Rektanglarna är ${[...Array(n).keys()].map(i=>i+1).filter(i => n % i === 0 && i*i <= n).map(i => `${i} · ${n/i}`).join(', ')}. Det blir ${par} rektanglar.`,
      wrongs:[[del,`Du räknade till exempel både 2 · ${n/2} och ${n/2} · 2. De räknas som samma rektangel.`],[par-1,'Glömde du rektangeln med en enda rad?']] }); },
  anvand(){ const a=rnd(3,9), b=pick([6,8,10,12].filter(x => x !== 2*a && x !== a)), p=a*b, ans=b/2;
    return numQ({ prompt:`Du vet att ${a} · ${b} = ${p}. Använd det och räkna ut ${p} / ${2*a}.`, answer:ans,
      hints:[`Du vet att ${p} / ${a} = ${b}. Nu delar du med ${2*a}, som är dubbelt så mycket som ${a}. Blir svaret större eller mindre?`,`Dubbelt så många rader ger hälften så många i varje rad. Vad är hälften av ${b}?`],
      solution:`${p} / ${a} = ${b}. ${2*a} är dubbelt så mycket som ${a}, så svaret blir hälften: ${ans}. Kolla: ${2*a} · ${ans} = ${p}.`,
      wrongs:[[b,`Det är svaret på ${p} / ${a}. Nu delar du med ett tal som är dubbelt så stort. Blir svaret större eller mindre?`],[2*b,'Ett större tal att dela med ger ett mindre svar. Prova igen.']] }); },
  storKolla(){ const a=rnd(3,6); const b=pick([...Array(19).keys()].map(i=>i+21).filter(x => a*x <= 200)), p=a*b, s=b+pick([-1,1]), namn=pick(['Ella','Sam','Hiba','Liam']);
    return numQ({ prompt:`${namn} räknade ${p} / ${a} = ${s}. Kolla med multiplikation. Vad är rätt svar?`, answer:b,
      hints:[`Vad blir ${a} · ${s}? Är det ${p}?`,`${a} · ${s} = ${a*s}. Det är ${Math.abs(a*s-p)} ${a*s > p ? 'för mycket' : 'för lite'}. Prova ett tal ${s > b ? 'mindre' : 'större'}.`],
      solution:`${a} · ${s} = ${a*s}, inte ${p}. ${a} · ${b} = ${p}. Rätt svar är ${p} / ${a} = ${b}.`,
      wrongs:[[s,`Det är ${namn}s svar. Vad blir ${a} · ${s}?`]] }); },
  radVal(){ const r=rnd(4,9), n=rnd(30,60), k=Math.floor(n/r), jamt=n % r === 0;
    const nej='Nej, det blir inte lika många i varje rad.';
    const opt = jamt ? [`Ja, ${k} i varje rad.`, `Ja, ${k+1} i varje rad.`, nej] : [`Ja, ${k} i varje rad.`, `Ja, ${k+1} i varje rad.`, nej];
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`Går det att ställa ${n} stolar i ${r} lika långa rader?`, options:opt, answer: jamt ? `Ja, ${k} i varje rad.` : nej,
      hints:[`Vilket tal gånger ${r} blir ${n}? Finns det ett sådant tal?`,`${r} · ${k} = ${r*k} och ${r} · ${k+1} = ${r*(k+1)}.`],
      solution: jamt ? `${r} · ${k} = ${n}. Det blir ${k} stolar i varje rad.` : `${r} · ${k} = ${r*k} och ${r} · ${k+1} = ${r*(k+1)}. Inget tal gånger ${r} blir ${n}, så raderna kan inte bli lika långa.`,
      diagnose: () => `Kolla med multiplikation: blir ${r} gånger ditt tal exakt ${n}?` }); }
};

/* ---------- Del 3: Hitta det okända talet ---------- */
const O = {
  /* Spår 1 */
  valjRakning(){ const a=rnd(2,9), k=rnd(2,9), p=a*k, ratt=`${p} / ${a}`;
    return choiceQ({ instr:'Välj räkningen som hjälper.', prompt:`☐ · ${a} = ${p}. Vilken räkning hjälper dig att hitta talet i rutan?`,
      options:[ratt, `${p} + ${a}`, `${p} · ${a}`], answer:ratt,
      hints:[`Läs med ord: vilket tal gånger ${a} blir ${p}?`,'I talfamiljen hör gånger och delat ihop. Vilken division har samma tal?'],
      solution:`☐ · ${a} = ${p} är samma sak som ${p} / ${a} = ☐. ${p} / ${a} = ${k}. Kolla: ${k} · ${a} = ${p}.`,
      diagnose: () => 'Prova räkningen du valde. Sätt in svaret i rutan och kolla.' }); },
  gomdaRader(){ const c=rnd(3,6), r=rnd(3,8), p=c*r;
    return numQ({ prompt:`Det är ${p} kuber. Det är ${c} kuber i varje rad. Hur många rader är det? ☐ · ${c} = ${p}`, answer:r,
      figure:gomda(c, p),
      hints:[`Vilket tal gånger ${c} blir ${p}?`,`Räkna ${p} / ${c}. Eller räkna ${c}, ${2*c}, ${3*c} … tills du kommer till ${p}.`],
      solution:`${p} / ${c} = ${r}. Kolla: ${r} · ${c} = ${p}. Det är ${r} rader.`,
      wrongs:[[p-c,`Du räknade minus. Vilket tal gånger ${c} blir ${p}?`],[p*c,`Sätt in ${p*c} i rutan och kolla: blir ${p*c} · ${c} lika med ${p}?`]] }); },
  rutaForst(){ const a=rnd(2,9), k=rnd(2,9), p=a*k;
    return numQ({ prompt:`Hitta det okända talet: ☐ · ${a} = ${p}`, answer:k,
      hints:[`Vilket tal gånger ${a} blir ${p}?`,`Räkna ${p} / ${a}. Sätt sedan in talet och kolla.`],
      solution:`${p} / ${a} = ${k}. Kolla: ${k} · ${a} = ${p}.`,
      wrongs:[[p*a,`Sätt in ${p*a} och kolla: ${p*a} · ${a} blir mycket mer än ${p}. Vilken räkning hjälper?`],[p-a,`Du räknade minus. Vilket tal gånger ${a} blir ${p}?`]] }); },
  grupper(){ const a=rnd(2,6), g=rnd(2,6), p=a*g;
    return numQ({ prompt:`${p} / ☐ = ${a}. Du lägger ${p} kuber i grupper med ${a} kuber i varje grupp. Hur många grupper blir det?`, answer:g,
      hints:[`Hur många gånger får ${a} plats i ${p}?`,`Tänk ${a} · ☐ = ${p}. Räkna ${a}, ${2*a}, ${3*a} …`],
      solution:`${a} · ${g} = ${p}, alltså blir det ${g} grupper. Kolla: ${p} / ${g} = ${a}.`,
      wrongs:[[p*a,`Sätt in ${p*a} och kolla: blir ${p} / ${p*a} lika med ${a}?`],[p-a,`Du räknade minus. Hur många grupper med ${a} får du av ${p} kuber?`]] }); },

  /* Spår 2 */
  rutaPlats(){ const a=rnd(3,9), k=rnd(3,9), p=a*k, t=rnd(0,3);
    if (t===3) return numQ({ prompt:`Hitta det okända talet: ☐ / ${a} = ${k}`, answer:p,
      hints:[`Vilket tal delat med ${a} blir ${k}?`,`Tänk: ${a} · ${k} = ☐.`],
      solution:`${a} · ${k} = ${p}. Kolla: ${p} / ${a} = ${k}.`,
      wrongs: k % a === 0 ? [[k/a,`Sätt in ${k/a} och kolla: blir ${k/a} / ${a} lika med ${k}?`]] : [[k+a,'Du lade ihop. Vilket tal delat med ' + a + ' blir ' + k + '?']] });
    const lik = [`☐ · ${a} = ${p}`, `${a} · ☐ = ${p}`, `${p} / ☐ = ${a}`][t];
    return numQ({ prompt:`Hitta det okända talet: ${lik}`, answer:k,
      hints:[t===2 ? `${p} delat med något blir ${a}. Vilket tal gånger ${a} blir ${p}?` : `Vilket tal gånger ${a} blir ${p}?`,`Räkna ${p} / ${a}. Sätt sedan in talet och kolla.`],
      solution:`${p} / ${a} = ${k}. Kolla: ${lik.replace('☐', k)}.`,
      wrongs:[[p*a,`Sätt in ${p*a} och kolla. Stämmer likheten?`]] }); },
  lucas(){ const a=rnd(6,9), k=rnd(6,9), p=a*k;
    return numQ({ prompt:`Lucas löser ${p} / ☐ = ${k} och skriver ${p*k} i rutan. Vilket tal är rätt?`, answer:a,
      hints:[`Sätt in Lucas tal: blir ${p} / ${p*k} lika med ${k}?`,`Tänk: ${k} · ☐ = ${p}. Vilket tal gånger ${k} blir ${p}?`],
      solution:`Lucas räknade ${p} · ${k}. Men ${p} delat med ett så stort tal blir inte ${k}. ${k} · ${a} = ${p}, så rutan är ${a}. Kolla: ${p} / ${a} = ${k}.`,
      wrongs:[[p*k,`Det är Lucas tal. Sätt in det och kolla: blir ${p} / ${p*k} lika med ${k}?`]] }); },
  pennor(){ const b=rnd(3,8), k=rnd(3,9), s=pick([['pennor','burkar','burk'],['kulor','påsar','påse'],['äpplen','korgar','korg']]), p=b*k;
    return numQ({ prompt:`Några ${s[0]} delas lika i ${b} ${s[1]}. Det blir ${k} ${s[0]} i varje ${s[2]}. Hur många ${s[0]} fanns det? ☐ / ${b} = ${k}`, answer:p,
      hints:[`Vilket tal delat med ${b} blir ${k}?`,`Det är ${k} i varje av ${b} ${s[1]}. Räkna ${b} · ${k}.`],
      solution:`${b} · ${k} = ${p}. Det fanns ${p} ${s[0]}. Kolla: ${p} / ${b} = ${k}.`,
      wrongs:[[b+k,`Du lade ihop. Det är ${k} ${s[0]} i varje ${s[2]}, och det finns ${b} ${s[1]}. Hur många blir det tillsammans?`]] }); },
  bokstav(){ const a=rnd(3,9), k=rnd(3,9), p=a*k, x=pick(['n','k','m','b']);
    return numQ({ prompt:`Bokstaven ${x} står för ett okänt tal. ${x} · ${a} = ${p}. Vilket tal är ${x}?`, answer:k,
      hints:['Bokstaven är som en ruta. Vilket tal gånger ' + a + ' blir ' + p + '?',`Räkna ${p} / ${a}. Kolla sedan.`],
      solution:`${p} / ${a} = ${k}. ${x} = ${k}. Kolla: ${k} · ${a} = ${p}.`,
      wrongs:[[p*a,`Sätt in ${p*a} och kolla: blir ${p*a} · ${a} lika med ${p}?`],[p-a,`Du räknade minus. Vilket tal gånger ${a} blir ${p}?`]] }); },

  /* Spår 3 */
  sammaVal(){ const k=rnd(4,10), ratt=`☐ · ☐ = ${k*k}`;
    return choiceQ({ instr:'Samma heltal ska stå i båda rutorna.', prompt:'I vilken likhet kan samma heltal stå i båda rutorna?',
      options:[ratt, `☐ · ☐ = ${k*(k+1)}`, `☐ · ☐ = ${k*k-1}`], answer:ratt,
      hints:['Prova tal gånger sig självt: 4 · 4, 5 · 5, 6 · 6 …',`Vad blir ${k} · ${k}?`],
      solution:`${k} · ${k} = ${k*k}. ${k*(k+1)} och ${k*k-1} ligger mellan två sådana tal, så där passar inget heltal.`,
      diagnose: () => 'Vilket tal gånger sig självt skulle passa i den du valde? Prova och kolla.' }); },
  balansGanger(){ const b=rnd(2,6), c=pick([4,6,8,10,12,14,16,18,20]), ans=c/2;
    return numQ({ prompt:`Hitta talet. Försök utan att räkna ut höger sida först: ☐ · ${2*b} = ${b} · ${c}`, answer:ans,
      hints:[`Jämför ${2*b} och ${b}. Hur många gånger större är ${2*b}?`,`${2*b} är dubbelt så mycket som ${b}. Då ska rutan vara hälften av ${c}.`],
      solution:`${2*b} är dubbelt så mycket som ${b}. För att det ska bli lika mycket ska rutan vara hälften av ${c}: ${ans}. Kolla: ${ans} · ${2*b} = ${b*c} och ${b} · ${c} = ${b*c}.`,
      wrongs:[[c,`Sätt in ${c} och kolla: ${c} · ${2*b} = ${c*2*b}, men ${b} · ${c} = ${b*c}. Hur ändrar du talet?`],[b*c,`${b*c} är höger sida. Vilket tal gånger ${2*b} blir ${b*c}?`]] }); },
  saraFel(){ const a=rnd(2,6), m=rnd(2,5), k=a*m, ans=a*k;
    return numQ({ prompt:`Sara löser ☐ / ${a} = ${k} så här: ${k} / ${a} = ${m}. Sara svarar ${m}. Vilket tal är rätt?`, answer:ans,
      hints:[`Sätt in Saras tal: blir ${m} / ${a} lika med ${k}?`,`Vilket tal delat med ${a} blir ${k}? Tänk ${a} · ${k}.`],
      solution:`Sara delade, men rutan är talet som ska delas. ${a} · ${k} = ${ans}. Kolla: ${ans} / ${a} = ${k}.`,
      wrongs:[[m,`Det är Saras svar. Sätt in ${m} och kolla: blir ${m} / ${a} lika med ${k}?`],[k,`Sätt in ${k} och kolla: blir ${k} / ${a} lika med ${k}?`]] }); },
  divBalans(){ const h=rnd(2,9), m=rnd(3,9), p=h*m;
    return numQ({ prompt:`Hitta talet. Försök utan att räkna ut höger sida först: ${p} / ☐ = ${2*p} / ${2*h}`, answer:h,
      hints:[`Jämför ${p} och ${2*p}. Hur förändras talet som delas?`,`${p} är hälften av ${2*p}. Då ska rutan vara hälften av ${2*h}.`],
      solution:`${p} är hälften av ${2*p}. Om rutan också är hälften av ${2*h}, alltså ${h}, blir svaret lika. Kolla: ${p} / ${h} = ${m} och ${2*p} / ${2*h} = ${m}.`,
      wrongs:[[2*h,`Sätt in ${2*h}: ${p} / ${2*h} är inte lika mycket som ${2*p} / ${2*h}. Talet som delas är hälften så stort. Vad betyder det för rutan?`],[m,`${m} är värdet på höger sida. Vilket tal ska ${p} delas med för att det ska bli ${m}?`]] }); }
};

/* ---------- Del 4: Hitta regeln ---------- */
const lista = (s, d, n) => [...Array(n).keys()].map(i => s + d*i);
const P = {
  /* Spår 1 */
  fortsatt(){ const d=rnd(2,5), s=rnd(1,10), t=lista(s, d, 4), ans=s+4*d;
    return numQ({ prompt:`Fortsätt talföljden: ${t.join(', ')}, … Vilket tal kommer sedan?`, answer:ans,
      hints:['Hur mycket ökar talen varje gång?',`Talen ökar med ${d}. Vad blir ${t[3]} + ${d}?`],
      solution:`Regeln är +${d}. ${t[3]} + ${d} = ${ans}.`,
      wrongs:[[t[3]+1,'Du lade till 1. Hur mycket ökar talen varje gång?']] }); },
  regelVal(){ const d=rnd(2,6), s=rnd(1,10), t=lista(s, d, 4), ratt=`Lägg till ${d} varje gång.`;
    return choiceQ({ instr:'Välj regeln.', prompt:`Vilken är regeln? ${t.join(', ')}, …`,
      options:[ratt, `Lägg till ${d+1} varje gång.`, `Dra bort ${d} varje gång.`], answer:ratt,
      hints:['Blir talen större eller mindre?',`Hur mycket är det från ${t[0]} till ${t[1]}? Och från ${t[1]} till ${t[2]}?`],
      solution:`${t[0]} + ${d} = ${t[1]}, ${t[1]} + ${d} = ${t[2]}. Regeln är: lägg till ${d} varje gång.`,
      diagnose: () => `Prova regeln du valde på ${t[0]}. Får du ${t[1]}?` }); },
  stickor(){ const typ=pick(['rutor','trianglar']), s=typ==='rutor'?4:3, d=typ==='rutor'?3:2, n=pick([5,6]), ans=s+d*(n-1);
    const fig=figurRad([1,2,3].map(i => FORM[typ](i)), `Tre figurer av stickor. Figur 1 har ${s} stickor, figur 2 har ${s+d} och figur 3 har ${s+2*d}.`);
    return numQ({ prompt:`Stickmönstret: figur 1 har ${s} stickor, figur 2 har ${s+d} och figur 3 har ${s+2*d}. Hur många stickor har figur ${n}?`, answer:ans, figure:fig,
      hints:['Hur många stickor kommer till för varje ny figur?',`Det kommer ${d} stickor till varje gång. Fortsätt: figur 4 har ${s+3*d}.`],
      solution:`Regeln är +${d}. ${lista(s, d, n).join(', ')}. Figur ${n} har ${ans} stickor.`,
      wrongs:[[s*n,`Figurerna delar stickor med varandra. Hur många kommer till för varje ny figur?`],[ans-d,`Det är figur ${n-1}. Hur många kommer till i figur ${n}?`]] }); },
  minskar(){ const d=rnd(2,5), s=rnd(4*d+3,40), t=lista(s, -d, 4), ans=s-4*d;
    return numQ({ prompt:`Fortsätt talföljden: ${t.join(', ')}, … Vilket tal kommer sedan?`, answer:ans,
      hints:['Blir talen större eller mindre?',`Talen minskar med ${d}. Vad blir ${t[3]} − ${d}?`],
      solution:`Regeln är −${d}. ${t[3]} − ${d} = ${ans}.`,
      wrongs:[[t[3]+d,'Blir talen större eller mindre i talföljden?'],[t[3]-1,`Du drog bort 1. Hur mycket minskar talen varje gång?`]] }); },

  /* Spår 2 */
  fortsattTyp(){ const typ=rnd(0,3); let t, ans, regel;
    if (typ===0) { const d=rnd(4,9), s=rnd(3,15); t=lista(s, d, 4); ans=s+4*d; regel=`+${d}`; }
    else if (typ===1) { const d=rnd(4,9), s=rnd(40,70); t=lista(s, -d, 4); ans=s-4*d; regel=`−${d}`; }
    else if (typ===2) { const s=rnd(1,3); t=[s, 2*s, 4*s, 8*s]; ans=16*s; regel='gånger 2, alltså dubbla'; }
    else { const s=rnd(80,100); t=[s, s-10, s-19, s-27]; ans=s-34; regel='−10, −9, −8, −7 och så vidare'; }
    return numQ({ prompt:`Fortsätt talföljden: ${t.join(', ')}, … Vilket tal kommer sedan?`, answer:ans,
      hints:['Vad händer från ett tal till nästa? Är det samma varje gång?',`Jämför ${t[0]} och ${t[1]}, sedan ${t[1]} och ${t[2]}, sedan ${t[2]} och ${t[3]}.`],
      solution:`Regeln är ${regel}. Nästa tal är ${ans}.`,
      wrongs: typ===2 ? [[t[3]+t[3]-t[2],'Ökar talen lika mycket varje gång? Jämför stegen.']] : typ===3 ? [[t[3]-8,'Minskar talen lika mycket varje gång? Titta på stegen igen.']] : [] }); },
  prickar(){ const s=rnd(3,5), d=rnd(2,3), n=pick([8,10]), ans=s+d*(n-1);
    return numQ({ prompt:`Figur 1 i ett prickmönster har ${s} prickar. Varje ny figur får ${d} prickar till. Hur många prickar har figur ${n}?`, answer:ans,
      hints:[`Hur många gånger kommer ${d} prickar till från figur 1 till figur ${n}?`,`Från figur 1 till figur ${n} kommer det till prickar ${n-1} gånger. Räkna ${s} + ${n-1} · ${d}.`],
      solution:`${s} + ${n-1} · ${d} = ${s} + ${(n-1)*d} = ${ans} prickar.`,
      wrongs:[[s+d*n,`Figur 1 har redan ${s} prickar. Hur många gånger kommer ${d} till från figur 1 till figur ${n}?`],[s*n,'Det blir inte ' + s + ' nya prickar varje gång. Hur många kommer till?']] }); },
  regelVal2(){ const dubbla=Math.random()<.4; let t, ratt, opt;
    if (dubbla) { const s=rnd(1,5); t=[s, 2*s, 4*s, 8*s]; ratt='Dubbla varje gång.'; opt=[ratt, `Lägg till ${s} varje gång.`, `Lägg till ${2*s} varje gång.`]; }
    else { const d=rnd(3,7), s=rnd(2,10); t=lista(s, d, 4); ratt=`Lägg till ${d} varje gång.`; opt=[ratt, 'Dubbla varje gång.', `Lägg till ${d+1} varje gång.`]; }
    return choiceQ({ instr:'Välj regeln.', prompt:`Vilken regel passar talföljden ${t.join(', ')}, …?`, options:opt, answer:ratt,
      hints:['Prova regeln på alla talen, inte bara de två första.',`Från ${t[1]} till ${t[2]}: hur mycket ökar det? Från ${t[2]} till ${t[3]}?`],
      solution: dubbla ? `${t[0]} · 2 = ${t[1]}, ${t[1]} · 2 = ${t[2]}, ${t[2]} · 2 = ${t[3]}. Talen dubblas.` : `Talen ökar med ${t[1]-t[0]} varje gång.`,
      diagnose: () => `Prova regeln du valde på alla talen. Får du ${t[3]} till sist?` }); },
  saknas(){ const s=rnd(2,12), d=rnd(3,8), t=lista(s, d, 5), i=rnd(1,3), ans=t[i];
    return numQ({ prompt:`Vilket tal fattas? ${t.map((v, j) => j===i ? '☐' : v).join(', ')}`, answer:ans,
      hints:['Hitta regeln med två tal som står bredvid varandra.',`Talen ökar med ${d}. Vad blir ${t[i-1]} + ${d}?`],
      solution:`Regeln är +${d}. ${t[i-1]} + ${d} = ${ans}.`,
      wrongs:[[t[i-1]+1,'Hur mycket ökar talen varje gång?']] }); },

  /* Spår 3 */
  figur50(){ const m=pick([['stickor','rutor i rad',4,3],['stickor','hus i rad',6,5],['kuber','plusmönstret',5,4]]), n=pick([20,25,50]), s=m[2], d=m[3], ans=s+d*(n-1);
    return numQ({ prompt:`${m[1] === 'plusmönstret' ? 'Plusmönstret' : `Ett mönster med ${m[1]}`}: figur 1 har ${s} ${m[0]}, figur 2 har ${s+d} och figur 3 har ${s+2*d}. Hur många ${m[0]} har figur ${n}?`, answer:ans,
      hints:[`Hur många ${m[0]} kommer till för varje figur? Och hur många gånger kommer de till fram till figur ${n}?`,`Figur ${n} = ${s} + ${n-1} · ${d}.`],
      solution:`Det kommer ${d} till varje gång. Från figur 1 till figur ${n} kommer det till ${n-1} gånger: ${s} + ${n-1} · ${d} = ${ans}.`,
      wrongs:[[s+d*n,`Figur 1 har redan ${s}. Hur många gånger kommer ${d} till från figur 1 till figur ${n}?`],[s*n,`Figurerna växer med ${d}, inte med ${s}. Prova regeln.`],[d*n,`Kolla med figur 1: ${d} · 1 = ${d}, men figur 1 har ${s}.`]] }); },
  tvaSatt(){ const n=rnd(6,12), fall=rnd(0,2);
    const omar = fall===1 ? `4 + ${n} · 3` : `4 + ${n-1} · 3`, sara = fall===2 ? `1 + ${n-1} · 3` : `1 + ${n} · 3`;
    const svar = ['Båda har rätt.', 'Bara Sara har rätt.', 'Bara Omar har rätt.'][fall];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Stickmönstret med rutor: figur 1 har 4 stickor, figur 2 har 7, figur 3 har 10. Omar säger: ”Figur ${n} har ${omar} stickor.” Sara säger: ”Figur ${n} har ${sara} stickor.” Vem har rätt?`,
      options:['Båda har rätt.', 'Bara Omar har rätt.', 'Bara Sara har rätt.'], answer:svar,
      hints:['Räkna ut båda uttrycken. Vad blir de?',`Figur ${n} har ${3*n+1} stickor. Vilka uttryck blir ${3*n+1}?`],
      solution:`Figur ${n} har ${3*n+1} stickor. Omars uttryck blir ${fall===1 ? 4+3*n : 3*n+1} och Saras blir ${fall===2 ? 3*n-2 : 3*n+1}. Rätt sätt att tänka: 4 stickor i figur 1 och sedan 3 till ${n-1} gånger, eller 1 sticka först och sedan 3 för var och en av de ${n} rutorna.${fall===1 ? ' Omar lade till 3 en gång för mycket.' : fall===2 ? ' Sara räknade bara ' + (n-1) + ' rutor.' : ''}`,
      diagnose: () => 'Räkna ut båda uttrycken och jämför med hur många stickor figuren har.' }); },
  baklanges(){ const s=rnd(2,9), d=rnd(3,6), n=rnd(8,15), v=s+d*(n-1), t=lista(s, d, 4);
    return numQ({ prompt:`Talföljden ${t.join(', ')}, … fortsätter likadant. Det första talet har plats 1. Vilken plats har talet ${v}?`, answer:n,
      hints:[`Hur mycket större är ${v} än ${s}? Hur många steg om ${d} är det?`,`${v} − ${s} = ${v-s}. ${v-s} / ${d} = ${n-1} steg. Glöm inte det första talet.`],
      solution:`${v} − ${s} = ${v-s}, och ${v-s} / ${d} = ${n-1}. Det är ${n-1} steg efter plats 1, alltså plats ${n}.`,
      wrongs:[[n-1,'Det är antalet steg. Det första talet har plats 1. Vilken plats har talet efter så många steg?']] }); },
  kommerMed(){ const s=rnd(1,6), d=rnd(3,6), k=rnd(8,15), ratt=s+d*k, t=lista(s, d, 4);
    return choiceQ({ instr:'Välj talet som kommer med.', prompt:`Talföljden ${t.join(', ')}, … fortsätter likadant. Vilket av talen kommer med?`,
      options:[String(ratt), String(ratt+1), String(ratt-1)], answer:String(ratt),
      hints:[`Talen ökar med ${d}. Hur långt från ${s} är varje tal du kan välja?`,`Ett tal kommer med om du kan gå från ${s} till talet i steg om ${d}. Det tal som är ${s} mer än ett tal i ${d}-tabellen kommer med.`],
      solution:`${ratt} − ${s} = ${d*k} = ${k} · ${d}. Du kommer dit med ${k} steg om ${d}. De andra talen hamnar mellan två tal i följden.`,
      diagnose: () => `Dra bort ${s} från talet du valde. Går svaret jämnt upp i ${d}-tabellen?` }); }
};

/* ---------- Del 5: Figurmönster som växer ---------- */
const F = {
  /* Spår 1 */
  bokhylla(){ const h=rnd(2,5), n=rnd(5,10), ans=h*n;
    return numQ({ prompt:`Figur 1 är ett torn med ${h} kuber. Varje ny figur får ett torn till. Hur många kuber har figur ${n}?`, answer:ans,
      figure:figurRad([1,2,3].map(i => FORM.torn(h, i)), `Tre figurer av kuber. Figur 1 är ett torn med ${h} kuber, figur 2 är två torn och figur 3 är tre torn.`),
      hints:[`Hur många torn har figur ${n}?`,`Figur ${n} har ${n} torn med ${h} kuber i varje. Räkna ${n} · ${h}.`],
      solution:`Figur ${n} har ${n} torn. ${n} · ${h} = ${ans} kuber.`,
      wrongs:[[h+n,`Figur ${n} har ${n} torn. Hur många kuber är det i varje torn?`],[h*(n-1),`Det är figur ${n-1}. Hur många torn har figur ${n}?`]] }); },
  tBokstav(){ const w=pick([3,5]), n=rnd(6,10), ans=w+n;
    return numQ({ prompt:`Mönstret ser ut som bokstaven T. Taket har ${w} kuber i alla figurer. Under taket finns 1 kub i figur 1, 2 kuber i figur 2 och så vidare. Hur många kuber har figur ${n}?`, answer:ans,
      figure:figurRad([1,2,3].map(i => FORM.T(w, i)), `Tre figurer som ser ut som bokstaven T. Taket har ${w} kuber. Under taket finns 1, 2 och 3 kuber.`),
      hints:['Vad står kvar i alla figurer, och vad växer?',`Taket står kvar: ${w} kuber. Under taket finns lika många kuber som figurens nummer.`],
      solution:`Taket har ${w} kuber och under taket finns ${n}. ${w} + ${n} = ${ans} kuber.`,
      wrongs:[[(w+1)*n,'Taket står kvar. Det är bara under taket som det växer.'],[w*n,'Taket står kvar. Det kommer inte ett nytt tak i varje figur.']] }); },
  starKvar(){ const plus=Math.random()<.5;
    if (plus) return choiceQ({ instr:'Välj det som står kvar.', prompt:'Plusmönstret: vad står kvar i alla figurer?',
      figure:figurRad([1,2,3].map(i => FORM.plus(i)), 'Tre plustecken av kuber. Alla har en kub i mitten. Armarna har 1, 2 och 3 kuber.'),
      options:['Kuben i mitten.', 'Armarna.', 'Alla kuberna.'], answer:'Kuben i mitten.',
      hints:['Titta på figur 1, 2 och 3. Vilken del ser likadan ut i alla?','Armarna blir längre. Vad blir inte större?'],
      solution:'Kuben i mitten finns i alla figurer. Armarna växer med en kub var för varje ny figur.',
      diagnose: () => 'Blir den delen större från figur 1 till figur 3? Då växer den.' });
    const w=pick([3,5]);
    return choiceQ({ instr:'Välj det som står kvar.', prompt:'T-mönstret: vad står kvar i alla figurer?',
      figure:figurRad([1,2,3].map(i => FORM.T(w, i)), `Tre figurer som ser ut som bokstaven T. Taket har ${w} kuber. Under taket finns 1, 2 och 3 kuber.`),
      options:[`Taket med ${w} kuber.`, 'Kuberna under taket.', 'Alla kuberna.'], answer:`Taket med ${w} kuber.`,
      hints:['Titta på figur 1, 2 och 3. Vilken del ser likadan ut i alla?','Delen under taket blir längre. Vad blir inte större?'],
      solution:`Taket med ${w} kuber finns i alla figurer. Under taket kommer det en kub till för varje ny figur.`,
      diagnose: () => 'Blir den delen större från figur 1 till figur 3? Då växer den.' }); },
  tabellNasta(){ const s=rnd(3,8), d=rnd(2,4), ans=s+4*d;
    return numQ({ prompt:`Figur 1 har ${s} kuber, figur 2 har ${s+d} och figur 3 har ${s+2*d}. Mönstret växer lika mycket varje gång. Hur många kuber har figur 5?`, answer:ans,
      hints:['Hur många kuber kommer till för varje ny figur?',`Det kommer ${d} till varje gång. Figur 4 har ${s+3*d}.`],
      solution:`Det kommer ${d} kuber till varje gång: ${lista(s, d, 5).join(', ')}. Figur 5 har ${ans} kuber.`,
      wrongs:[[s+3*d,`Det är figur 4. Hur många har figur 5?`]] }); },

  /* Spår 2 */
  hus(){ const n=rnd(6,10), ans=5*n+1;
    return numQ({ prompt:`Hus av stickor i rad. Husen bredvid varandra delar vägg. Figur 1 har 6 stickor, figur 2 har 11 och figur 3 har 16. Hur många stickor har figur ${n}?`, answer:ans,
      figure:figurRad([1,2,3].map(i => FORM.hus(i)), 'Hus byggda av stickor i rad. Figur 1 är ett hus, figur 2 två hus och figur 3 tre hus. Husen delar vägg.'),
      hints:['Hur många stickor kommer till för varje nytt hus?',`Det kommer 5 stickor till varje gång. Figur ${n} = 6 + ${n-1} · 5.`],
      solution:`Första huset har 6 stickor. Varje nytt hus behöver 5, eftersom väggen delas. 6 + ${n-1} · 5 = ${ans}.`,
      wrongs:[[6*n,'Husen delar vägg. Hur många nya stickor behöver varje nytt hus?'],[5*n,'Kolla med figur 1: 5 · 1 = 5, men figur 1 har 6 stickor.']] }); },
  noaFel(){ const m=pick([['hus av stickor',6,5],['rutor av stickor',4,3]]), n1=pick([4,5,6]), n2=2*n1, f=n=>m[1]+m[2]*(n-1), ans=f(n2);
    return numQ({ prompt:`Ett mönster med ${m[0]}: figur 1 har ${m[1]} stickor, och varje ny figur får ${m[2]} till. Noa säger: ”Figur ${n1} har ${f(n1)} stickor. Då har figur ${n2} dubbelt så många, ${2*f(n1)}.” Hur många har figur ${n2}?`, answer:ans,
      hints:[`Får figur ${n2} dubbelt så många? Tänk på väggen som delas.`,`Räkna från figur ${n1}: det kommer ${m[2]} till ${n2-n1} gånger. ${f(n1)} + ${n2-n1} · ${m[2]}.`],
      solution:`${f(n1)} + ${n2-n1} · ${m[2]} = ${ans}. Noa fick med den första väggen två gånger. Därför blev det en sticka för mycket.`,
      wrongs:[[2*f(n1),`Det är Noas svar. Behöver den andra halvan också en egen första vägg?`]] }); },
  husBaklanges(){ const n=rnd(5,12), v=5*n+1;
    return numQ({ prompt:`Husmönstret: figur 1 har 6 stickor, och varje ny figur får 5 till. Vilken figur har ${v} stickor?`, answer:n,
      hints:[`Hur många stickor har kommit till efter figur 1? Räkna ${v} − 6.`,`${v} − 6 = ${v-6}. ${v-6} / 5 = ${n-1}. Det är så många hus till efter figur 1.`],
      solution:`${v} − 6 = ${v-6}. ${v-6} / 5 = ${n-1} nya hus. 1 + ${n-1} = ${n}. Det är figur ${n}.`,
      wrongs:[[n-1,`Det är antalet hus som kommer till efter figur 1. Vilken figur blir det?`],[n+1,`Kolla: figur ${n+1} har ${5*(n+1)+1} stickor.`]] }); },
  plus(){ const n=rnd(5,12), ans=4*n+1;
    return numQ({ prompt:`Plusmönstret: en kub i mitten och fyra armar. Varje arm är lika lång som figurens nummer. Hur många kuber har figur ${n}?`, answer:ans,
      figure:figurRad([1,2,3].map(i => FORM.plus(i)), 'Tre plustecken av kuber. Figur 1 har 5 kuber, figur 2 har 9 och figur 3 har 13.'),
      hints:[`Hur lång är varje arm i figur ${n}? Hur många armar finns det?`,`4 armar med ${n} kuber och 1 kub i mitten. Räkna 1 + 4 · ${n}.`],
      solution:`1 + 4 · ${n} = 1 + ${4*n} = ${ans} kuber.`,
      wrongs:[[4*n,'Glömde du kuben i mitten?'],[5*n,'Kuben i mitten står kvar. Den kommer inte till i varje figur.']] }); },

  /* Spår 3 */
  trappa(){ const n=rnd(5,8), ans=n*(n+1)/2;
    return numQ({ prompt:`Trappan: figur 1 har 1 kub, figur 2 har 3 kuber och figur 3 har 6 kuber. Hur många kuber har figur ${n}?`, answer:ans,
      figure:figurRad([1,2,3].map(i => FORM.trappa(i)), 'Tre trappor av kuber. Figur 1 är en kub. Figur 2 har 2 kuber i botten och 1 ovanpå. Figur 3 har 3, 2 och 1 kuber.'),
      hints:['Växer trappan lika mycket varje gång? Hur mycket kommer till i figur 2 och i figur 3?',`Figur ${n} har ${n} kuber i botten, sedan ${n-1}, och så vidare upp till 1.`],
      solution:`Figur ${n} = ${[...Array(n).keys()].map(i => n-i).join(' + ')} = ${ans} kuber. Trappan växer med en kub mer för varje figur.`,
      wrongs:[[2*n-1,'Växer trappan lika mycket varje gång? Titta på hur mycket som kommer till.'],[n*n,'Det blir ingen kvadrat. Räkna raderna: ' + n + ', ' + (n-1) + ' …']] }); },
  figur0(){ let s, d; do { s=rnd(5,12); d=rnd(2,5); } while (s-d < 2); const ans=s-d;
    return numQ({ prompt:`Figur 1, 2 och 3 har ${s}, ${s+d} och ${s+2*d} kuber. Mönstret växer lika mycket varje gång. Tänk dig figur 0, innan något har vuxit. Hur många kuber har den? Det är delen som står kvar.`, answer:ans,
      hints:['Hur mycket växer mönstret från en figur till nästa?',`Det växer med ${d}. Gå ett steg bakåt från figur 1.`],
      solution:`Mönstret växer med ${d}. ${s} − ${d} = ${ans}. ${ans} kuber står kvar, och i varje figur kommer ${d} till. Kolla: figur 3 = ${ans} + 3 · ${d} = ${s+2*d}.`,
      wrongs:[[s,'Det är figur 1. Vad var det innan den första ökningen?'],[d,'Det är hur mycket det växer. Vad står kvar?']] }); },
  ikapp(){ const p0=rnd(4,8), q0=rnd(1,3), dq=rnd(3,4), dp=2; let n=1, eq=null;
    while (q0+dq*(n-1) <= p0+dp*(n-1)) { if (q0+dq*(n-1) === p0+dp*(n-1)) eq=n; n++; }
    const P1=lista(p0, dp, 3).join(', '), Q1=lista(q0, dq, 3).join(', ');
    return numQ({ prompt:`Mönster P har ${P1} … kuber. Mönster Q har ${Q1} … kuber. I vilken figur får Q för första gången fler kuber än P?`, answer:n,
      hints:['Vilket mönster växer fortast? Hur mycket hinner Q ikapp i varje figur?',`Q växer ${dq-dp} mer än P i varje figur. Skriv en tabell: figur, P och Q.`],
      solution:`P växer med ${dp} och Q med ${dq}. Figur ${n}: P har ${p0+dp*(n-1)} och Q har ${q0+dq*(n-1)}. Där har Q fler för första gången.`,
      wrongs: eq ? [[eq,`I figur ${eq} har P och Q lika många. Frågan gäller när Q får fler.`]] : [[n-1,`Kolla figur ${n-1}: P har ${p0+dp*(n-2)} och Q har ${q0+dq*(n-2)}. Har Q fler?`]] }); },
  jamfor(){ const a0=rnd(8,14), da=rnd(1,2), b0=rnd(1,4), db=rnd(3,4), n=pick([10,20]), A=a0+da*(n-1), B=b0+db*(n-1);
    const svar = A > B ? 'Mönster A' : B > A ? 'Mönster B' : 'Lika många';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Mönster A har ${lista(a0, da, 3).join(', ')} … kuber. Mönster B har ${lista(b0, db, 3).join(', ')} … kuber. Vilket mönster har flest kuber i figur ${n}?`,
      options:['Mönster A', 'Mönster B', 'Lika många'], answer:svar,
      hints:['Vilket mönster har flest från början, och vilket växer fortast?',`Figur ${n} i A: ${a0} + ${n-1} · ${da}. I B: ${b0} + ${n-1} · ${db}.`],
      solution:`A: ${a0} + ${n-1} · ${da} = ${A}. B: ${b0} + ${n-1} · ${db} = ${B}. ${A === B ? 'De har lika många.' : `${svar} har flest.`}`,
      diagnose: () => `Räkna ut figur ${n} för båda mönstren och jämför.` }); }
};

/* ---------- Del 6: Skriv en algoritm ---------- */
const ORDNINGAR = [
  ['talet mitt emellan två tal', ['Skriv två tal.', 'Lägg ihop talen.', 'Halvera summan.', 'Skriv svaret.']],
  ['dubbelt så mycket som ett tal, plus 1', ['Skriv ett tal.', 'Dubbla talet.', 'Addera 1.', 'Skriv svaret.']],
  ['ett tal gånger 10, minus 1', ['Skriv ett tal.', 'Multiplicera med 10.', 'Subtrahera 1.', 'Skriv svaret.']]
];
const A = {
  /* Spår 1 */
  folj(){ const x=rnd(11,49), a=pick([5,10,20]), b=rnd(1,4), ans=x+a-b;
    return numQ({ prompt:`Följ algoritmen steg för steg. Du börjar med ${x}. Vilket tal skriver du till sist?`, answer:ans,
      figure:ALG([`Skriv talet ${x}.`, `Addera ${a}.`, `Subtrahera ${b}.`, 'Skriv svaret.']),
      hints:['Gör ett steg i taget. Vilket tal har du efter steg 2?',`Efter steg 2 har du ${x+a}. Subtrahera betyder dra bort.`],
      solution:`${x} + ${a} = ${x+a}. ${x+a} − ${b} = ${ans}.`,
      wrongs:[[x+a+b,'Subtrahera betyder dra bort. Vad blir det då?'],[x+a,'Du har gjort steg 2. Vad står i steg 3?']] }); },
  efterSteg(){ const [vad, steg]=pick(ORDNINGAR), i=rnd(0,2), ratt=steg[i+1];
    return choiceQ({ instr:'Välj steget som kommer sedan.', prompt:`Algoritmen räknar ut ${vad}. Stegen står i fel ordning. Vilket steg kommer efter ”${steg[i]}”?`,
      figure:FIG.lastext('Stegen i fel ordning', shuffle(steg)),
      options:steg.filter((s, j) => j !== i), answer:ratt,
      hints:['Vad måste du ha gjort innan du kan göra nästa steg?',`Algoritmen ska räkna ut ${vad}. Vad gör du först, och vad gör du sist?`],
      solution:`Rätt ordning: ${steg.map((s, j) => `${j+1}. ${s}`).join(' ')}`,
      diagnose: () => 'Prova med ett tal. Fungerar ordningen du valde?' }); },
  testaMitt(){ const x=rnd(2,20), y=x+2*rnd(1,8), ans=(x+y)/2;
    return numQ({ prompt:`Testa algoritmen med talen ${x} och ${y}. Vilket svar får du?`, answer:ans,
      figure:ALG(['Skriv två tal.', 'Lägg ihop talen.', 'Halvera summan.', 'Skriv svaret.']),
      hints:['Gör ett steg i taget. Vad blir summan?',`${x} + ${y} = ${x+y}. Halvera betyder dela med 2.`],
      solution:`${x} + ${y} = ${x+y}. Hälften av ${x+y} är ${ans}. ${ans} ligger mitt emellan ${x} och ${y}.`,
      wrongs:[[x+y,'Det är summan. Vilket steg kommer sedan?']] }); },
  saknas(){ const [t, b]=pick([[9,10],[8,10],[19,20],[11,10],[12,10]]), diff=t-b, namn=pick(['Kim','Maja','Elias','Amira']);
    const ratt = diff < 0 ? `Subtrahera ${-diff}.` : `Addera ${diff}.`, motsatt = diff < 0 ? `Addera ${-diff}.` : `Subtrahera ${diff}.`;
    return choiceQ({ instr:'Välj steget som saknas.', prompt:`${namn} vill räkna ut ett tal plus ${t}. ${namn} skriver algoritmen här. Ett steg saknas före ”Skriv svaret”. Vilket steg saknas?`,
      figure:ALG(['Skriv talet.', `Addera ${b}.`, 'Skriv svaret.']),
      options:[ratt, motsatt, `Subtrahera ${b}.`], answer:ratt,
      hints:[`Testa med talet 15. Vad blir 15 + ${b}? Vad borde det bli?`,`15 + ${b} = ${15+b}, men 15 + ${t} = ${15+t}. Hur mycket skiljer det?`],
      solution:`Addera ${b} ger ${Math.abs(diff)} ${diff < 0 ? 'för mycket' : 'för lite'}. Steget som saknas är: ${ratt}`,
      diagnose: () => 'Testa algoritmen med ditt steg och talet 15. Blir svaret rätt?' }); },

  /* Spår 2 */
  tanketrick(){ const x=rnd(3,15), a=pick([4,6,8,10,12]), ans=a/2;
    return numQ({ prompt:`Testa algoritmen med talet ${x}. Vilket svar får du?`, answer:ans,
      figure:ALG(['Skriv ett tal.', 'Multiplicera med 2.', `Addera ${a}.`, 'Halvera.', 'Subtrahera talet du började med.', 'Skriv svaret.']),
      hints:['Gör ett steg i taget och skriv talet efter varje steg.',`${x} · 2 = ${2*x}. ${2*x} + ${a} = ${2*x+a}. Halvera, och dra sedan bort ${x}.`],
      solution:`${x} · 2 = ${2*x}. ${2*x} + ${a} = ${2*x+a}. Hälften är ${x+ans}. ${x+ans} − ${x} = ${ans}. Du får alltid ${ans}, vilket tal du än börjar med.`,
      wrongs:[[x+ans,'Du har inte gjort steg 5. Vilket tal började du med?'],[2*x+a,'Du har gjort steg 3. Vad står i steg 4 och 5?']] }); },
  bugg(){ const n=rnd(4,12), m=pick([25,50]), fick = m===25 ? 50*n : 100*n;
    const steg = m===25 ? ['Skriv talet.', 'Multiplicera med 100.', 'Halvera.', 'Skriv svaret.'] : ['Skriv talet.', 'Multiplicera med 100.', 'Skriv svaret.'];
    const ratt=`Den ger ${fick}, men ${n} · ${m} = ${n*m}. Ett steg Halvera fattas.`;
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Algoritmen ska räkna ut ett tal gånger ${m}. Testa med ${n}. Vad händer?`, figure:ALG(steg),
      options:[ratt, `Den ger ${n*m}. Den fungerar som den ska.`, `Den ger ${fick}. Steget Multiplicera ska tas bort.`], answer:ratt,
      hints:[`Följ stegen med ${n}. Vilket tal får du?`,`${n} · ${m} = ${n*m}. Är det samma som algoritmen ger?`],
      solution:`Algoritmen ger ${fick}. Men ${n} · ${m} = ${n*m}. ${m} är ${m===25 ? 'en fjärdedel' : 'hälften'} av 100, så du ska halvera ${m===25 ? 'två gånger' : 'en gång'}.`,
      diagnose: () => `Följ stegen med talet ${n} och jämför med ${n} · ${m}.` }); },
  upprepa(){ const x=rnd(3,9), k=rnd(2,3), ans=x*2**k;
    return numQ({ prompt:`Följ algoritmen. Du börjar med ${x}. Vilket tal skriver du till sist?`, answer:ans,
      figure:ALG([`Skriv talet ${x}.`, `Upprepa ${k} gånger: Dubbla talet.`, 'Skriv svaret.']),
      hints:['Dubbla betyder gånger 2. Hur många gånger ska du dubbla?',`${x} · 2 = ${2*x}. Dubbla sedan det nya talet${k===3 ? ', och en gång till' : ''}.`],
      solution:`${[...Array(k+1).keys()].map(i => x*2**i).join(' → ')}. Svaret är ${ans}.`,
      wrongs:[[x*2*k,`Dubbla det nya talet varje gång, inte det första.`],[x*k,'Dubbla betyder gånger 2. Gör det ' + k + ' gånger.'],[2*x,'Du har dubblat en gång. Hur många gånger ska du upprepa?']] }); },
  folj2(){ const x=rnd(4,20), m=rnd(2,5); let a=rnd(2,9); if ((x*m + a) % 2) a++; const ans=(x*m+a)/2;
    return numQ({ prompt:`Följ algoritmen steg för steg. Du börjar med ${x}. Vilket tal skriver du till sist?`, answer:ans,
      figure:ALG([`Skriv talet ${x}.`, `Multiplicera med ${m}.`, `Addera ${a}.`, 'Halvera.', 'Skriv svaret.']),
      hints:['Skriv talet efter varje steg. Vad har du efter steg 2?',`${x} · ${m} = ${x*m}. ${x*m} + ${a} = ${x*m+a}. Halvera betyder dela med 2.`],
      solution:`${x} · ${m} = ${x*m}. ${x*m} + ${a} = ${x*m+a}. ${x*m+a} / 2 = ${ans}.`,
      wrongs:[[x*m+a,'Glömde du att halvera?'],[x*m/2+a,'Du halverade innan du adderade. I vilken ordning står stegen?']] }); },

  /* Spår 3 */
  ordningRoll(){ const n=rnd(2,9), a=rnd(2,6), m=rnd(2,5), ans=a*(m-1);
    return numQ({ prompt:`Testa båda algoritmerna med ${n}. Hur mycket större blir svaret från A än från B?`, answer:ans,
      figure:FIG.lastext(null, [`Algoritm A: 1. Skriv talet. 2. Addera ${a}. 3. Multiplicera med ${m}. 4. Skriv svaret.`, `Algoritm B: 1. Skriv talet. 2. Multiplicera med ${m}. 3. Addera ${a}. 4. Skriv svaret.`]),
      hints:['Räkna ut A och B var för sig. Spelar ordningen roll?',`A: (${n} + ${a}) · ${m} = ${(n+a)*m}. B: ${n} · ${m} + ${a} = ${n*m+a}.`],
      solution:`A ger ${(n+a)*m} och B ger ${n*m+a}. Skillnaden är ${ans}. I A multipliceras också ${a} med ${m}, så skillnaden blir ${a} · ${m} − ${a} = ${ans}, vilket tal du än börjar med.`,
      wrongs:[[0,'Spelar ordningen roll? Räkna ut A och B var för sig.'],[a,`I A multipliceras ${a} med ${m}. Hur mycket blir det?`]] }); },
  kortare(){ const a=rnd(3,6), k=rnd(3,5), b=rnd(1,a-1);
    const ratt=`Skriv talet. Upprepa ${k} gånger: Addera ${a}. Sedan: Subtrahera ${b}. Skriv svaret.`;
    return choiceQ({ instr:'Välj den algoritm som gör samma sak.', prompt:'Vilken kortare algoritm ger alltid samma svar som den här?',
      figure:ALG(['Skriv talet.', ...Array(k).fill(`Addera ${a}.`), `Subtrahera ${b}.`, 'Skriv svaret.']),
      options:[ratt, `Skriv talet. Addera ${a*k}. Skriv svaret.`, `Skriv talet. Upprepa ${k} gånger: Addera ${a} och subtrahera ${b}. Skriv svaret.`], answer:ratt,
      hints:['Testa alla tre med talet 10. Vilken ger samma svar som den långa?',`Den långa: 10 + ${k} · ${a} − ${b} = ${10+k*a-b}. Hur många gånger ska ${b} dras bort?`],
      solution:`Den långa algoritmen adderar ${a} ${k} gånger och subtraherar ${b} en gång. Det gör bara den med Upprepa och Subtrahera efteråt. Med 10 blir svaret ${10+k*a-b}.`,
      diagnose: () => 'Testa den du valde med talet 10 och jämför med den långa algoritmen.' }); },
  plusAlg(){ const p=pick([[4,'kuber','plusmönstret'],[5,'stickor','husmönstret'],[3,'stickor','stickmönstret med rutor']]), n=rnd(15,30), ans=p[0]*n+1;
    return numQ({ prompt:`Algoritmen räknar ut hur många ${p[1]} en figur i ${p[2]} har. Hur många ${p[1]} har figur ${n}?`, answer:ans,
      figure:ALG(['Skriv figurens nummer.', `Multiplicera med ${p[0]}.`, 'Addera 1.', 'Skriv svaret.']),
      hints:['Följ stegen med figurens nummer. Vad gör du först?',`${n} · ${p[0]} = ${n*p[0]}. Sedan addera 1.`],
      solution:`${n} · ${p[0]} = ${n*p[0]}. ${n*p[0]} + 1 = ${ans}.`,
      wrongs:[[p[0]*(n+1),'Du adderade först. I vilken ordning står stegen?'],[p[0]*n,'Glömde du steg 3?']] }); },
  baklangesAlg(){ const m=rnd(2,5), a=rnd(1,9), x=rnd(3,12), v=x*m+a, namn=pick(['Lina','Omar','Noah','Sara']);
    const w=[[v-a,`Du har subtraherat ${a}. Vilket steg ska du göra baklänges sedan?`]];
    if ((v+a) % m === 0) w.push([(v+a)/m,`Baklänges blir addera till subtrahera. Vad blir ${v} − ${a}?`]);
    return numQ({ prompt:`${namn} tänkte på ett tal och följde algoritmen. ${namn} fick ${v}. Vilket tal tänkte ${namn} på?`, answer:x,
      figure:ALG(['Skriv talet du tänker på.', `Multiplicera med ${m}.`, `Addera ${a}.`, 'Skriv svaret.']),
      hints:['Gör stegen baklänges. Vilket steg gjordes sist?',`Baklänges: subtrahera ${a} först, ${v} − ${a} = ${v-a}. Dela sedan med ${m}.`],
      solution:`${v} − ${a} = ${v-a}. ${v-a} / ${m} = ${x}. Kolla: ${x} · ${m} + ${a} = ${v}.`,
      wrongs:w }); }
};

omrade({
  arskurs:4, amne:'matematik', omrade:'algebra', namn:'Algebra',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak4-likhetstecknet', spar:1, uppgift:L.fattasHoger },
    { del:'matematik-ak4-multiplikation-och-division-hor-ihop', spar:1, uppgift:M.familj },
    { del:'matematik-ak4-hitta-det-okanda-talet', spar:1, uppgift:O.rutaForst },
    { del:'matematik-ak4-monster', spar:2, uppgift:P.saknas },
    { del:'matematik-ak4-figurmonster-som-vaxer', spar:2, uppgift:F.plus },
    { del:'matematik-ak4-skriv-en-algoritm', spar:3, uppgift:A.baklangesAlg },
    { del:'matematik-ak4-likhetstecknet', spar:3, uppgift:L.utanSumma },
    { del:'matematik-ak4-hitta-det-okanda-talet', spar:3, uppgift:O.saraFel }
  ],
  delar:{
    'matematik-ak4-likhetstecknet':{
      titel:'Lika mycket på båda sidor',
      forklaring:[
        '[[Likhetstecknet]] = betyder ”är lika mycket som”. Det betyder inte att svaret kommer.',
        'En [[likhet]] är som en våg i [[balans]]. Det ska vara lika mycket på båda sidor.',
        'Ibland fattas ett tal. Det kallas ett [[obekant tal]]. Räkna ut den sida du kan. Hitta sedan talet som gör båda sidorna lika.'
      ],
      exempel:{ titel:'Exempel: 8 + 4 = ☐ + 5', steg:['Läs så här: 8 + 4 är lika mycket som ☐ + 5.','Vänster sida: 8 + 4 = 12.','Vilket tal plus 5 blir 12? Det är 7.','Rutan är 7, inte 12. Kolla: 7 + 5 = 12.'] },
      ord:{
        'likhetstecknet':'Tecknet =. Det betyder ”är lika mycket som”.',
        'likhet':'Två sidor med = emellan. Det är lika mycket på båda sidor.',
        'balans':'En våg är i balans när båda sidorna väger lika mycket.',
        'obekant tal':'Ett tal som vi inte vet än. Det står ofta som en ruta ☐.'
      },
      antal:8,
      spar:{
        1:[L.santVal, L.fattasHoger, L.fattasEnsam, L.vagen],
        2:[L.santVal2, L.fattas2, L.fattasMinus, L.fattasGanger],
        3:[L.utanSumma, L.kimFel, L.tvaRutor, L.lurar]
      }
    },
    'matematik-ak4-multiplikation-och-division-hor-ihop':{
      titel:'Multiplikation och division hör ihop',
      forklaring:[
        'En rektangel med 3 rader och 8 rutor i varje rad har 24 rutor. Den visar fyra räkningar. Det kallas en [[talfamilj]].',
        'Talfamiljen: 3 · 8 = 24, 8 · 3 = 24, 24 / 3 = 8 och 24 / 8 = 3. Multiplikation och division har ett [[samband]].',
        'Därför kan du [[kontrollera]] en division med multiplikation. 24 / 3 = 8 stämmer, eftersom 3 · 8 = 24.'
      ],
      exempel:{ titel:'Exempel: stämmer 56 / 8 = 6?', steg:['Kolla med multiplikation: 8 · 6 = 48.','48 är inte 56. Divisionen stämmer inte.','Vilket tal gånger 8 blir 56? 8 · 7 = 56.','Rätt är 56 / 8 = 7.'] },
      ord:{
        'talfamilj':'Fyra räkningar med samma tre tal, till exempel 3 · 8 = 24, 8 · 3 = 24, 24 / 3 = 8 och 24 / 8 = 3.',
        'samband':'Två saker hör ihop. Om du vet den ena vet du också den andra.',
        'kontrollera':'Kolla om svaret stämmer.'
      },
      antal:8,
      spar:{
        1:[M.rader, M.familj, M.kollaVal, M.stammer],
        2:[M.helFamilj, M.ratta, M.stolar, M.familjVal],
        3:[M.antalRekt, M.anvand, M.storKolla, M.radVal]
      }
    },
    'matematik-ak4-hitta-det-okanda-talet':{
      titel:'Hitta det okända talet',
      forklaring:[
        'Ibland står det en ruta ☐ i en [[likhet]]. Rutan står för ett [[okänt tal]].',
        'Använd talfamiljen. I ☐ · 6 = 42 frågar du: vilket tal gånger 6 blir 42? Det är samma som 42 / 6 = 7.',
        'Till sist ska du [[sätta in]] talet och kolla: 7 · 6 = 42. Det stämmer.',
        'Ibland står det en bokstav i stället för rutan, till exempel n · 9 = 72. Bokstaven är ett annat sätt att skriva rutan.'
      ],
      exempel:{ titel:'Exempel: 45 / ☐ = 5', steg:['Läs med ord: 45 delat med vilket tal blir 5?','Använd talfamiljen: 5 · ☐ = 45. Det är 9.','Sätt in och kolla: 45 / 9 = 5. Det stämmer.','Den som skriver 225 kan kolla: 45 / 225 blir inte 5.'] },
      ord:{
        'likhet':'Lika mycket på båda sidor om =.',
        'okänt tal':'Ett tal som vi inte vet än. Det står som en ruta ☐ eller en bokstav.',
        'sätta in':'Skriva talet i rutan och räkna för att kolla.'
      },
      antal:8,
      spar:{
        1:[O.valjRakning, O.gomdaRader, O.rutaForst, O.grupper],
        2:[O.rutaPlats, O.lucas, O.pennor, O.bokstav],
        3:[O.sammaVal, O.balansGanger, O.saraFel, O.divBalans]
      }
    },
    'matematik-ak4-monster':{
      titel:'Hitta regeln',
      forklaring:[
        'Ett [[mönster]] följer en [[regel]]. Regeln är det som händer varje gång, till exempel +3.',
        'En [[talföljd]] är tal i rad som följer en regel: 2, 5, 8, 11 … Här är regeln +3.',
        'När du har hittat regeln kan du fortsätta. Du kan också [[förutsäga]] hur det blir långt fram, utan att skriva alla tal före.'
      ],
      exempel:{ titel:'Exempel: 4, 7, 10, 13 …', steg:['Från 4 till 7 är det 3. Från 7 till 10 är det också 3.','Regeln är +3.','Nästa tal är 13 + 3 = 16.','Det 10:e talet: 4 + 9 · 3 = 31. Det kommer till 3 nio gånger efter det första talet.'] },
      ord:{
        'mönster':'Något som upprepas eller växer efter en regel.',
        'regel':'Det som händer varje gång, till exempel +3.',
        'talföljd':'Tal i rad som följer en regel.',
        'förutsäga':'Räkna ut hur det blir längre fram, innan du har kommit dit.'
      },
      antal:8,
      spar:{
        1:[P.fortsatt, P.regelVal, P.stickor, P.minskar],
        2:[P.fortsattTyp, P.prickar, P.regelVal2, P.saknas],
        3:[P.figur50, P.tvaSatt, P.baklanges, P.kommerMed]
      }
    },
    'matematik-ak4-figurmonster-som-vaxer':{
      titel:'Figurmönster som växer',
      forklaring:[
        'Ett [[figurmönster]] är figurer som växer efter en regel. Varje figur har ett [[figurnummer]]: figur 1, figur 2, figur 3 …',
        'Titta på vad som står kvar och vad som växer. Det som står kvar finns i alla figurer.',
        'En [[tabell]] med figur och antal hjälper dig att se hur mycket det växer varje gång.'
      ],
      exempel:{ titel:'Exempel: plusmönstret', steg:['I plusmönstret står kuben i mitten kvar.','De fyra armarna är lika långa som figurens nummer.','Figur 10: 1 kub i mitten och 4 armar med 10 kuber.','1 + 4 · 10 = 41 kuber.'] },
      ord:{
        'figurmönster':'Figurer i rad som växer efter en regel.',
        'figurnummer':'Vilken figur det är i ordningen: figur 1, figur 2 och så vidare.',
        'tabell':'Rader och kolumner där du skriver figurens nummer och antalet.'
      },
      antal:8,
      spar:{
        1:[F.bokhylla, F.tBokstav, F.starKvar, F.tabellNasta],
        2:[F.hus, F.noaFel, F.husBaklanges, F.plus],
        3:[F.trappa, F.figur0, F.ikapp, F.jamfor]
      }
    },
    'matematik-ak4-skriv-en-algoritm':{
      titel:'Skriv en algoritm',
      forklaring:[
        'En [[algoritm]] är steg i rätt ordning som alltid ger rätt svar.',
        'Varje steg ska vara [[exakt]]. Skriv ett verb först, till exempel Addera, Subtrahera, Multiplicera, Dubbla eller Halvera. En sak per steg.',
        '[[Testa]] algoritmen med ett tal. Blev något fel? Rätta det steget.',
        'Steg som görs flera gånger kan skrivas med [[upprepa]].'
      ],
      exempel:{ titel:'Exempel: talet mitt emellan två tal', steg:['1. Skriv två tal.','2. Lägg ihop talen.','3. Halvera summan.','4. Skriv svaret.','Testa med 4 och 10: 4 + 10 = 14. Hälften av 14 är 7. 7 ligger mitt emellan.'] },
      ord:{
        'algoritm':'Exakta steg i rätt ordning för en räkning.',
        'exakt':'Så tydligt att man inte behöver fråga.',
        'testa':'Prova med ett tal och se om svaret stämmer.',
        'upprepa':'Gör samma steg flera gånger.'
      },
      antal:8,
      spar:{
        1:[A.folj, A.efterSteg, A.testaMitt, A.saknas],
        2:[A.tanketrick, A.bugg, A.upprepa, A.folj2],
        3:[A.ordningRoll, A.kortare, A.plusAlg, A.baklangesAlg]
      },
      skriv:{
        uppgift:'Skriv en algoritm som räknar ut ett tal gånger 4 genom att dubbla. Testa den med ett tal och skriv vad du fick.',
        checklista:['Står stegen i rätt ordning?','Börjar varje steg med ett verb, till exempel Skriv eller Dubbla?','Gör varje steg bara en sak?','Har du testat med ett tal och skrivit svaret?'],
        exempel:'Du kan börja så här: ”1. Skriv talet. 2. Dubbla talet.”',
        modell:{
          1:'1. Skriv talet. 2. Dubbla talet. 3. Dubbla talet. 4. Skriv svaret. Jag testade med 6. 6 blir 12, och 12 blir 24. 6 · 4 = 24.',
          2:'1. Skriv talet. 2. Upprepa 2 gånger: Dubbla talet. 3. Skriv svaret. Jag testade med 7: 7 → 14 → 28. Det stämmer, för 7 · 4 = 28.',
          3:'1. Skriv talet. 2. Upprepa 2 gånger: Dubbla talet. 3. Skriv svaret. Jag testade med 7 och fick 28, och med 15 och fick 60. Det fungerar eftersom gånger 4 är samma som gånger 2 och sedan gånger 2 igen. Vill man räkna gånger 8 upprepar man 3 gånger i stället.'
        }
      }
    }
  }
});

})();
/* === SLUT: algebra === */

/* === OMRÅDE: geometri === */
/* ==========================================================
   ELEVGUIDEN – MATEMATIK ÅRSKURS 4 – GEOMETRI
   Sex delar som i Lektionsguiden (se innehall/struktur.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje uppgift är en funktion som ger nya tal varje gång.
   ========================================================== */
(function(){

const NAMN = ['Amira','Elias','Noah','Sara','Liam','Hiba','Omar','Maja','Yusuf','Ella','Leo','Nora'];
const pad2 = n => String(n).padStart(2, '0');
const gen = n => n.endsWith('s') ? n : n + 's';
const rutor = n => `${n} ${n===1 ? 'ruta' : 'rutor'}`;

/* ---------- Ritverktyg ---------- */
const svg = (w, h, label, inner) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${inner}</svg>`;
const poly = (pts, fill=false, w=2.5) => `<polygon points="${pts.map(p => p.join(',')).join(' ')}" ${fill ? 'style="fill:var(--n-terracotta-soft);fill-opacity:.15"' : 'fill="none"'} stroke="currentColor" stroke-width="${w}" stroke-linejoin="round"/>`;
const streck = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/>`;
const txt = (x, y, s, anchor='middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}">${s}</text>`;
const unit = (a, b) => { const dx=b[0]-a[0], dy=b[1]-a[1], l=Math.hypot(dx,dy); return [dx/l, dy/l]; };
const rotera = (pts, deg, cx, cy) => { const r=deg*Math.PI/180, c=Math.cos(r), s=Math.sin(r);
  return pts.map(([x,y]) => [Math.round((cx + (x-cx)*c - (y-cy)*s)*10)/10, Math.round((cy + (x-cx)*s + (y-cy)*c)*10)/10]); };

/* Rutnät: cols · rows rutor, ruta 20 px, kant 10 px. inner får hjälpfunktionen P(x,y). */
function rutnat(cols, rows, label, inner, extraH=0){
  const S=20, W=cols*S+20, H=rows*S+20+extraH, P=(x,y) => [10+x*S, 10+y*S];
  let g='';
  for (let x=0; x<=cols; x++) g += `<line x1="${10+x*S}" y1="10" x2="${10+x*S}" y2="${10+rows*S}" stroke="currentColor" stroke-opacity=".9" stroke-width="1"/>`;
  for (let y=0; y<=rows; y++) g += `<line x1="10" y1="${10+y*S}" x2="${10+cols*S}" y2="${10+y*S}" stroke="currentColor" stroke-opacity=".9" stroke-width="1"/>`;
  return svg(W, H, label, g + inner(P));
}

/* Månghörning med markeringar: t = streck per sida, a = pilar per sida, r = hörn med rät vinkel. Sida i går från hörn i till hörn i+1. */
function figur(pts, m={}){
  const n=pts.length, t=m.t||[], a=m.a||[], r=m.r||[];
  let s = poly(pts);
  for (let i=0; i<n; i++) {
    const A=pts[i], B=pts[(i+1)%n], u=unit(A,B), no=[-u[1], u[0]], M=[(A[0]+B[0])/2, (A[1]+B[1])/2];
    for (let k=0; k<(t[i]||0); k++) { const o=(k-((t[i]-1)/2))*6, c=[M[0]+u[0]*o, M[1]+u[1]*o];
      s += `<line x1="${c[0]-no[0]*7}" y1="${c[1]-no[1]*7}" x2="${c[0]+no[0]*7}" y2="${c[1]+no[1]*7}" stroke="currentColor" stroke-width="2"/>`; }
    for (let k=0; k<(a[i]||0); k++) { const u0 = (n===4 && i>=2) ? [-u[0], -u[1]] : u; const o=(k-((a[i]-1)/2))*8 + (t[i] ? 20 : 0), c=[M[0]+u[0]*o, M[1]+u[1]*o];
      s += `<polyline points="${c[0]-u0[0]*4+no[0]*5},${c[1]-u0[1]*4+no[1]*5} ${c[0]+u0[0]*4},${c[1]+u0[1]*4} ${c[0]-u0[0]*4-no[0]*5},${c[1]-u0[1]*4-no[1]*5}" fill="none" stroke="currentColor" stroke-width="2"/>`; }
  }
  for (const i of r) { const P=pts[i], u1=unit(P, pts[(i+n-1)%n]), u2=unit(P, pts[(i+1)%n]), d=11;
    s += `<polyline points="${P[0]+u1[0]*d},${P[1]+u1[1]*d} ${P[0]+u1[0]*d+u2[0]*d},${P[1]+u1[1]*d+u2[1]*d} ${P[0]+u2[0]*d},${P[1]+u2[1]*d}" fill="none" stroke="currentColor" stroke-width="1.5"/>`; }
  return s;
}

/* Fyrhörningar i en ruta 200 · 140 */
const FYR = {
  kvadrat:      { p:[[55,25],[135,25],[135,105],[55,105]], t:[1,1,1,1], a:[1,2,1,2], r:[0,1,2,3], namn:'kvadrat' },
  kvadratVriden:{ p:[[95,8],[157,70],[95,132],[33,70]], t:[1,1,1,1], a:[1,2,1,2], r:[0,1,2,3], namn:'kvadrat' },
  rektangel:    { p:[[25,35],[175,35],[175,105],[25,105]], t:[1,2,1,2], a:[1,2,1,2], r:[0,1,2,3], namn:'rektangel' },
  rektStaende:  { p:[[70,10],[130,10],[130,130],[70,130]], t:[2,1,2,1], a:[1,2,1,2], r:[0,1,2,3], namn:'rektangel' },
  romb:         { p:[[95,8],[140,70],[95,132],[50,70]], t:[1,1,1,1], a:[1,2,1,2], r:[], namn:'romb' },
  rombSned:     { p:[[30,110],[110,110],[158,46],[78,46]], t:[1,1,1,1], a:[1,2,1,2], r:[], namn:'romb' },
  parallellogram:{ p:[[25,110],[135,110],[175,35],[65,35]], t:[1,2,1,2], a:[1,2,1,2], r:[], namn:'parallellogram' },
  trapets:      { p:[[20,110],[180,110],[135,35],[65,35]], t:[0,0,0,0], a:[1,0,1,0], r:[], namn:'parallelltrapets' },
  ratTrapets:   { p:[[30,110],[170,110],[115,35],[30,35]], t:[0,0,0,0], a:[1,0,1,0], r:[0,3], namn:'parallelltrapets' },
  fyrhorning:   { p:[[30,115],[165,100],[140,25],[55,50]], t:[], a:[], r:[], namn:'fyrhörning' }
};
const fyrSVG = (f, marks=true, label='En fyrhörning') => svg(200, 140, label, figur(f.p, marks ? f : {}));

/* Vinkel: deg grader, ena benet i riktningen rot (grader). Ritas centrerad kring (cx, cy). */
function vinkelDel(deg, rot, cx, cy, len){
  const r1=rot*Math.PI/180, r2=(rot+deg)*Math.PI/180;
  let V=[0,0], A=[len*Math.cos(r1), -len*Math.sin(r1)], B=[len*Math.cos(r2), -len*Math.sin(r2)];
  const xs=[V[0],A[0],B[0]], ys=[V[1],A[1],B[1]], mx=(Math.min(...xs)+Math.max(...xs))/2, my=(Math.min(...ys)+Math.max(...ys))/2;
  const f = p => [Math.round((p[0]-mx+cx)*10)/10, Math.round((p[1]-my+cy)*10)/10];
  V=f(V); A=f(A); B=f(B);
  const rr=len*0.22, s=[V[0]+rr*Math.cos(r1), V[1]-rr*Math.sin(r1)], e=[V[0]+rr*Math.cos(r2), V[1]-rr*Math.sin(r2)];
  return `<polyline points="${A.join(',')} ${V.join(',')} ${B.join(',')}" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`
    + `<path d="M${s[0].toFixed(1)},${s[1].toFixed(1)} A${rr.toFixed(1)},${rr.toFixed(1)} 0 0 0 ${e[0].toFixed(1)},${e[1].toFixed(1)}" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
}
const vinkelSVG = (deg, rot=0) => svg(200, 140, 'En vinkel ritad med två raka ben som möts i ett hörn', vinkelDel(deg, rot, 100, 70, 95));
const spetsig = () => rnd(25, 65), trubbig = () => rnd(115, 155);
const vinkelSort = d => d === 90 ? 'rät' : d < 90 ? 'spetsig' : 'trubbig';

/* Klocka med visare */
function klockaSVG(h, m){
  let s = `<circle cx="70" cy="70" r="62" fill="none" stroke="currentColor" stroke-width="2.5"/>`;
  for (let i=1; i<=12; i++) { const v=i*30*Math.PI/180; s += txt((70+50*Math.sin(v)).toFixed(1), (75-50*Math.cos(v)).toFixed(1), i); }
  const hv=((h%12)+m/60)*30*Math.PI/180, mv=m*6*Math.PI/180;
  s += `<line x1="70" y1="70" x2="${(70+30*Math.sin(hv)).toFixed(1)}" y2="${(70-30*Math.cos(hv)).toFixed(1)}" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>`;
  s += `<line x1="70" y1="70" x2="${(70+44*Math.sin(mv)).toFixed(1)}" y2="${(70-44*Math.cos(mv)).toFixed(1)}" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>`;
  s += `<circle cx="70" cy="70" r="3.5" style="fill:var(--n-terracotta)"/>`;
  return svg(140, 140, 'En klocka med en kort och en lång visare', s);
}

/* Tid: minuter efter midnatt */
const tStr = t => { t=((t%1440)+1440)%1440; const h=Math.floor(t/60); return `${h===0 ? '00' : h}.${pad2(t%60)}`; };
const decTal = t => Math.floor(t/60)*100 + t%60;
const hmStr = min => { const h=Math.floor(min/60), m=min%60, d=[];
  if (h) d.push(`${h} ${h===1 ? 'timme' : 'timmar'}`); if (m) d.push(`${m} ${m===1 ? 'minut' : 'minuter'}`); return d.join(' och '); };
function tidslinjeSVG(tider){
  const a=tider[0], b=tider[tider.length-1], X = t => 25 + (t-a)/(b-a)*250;
  let s = `<line x1="15" y1="25" x2="285" y2="25" stroke="currentColor" stroke-width="2"/>`;
  for (const t of tider) s += `<line x1="${X(t).toFixed(1)}" y1="15" x2="${X(t).toFixed(1)}" y2="35" stroke="currentColor" stroke-width="2"/>` + txt(X(t).toFixed(1), 54, tStr(t));
  return svg(300, 62, `En tidslinje med strecken ${andList(tider.map(tStr))}`, s);
}
const MIN_INSTR = 'Skriv svaret i minuter, bara talet.';

/* ---------- Del 1: Längdenheter (matematik-ak4-langdenheter) ---------- */
const MM = { mm:1, cm:10, dm:100, m:1000, km:1000000 };
function linjalSVG(L){
  const x0=15, k=2.7; let s='';
  for (let i=0; i<=100; i++) { const x=(x0+i*k).toFixed(1), h=i%10===0 ? 16 : i%5===0 ? 11 : 7;
    s += `<line x1="${x}" y1="40" x2="${x}" y2="${40+h}" stroke="currentColor" stroke-width="${i%10===0 ? 1.5 : 1}"/>`;
    if (i%10===0) s += txt(x, 72, i/10); }
  s += `<rect x="${x0}" y="20" width="${(L*k).toFixed(1)}" height="10" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`;
  s += `<line x1="8" y1="40" x2="${x0+100*k+7}" y2="40" stroke="currentColor" stroke-width="2"/>` + txt(x0+100*k+12, 72, 'cm', 'start');
  return svg(330, 80, 'En linjal med centimeter och millimeterstreck. Ovanför linjalen ligger ett streck som börjar vid noll', s);
}
const L = {
  /* Spår 1 */
  mTillCm(){ const a=rnd(2,9), ans=a*100;
    return numQ({ prompt:`Hur många centimeter är ${a} m?`, answer:ans,
      hints:['Hur många centimeter är 1 meter?', `1 m = 100 cm. Räkna ${a} · 100.`],
      solution:`1 m = 100 cm. ${a} · 100 = ${ans}. ${a} m = ${ans} cm.`,
      wrongs:[[a*10,'Från m till cm är det två steg ner i trappan: m → dm → cm. Hur många gånger räknar du gånger 10?'],[a*1000,'Det är millimeter. Hur många centimeter är 1 m?']] }); },
  tabell(){ const t=rnd(0,1), a=rnd(2,9);
    if (t===0) return numQ({ prompt:`1 cm = 10 mm. Hur många mm är ${a} cm?`, answer:a*10,
      hints:['Hur många mm är 1 cm?', `Varje centimeter är 10 mm. Räkna ${a} · 10.`],
      solution:`${a} · 10 = ${a*10}. ${a} cm = ${a*10} mm.`,
      wrongs:[[a*100,'Från cm till mm är det bara ett steg ner i trappan. Vad räknar du gånger?'],[a,'Talet ska ändras när du byter enhet. Hur många mm är 1 cm?']] });
    return numQ({ prompt:`1 km = 1 000 m. Hur många meter är ${a} km?`, answer:a*1000,
      hints:['Hur många meter är 1 km?', `Varje kilometer är 1 000 m. Räkna ${a} · 1 000.`],
      solution:`${a} · 1 000 = ${numSp(a*1000)}. ${a} km = ${numSp(a*1000)} m.`,
      wrongs:[[a*100,'1 km är 1 000 m, inte 100 m. Hur många nollor ska du lägga till?'],[a*10,'1 km är 1 000 m. Vad blir då ' + a + ' · 1 000?']] }); },
  valjEnhet(){ const s=pick([['en myra','mm'],['ett riskorn','mm'],['en penna','cm'],['en bok','cm'],['en fotbollsplan','m'],['en buss','m'],['vägen till en annan stad','km'],['en lång cykeltur','km']]);
    const svar = { mm:'Den är mycket liten. Den minsta enheten passar.', cm:'Den får plats i handen. Den mäts i centimeter.', m:'Den är stor, men du kan gå längs den på en kort stund. Den mäts i meter.', km:'Den är mycket lång. Den mäts i kilometer.' };
    return choiceQ({ instr:'Välj den enhet som passar bäst.', prompt:`Vilken enhet passar bäst när du mäter ${s[0]}?`, options:['mm','cm','m','km'], answer:s[1],
      hints:['Är saken liten som en nagel, lagom som en hand, stor som ett rum eller mycket lång?', 'Små saker mäts i mm eller cm. Stora saker i m. Långa vägar i km.'],
      solution:`${cap(s[0])}: ${svar[s[1]]} Svaret är ${s[1]}.`,
      diagnose: () => 'Tänk dig saken framför dig. Hur många av enheten skulle det bli? Blir talet orimligt stort eller litet?' }); },
  linjalMm(){ let Lm; do { Lm=rnd(12,95); } while (Lm%10===0 || Lm%10===5);
    return numQ({ instr:'Skriv svaret i millimeter, bara talet.', prompt:'Hur långt är strecket på linjalen? Svara i mm.', answer:Lm, figure:linjalSVG(Lm),
      hints:['Hur många hela centimeter är strecket? Hur många små streck är det sedan?', `Strecket är ${Math.floor(Lm/10)} hela cm, alltså ${Math.floor(Lm/10)*10} mm. Räkna de små strecken efter det.`],
      solution:`Strecket är ${Math.floor(Lm/10)} cm och ${Lm%10} mm. ${Math.floor(Lm/10)*10} + ${Lm%10} = ${Lm} mm.`,
      wrongs:[[Lm/10,'Du svarade i centimeter. Hur många mm är 1 cm?'],[Math.floor(Lm/10),'Det är bara de hela centimetrarna. Hur många mm är det, och hur många små streck är det till?']] }); },

  /* Spår 2 */
  bytEnhet(){ const [f,t]=pick([['m','dm'],['dm','m'],['m','cm'],['cm','m'],['cm','mm'],['mm','cm'],['dm','cm'],['cm','dm'],['km','m'],['m','km']]);
    let x, ans; if (MM[f] > MM[t]) { x=rnd(2,9); ans=x*MM[f]/MM[t]; } else { ans=rnd(2,9); x=ans*MM[t]/MM[f]; }
    const stor = MM[f] > MM[t], k = stor ? MM[f]/MM[t] : MM[t]/MM[f];
    const w = [ans*10, ans/10, ans*100, ans/100].filter(v => !near(v, ans)).map(v => [v, `Räkna stegen i trappan från ${f} till ${t}. Ska talet bli större eller mindre, och hur mycket?`]);
    return numQ({ instr:'Skriv svaret som ett tal, utan enhet.', prompt:`${numSp(x)} ${f} = ? ${t}`, answer:ans,
      hints:[`Är ${t} en större eller en mindre enhet än ${f}?`, stor ? `1 ${f} = ${numSp(k)} ${t}. Räkna ${numSp(x)} · ${numSp(k)}.` : `1 ${t} = ${numSp(k)} ${f}. Räkna ${numSp(x)} / ${numSp(k)}.`],
      solution: stor ? `1 ${f} = ${numSp(k)} ${t}. ${numSp(x)} · ${numSp(k)} = ${numSp(ans)}. ${numSp(x)} ${f} = ${numSp(ans)} ${t}.` : `1 ${t} = ${numSp(k)} ${f}. ${numSp(x)} / ${numSp(k)} = ${numSp(ans)}. ${numSp(x)} ${f} = ${numSp(ans)} ${t}.`,
      wrongs:w }); },
  blandad(){ const t=rnd(0,2);
    if (t===0) { const x=rnd(1,4), y=5*rnd(1,19), ans=100*x+y;
      return numQ({ instr:'Skriv svaret som ett tal, utan enhet.', prompt:`${x} m och ${y} cm. Hur många cm är det tillsammans?`, answer:ans,
        hints:[`Hur många cm är ${x} m?`, `${x} m = ${100*x} cm. Lägg till ${y} cm.`],
        solution:`${x} m = ${100*x} cm. ${100*x} + ${y} = ${ans} cm.`,
        wrongs:[[10*x+y,'1 m är 100 cm, inte 10 cm. Hur många cm är ' + x + ' m?'],[x+y,'Du lade ihop talen utan att byta enhet. Hur många cm är ' + x + ' m?']] }); }
    if (t===1) { const x=rnd(1,5), y=50*rnd(1,19), ans=1000*x+y;
      return numQ({ instr:'Skriv svaret som ett tal, utan enhet.', prompt:`${x} km och ${y} m. Hur många meter är det tillsammans?`, answer:ans,
        hints:[`Hur många meter är ${x} km?`, `${x} km = ${numSp(1000*x)} m. Lägg till ${y} m.`],
        solution:`${x} km = ${numSp(1000*x)} m. ${numSp(1000*x)} + ${y} = ${numSp(ans)} m.`,
        wrongs:[[100*x+y,'1 km är 1 000 m. Hur många meter är ' + x + ' km?'],[x+y,'Du lade ihop talen utan att byta enhet. Hur många meter är ' + x + ' km?']] }); }
    const m=rnd(1,4), c=5*rnd(1,19), tot=100*m+c;
    return numQ({ instr:'Skriv svaret som ett tal, utan enhet.', prompt:`${tot} cm är ${m} m och hur många cm?`, answer:c,
      hints:[`Hur många cm är ${m} m?`, `${m} m = ${100*m} cm. Hur många cm är kvar av ${tot}?`],
      solution:`${m} m = ${100*m} cm. ${tot} − ${100*m} = ${c}. ${tot} cm = ${m} m och ${c} cm.`,
      wrongs:[[tot,'Det är hela längden. Hur många cm blir kvar när du har tagit bort ' + m + ' m?']] }); },
  ordna(){ let v; do { v=shuffle([10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25]).slice(0,3).map(x => x*100); } while (false);
    const enh = shuffle(['cm','dm','mm']);
    const visa = v.map((x,i) => x%1000===0 && Math.random()<.6 ? `${x/1000} m` : `${numSp(x/MM[enh[i]])} ${enh[i]}`);
    const langst = Math.random()<.5, idx = v.indexOf(langst ? Math.max(...v) : Math.min(...v));
    return choiceQ({ instr:'Välj en längd.', prompt:`Vilken längd är ${langst ? 'längst' : 'kortast'}: ${andList(visa)}?`, options:visa, answer:visa[idx],
      hints:['Kan du jämföra talen direkt, fast enheterna är olika?', `Byt alla till samma enhet, till exempel cm: ${andList(v.map(x => numSp(x/10) + ' cm'))}.`],
      solution:`I cm blir det ${andList(v.map(x => numSp(x/10) + ' cm'))}. ${cap(langst ? 'längst' : 'kortast')} är ${visa[idx]}.`,
      diagnose: () => 'Det största talet är inte alltid den längsta längden. Byt till samma enhet först. Vad blir varje längd i cm?' }); },
  rimlig(){ const s=pick([['en buss',12,'m'],['en penna',15,'cm'],['en myra',5,'mm'],['en dörr',2,'m'],['en cykeltur',8,'km'],['en bok',25,'cm'],['en linjal',30,'cm'],['ett klassrum',9,'m']]);
    const ops = { mm:['mm','cm','m'], cm:['mm','cm','m'], m:['cm','m','km'], km:['m','km','cm'] }[s[2]];
    return choiceQ({ instr:'Välj den längd som är rimlig.', prompt:`Hur lång är ${s[0]} ungefär?`, options:ops.map(u => `${s[1]} ${u}`), answer:`${s[1]} ${s[2]}`,
      hints:['Tänk dig saken. Är den liten, lagom eller mycket lång?', 'Jämför med något du känner till: en nagel är ungefär 1 cm bred och ett stort kliv är ungefär 1 m.'],
      solution:`${cap(s[0])} är ungefär ${s[1]} ${s[2]}. De andra längderna är alldeles för korta eller för långa.`,
      diagnose: () => 'Tänk dig längden med en linjal eller ett måttband. Skulle saken verkligen vara så lång?' }); },

  /* Spår 3 */
  laggIhop(){ const a=rnd(2,9), b=rnd(5,40), c=rnd(1,3), ans=10*a+b+100*c;
    return numQ({ instr:'Skriv svaret i millimeter, bara talet.', prompt:`Tre stickor läggs efter varandra. De är ${a} cm, ${b} mm och ${c} dm långa. Hur lång blir sträckan? Svara i mm.`, answer:ans,
      hints:['Kan du lägga ihop talen direkt när enheterna är olika?', `Byt allt till mm först: ${a} cm = ${10*a} mm och ${c} dm = ${100*c} mm.`],
      solution:`${a} cm = ${10*a} mm. ${c} dm = ${100*c} mm. ${10*a} + ${b} + ${100*c} = ${ans} mm.`,
      wrongs:[[a+b+c,'Du lade ihop talen utan att byta enhet. Vad blir varje längd i mm?'],[10*a+b+10*c,'1 dm är 100 mm. Hur många mm är ' + c + ' dm?']] }); },
  ella(){ const n=pick(NAMN), b=rnd(2,5), fall=pick(['kort','kort','kort','lika','lang']);
    const a = fall==='kort' ? 100*(b-1)+10*rnd(1,9) : fall==='lika' ? 100*b : 100*b+10*rnd(1,9);
    const o = [`${a} cm är kortare än ${b} m`, `${a} cm är lika långt som ${b} m`, `${a} cm är längre än ${b} m`];
    const ans = o[{kort:0, lika:1, lang:2}[fall]];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${n} säger: ”${a} cm är längre än ${b} m, eftersom ${a} är större än ${b}.” Vad stämmer egentligen?`, options:o, answer:ans,
      hints:['Går det att jämföra talen när enheterna är olika?', `Byt ${b} m till cm. 1 m = 100 cm.`],
      solution:`${b} m = ${100*b} cm. Jämför ${a} cm med ${100*b} cm: ${ans}.${fall==='lang' ? ` ${n} har rätt om längden, men skälet stämmer inte. Man måste byta till samma enhet först.` : ''}`,
      diagnose: () => `Byt till samma enhet. Hur många cm är ${b} m?` }); },
  loparslinga(){ const Ls=pick([250,400,600,750,800]), X=rnd(2,6), exakt=X*1000/Ls, ans=Math.ceil(exakt), n=pick(NAMN);
    const w = ans !== exakt ? [[Math.floor(exakt), `Då blir det ${numSp(Math.floor(exakt)*Ls)} m. Räcker det till ${X} km?`]] : [];
    return numQ({ instr:'Skriv antalet varv som ett tal.', prompt:`En skola har en löparslinga som är ${Ls} m. Hur många varv måste ${n} springa för att det ska bli minst ${X} km?`, answer:ans,
      hints:[`Hur många meter är ${X} km?`, `${X} km = ${numSp(X*1000)} m. Hur många gånger ryms ${Ls} m i det? Räcker det inte jämnt behövs ett varv till.`],
      solution:`${X} km = ${numSp(X*1000)} m. ${ans} varv är ${numSp(ans*Ls)} m${ans!==exakt ? `, men ${ans-1} varv är bara ${numSp((ans-1)*Ls)} m` : ''}. Det behövs ${ans} varv.`,
      wrongs:w.concat([[X, 'Det är antalet kilometer. Hur många meter är det, och hur många varv blir det?']]) }); },
  treSteg(){ const t=rnd(0,2), x=rnd(2,9);
    if (t===0) return numQ({ instr:'Skriv svaret som ett tal, utan enhet.', prompt:`${x} m = ? mm`, answer:x*1000,
      hints:['Hur många steg ner i trappan är det från m till mm?', `Tre steg: m → dm → cm → mm. Gånger 10 tre gånger är gånger 1 000.`],
      solution:`Tre steg ner: ${x} · 10 · 10 · 10 = ${x} · 1 000 = ${numSp(x*1000)} mm.`,
      wrongs:[[x*30,'Du lade ihop 10 + 10 + 10. Varje steg är gånger 10. Vad blir 10 · 10 · 10?'],[x*100,'Det blir cm. Hur många steg är det ända ner till mm?']] });
    if (t===1) return numQ({ instr:'Skriv svaret som ett tal, utan enhet.', prompt:`${numSp(x*1000)} mm = ? m`, answer:x,
      hints:['Hur många steg upp i trappan är det från mm till m?', 'Tre steg upp. Dela med 10 tre gånger, alltså med 1 000.'],
      solution:`1 m = 1 000 mm. ${numSp(x*1000)} / 1 000 = ${x}. Det blir ${x} m.`,
      wrongs:[[x*10,'Det blir dm. Hur många steg är det ända upp till m?'],[x*100,'Det blir cm. Hur många steg är det ända upp till m?']] });
    return numQ({ instr:'Skriv svaret som ett tal, utan enhet.', prompt:`${x} dm = ? mm`, answer:x*100,
      hints:['Hur många steg ner i trappan är det från dm till mm?', 'Två steg: dm → cm → mm. Gånger 10 två gånger är gånger 100.'],
      solution:`Två steg ner: ${x} · 10 · 10 = ${x} · 100 = ${x*100} mm.`,
      wrongs:[[x*20,'Du lade ihop 10 + 10. Varje steg är gånger 10. Vad blir 10 · 10?'],[x*10,'Det blir cm. Hur många steg är det ända ner till mm?']] }); }
};

/* ---------- Del 2: Runt om eller inuti? (matematik-ak4-omkrets-area) ---------- */
const rektPts = (x, y, w, h) => [[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
const rektGrid = (w, h) => rutnat(Math.max(w+2, 8), h+2, `Ett rutnät med en rektangel som är ${rutor(w)} lång och ${rutor(h)} hög`, P => poly(rektPts(1,1,w,h).map(p => P(...p)), true));
function tvaGrid(a, b){ const cols=a[0]+b[0]+3, rows=Math.max(a[1], b[1])+3;
  return rutnat(cols, rows, `Ett rutnät med två rektanglar. A är ${rutor(a[0])} lång och ${rutor(a[1])} hög. B är ${rutor(b[0])} lång och ${rutor(b[1])} hög`, P =>
    poly(rektPts(1,2,a[0],a[1]).map(p => P(...p)), true) + poly(rektPts(a[0]+2,2,b[0],b[1]).map(p => P(...p)), true)
    + txt(P(1+a[0]/2,0)[0], P(0,1.6)[1], 'A') + txt(P(a[0]+2+b[0]/2,0)[0], P(0,1.6)[1], 'B')); }
function lFigur(){ const W=rnd(4,7), H=rnd(3,5), w=rnd(1,W-2), h=rnd(1,H-2);
  const pts=[[1,1],[1+W-w,1],[1+W-w,1+h],[1+W,1+h],[1+W,1+H],[1,1+H]];
  const fig = rutnat(W+2, H+2, `Ett rutnät med en figur som ser ut som ett L. Den är ${W} rutor bred och ${H} rutor hög, och ett hörn på ${w} gånger ${rutor(h)} saknas uppe till höger`, P => poly(pts.map(p => P(...p)), true));
  return { W, H, w, h, fig, area:W*H-w*h, omkrets:2*(W+H) }; }
const O = {
  /* Spår 1 */
  areaRutor(){ const w=rnd(2,6), h=rnd(2,5), ans=w*h;
    return numQ({ instr:'Skriv antalet rutor.', prompt:'Hur stor är arean? Räkna rutorna inuti figuren.', answer:ans, figure:rektGrid(w,h),
      hints:['Arean är ytan inuti. Hur många rutor finns det i en rad?', `Det är ${h} rader med ${w} rutor i varje. Räkna ${w} · ${h}.`],
      solution:`${h} rader med ${w} rutor i varje: ${w} · ${h} = ${ans} rutor.`,
      wrongs:[[2*(w+h),'Det är omkretsen, sträckan runt. Arean är rutorna inuti. Hur många är de?'],[w+h,'Du räknade två sidor. Arean är alla rutor inuti. Hur många rader är det?']] }); },
  omkretsRutor(){ const w=rnd(2,6), h=rnd(2,5), ans=2*(w+h);
    return numQ({ instr:'Skriv antalet rutsidor.', prompt:'Hur lång är omkretsen? Räkna rutsidorna runt figuren.', answer:ans, figure:rektGrid(w,h),
      hints:['Dra fingret runt figuren. Hur många sidor har den?', `Sidorna är ${w}, ${h}, ${w} och ${h} rutsidor. Lägg ihop dem.`],
      solution:`${w} + ${h} + ${w} + ${h} = ${ans} rutsidor.`,
      wrongs:[[w*h,'Det är arean, rutorna inuti. Omkretsen är sträckan runt. Hur lång är den?'],[w+h,'Du räknade två sidor. Hur många sidor har rektangeln?']] }); },
  vilketOrd(){ const s=pick([['Liam ska sätta ett staket runt en odling.','omkretsen'],['Sara ska lägga en matta som täcker hela golvet.','arean'],['Omar ska sätta en ram runt en tavla.','omkretsen'],['Hiba ska måla en hel vägg.','arean'],['Noah ska springa ett varv runt fotbollsplanen.','omkretsen'],['Maja ska lägga plattor på hela uteplatsen.','arean'],['Elias ska sätta en list längs alla väggar i rummet, nere vid golvet.','omkretsen'],['Amira ska så gräs på hela gräsmattan.','arean']]);
    return choiceQ({ instr:'Välj det som ska räknas ut.', prompt:`${s[0]} Vad behöver hen räkna ut?`, options:['omkretsen','arean','antalet hörn'], answer:s[1],
      hints:['Handlar det om sträckan runt om eller om ytan inuti?', 'Runt om, som ett staket, är omkrets. Inuti, som ett golv, är area.'],
      solution: s[1]==='omkretsen' ? 'Det handlar om sträckan runt om. Det är omkretsen.' : 'Det handlar om ytan inuti. Det är arean.',
      diagnose: () => 'Tänk dig det som ska göras. Går det runt kanten, eller täcker det hela ytan?' }); },
  storstArea(){ const a=[rnd(2,6), rnd(2,5)], b=[rnd(2,6), rnd(2,5)], A=a[0]*a[1], B=b[0]*b[1];
    const ans = A > B ? 'A' : B > A ? 'B' : 'De har lika stor area';
    return choiceQ({ instr:'Välj ett svar.', prompt:'Vilken figur har störst area?', options:['A','B','De har lika stor area'], answer:ans, figure:tvaGrid(a,b),
      hints:['Arean är antalet rutor inuti. Hur många rutor har A?', `A har ${a[0]} · ${a[1]} rutor. Räkna B på samma sätt.`],
      solution:`A har ${a[0]} · ${a[1]} = ${A} rutor. B har ${b[0]} · ${b[1]} = ${B} rutor. ${ans==='De har lika stor area' ? 'De har lika stor area.' : ans + ' har störst area.'}`,
      diagnose: () => 'Den längsta figuren har inte alltid störst area. Räkna rutorna i båda.' }); },

  /* Spår 2 */
  rektSidor(){ const w=rnd(5,12), h=rnd(2,w-1), area=Math.random()<.5, ans=area ? w*h : 2*(w+h);
    return numQ({ instr: area ? 'Skriv antalet rutor.' : 'Skriv antalet rutsidor.', prompt:`En rektangel är ${w} rutor lång och ${h} rutor hög. Hur ${area ? 'stor är arean' : 'lång är omkretsen'}?`, answer:ans, figure:FIG.rect(w, h, 'rutor'),
      hints:[area ? 'Hur många rader finns det, och hur många rutor är det i varje rad?' : 'Hur många sidor har rektangeln, och hur långa är de?', area ? `${h} rader med ${w} rutor. Räkna ${w} · ${h}.` : `${w} + ${h} + ${w} + ${h}.`],
      solution: area ? `${w} · ${h} = ${ans} rutor.` : `${w} + ${h} + ${w} + ${h} = ${ans} rutsidor.`,
      wrongs: area ? [[2*(w+h),'Det är omkretsen. Arean är rutorna inuti. Hur många är de?'],[w+h,'Arean är alla rutor inuti, inte två sidor. Hur många rader är det?']]
                   : [[w*h,'Det är arean. Omkretsen är sträckan runt. Hur lång är den?'],[w+h,'Du räknade två sidor. Hur många sidor har rektangeln?']] }); },
  lFigurUppg(){ const f=lFigur(), area=Math.random()<.5;
    if (area) return numQ({ instr:'Skriv antalet rutor.', prompt:'Hur stor är arean av figuren?', answer:f.area, figure:f.fig,
      hints:['Kan du dela figuren i två rektanglar, eller räkna en stor rektangel och ta bort hörnet?', `Hela rektangeln skulle vara ${f.W} · ${f.H} = ${f.W*f.H} rutor. Hörnet som saknas är ${f.w} · ${f.h} = ${rutor(f.w*f.h)}.`],
      solution:`${f.W} · ${f.H} = ${f.W*f.H}. ${f.w} · ${f.h} = ${f.w*f.h}. ${f.W*f.H} − ${f.w*f.h} = ${f.area} rutor.`,
      wrongs:[[f.W*f.H,'Du räknade hela rektangeln. Hörnet uppe till höger saknas. Hur många rutor är det?'],[f.omkrets,'Det är omkretsen. Hur många rutor finns inuti?']] });
    return numQ({ instr:'Skriv antalet rutsidor.', prompt:'Hur lång är omkretsen av figuren?', answer:f.omkrets, figure:f.fig,
      hints:['Dra fingret runt hela figuren. Har du med båda sidorna vid hörnet som går in?', `Figuren har sex sidor. Gå runt och skriv upp varje sida.`],
      solution:`Sidorna är ${f.W-f.w}, ${f.h}, ${f.w}, ${f.H-f.h}, ${f.W} och ${f.H}. Tillsammans blir det ${f.omkrets} rutsidor.`,
      wrongs:[[f.omkrets-f.w-f.h,'Du glömde två sidor vid hörnet som går in. Hur långa är de?'],[f.area,'Det är arean. Omkretsen är sträckan runt. Hur lång är den?']] }); },
  givenArea(){ const N=pick([12,16,18,20,24]);
    const par=[]; for (let a=2; a*a<=N; a++) if (N%a===0) par.push([a, N/a]);
    const [a,b]=pick(par);
    const fallor=[]; for (let x=2; x<=N/4; x++) { const y=N/2-x; if (y>=x && x*y!==N) fallor.push([x,y]); }
    const f1=pick(fallor); let f2=[a, b+1]; if (f2[0]===f1[0] && f2[1]===f1[1]) f2=[a+1, b+1];
    const s = p => `${rutor(Math.max(...p))} lång och ${rutor(Math.min(...p))} hög`;
    return choiceQ({ instr:'Välj en rektangel.', prompt:`Vilken rektangel har arean ${N} rutor?`, options:[s([a,b]), s(f1), s(f2)], answer:s([a,b]),
      hints:['Arean är antalet rutor inuti. Hur räknar du ut det från längden och höjden?', 'Räkna längden gånger höjden för varje rektangel.'],
      solution:`${Math.max(a,b)} · ${Math.min(a,b)} = ${N}. Den andra rektangeln med sidorna ${Math.max(...f1)} och ${Math.min(...f1)} har omkretsen ${N}, men arean ${f1[0]*f1[1]}.`,
      diagnose: () => 'Kolla om du räknade sträckan runt om i stället för rutorna inuti. Arean är längden gånger höjden.' }); },
  sammaOlika(){ let a, b, ans;
    if (Math.random()<.5) { const s=rnd(6,8), x=rnd(1,Math.floor(s/2)-1), y=rnd(x+1,Math.floor(s/2)); a=[s-x,x]; b=[s-y,y]; ans='Samma omkrets, olika area'; }
    else { const N=pick([12,16,18,20,24]), par=[]; for (let k=1; k*k<=N; k++) if (N%k===0 && N/k<=8 && k>=2) par.push([N/k,k]);
      if (par.length < 2) { a=[6,2]; b=[4,3]; } else { const p=shuffle(par); a=p[0]; b=p[1]; } ans='Samma area, olika omkrets'; }
    return choiceQ({ instr:'Välj det som stämmer.', prompt:'Jämför figur A och figur B. Vad stämmer?', options:['Samma omkrets, olika area','Samma area, olika omkrets','Samma omkrets och samma area'], answer:ans, figure:tvaGrid(a,b),
      hints:['Räkna både omkretsen och arean för A. Gör sedan samma sak för B.', `A: omkrets ${a[0]} + ${a[1]} + ${a[0]} + ${a[1]}, area ${a[0]} · ${a[1]}.`],
      solution:`A har omkretsen ${2*(a[0]+a[1])} och arean ${a[0]*a[1]}. B har omkretsen ${2*(b[0]+b[1])} och arean ${b[0]*b[1]}. ${ans}.`,
      diagnose: () => 'Räkna båda måtten för båda figurerna. Vilka tal blev lika?' }); },

  /* Spår 3 */
  omkretsTillSida(){ const a=rnd(4,10), b=rnd(2,a-1), P=2*(a+b);
    return numQ({ instr:'Skriv svaret i cm, bara talet.', prompt:`En rektangel har omkretsen ${P} cm. Den långa sidan är ${a} cm. Hur lång är den korta sidan?`, answer:b,
      hints:['Omkretsen är två långa och två korta sidor. Hur mycket är en lång och en kort sida tillsammans?', `En lång plus en kort sida är ${P} / 2 = ${P/2} cm. Ta bort den långa sidan.`],
      solution:`${P} / 2 = ${P/2}. ${P/2} − ${a} = ${b}. Den korta sidan är ${b} cm.`,
      wrongs:[[P-a,'Du tog bara bort en lång sida. Omkretsen har två långa och två korta sidor. Vad blir kvar?'],[P/2,'Det är en lång och en kort sida tillsammans. Hur lång är den korta?'],[P-2*a,'Det är två korta sidor. Hur lång är en?']] }); },
  minstOmkrets(){ const N=pick([12,16,18,24,36]), par=[]; for (let k=1; k*k<=N; k++) if (N%k===0) par.push([N/k,k]);
    const val=shuffle(par).slice(0,3), minst=Math.random()<.5, om = p => 2*(p[0]+p[1]);
    const bast = val.reduce((x,y) => (minst ? om(y)<om(x) : om(y)>om(x)) ? y : x);
    const s = p => `${rutor(p[0])} lång och ${rutor(p[1])} hög`;
    return choiceQ({ instr:'Välj en rektangel.', prompt:`Alla rektanglarna har arean ${N} rutor. Vilken har ${minst ? 'minst' : 'störst'} omkrets?`, options:val.map(s), answer:s(bast),
      hints:['Räkna omkretsen för varje rektangel.', minst ? 'Vad händer med omkretsen när rektangeln blir mer lik en kvadrat?' : 'Vad händer med omkretsen när rektangeln blir lång och smal?'],
      solution:`${val.map(p => `${p[0]} · ${p[1]} har omkretsen ${om(p)}`).join('. ')}. Ju mer lik en kvadrat, desto mindre omkrets. Svaret är ${s(bast)}.`,
      diagnose: () => 'Alla har samma area. Räkna omkretsen för var och en och jämför.' }); },
  staket(){ const P=pick([12,16,20,24]), s=P/2, n=pick(NAMN), par=[]; for (let a=1; a<=s/2; a++) par.push([s-a, a]);
    const val=shuffle(par).slice(0,3), bast=val.reduce((x,y) => y[0]*y[1] > x[0]*x[1] ? y : x);
    const t = p => `${p[0]} m lång och ${p[1]} m bred`;
    return choiceQ({ instr:'Välj en odlingslåda.', prompt:`${gen(n)} klass har ${P} meter staket till en odlingslåda. Den ska vara en rektangel. Vilken låda ger störst yta att odla på?`, options:val.map(t), answer:t(bast),
      hints:['Alla lådorna har samma omkrets. Vad är det som skiljer dem åt?', 'Räkna arean för varje låda: längden gånger bredden.'],
      solution:`${val.map(p => `${p[0]} · ${p[1]} = ${p[0]*p[1]}`).join(', ')}. Störst yta får lådan som är ${t(bast)}. Den är mest lik en kvadrat.`,
      diagnose: () => 'Staketet är lika långt för alla. Räkna ytan inuti varje låda.' }); },
  hittaFelet(){ const f=lFigur(), fel=f.omkrets-f.w-f.h, n=pick(NAMN);
    return numQ({ instr:'Skriv antalet rutsidor.', prompt:`${n} räknar omkretsen av figuren och får ${fel} rutsidor. Vad är rätt omkrets?`, answer:f.omkrets, figure:f.fig,
      hints:[`Gå runt figuren och räkna alla sidor. Hur många sidor har den?`, 'Figuren har sex sidor. Glöm inte de två sidorna vid hörnet som går in.'],
      solution:`Sidorna är ${f.W-f.w}, ${f.h}, ${f.w}, ${f.H-f.h}, ${f.W} och ${f.H}. Det blir ${f.omkrets} rutsidor. ${n} glömde de två sidorna vid hörnet som går in (${f.w} och ${f.h}).`,
      wrongs:[[fel,`Det är ${gen(n)} svar. Vilka sidor vid hörnet som går in saknas?`],[f.area,'Det är arean. Omkretsen är sträckan runt. Hur lång är den?']] }); }
};

/* ---------- Del 3: Fyrhörningar (matematik-ak4-fyrhorningar) ---------- */
const MARK_INSTR = 'Streck betyder lika långa sidor. Pilar betyder parallella sidor. En liten ruta betyder rät vinkel.';
const F = {
  /* Spår 1 */
  namnge(){ const k=pick(['rektangel','rektStaende','romb','rombSned','parallellogram']), f=FYR[k];
    const passarInte = { rektangel:['romb','kvadrat'], romb:['rektangel','kvadrat'], parallellogram:shuffle(['rektangel','romb','kvadrat']).slice(0,2) }[f.namn];
    const hint2 = { rektangel:'Fyra räta vinklar, men inte alla sidor lika långa.', romb:'Fyra lika långa sidor, men inga räta vinklar.', parallellogram:'Två par parallella sidor, men inga räta vinklar och inte alla sidor lika långa.' }[f.namn];
    return choiceQ({ instr:MARK_INSTR, prompt:'Vad heter figuren?', options:[f.namn, ...passarInte], answer:f.namn, figure:fyrSVG(f, true, 'En fyrhörning med markeringar för sidor och vinklar'),
      hints:['Titta på markeringarna. Är alla sidor lika långa? Finns det räta vinklar?', hint2],
      solution:`Figuren är en ${f.namn}. ${hint2}`,
      diagnose: () => 'Räkna strecken på sidorna och leta efter små rutor i hörnen. Vad säger de?' }); },
  rataVinklar(){ const k=pick(['rektangel','kvadrat','parallellogram','romb','ratTrapets','rombSned']), f=FYR[k], ans=f.r.length;
    return numQ({ instr:'Skriv antalet som ett tal.', prompt:'Hur många räta vinklar har figuren?', answer:ans, figure:fyrSVG(f, false),
      hints:['Tänk dig att du lägger hörnet på ett papper i varje hörn. Passar det exakt?', 'En rät vinkel ser ut som hörnet på ett papper. Pröva hörn för hörn.'],
      solution: ans ? `Figuren har ${ans} räta vinklar. Där passar pappershörnet exakt.` : 'Figuren har inga räta vinklar. Alla hörn är antingen spetsiga eller trubbiga.',
      wrongs: ans===4 ? [[2,'Pröva alla fyra hörnen. Passar pappershörnet i fler?']] : ans===0 ? [[4,'Lägg pappershörnet i ett hörn. Passar det exakt, eller är vinkeln för smal eller för bred?'],[2,'Lägg pappershörnet i varje hörn. Passar det exakt någonstans?']] : [[4,'Pröva de två högra hörnen också. Är de räta?']] }); },
  vriden(){ const n=pick(NAMN), kv=Math.random()<.5, namn=kv ? 'kvadrat' : 'rektangel';
    const p = kv ? FYR.kvadratVriden.p : rotera(FYR.rektangel.p, 25, 100, 70);
    const m = kv ? FYR.kvadratVriden : { t:[1,2,1,2], a:[], r:[0,1,2,3] };
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`${n} säger: ”Figuren är ingen ${namn}. Den står ju snett.” Har ${n} rätt?`,
      options:[`Nej. Den är en ${namn}. Sidor och vinklar ändras inte när figuren vrids.`, `Ja. En ${namn} måste stå rakt.`, 'Ja. Den är en parallellogram och inget annat.'],
      answer:`Nej. Den är en ${namn}. Sidor och vinklar ändras inte när figuren vrids.`, figure:svg(200,140,`En vriden ${namn} med markeringar`, figur(p, m)),
      hints:['Spelar det någon roll hur figuren ligger, eller är det sidorna och vinklarna som räknas?', kv ? 'Titta på markeringarna: fyra lika långa sidor och fyra räta vinklar.' : 'Titta på markeringarna: fyra räta vinklar och två par lika långa sidor.'],
      solution:`Vi tittar på sidor och vinklar, inte på hur figuren ligger. Figuren har ${kv ? 'fyra lika långa sidor och fyra räta vinklar' : 'fyra räta vinklar'}. Den är en ${namn}.`,
      diagnose: () => 'Vrid boken i tankarna. Ändras sidorna eller vinklarna när figuren vrids?' }); },
  egenskap(){ const s=pick([
      ['en rektangel','fyra räta vinklar',['fyra lika långa sidor','inga parallella sidor']],
      ['en romb','fyra lika långa sidor',['fyra räta vinklar','bara ett par parallella sidor']],
      ['en parallellogram','två par parallella sidor',['fyra räta vinklar','fyra lika långa sidor']],
      ['en kvadrat','fyra lika långa sidor och fyra räta vinklar',['bara två räta vinklar','inga parallella sidor']]]);
    return choiceQ({ instr:'Välj det som alltid stämmer.', prompt:`Vad har ${s[0]} alltid?`, options:[s[1], ...s[2]], answer:s[1],
      hints:[`Tänk på hur ${s[0]} ser ut. Vad måste finnas för att den ska heta så?`, 'En rektangel har fyra räta vinklar. En romb har fyra lika långa sidor. En parallellogram har två par parallella sidor.'],
      solution:`${cap(s[0])} har alltid ${s[1]}.`,
      diagnose: () => 'Det ska stämma för alla figurer med det namnet, inte bara för en del av dem. Vad har de alla gemensamt?' }); },

  /* Spår 2 */
  flerNamn(){ const k=pick(['kvadrat','rektangel','romb','parallellogram','rombSned','rektStaende']), f=FYR[k];
    const o = { kvadrat:['kvadrat, rektangel, romb och parallellogram','bara kvadrat','kvadrat och romb'],
      rektangel:['rektangel och parallellogram','bara rektangel','rektangel och kvadrat'],
      romb:['romb och parallellogram','bara romb','romb och kvadrat'],
      parallellogram:['bara parallellogram','parallellogram och romb','parallellogram och rektangel'] }[f.namn];
    const why = { kvadrat:'Den har fyra räta vinklar (rektangel), fyra lika långa sidor (romb) och två par parallella sidor (parallellogram).',
      rektangel:'Den har fyra räta vinklar och två par parallella sidor. Sidorna är inte alla lika långa, så den är ingen kvadrat.',
      romb:'Den har fyra lika långa sidor och två par parallella sidor. Den har inga räta vinklar, så den är ingen kvadrat.',
      parallellogram:'Den har två par parallella sidor, men inga räta vinklar och inte alla sidor lika långa.' }[f.namn];
    return choiceQ({ instr:MARK_INSTR, prompt:'En figur kan ha flera namn. Vilka namn passar på den här figuren?', options:o, answer:o[0], figure:fyrSVG(f, true, 'En fyrhörning med markeringar för sidor och vinklar'),
      hints:['Pröva ett namn i taget. Har figuren det som namnet kräver?', 'Rektangel: fyra räta vinklar. Romb: fyra lika långa sidor. Parallellogram: två par parallella sidor.'],
      solution:why,
      diagnose: () => 'Gå igenom namnen ett i taget och kolla markeringarna. Kan figuren ha fler namn, eller färre?' }); },
  alltidIbland(){ const s=pick([['En kvadrat är en rektangel.','alltid'],['En rektangel är en kvadrat.','ibland'],['En romb har räta vinklar.','ibland'],['En parallellogram har fyra lika långa sidor.','ibland'],['En kvadrat har fyra räta vinklar.','alltid'],['En romb har fyra lika långa sidor.','alltid'],['En parallellogram har två par parallella sidor.','alltid'],['En rektangel har bara en rät vinkel.','aldrig'],['En kvadrat har sidor som är olika långa.','aldrig'],['En romb är en parallellogram.','alltid'],['En parallellogram är en kvadrat.','ibland'],['En rektangel har inga parallella sidor.','aldrig']]);
    const o = { alltid:'Det stämmer alltid', ibland:'Det stämmer ibland', aldrig:'Det stämmer aldrig' };
    const why = { alltid:'Det gäller för alla sådana figurer.', ibland:'Det gäller för en del av figurerna, men inte för alla.', aldrig:'Det gäller inte för någon sådan figur.' };
    return choiceQ({ instr:'Välj ett svar.', prompt:`”${s[0]}” Stämmer det?`, options:Object.values(o), answer:o[s[1]],
      hints:['Tänk på vad figuren alltid har. Kan du rita en som passar och en som inte passar?', 'En kvadrat har fyra lika långa sidor och fyra räta vinklar. En rektangel har fyra räta vinklar. En romb har fyra lika långa sidor.'],
      solution:`${o[s[1]]}. ${why[s[1]]}`,
      diagnose: () => 'Försök rita en figur som passar påståendet, och en som inte gör det. Gick båda?' }); },
  gata(){ const s=pick([['Jag har fyra lika långa sidor, men inga räta vinklar.','romb',['kvadrat','rektangel']],
      ['Jag har fyra räta vinklar, men alla mina sidor är inte lika långa.','rektangel',['kvadrat','romb']],
      ['Jag har två par parallella sidor. Jag har inga räta vinklar, och alla mina sidor är inte lika långa.','parallellogram',['rektangel','romb']],
      ['Jag har fyra lika långa sidor och fyra räta vinklar.','kvadrat',['parallelltrapets','fyrhörning utan parallella sidor']]]);
    return choiceQ({ instr:'Välj den figur som passar.', prompt:`Vem är jag? ${s[0]}`, options:[s[1], ...s[2]], answer:s[1],
      hints:['Läs en ledtråd i taget. Vilka figurer passar efter den första?', 'Stryk de figurer som inte passar för varje ledtråd.'],
      solution:`Figuren är en ${s[1]}. Den passar alla ledtrådarna.`,
      diagnose: () => 'Läs gåtan igen. Finns det någon ledtråd som inte stämmer för det du valde?' }); },
  parallellaPar(){ const k=pick(['parallellogram','trapets','fyrhorning','rektangel','romb','ratTrapets']), f=FYR[k], ans={parallellogram:2,trapets:1,fyrhorning:0,rektangel:2,romb:2,ratTrapets:1}[k];
    return numQ({ instr:'Skriv antalet som ett tal.', prompt:'Hur många par parallella sidor har figuren?', answer:ans, figure:fyrSVG(f, false),
      hints:['Parallella sidor går bredvid varandra och möts aldrig, hur långa de än blir. Titta på sidorna som står mittemot varandra.', 'Jämför först den övre och den nedre sidan. Jämför sedan vänster och höger sida.'],
      solution: ans===2 ? 'Båda paren av motstående sidor är parallella. Det blir 2 par.' : ans===1 ? 'Bara ett par sidor är parallella. De andra två sidorna lutar mot varandra.' : 'Inga sidor är parallella. Alla sidor skulle mötas om de blev längre.',
      wrongs:[[4,'Ett par är två sidor. Hur många sådana par finns det?']].concat(ans!==2 ? [[2,'Förläng sidorna i tankarna. Skulle några av dem mötas till slut?']] : [[1,'Titta på båda paren av sidor mittemot varandra. Är båda paren parallella?']]) }); },

  /* Spår 3 */
  slakt(){ const ratt=[['kvadrat','rektangel'],['kvadrat','romb'],['rektangel','parallellogram'],['romb','parallellogram'],['kvadrat','parallellogram']];
    const val=shuffle(ratt).slice(0,3), r=val[0], fel1=[val[1][1], val[1][0]], fel2=[val[2][1], val[2][0]];
    const s = p => `Varje ${p[0]} är en ${p[1]}.`;
    return choiceQ({ instr:'Välj den mening som alltid stämmer.', prompt:'Vilken mening stämmer alltid?', options:[s(r), s(fel1), s(fel2)], answer:s(r),
      hints:['Om varje A ska vara en B måste A ha allt som B kräver. Vad kräver varje namn?', `En ${r[1]} kräver ${ {rektangel:'fyra räta vinklar', romb:'fyra lika långa sidor', parallellogram:'två par parallella sidor'}[r[1]] }. Har varje ${r[0]} det?`],
      solution:`${s(r)} En ${r[0]} har alltid det som en ${r[1]} kräver. Men det gäller inte åt andra hållet: ${s(fel1).toLowerCase().replace('varje','inte varje')}`,
      diagnose: () => 'Kan du rita en figur med det första namnet som inte passar det andra namnet? Då stämmer meningen inte alltid.' }); },
  enRat(){ const s=pick([
      ['Kan en parallellogram ha exakt en rät vinkel?','Nej. Har den en rät vinkel blir alla fyra vinklarna räta.',['Ja, om sidorna är olika långa.','Ja, om den står snett.']],
      ['Kan en parallellogram ha exakt två räta vinklar?','Nej. Har den en rät vinkel blir alla fyra vinklarna räta.',['Ja, två hörn kan vara räta och två sneda.','Ja, om alla sidor är lika långa.']],
      ['Kan en romb ha fyra räta vinklar?','Ja. Då är den en kvadrat.',['Nej, en romb har aldrig räta vinklar.','Nej, då blir sidorna olika långa.']],
      ['Kan en rektangel ha fyra lika långa sidor?','Ja. Då är den en kvadrat.',['Nej, en rektangel har alltid två långa och två korta sidor.','Nej, då försvinner de räta vinklarna.']],
      ['Kan en fyrhörning ha exakt tre räta vinklar?','Nej. Är tre hörn räta blir det fjärde också rätt.',['Ja, om en sida är längre.','Ja, om figuren står snett.']]]);
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:s[0], options:[s[1], ...s[2]], answer:s[1],
      hints:['Pröva att rita figuren, eller tänk dig att du bygger den med fyra pinnar. Vad händer med de andra hörnen?', 'Motstående sidor i en parallellogram är parallella. Om ett hörn är rätt, hur måste då grannhörnen bli?'],
      solution:s[1],
      diagnose: () => 'Rita figuren på ett papper och pröva. Vad händer med de andra hörnen när du ändrar ett?' }); },
  gata3(){ const s=pick([['Jag har ett par parallella sidor, men inte två par.','parallelltrapets',['parallellogram','rektangel']],
      ['Mina motstående sidor är parallella och lika långa. Jag har fyra räta vinklar, men alla mina sidor är inte lika långa.','rektangel',['kvadrat','parallellogram som inte har räta vinklar']],
      ['Jag är en parallellogram med fyra lika långa sidor. Inget av mina hörn är rätt.','romb',['kvadrat','rektangel']],
      ['Jag är både en rektangel och en romb.','kvadrat',['parallelltrapets','parallellogram som inte har räta vinklar']]]);
    return choiceQ({ instr:'Välj den figur som passar.', prompt:`Vem är jag? ${s[0]}`, options:[s[1], ...s[2]], answer:s[1],
      hints:['Läs en ledtråd i taget. Vilka figurer passar efter den första?', 'Stryk de figurer som inte passar för varje ledtråd. Vilken blir kvar?'],
      solution:`Figuren är en ${s[1]}. Den passar alla ledtrådarna.`,
      diagnose: () => 'Läs gåtan igen. Finns det någon ledtråd som inte stämmer för det du valde?' }); },
  sortFel(){ const n=pick(NAMN);
    const ratt=['kvadraten bland rektanglarna','kvadraten bland romberna','rektangeln bland parallellogrammerna','romben bland parallellogrammerna','kvadraten bland parallellogrammerna'];
    const fel=pick([['parallellogrammen bland rektanglarna','En parallellogram utan räta vinklar är ingen rektangel.'],['parallellogrammen bland romberna','En parallellogram har inte alltid fyra lika långa sidor.'],['rektangeln bland kvadraterna','En rektangel har inte alltid fyra lika långa sidor.'],['romben bland rektanglarna','En romb utan räta vinklar är ingen rektangel.']]);
    const o=[`Hen lade ${fel[0]}.`, ...shuffle(ratt).slice(0,2).map(x => `Hen lade ${x}.`)];
    return choiceQ({ instr:'Välj det som blev fel.', prompt:`${n} har sorterat fyra figurer: en kvadrat, en rektangel och en romb som inte är kvadrater, och en parallellogram utan räta vinklar och med olika långa sidor. Vad blev fel?`, options:o, answer:o[0],
      hints:['En figur får ligga i en grupp om den har allt som gruppens namn kräver. Vad kräver varje grupp?', 'Rektangel: fyra räta vinklar. Romb: fyra lika långa sidor. Parallellogram: två par parallella sidor.'],
      solution:`Det blev fel att lägga ${fel[0]}. ${fel[1]} De andra placeringarna stämmer, till exempel är en kvadrat både en rektangel och en romb.`,
      diagnose: () => 'Kolla det du valde: har figuren allt som gruppens namn kräver? Då ligger den rätt.' }); }
};

/* ---------- Del 4: Räta, spetsiga och trubbiga (matematik-ak4-vinklar) ---------- */
const SORTER = ['rät','spetsig','trubbig'];
const sortOpt = ['rät vinkel','spetsig vinkel','trubbig vinkel'];
const ORDFORKL = { 'rät':'som hörnet på ett papper', 'spetsig':'mindre än en rät vinkel', 'trubbig':'större än en rät vinkel' };
function vinkelTyp(rotation){ const typ=pick(SORTER), d = typ==='rät' ? 90 : typ==='spetsig' ? spetsig() : trubbig();
  return choiceQ({ instr:'Välj vilken sorts vinkel det är.', prompt:'Vilken sorts vinkel är det?', options:sortOpt, answer:`${typ} vinkel`, figure:vinkelSVG(d, rotation()),
    hints:['Tänk dig att du lägger hörnet på ett papper i vinkeln. Passar det exakt?', 'Passar det exakt är vinkeln rät. Får hörnet inte plats är den spetsig. Blir det en glipa är den trubbig.'],
    solution:`Vinkeln är ${typ}: den är ${ORDFORKL[typ]}.`,
    diagnose: () => 'Jämför med hörnet på ett papper. Är vinkeln mindre, lika stor eller större?' }); }
function treVinklar(){ let d; do { d=[rnd(25,160), rnd(25,160), rnd(25,160)]; } while (Math.min(Math.abs(d[0]-d[1]), Math.abs(d[0]-d[2]), Math.abs(d[1]-d[2])) < 22);
  const s = d.map((x,i) => vinkelDel(x, rnd(0,30), 50+i*100, 62, 44)).join('') + ['A','B','C'].map((l,i) => txt(50+i*100, 128, l)).join('');
  return { d, fig:svg(300, 135, 'Tre vinklar märkta A, B och C', s) }; }
const V = {
  /* Spår 1 */
  sortera(){ return vinkelTyp(() => 0); },
  ordForklaring(){ const typ=pick(SORTER);
    return choiceQ({ instr:'Välj den förklaring som passar.', prompt:`Vad är en ${typ} vinkel?`, options:['som hörnet på ett papper','mindre än en rät vinkel','större än en rät vinkel'], answer:ORDFORKL[typ],
      hints:['Tänk på hörnet på ett papper. Det är en rät vinkel. Hur är de andra jämfört med den?', 'Spetsig betyder smal, som en spets. Trubbig betyder bred.'],
      solution:`En ${typ} vinkel är ${ORDFORKL[typ]}.`,
      diagnose: () => 'Spetsig som en spets, trubbig som något trubbigt och brett. Vilken är rät?' }); },
  jamforTva(){ let a, b; do { a=rnd(25,160); b=rnd(25,160); } while (Math.abs(a-b) < 25);
    const s = vinkelDel(a, 0, 70, 62, 85) + vinkelDel(b, 0, 220, 62, 50) + txt(70,128,'A') + txt(220,128,'B');
    return choiceQ({ instr:'Välj den största vinkeln.', prompt:'Vilken vinkel är störst?', options:['A','B','De är lika stora'], answer: a > b ? 'A' : 'B', figure:svg(300,135,'Två vinklar, A och B. Benen i A är längre än benen i B', s),
      hints:['Titta på hur mycket benen öppnar sig, inte på hur långa de är.', 'Vilken vinkel har den största öppningen mellan benen?'],
      solution:`Vinkel ${a > b ? 'A' : 'B'} öppnar sig mest. Därför är den störst. Hur långa benen är spelar ingen roll.`,
      diagnose: () => 'Långa ben gör inte vinkeln större. Titta bara på öppningen mellan benen.' }); },
  pappershornet(){ const n=pick(NAMN), s=pick([['Hörnet passar exakt.','rät'],['Hörnet får inte plats. Vinkeln är för smal.','spetsig'],['Det blir en glipa mellan papperet och ena benet.','trubbig']]);
    return choiceQ({ instr:'Välj vilken sorts vinkel det är.', prompt:`${n} lägger hörnet på ett papper i en vinkel. ${s[0]} Vilken sorts vinkel är det?`, options:sortOpt, answer:`${s[1]} vinkel`,
      hints:['Hörnet på ett papper är en rät vinkel. Är vinkeln lika stor, mindre eller större?', 'Får hörnet inte plats är vinkeln mindre. Blir det en glipa är vinkeln större.'],
      solution:`${s[0]} Därför är vinkeln ${s[1]}: den är ${ORDFORKL[s[1]]}.`,
      diagnose: () => 'Pappershörnet är rätt. Är vinkeln mindre eller större än det?' }); },

  /* Spår 2 */
  sorteraVriden(){ return vinkelTyp(() => rnd(0,359)); },
  ordna(){ const { d, fig }=treVinklar(), L=['A','B','C'], ord=[0,1,2].sort((x,y) => d[x]-d[y]).map(i => L[i]).join(', ');
    const alla=['A, B, C','A, C, B','B, A, C','B, C, A','C, A, B','C, B, A'], o=[ord, ...shuffle(alla.filter(x => x!==ord)).slice(0,2)];
    return choiceQ({ instr:'Välj rätt ordning.', prompt:'Ordna vinklarna från minst till störst.', options:o, answer:ord, figure:fig,
      hints:['Vilken vinkel öppnar sig minst? Börja med den.', 'Jämför varje vinkel med hörnet på ett papper: spetsiga är minst och trubbiga är störst.'],
      solution:`Från minst till störst: ${ord}.`,
      diagnose: () => 'Titta bara på öppningen mellan benen. Vilken är smalast och vilken är bredast?' }); },
  rataIFigur(){ const s=pick([
      [[[30,115],[170,115],[30,25]], 1, 'en triangel'], [[[25,35],[175,35],[175,105],[25,105]], 4, 'en rektangel'],
      [[[30,110],[170,110],[115,35],[30,35]], 2, 'en fyrhörning'], [[[25,110],[135,110],[175,35],[65,35]], 0, 'en fyrhörning'],
      [[[40,125],[160,125],[160,70],[100,15],[40,70]], 2, 'en figur som ser ut som ett hus'], [[[20,115],[180,115],[80,30]], 0, 'en triangel']]);
    return numQ({ instr:'Skriv antalet som ett tal.', prompt:'Hur många räta vinklar har figuren?', answer:s[1], figure:svg(200,140,`${cap(s[2])} med raka sidor`, poly(s[0])),
      hints:['Tänk dig att du lägger hörnet på ett papper i varje hörn. I vilka passar det exakt?', 'Gå runt figuren hörn för hörn och räkna de räta vinklarna.'],
      solution: s[1] ? `Figuren har ${s[1]} ${s[1]===1 ? 'rät vinkel' : 'räta vinklar'}. Där passar pappershörnet exakt.` : 'Figuren har ingen rät vinkel. Alla hörn är spetsiga eller trubbiga.',
      wrongs: s[1]===0 ? [[1,'Lägg pappershörnet i hörnen. Passar det exakt någonstans?']] : [[s[0].length,'Alla hörn är inte räta. Pröva med pappershörnet i varje hörn.']] }); },
  storreAn(){ const [x,y]=shuffle(SORTER).slice(0,2), rang={spetsig:0,'rät':1,trubbig:2};
    const o=['A är större än B','B är större än A','De är lika stora'], ans = rang[x] > rang[y] ? o[0] : o[1];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Vinkel A är ${x}. Vinkel B är ${y}. Vad stämmer?`, options:o, answer:ans,
      hints:['Jämför båda vinklarna med en rät vinkel. Är de mindre eller större?', 'Spetsig är mindre än rät. Trubbig är större än rät.'],
      solution:`En ${x} vinkel är ${x==='rät' ? 'som hörnet på ett papper' : ORDFORKL[x]}, och en ${y} vinkel är ${y==='rät' ? 'som hörnet på ett papper' : ORDFORKL[y]}. Alltså: ${ans}.`,
      diagnose: () => 'Ställ upp dem i ordning: spetsig, rät, trubbig. Var hamnar A och B?' }); },

  /* Spår 3 */
  klockan(){ const h=pick([1,2,3,4,5,7,8,9,10,11]), g=Math.min(h,12-h)*30, typ=vinkelSort(g);
    return choiceQ({ instr:'Välj vilken sorts vinkel det är.', prompt:`Klockan är ${h}.00. Vilken sorts vinkel bildar visarna?`, options:sortOpt, answer:`${typ} vinkel`, figure:klockaSVG(h,0),
      hints:['Klockan 3 bildar visarna en rät vinkel. Är öppningen nu mindre eller större än så?', `Från 12 till 3 är det en fjärdedel av ett varv. Hur långt är det från 12 till ${h}, den kortaste vägen?`],
      solution:`Klockan 3 och klockan 9 är vinkeln rät. Klockan ${h} är öppningen ${typ==='rät' ? 'precis lika stor' : typ==='spetsig' ? 'mindre' : 'större'}. Vinkeln är ${typ}.`,
      diagnose: () => 'Jämför med klockan 3, då visarna bildar en rät vinkel. Är öppningen mindre eller större nu?' }); },
  langreBen(){ const n=pick(NAMN), langre=Math.random()<.5;
    const ratt='Nej. Vinkeln är hur mycket benen öppnar sig, inte hur långa de är.';
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`${n} säger att en vinkel blir ${langre ? 'större' : 'mindre'} om man ritar benen ${langre ? 'dubbelt så långa' : 'hälften så långa'}. Har ${n} rätt?`,
      options:[ratt, `Ja. ${langre ? 'Längre' : 'Kortare'} ben gör vinkeln ${langre ? 'större' : 'mindre'}.`, `Ja. Vinkeln blir ${langre ? 'dubbelt så stor' : 'hälften så stor'}.`], answer:ratt,
      hints:['Tänk på hörnet på ett papper. Blir det en annan vinkel om papperet är större?', 'Öppningen mellan benen ändras inte när du förlänger dem.'],
      solution:'Vinkeln är hur mycket benen öppnar sig från hörnet. Om du förlänger eller kortar benen är öppningen densamma, så vinkeln är lika stor.',
      diagnose: () => 'Rita en vinkel och förläng benen med linjal. Ändras öppningen vid hörnet?' }); },
  garDet(){ const s=pick([
      ['en triangel med en trubbig vinkel','Ja, det går','Dra isär två av hörnen, så blir det tredje hörnet trubbigt.'],
      ['en triangel med två räta vinklar','Nej, det går inte','Två räta vinklar på samma sida gör att de två andra sidorna blir parallella. De möts aldrig, så det blir ingen triangel.'],
      ['en triangel med tre spetsiga vinklar','Ja, det går','En triangel där alla sidor är lika långa har tre spetsiga vinklar.'],
      ['en triangel med två trubbiga vinklar','Nej, det går inte','Två trubbiga vinklar gör att sidorna lutar ifrån varandra. De möts aldrig.'],
      ['en fyrhörning med bara spetsiga vinklar','Nej, det går inte','Om alla fyra hörnen är spetsiga går sidorna inte ihop. Minst ett hörn måste vara rätt eller trubbigt.'],
      ['en fyrhörning med två spetsiga och två trubbiga vinklar','Ja, det går','En parallellogram utan räta vinklar har två spetsiga och två trubbiga vinklar.']]);
    return choiceQ({ instr:'Välj ett svar.', prompt:`Går det att rita ${s[0]}?`, options:['Ja, det går','Nej, det går inte','Bara om alla sidor är lika långa'], answer:s[1],
      hints:['Pröva att rita figuren. Vad händer med sidorna?', 'Rita två av sidorna först, med vinkeln mellan dem. Kan de andra sidorna mötas?'],
      solution:`${s[1]}. ${s[2]}`,
      diagnose: () => 'Rita på ett papper och pröva. Möts sidorna?' }); },
  treFigurer(){ const pool=[['rektangel',[[10,20],[80,20],[80,70],[10,70]],4],['ratTrapets',[[10,70],[80,70],[55,20],[10,20]],2],['ratTri',[[10,70],[80,70],[10,20]],1],
      ['para',[[10,70],[60,70],[80,20],[30,20]],0],['spetsTri',[[10,70],[80,70],[50,15]],0],['trubbTri',[[5,70],[85,70],[25,40]],0]];
    let val; do { val=shuffle(pool).slice(0,3); } while (new Set(val.map(v => v[2])).size < 3);
    const fraga=pick(val), L=['A','B','C'], ans=L[val.indexOf(fraga)];
    const s = val.map((v,i) => poly(v[1].map(p => [p[0]+5+i*100, p[1]+5]))).join('') + L.map((l,i) => txt(50+i*100, 105, l)).join('');
    const ord = fraga[2]===0 ? 'ingen rät vinkel' : fraga[2]===1 ? 'exakt en rät vinkel' : `exakt ${fraga[2]} räta vinklar`;
    return choiceQ({ instr:'Välj en figur.', prompt:`Vilken figur har ${ord}?`, options:L, answer:ans, figure:svg(300,112,'Tre figurer märkta A, B och C', s),
      hints:['Räkna de räta vinklarna i varje figur. Tänk dig ett pappershörn i varje hörn.', 'Skriv upp antalet räta vinklar för A, B och C. Vilken passar?'],
      solution:`${val.map((v,i) => `${L[i]} har ${v[2]} ${v[2]===1 ? 'rät vinkel' : 'räta vinklar'}`).join(', ')}. Svaret är ${ans}.`,
      diagnose: () => 'Räkna de räta vinklarna en gång till i figuren du valde. Stämmer antalet?' }); }
};

/* ---------- Del 5: Symmetri och spegling (matematik-ak4-symmetri) ---------- */
const regPts = (n, cx, cy, r) => Array.from({length:n}, (_, i) => { const v=(-90 + i*360/n)*Math.PI/180; return [Math.round((cx+r*Math.cos(v))*10)/10, Math.round((cy+r*Math.sin(v))*10)/10]; });
const SYM = {
  rektangel:{ p:[[30,35],[170,35],[170,105],[30,105]], n:2, namn:'rektangel' },
  kvadrat:{ p:[[55,25],[135,25],[135,105],[55,105]], n:4, namn:'kvadrat' },
  likbent:{ p:[[50,120],[150,120],[100,15]], n:1, namn:'triangel med två lika långa sidor' },
  parallellogram:{ p:[[25,110],[135,110],[175,35],[65,35]], n:0, namn:'parallellogram' },
  romb:{ p:[[100,8],[145,70],[100,132],[55,70]], n:2, namn:'romb' }
};
const symSVG = (k, linje='') => svg(200, 140, `En ${SYM[k].namn}`, poly(SYM[k].p, true) + linje);
/* Flaggliknande figurer som inte är symmetriska åt sidan. Koordinater i rutor, vänster om linjen. */
const FLAGGOR = [ [[1,1],[4,2],[2,3],[2,6],[1,6]], [[2,1],[2,6],[1,6],[1,3],[4,3],[4,1]], [[1,2],[4,1],[4,3],[3,3],[3,6],[1,6]], [[1,1],[3,1],[5,3],[3,3],[3,5],[1,5]] ];
function speglingSVG(form, typ){ const Lx=6, sp = form.map(([x,y]) => typ==='ratt' ? [2*Lx-x, y] : typ==='flyttad' ? [x + 2*Lx - Math.max(...form.map(p=>p[0])) - Math.min(...form.map(p=>p[0])), y] : [2*Lx-x+1, y]);
  return rutnat(12, 7, 'Ett rutnät med en lodrät streckad linje i mitten. Till vänster en figur, till höger Elins försök att spegla den', P =>
    poly(form.map(p => P(...p)), true) + poly(sp.map(p => P(...p))) + streck(P(Lx,0)[0], 2, P(Lx,0)[0], P(0,7)[1]+8)); }
function kolumnSVG(Lx, c, rad){ return rutnat(12, 5, `Ett rutnät med talen 0 till 12 under. En lodrät streckad linje går vid talet ${Lx}. En prick P står vid talet ${c}`, P =>
  streck(P(Lx,0)[0], 2, P(Lx,0)[0], P(0,5)[1]+6) + `<circle cx="${P(c,rad)[0]}" cy="${P(c,rad)[1]}" r="6" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>` + txt(P(c,rad)[0]+10, P(c,rad)[1]-8, 'P', 'start')
  + Array.from({length:13}, (_, i) => txt(P(i,0)[0], P(0,5)[1]+20, i)).join(''), 24); }
const S = {
  /* Spår 1 */
  arDetLinje(){ const s=pick([['rektangel',streck(100,20,100,120),true],['rektangel',streck(15,70,185,70),true],['rektangel',streck(20,30,180,110),false],
      ['kvadrat',streck(45,15,145,115),true],['likbent',streck(100,5,100,132),true],['likbent',streck(30,85,170,85),false],
      ['parallellogram',streck(100,22,100,122),false],['rektangel',streck(75,20,75,120),false],['romb',streck(40,70,160,70),true]]);
    const ja='Ja. Halvorna täcker varandra när man viker.', nej='Nej. Halvorna täcker inte varandra när man viker.';
    return choiceQ({ instr:'Välj ett svar.', prompt:'Är den streckade linjen en symmetrilinje?', options:[ja, nej, 'Nej. En symmetrilinje måste alltid vara lodrät.'], answer:s[2] ? ja : nej, figure:symSVG(s[0], s[1]),
      hints:['Tänk dig att du viker figuren längs linjen. Hamnar alla hörn på varandra?', 'Jämför de två halvorna. Är de lika stora och likadana, fast vända?'],
      solution: s[2] ? 'Viker du längs linjen täcker halvorna varandra precis. Linjen är en symmetrilinje.' : 'Viker du längs linjen hamnar hörnen inte på varandra. Linjen är ingen symmetrilinje.',
      diagnose: () => 'Föreställ dig vikningen. En symmetrilinje kan gå åt vilket håll som helst, men halvorna måste täcka varandra.' }); },
  antalLinjer(){ const k=pick(['rektangel','kvadrat','likbent','parallellogram']), ans=SYM[k].n;
    return numQ({ instr:'Skriv antalet som ett tal.', prompt:'Hur många symmetrilinjer har figuren?', answer:ans, figure:symSVG(k),
      hints:['Tänk dig att du viker figuren. På hur många olika sätt kan du vika så att halvorna täcker varandra?', 'Pröva att vika lodrätt, vågrätt och längs diagonalerna, från hörn till hörn.'],
      solution: { rektangel:'Rektangeln kan vikas lodrätt och vågrätt. Längs diagonalen hamnar hörnen inte på varandra. Den har 2 symmetrilinjer.', kvadrat:'Kvadraten kan vikas lodrätt, vågrätt och längs båda diagonalerna. Den har 4 symmetrilinjer.', likbent:'Triangeln kan bara vikas längs en linje genom spetsen. Den har 1 symmetrilinje.', parallellogram:'Hur du än viker parallellogrammen hamnar hörnen inte på varandra. Den har 0 symmetrilinjer.' }[k],
      wrongs: { rektangel:[[4,'Pröva att vika längs diagonalen. Hamnar hörnen på varandra?']], kvadrat:[[2,'Pröva att vika längs diagonalerna också, från hörn till hörn.']], likbent:[[3,'Bara två av sidorna är lika långa. Hur många sätt att vika fungerar då?']], parallellogram:[[2,'Pröva att vika på mitten. Hamnar hörnen på varandra?']] }[k] }); },
  avstand(){ const k=rnd(1,5), y=rnd(1,4), Lx=6;
    return numQ({ instr:'Skriv antalet rutor.', prompt:'Punkten P ska speglas i den streckade linjen. Hur många rutor från linjen hamnar spegelbilden?', answer:k,
      figure:rutnat(12, 5, 'Ett rutnät med en lodrät streckad linje i mitten och en prick P till vänster om linjen', P => streck(P(Lx,0)[0], 2, P(Lx,0)[0], P(0,5)[1]+8) + `<circle cx="${P(Lx-k,y)[0]}" cy="${P(Lx-k,y)[1]}" r="6" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>` + txt(P(Lx-k,y)[0]-10, P(Lx-k,y)[1]-8, 'P', 'end')),
      hints:['Hur många rutor är det från P till linjen?', 'Spegelbilden hamnar lika långt från linjen, rakt över på andra sidan.'],
      solution:`P är ${rutor(k)} från linjen. Spegelbilden hamnar också ${rutor(k)} från linjen, på andra sidan.`,
      wrongs:[[2*k,'Det är avståndet mellan P och spegelbilden. Hur långt är det från linjen?']] }); },
  elin(){ const form=pick(FLAGGOR), typ=pick(['ratt','flyttad','flyttad','avstand']);
    const o=['Ja, den är rätt speglad.','Nej. Figuren är flyttad, men inte vänd.','Nej. Figuren hamnar på fel avstånd från linjen.'];
    const ans = { ratt:o[0], flyttad:o[1], avstand:o[2] }[typ];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:'Elin har speglat figuren till vänster i den streckade linjen. Har Elin gjort rätt?', options:o, answer:ans, figure:speglingSVG(form, typ),
      hints:['Är spegelbilden vänd åt andra hållet? Peka på ett hörn och leta upp samma hörn i spegelbilden.', 'Räkna rutorna från ett hörn till linjen. Hamnar spegelhörnet lika långt bort på andra sidan?'],
      solution: typ==='ratt' ? 'Varje hörn hamnar lika långt från linjen på andra sidan, och figuren är vänd. Elin har gjort rätt.' : typ==='flyttad' ? 'Figuren pekar åt samma håll som förut. Elin har flyttat den i stället för att spegla den. En spegelbild blir vänd.' : 'Figuren är vänd, men varje hörn ligger en ruta för långt från linjen. Hörnen ska hamna lika långt från linjen som i originalet.',
      diagnose: () => 'Kolla två saker: är figuren vänd, och ligger hörnen lika långt från linjen på båda sidor?' }); },

  /* Spår 2 */
  kolumn(){ const Lx=rnd(4,8), d=rnd(1,Math.min(4, Lx-1, 11-Lx)), vanster=Math.random()<.5, c=vanster ? Lx-d : Lx+d, ans=2*Lx-c;
    return numQ({ instr:'Skriv talet.', prompt:`Punkten P står vid talet ${c}. Den speglas i den streckade linjen vid talet ${Lx}. Vid vilket tal hamnar spegelbilden?`, answer:ans, figure:kolumnSVG(Lx, c, rnd(1,4)),
      hints:['Hur många steg är det från P till linjen?', `Det är ${d} steg från ${c} till ${Lx}. Gå lika många steg till på andra sidan.`],
      solution:`Från ${c} till ${Lx} är det ${d} steg. ${d} steg till på andra sidan ger ${ans}.`,
      wrongs:[[Lx,'Det är linjen. Spegelbilden ligger lika långt bort på andra sidan. Var hamnar den?'],[d,'Det är antalet steg till linjen. Vid vilket tal hamnar spegelbilden?']] }); },
  vagrat(){ const k=rnd(1,4), x=rnd(2,9), Ly=5, ovan=Math.random()<.5, y = ovan ? Ly-k : Ly+k;
    return numQ({ instr:'Skriv antalet rutor.', prompt:`Punkten P speglas i den vågräta streckade linjen. Hur många rutor ${ovan ? 'under' : 'ovanför'} linjen hamnar spegelbilden?`, answer:k,
      figure:rutnat(11, 10, `Ett rutnät med en vågrät streckad linje i mitten och en prick P ${ovan ? 'ovanför' : 'under'} linjen`, P => streck(2, P(0,Ly)[1], P(11,0)[0]+8, P(0,Ly)[1]) + `<circle cx="${P(x,y)[0]}" cy="${P(x,y)[1]}" r="6" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>` + txt(P(x,y)[0]+10, P(x,y)[1]-8, 'P', 'start')),
      hints:['Räkna rutorna rakt från P till linjen.', 'Spegelbilden hamnar lika långt från linjen, rakt på andra sidan.'],
      solution:`P är ${rutor(k)} från linjen. Spegelbilden hamnar ${rutor(k)} ${ovan ? 'under' : 'ovanför'} linjen.`,
      wrongs:[[2*k,'Det är avståndet mellan P och spegelbilden. Hur långt är det från linjen?']] }); },
  regelbunden(){ const s=pick([['tri',3],['kv',4],['fem',5],['sex',6],['rekt',2],['romb',2]]);
    const fig = s[0]==='rekt' ? symSVG('rektangel') : s[0]==='romb' ? symSVG('romb') : svg(200,140, s[0]==='kv' ? 'En kvadrat' : `En figur med ${s[1]} lika långa sidor och lika stora vinklar`, poly(s[0]==='kv' ? SYM.kvadrat.p : regPts(s[1],100,s[1]===3 ? 80 : 72,62), true));
    const w = s[1]===6 ? [[3,'Du räknade linjerna genom hörnen. Finns det linjer genom mitten av sidorna också?']] : s[1]===2 ? [[4,'Pröva varje vikning för sig. Hamnar alla hörn på varandra varje gång?']] : s[1]===4 ? [[2,'Pröva diagonalerna också.']] : [];
    return numQ({ instr:'Skriv antalet som ett tal.', prompt:'Hur många symmetrilinjer har figuren?', answer:s[1], figure:fig,
      hints:['På hur många sätt kan du vika figuren så att halvorna täcker varandra?', 'Pröva linjer genom hörnen och linjer genom mitten av sidorna.'],
      solution: s[0]==='rekt' || s[0]==='romb' ? `Figuren kan vikas på 2 sätt. Den har 2 symmetrilinjer.` : `Alla sidor är lika långa och alla vinklar lika stora. Då har figuren lika många symmetrilinjer som sidor: ${s[1]}.`,
      wrongs:w }); },
  elin2(){ const form=pick(FLAGGOR), typ=pick(['ratt','flyttad','avstand','avstand']);
    const o=['Ja, den är rätt speglad.','Nej. Figuren är flyttad, men inte vänd.','Nej. Figuren hamnar på fel avstånd från linjen.'];
    const ans = { ratt:o[0], flyttad:o[1], avstand:o[2] }[typ];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:'Elin har speglat figuren till vänster i den streckade linjen. Har Elin gjort rätt?', options:o, answer:ans, figure:speglingSVG(form, typ),
      hints:['Välj ett hörn. Hur många rutor är det från hörnet till linjen?', 'Hamnar samma hörn i spegelbilden lika långt bort på andra sidan? Är figuren vänd?'],
      solution: typ==='ratt' ? 'Varje hörn hamnar lika långt från linjen på andra sidan, och figuren är vänd. Elin har gjort rätt.' : typ==='flyttad' ? 'Figuren pekar åt samma håll som förut. Elin har flyttat den i stället för att spegla den.' : 'Figuren är vänd, men hörnen hamnar en ruta för långt från linjen.',
      diagnose: () => 'Räkna rutorna till linjen för ett hörn på båda sidor. Blev det lika många?' }); },

  /* Spår 3 */
  noa(){ const n=pick(NAMN), s=pick([['parallellogram',2,0],['romb',4,2],['rektangel',4,2]]);
    const ratt=`Nej. Den har ${s[2]} symmetrilinjer.`;
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`${n} säger: ”Figuren har ${s[1]} symmetrilinjer, för den ser likadan ut på båda sidor.” Har ${n} rätt?`,
      options:[ratt, `Ja. Den har ${s[1]} symmetrilinjer.`, `Nej. Den har ${s[1]+2} symmetrilinjer.`], answer:ratt, figure:symSVG(s[0]),
      hints:['Att figuren ser jämn ut räcker inte. Vad måste hända när du viker den?', s[0]==='parallellogram' ? 'Vik på mitten, åt båda hållen och längs diagonalerna. Hamnar hörnen på varandra någon gång?' : 'Pröva att vika längs diagonalerna och på mitten. Vilka vikningar fungerar?'],
      solution: s[0]==='parallellogram' ? 'Hur du än viker parallellogrammen hamnar hörnen inte på varandra. Den har ingen symmetrilinje, fast den ser jämn ut.' : s[0]==='romb' ? 'Romben kan bara vikas längs sina två diagonaler, från hörn till hörn. Andra vikningar fungerar inte. Den har 2 symmetrilinjer.' : 'Rektangeln kan vikas lodrätt och vågrätt, men inte längs diagonalerna. Den har 2 symmetrilinjer.',
      diagnose: () => 'Pröva varje vikning för sig. Täcker halvorna varandra precis?' }); },
  monster(){ const t=rnd(0,1), n=rnd(7,12);
    if (t===0) return numQ({ instr:'Skriv antalet som ett tal.', prompt:`En figur har ${n} lika långa sidor och alla vinklar är lika stora. Hur många symmetrilinjer har den?`, answer:n,
      hints:['Hur många symmetrilinjer har en kvadrat? En liksidig triangel? Ser du ett mönster?', 'En triangel med lika sidor har 3, en kvadrat 4 och en sexhörning med lika sidor 6.'],
      solution:`När alla sidor och vinklar är lika är antalet symmetrilinjer lika med antalet sidor. Figuren har ${n} symmetrilinjer.`,
      wrongs:[[n/2,'Du räknade bara en sorts linjer. Hur många har en kvadrat, med 4 sidor?'],[2*n,'Varje linje går genom två ställen på figuren. Räknade du någon linje två gånger?']] });
    return numQ({ instr:'Skriv antalet som ett tal.', prompt:`En figur har lika långa sidor och lika stora vinklar. Den har ${n} symmetrilinjer. Hur många hörn har den?`, answer:n,
      hints:['Hur hänger antalet symmetrilinjer ihop med antalet sidor i en kvadrat?', 'En kvadrat har 4 sidor, 4 hörn och 4 symmetrilinjer. Gäller det för andra sådana figurer?'],
      solution:`När alla sidor och vinklar är lika har figuren lika många symmetrilinjer som hörn. Den har ${n} hörn.`,
      wrongs:[[2*n,'Varje linje går genom två ställen på figuren. Räknade du någon linje två gånger?']] }); },
  sned(){ let a, b; do { a=rnd(1,7); b=rnd(1,7); } while (Math.abs(a-b) < 2);
    const fragaKol=Math.random()<.5, ans = fragaKol ? b : a;
    const fig = rutnat(8, 8, `Ett rutnät med talen 0 till 8 längs nederkanten och vänsterkanten. En streckad linje går snett från nedre vänstra hörnet till övre högra. En prick P står vid ${a} åt höger och ${b} uppåt`, P => {
      const Q = (x,y) => P(x, 8-y);
      return streck(...Q(0,0), ...Q(8,8)) + `<circle cx="${Q(a,b)[0]}" cy="${Q(a,b)[1]}" r="6" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>` + txt(Q(a,b)[0]+10, Q(a,b)[1]-8, 'P', 'start')
        + Array.from({length:9}, (_, i) => txt(Q(i,0)[0], Q(0,0)[1]+18, i)).join('') + Array.from({length:9}, (_, i) => txt(Q(0,i)[0]-12, Q(0,i)[1]+5, i, 'end')).join(''); }, 22);
    return numQ({ instr:'Skriv talet.', prompt:`P står ${a} steg åt höger och ${b} steg uppåt. P speglas i den sneda linjen. Hur många steg ${fragaKol ? 'åt höger' : 'uppåt'} står spegelbilden?`, answer:ans,
      figure:fig.replace('viewBox="0 0 180 202"', 'viewBox="-14 0 194 202"'),
      hints:['Spegelbilden hamnar rakt över linjen, lika långt bort. Vad händer med stegen åt höger och uppåt?', 'Pröva med en punkt du kan rita, till exempel 1 åt höger och 3 uppåt. Där hamnar spegelbilden vid 3 åt höger och 1 uppåt.'],
      solution:`När man speglar i den sneda linjen byter talen plats. P står vid ${a} åt höger och ${b} uppåt, så spegelbilden står vid ${b} åt höger och ${a} uppåt. Svaret är ${ans}.`,
      wrongs:[[fragaKol ? a : b,'Det är P:s eget läge. Spegelbilden ligger på andra sidan linjen. Vad händer med talen?']] }); },
  enLinje(){ const s=pick([['exakt en symmetrilinje','en parallelltrapets där de sneda sidorna är lika långa',['en rektangel','en parallellogram som inte har räta vinklar'],'Den kan bara vikas lodrätt, genom mitten av de parallella sidorna.'],
      ['ingen symmetrilinje','en parallellogram som inte har räta vinklar',['en romb','en parallelltrapets där de sneda sidorna är lika långa'],'Hur man än viker den hamnar hörnen inte på varandra.'],
      ['exakt fyra symmetrilinjer','en kvadrat',['en rektangel som inte är en kvadrat','en romb som inte är en kvadrat'],'Den kan vikas lodrätt, vågrätt och längs båda diagonalerna.'],
      ['exakt två symmetrilinjer','en rektangel som inte är en kvadrat',['en kvadrat','en parallellogram som inte har räta vinklar'],'Den kan vikas lodrätt och vågrätt, men inte längs diagonalerna.']]);
    return choiceQ({ instr:'Välj en figur.', prompt:`Vilken fyrhörning har ${s[0]}?`, options:[s[1], ...s[2]], answer:s[1],
      hints:['Rita eller tänk dig varje figur. På hur många sätt kan du vika den?', 'Pröva lodrätt, vågrätt och längs diagonalerna för varje figur.'],
      solution:`Svaret är ${s[1]}. ${s[3]}`,
      diagnose: () => 'Räkna symmetrilinjerna för figuren du valde. Stämmer antalet?' }); }
};

/* ---------- Del 6: Tid och tidsskillnad (matematik-ak4-tid-och-tidsskillnad) ---------- */
const decWrong = (a, b, ans) => { const d=decTal(b)-decTal(a); return d!==ans ? [[d,'Du räknade som om en timme hade 100 minuter. Hur många minuter är det fram till nästa hela timme?']] : []; };
const T = {
  /* Spår 1 */
  tillHel(){ const h=rnd(7,15), m=5*rnd(1,11), ans=60-m;
    return numQ({ instr:MIN_INSTR, prompt:`Hur många minuter är det från ${h}.${pad2(m)} till ${h+1}.00?`, answer:ans,
      hints:['Hur många minuter har en timme?', `En timme har 60 minuter. Räkna 60 − ${m}.`],
      solution:`60 − ${m} = ${ans}. Det är ${ans} minuter till ${h+1}.00.`,
      wrongs:[[100-m,'En timme har 60 minuter, inte 100. Vad blir 60 − ' + m + '?'],[m,'Det är minuterna efter hel timme. Hur många minuter är det kvar till nästa hela timme?']] }); },
  lektion(){ const h=rnd(8,13), sm=pick([20,25,30,35,40,45]), em=pick([10,15,20,25,30]), s=h*60+sm, e=(h+1)*60+em, ans=e-s, amne=pick(['Idrotten','Bilden','Musiken','Svenskan','Slöjden']);
    return numQ({ instr:MIN_INSTR, prompt:`${amne} börjar ${tStr(s)} och slutar ${tStr(e)}. Hur många minuter är lektionen?`, answer:ans, figure:tidslinjeSVG([s, (h+1)*60, e]),
      hints:[`Hur många minuter är det från ${tStr(s)} till ${tStr((h+1)*60)}?`, `Från ${tStr(s)} till ${tStr((h+1)*60)} är det ${60-sm} minuter. Lägg till minuterna från ${tStr((h+1)*60)} till ${tStr(e)}.`],
      solution:`${60-sm} min + ${em} min = ${ans} minuter.`,
      wrongs:decWrong(s, e, ans).concat([[60-sm,'Det är första hoppet. Hur många minuter är det sedan fram till ' + tStr(e) + '?']]) }); },
  tjugofyra(){ const t=rnd(0,3); let txtT, ans, d1, d2, why;
    if (t===0) { const H=rnd(1,5); txtT=`klockan ${H} på eftermiddagen`; ans=`${H+12}.00`; d1=`${H}.00`; d2=`${H+10}.00`; why=`Efter 12 räknar man vidare: ${H} + 12 = ${H+12}.`; }
    else if (t===1) { const H=rnd(1,5); txtT=`kvart över ${H} på eftermiddagen`; ans=`${H+12}.15`; d1=`${H}.15`; d2=`${H+12}.45`; why=`${H} på eftermiddagen är ${H+12}. Kvart över är 15 minuter efter.`; }
    else if (t===2) { const H=rnd(7,11); txtT=`halv ${H} på kvällen`; ans=`${H+11}.30`; d1=`${H+12}.30`; d2=`${H-1}.30`; why=`Halv ${H} är 30 minuter innan ${H}, alltså ${H-1}.30. På kvällen blir det ${H+11}.30.`; }
    else { const H=rnd(7,11); txtT=`kvart i ${H} på kvällen`; ans=`${H+11}.45`; d1=`${H+12}.45`; d2=`${H+11}.15`; why=`Kvart i ${H} är 15 minuter innan ${H}, alltså ${H-1}.45. På kvällen blir det ${H+11}.45.`; }
    return choiceQ({ instr:'Välj rätt tid.', prompt:`Hur skriver man ${txtT} med 24-timmarsklockan?`, options:[ans, d1, d2], answer:ans,
      hints:['På eftermiddagen räknar 24-timmarsklockan vidare efter 12. Vad blir klockan ett då?', 'Lägg till 12 till timmen. Tänk på att halv och kvart i betyder före hel timme.'],
      solution:`${why} Svaret är ${ans}.`,
      diagnose: () => 'Lägg till 12 för tider efter tolv på dagen. Halv 8 betyder 30 minuter innan klockan 8.' }); },
  lasKlocka(){ let h, m, o; do { h=rnd(7,11); m=5*rnd(1,11); const n=m/5;
      o=[`${h}.${pad2(m)}`, `${h}.${pad2(n)}`, m>=30 ? `${h+1}.${pad2(m)}` : `${n}.${pad2(h*5)}`]; } while (new Set(o).size < 3);
    return choiceQ({ instr:'Välj rätt tid. Det är förmiddag.', prompt:'Vad är klockan?', options:o, answer:o[0], figure:klockaSVG(h,m),
      hints:['Den korta visaren visar timmen. Vilken siffra har den senast passerat?', `Den långa visaren visar minuterna. Varje siffra är 5 minuter. Den pekar på ${m/5}, alltså ${m/5} · 5 minuter.`],
      solution:`Den korta visaren har passerat ${h}. Den långa pekar på ${m/5}, alltså ${m} minuter. Klockan är ${h}.${pad2(m)}.`,
      diagnose: () => 'Den långa visaren visar minuter, och varje siffra är 5 minuter. Den korta visaren visar timmen den senast passerade.' }); },

  /* Spår 2 */
  hopp(){ const h=rnd(7,13), sm=5*rnd(3,10), len=5*rnd(14,30), s=h*60+sm, e=s+len;
    return numQ({ instr:MIN_INSTR, prompt:`En utflykt börjar ${tStr(s)} och slutar ${tStr(e)}. Hur lång är den i minuter?`, answer:len,
      hints:['Räkna i hopp. Hur många minuter är det fram till nästa hela timme?', `${tStr(s)} till ${tStr((h+1)*60)} är ${60-sm} minuter. Räkna sedan hela timmar och minuterna som är kvar.`],
      solution:`${tStr(s)} till ${tStr((h+1)*60)} är ${60-sm} min. Sedan till ${tStr(e)} är det ${e-(h+1)*60} min. Tillsammans ${len} minuter, alltså ${hmStr(len)}.`,
      wrongs:decWrong(s, e, len).concat([[Math.floor(len/60)*100+len%60, `Det ser ut som ${hmStr(len)}. Hur många minuter är det tillsammans?`]]) }); },
  tidtabell(){ const st=['Torget','Skolan','Biblioteket','Simhallen'], t1=[rnd(7,8)*60+5*rnd(4,10)], t2=[rnd(13,14)*60+5*rnd(1,10)];
    for (let i=1; i<4; i++) { const d=rnd(8,16); t1.push(t1[i-1]+d); t2.push(t2[i-1]+d+rnd(-2,2)); }
    let s = txt(10,20,'Hållplats','start') + txt(160,20,'Tur 1') + txt(240,20,'Tur 2') + `<line x1="5" y1="28" x2="285" y2="28" stroke="currentColor" stroke-width="1.5"/>`;
    st.forEach((n,i) => { s += txt(10, 50+i*24, n, 'start') + txt(160, 50+i*24, tStr(t1[i])) + txt(240, 50+i*24, tStr(t2[i])); });
    const fig=svg(290, 135, `En tidtabell för buss 4. Tur 1: ${st.map((n,i) => n + ' ' + tStr(t1[i])).join(', ')}. Tur 2: ${st.map((n,i) => n + ' ' + tStr(t2[i])).join(', ')}`, s);
    const tur=Math.random()<.5 ? 1 : 2, T_=tur===1 ? t1 : t2; let a, b; do { a=rnd(0,2); b=rnd(a+1,3); } while (b-a<2 && Math.random()<.5);
    const ans=T_[b]-T_[a];
    return numQ({ instr:MIN_INSTR, prompt:`Titta på tidtabellen. Hur många minuter tar tur ${tur} från ${st[a]} till ${st[b]}?`, answer:ans, figure:fig,
      hints:[`Leta upp tiderna för tur ${tur} vid ${st[a]} och vid ${st[b]}.`, `Bussen går ${tStr(T_[a])} och är framme ${tStr(T_[b])}. Räkna i hopp, gärna via hel timme.`],
      solution:`Från ${tStr(T_[a])} till ${tStr(T_[b])} är det ${ans} minuter.`,
      wrongs:decWrong(T_[a], T_[b], ans) }); },
  baklanges(){ const h=rnd(10,15), em=5*rnd(1,5), len=5*rnd(em/5+1,10), e=h*60+em, s=e-len, n=pick(['Lunchen','Rasten','Filmen','Träningen']);
    const o=[tStr(s), tStr(e+len), tStr(h*60-len)];
    return choiceQ({ instr:'Välj rätt tid.', prompt:`${n} slutar ${tStr(e)}. Den är ${len} minuter lång. När börjar den?`, options:o, answer:o[0],
      hints:['Ska du räkna framåt eller bakåt från sluttiden?', `Räkna bakåt i hopp: från ${tStr(e)} till ${h}.00 är ${em} minuter. Hur många minuter är kvar att gå bakåt?`],
      solution:`Från ${tStr(e)} bakåt till ${h}.00 är ${em} min. Det är ${len-em} min kvar. ${h}.00 − ${len-em} min = ${tStr(s)}.`,
      diagnose: () => `Räkna bakåt i två hopp: först till ${h}.00, sedan resten av minuterna.` }); },
  timmarMinuter(){ const h=rnd(1,4), m=5*rnd(1,11), ans=60*h+m;
    return numQ({ instr:MIN_INSTR, prompt:`Hur många minuter är ${hmStr(h*60+m)}?`, answer:ans,
      hints:['Hur många minuter har en timme?', `En timme är 60 minuter. Räkna ${h} · 60 och lägg till ${m}.`],
      solution:`${h} · 60 = ${60*h}. ${60*h} + ${m} = ${ans} minuter.`,
      wrongs:[[100*h+m,'En timme är 60 minuter, inte 100. Vad blir ' + h + ' · 60?'],[h+m,'Timmarna måste bli minuter först. Hur många minuter är ' + h + (h===1 ? ' timme?' : ' timmar?')]] }); },

  /* Spår 3 */
  loFel(){ const h=rnd(8,13), sm=5*rnd(7,11), eh=h+2, em=5*rnd(Math.max(1,sm/5-7),Math.min(6,sm/5-1)), s=h*60+sm, e=eh*60+em, ans=e-s, D=decTal(e)-decTal(s), n=pick(NAMN);
    const Dstr=`${Math.floor(D/100)}.${pad2(D%100)}`, felMin=Math.floor(D/100)*60+D%100;
    return numQ({ instr:MIN_INSTR, prompt:`${n} räknar tiden från ${tStr(s)} till ${tStr(e)} så här: ${tStr(e)} − ${tStr(s)} = ${Dstr}. Hen skriver ”${hmStr(Math.floor(D/100)*60)} och ${D%100} minuter”. Hur lång tid är det egentligen?`, answer:ans,
      hints:['Kan man räkna med klockslag som med vanliga decimaltal? Hur många minuter har en timme?', `Räkna i hopp: ${tStr(s)} till ${tStr((h+1)*60)} är ${60-sm} minuter. Fortsätt till ${tStr(e)}.`],
      solution:`${tStr(s)} till ${tStr((h+1)*60)} är ${60-sm} min. ${tStr((h+1)*60)} till ${tStr(e)} är ${e-(h+1)*60} min. Det blir ${ans} minuter, alltså ${hmStr(ans)}. Felet är att en timme har 60 minuter, inte 100.`,
      wrongs:[[D,'Det är talet du får om du räknar som med decimaltal. En timme har bara 60 minuter. Hur lång är tiden i hopp?'],[felMin,`Det är ${hmStr(Math.floor(D/100)*60)} och ${D%100} minuter. Men ${D%100} minuter är mer än en timme. Räkna i hopp i stället.`]] }); },
  utflykt(){ const a=pick([13,14])*60+5*rnd(0,6), sw=60+5*rnd(3,9), byt=5*rnd(2,3), slack=5*rnd(1,5), b=a+sw+byt+slack, n=pick(NAMN);
    return numQ({ instr:MIN_INSTR, prompt:`${gen(n)} klass kommer till simhallen ${tStr(a)}. De simmar i ${hmStr(sw)}. Sedan har de ${byt} minuter på sig att byta om. Bussen tillbaka går ${tStr(b)}. Hur många minuter blir över innan bussen går?`, answer:slack,
      hints:['Ta det i steg. Vad är klockan när de har simmat klart?', `De simmar klart ${tStr(a+sw)}. Efter ombytet är klockan ${tStr(a+sw+byt)}. Hur långt är det sedan till ${tStr(b)}?`],
      solution:`${tStr(a)} + ${hmStr(sw)} = ${tStr(a+sw)}. Plus ${byt} min blir ${tStr(a+sw+byt)}. Till ${tStr(b)} är det ${slack} minuter.`,
      wrongs:[[slack+byt,'Glömde du tiden för att byta om?'],[b-a,'Det är hela tiden från ankomst till bussen. Hur mycket av den går åt till simning och ombyte?']] }); },
  jamforResor(){ let s1, l1, s2, l2; do { s1=rnd(8,10)*60+5*rnd(6,11); l1=5*rnd(13,22); s2=rnd(13,15)*60+5*rnd(6,11); l2=5*rnd(13,22); } while (Math.abs(l1-l2) < 10);
    const ans=Math.abs(l1-l2);
    return numQ({ instr:MIN_INSTR, prompt:`Förmiddagståget går ${tStr(s1)} och är framme ${tStr(s1+l1)}. Eftermiddagståget går ${tStr(s2)} och är framme ${tStr(s2+l2)}. Hur många minuter längre tar den längre resan?`, answer:ans,
      hints:['Räkna först hur lång varje resa är. Räkna i hopp via hel timme.', `Förmiddagståget tar ${l1} minuter. Hur lång tid tar eftermiddagståget?`],
      solution:`Förmiddagståget tar ${l1} min. Eftermiddagståget tar ${l2} min. ${Math.max(l1,l2)} − ${Math.min(l1,l2)} = ${ans} minuter.`,
      wrongs:[[l1,'Det är längden på förmiddagsresan. Jämför den med eftermiddagsresan.'],[l2,'Det är längden på eftermiddagsresan. Jämför den med förmiddagsresan.']] }); },
  overMidnatt(){ const s=rnd(21,23)*60+5*rnd(2,10), e=1440+5*rnd(2,18), ans=e-s, n=pick(NAMN);
    return numQ({ instr:MIN_INSTR, prompt:`${n} tittar på stjärnor från ${tStr(s)} på kvällen till ${tStr(e)} på natten. Hur många minuter är det?`, answer:ans,
      hints:['Räkna i hopp. Hur långt är det fram till midnatt, 00.00?', `Från ${tStr(s)} till 00.00 är det ${1440-s} minuter. Lägg till tiden efter midnatt.`],
      solution:`${tStr(s)} till 00.00 är ${1440-s} min. 00.00 till ${tStr(e)} är ${e-1440} min. Tillsammans ${ans} minuter.`,
      wrongs:[[1440-s,'Det är tiden fram till midnatt. Hur lång tid är det efter 00.00?']] }); }
};

omrade({
  arskurs:4, amne:'matematik', omrade:'geometri', namn:'Geometri',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak4-langdenheter', spar:1, uppgift:L.mTillCm },
    { del:'matematik-ak4-omkrets-area', spar:1, uppgift:O.areaRutor },
    { del:'matematik-ak4-fyrhorningar', spar:1, uppgift:F.egenskap },
    { del:'matematik-ak4-vinklar', spar:2, uppgift:V.sorteraVriden },
    { del:'matematik-ak4-symmetri', spar:2, uppgift:S.kolumn },
    { del:'matematik-ak4-tid-och-tidsskillnad', spar:3, uppgift:T.loFel },
    { del:'matematik-ak4-langdenheter', spar:3, uppgift:L.laggIhop },
    { del:'matematik-ak4-fyrhorningar', spar:3, uppgift:F.slakt }
  ],
  delar:{
    'matematik-ak4-langdenheter':{
      titel:'Längdenheter',
      forklaring:[
        'En [[längd]] kan skrivas med olika [[enheter|enhet]]: millimeter (mm), centimeter (cm), decimeter (dm), meter (m) och kilometer (km).',
        'Enheterna hänger ihop i tiosteg, som en trappa: 1 m = 10 dm, 1 dm = 10 cm och 1 cm = 10 mm. 1 km = 1 000 m.',
        'Går du ett steg ner i trappan räknar du gånger 10. Går du ett steg upp delar du med 10.',
        'Välj enhet efter hur lång saken är. En myra mäter du i mm. Vägen till en annan stad mäter du i km. [[Uppskatta|uppskatta]] först, och mät sedan.'
      ],
      exempel:{ titel:'Exempel: 3 m i cm', steg:['Från m till cm är det två steg ner i trappan: m → dm → cm.','Varje steg ner är gånger 10. 3 · 10 = 30 dm, och 30 · 10 = 300 cm.','Svaret är 300 cm.'] },
      ord:{
        'längd':'Hur lång något är, från ena änden till den andra.',
        'enhet':'Det du mäter i, till exempel cm eller m.',
        'uppskatta':'Gissa så bra du kan innan du mäter.'
      },
      antal:8,
      spar:{
        1:[L.mTillCm, L.tabell, L.valjEnhet, L.linjalMm],
        2:[L.bytEnhet, L.blandad, L.ordna, L.rimlig],
        3:[L.laggIhop, L.ella, L.loparslinga, L.treSteg]
      }
    },
    'matematik-ak4-omkrets-area':{
      titel:'Runt om eller inuti?',
      forklaring:[
        '[[Omkretsen|omkrets]] är sträckan runt en figur, som ett staket. [[Arean|area]] är hur stor yta figuren täcker, som ett golv.',
        'På ett [[rutnät]] räknar du omkretsen genom att räkna rutsidorna runt figuren. Arean räknar du genom att räkna rutorna inuti.',
        'En [[rektangel]] har två långa och två korta sidor. Omkretsen är alla fyra sidorna tillsammans.',
        'Två figurer kan ha samma omkrets men olika area.'
      ],
      exempel:{ titel:'Exempel: en rektangel som är 6 rutor lång och 2 rutor hög', steg:['Omkrets: 6 + 2 + 6 + 2 = 16 rutsidor.','Area: 2 rader med 6 rutor i varje. 6 · 2 = 12 rutor.','En kvadrat som är 4 · 4 rutor har också omkretsen 16, men arean är 16 rutor.'] },
      ord:{
        'omkrets':'Sträckan runt en figur.',
        'area':'Hur stor yta en figur täcker, inuti.',
        'rutnät':'Ett papper eller en bild med små rutor i rader.',
        'rektangel':'En fyrhörning med fyra räta vinklar.'
      },
      antal:8,
      spar:{
        1:[O.areaRutor, O.omkretsRutor, O.vilketOrd, O.storstArea],
        2:[O.rektSidor, O.lFigurUppg, O.givenArea, O.sammaOlika],
        3:[O.omkretsTillSida, O.minstOmkrets, O.staket, O.hittaFelet]
      }
    },
    'matematik-ak4-fyrhorningar':{
      titel:'Fyrhörningar',
      forklaring:[
        'En [[fyrhörning]] är en figur med fyra raka sidor och fyra hörn.',
        'Vi sorterar fyrhörningar efter sidorna och vinklarna. Är sidorna lika långa? Är de [[parallella]]? Finns det [[räta vinklar|rät vinkel]]?',
        'En [[parallellogram]] har två par parallella sidor. En rektangel har fyra räta vinklar. En [[romb]] har fyra lika långa sidor. En kvadrat är både en rektangel och en romb.',
        'På bilderna betyder streck lika långa sidor, pilar parallella sidor och en liten ruta en rät vinkel. En figur byter inte namn när den vrids.'
      ],
      exempel:{ titel:'Exempel: är en kvadrat en rektangel?', steg:['En rektangel ska ha fyra räta vinklar.','En kvadrat har fyra räta vinklar.','Alltså är varje kvadrat också en rektangel. Den har dessutom fyra lika långa sidor.'] },
      ord:{
        'fyrhörning':'En figur med fyra raka sidor och fyra hörn.',
        'parallella':'Sidor som går bredvid varandra och aldrig möts.',
        'rät vinkel':'Ett hörn som är som hörnet på ett papper.',
        'parallellogram':'En fyrhörning med två par parallella sidor.',
        'romb':'En fyrhörning med fyra lika långa sidor.'
      },
      antal:8,
      spar:{
        1:[F.namnge, F.rataVinklar, F.vriden, F.egenskap],
        2:[F.flerNamn, F.alltidIbland, F.gata, F.parallellaPar],
        3:[F.slakt, F.enRat, F.gata3, F.sortFel]
      }
    },
    'matematik-ak4-vinklar':{
      titel:'Räta, spetsiga och trubbiga',
      forklaring:[
        'En [[vinkel]] visar hur mycket två raka linjer öppnar sig från ett hörn.',
        'En [[rät vinkel]] är som hörnet på ett papper. En [[spetsig vinkel]] är mindre än en rät vinkel. En [[trubbig vinkel]] är större än en rät vinkel.',
        'Du kan pröva med hörnet på ett papper. Passar det exakt är vinkeln rät. Får hörnet inte plats är den spetsig. Blir det en glipa är den trubbig.',
        'Hur stor en vinkel är beror bara på hur mycket linjerna öppnar sig, inte på hur långa de är.'
      ],
      exempel:{ titel:'Exempel: visarna klockan 3', steg:['Den långa visaren pekar på 12 och den korta på 3.','Lägg ett pappershörn mellan visarna. Det passar exakt.','Visarna bildar en rät vinkel.'] },
      ord:{
        'vinkel':'Öppningen mellan två raka linjer som möts i ett hörn.',
        'rät vinkel':'En vinkel som är som hörnet på ett papper.',
        'spetsig vinkel':'En vinkel som är mindre än en rät vinkel.',
        'trubbig vinkel':'En vinkel som är större än en rät vinkel.'
      },
      antal:8,
      spar:{
        1:[V.sortera, V.ordForklaring, V.jamforTva, V.pappershornet],
        2:[V.sorteraVriden, V.ordna, V.rataIFigur, V.storreAn],
        3:[V.klockan, V.langreBen, V.garDet, V.treFigurer]
      }
    },
    'matematik-ak4-symmetri':{
      titel:'Symmetri och spegling',
      forklaring:[
        'En [[symmetrilinje]] delar en figur i två halvor. Viker du längs linjen täcker halvorna varandra precis.',
        'Att [[spegla]] en figur betyder att rita den vänd på andra sidan om en linje. Det du ser i en spegel är en [[spegelbild]].',
        'När du speglar hamnar varje hörn lika långt från linjen, rakt över på andra sidan. Räkna rutorna till linjen.',
        'Spegelbilden blir vänd åt andra hållet. Om du bara flyttar figuren har du inte speglat den.'
      ],
      exempel:{ titel:'Exempel: spegla ett hörn', steg:['Hörnet ligger 3 rutor till vänster om linjen.','Gå rakt över linjen och räkna 3 rutor åt höger.','Där ritar du hörnet i spegelbilden. Gör likadant med alla hörn och dra streck mellan dem.'] },
      ord:{
        'symmetrilinje':'En linje som delar en figur i två likadana halvor.',
        'spegla':'Rita en figur vänd på andra sidan om en linje.',
        'spegelbild':'Figuren som du får när du speglar. Den är vänd åt andra hållet.'
      },
      antal:8,
      spar:{
        1:[S.arDetLinje, S.antalLinjer, S.avstand, S.elin],
        2:[S.kolumn, S.vagrat, S.regelbunden, S.elin2],
        3:[S.noa, S.monster, S.sned, S.enLinje]
      }
    },
    'matematik-ak4-tid-och-tidsskillnad':{
      titel:'Tid och tidsskillnad',
      forklaring:[
        'Ett [[dygn]] har 24 timmar. En timme har 60 minuter.',
        'På eftermiddagen räknar [[24-timmarsklockan]] vidare efter 12. Klockan tre på eftermiddagen är 15.00.',
        'Tiden mellan två [[klockslag]] kallas [[tidsskillnad]]. Räkna i hopp på en [[tidslinje]]: först till nästa hela timme, sedan hela timmar, sedan minuterna som är kvar.',
        'Räkna inte som med vanliga tal. 11.20 − 9.50 blir inte 1.70, eftersom en timme bara har 60 minuter.'
      ],
      exempel:{ titel:'Exempel: från 13.45 till 15.20', steg:['Från 13.45 till 14.00 är det 15 minuter.','Från 14.00 till 15.00 är det 1 timme.','Från 15.00 till 15.20 är det 20 minuter.','15 min + 1 timme + 20 min = 1 timme och 35 minuter. Det är 95 minuter.'] },
      ord:{
        'dygn':'En dag och en natt tillsammans, 24 timmar.',
        '24-timmarsklockan':'Ett sätt att skriva tid där timmarna räknas från 0 till 23.',
        'klockslag':'Vad klockan är, till exempel 9.25.',
        'tidsskillnad':'Hur lång tid det är mellan två klockslag.',
        'tidslinje':'En linje där du ritar hopp mellan tider.'
      },
      antal:8,
      spar:{
        1:[T.tillHel, T.lektion, T.tjugofyra, T.lasKlocka],
        2:[T.hopp, T.tidtabell, T.baklanges, T.timmarMinuter],
        3:[T.loFel, T.utflykt, T.jamforResor, T.overMidnatt]
      },
      skriv:{
        uppgift:'Lo har räknat tiden från 9.50 till 11.20 så här: 11.20 − 9.50 = 1.70. Hon skriver ”1 timme och 70 minuter”. Skriv till Lo och förklara vad som blev fel och hur lång tiden är.',
        checklista:['Har du skrivit varför man inte kan räkna som med vanliga tal?','Har du visat hoppen på tidslinjen?','Har du skrivit rätt svar?','Har du skrivit hela meningar?'],
        exempel:'Du kan börja så här: ”Hej Lo! En timme har inte 100 minuter, utan …”',
        modell:{
          1:'Hej Lo! En timme har 60 minuter, inte 100. Därför kan du inte räkna som med vanliga tal. Från 9.50 till 10.00 är det 10 minuter. Från 10.00 till 11.00 är det 1 timme. Från 11.00 till 11.20 är det 20 minuter. Det blir 1 timme och 30 minuter.',
          2:'Hej Lo! Du räknade som om klockslagen var vanliga decimaltal. Men en timme har bara 60 minuter. Räkna i hopp i stället: 9.50 till 10.00 är 10 minuter, 10.00 till 11.00 är 1 timme och 11.00 till 11.20 är 20 minuter. Tillsammans blir det 1 timme och 30 minuter, alltså 90 minuter.',
          3:'Hej Lo! Ditt svar 1 timme och 70 minuter kan inte stämma, eftersom 70 minuter är mer än en timme. Felet är att du räknade som om en timme hade 100 minuter. Räknar man i hopp blir det 10 minuter till 10.00, sedan 1 timme till 11.00 och sist 20 minuter. Det blir 1 timme och 30 minuter. Skillnaden mot ditt svar är 40 minuter, alltså just det som skiljer 100 från 60.'
        }
      }
    }
  }
});

})();
/* === SLUT: geometri === */

/* === OMRÅDE: sannolikhet-och-statistik === */
/* ==========================================================
   ELEVGUIDEN – MATEMATIK ÅRSKURS 4
   Område: Sannolikhet och statistik (6 delar, som i Lektionsguiden).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje uppgift är en funktion som ger nya tal varje gång.
   Figurerna använder bara currentColor, mönster i currentColor och
   var(--n-terracotta-soft), så att de syns i nattläge.
   Kulor och delar av snurran heter därför gröna, randiga och prickiga.
   ========================================================== */
(function(){

/* ---------- Hjälp ---------- */
const NAMN = ['Amira','Elias','Noah','Sara','Liam','Hiba','Omar','Maja','Noor','Ali','Ella','Yusuf','Alva','Leo'];
const S12 = 'style="font-size:12px"';
const FET = 'style="font-weight:600"';
const FYLL = 'style="fill:var(--n-terracotta-soft)"';
const summa = a => a.reduce((s, x) => s + x, 0);
const antalAv = (lista, v) => lista.filter(x => x === v).length;
/* n olika heltal mellan lo och hi */
function olika(n, lo, hi){ const s = new Set(); while (s.size < n) s.add(rnd(lo, hi)); return shuffle([...s]); }
/* Index för det största värdet, eller -1 om två är lika stora */
function unikMax(a){ const m = Math.max(...a); return antalAv(a, m) === 1 ? a.indexOf(m) : -1; }
function unikMin(a){ const m = Math.min(...a); return antalAv(a, m) === 1 ? a.indexOf(m) : -1; }
/* Antal som summerar till tot, varje minst min */
function fordela(n, tot, min = 1){ const c = Array(n).fill(min); for (let i = 0; i < tot - n*min; i++) c[rnd(0, n-1)]++; return c; }
const listaAv = (ord, c) => shuffle(ord.flatMap((o, i) => Array(c[i]).fill(o)));
const nyId = () => 'eg' + Math.random().toString(36).slice(2, 8);
const DEFS = id => `<defs><pattern id="${id}s" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" stroke-width="2.5"/></pattern><pattern id="${id}p" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="2" fill="currentColor"/></pattern></defs>`;
const grupper = n => n === 1 ? 'grupp' : 'grupper';
const pl = (n, en, fler) => `${n} ${n === 1 ? en : fler}`;
const ggr = n => pl(n, 'gång', 'gånger');

/* ---------- Figurer ---------- */
/* Stapeldiagram. b = andra gruppens värden (dubbla staplar). dolj = index för en stapel som inte är ritad. */
function stapelSvg(o){
  const { rubrik = '', kat, a, b = null, max, steg = 1, start = 0, ga = '', gb = '', axel = 'Antal',
          utanRubrik = false, utanNamn = false, utanSkala = false, dolj = -1 } = o;
  const id = nyId(), x0 = 36, x1 = 292, yT = 50, yB = 180, H = b ? 238 : 208;
  const Y = v => yB - (Math.max(v, start) - start) / (max - start) * (yB - yT);
  const n = kat.length, slot = (x1 - x0) / n, linjer = Math.round((max - start) / steg), varAndra = linjer > 8;
  let t = DEFS(id);
  if (rubrik && !utanRubrik) t += `<text x="150" y="16" text-anchor="middle" ${FET}>${esc(rubrik)}</text>`;
  t += `<text x="4" y="38" ${S12}>${esc(axel)}</text>`;
  for (let i = 0; i <= linjer; i++) {
    const v = start + i*steg, y = Y(v);
    t += `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="currentColor" stroke-opacity="${i ? 0.8 : 1}" stroke-width="${i ? 1 : 2}"/>`;
    if (!utanSkala && (!varAndra || i % 2 === 0)) t += `<text x="${x0 - 5}" y="${y + 4}" text-anchor="end" ${S12}>${v}</text>`;
  }
  t += `<line x1="${x0}" y1="${yT - 6}" x2="${x0}" y2="${yB}" stroke="currentColor" stroke-width="2"/>`;
  const stapel = (x, w, v, randig) => v > start ? `<rect x="${x.toFixed(1)}" y="${Y(v).toFixed(1)}" width="${w.toFixed(1)}" height="${(yB - Y(v)).toFixed(1)}" ${randig ? `fill="url(#${id}s)"` : FYLL} stroke="currentColor" stroke-width="1.5"/>` : '';
  kat.forEach((k, i) => {
    const cx = x0 + slot*(i + .5);
    if (b) { const w = slot*0.34; t += stapel(cx - w - 1, w, a[i], false) + stapel(cx + 1, w, b[i], true); }
    else if (i !== dolj) { const w = slot*0.5; t += stapel(cx - w/2, w, a[i], false); }
    if (!utanNamn) t += `<text x="${cx.toFixed(1)}" y="${yB + 18}" text-anchor="middle" ${S12}>${esc(k)}</text>`;
  });
  if (b) t += `<rect x="40" y="212" width="16" height="16" ${FYLL} stroke="currentColor" stroke-width="1.5"/><text x="62" y="225" ${S12}>${esc(ga)}</text><rect x="160" y="212" width="16" height="16" fill="url(#${id}s)" stroke="currentColor" stroke-width="1.5"/><text x="182" y="225" ${S12}>${esc(gb)}</text>`;
  const varden = b ? kat.map((k, i) => `${k}: ${ga} ${a[i]}, ${gb} ${b[i]}`).join('; ')
    : utanNamn ? `${n} staplar utan namn: ${a.join(', ')}` : kat.map((k, i) => i === dolj ? `${k}: ingen stapel` : `${k} ${a[i]}`).join(', ');
  const aria = `${rubrik && !utanRubrik ? 'Stapeldiagram: ' + rubrik : 'Stapeldiagram'}.${b ? ` Fyllda staplar är ${ga}, randiga staplar är ${gb}.` : ''} ${varden}.${utanSkala ? ' Skalan har inga tal.' : ` Skalan går från ${start} till ${max}.`}`;
  return `<svg viewBox="0 0 300 ${H}" role="img" aria-label="${esc(aria)}">${t}</svg>`;
}

/* Tabell med streck. rader: [[namn, antal]] */
function streckSvg(kol, rader){
  const rh = 32, H = rh*(rader.length + 1) + 2;
  let t = `<rect x="1" y="1" width="298" height="${H - 2}" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="100" y1="1" x2="100" y2="${H - 1}" stroke="currentColor" stroke-width="1.5"/>`;
  t += `<text x="10" y="22" ${FET}>${esc(kol[0])}</text><text x="110" y="22" ${FET}>${esc(kol[1])}</text>`;
  rader.forEach(([l, n], i) => {
    const y = rh*(i + 1);
    t += `<line x1="1" y1="${y}" x2="299" y2="${y}" stroke="currentColor" stroke-width="1"/><text x="10" y="${y + 21}">${esc(l)}</text>`;
    for (let j = 0; j < n; j++) {
      const gx = 112 + Math.floor(j/5)*44, k = j % 5;
      t += k < 4 ? `<line x1="${gx + k*8}" y1="${y + 7}" x2="${gx + k*8}" y2="${y + 25}" stroke="currentColor" stroke-width="2"/>`
                 : `<line x1="${gx - 4}" y1="${y + 22}" x2="${gx + 28}" y2="${y + 10}" stroke="currentColor" stroke-width="2"/>`;
    }
  });
  return `<svg viewBox="0 0 300 ${H}" role="img" aria-label="${esc(`Tabell med streck. ${rader.map(r => `${r[0]}: ${r[1]} streck`).join(', ')}.`)}">${t}</svg>`;
}

/* Vanlig tabell. kol: rubriker, rader: listor med celler */
function tabellSvg(kol, rader){
  const rh = 30, H = rh*(rader.length + 1) + 2, cw = 298 / kol.length;
  let t = `<rect x="1" y="1" width="298" height="${H - 2}" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
  for (let j = 1; j < kol.length; j++) t += `<line x1="${1 + cw*j}" y1="1" x2="${1 + cw*j}" y2="${H - 1}" stroke="currentColor" stroke-width="1"/>`;
  kol.forEach((k, j) => { t += `<text x="${1 + cw*(j + .5)}" y="21" text-anchor="middle" ${FET}>${esc(k)}</text>`; });
  rader.forEach((r, i) => {
    const y = rh*(i + 1);
    t += `<line x1="1" y1="${y}" x2="299" y2="${y}" stroke="currentColor" stroke-width="1"/>`;
    r.forEach((c, j) => { t += `<text x="${1 + cw*(j + .5)}" y="${y + 20}" text-anchor="middle">${esc(c)}</text>`; });
  });
  return `<svg viewBox="0 0 300 ${H}" role="img" aria-label="${esc(`Tabell med kolumnerna ${andList(kol)}. ${rader.map(r => r.join(' ')).join('; ')}.`)}">${t}</svg>`;
}

/* Påse med gröna och randiga kulor */
function paseG(id, x, g, r, etikett = ''){
  const kulor = shuffle([...Array(g).fill(1), ...Array(r).fill(0)]);
  let t = etikett ? `<text x="${x + 65}" y="14" text-anchor="middle" ${FET}>${esc(etikett)}</text>` : '';
  t += `<path d="M${x + 32} 38 Q${x + 6} 64 ${x + 6} 118 Q${x + 6} 174 ${x + 65} 174 Q${x + 124} 174 ${x + 124} 118 Q${x + 124} 64 ${x + 98} 38 Z" fill="none" stroke="currentColor" stroke-width="2.5"/>`;
  t += `<path d="M${x + 40} 38 Q${x + 65} 24 ${x + 90} 38" fill="none" stroke="currentColor" stroke-width="2"/>`;
  kulor.forEach((c, i) => { t += `<circle cx="${x + 29 + (i % 4)*24}" cy="${74 + Math.floor(i/4)*25}" r="10" fill="${c ? 'currentColor' : `url(#${id}s)`}" stroke="currentColor" stroke-width="2"/>`; });
  return t;
}
const gr = n => n === 1 ? '1 grön' : `${n} gröna`;
const ra = n => n === 1 ? '1 randig' : `${n} randiga`;
const kulTxt = (g, r) => g && r ? (r === 1 ? `${pl(g, 'grön kula', 'gröna kulor')} och 1 randig kula` : `${gr(g)} och ${r} randiga kulor`)
  : g ? `${pl(g, 'grön kula', 'gröna kulor')} och inga randiga` : `${pl(r, 'randig kula', 'randiga kulor')} och inga gröna`;
function paseSvg(g, r){ const id = nyId(); return `<svg viewBox="0 0 260 182" role="img" aria-label="En påse med ${kulTxt(g, r)}">${DEFS(id)}${paseG(id, 65, g, r)}</svg>`; }
function tvaPasar(g1, r1, g2, r2){ const id = nyId(); return `<svg viewBox="0 0 300 182" role="img" aria-label="Två påsar. Påse A har ${kulTxt(g1, r1)}. Påse B har ${kulTxt(g2, r2)}.">${DEFS(id)}${paseG(id, 10, g1, r1, 'Påse A')}${paseG(id, 160, g2, r2, 'Påse B')}</svg>`; }

/* Snurra. delar: [[åttondelar, 'gron'|'randig'|'prickig']] */
const SNURRA_HALV = [[4, 'gron'], [4, 'randig']];
const SNURRA_TRE = [[4, 'gron'], [2, 'randig'], [2, 'prickig']];
function snurraSvg(delar){
  const id = nyId(), cx = 130, cy = 92, R = 80, P = v => `${(cx + R*Math.cos(v)).toFixed(1)} ${(cy + R*Math.sin(v)).toFixed(1)}`;
  const namn = { gron:'grön', randig:'randig', prickig:'prickig' }, del = { 4:'Halva snurran', 2:'En fjärdedel', 6:'Tre fjärdedelar' };
  let a = -Math.PI/2, t = DEFS(id);
  for (const [n, typ] of delar) {
    const b = a + n/8*2*Math.PI, fill = typ === 'gron' ? 'fill="currentColor"' : `fill="url(#${id}${typ === 'randig' ? 's' : 'p'})"`;
    t += `<path d="M${cx} ${cy} L${P(a)} A${R} ${R} 0 ${n > 4 ? 1 : 0} 1 ${P(b)} Z" ${fill} stroke="currentColor" stroke-width="2"/>`;
    a = b;
  }
  t += `<line x1="${cx}" y1="${cy}" x2="${cx + 55}" y2="${cy + 32}" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="8" ${FYLL} stroke="currentColor" stroke-width="2"/>`;
  const aria = 'En snurra med en pil i mitten. ' + delar.map(([n, typ]) => `${del[n] || n + ' åttondelar'} är ${namn[typ]}`).join(', ') + '.';
  return `<svg viewBox="0 0 260 184" role="img" aria-label="${aria}">${t}</svg>`;
}

/* Chansskala med fem streck och en prick */
const SKALA = ['omöjligt', 'inte troligt', 'lika stor chans', 'troligt', 'säkert'];
function skalaSvg(pos){
  let t = `<line x1="20" y1="44" x2="280" y2="44" stroke="currentColor" stroke-width="2.5"/>`;
  SKALA.forEach((s, i) => {
    const x = 20 + 65*i, nere = i % 2 === 0, anchor = i === 0 ? 'start' : i === 4 ? 'end' : 'middle';
    t += `<line x1="${x}" y1="34" x2="${x}" y2="54" stroke="currentColor" stroke-width="2"/><text x="${i === 0 ? 8 : i === 4 ? 292 : x}" y="${nere ? 74 : 24}" text-anchor="${anchor}" ${S12}>${s}</text>`;
  });
  t += `<circle cx="${20 + 65*pos}" cy="44" r="9" ${FYLL} stroke="currentColor" stroke-width="2"/>`;
  return `<svg viewBox="0 0 300 86" role="img" aria-label="En chansskala: omöjligt, inte troligt, lika stor chans, troligt, säkert. Pricken står vid ${SKALA[pos]}.">${t}</svg>`;
}

/* ---------- Data ---------- */
const UNDERS = [
  { fraga:'Vilken årstid tycker du bäst om?', rubrik:'Klassens favoritårstid', kat:['vinter','vår','sommar','höst'] },
  { fraga:'Vilken frukt vill du ha till fruktstunden?', rubrik:'Frukt till fruktstunden', kat:['äpple','banan','päron','apelsin'] },
  { fraga:'Vilket djur vill du helst se på zoo?', rubrik:'Djur vi vill se på zoo', kat:['lejon','elefant','giraff','pingvin'] },
  { fraga:'Vilken färg tycker du bäst om?', rubrik:'Klassens favoritfärg', kat:['blå','röd','grön','gul'] }
];
const PLF = { bil:'bilar', buss:'bussar', cykel:'cyklar', lastbil:'lastbilar' };
const LISTOR = [
  { vad:'vädret varje dag', kol:'Väder', ord:['sol','moln','regn'], tot:nm => `Hur många dagar skrev ${nm} upp vädret?`,
    totTxt:N => `vädret i ${N} dagar`, fler:(a, b) => `Hur många fler dagar med ${a} än med ${b} var det?` },
  { vad:'fordonen som körde förbi skolan', kol:'Fordon', ord:['bil','buss','cykel','lastbil'], tot:nm => `Hur många fordon räknade ${nm}?`,
    totTxt:N => `${N} fordon som körde förbi skolan`, fler:(a, b) => `Hur många fler ${PLF[a]} än ${PLF[b]} körde förbi?` },
  { vad:'vilken frukt eleverna valde', kol:'Frukt', ord:['äpple','banan','päron','apelsin'], tot:nm => `Hur många elever frågade ${nm}?`,
    totTxt:N => `vilken frukt ${N} elever valde`, fler:(a, b) => `Hur många fler valde ${a} än ${b}?` }
];
const PLD = { 'rådjur':'rådjur', 'räv':'rävar', 'hare':'harar', 'grävling':'grävlingar' };
const DUBB = [
  { rubrik:'Regndagar i Kustby och Fjällby', axel:'Antal dagar', kat:['april','maj','juni','juli'], ga:'Kustby', gb:'Fjällby', enh:'regndagar',
    fr:(k, g) => `Hur många regndagar hade ${g} i ${k}?`, mer:(g, h, k, n) => `${g} hade ${n ? n + ' ' : ''}fler regndagar än ${h} i ${k}.`, vid:k => `i ${k}`, fler:(g, h, k) => `Hur många fler regndagar hade ${g} än ${h} i ${k}?`,
    flest:k => `Var regnade det flest dagar i ${k}?`, tot:g => `Hur många regndagar hade ${g} sammanlagt under de fyra månaderna?` },
  { rubrik:'Djur på två viltkameror', axel:'Antal djur', kat:['rådjur','räv','hare','grävling'], ga:'Skogen', gb:'Ängen', enh:'djur',
    fr:(k, g) => `Hur många ${PLD[k]} syntes vid kameran ${g}?`, mer:(g, h, k, n) => `Vid ${g} syntes ${n ? n + ' ' : ''}fler ${PLD[k]} än vid ${h}.`, vid:k => `för ${PLD[k]}`, fler:(g, h, k) => `Hur många fler ${PLD[k]} syntes vid ${g} än vid ${h}?`,
    flest:k => `Vid vilken kamera syntes flest ${PLD[k]}?`, tot:g => `Hur många djur syntes vid kameran ${g} sammanlagt?` },
  { rubrik:'Favoritfrukt i 4A och 4B', axel:'Antal elever', kat:['äpple','banan','päron','apelsin'], ga:'4A', gb:'4B', enh:'elever',
    fr:(k, g) => `Hur många i ${g} valde ${k}?`, mer:(g, h, k, n) => `${n ? n + ' fler' : 'Fler'} i ${g} än i ${h} valde ${k}.`, vid:k => `för ${k}`, fler:(g, h, k) => `Hur många fler i ${g} än i ${h} valde ${k}?`,
    flest:k => `Vilken klass hade flest som valde ${k}?`, tot:g => `Hur många elever i ${g} svarade sammanlagt?` }
];
const dubbData = (lo = 1, hi = 12) => { const D = pick(DUBB); return { D, a: D.kat.map(() => rnd(lo, hi)), b: D.kat.map(() => rnd(lo, hi)) }; };
const dubbFig = (D, a, b) => stapelSvg({ rubrik:D.rubrik, kat:D.kat, a, b, max:12, axel:D.axel, ga:D.ga, gb:D.gb });

/* ---------- Del 1: Frekvenstabell (matematik-ak4-frekvenstabell) ---------- */
const F = {
  /* Spår 1 */
  lasStreck(){ const u = pick(UNDERS), c = olika(4, 3, 14), i = rnd(0, 3), k = u.kat[i], n = c[i], g = Math.floor(n/5), r = n % 5;
    return numQ({ prompt:`Klassen svarade på frågan ”${u.fraga}” Tabellen visar strecken. Hur många svarade ${k}?`, answer:n,
      figure:streckSvg(['Svar','Streck'], u.kat.map((x, j) => [x, c[j]])),
      hints:['Hur många streck finns i en hel grupp, där det sista strecket går snett?',
        g ? `En hel grupp är 5 streck. Raden ${k} har ${g} hela ${grupper(g)}${r ? ` och ${r} streck till` : ''}.` : `Raden ${k} har ingen hel grupp. Räkna strecken ett i taget.`],
      solution: g ? `${cap(k)}: ${g} ${grupper(g)} med 5 streck blir ${g*5}${r ? `, och ${r} streck till. ${g*5} + ${r} = ${n}` : ''}. Frekvensen är ${n}.` : `${cap(k)}: ${n} streck. Frekvensen är ${n}.`,
      wrongs: g ? [[g*4 + r, 'Räknade du det sneda strecket? Det är också ett streck. Hur många streck har en hel grupp?']] : [] }); },
  raknaLista(){ const L = pick(LISTOR), ord = L.ord.slice(0, 3), c = fordela(3, 10), lista = listaAv(ord, c), i = rnd(0, 2), v = ord[i], n = c[i], nm = pick(NAMN);
    return numQ({ prompt:`${nm} skrev upp ${L.vad}: ${lista.join(', ')}. Hur många gånger står ”${v}” i listan?`, answer:n,
      hints:['Hur kan du hålla reda på vilka ord du redan har räknat?', `Gå igenom listan från början. Gör ett streck varje gång du ser ”${v}”.`],
      solution:`”${v}” står ${ggr(n)} i listan. Frekvensen för ${v} är ${n}.`,
      wrongs:[[10, `Det är alla ord i listan. Hur många av dem är ”${v}”?`]] }); },
  tillsammans(){ const L = pick(LISTOR), ord = L.ord.slice(0, 3), c = olika(3, 2, 9), N = summa(c), nm = pick(NAMN);
    return numQ({ prompt:`${nm} gjorde en frekvenstabell över ${L.vad}. ${L.tot(nm)}`, answer:N,
      figure:tabellSvg([L.kol, 'Frekvens'], ord.map((o, j) => [o, c[j]])),
      hints:['Vad säger frekvensen på varje rad?', `Frekvensen säger hur många det är av varje. Lägg ihop alla: ${c.join(' + ')}.`],
      solution:`${c.join(' + ')} = ${N}. Frekvenserna tillsammans blir lika många som datan.`,
      wrongs:[[3, 'Det är antalet rader. Vad säger talet på varje rad?']] }); },
  flest(){ const u = pick(UNDERS); let c; do { c = olika(4, 3, 13); } while (unikMax(c) < 0);
    const svar = u.kat[unikMax(c)];
    return choiceQ({ instr:'Välj ett svar.', prompt:`Klassen svarade på frågan ”${u.fraga}” Vilket svar fick flest streck?`, options:u.kat.slice(), answer:svar,
      figure:streckSvg(['Svar','Streck'], u.kat.map((x, j) => [x, c[j]])),
      hints:['Hur kan du räkna strecken snabbt på varje rad?', 'Räkna fem i taget för varje hel grupp. Skriv frekvensen för varje rad och jämför.'],
      solution:`${cap(u.kat.map((x, j) => `${x} ${c[j]}`).join(', '))}. Flest streck fick ${svar}.`,
      diagnose: () => 'Inte riktigt. Räkna strecken på raden du valde. Finns det en rad med fler?' }); },

  /* Spår 2 */
  raknaListaStor(){ const L = pick(LISTOR.slice(1)), N = rnd(16, 20), c = fordela(4, N), lista = listaAv(L.ord, c), i = rnd(0, 3), v = L.ord[i], n = c[i], nm = pick(NAMN);
    return numQ({ prompt:`${nm} skrev upp ${L.vad}: ${lista.join(', ')}. Hur många gånger står ”${v}” i listan?`, answer:n,
      hints:['Hur kan du hålla reda på vilka ord du redan har räknat?', `Ta ett ord i taget. Gör ett streck för varje ”${v}” och stryk ordet.`],
      solution:`”${v}” står ${ggr(n)} av ${N}. Frekvensen för ${v} är ${n}.`,
      wrongs:[[N, `Det är alla ord i listan. Hur många av dem är ”${v}”?`]] }); },
  fler(){ const L = pick(LISTOR), ord = L.ord.slice(0, 4).slice(0, L.ord.length), c = olika(ord.length, 2, 13);
    const [i, j] = shuffle(ord.map((_, x) => x)).slice(0, 2), hi = c[i] > c[j] ? i : j, lo = hi === i ? j : i, ans = c[hi] - c[lo];
    return numQ({ prompt:`Frekvenstabellen visar ${L.vad}. ${L.fler(ord[hi], ord[lo])}`, answer:ans,
      figure:tabellSvg([L.kol, 'Frekvens'], ord.map((o, x) => [o, c[x]])),
      hints:['Vilka två rader ska du jämföra? Vilket räknesätt visar skillnaden?', `Läs frekvenserna: ${ord[hi]} ${c[hi]} och ${ord[lo]} ${c[lo]}. Räkna ${c[hi]} − ${c[lo]}.`],
      solution:`${cap(ord[hi])}: ${c[hi]}. ${cap(ord[lo])}: ${c[lo]}. ${c[hi]} − ${c[lo]} = ${ans}.`,
      wrongs:[[c[hi] + c[lo], 'Du lade ihop. ”Hur många fler” betyder skillnaden. Vilket räknesätt ger skillnaden?'], [c[hi], 'Det är frekvensen på en rad. Hur många fler är det än på den andra raden?']] }); },
  saknas(){ const L = pick(LISTOR), ord = L.ord, c = ord.map(() => rnd(2, 9)), N = summa(c), i = rnd(0, ord.length - 1), ovr = N - c[i], nm = pick(NAMN);
    return numQ({ prompt:`${nm} skrev upp ${L.totTxt(N)} i en frekvenstabell. En frekvens har suddats ut. Vilket tal ska stå där frågetecknet är?`, answer:c[i],
      figure:tabellSvg([L.kol, 'Frekvens'], ord.map((o, x) => [o, x === i ? '?' : c[x]])),
      hints:[`Hur många ska frekvenserna bli tillsammans?`, `Tillsammans ska det bli ${N}. De andra raderna blir ${c.filter((_, x) => x !== i).join(' + ')} = ${ovr}. Hur mycket fattas upp till ${N}?`],
      solution:`De andra frekvenserna blir ${ovr}. ${N} − ${ovr} = ${c[i]}.`,
      wrongs:[[ovr, `Det är de andra raderna tillsammans. Hur många fattas upp till ${N}?`], [N, `${N} är alla tillsammans. Hur många hör till raden med frågetecknet?`]] }); },
  mal(){ const N = rnd(16, 22); let m; do { m = Array.from({ length:N }, () => pick([0,0,1,1,1,2,2,2,3,3,4,5])); } while (!m.includes(0) || antalAv(m, 3) === 0);
    const inga = Math.random() < .5, c0 = antalAv(m, 0), c3p = m.filter(x => x >= 3).length, c3 = antalAv(m, 3);
    if (inga) return numQ({ prompt:`Ett lag gjorde så här många mål i ${N} matcher: ${m.join(', ')}. I hur många matcher gjorde laget inga mål?`, answer:c0,
      hints:['Vilket tal står i listan när laget inte gjorde något mål?', 'Inga mål är 0 mål. Gör ett streck för varje 0 i listan.'],
      solution:`0 står ${ggr(c0)}. Laget gjorde inga mål i ${pl(c0, 'match', 'matcher')}.`,
      wrongs:[[N, 'Det är alla matcher. I hur många av dem gjorde laget 0 mål?']] });
    return numQ({ prompt:`Ett lag gjorde så här många mål i ${N} matcher: ${m.join(', ')}. I hur många matcher gjorde laget 3 mål eller fler?`, answer:c3p,
      hints:['Vilka tal räknas som ”3 eller fler”?', `Räkna alla 3, 4 och 5 i listan. Gör ett streck för vart och ett.`],
      solution:`3 mål: ${c3}, 4 mål: ${antalAv(m, 4)}, 5 mål: ${antalAv(m, 5)}. Tillsammans ${pl(c3p, 'match', 'matcher')}.`,
      wrongs:[[c3, 'Du räknade bara matcherna med 3 mål. Vilka fler matcher räknas när det står ”3 eller fler”?']] }); },

  /* Spår 3 */
  hittaFelet(){ const L = pick(LISTOR), ord = L.ord, N = rnd(12, 16), c = fordela(ord.length, N), lista = listaAv(ord, c), i = rnd(0, ord.length - 1), fel = c.slice(), nm = pick(NAMN);
    fel[i] = c[i] + (c[i] > 1 && Math.random() < .5 ? -1 : 1);
    return choiceQ({ instr:'Välj den rad som är fel.', prompt:`${nm} skrev upp ${L.vad}: ${lista.join(', ')}. Sedan gjorde ${nm} frekvenstabellen. En rad är fel. Vilken?`,
      options:ord.slice(), answer:ord[i], figure:tabellSvg([L.kol, 'Frekvens'], ord.map((o, x) => [o, fel[x]])),
      hints:['Hur kan du se att något är fel utan att räkna allt igen?', `Listan har ${N} ord. Tabellen blir ${fel.join(' + ')} = ${summa(fel)}. Räkna sedan varje ord i listan och jämför.`],
      solution:`”${ord[i]}” står ${ggr(c[i])} i listan, men tabellen säger ${fel[i]}. Tabellen blir ${summa(fel)} tillsammans, men listan har ${N} ord.`,
      diagnose: () => 'Inte riktigt. Räkna hur många gånger det ordet står i listan. Stämmer det med tabellen?' }); },
  malSammanlagt(){ const f = [rnd(1, 4), rnd(2, 5), rnd(2, 5), rnd(1, 4), rnd(0, 2)], mal = f.reduce((s, x, v) => s + x*v, 0), M = summa(f);
    const delar = f.map((x, v) => `${v} · ${x}`).join(' + ');
    return numQ({ prompt:`Frekvenstabellen visar hur många mål ett lag gjorde i varje match. Hur många mål gjorde laget sammanlagt?`, answer:mal,
      figure:tabellSvg(['Antal mål', 'Frekvens'], f.map((x, v) => [v, x])),
      hints:['Raden ”2 mål” har frekvensen ' + f[2] + '. Hur många mål blir det i de matcherna?', `Räkna mål gånger frekvens på varje rad: ${delar}. Lägg ihop.`],
      solution:`${delar} = ${f.map((x, v) => x*v).join(' + ')} = ${mal} mål.`,
      wrongs:[[M, 'Det är antalet matcher. Hur många mål blir det på varje rad?'], [10, 'Du lade ihop talen i kolumnen Antal mål. Hur många matcher hade varje antal mål?']] }); },
  grupper(){ const GR = [[0, 49], [50, 99], [100, 149], [150, 199]];
    let s; do { s = Array.from({ length:12 }, () => pick([rnd(20, 199), rnd(20, 199), pick([50, 99, 100, 149, 150])])); } while (GR.some(g => !s.some(x => x >= g[0] && x <= g[1])));
    const g = pick(GR), n = s.filter(x => x >= g[0] && x <= g[1]).length;
    return numQ({ prompt:`Så här många sidor har 12 böcker: ${s.join(', ')}. ${pick(NAMN)} sammanställer dem i grupperna 0–49, 50–99, 100–149 och 150–199 sidor. Hur många böcker hamnar i gruppen ${g[0]}–${g[1]}?`, answer:n,
      hints:[`Vilka tal hör till gruppen ${g[0]}–${g[1]}? Hör ${g[0]} och ${g[1]} själva till gruppen?`, `Gå igenom listan. Gör ett streck för varje tal som är ${g[0]} eller mer och ${g[1]} eller mindre.`],
      solution:`I gruppen ${g[0]}–${g[1]}: ${s.filter(x => x >= g[0] && x <= g[1]).join(', ')}. Det är ${pl(n, 'bok', 'böcker')}.`,
      wrongs:[[12, 'Det är alla böcker. Hur många av dem har mellan ' + g[0] + ' och ' + g[1] + ' sidor?']] }); },
  vadSyns(){ const c = olika(3, 2, 9), typ = rnd(0, 2);
    const fig = tabellSvg(['Sidor', 'Antal böcker'], [['0–99', c[0]], ['100–199', c[1]], ['200–299', c[2]]]);
    const NEJ = 'Nej, det går inte att se i tabellen';
    let fraga, svar, ops, sol;
    if (typ === 0) { fraga = 'minst 200 sidor'; svar = `Ja, ${c[2]} böcker`; ops = [svar, `Ja, ${c[1] + c[2]} böcker`, NEJ]; sol = `Alla böcker med minst 200 sidor finns i gruppen 200–299. Det är ${c[2]} böcker.`; }
    else if (typ === 1) { fraga = 'minst 100 sidor'; svar = `Ja, ${c[1] + c[2]} böcker`; ops = [svar, `Ja, ${c[1]} böcker`, NEJ]; sol = `Böcker med minst 100 sidor finns i två grupper: ${c[1]} + ${c[2]} = ${c[1] + c[2]}.`; }
    else { const x = pick([150, 120, 250]); fraga = `fler än ${x} sidor`; svar = NEJ; ops = [NEJ, `Ja, ${x < 200 ? c[1] : c[2]} böcker`, `Ja, ${x < 200 ? c[1] + c[2] : c[1]} böcker`];
      sol = `Gruppen ${x < 200 ? '100–199' : '200–299'} har böcker både under och över ${x} sidor. Tabellen visar inte de exakta talen, så det går inte att veta.`; }
    return choiceQ({ instr:'Välj ett svar.', prompt:`Tabellen visar hur många sidor böckerna i en bokhylla har. Kan du se i tabellen hur många böcker som har ${fraga}?`, options:ops, answer:svar, figure:fig,
      hints:['Vilken grupp eller vilka grupper hör frågan till? Ligger gränsen precis mellan två grupper?', 'I en grupp som 100–199 ser du bara hur många böcker det är, inte hur många sidor varje bok har.'],
      solution:sol,
      diagnose: () => 'Inte riktigt. Titta på gränserna i tabellen. Hamnar alla böcker som frågan gäller i hela grupper?' }); }
};

/* ---------- Del 2: Klassens undersökning (matematik-ak4-stapeldiagram) ---------- */
const S = {
  /* Spår 1 */
  lasStapel(){ const u = pick(UNDERS), v = olika(4, 1, 10), i = rnd(0, 3), j = (i + 1) % 4;
    return numQ({ prompt:`Klassen svarade på frågan ”${u.fraga}” Hur många valde ${u.kat[i]}?`, answer:v[i],
      figure:stapelSvg({ rubrik:u.rubrik, kat:u.kat, a:v, max:10, axel:'Antal elever' }),
      hints:[`Var slutar stapeln för ${u.kat[i]}? Vilket tal står vid den linjen?`, 'Lägg en linjal vid toppen av stapeln. Följ linjen till skalan och läs av talet.'],
      solution:`Stapeln för ${u.kat[i]} slutar vid ${v[i]}. ${v[i] === 1 ? "1 elev" : v[i] + " elever"} valde ${u.kat[i]}.`,
      wrongs:[[v[j], `Det är stapeln för ${u.kat[j]}. Vilket namn står under stapeln du läste av?`]] }); },
  flestStapel(){ const u = pick(UNDERS); const v = olika(4, 1, 10), minst = Math.random() < .4, i = minst ? unikMin(v) : unikMax(v);
    return choiceQ({ instr:'Välj ett svar.', prompt:`Vilket svar valde ${minst ? 'minst' : 'flest'} elever?`, options:u.kat.slice(), answer:u.kat[i],
      figure:stapelSvg({ rubrik:u.rubrik, kat:u.kat, a:v, max:10, axel:'Antal elever' }),
      hints:[`Hur ser stapeln ut för det som ${minst ? 'minst' : 'flest'} valde?`, `Leta efter den ${minst ? 'lägsta' : 'högsta'} stapeln. Läs namnet under den.`],
      solution:`Stapeln för ${u.kat[i]} är ${minst ? 'lägst' : 'högst'}: ${v[i]} ${v[i] === 1 ? 'elev' : 'elever'}.`,
      diagnose: () => `Inte riktigt. Jämför höjden på staplarna. Finns det en som är ${minst ? 'lägre' : 'högre'}?` }); },
  skillnadStapel(){ const u = pick(UNDERS), v = olika(4, 1, 10), [i, j] = shuffle([0, 1, 2, 3]).slice(0, 2), hi = v[i] > v[j] ? i : j, lo = hi === i ? j : i, ans = v[hi] - v[lo];
    return numQ({ prompt:`Hur många fler valde ${u.kat[hi]} än ${u.kat[lo]}?`, answer:ans,
      figure:stapelSvg({ rubrik:u.rubrik, kat:u.kat, a:v, max:10, axel:'Antal elever' }),
      hints:['Hur många valde vart och ett? Läs av båda staplarna först.', `${cap(u.kat[hi])}: ${v[hi]}. ${cap(u.kat[lo])}: ${v[lo]}. Räkna ${v[hi]} − ${v[lo]}.`],
      solution:`${v[hi]} − ${v[lo]} = ${ans}. ${ans} fler valde ${u.kat[hi]}.`,
      wrongs:[[v[hi] + v[lo], 'Du lade ihop. ”Hur många fler” är skillnaden. Vilket räknesätt ger skillnaden?'], [v[hi], `Det är hur många som valde ${u.kat[hi]}. Hur många fler är det än ${u.kat[lo]}?`]] }); },
  vadSaknas(){ const u = pick(UNDERS), v = olika(4, 1, 10), typ = rnd(0, 2), ops = ['En rubrik', 'Namn under staplarna', 'En skala med tal'];
    return choiceQ({ instr:'Välj ett svar.', prompt:'Ett diagram behöver tre saker för att man ska förstå det. Vad saknas i det här diagrammet?', options:ops, answer:ops[typ],
      figure:stapelSvg({ rubrik:u.rubrik, kat:u.kat, a:v, max:10, axel:'Antal elever', utanRubrik:typ === 0, utanNamn:typ === 1, utanSkala:typ === 2 }),
      hints:['Vad behöver man veta för att förstå ett diagram?', 'Ett diagram behöver en rubrik, namn under staplarna och en skala med tal. Vilken av dem ser du inte?'],
      solution:[`Rubriken saknas. Utan rubrik vet man inte vad diagrammet handlar om.`, 'Namnen under staplarna saknas. Då vet man inte vad varje stapel visar.', 'Talen på skalan saknas. Då kan man inte läsa av hur många det är.'][typ],
      diagnose: () => 'Inte riktigt. Titta en gång till. Finns det du valde redan i diagrammet?' }); },

  /* Spår 2 */
  lasSkala2(){ const u = pick(UNDERS), i = rnd(0, 3), v = u.kat.map(() => rnd(1, 13)); v[i] = pick([3, 5, 7, 9, 11, 13]);
    return numQ({ prompt:`Klassen svarade på frågan ”${u.fraga}” Hur många valde ${u.kat[i]}?`, answer:v[i],
      figure:stapelSvg({ rubrik:u.rubrik, kat:u.kat, a:v, max:14, steg:2, axel:'Antal elever' }),
      hints:['Hur många är det mellan två linjer på skalan?', `Skalan går två steg i taget. Stapeln slutar mitt emellan ${v[i] - 1} och ${v[i] + 1}.`],
      solution:`Stapeln slutar mitt emellan ${v[i] - 1} och ${v[i] + 1}. Det är ${v[i]}.`,
      wrongs:[[v[i] - 1, `Stapeln går högre än linjen för ${v[i] - 1}. Vilket tal ligger mitt emellan ${v[i] - 1} och ${v[i] + 1}?`], [v[i] + 1, `Stapeln når inte upp till ${v[i] + 1}. Vilket tal ligger mitt emellan ${v[i] - 1} och ${v[i] + 1}?`]] }); },
  totalt(){ const u = pick(UNDERS), v = u.kat.map(() => rnd(1, 7)*2), N = summa(v);
    return numQ({ prompt:`Hur många elever svarade på frågan ”${u.fraga}”?`, answer:N,
      figure:stapelSvg({ rubrik:u.rubrik, kat:u.kat, a:v, max:14, steg:2, axel:'Antal elever' }),
      hints:['Varje elev svarade en gång. Hur kan du få reda på hur många det var?', `Läs av alla staplar och lägg ihop: ${v.join(' + ')}.`],
      solution:`${v.join(' + ')} = ${N}. ${N} elever svarade.`,
      wrongs:[[4, 'Det är antalet staplar. Hur många elever visar varje stapel?'], [Math.max(...v), 'Det är den högsta stapeln. Hur många svarade tillsammans?']] }); },
  ritaStapel(){ const u = pick(UNDERS), v = u.kat.map(() => rnd(1, 12)), i = rnd(0, 3), x = v[i], k = u.kat[i];
    let svar, ops;
    if (x % 2) { svar = `Mitt emellan ${x - 1} och ${x + 1}`; ops = [svar, `Vid linjen för ${x - 1}`, `Vid linjen för ${x + 1}`]; }
    else { svar = `Vid linjen för ${x}`; ops = [svar, `Mitt emellan ${x} och ${x + 2}`, `Mitt emellan ${x - 2} och ${x}`]; }
    return choiceQ({ instr:'Välj ett svar.', prompt:`Du ska rita ett stapeldiagram av tabellen. Skalan går 0, 2, 4, 6 och så vidare. Var ska stapeln för ${k} sluta?`, options:ops, answer:svar,
      figure:tabellSvg(['Svar', 'Antal elever'], u.kat.map((y, j) => [y, v[j]])),
      hints:[`Hur många valde ${k}? Står det talet på skalan?`, x % 2 ? `${x} står inte på skalan. Det ligger mellan ${x - 1} och ${x + 1}.` : `${x} står på skalan. Stapeln ska sluta precis där.`],
      solution: x % 2 ? `${x === 1 ? "1 elev" : x + " elever"} valde ${k}. ${x} ligger mitt emellan ${x - 1} och ${x + 1}, så stapeln slutar mitt emellan de linjerna.` : `${x === 1 ? "1 elev" : x + " elever"} valde ${k}. ${x} står på skalan, så stapeln slutar vid linjen för ${x}.`,
      diagnose: () => `Inte riktigt. Hitta ${k} i tabellen först. Var på skalan ligger det talet?` }); },
  slutsats(){ const u = pick(UNDERS); let v; do { v = olika(4, 1, 13); } while (unikMax(v) < 0);
    const m = unikMax(v), [p, q] = shuffle([0, 1, 2, 3].filter(x => x !== m)).slice(0, 2);
    const svar = `Flest valde ${u.kat[m]}.`;
    return choiceQ({ instr:'Välj den mening som stämmer.', prompt:'Vilken mening kan du se i diagrammet?',
      options:[svar, `Lika många valde ${u.kat[p]} och ${u.kat[q]}.`, `Alla elever i hela skolan tycker bäst om ${u.kat[m]}.`], answer:svar,
      figure:stapelSvg({ rubrik:u.rubrik, kat:u.kat, a:v, max:14, steg:2, axel:'Antal elever' }),
      hints:['Läs varje mening. Kan du peka i diagrammet och visa att den stämmer?', 'Diagrammet visar bara svaren från klassen, inte från hela skolan.'],
      solution:`Stapeln för ${u.kat[m]} är högst, så flest valde ${u.kat[m]}. ${cap(u.kat[p])} och ${u.kat[q]} har olika höga staplar. Om hela skolan vet vi inget, för bara klassen svarade.`,
      diagnose: () => 'Inte riktigt. Kan du peka i diagrammet där det syns? Gäller diagrammet bara klassen?' }); },

  /* Spår 3 */
  skalanBorjar(){ const u = pick(UNDERS), d = rnd(2, 4), s = 10, v = u.kat.map(() => rnd(s + 1, s + 2*d)), [i, j] = shuffle([0, 1, 2, 3]).slice(0, 2), nm = pick(NAMN);
    v[i] = s + 2*d; v[j] = s + d;
    const svar = `Nej, skalan börjar på ${s}. Det är bara ${d} fler.`;
    return choiceQ({ instr:'Välj ett svar.', prompt:`${nm} tittar på diagrammet och säger: ”Stapeln för ${u.kat[i]} är dubbelt så hög som för ${u.kat[j]}. Alltså valde dubbelt så många ${u.kat[i]}.” Har ${nm} rätt?`,
      options:[svar, 'Ja, stapeln är dubbelt så hög.', `Ja, för ${u.kat[i]} har den högsta stapeln.`], answer:svar,
      figure:stapelSvg({ rubrik:u.rubrik, kat:u.kat, a:v, max:s + 2*d + 2, start:s, axel:'Antal elever' }),
      hints:['Titta på skalan. Vilket tal börjar den på?', `Läs av staplarna: ${u.kat[i]} ${v[i]} och ${u.kat[j]} ${v[j]}. Är ${v[i]} dubbelt så mycket som ${v[j]}?`],
      solution:`Skalan börjar på ${s}, inte på 0. ${cap(u.kat[i])}: ${v[i]}, ${u.kat[j]}: ${v[j]}. Det är ${d} fler, inte dubbelt så många. Därför ska skalan börja på 0.`,
      diagnose: () => 'Inte riktigt. Läs av talen på skalan i stället för att jämföra höjden. Vilket tal börjar skalan på?' }); },
  tvaMotTva(){ const u = pick(UNDERS); let v; do { v = u.kat.map(() => rnd(1, 6)*5); } while (new Set(v).size < 4);
    const o = v.map((x, i) => i).sort((a, b) => v[b] - v[a]), st = v[o[0]] + v[o[1]], sm = v[o[2]] + v[o[3]], ans = st - sm;
    return numQ({ prompt:`Hela årskurs 4 svarade på frågan ”${u.fraga}” Hur många fler valde de två vanligaste svaren tillsammans än de två ovanligaste tillsammans?`, answer:ans,
      figure:stapelSvg({ rubrik:u.rubrik.replace('Klassens', 'Årskursens'), kat:u.kat, a:v, max:30, steg:5, axel:'Antal elever' }),
      hints:['Vilka två staplar är högst, och vilka två är lägst? Hur mycket är varje steg på skalan?', `Skalan går fem i taget. De två högsta: ${v[o[0]]} + ${v[o[1]]} = ${st}. De två lägsta: ${v[o[2]]} + ${v[o[3]]} = ${sm}.`],
      solution:`${v[o[0]]} + ${v[o[1]]} = ${st}. ${v[o[2]]} + ${v[o[3]]} = ${sm}. ${st} − ${sm} = ${ans}.`,
      wrongs:[[st, 'Det är de två vanligaste tillsammans. Hur många fler är det än de två ovanligaste?'], [st + sm, 'Det är alla tillsammans. Frågan gäller skillnaden.']] }); },
  saknadStapel(){ const u = pick(UNDERS), v = u.kat.map(() => rnd(1, 12)), i = rnd(0, 3), N = summa(v), ovr = N - v[i];
    return numQ({ prompt:`${N} elever svarade på frågan ”${u.fraga}” Stapeln för ${u.kat[i]} har inte ritats än. Hur hög ska den vara?`, answer:v[i],
      figure:stapelSvg({ rubrik:u.rubrik, kat:u.kat, a:v, max:14, steg:2, axel:'Antal elever', dolj:i }),
      hints:['Hur många har svarat i de staplar som finns? Hur många fattas då?', `Läs av de andra staplarna: ${v.filter((_, x) => x !== i).join(' + ')} = ${ovr}. Räkna ${N} − ${ovr}.`],
      solution:`De andra staplarna blir ${ovr}. ${N} − ${ovr} = ${v[i]}. Stapeln för ${u.kat[i]} ska gå upp till ${v[i]}.`,
      wrongs:[[ovr, `Det är de andra staplarna tillsammans. Hur många fattas upp till ${N}?`]] }); },
  kanInteVeta(){ const u = pick(UNDERS); const v = olika(4, 2, 13);
    const [p, q] = shuffle([0, 1, 2, 3]).slice(0, 2), hi = v[p] > v[q] ? p : q, lo = hi === p ? q : p, N = summa(v);
    const svar = pick([`Klassen bredvid skulle svara likadant.`, `De som valde ${u.kat[lo]} tycker inte om ${u.kat[hi]}.`, `Nästa år väljer flest ${u.kat[hi]} igen.`]);
    return choiceQ({ instr:'Välj den mening som du INTE kan veta.', prompt:'Två meningar kan du se i diagrammet. Vilken mening kan du inte veta från diagrammet?',
      options:[svar, `Fler valde ${u.kat[hi]} än ${u.kat[lo]}.`, `${N} elever svarade.`], answer:svar,
      figure:stapelSvg({ rubrik:u.rubrik, kat:u.kat, a:v, max:14, steg:2, axel:'Antal elever' }),
      hints:['Kan du peka i diagrammet för varje mening?', `Diagrammet visar bara vad den här klassen svarade just nu. Lägg ihop staplarna: blir det ${N}?`],
      solution:`”Fler valde ${u.kat[hi]} än ${u.kat[lo]}” syns på staplarna. ${v.join(' + ')} = ${N}, så ${N} elever svarade. ”${svar.replace(/\.$/, '')}” säger diagrammet inget om.`,
      diagnose: () => 'Den meningen kan du faktiskt kontrollera i diagrammet. Pröva: läs av staplarna och räkna.' }); }
};

/* ---------- Del 3: Jämför två grupper (matematik-ak4-jamfor-tva-grupper) ---------- */
const J = {
  /* Spår 1 */
  lasGrupp(){ const { D, a, b } = dubbData(), i = rnd(0, 3), forsta = Math.random() < .5, g = forsta ? D.ga : D.gb, ans = forsta ? a[i] : b[i], annan = forsta ? b[i] : a[i];
    return numQ({ prompt:D.fr(D.kat[i], g), answer:ans, figure:dubbFig(D, a, b),
      hints:[`Vilken stapel hör till ${g}? Titta i teckenförklaringen under diagrammet.`, `${g} har ${forsta ? 'de fyllda' : 'de randiga'} staplarna. Hitta ${D.kat[i]} och läs av ${forsta ? 'den fyllda' : 'den randiga'} stapeln.`],
      solution:`${g} har ${forsta ? 'fyllda' : 'randiga'} staplar. ${cap(D.vid(D.kat[i]))} slutar den stapeln vid ${ans}.`,
      wrongs:[[annan, `Det är den andra gruppens stapel. Vilken stapel hör till ${g} enligt teckenförklaringen?`]] }); },
  vilkenGrupp(){ const { D, a, b } = dubbData(), i = rnd(0, 3); if (Math.random() < .25) b[i] = a[i]; else while (b[i] === a[i]) b[i] = rnd(1, 12);
    const svar = a[i] > b[i] ? D.ga : a[i] < b[i] ? D.gb : 'Lika många';
    return choiceQ({ instr:'Välj ett svar.', prompt:D.flest(D.kat[i]), options:[D.ga, D.gb, 'Lika många'], answer:svar, figure:dubbFig(D, a, b),
      hints:[`Titta ${D.vid(D.kat[i])}. Vilka två staplar står där?`, `Jämför den fyllda stapeln (${D.ga}) och den randiga (${D.gb}). Vilken är högst?`],
      solution:`${cap(D.kat[i])}: ${D.ga} ${a[i]} och ${D.gb} ${b[i]}. ${svar === 'Lika många' ? 'Staplarna är lika höga.' : `Flest hade ${svar}.`}`,
      diagnose: () => 'Inte riktigt. Använd teckenförklaringen. Vilken stapel hör till vilken grupp?' }); },
  skillnad(){ const { D, a, b } = dubbData(), i = rnd(0, 3); while (a[i] === b[i]) b[i] = rnd(1, 12);
    const aStor = a[i] > b[i], g = aStor ? D.ga : D.gb, h = aStor ? D.gb : D.ga, x = Math.max(a[i], b[i]), y = Math.min(a[i], b[i]), ans = x - y;
    return numQ({ prompt:D.fler(g, h, D.kat[i]), answer:ans, figure:dubbFig(D, a, b),
      hints:[`Läs av båda staplarna ${D.vid(D.kat[i])}. Vilket räknesätt visar hur många fler?`, `${g}: ${x}. ${h}: ${y}. Räkna ${x} − ${y}.`],
      solution:`${x} − ${y} = ${ans}.`,
      wrongs:[[x + y, 'Du lade ihop. ”Hur många fler” är skillnaden. Vilket räknesätt ger skillnaden?'], [x, `Det är ${g}s stapel. Hur många fler är det än ${h}?`]] }); },
  teckenforklaring(){ const { D, a, b } = dubbData(), forsta = Math.random() < .5, g = forsta ? D.ga : D.gb, svar = forsta ? 'Den fyllda stapeln' : 'Den randiga stapeln';
    return choiceQ({ instr:'Välj ett svar.', prompt:`I diagrammet står två staplar bredvid varandra. Vilken stapel visar ${g}?`, options:['Den fyllda stapeln', 'Den randiga stapeln', 'Den högsta stapeln'], answer:svar, figure:dubbFig(D, a, b),
      hints:['Var i diagrammet står det vilken stapel som är vilken grupp?', 'Titta i teckenförklaringen under diagrammet. Vilken ruta står bredvid ' + g + '?'],
      solution:`I teckenförklaringen står ${g} bredvid ${forsta ? 'den fyllda' : 'den randiga'} rutan. Därför visar ${forsta ? 'de fyllda' : 'de randiga'} staplarna ${g}.`,
      diagnose: () => 'Inte riktigt. Höjden säger hur många, inte vilken grupp. Titta i teckenförklaringen.' }); },

  /* Spår 2 */
  storstSkillnad(){ let D, a, b, d; do { ({ D, a, b } = dubbData()); d = a.map((x, i) => Math.abs(x - b[i])); } while (unikMax(d) < 0);
    const m = unikMax(d);
    return choiceQ({ instr:'Välj ett svar.', prompt:`Vid vilken stapelgrupp är skillnaden mellan ${D.ga} och ${D.gb} störst?`, options:D.kat.slice(), answer:D.kat[m], figure:dubbFig(D, a, b),
      hints:['Hur kan du se skillnaden mellan två staplar som står bredvid varandra?', 'Räkna ut skillnaden för varje par: den högre stapeln minus den lägre.'],
      solution:`Skillnaderna: ${D.kat.map((k, i) => `${k} ${d[i]}`).join(', ')}. Störst skillnad är det ${D.vid(D.kat[m])}.`,
      diagnose: () => 'Inte riktigt. Den högsta stapeln behöver inte ha störst skillnad. Räkna skillnaden i varje par.' }); },
  summaGrupp(){ const { D, a, b } = dubbData(), forsta = Math.random() < .5, g = forsta ? D.ga : D.gb, v = forsta ? a : b, ans = summa(v), w = forsta ? b : a;
    return numQ({ prompt:D.tot(g), answer:ans, figure:dubbFig(D, a, b),
      hints:[`Vilka staplar hör till ${g}? Hur många är de?`, `Läs av ${forsta ? 'de fyllda' : 'de randiga'} staplarna och lägg ihop: ${v.join(' + ')}.`],
      solution:`${v.join(' + ')} = ${ans}.`,
      wrongs:[[summa(w), `Det är den andra gruppen. Vilka staplar hör till ${g}?`], [ans + summa(w), `Det är båda grupperna. Hur många hör bara till ${g}?`]] }); },
  sagerInget(){ const D = DUBB[1], a = D.kat.map(() => rnd(2, 10)), b = D.kat.map(() => rnd(2, 10)), i = rnd(0, 3), forsta = Math.random() < .5;
    if (forsta) a[i] = 0; else b[i] = 0;
    const g = forsta ? D.ga : D.gb, ops = ['Det stämmer', 'Det stämmer inte', 'Diagrammet säger inget om det'];
    return choiceQ({ instr:'Välj ett svar.', prompt:`${pick(NAMN)} säger: ”Det finns inga ${PLD[D.kat[i]]} vid ${g}.” Vad kan du säga utifrån diagrammet?`, options:ops, answer:ops[2], figure:dubbFig(D, a, b),
      hints:['Vad visar diagrammet egentligen: hur många djur som bor där, eller hur många kameran filmade?', `Vid ${g} filmade kameran 0 ${PLD[D.kat[i]]}. Betyder det att det inte finns några där?`],
      solution:`Kameran vid ${g} filmade inga ${PLD[D.kat[i]]}. Men det kan ändå finnas ${PLD[D.kat[i]]} där som inte gick förbi kameran. Diagrammet säger inget om det.`,
      diagnose: () => 'Inte riktigt. Diagrammet visar vad kameran filmade. Visar det allt som finns på platsen?' }); },
  slutsats(){ let D, a, b, m; do { ({ D, a, b } = dubbData()); m = unikMax(a.map((x, i) => b[i] - x)); } while (m < 0 || b[m] <= a[m]);
    const k = D.kat[m], svar = D.mer(D.gb, D.ga, k, b[m] - a[m]);
    const varfor = D === DUBB[0] ? `Det regnar mer i ${D.gb} för att orten ligger högre.` : D === DUBB[1] ? `${cap(PLD[k])} tycker bättre om ${D.gb}.` : `Eleverna i ${D.gb} gillar ${k} för att det är godare där.`;
    return choiceQ({ instr:'Välj den slutsats som syns i diagrammet.', prompt:'Vilken slutsats kan du se i diagrammet?', options:[svar, varfor, D.mer(D.ga, D.gb, k, 0)], answer:svar, figure:dubbFig(D, a, b),
      hints:['En slutsats ska gå att peka på i diagrammet. Säger diagrammet varför något blev så?', `Läs av ${D.vid(k)}: ${D.ga} ${a[m]} och ${D.gb} ${b[m]}.`],
      solution:`${cap(D.vid(k))}: ${D.gb} ${b[m]} och ${D.ga} ${a[m]}. ${b[m]} − ${a[m]} = ${b[m] - a[m]}. Diagrammet säger hur många, men inte varför.`,
      diagnose: () => 'Inte riktigt. Kan du peka i diagrammet där det syns? Diagrammet säger inte varför.' }); },

  /* Spår 3 */
  perVecka(){ const D = DUBB[1], a = D.kat.map(() => rnd(1, 10)), b = D.kat.map(() => rnd(1, 6)*2), i = rnd(0, 3), k = D.kat[i], ans = b[i]/2;
    return numQ({ prompt:`Kameran ${D.ga} filmade i 7 dagar. Kameran ${D.gb} filmade i 14 dagar. Hur många ${PLD[k]} syntes vid ${D.gb} på 7 dagar, om det var lika många varje vecka?`, answer:ans,
      figure:stapelSvg({ rubrik:D.rubrik, kat:D.kat, a, b, max:12, axel:D.axel, ga:D.ga + ' (7 dagar)', gb:D.gb + ' (14 dagar)' }),
      hints:['Hur många veckor är 14 dagar?', `Vid ${D.gb} syntes ${b[i]} ${PLD[k]} på 14 dagar, alltså två veckor. Dela ${b[i]} med 2.`],
      solution:`${b[i]} ${PLD[k]} på 14 dagar. 14 dagar är 2 veckor. ${b[i]} / 2 = ${ans} på 7 dagar.`,
      wrongs:[[b[i], 'Det är för 14 dagar. Hur många blir det på hälften så lång tid?'], [b[i]*2, 'Ska det bli fler eller färre på kortare tid?']] }); },
  battrePlats(){ let D, a, b; do { ({ D, a, b } = dubbData(1, 11)); } while (summa(a) === summa(b));
    const st = summa(a) > summa(b) ? D.ga : D.gb, nm = pick(NAMN), sv = 'Nej, diagrammet visar hur många, inte varför';
    const pastaende = D === DUBB[0] ? `”Det regnar fler dagar i ${st}, alltså är ${st} en sämre plats att bo på.”` : D === DUBB[1] ? `”${st} har fler djur, alltså är ${st} en bättre plats för djur.”` : `”Fler i ${st} svarade, alltså tycker ${st} mer om frukt.”`;
    return choiceQ({ instr:'Välj ett svar.', prompt:`${nm} säger: ${pastaende} Stämmer det?`, options:[sv, `Ja, för ${st} har mest sammanlagt`, `Ja, för ${st} har den högsta stapeln`], answer:sv,
      figure:dubbFig(D, a, b),
      hints:['Vad kan diagrammet visa, och vad kan det inte visa?', `${st} har mest sammanlagt: ${summa(a)} mot ${summa(b)}. Men står det i diagrammet varför det blev så?`],
      solution:`${D.ga}: ${a.join(' + ')} = ${summa(a)}. ${D.gb}: ${b.join(' + ')} = ${summa(b)}. Det stämmer att ${st} har mest, men diagrammet säger inget om varför. Slutsatsen går längre än diagrammet.`,
      diagnose: () => 'Inte riktigt. Det du valde syns i diagrammet, men räcker det för att veta vad som är bättre? Vad säger diagrammet inte?' }); },
  skillnadAlla(){ let D, a, b; do { ({ D, a, b } = dubbData(1, 11)); } while (summa(a) === summa(b));
    const A = summa(a), B = summa(b), st = A > B ? D.ga : D.gb, sm = A > B ? D.gb : D.ga, ans = Math.abs(A - B);
    return numQ({ prompt:`Hur många fler ${D.enh} hade ${st} än ${sm} sammanlagt?`, answer:ans, figure:dubbFig(D, a, b),
      hints:['Hur mycket blir det för varje grupp om du lägger ihop alla dess staplar?', `${D.ga}: ${a.join(' + ')} = ${A}. ${D.gb}: ${b.join(' + ')} = ${B}. Räkna skillnaden.`],
      solution:`${D.ga}: ${A}. ${D.gb}: ${B}. ${Math.max(A, B)} − ${Math.min(A, B)} = ${ans}.`,
      wrongs:[[A + B, 'Det är båda grupperna tillsammans. Hur många fler hade den ena?'], [Math.max(A, B), `Det är vad ${st} hade. Hur många fler är det än ${sm}?`]] }); },
  hurOfta(){ let D, a, b, na; do { ({ D, a, b } = dubbData()); na = a.filter((x, i) => x > b[i]).length; } while (a.some((x, i) => x === b[i]) || na === 0 || na === a.length);
    const forsta = Math.random() < .5, g = forsta ? D.ga : D.gb, ans = D.kat.filter((_, i) => forsta ? a[i] > b[i] : b[i] > a[i]).length;
    return numQ({ prompt:`Vid hur många av de fyra stapelgrupperna har ${g} den högsta stapeln?`, answer:ans, figure:dubbFig(D, a, b),
      hints:[`Vilken stapel hör till ${g}? Jämför ett par i taget.`, `Gå igenom ${andList(D.kat)}. Gör ett streck varje gång ${forsta ? 'den fyllda' : 'den randiga'} stapeln är högst.`],
      solution:`${D.kat.map((k, i) => `${cap(k)}: ${D.ga} ${a[i]}, ${D.gb} ${b[i]}`).join('. ')}. ${g} är högst ${ans} ${ans === 1 ? 'gång' : 'gånger'}.`,
      wrongs:[[4 - ans, `Du räknade den andra gruppen. Vilken stapel hör till ${g}?`]] }); }
};

/* ---------- Del 4: Typvärdet (matematik-ak4-typvardet) ---------- */
/* Lista där m finns 3 gånger och andra tal högst en gång */
function typLista(lo, hi, ovriga){ const m = rnd(lo, hi), o = olika(ovriga, lo, hi + 3).filter(x => x !== m).slice(0, ovriga - 1); return { m, lista:[m, m, m, ...o] }; }
const TRAD = ['lönn', 'ek', 'björk', 'tall', 'gran', 'asp'];
const T = {
  /* Spår 1 */
  lista(){ const { m, lista } = typLista(1, 9, 5), s = lista.slice().sort((x, y) => x - y), mx = Math.max(...s);
    return numQ({ prompt:`Hitta typvärdet: ${s.join(', ')}`, answer:m,
      hints:['Vilket tal finns flest gånger?', 'Ringa in tal som är lika. Räkna hur många gånger varje tal finns.'],
      solution:`${m} finns 3 gånger. De andra talen finns bara en gång. Typvärdet är ${m}.`,
      wrongs:[[mx, 'Det är det största talet. Typvärdet är det tal som finns flest gånger. Vilket är det?'], [3, `3 är hur många gånger typvärdet finns. Vilket tal är det som finns 3 gånger?`]] }); },
  ord(){ const [m, x, y, z] = shuffle(TRAD), lista = shuffle([m, m, m, x, x, y, z]);
    return choiceQ({ instr:'Välj typvärdet.', prompt:`Eleverna skrev vilket träd de såg först på skolgården: ${lista.join(', ')}. Vilket är typvärdet?`, options:[m, x, y], answer:m,
      hints:['Kan ett typvärde vara ett ord? Vilket ord finns flest gånger?', 'Gör ett streck för varje ord. Vilket ord fick flest streck?'],
      solution:`${cap(m)} finns 3 gånger, ${x} 2 gånger och de andra 1 gång. Typvärdet är ${m}.`,
      diagnose: () => 'Inte riktigt. Räkna hur många gånger det ordet finns. Finns något ord fler gånger?' }); },
  diagram(){ const u = pick(UNDERS); let v; do { v = olika(4, 1, 10); } while (unikMax(v) < 0);
    const m = unikMax(v), x = pick([0, 1, 2, 3].filter(i => i !== m));
    return choiceQ({ instr:'Välj typvärdet.', prompt:`Klassen svarade på frågan ”${u.fraga}” Vilket är typvärdet?`, options:[u.kat[m], u.kat[x], String(v[m])], answer:u.kat[m],
      figure:stapelSvg({ rubrik:u.rubrik, kat:u.kat, a:v, max:10, axel:'Antal elever' }),
      hints:['Typvärdet är det svar som finns flest gånger. Hur syns det i ett diagram?', 'Leta efter den högsta stapeln. Typvärdet är namnet under den, inte talet.'],
      solution:`Stapeln för ${u.kat[m]} är högst: ${v[m]} elever. Typvärdet är ${u.kat[m]}. Talet ${v[m]} är frekvensen.`,
      diagnose: raw => raw === String(v[m]) ? `${v[m]} är hur många som valde. Vilket svar valde de?` : 'Inte riktigt. Vilken stapel är högst?' }); },
  hurMangaGanger(){ const m = rnd(2, 9), k = rnd(3, 4), o = olika(4, 1, 12).filter(x => x !== m).slice(0, 3), s = [...Array(k).fill(m), ...o].sort((x, y) => x - y);
    return numQ({ prompt:`Hitta typvärdet i listan: ${s.join(', ')}. Hur många gånger finns typvärdet?`, answer:k,
      hints:['Vilket tal finns flest gånger?', `Typvärdet är ${m}. Räkna hur många gånger ${m} står i listan.`],
      solution:`Typvärdet är ${m}. Det finns ${k} gånger.`,
      wrongs:[[m, `${m} är typvärdet. Hur många gånger står det i listan?`]] }); },

  /* Spår 2 */
  osorterad(){ const m = rnd(1, 12); let a; do { a = rnd(1, 12); } while (a === m); const o = olika(5, 1, 15).filter(x => x !== m && x !== a).slice(0, 3);
    const s = shuffle([m, m, m, a, a, ...o]);
    return numQ({ prompt:`Hitta typvärdet: ${s.join(', ')}`, answer:m,
      hints:['Talen står huller om buller. Hur kan du hålla ordning när du letar?', 'Skriv talen i ordning från minst till störst. Då hamnar lika tal bredvid varandra.'],
      solution:`I ordning: ${s.slice().sort((x, y) => x - y).join(', ')}. ${m} finns 3 gånger, ${a} finns 2 gånger. Typvärdet är ${m}.`,
      wrongs:[[a, `${a} finns 2 gånger. Finns något tal fler gånger?`], [Math.max(...s), 'Det är det största talet. Vilket tal finns flest gånger?']] }); },
  tvaEllerInget(){ const typ = rnd(0, 2), INGET = 'Det finns inget typvärde'; let s, svar, ops;
    if (typ === 0) { const [a, b, ...o] = olika(6, 1, 12); s = [a, a, b, b, o[0], o[1]]; svar = `${Math.min(a, b)} och ${Math.max(a, b)}`; ops = [svar, `${a}`, INGET]; }
    else if (typ === 1) { s = olika(6, 1, 15); svar = INGET; ops = [INGET, `${Math.max(...s)}`, `${Math.min(...s)}`]; }
    else { const [m, x, ...o] = olika(5, 1, 12); s = [m, m, x, o[0], o[1], o[2]]; svar = `${m}`; ops = [svar, `${m} och ${x}`, INGET]; }
    s = s.sort((x, y) => x - y);
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Vad är typvärdet: ${s.join(', ')}?`, options:ops, answer:svar,
      hints:['Hur många gånger finns varje tal?', 'Om två tal finns lika många gånger, och flest, finns det två typvärden. Om alla finns en gång finns det inget typvärde.'],
      solution:[`Två tal finns två gånger var: ${svar}. Det finns två typvärden.`, 'Alla tal finns bara en gång. Då finns det inget typvärde.', `Bara ${svar} finns två gånger. Typvärdet är ${svar}.`][typ],
      diagnose: () => 'Inte riktigt. Räkna hur många gånger varje tal finns. Finns flera tal lika många gånger?' }); },
  tabell(){ let f; do { f = [1, 2, 3, 4, 5].map(() => rnd(1, 8)); } while (unikMax(f) < 0); const m = unikMax(f) + 1, mf = f[m - 1];
    return numQ({ prompt:'Eleverna tänkte på ett tal från 1 till 5. Tabellen visar hur många som valde varje tal. Vilket är typvärdet?', answer:m,
      figure:tabellSvg(['Tal', 'Antal elever'], f.map((x, i) => [i + 1, x])),
      hints:['Vilken kolumn visar frekvensen, och vilken visar talet de valde?', `Leta efter den högsta frekvensen. Den är ${mf}. Vilket tal står på den raden?`],
      solution:`${mf === 1 ? "1 elev" : mf + " elever"} valde talet ${m}. Det är flest. Typvärdet är ${m}.`,
      wrongs:[[mf, `${mf} är hur många som valde. Vilket tal valde de?`]] }); },
  sagerMest(){ const sprid = shuffle([2, 3, 3, 3, 4, 5]), f = rnd(9, 11), rest = fordela(5, 20 - f), ms = rnd(0, 5), tat = [...rest]; tat.splice(ms, 0, f);
    while (tat.filter((x, i) => i !== ms).some(x => x > 3)) { const i = tat.findIndex((x, j) => j !== ms && x > 3), j = tat.findIndex((x, k) => k !== ms && x < 3); tat[i]--; tat[j]++; }
    const forstC = Math.random() < .5, c = forstC ? sprid : tat, d = forstC ? tat : sprid, svar = forstC ? '4D' : '4C';
    return choiceQ({ instr:'Välj ett svar.', prompt:'Två klasser med 20 elever var tänkte på ett tal från 1 till 6. I vilken klass säger typvärdet mest om vad klassen valde?', options:['4C', '4D', 'Lika mycket i båda'], answer:svar,
      figure:tabellSvg(['Tal', '4C', '4D'], c.map((x, i) => [i + 1, x, d[i]])),
      hints:['I vilken klass valde många samma tal?', 'Hitta typvärdet i varje klass. Hur många av de 20 valde det?'],
      solution:`I ${svar} valde ${f} av 20 samma tal. Då säger typvärdet mycket. I den andra klassen valde bara 5 av 20 typvärdet, och svaren är utspridda.`,
      diagnose: () => 'Inte riktigt. Jämför hur många som valde typvärdet i varje klass. Ju fler, desto mer säger det.' }); },

  /* Spår 3 */
  moa(){ const N = pick([20, 24, 25, 30]), ratt = Math.random() < .3, k = ratt ? rnd(Math.floor(N/2) + 1, Math.floor(N/2) + 3) : rnd(5, Math.floor(N/2) - 2), t = rnd(3, 9), nm = pick(NAMN);
    const ja = `Ja, ${k} av ${N} är mer än hälften`, nej = `Nej, ${k} av ${N} är inte mer än hälften`, svar = ratt ? ja : nej;
    return choiceQ({ instr:'Välj ett svar.', prompt:`En klass har ${N} elever. Alla tänkte på ett tal. Talet ${t} fick flest röster: ${k} röster. ${nm} säger: ”De flesta i klassen valde ${t}.” Har ${nm} rätt?`, options:[svar, ratt ? nej : ja, 'Det går inte att veta'], answer:svar,
      hints:['Vad betyder ”de flesta”? Hur många är hälften av klassen?', `Hälften av ${N} är ${N/2}. Är ${k} fler än ${N/2}?`],
      solution: ratt ? `${k} av ${N} är mer än hälften (${N/2}). Då valde de flesta ${t}.` : `${t} är typvärdet, men bara ${k} av ${N} valde det. ${N - k} valde något annat. De flesta valde alltså inte ${t}.`,
      diagnose: () => `Inte riktigt. Typvärdet är det vanligaste värdet, men det betyder inte alltid att de flesta valde det. Jämför ${k} med hälften av ${N}.` }); },
  laggTill(){ const m = rnd(2, 9); let t; do { t = rnd(1, 9); } while (t === m); const y = rnd(3, 4), x = rnd(1, 2), o = olika(4, 1, 12).filter(z => z !== m && z !== t).slice(0, 2);
    const s = [...Array(y).fill(m), ...Array(x).fill(t), ...o].sort((p, q) => p - q), ans = y - x + 1;
    return numQ({ prompt:`Listan är: ${s.join(', ')}. Du får lägga till tal. Hur många ${t}:or måste du lägga till, som minst, för att ${t} ska bli det enda typvärdet?`, answer:ans,
      hints:[`Hur många gånger finns typvärdet nu? Hur många gånger finns ${t}?`, `${m} finns ${y} gånger och ${t} finns ${x} ${x === 1 ? 'gång' : 'gånger'}. ${t} måste finnas fler gånger än ${m}.`],
      solution:`${m} finns ${y} gånger. ${t} måste finnas ${y + 1} gånger för att vara det enda typvärdet. ${y + 1} − ${x} = ${ans}.`,
      wrongs:[[y - x, `Då finns ${t} och ${m} lika många gånger. Blir ${t} då det enda typvärdet?`], [y + 1, `Så många gånger ska ${t} finnas. Hur många finns redan?`]] }); },
  hittaFelet(){ const m = rnd(2, 10), mx = rnd(14, 20), o = olika(5, 1, 13).filter(x => x !== m).slice(0, 3), s = shuffle([m, m, m, mx, ...o]), nm = pick(NAMN);
    return numQ({ prompt:`${nm} säger att typvärdet i listan ${s.join(', ')} är ${mx}, eftersom det är det största talet. Vad är rätt typvärde?`, answer:m,
      hints:[`Vad betyder typvärde? Har det med största talet att göra?`, 'Typvärdet är det tal som finns flest gånger. Skriv talen i ordning och leta efter lika tal.'],
      solution:`I ordning: ${s.slice().sort((x, y) => x - y).join(', ')}. ${m} finns 3 gånger. Typvärdet är ${m}. ${mx} är det största talet, men det finns bara en gång.`,
      wrongs:[[mx, `Det är ${nm}s svar. ${mx} är störst, men hur många gånger finns det?`]] }); },
  mycketLite(){ const [a, b, c, ...r] = olika(12, 1, 20);
    const A = [a, a, a, a, a, r[0], r[1], r[2]].sort((x, y) => x - y), B = [b, b, r[3], r[4], r[5], r[6], r[7], r[8]].sort((x, y) => x - y), C = [c, c, c, r[0], r[3], r[5], r[7], r[8]].sort((x, y) => x - y);
    const svar = A.join(', ');
    return choiceQ({ instr:'Välj en lista.', prompt:'Varje lista har 8 tal. I vilken lista säger typvärdet mest om talen?', options:[svar, B.join(', '), C.join(', ')], answer:svar,
      hints:['När säger typvärdet mycket: när många har samma värde, eller när talen är utspridda?', 'Hitta typvärdet i varje lista. Hur många av de 8 talen är typvärdet?'],
      solution:`I listan ${svar} är 5 av 8 tal ${a}. Då säger typvärdet mycket. I de andra listorna är typvärdet bara 2 eller 3 av 8 tal.`,
      diagnose: () => 'Inte riktigt. Räkna hur många gånger typvärdet finns i listan du valde. Finns det en lista där fler tal är lika?' }); }
};

/* ---------- Del 5: Säkert, möjligt eller omöjligt? (matematik-ak4-chans) ---------- */
const SMO = ['säkert', 'möjligt', 'omöjligt'];
const TARN = { 'säkert':['få ett tal från 1 till 6', 'få ett tal som är mindre än 7'], 'möjligt':['få en sexa', 'få en etta', 'få ett jämnt tal', 'få en trea'], 'omöjligt':['få en sjua', 'få en nolla', 'få ett tal som är större än 6'] };
const VARDAG = { 'säkert':['det blir måndag efter söndag', 'det blir onsdag efter tisdag', 'mars kommer direkt efter februari'],
  'omöjligt':['en vecka har åtta dagar', 'ett år har 13 månader', 'det blir fredag direkt efter måndag'],
  'möjligt':['ett mynt landar med krona upp när du kastar det', 'nästa bil som kör förbi skolan är röd', 'det regnar i morgon'] };
const SKALA_TARN = [['få en sjua', 'få en nolla'], ['få en etta', 'få en sexa', 'få en trea'], ['få ett jämnt tal', 'få ett udda tal', 'få 4, 5 eller 6'], ['få mer än 1', 'få ett tal som inte är en sexa', 'få 1, 2, 3, 4 eller 5'], ['få ett tal från 1 till 6', 'få ett tal som är mindre än 7']];
const skalaFor = (g, T) => g === 0 ? 0 : g === T ? 4 : g*2 < T ? 1 : g*2 === T ? 2 : 3;
const C = {
  /* Spår 1 */
  pase(){ const typ = pick(SMO), sort = Math.random() < .5 ? 'grön' : 'randig'; let g, r;
    if (typ === 'säkert') { g = sort === 'grön' ? rnd(4, 8) : 0; r = sort === 'grön' ? 0 : rnd(4, 8); }
    else if (typ === 'omöjligt') { g = sort === 'grön' ? 0 : rnd(4, 8); r = sort === 'grön' ? rnd(4, 8) : 0; }
    else { g = rnd(1, 7); r = rnd(1, 7); }
    return choiceQ({ instr:'Välj ett svar.', prompt:`Påsen har ${kulTxt(g, r)}. Du drar en kula utan att titta. Är det säkert, möjligt eller omöjligt att dra en ${sort} kula?`, options:SMO.slice(), answer:typ,
      figure:paseSvg(g, r),
      hints:[`Finns det några ${sort === 'grön' ? 'gröna' : 'randiga'} kulor i påsen? Finns det några andra?`, 'Om det bara finns en sort är det säkert att få den. Om sorten inte finns är det omöjligt. Finns båda sorterna är det möjligt.'],
      solution:{ 'säkert':`Alla kulor är ${sort === 'grön' ? 'gröna' : 'randiga'}. Det är säkert.`, 'omöjligt':`Det finns inga ${sort === 'grön' ? 'gröna' : 'randiga'} kulor. Det är omöjligt.`, 'möjligt':'Det finns kulor av båda sorterna. Det kan hända, men inte säkert. Det är möjligt.' }[typ],
      diagnose: () => 'Inte riktigt. Titta i påsen. Vilka kulor finns det, och hur många av varje?' }); },
  tarning(){ const typ = pick(SMO), e = pick(TARN[typ]);
    return choiceQ({ instr:'Välj ett svar.', prompt:`Du slår en vanlig tärning med talen 1 till 6. Är det säkert, möjligt eller omöjligt att ${e}?`, options:SMO.slice(), answer:typ,
      hints:['Vilka tal kan tärningen visa?', 'Tärningen visar 1, 2, 3, 4, 5 eller 6. Händer det alltid, ibland eller aldrig?'],
      solution:{ 'säkert':`Alla tal på tärningen passar. Det händer alltid. Det är säkert att ${e}.`, 'möjligt':`Några av talen passar, men inte alla. Det kan hända. Det är möjligt att ${e}.`, 'omöjligt':`Inget tal på tärningen passar. Det kan aldrig hända. Det är omöjligt att ${e}.` }[typ],
      diagnose: () => 'Inte riktigt. Tänk på talen 1 till 6. Passar alla, några eller inga av dem?' }); },
  vilkenSort(){ let g = rnd(1, 9), r = rnd(1, 9); if (Math.random() < .25) r = g; else while (r === g) r = rnd(1, 9);
    const ops = ['Grön', 'Randig', 'Lika stor chans för båda'], svar = g > r ? ops[0] : g < r ? ops[1] : ops[2];
    return choiceQ({ instr:'Välj ett svar.', prompt:'Du drar en kula ur påsen utan att titta. Vilken sorts kula är det störst chans att dra?', options:ops, answer:svar,
      figure:paseSvg(g, r),
      hints:['Hur många gröna och hur många randiga kulor finns det?', 'Ju fler kulor av en sort, desto större chans att dra den.'],
      solution:`Det finns ${gr(g)} och ${ra(r)}. ${g === r ? 'Lika många, så chansen är lika stor.' : `Det finns flest ${g > r ? 'gröna' : 'randiga'}, så chansen är störst för ${g > r ? 'grön' : 'randig'}.`}`,
      diagnose: () => 'Inte riktigt. Räkna kulorna av varje sort. Vilken sort är det flest av?' }); },
  vardag(){ const typ = pick(SMO), e = pick(VARDAG[typ]);
    return choiceQ({ instr:'Välj ett svar.', prompt:`Är det säkert, möjligt eller omöjligt att ${e}?`, options:SMO.slice(), answer:typ,
      hints:['Händer det alltid, ibland eller aldrig?', 'Säkert: det händer alltid. Möjligt: det kan hända. Omöjligt: det kan aldrig hända.'],
      solution:{ 'säkert':'Det händer alltid. Därför är det säkert.', 'möjligt':'Det kan hända, men vi kan inte veta säkert. Därför är det möjligt.', 'omöjligt':'Det kan aldrig hända. Därför är det omöjligt.' }[typ],
      diagnose: () => 'Inte riktigt. Tänk efter: kan det någon gång bli på ett annat sätt?' }); },

  /* Spår 2 */
  skalaPase(){ const T = pick([6, 8, 10]), g = pick([0, rnd(1, T/2 - 1), T/2, rnd(T/2 + 1, T - 1), T]), r = T - g, pos = skalaFor(g, T);
    return choiceQ({ instr:'Välj ett ord från chansskalan.', prompt:'Var på chansskalan hamnar det att dra en grön kula ur påsen?', options:SKALA.slice(), answer:SKALA[pos],
      figure:paseSvg(g, r),
      hints:['Hur många av kulorna är gröna? Är det fler eller färre än hälften?', `Påsen har ${T} kulor. Hälften av ${T} är ${T/2}. Det finns ${gr(g)}.`],
      solution:[`Det finns inga gröna kulor. Det är omöjligt.`, `${g} av ${T} är färre än hälften. Det är inte troligt.`, `${g} av ${T} är precis hälften. Det är lika stor chans för grön och randig.`, `${g} av ${T} är fler än hälften. Det är troligt.`, 'Alla kulor är gröna. Det är säkert.'][pos],
      diagnose: () => 'Inte riktigt. Jämför antalet gröna med hälften av alla kulor.' }); },
  skalaTarning(){ const pos = rnd(0, 4), svar = pick(SKALA_TARN[pos]), andra = shuffle([0, 1, 2, 3, 4].filter(p => p !== pos)).slice(0, 2).map(p => pick(SKALA_TARN[p]));
    return choiceQ({ instr:'Välj en händelse.', prompt:'Du slår en vanlig tärning. Pricken på chansskalan visar hur stor chansen är. Vilken händelse passar vid pricken?', options:[svar, ...andra], answer:svar,
      figure:skalaSvg(pos),
      hints:[`Pricken står vid ”${SKALA[pos]}”. Hur många av tärningens sex tal passar då?`, 'Räkna för varje händelse: hur många av talen 1 till 6 passar? 0 är omöjligt, 1–2 inte troligt, 3 lika stor chans, 4–5 troligt, 6 säkert.'],
      solution:`Att ${svar} passar vid ”${SKALA[pos]}”.`,
      diagnose: () => 'Inte riktigt. Räkna hur många av talen 1 till 6 som passar händelsen du valde.' }); },
  byggPase(){ const mal = pick(['troligt', 'lika', 'inte troligt', 'omöjligt']);
    const P = { 'troligt':[[6, 2], [5, 3], [7, 1]], 'lika':[[4, 4]], 'inte troligt':[[2, 6], [3, 5], [1, 7]], 'omöjligt':[[0, 8]] };
    const s = pick(P[mal]), andra = shuffle(Object.keys(P).filter(k => k !== mal)).slice(0, 2).map(k => pick(P[k])), txt = p => `${gr(p[0])} och ${ra(p[1])}`;
    const krav = mal === 'lika' ? 'lika stor chans att dra en grön som en randig kula' : `${mal} att dra en grön kula`;
    return choiceQ({ instr:'Välj en påse.', prompt:`Det ska vara ${krav}. Vilken påse med 8 kulor passar?`, options:[txt(s), ...andra.map(txt)], answer:txt(s),
      hints:['Hur många är hälften av 8? Ska de gröna vara fler, lika många eller färre?', { 'troligt':'Troligt: fler än hälften ska vara gröna.', 'lika':'Lika stor chans: hälften gröna och hälften randiga.', 'inte troligt':'Inte troligt: färre än hälften ska vara gröna, men inte noll.', 'omöjligt':'Omöjligt: det får inte finnas någon grön kula.' }[mal]],
      solution:`${txt(s)}: ${{ 'troligt':'fler än hälften är gröna, så det är troligt.', 'lika':'hälften är gröna och hälften randiga.', 'inte troligt':'färre än hälften är gröna, så det är inte troligt.', 'omöjligt':'det finns inga gröna, så det är omöjligt.' }[mal]}`,
      diagnose: () => 'Inte riktigt. Hälften av 8 är 4. Jämför antalet gröna i påsen med 4.' }); },
  lika(){ const g = rnd(3, 9), r = rnd(0, g - 2), ans = g - r;
    return numQ({ prompt:`En påse har ${kulTxt(g, r)}. Hur många randiga kulor ska du lägga i påsen för att det ska bli lika stor chans att dra grön och randig?`, answer:ans,
      figure:paseSvg(g, r),
      hints:['När är chansen lika stor för två sorter?', `Det ska bli lika många randiga som gröna, alltså ${g}.${r ? ` Det finns redan ${r}.` : ''}`],
      solution:`Lika stor chans betyder lika många av varje sort. ${g} gröna behöver ${g} randiga.${r ? ` Det finns ${r}, så ${g} − ${r} = ${ans}.` : ''}`,
      wrongs: r ? [[g, `Då blir det ${g + r} randiga. Hur många randiga finns redan?`], [g + r, 'Ska det bli lika många av varje sort?']] : [[g*2, 'Då blir det fler randiga än gröna. Hur många ska det vara av varje sort?']] }); },

  /* Spår 3 */
  vilkenPase(){ const V = [
      [2, 3, 4, 8, 'A', 'I påse {1} finns det bara lite fler randiga än gröna. I påse {2} finns det dubbelt så många randiga som gröna. Chansen för grön är större i påse {1}.'],
      [3, 1, 6, 2, '=', 'Påse {2} är som två påsar {1}: dubbelt så många gröna och dubbelt så många randiga. Chansen är lika stor.'],
      [1, 1, 3, 5, 'A', 'I påse {1} är hälften gröna. I påse {2} är färre än hälften gröna. Chansen är större i påse {1}.'],
      [2, 2, 5, 3, 'B', 'I påse {1} är hälften gröna. I påse {2} är fler än hälften gröna. Chansen är större i påse {2}.'],
      [1, 3, 2, 6, '=', 'Påse {2} har dubbelt så många av båda sorterna. Chansen är lika stor.'],
      [3, 3, 4, 6, 'A', 'I påse {1} är hälften gröna. I påse {2} är färre än hälften gröna. Chansen är större i påse {1}.'],
      [4, 2, 5, 5, 'A', 'I påse {1} är fler än hälften gröna. I påse {2} är precis hälften gröna. Chansen är större i påse {1}.'],
      [3, 5, 4, 4, 'B', 'I påse {1} är färre än hälften gröna. I påse {2} är hälften gröna. Chansen är större i påse {2}.']];
    const [g1, r1, g2, r2, s, f] = pick(V), byt = Math.random() < .5, n1 = byt ? 'B' : 'A', n2 = byt ? 'A' : 'B';
    const [ga, ra, gb, rb] = byt ? [g2, r2, g1, r1] : [g1, r1, g2, r2];
    const ops = ['Påse A', 'Påse B', 'Lika stor chans i båda'], svar = s === '=' ? ops[2] : `Påse ${s === 'A' ? n1 : n2}`;
    return choiceQ({ instr:'Välj ett svar.', prompt:'Du vill dra en grön kula. Vilken påse ska du välja?', options:ops, answer:svar, figure:tvaPasar(ga, ra, gb, rb),
      hints:['Räcker det att titta på vilken påse som har flest gröna? Vad betyder de randiga?', 'Jämför de gröna med alla kulor i varje påse. Är de gröna fler än, färre än eller precis hälften?'],
      solution:`Påse A: ${gr(ga)} av ${ga + ra}. Påse B: ${gr(gb)} av ${gb + rb}. ${f.replace(/\{1\}/g, n1).replace(/\{2\}/g, n2)}`,
      diagnose: () => 'Inte riktigt. Flest gröna är inte alltid störst chans. Hur många randiga finns det i varje påse?' }); },
  tarningMinns(){ const nm = pick(NAMN), n = rnd(4, 8), tal = pick(['sexa', 'etta', 'fyra']), sv = 'Nej, tärningen minns inte. Chansen är lika stor varje gång.';
    return choiceQ({ instr:'Välj ett svar.', prompt:`${nm} har slagit en tärning ${n} gånger utan att få en ${tal}. ${nm} säger: ”Nu måste det bli en ${tal}.” Har ${nm} rätt?`,
      options:[sv, `Ja, efter ${n} slag är det dags för en ${tal}.`, `Ja, det blir säkert en ${tal} inom två slag.`], answer:sv,
      hints:['Vet tärningen vad den visade förra gången?', `Hur många av tärningens sex sidor är en ${tal}, varje gång du slår?`],
      solution:`Varje slag är nytt. Tärningen har en ${tal} av sex sidor varje gång, hur många slag det än har gått. Det är möjligt att få en ${tal}, men inte säkert.`,
      diagnose: () => 'Inte riktigt. Ändras tärningen av de slag som redan är gjorda? Vad är chansen vid nästa slag?' }); },
  rattvist(){ const [a, b] = shuffle(NAMN).slice(0, 2), T = pick([6, 8, 10, 12]), g = rnd(1, T - 1), r = T - g;
    const ops = ['Ja, båda har lika stor chans', `Nej, ${a} har större chans`, `Nej, ${b} har större chans`], svar = g === r ? ops[0] : g > r ? ops[1] : ops[2];
    return choiceQ({ instr:'Välj ett svar.', prompt:`${a} och ${b} spelar ett spel. De drar en kula ur påsen. Blir den grön vinner ${a}. Blir den randig vinner ${b}. Är spelet rättvist?`, options:ops, answer:svar,
      figure:paseSvg(g, r),
      hints:['När är ett spel rättvist?', `Ett spel är rättvist om båda har lika stor chans. Det finns ${gr(g)} och ${ra(r)}.`],
      solution: g === r ? `${cap(gr(g))} och ${ra(r)}. Lika många, så båda har lika stor chans. Spelet är rättvist.` : `${cap(gr(g))} och ${ra(r)}. ${g > r ? a : b} har fler kulor som ger vinst och större chans. Spelet är inte rättvist.`,
      diagnose: () => 'Inte riktigt. Räkna kulorna som ger vinst för var och en. Är de lika många?' }); },
  andraPasen(){ let g, r; do { g = rnd(1, 10); r = rnd(1, 10); } while (Math.abs(g - r) < 2 || g + r > 14);
    const fler = g > r ? 'gröna' : 'randiga', farre = g > r ? 'randiga' : 'gröna', ta = Math.random() < .5, d = Math.abs(g - r);
    const fraga = ta ? `Du får bara ta bort ${fler} kulor. Hur många måste du ta bort för att det ska bli lika stor chans för grön och randig?` : `Du får bara lägga till ${farre} kulor. Hur många måste du lägga till för att det ska bli lika stor chans för grön och randig?`;
    return numQ({ prompt:`En påse har ${kulTxt(g, r)}. ${fraga}`, answer:d, figure:paseSvg(g, r),
      hints:['När är chansen lika stor för grön och randig?', `Det ska bli lika många av varje. Skillnaden nu är ${Math.max(g, r)} − ${Math.min(g, r)}.`],
      solution:`${Math.max(g, r)} − ${Math.min(g, r)} = ${d}. ${ta ? `Tar du bort ${d} ${fler}` : `Lägger du till ${d} ${farre}`} blir det ${ta ? Math.min(g, r) : Math.max(g, r)} av varje.`,
      wrongs:[[Math.max(g, r), 'Det är alla kulor av en sort. Hur många fler är det än av den andra sorten?'], [g + r, 'Det är alla kulor. Hur stor är skillnaden mellan sorterna?']] }); }
};

/* ---------- Del 6: Slumpförsök (matematik-ak4-slumpforsok) ---------- */
const MUGG = ['på sidan', 'stående', 'upp och ner'];
const P = {
  /* Spår 1 */
  bricka(){ const N = pick([10, 20, 30, 40, 60, 100]), svar = `Ungefär ${N/2}`;
    return choiceQ({ instr:'Välj ett svar.', prompt:`En bricka har en röd och en gul sida. Du kastar brickan ${N} gånger. Ungefär hur många gånger blir det röd sida upp?`, options:[svar, `Ungefär ${N}`, `Ungefär ${N/10}`], answer:svar,
      hints:['Hur många sidor har brickan? Är chansen lika stor för båda?', `Röd och gul har lika stor chans. Det blir ungefär hälften av ${N}.`],
      solution:`Brickan har två sidor med lika stor chans. Hälften av ${N} är ${N/2}. Det blir ungefär ${N/2}, inte exakt.`,
      diagnose: () => 'Inte riktigt. Kan brickan landa med röd sida upp varje gång? Hur stor del av kasten blir röda ungefär?' }); },
  snurraHalva(){ const N = pick([20, 40, 60, 80, 100]), svar = `Ungefär ${N/2}`;
    return choiceQ({ instr:'Välj ett svar.', prompt:`Du snurrar snurran ${N} gånger. Ungefär hur många gånger stannar pilen på grönt?`, options:[svar, `Ungefär ${N/4}`, `Ungefär ${N}`], answer:svar,
      figure:snurraSvg(SNURRA_HALV),
      hints:['Hur stor del av snurran är grön?', `Halva snurran är grön. Hur mycket är hälften av ${N}?`],
      solution:`Halva snurran är grön. Hälften av ${N} är ${N/2}. Det blir ungefär ${N/2} gånger.`,
      diagnose: () => 'Inte riktigt. Titta på snurran. Hur stor del av den är grön?' }); },
  skillnadTrodde(){ const nm = pick(NAMN); let t, a, i; do { t = fordela(3, 20); a = fordela(3, 20); i = rnd(0, 2); } while (t[i] === a[i]);
    const ans = Math.abs(t[i] - a[i]);
    return numQ({ prompt:`${nm} släppte en mugg 20 gånger. Först skrev ${nm} ner sin gissning. Hur stor är skillnaden mellan det ${nm} trodde och resultatet för ”${MUGG[i]}”?`, answer:ans,
      figure:tabellSvg(['Muggen landar', 'Jag tror', 'Antal'], MUGG.map((m, j) => [m, t[j], a[j]])),
      hints:[`Hitta raden ”${MUGG[i]}”. Vilka två tal ska du jämföra?`, `${nm} trodde ${t[i]} och det blev ${a[i]}. Räkna det större talet minus det mindre.`],
      solution:`Trodde ${t[i]}, blev ${a[i]}. ${Math.max(t[i], a[i])} − ${Math.min(t[i], a[i])} = ${ans}.`,
      wrongs:[[t[i] + a[i], 'Du lade ihop. Skillnaden får du med vilket räknesätt?'], [a[i], 'Det är resultatet. Hur stor är skillnaden mot det som ' + nm + ' trodde?']] }); },
  kanViVeta(){ const sak = pick([['kastar brickan med en röd och en gul sida', 'röd sida upp'], ['slår en tärning', 'en sexa'], ['snurrar en snurra som är halvt grön', 'grönt']]), sv = 'Nej, det avgörs av slumpen';
    return choiceQ({ instr:'Välj ett svar.', prompt:`Du ${sak[0]}. Kan du veta säkert vad nästa försök blir?`, options:[sv, `Ja, det blir ${sak[1]}`, 'Ja, det blir samma som förra gången'], answer:sv,
      hints:['Kan nästa försök bli på mer än ett sätt?', 'När flera saker kan hända, och ingen styr vad det blir, är det slump.'],
      solution:'Nästa försök kan bli på flera sätt. Vi kan säga vad som är troligt, men inte veta säkert vad ett enda försök blir.',
      diagnose: () => 'Inte riktigt. Kan resultatet bli något annat än det du valde?' }); },

  /* Spår 2 */
  snurraFjardedel(){ const N = pick([40, 80, 100, 200]), del = pick(['randigt', 'prickigt', 'grönt']), x = del === 'grönt' ? N/2 : N/4, adj = del.replace(/t$/, '');
    const ops = [`Ungefär ${N/4}`, `Ungefär ${N/2}`, `Ungefär ${N}`], svar = `Ungefär ${x}`;
    return choiceQ({ instr:'Välj ett svar.', prompt:`Du snurrar snurran ${N} gånger. Ungefär hur många gånger stannar pilen på ${del}?`, options:ops, answer:svar,
      figure:snurraSvg(SNURRA_TRE),
      hints:[`Hur stor del av snurran är ${adj}?`, del === 'grönt' ? `Halva snurran är grön. Ta hälften av ${N}.` : `En fjärdedel av snurran är ${adj}. Ta hälften av ${N}, och sedan hälften igen.`],
      solution: del === 'grönt' ? `Halva snurran är grön. Hälften av ${N} är ${N/2}.` : `En fjärdedel är ${adj}. Hälften av ${N} är ${N/2}, och hälften av ${N/2} är ${N/4}.`,
      diagnose: () => `Inte riktigt. Titta på snurran. Hur stor del av den är ${adj}: hälften eller en fjärdedel?` }); },
  palitligt(){ const K = pick([200, 300, 400]), p = pick([10, 20]), sv = `Hela klassens ${K} kast`;
    return choiceQ({ instr:'Välj ett svar.', prompt:'Klassen vill veta hur stor chansen är att en kapsyl landar med öppningen upp. Vilket resultat ger bäst bild av chansen?', options:[sv, `Ett pars ${p} kast`, 'Ett enda kast'], answer:sv,
      hints:['Vad händer med resultatet när man gör försöket fler gånger?', 'Ett enda kast kan bli vad som helst. Med många försök blir resultatet mer pålitligt.'],
      solution:`${K} kast är flest försök. Ju fler försök, desto mer pålitligt blir resultatet.`,
      diagnose: () => 'Inte riktigt. Kan slumpen ge ett konstigt resultat när man bara gör några få kast?' }); },
  forFaSnurr(){ const nm = pick(NAMN), n = pick([6, 8, 10]), g = rnd(1, 2), p = rnd(0, 1), r = n - g - p, sv = 'Nej, det går inte att säga efter så få snurr';
    return choiceQ({ instr:'Välj ett svar.', prompt:`${nm} snurrade snurran ${n} gånger och fick grönt ${ggr(g)}, randigt ${ggr(r)} och ${p ? `prickigt ${ggr(p)}` : 'aldrig prickigt'}. ${nm} säger: ”Snurran är fel gjord.” Har ${nm} rätt?`,
      options:[sv, `Ja, grönt borde komma precis ${n/2} gånger`, 'Ja, randigt kom flest gånger'], answer:sv, figure:snurraSvg(SNURRA_TRE),
      hints:[`Är ${n} snurr många eller få försök?`, 'Med få försök kan slumpen ge nästan vad som helst. Hur kan man få ett mer pålitligt resultat?'],
      solution:`${n} snurr är för få för att säga något säkert. Slumpen kan ge så här. ${nm} behöver snurra många fler gånger.`,
      diagnose: () => 'Inte riktigt. Slumpen ger sällan precis det man väntar sig. Räcker så få snurr för att avgöra?' }); },
  narmastTrodde(){ const nm = pick(NAMN); let t, a, d; do { t = fordela(3, 20); a = fordela(3, 20); d = t.map((x, i) => Math.abs(x - a[i])); } while (unikMin(d) < 0);
    const m = unikMin(d);
    return choiceQ({ instr:'Välj ett svar.', prompt:`${nm} släppte en mugg 20 gånger. Vid vilket sätt att landa låg ${nm}s gissning närmast resultatet?`, options:MUGG.slice(), answer:MUGG[m],
      figure:tabellSvg(['Muggen landar', 'Jag tror', 'Antal'], MUGG.map((x, j) => [x, t[j], a[j]])),
      hints:['Hur stor är skillnaden mellan gissning och resultat på varje rad?', 'Räkna det större talet minus det mindre på varje rad. Den minsta skillnaden är närmast.'],
      solution:`Skillnaderna: ${MUGG.map((x, j) => `${x} ${d[j]}`).join(', ')}. Minst skillnad är det för ”${MUGG[m]}”.`,
      diagnose: () => 'Inte riktigt. Räkna skillnaden mellan Jag tror och Antal på varje rad. Vilken är minst?' }); },

  /* Spår 3 */
  storaForsok(){ const ok = Math.random() < .4, g = ok ? rnd(94, 106) : rnd(55, 72), rr = Math.round((200 - g)/2) + rnd(-6, 6), p = 200 - g - rr;
    const ja = 'Ja, resultatet är ungefär som snurran', nej = 'Nej, grönt borde bli ungefär 100 gånger', svar = ok ? ja : nej;
    return choiceQ({ instr:'Välj ett svar.', prompt:`En grupp snurrade en snurra 200 gånger och fick grönt ${g}, randigt ${rr} och prickigt ${p} gånger. Tror du att deras snurra ser ut som den på bilden?`, options:[ja, nej, 'Det går inte att säga något efter 200 snurr'], answer:svar,
      figure:snurraSvg(SNURRA_TRE),
      hints:['Om snurran ser ut som på bilden: ungefär hur många gröna borde det bli på 200 snurr?', 'Halva snurran är grön: ungefär 100. En fjärdedel randig och en fjärdedel prickig: ungefär 50 var. Är resultatet nära det?'],
      solution: ok ? `Man väntar sig ungefär 100 grönt, 50 randigt och 50 prickigt. ${g}, ${rr} och ${p} är nära det. Snurran är nog som på bilden.` : `Man väntar sig ungefär 100 grönt. ${g} är långt ifrån det, och 200 snurr är många försök. Snurran är nog inte som på bilden.`,
      diagnose: () => '200 snurr är många försök. Jämför resultatet med vad snurran borde ge: ungefär 100, 50 och 50.' }); },
  ingenRakning(){ const sak = pick(['en mugg', 'en kapsyl', 'en tändsticksask', 'en sko']), sv = 'Göra försöket många gånger och räkna';
    return choiceQ({ instr:'Välj ett svar.', prompt:`För en bricka med två sidor kan man säga i förväg att chansen för röd är 1 av 2. Hur kan man ta reda på chansen att ${sak} landar på sidan?`,
      options:[sv, 'Räkna hur många sidor den har', 'Göra ett enda försök'], answer:sv,
      hints:[`Har ${sak} sidor som är lika stora och lika sannolika, som brickan?`, 'När chansen inte går att räkna ut i förväg kan man göra många försök och se hur ofta det händer.'],
      solution:`Sidorna på ${sak} är inte lika, så chansen går inte att räkna ut i förväg. Man kan göra många försök och räkna hur ofta den landar på sidan.`,
      diagnose: () => 'Inte riktigt. Är alla sätt att landa lika troliga? Hur kan man ta reda på chansen ändå?' }); },
  forutsaga(){ const nm = pick(NAMN), k = rnd(3, 17), sak = pick(['muggen', 'kapsylen', 'tändsticksasken']), ans = k*5;
    return numQ({ prompt:`${nm} släppte ${sak} 20 gånger. Den landade på sidan ${k} gånger. Om det fortsätter på samma sätt, ungefär hur många gånger landar den på sidan om ${nm} släpper den 100 gånger?`, answer:ans,
      hints:['Hur många gånger fler försök är 100 än 20?', `100 är 5 gånger så mycket som 20. Räkna ${k} · 5.`],
      solution:`100 / 20 = 5. ${k} · 5 = ${ans}. Det blir ungefär ${ans} gånger, inte exakt.`,
      wrongs:[[k + 80, 'Du lade till 80. Om försöken blir 5 gånger fler, hur ändras antalet gånger på sidan?'], [k, `${k} är för 20 släpp. Hur många blir det på fler släpp?`]] }); },
  parMotKlass(){ const pa = pick([-1, 1])*rnd(3, 5), p = 10 + pa, K = pick([200, 300]), kd = pick([-1, 1])*rnd(1, 2), c = K/2 + kd;
    const ops = ['Klassens resultat', 'Parets resultat', 'De är lika nära'], svar = ops[0];
    return choiceQ({ instr:'Välj ett svar.', prompt:`Ett par kastade brickan 20 gånger och fick röd ${p} gånger. Hela klassen kastade ${K} gånger och fick röd ${c} gånger. Vilket resultat ligger närmast hälften röda?`, options:ops, answer:svar,
      hints:[`Hur mycket är hälften av 20, och hälften av ${K}?`, `Hälften av 20 är 10. Paret fick ${p}, ${Math.abs(pa)} ifrån. Hälften av ${K} är ${K/2}. Klassen fick ${c}, ${Math.abs(kd)} ifrån.`],
      solution:`Paret är ${Math.abs(pa)} ifrån 10 på bara 20 kast. Klassen är bara ${Math.abs(kd)} ifrån ${K/2} på ${K} kast. Klassens resultat ligger närmast hälften. Med många försök blir resultatet mer pålitligt.`,
      diagnose: () => 'Inte riktigt. Räkna ut hälften för båda. Hur långt ifrån hälften ligger varje resultat?' }); }
};

omrade({
  arskurs:4, amne:'matematik', omrade:'sannolikhet-och-statistik', namn:'Sannolikhet och statistik',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak4-frekvenstabell', spar:1, uppgift:F.lasStreck },
    { del:'matematik-ak4-stapeldiagram', spar:1, uppgift:S.lasStapel },
    { del:'matematik-ak4-jamfor-tva-grupper', spar:1, uppgift:J.skillnad },
    { del:'matematik-ak4-typvardet', spar:2, uppgift:T.osorterad },
    { del:'matematik-ak4-chans', spar:2, uppgift:C.skalaPase },
    { del:'matematik-ak4-slumpforsok', spar:3, uppgift:P.forutsaga },
    { del:'matematik-ak4-frekvenstabell', spar:3, uppgift:F.hittaFelet },
    { del:'matematik-ak4-jamfor-tva-grupper', spar:3, uppgift:J.skillnadAlla }
  ],
  delar:{
    'matematik-ak4-frekvenstabell':{
      titel:'Frekvenstabell',
      forklaring:[
        'När man har frågat eller räknat något får man [[data]]. I en [[frekvenstabell]] [[sammanställer|sammanställa]] man datan, så att den blir enkel att läsa.',
        'Varje värde står en gång, på en egen rad. [[Frekvensen|frekvens]] säger hur många gånger värdet finns i datan.',
        'Ta en sak i taget. Gör ett streck på rätt rad och stryk saken i listan. Det kallas [[streckräkning]]. Det femte strecket går snett över de fyra andra.',
        'Kontrollera till sist: blir frekvenserna tillsammans lika många som datan?'
      ],
      exempel:{ titel:'Exempel: sol, regn, sol, moln, sol, regn', steg:['Gör en rad för varje värde: sol, moln och regn.','Ta ett ord i taget. Gör ett streck och stryk ordet. Sol får 3 streck, moln 1 och regn 2.','Frekvensen för sol är 3, för moln 1 och för regn 2.','Kontrollera: 3 + 1 + 2 = 6. Listan har 6 ord. Det stämmer.'] },
      ord:{
        'data':'Det vi har räknat eller frågat om, till exempel svaren från klassen.',
        'frekvenstabell':'En tabell som visar varje värde och hur många gånger det finns.',
        'sammanställa':'Samla och ordna data, så att den blir enkel att läsa.',
        'frekvens':'Hur många gånger något finns i datan.',
        'streckräkning':'Att göra ett streck för varje sak man räknar. Var femte streck går snett över de fyra andra.'
      },
      antal:8,
      spar:{
        1:[F.lasStreck, F.raknaLista, F.tillsammans, F.flest],
        2:[F.raknaListaStor, F.fler, F.saknas, F.mal],
        3:[F.hittaFelet, F.malSammanlagt, F.grupper, F.vadSyns]
      }
    },
    'matematik-ak4-stapeldiagram':{
      titel:'Klassens undersökning',
      forklaring:[
        'I en [[undersökning]] ställer man samma fråga till många. Svaren skriver man i en [[tabell]], ofta med streck.',
        'Ett [[stapeldiagram]] visar datan som en bild. Ju högre [[stapel]], desto fler svar. Då kan man jämföra svaren snabbt.',
        'Ett diagram behöver en rubrik, namn under staplarna och en [[skala]] som börjar på noll.'
      ],
      exempel:{ titel:'Exempel: vinter 4, vår 6, sommar 11, höst 3', steg:['Skriv rubriken: Klassens favoritårstid.','Gör en skala från 0 till 12 och skriv namnen vinter, vår, sommar och höst under staplarna.','Rita varje stapel upp till rätt tal. Sommar går upp till 11, mitt emellan 10 och 12 om skalan går två steg i taget.','Nu syns det direkt: flest valde sommar.'] },
      ord:{
        'undersökning':'Att ta reda på något genom att fråga eller räkna.',
        'tabell':'Rader och kolumner där man skriver data.',
        'stapeldiagram':'Ett diagram där staplar visar hur många.',
        'stapel':'En rektangel i ett diagram. Höjden visar hur många.',
        'skala':'Talen längs sidan av diagrammet. Den ska börja på noll.'
      },
      antal:8,
      spar:{
        1:[S.lasStapel, S.flestStapel, S.skillnadStapel, S.vadSaknas],
        2:[S.lasSkala2, S.totalt, S.ritaStapel, S.slutsats],
        3:[S.skalanBorjar, S.tvaMotTva, S.saknadStapel, S.kanInteVeta]
      }
    },
    'matematik-ak4-jamfor-tva-grupper':{
      titel:'Jämför två grupper',
      forklaring:[
        'I ett diagram med [[dubbla staplar]] står två gruppers staplar bredvid varandra. Då kan man [[jämföra]] grupperna.',
        '[[Teckenförklaringen|teckenförklaring]] visar vilken stapel som hör till vilken grupp. Här är den ena gruppens staplar fyllda och den andras randiga.',
        'En [[slutsats]] ska gå att se i diagrammet. Diagrammet säger hur många, men inte varför det blev så.'
      ],
      exempel:{ titel:'Exempel: regndagar i maj', steg:['Kustby hade 6 regndagar i maj. Fjällby hade 10.','Teckenförklaringen visar att Kustby är fylld och Fjällby är randig.','10 − 6 = 4. Fjällby hade 4 fler regndagar.','Det är en slutsats som syns i diagrammet. Varför det regnade mer säger diagrammet inte.'] },
      ord:{
        'dubbla staplar':'Två staplar bredvid varandra, en för varje grupp.',
        'jämföra':'Titta på vad som är lika och olika, och hur stor skillnaden är.',
        'teckenförklaring':'Rutan som visar vilken stapel som är vilken grupp.',
        'slutsats':'Något man kan säga säkert utifrån diagrammet.'
      },
      antal:8,
      spar:{
        1:[J.lasGrupp, J.vilkenGrupp, J.skillnad, J.teckenforklaring],
        2:[J.storstSkillnad, J.summaGrupp, J.sagerInget, J.slutsats],
        3:[J.perVecka, J.battrePlats, J.skillnadAlla, J.hurOfta]
      }
    },
    'matematik-ak4-typvardet':{
      titel:'Typvärdet',
      forklaring:[
        '[[Typvärdet|typvärde]] är det värde som finns flest gånger i [[datan|data]]. Det är alltså värdet med högst [[frekvens]]. Det kan vara ett tal eller ett ord.',
        'Ibland finns det två typvärden. Om alla värden finns lika många gånger finns det inget typvärde.',
        'Typvärdet säger mycket när många har samma värde. Det säger lite när värdena är utspridda.'
      ],
      exempel:{ titel:'Exempel: 7, 2, 9, 2, 5, 2, 9', steg:['Skriv talen i ordning: 2, 2, 2, 5, 7, 9, 9.','2 finns 3 gånger, 9 finns 2 gånger, de andra 1 gång.','Typvärdet är 2, för det finns flest gånger.'] },
      ord:{
        'typvärde':'Det värde som finns flest gånger i datan.',
        'data':'Det vi har räknat eller frågat om, till exempel tal eller ord.',
        'frekvens':'Hur många gånger ett värde finns.'
      },
      antal:8,
      spar:{
        1:[T.lista, T.ord, T.diagram, T.hurMangaGanger],
        2:[T.osorterad, T.tvaEllerInget, T.tabell, T.sagerMest],
        3:[T.moa, T.laggTill, T.hittaFelet, T.mycketLite]
      }
    },
    'matematik-ak4-chans':{
      titel:'Säkert, möjligt eller omöjligt?',
      forklaring:[
        '[[Chans]] är hur troligt det är att något händer. Ett annat ord för chans är [[sannolikhet]].',
        'Något som alltid händer är [[säkert]]. Något som aldrig kan hända är [[omöjligt]]. Det som kan hända är [[möjligt]].',
        'På en [[chansskala]] står: omöjligt, inte troligt, lika stor chans, troligt och säkert.',
        'Chansen beror på hur det ser ut i påsen. Ju fler gröna kulor, desto större chans att dra en grön. Men vad nästa dragning blir avgörs av [[slumpen|slump]].'
      ],
      exempel:{ titel:'Exempel: en påse med 6 gröna och 2 randiga kulor', steg:['Det finns kulor av båda sorterna. Att dra en grön är möjligt, men inte säkert.','Hälften av 8 är 4. Det finns 6 gröna, alltså fler än hälften.','Att dra en grön kula är troligt.','Att dra en blå kula är omöjligt, för det finns inga blå.'] },
      ord:{
        'chans':'Hur troligt det är att något händer.',
        'sannolikhet':'Ett annat ord för chans.',
        'säkert':'Det händer alltid.',
        'omöjligt':'Det kan aldrig hända.',
        'möjligt':'Det kan hända, men inte säkert.',
        'chansskala':'En linje som går från omöjligt till säkert.',
        'slump':'När ingen kan styra eller veta vad det blir.'
      },
      antal:8,
      spar:{
        1:[C.pase, C.tarning, C.vilkenSort, C.vardag],
        2:[C.skalaPase, C.skalaTarning, C.byggPase, C.lika],
        3:[C.vilkenPase, C.tarningMinns, C.rattvist, C.andraPasen]
      },
      skriv:{
        uppgift:'Vera har slagit en tärning fem gånger utan att få en sexa. Hon säger: ”Nu måste det bli en sexa.” Skriv till Vera och förklara om hon har rätt.',
        checklista:['Har du skrivit om Vera har rätt eller inte?','Har du förklarat hur stor chansen för en sexa är vid varje slag?','Har du använt ett av orden säkert, möjligt eller omöjligt?','Har du skrivit hela meningar?'],
        exempel:'Du kan börja så här: ”Hej Vera! Tärningen minns inte …”',
        modell:{
          1:'Hej Vera! Du har inte rätt. Tärningen minns inte vad den visade förut. Det är möjligt att få en sexa, men inte säkert.',
          2:'Hej Vera! Du har inte rätt. Tärningen minns inte de fem slagen. Varje gång har den sex sidor, och en av dem är en sexa. Chansen är alltså lika stor vid nästa slag som vid det första. Det är möjligt att få en sexa, men inte säkert.',
          3:'Hej Vera! Det känns som att en sexa borde komma snart, men så är det inte. Varje slag är nytt, och tärningen har en sexa av sex sidor varje gång. Chansen är alltså lika stor vid nästa slag, hur många slag det än har gått. Det är möjligt att få en sexa, men inte säkert. Om du slår väldigt många gånger blir ungefär en sjättedel sexor, men det säger inget om just nästa slag.'
        }
      }
    },
    'matematik-ak4-slumpforsok':{
      titel:'Slumpförsök',
      forklaring:[
        'I ett [[slumpförsök]] gör man samma sak många gånger, till exempel kastar en bricka, och räknar vad som händer.',
        'Innan försöket kan man [[förutsäga]] vad man tror. Sedan jämför man med [[resultatet|resultat]].',
        'Ett enda kast kan bli vad som helst. Med [[många försök]] blir resultatet mer pålitligt. Ibland är många försök det enda sättet att ta reda på [[chansen|chans]].'
      ],
      exempel:{ titel:'Exempel: brickan med en röd och en gul sida', steg:['Jag förutsäger: på 20 kast blir det ungefär 10 röda.','Resultatet blev 13 röda och 7 gula.','Det blev inte exakt hälften. Det är slumpen.','Hela klassen kastade 300 gånger och fick 152 röda. Det är mycket nära hälften, för det var många försök.'] },
      ord:{
        'slumpförsök':'Ett försök där man inte kan veta vad det blir, till exempel att slå en tärning.',
        'förutsäga':'Säga vad man tror händer innan man gör det.',
        'resultat':'Det som hände i försöket.',
        'många försök':'Att göra samma försök om och om igen. Då blir resultatet mer pålitligt.',
        'chans':'Hur troligt det är att något händer.'
      },
      antal:8,
      spar:{
        1:[P.bricka, P.snurraHalva, P.skillnadTrodde, P.kanViVeta],
        2:[P.snurraFjardedel, P.palitligt, P.forFaSnurr, P.narmastTrodde],
        3:[P.storaForsok, P.ingenRakning, P.forutsaga, P.parMotKlass]
      }
    }
  }
});

})();
/* === SLUT: sannolikhet-och-statistik === */

/* === OMRÅDE: samband-och-forandring === */
/* ==========================================================
   ELEVGUIDEN – MATEMATIK ÅRSKURS 4
   Område: Samband och förändring (6 delar, som i Lektionsguiden).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje uppgift är en funktion som ger nya tal varje gång.
   ========================================================== */
(function(){

/* ---------- Hjälpfunktioner för figurer och text ---------- */
const P = (x, y) => `(${x}, ${y})`;
const NAMN = ['Amira','Elias','Noah','Sara','Liam','Hiba','Omar','Maja','Ali','Lo','Mira','Eva','Yusuf','Nora'];
const tvaNamn = () => shuffle(NAMN).slice(0, 2);
const iRuta = v => v >= 0 && v <= 10;

/* Tabell med två kolumner. Ett frågetecken visar talet som söks. */
function tabell(rub, rader){
  const W = 280, RH = 30, H = RH*(rader.length+1) + 4, cx = [70, 210];
  let s = `<rect x="2" y="2" width="${W-4}" height="${H-4}" fill="none" stroke="currentColor" stroke-width="2"/>`;
  s += `<line x1="140" y1="2" x2="140" y2="${H-2}" stroke="currentColor" stroke-width="1.5"/>`;
  for (let i = 1; i <= rader.length; i++) s += `<line x1="2" y1="${2+RH*i}" x2="${W-2}" y2="${2+RH*i}" stroke="currentColor" stroke-width="${i === 1 ? 2 : 1}"/>`;
  rub.forEach((t, j) => { s += `<text x="${cx[j]}" y="${2+RH*0.5+5}" text-anchor="middle" font-weight="bold">${esc(t)}</text>`; });
  rader.forEach((r, i) => r.forEach((v, j) => { s += `<text x="${cx[j]}" y="${2+RH*(i+1.5)+5}" text-anchor="middle"${String(v) === '?' ? ' font-weight="bold"' : ''}>${esc(v)}</text>`; }));
  const besk = rader.map(r => r.map(v => String(v) === '?' ? 'frågetecken' : v).join(' och ')).join('; ');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(`En tabell med kolumnerna ${rub[0]} och ${rub[1]}. Raderna: ${besk}.`)}">${s}</svg>`;
}

/* Koordinatsystem 0–10. punkter: [{x, y, namn}]. o.figurer: [{p:[[x,y],…], sluten:true|false}]. */
function koord(punkter = [], o = {}){
  const S = 21, L = 30, T = 18, N = 10, X = v => L + v*S, Y = v => T + (N - v)*S, W = L + N*S + 24, H = T + N*S + 30;
  let s = '';
  for (let i = 0; i <= N; i++) {
    const ax = i === 0;
    s += `<line x1="${X(i)}" y1="${Y(0)}" x2="${X(i)}" y2="${Y(N)}" stroke="currentColor" stroke-width="${ax ? 2 : 0.6}" stroke-opacity="${ax ? 1 : 0.8}"/>`;
    s += `<line x1="${X(0)}" y1="${Y(i)}" x2="${X(N)}" y2="${Y(i)}" stroke="currentColor" stroke-width="${ax ? 2 : 0.6}" stroke-opacity="${ax ? 1 : 0.8}"/>`;
    s += `<text x="${X(i)}" y="${Y(0)+16}" text-anchor="middle" font-size="11">${i}</text>`;
    if (i) s += `<text x="${X(0)-6}" y="${Y(i)+4}" text-anchor="end" font-size="11">${i}</text>`;
  }
  s += `<text x="${X(N)+8}" y="${Y(0)+4}" font-size="13" font-style="italic">x</text><text x="${X(0)+6}" y="${Y(N)-4}" font-size="13" font-style="italic">y</text>`;
  for (const f of (o.figurer || [])) {
    const pts = f.p.map(([a, b]) => `${X(a)},${Y(b)}`).join(' ');
    s += f.sluten === false ? `<polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="2"/>` : `<polygon points="${pts}" fill="none" stroke="currentColor" stroke-width="2"/>`;
  }
  for (const p of punkter) {
    s += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="5" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`;
    if (p.namn) s += `<text x="${X(p.x)+7}" y="${Y(p.y)-7}" font-size="13" font-weight="bold">${esc(p.namn)}</text>`;
  }
  const besk = punkter.length ? `. Punkter: ${andList(punkter.map(p => `${p.namn ? p.namn + ' ' : ''}i ${P(p.x, p.y)}`))}` : '';
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(`Ett koordinatsystem där x och y går från 0 till 10${besk}${o.besk ? '. ' + o.besk : ''}.`)}">${s}</svg>`;
}

/* Text för en förflyttning: 3 steg åt höger och 2 steg nedåt */
const riktX = d => d > 0 ? `${d} steg åt höger` : `${-d} steg åt vänster`;
const riktY = d => d > 0 ? `${d} steg uppåt` : `${-d} steg nedåt`;
const flyttText = (dx, dy) => [dx ? riktX(dx) : null, dy ? riktY(dy) : null].filter(Boolean).join(' och ');
const icke0 = (a, b) => { let v; do { v = rnd(a, b); } while (v === 0); return v; };

/* ---------- Del 1: Dubbelt så många (matematik-ak4-dubbelt-halften) ---------- */
const RECEPT = [
  { namn:'trolldeg', ingr:'vetemjöl' }, { namn:'trolldeg', ingr:'salt' }, { namn:'pannkakor', ingr:'mjölk' },
  { namn:'smoothie', ingr:'yoghurt' }, { namn:'bullar', ingr:'vetemjöl' }, { namn:'havregrynsgröt', ingr:'havregryn' }
];
const D = {
  /* Spår 1 */
  dubbla(){ const n=rnd(6,25), ans=2*n;
    return numQ({ prompt:`Vad är dubbelt så mycket som ${n}?`, answer:ans,
      hints:['Dubbelt betyder två gånger så mycket. Vilket räknesätt passar?',`Räkna ${n} · 2. Det är samma sak som ${n} + ${n}.`],
      solution:`Dubbelt av ${n} är ${n} · 2 = ${ans}.`,
      wrongs:[[n+2,`Du lade till 2. Dubbelt betyder två gånger så mycket. Vad blir ${n} + ${n}?`],[n/2,`Det är hälften. Ska svaret bli större eller mindre än ${n}?`]] }); },
  halvera(){ const n=2*rnd(4,25), ans=n/2;
    return numQ({ prompt:`Vad är hälften av ${n}?`, answer:ans,
      hints:['Hälften betyder att du delar i två lika delar. Vilket räknesätt passar?',`Räkna ${n} / 2. Vilket tal plus sig självt blir ${n}?`],
      solution:`Hälften av ${n} är ${n} / 2 = ${ans}.`,
      wrongs:[[n*2,`Det är dubbelt. Ska svaret bli större eller mindre än ${n}?`],[n-2,`Du drog bort 2. Hälften betyder delat med 2. Vad är ${n} / 2?`]] }); },
  receptDubbel(){ const r=pick(RECEPT), a=rnd(2,6), ans=2*a;
    return numQ({ prompt:`Ett recept på ${r.namn} för 1 sats har ${a} dl ${r.ingr}. Hur många dl ${r.ingr} behövs till 2 satser?`, answer:ans,
      hints:['2 satser är dubbelt så mycket som 1 sats. Vad gör du med varje sak?',`Allt blir gånger 2. Räkna ${a} · 2.`],
      solution:`2 satser är dubbelt så mycket. ${a} · 2 = ${ans} dl ${r.ingr}.`,
      wrongs:[[a+1,'Du lade till 1. Ska allt bli gånger 2 eller plus 1 när du gör dubbelt så mycket?'],[a+2,`Du lade till 2. Dubbelt av ${a} är ${a} + ${a}. Vad blir det?`]] }); },
  receptHalv(){ const r=pick(RECEPT), a=2*rnd(2,5), ans=a/2;
    return numQ({ prompt:`Ett recept på ${r.namn} för 1 sats har ${a} dl ${r.ingr}. Hur många dl ${r.ingr} behövs till en halv sats?`, answer:ans,
      hints:['En halv sats är hälften av 1 sats. Vad gör du med varje sak?',`Allt delas med 2. Räkna ${a} / 2.`],
      solution:`En halv sats är hälften. ${a} / 2 = ${ans} dl ${r.ingr}.`,
      wrongs:[[a*2,'Det är dubbelt så mycket. Blir en halv sats mer eller mindre än 1 sats?'],[a-1,`Du drog bort 1. Hälften betyder delat med 2. Vad är ${a} / 2?`]] }); },

  /* Spår 2 */
  satser(){ const r=pick(RECEPT), a=rnd(2,5), k=pick([3,4,5]), ans=a*k;
    return numQ({ prompt:`Ett recept på ${r.namn} för 1 sats har ${a} dl ${r.ingr}. Hur många dl ${r.ingr} behövs till ${k} satser?`, answer:ans,
      hints:['Hur mycket behöver varje sats? Hur många satser är det?',`Varje sats behöver ${a} dl. Räkna ${k} · ${a}.`],
      solution:`${k} satser är ${k} gånger så mycket. ${k} · ${a} = ${ans} dl ${r.ingr}.`,
      wrongs:[[a+k,`Du lade till ${k}. Varje sats behöver ${a} dl. Vad blir ${k} · ${a}?`],[a*2,`Det räcker till 2 satser. Hur mycket behöver ${k} satser?`]] }); },
  tabellLucka(){ const r=pick(RECEPT), a=rnd(2,6), t=rnd(0,1), v=2*a;
    const rader = t===0 ? [['2 satser', `${v} dl`], ['4 satser', '?']] : [['2 satser', `${v} dl`], ['1 sats', '?']];
    const ans = t===0 ? 2*v : a;
    return numQ({ prompt:`Tabellen visar hur mycket ${r.ingr} som behövs till ${r.namn}. Hur många dl ska stå där frågetecknet är?`, answer:ans,
      figure:tabell(['Satser', cap(r.ingr)], rader),
      hints:[t===0 ? 'Hur många gånger fler är 4 satser än 2 satser?' : 'Hur förhåller sig 1 sats till 2 satser?',
        t===0 ? `4 satser är dubbelt så mycket som 2 satser. Räkna ${v} · 2.` : `1 sats är hälften av 2 satser. Räkna ${v} / 2.`],
      solution: t===0 ? `4 satser är dubbelt så mycket som 2 satser: ${v} · 2 = ${ans} dl.` : `1 sats är hälften av 2 satser: ${v} / 2 = ${ans} dl.`,
      wrongs: t===0 ? [[v+2,'Du lade till 2. Ska det bli plus 2 eller gånger 2 när antalet satser blir dubbelt?']] : [[v*2,'Det är dubbelt. Blir 1 sats mer eller mindre än 2 satser?'],[v-1,`Du drog bort 1. 1 sats är hälften av 2 satser. Vad är ${v} / 2?`]] }); },
  problemHalv(){ const o=pick([['cyklar','hjul',2],['bilar','hjul',4],['pallar','ben',3],['stolar','ben',4],['trehjulingar','hjul',3]]);
    const n=2*rnd(2,6), tot=n*o[2], h=n/2, ans=tot/2;
    return numQ({ prompt:`${n} ${o[0]} har ${tot} ${o[1]} tillsammans. Hur många ${o[1]} har ${h} ${o[0]}?`, answer:ans,
      hints:[`Hur många ${o[0]} är ${h} jämfört med ${n}?`,`${h} är hälften av ${n}. Då blir det hälften så många ${o[1]}: ${tot} / 2.`],
      solution:`${h} ${o[0]} är hälften av ${n} ${o[0]}. ${tot} / 2 = ${ans} ${o[1]}.`,
      wrongs:[[tot*2,`Det blev dubbelt så många. Är ${h} ${o[0]} fler eller färre än ${n}?`],[tot-h,`Du drog bort ${h}. Hälften så många ${o[0]} ger hälften så många ${o[1]}. Vad är ${tot} / 2?`]] }); },
  dubbelDubbel(){ const p=rnd(6,15), ans=4*p;
    return numQ({ prompt:`En påse frön räcker till ${p} krukor. Hur många krukor räcker 4 påsar till?`, answer:ans,
      hints:['Hur många krukor räcker 2 påsar till? 4 påsar är dubbelt så många som 2.',`2 påsar räcker till ${2*p} krukor. Räkna ${2*p} · 2, eller 4 · ${p}.`],
      solution:`2 påsar: ${p} · 2 = ${2*p}. 4 påsar: ${2*p} · 2 = ${ans} krukor.`,
      wrongs:[[p+4,`Du lade till 4. Varje påse räcker till ${p} krukor. Vad blir 4 · ${p}?`],[2*p,`Det räcker 2 påsar till. 4 påsar är dubbelt så många. Vad blir ${2*p} · 2?`]] }); },

  /* Spår 3 */
  bakat(){ const [n1]=tvaNamn(), a=rnd(2,4), b=rnd(1,a-1), k=rnd(3,6), m=a*k, ans=b*k;
    return numQ({ prompt:`1 sats trolldeg: ${a} dl vetemjöl och ${b} dl salt. ${n1} använde ${m} dl vetemjöl. Hur många dl salt behövdes?`, answer:ans,
      hints:[`Hur många satser gjorde ${n1}? Hur många gånger ryms ${a} i ${m}?`,`${m} / ${a} = ${k} satser. Varje sats behöver ${b} dl salt.`],
      solution:`${m} / ${a} = ${k} satser. ${k} · ${b} = ${ans} dl salt.`,
      wrongs:[[k,'Det är antalet satser. Hur mycket salt behövs till varje sats?'],[m-(a-b),`Du räknade med skillnaden mellan mjöl och salt. Hur många satser gjorde ${n1}?`]] }); },
  arDubbelt(){ const ratt=pick(['Antal biobiljetter och vad biljetterna kostar','Antal hundar och antal tassar','Antal cyklar och antal hjul','Antal paket med 6 pennor och antal pennor']);
    const fel=shuffle(['Antal spelare i ett lag och hur lång matchen är','Antal sidor i en bok och hur gammal boken är','Hur många som tittar på en film och hur lång filmen är']).slice(0,2);
    return choiceQ({ instr:'Välj det samband som stämmer.', prompt:'I vilket samband blir det andra dubbelt så stort när det ena blir dubbelt så stort?', options:[ratt, ...fel], answer:ratt,
      hints:['Tänk dig att det ena blir dubbelt. Blir det andra alltid dubbelt då?','Pröva med tal. Om det ena går från 1 till 2, vad händer med det andra?'],
      solution:`${ratt}: blir det ena dubbelt, blir det andra också dubbelt. Det är ett proportionellt samband. I de andra hänger talen inte ihop på det sättet.`,
      diagnose: () => 'Inte riktigt. Blir det andra verkligen dubbelt så stort? Pröva med ett exempel.' }); },
  mangaSatser(){ const a=rnd(2,5), v=2*a, t=pick([6,8,10]), f=t/2, ans=t*a;
    return numQ({ prompt:`Till 2 satser trolldeg behövs ${v} dl vetemjöl. Hur många dl vetemjöl behövs till ${t} satser?`, answer:ans,
      hints:[`Du kan gå via 1 sats. Eller: hur många gånger fler än 2 satser är ${t} satser?`,`1 sats behöver ${v} / 2 = ${a} dl, så ${t} satser behöver ${t} · ${a}. Eller: ${t} satser är ${f} gånger 2 satser, alltså ${f} · ${v}.`],
      solution:`Sätt 1: ${v} / 2 = ${a} dl per sats, och ${t} · ${a} = ${ans} dl. Sätt 2: ${f} · ${v} = ${ans} dl.`,
      wrongs:[[v+(t-2),`Du lade till ${t-2}. Varje sats behöver ${a} dl. Hur många gånger fler än 2 satser är ${t} satser?`],[t*v,`Du tog ${t} gånger mjölet för 2 satser. Det räcker till ${2*t} satser. Hur mycket behöver 1 sats?`]] }); },
  hittaFelet(){ const [n1]=tvaNamn(), a=rnd(2,6), k=pick([3,4]), fel=a+k-1, ans=k*a;
    return numQ({ prompt:`Ett recept för 1 sats har ${a} dl mjölk. ${n1} ska göra ${k} satser och tänker: ”${k} satser är ${k-1} fler, så jag tar ${a} + ${k-1} = ${fel} dl.” Hur många dl behövs egentligen?`, answer:ans,
      hints:['Ska varje ny sats ha 1 dl till, eller lika mycket som den första?',`Varje sats behöver ${a} dl. Räkna ${k} · ${a}.`],
      solution:`Varje sats behöver ${a} dl. ${k} · ${a} = ${ans} dl. ${n1} lade till 1 dl per sats, men allt ska bli ${k} gånger så mycket.`,
      wrongs:[[fel,`Det är ${n1}s svar. Hur mycket mjölk behöver varje sats?`]] }); }
};

/* ---------- Del 2: Pris per styck (matematik-ak4-pris-per-styck) ---------- */
const SAKER = [
  { sg:'penna', pl:'pennor', min:3, max:9 }, { sg:'suddgummi', pl:'suddgummin', min:4, max:8 },
  { sg:'ballong', pl:'ballonger', min:2, max:6 }, { sg:'klistermärksark', pl:'klistermärksark', min:4, max:9 },
  { sg:'tygmärke', pl:'tygmärken', min:6, max:12 }, { sg:'skissblock', pl:'skissblock', min:8, max:15 },
  { sg:'målarbok', pl:'målarböcker', min:15, max:25 }, { sg:'pussel', pl:'pussel', min:18, max:25 }
];
const SMA = SAKER.filter(s => s.max <= 15), STORA = SAKER.filter(s => s.max >= 15);
const Pr = {
  /* Spår 1 */
  prisForFlera(){ const s=pick(SAKER), p=rnd(s.min,s.max), n=rnd(2,5), ans=n*p;
    return numQ({ prompt:`1 ${s.sg} kostar ${p} kr. Vad kostar ${n} ${s.pl}?`, answer:ans,
      hints:['Vad kostar varje sak? Hur många köper du?',`Räkna ${n} · ${p}.`],
      solution:`${n} · ${p} = ${ans} kr.`,
      wrongs:[[n+p,`Du lade ihop ${n} och ${p}. Varje ${s.sg} kostar ${p} kr. Vad blir ${n} · ${p}?`]] }); },
  prisPerStyck(){ const s=pick(SMA), n=rnd(2,5), p=rnd(s.min,Math.min(s.max,10)), T=n*p;
    return numQ({ prompt:`${n} ${s.pl} kostar ${T} kr tillsammans. Vad kostar 1 ${s.sg}?`, answer:p,
      hints:[`Priset ska delas lika på ${n} ${s.pl}. Vilket räknesätt passar?`,`Räkna ${T} / ${n}. Vilket tal gånger ${n} blir ${T}?`],
      solution:`${T} / ${n} = ${p}. 1 ${s.sg} kostar ${p} kr.`,
      wrongs:[[T-n,`Du drog bort ${n}. Priset ska delas lika på ${n} ${s.pl}. Vad är ${T} / ${n}?`],[T*n,'Det blev mer än hela priset. Kostar en sak mer eller mindre än alla tillsammans?']] }); },
  valjRakning(){ const s=pick(SMA), n=rnd(2,6), p=rnd(s.min,s.max), T=n*p;
    return choiceQ({ instr:'Välj räkningen.', prompt:`${n} ${s.pl} kostar ${T} kr. Vilken räkning ger priset för 1 ${s.sg}?`, options:[`${T} / ${n}`, `${T} · ${n}`, `${T} − ${n}`], answer:`${T} / ${n}`,
      hints:['Priset ska delas lika på alla saker. Vilket räknesätt delar lika?','Dela är tecknet /.'],
      solution:`${T} / ${n} = ${p}. 1 ${s.sg} kostar ${p} kr. Pris per styck får du med division.`,
      diagnose: () => 'Inte riktigt. Priset ska delas lika på alla saker. Vilket räknesätt delar lika?' }); },
  tabellEn(){ const s=pick(SMA), p=rnd(s.min,s.max), m=pick([3,4,5]), ans=m*p;
    return numQ({ prompt:`Tabellen visar vad ${s.pl} kostar. Vad kostar ${m} ${s.pl}?`, answer:ans,
      figure:tabell(['Antal','Pris'], [['1', `${p} kr`], ['2', `${2*p} kr`], [String(m), '?']]),
      hints:['Vad kostar 1? Hur många ska du köpa?',`1 kostar ${p} kr. Räkna ${m} · ${p}.`],
      solution:`${m} · ${p} = ${ans} kr.`,
      wrongs:[[2*p+1,'Du lade till 1 krona. Vad kostar varje sak?'],[m+p,`Du lade ihop ${m} och ${p}. Vad blir ${m} · ${p}?`]] }); },

  /* Spår 2 */
  viaEn(){ const s=pick(SMA), n=rnd(3,6), p=rnd(s.min,Math.min(s.max,12)), T=n*p, m=pick([2,3,4,5,7,8,9].filter(x=>x!==n)), ans=m*p;
    return numQ({ prompt:`${n} ${s.pl} kostar ${T} kr. Vad kostar ${m} ${s.pl}?`, answer:ans,
      hints:['Vad kostar 1 först?',`1 kostar ${T} / ${n} = ${p} kr. Räkna sedan ${m} · ${p}.`],
      solution:`Priset för 1: ${T} / ${n} = ${p} kr. Priset för ${m}: ${m} · ${p} = ${ans} kr.`,
      wrongs:[[T*m,`Du tog priset för ${n} gånger ${m}. Vad kostar 1 först?`],[T+m,`Du lade till ${m}. Vad kostar 1 ${s.sg}?`]] }); },
  kortDiv(){ const s=pick(STORA), n=rnd(3,6), p=rnd(12,25), T=n*p;
    return numQ({ prompt:`${n} ${s.pl} kostar ${T} kr. Vad kostar 1 ${s.sg}?`, answer:p,
      hints:['Vilket räknesätt ger priset för en?',`Räkna ${T} / ${n}. Börja med ${n} · 10 = ${n*10}. Hur mycket är kvar att dela?`],
      solution:`${T} / ${n} = ${p}. Kontroll: ${n} · ${p} = ${T}. 1 ${s.sg} kostar ${p} kr.`,
      wrongs:[[T-n,`Du drog bort ${n}. Priset ska delas lika. Vad är ${T} / ${n}?`]] }); },
  tabellBak(){ const s=pick(SMA), p=rnd(s.min,Math.min(s.max,12)), k=rnd(3,8), T=k*p;
    return numQ({ prompt:`Tabellen visar vad ${s.pl} kostar. Hur många ${s.pl} får du för ${T} kr?`, answer:k,
      figure:tabell(['Antal','Pris'], [['1', `${p} kr`], ['2', `${2*p} kr`], ['?', `${T} kr`]]),
      hints:[`Hur många gånger ryms ${p} kr i ${T} kr?`,`Räkna ${T} / ${p}.`],
      solution:`${T} / ${p} = ${k}. För ${T} kr får du ${k} ${s.pl}. Kontroll: ${k} · ${p} = ${T}.`,
      wrongs:[[p,`Det är priset för 1. Hur många gånger ryms ${p} i ${T}?`],[T-p,`Du drog bort priset för 1. Hur många gånger ryms ${p} i ${T}?`]] }); },
  pasar(){ const v=pick([['pärlor',10],['pärlor',20],['ballonger',10],['gummisnoddar',20]]), q=v[1], c=pick([10,15,20,25,30]), k=rnd(2,5), ans=c*k;
    return numQ({ prompt:`${cap(v[0])} säljs i påsar med ${q} st. En påse kostar ${c} kr. Du behöver ${q*k} ${v[0]}. Vad kostar det?`, answer:ans,
      hints:['Hur många påsar behöver du?',`${q*k} / ${q} = ${k} påsar. Räkna ${k} · ${c}.`],
      solution:`Du behöver ${q*k} / ${q} = ${k} påsar. ${k} · ${c} = ${ans} kr.`,
      wrongs:[[q*k,`Det är antalet ${v[0]}. Hur många påsar behövs?`],[c+k,`Du lade ihop. Hur många påsar behövs, och vad kostar de?`]] }); },

  /* Spår 3 */
  tvaVagar(){ const s=pick(SMA), h=rnd(2,4), n=2*h, m=3*h, p=rnd(s.min,Math.min(s.max,9)), T=n*p, ans=m*p;
    return numQ({ prompt:`${n} ${s.pl} kostar ${T} kr. Vad kostar ${m} ${s.pl}? Du kan räkna via priset för 1 eller via priset för ${h}.`, answer:ans,
      hints:[`Vad kostar ${h} ${s.pl}? Hur många gånger ${h} är ${m}?`,`${h} är hälften av ${n}: ${T} / 2 = ${T/2} kr. ${m} är 3 gånger ${h}: 3 · ${T/2}.`],
      solution:`Via ${h}: ${T} / 2 = ${T/2} kr och 3 · ${T/2} = ${ans} kr. Via 1: ${T} / ${n} = ${p} kr och ${m} · ${p} = ${ans} kr.`,
      wrongs:[[T+(m-n),`Du lade till ${m-n} kr. Vad kostar varje ${s.sg}?`],[T*3,`Du tog priset för ${n} gånger 3. Hur många gånger ${h} är ${m}?`]] }); },
  inteJamnt(){ const s=pick(SMA.filter(v => v.max <= 9)), n=pick([3,4,5,6]); let T; do { T=rnd(n*s.min, n*s.max); } while (T % n === 0);
    const k=rnd(2,4), m=n*k, ans=T*k;
    return numQ({ prompt:`${n} ${s.pl} kostar ${T} kr. Vad kostar ${m} ${s.pl}?`, answer:ans,
      hints:['Blir priset för 1 hela kronor? Finns det ett annat sätt?',`${m} ${s.pl} är ${k} paket med ${n}. Räkna ${k} · ${T}.`],
      solution:`${T} / ${n} blir inte hela kronor. Men ${m} är ${k} gånger ${n}. ${k} · ${T} = ${ans} kr.`,
      wrongs:[[m*Math.floor(T/n),`Priset för 1 blir inte hela kronor. Hur många gånger ${n} är ${m}?`],[T+m-n,`Du lade till. Hur många gånger ${n} är ${m}?`]] }); },
  budget(){ let p, B; do { p=rnd(35,49); B=pick([100,150,200,250,300]); } while (B % p === 0 || B < 2*p);
    const k=Math.floor(B/p), over=B-k*p;
    return numQ({ prompt:`En låda kritor kostar ${p} kr. Hur många lådor kan klassen köpa för ${B} kr?`, answer:k,
      hints:['Pröva: vad kostar 2 lådor, 3 lådor, 4 lådor …? När räcker pengarna inte längre?',`${k} lådor kostar ${k*p} kr. ${k+1} lådor kostar ${(k+1)*p} kr. Vilket räcker ${B} kr till?`],
      solution:`${k} · ${p} = ${k*p} kr. ${k+1} lådor skulle kosta ${(k+1)*p} kr, och det är mer än ${B} kr. Klassen kan köpa ${k} lådor, och ${over} kr blir över.`,
      wrongs:[[k+1,`Vad kostar ${k+1} lådor? Räcker ${B} kr till det?`],[over,`Det är pengarna som blir över. Hur många lådor fick plats?`]] }); },
  jamfor(){ let nA, nB, pA, pB;
    do { nA=rnd(2,6); nB=rnd(2,6); pA=rnd(3,12); pB=Math.random()<0.25 ? pA : rnd(3,12); } while (nA===nB);
    const TA=nA*pA, TB=nB*pB, ans = pA<pB ? 'Paket A' : pB<pA ? 'Paket B' : 'Lika i båda paketen';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Paket A: ${nA} pennor för ${TA} kr. Paket B: ${nB} pennor för ${TB} kr. I vilket paket kostar en penna minst?`, options:['Paket A','Paket B','Lika i båda paketen'], answer:ans,
      hints:['Vad kostar en penna i varje paket?',`Räkna ${TA} / ${nA} och ${TB} / ${nB}.`],
      solution:`Paket A: ${TA} / ${nA} = ${pA} kr per penna. Paket B: ${TB} / ${nB} = ${pB} kr per penna. ${ans === 'Lika i båda paketen' ? 'En penna kostar lika mycket i båda paketen.' : `En penna kostar minst i ${ans.replace('Paket','paket')}.`}`,
      diagnose: () => 'Inte riktigt. Det billigaste paketet är inte alltid billigast per penna. Vad kostar en penna i varje paket?' }); }
};

/* ---------- Del 3: In- och ut-maskinen (matematik-ak4-in-och-ut-maskinen) ---------- */
const IU = ['In','Ut'];
const olika = (n, a, b) => shuffle(Array.from({length:b-a+1}, (_, i) => a+i)).slice(0, n);
const M = {
  /* Spår 1 */
  plusRegel(){ const k=rnd(2,9), ins=olika(3,1,6).sort((x,y)=>x-y);
    return numQ({ prompt:'Maskinen lägger till samma tal varje gång. Vilket tal lägger den till?', answer:k,
      figure:tabell(IU, ins.map(x => [x, x+k])),
      hints:['Hur mycket större är ut-talet än in-talet på första raden?',`${ins[0]} + ? = ${ins[0]+k}. Kolla att samma tal passar på alla rader.`],
      solution:`${ins[0]} + ${k} = ${ins[0]+k}, ${ins[1]} + ${k} = ${ins[1]+k} och ${ins[2]} + ${k} = ${ins[2]+k}. Regeln är + ${k}.`,
      wrongs:[[ins[0]+k,'Det är ut-talet på första raden. Hur mycket har talet ökat?']] }); },
  gangerRegel(){ const m=rnd(2,5), ins=olika(3,2,6).sort((x,y)=>x-y);
    return numQ({ prompt:'Maskinen tar varje tal gånger samma tal. Vilket tal tar den gånger?', answer:m,
      figure:tabell(IU, ins.map(x => [x, x*m])),
      hints:[`${ins[0]} gånger vilket tal blir ${ins[0]*m}?`,`Pröva: ${ins[0]} · 2 = ${ins[0]*2}, ${ins[0]} · 3 = ${ins[0]*3}. Kolla sedan nästa rad.`],
      solution:`${ins.map(x => `${x} · ${m} = ${x*m}`).join(', ')}. Regeln är · ${m}.`,
      wrongs:[[ins[0]*m-ins[0],`Det passar som plus på första raden. Men maskinen tar gånger. Vad ska ${ins[0]} tas gånger för att bli ${ins[0]*m}?`]] }); },
  nastaUt(){ const k=rnd(3,10), ins=olika(3,1,6).sort((a,b)=>a-b), x=rnd(7,12), ans=x+k;
    return numQ({ prompt:`Maskinen gör samma sak med varje tal. Vilket tal kommer ut när du stoppar in ${x}?`, answer:ans,
      figure:tabell(IU, [...ins.map(v => [v, v+k]), [x, '?']]),
      hints:['Vad gör maskinen med talen? Titta på första raden och kolla nästa.',`Maskinen lägger till ${k}. Räkna ${x} + ${k}.`],
      solution:`Regeln är + ${k}. Den passar på alla rader. ${x} + ${k} = ${ans}.`,
      wrongs:[[x,'Det är talet du stoppar in. Vad gör maskinen med det?']] }); },
  valjRegel(){ const m=rnd(2,4), a=rnd(2,5), out1=a*m, k=out1-a, c=a+rnd(1,3), plus=Math.random()<0.5, out2 = plus ? c+k : c*m;
    const ratt = plus ? `+ ${k}` : `· ${m}`, annan = plus ? `· ${m}` : `+ ${k}`, tredje = plus ? `+ ${k+1}` : `· ${m+1}`;
    return choiceQ({ instr:'Välj regeln.', prompt:`${a} in ger ${out1} ut. ${c} in ger ${out2} ut. Vilken regel passar båda raderna?`, options:[ratt, annan, tredje], answer:ratt,
      figure:tabell(IU, [[a, out1], [c, out2]]),
      hints:['Pröva varje regel på båda raderna.',`Både · ${m} och + ${k} passar första raden. Pröva dem på ${c}: ${c} · ${m} = ${c*m} och ${c} + ${k} = ${c+k}.`],
      solution:`${a} ${ratt} = ${out1} och ${c} ${ratt} = ${out2}. Regeln ${ratt} passar båda raderna. En rad räcker inte för att hitta regeln.`,
      diagnose: () => 'Inte riktigt. Passar regeln du valde på båda raderna? Pröva den på den andra raden.' }); },

  /* Spår 2 */
  hittaOchAnvand(){ const plus=Math.random()<0.5, k=rnd(5,15), m=rnd(2,9), f = v => plus ? v+k : v*m, regel = plus ? `+ ${k}` : `· ${m}`;
    const ins=olika(3,1,9), x=rnd(10,12), ans=f(x);
    return numQ({ prompt:`Hitta maskinens regel. Vilket tal kommer ut när du stoppar in ${x}?`, answer:ans,
      figure:tabell(IU, [...ins.map(v => [v, f(v)]), [x, '?']]),
      hints:['Hitta regeln först. Pröva den på alla rader, inte bara den första.',`Regeln är ${regel}. Räkna ${x} ${regel}.`],
      solution:`Regeln ${regel} passar alla rader. ${x} ${regel} = ${ans}.`,
      wrongs: plus ? [[x*Math.round((ins[0]+k)/ins[0]),'Passar en gånger-regel på alla rader? Pröva igen.']] : [[x+(ins[0]*m-ins[0]),'Passar en plus-regel på alla rader? Pröva den på nästa rad.']] }); },
  bakPlus(){ const k=rnd(4,15), x=rnd(3,12), y=x+k;
    return numQ({ prompt:`Maskinen har regeln + ${k}. Det kom ut ${y}. Vilket tal stoppade vi in?`, answer:x,
      figure:tabell(IU, [['?', y]]),
      hints:['Räkna baklänges. Vilket räknesätt tar tillbaka plus?',`Räkna ${y} − ${k}. Kontrollera: blir svaret + ${k} lika med ${y}?`],
      solution:`${y} − ${k} = ${x}. Kontroll: ${x} + ${k} = ${y}.`,
      wrongs:[[y+k,`Du lade till ${k} igen. Vad tar tillbaka plus?`]] }); },
  storTal(){ const m=rnd(3,9); let x; do { x=rnd(12,29); } while (x % 10 === 0);
    const tio=Math.floor(x/10)*10, ent=x-tio, ans=x*m;
    return numQ({ prompt:`Maskinen har regeln · ${m}. Vad kommer ut om du stoppar in ${x}?`, answer:ans,
      hints:['Dela upp talet i tiotal och ental. Vad blir varje del gånger ' + m + '?',`${x} = ${tio} + ${ent}. ${tio} · ${m} = ${tio*m} och ${ent} · ${m} = ${ent*m}. Lägg ihop.`],
      solution:`${tio} · ${m} = ${tio*m}. ${ent} · ${m} = ${ent*m}. ${tio*m} + ${ent*m} = ${ans}.`,
      wrongs:[[x+m,'Regeln är gånger, inte plus. Vad blir ' + x + ' · ' + m + '?'],[tio*m+ent,`Du tog bara tiotalen gånger ${m}. Ska entalen också tas gånger ${m}?`]] }); },
  vemHarRatt(){ const [n1, n2]=tvaNamn(), a=rnd(2,4), m=rnd(3,8), out=a*m, k=out-a, c=a+rnd(1,2), fragaN1=Math.random()<0.5;
    const rN1=`${c} in ger ${c*m} ut`, rN2=`${c} in ger ${c+k} ut`, rFel=`${c} in ger ${c*m+2} ut`;
    return choiceQ({ instr:'Välj raden.', prompt:`${a} in ger ${out} ut. ${n1} säger att regeln är · ${m}. ${n2} säger att regeln är + ${k}. Vilken rad skulle visa att ${fragaN1 ? n1 : n2} har rätt?`, options:[rN1, rN2, rFel], answer: fragaN1 ? rN1 : rN2,
      hints:[`Vad kommer ut för ${c} med ${n1}s regel? Och med ${n2}s regel?`,`Med · ${m}: ${c} · ${m} = ${c*m}. Med + ${k}: ${c} + ${k} = ${c+k}.`],
      solution:`Båda reglerna passar första raden. Men ${c} · ${m} = ${c*m} och ${c} + ${k} = ${c+k}. Raden ”${fragaN1 ? rN1 : rN2}” passar bara ${fragaN1 ? n1 : n2}s regel.`,
      diagnose: () => 'Inte riktigt. Räkna ut vad som kommer ut med regeln. Stämmer det med raden du valde?' }); },

  /* Spår 3 */
  blandadOrdning(){ const plus=Math.random()<0.5, k=rnd(3,12), m=rnd(2,9), f = v => plus ? v+k : v*m, regel = plus ? `+ ${k}` : `· ${m}`;
    const ins=shuffle([0, ...olika(2,2,9)]), x=rnd(11,15), ans=f(x);
    return numQ({ prompt:`Raderna står i blandad ordning. Vilket tal kommer ut när du stoppar in ${x}?`, answer:ans,
      figure:tabell(IU, [...ins.map(v => [v, f(v)]), [x, '?']]),
      hints:['Titta på raden där 0 stoppas in. Vad säger den om regeln?',`0 in ger ${f(0)} ut. ${plus ? `Med gånger skulle 0 bli 0, så det är en plus-regel: ${regel}.` : `Med plus skulle 0 bli något annat än 0, så det är en gånger-regel: ${regel}.`} Räkna ${x} ${regel}.`],
      solution:`Regeln är ${regel}. Den passar alla rader. ${x} ${regel} = ${ans}.`,
      wrongs:[[plus ? x*k : x+m, plus ? 'Med en gånger-regel blir 0 alltid 0. Vad kom ut när 0 stoppades in?' : 'Med en plus-regel blir 0 inte 0. Vad kom ut när 0 stoppades in?']] }); },
  tillbakaRegel(){ const plus=Math.random()<0.5, n=rnd(3,9), regel = plus ? `+ ${n}` : `· ${n}`, start=rnd(2,6), ut = plus ? start+n : start*n;
    const opts = plus ? [`− ${n}`, `+ ${n}`, `/ ${n}`] : [`/ ${n}`, `· ${n}`, `− ${n}`];
    return choiceQ({ instr:'Välj regeln.', prompt:`En maskin har regeln ${regel}. Vilken regel har en maskin som tar tillbaka talet, så att du får det tal du började med?`, options:opts, answer:opts[0],
      hints:['Vilket räknesätt tar tillbaka plus? Vilket tar tillbaka gånger?',`Pröva med ett tal: ${start} ${regel} = ${ut}. Vilken regel gör ${ut} till ${start} igen?`],
      solution:`${start} ${regel} = ${ut}, och ${ut} ${opts[0]} = ${start}. ${plus ? 'Minus tar tillbaka plus.' : 'Delat tar tillbaka gånger.'}`,
      diagnose: () => `Inte riktigt. Pröva din regel på ${ut}. Får du tillbaka ${start}?` }); },
  sammaUt(){ const t0=rnd(1,3), m = t0===1 ? rnd(3,5) : rnd(2,5), k=t0*(m-1);
    const andra=shuffle([0,1,2,3,4,5].filter(v=>v!==t0)).slice(0,2), ex=andra[0];
    return choiceQ({ instr:'Välj in-talet.', prompt:`En maskin har regeln + ${k} eller regeln · ${m}. Vilket in-tal ger samma ut-tal med båda reglerna, så att du inte kan se vilken regel det är?`, options:[String(t0), ...andra.map(String)], answer:String(t0),
      hints:['Pröva varje tal med båda reglerna. När blir det samma?',`Pröva till exempel ${ex}: ${ex} + ${k} = ${ex+k} och ${ex} · ${m} = ${ex*m}. Blir det samma?`],
      solution:`${t0} + ${k} = ${t0+k} och ${t0} · ${m} = ${t0*m}. Båda ger ${t0*m}, så ${t0} visar inte vilken regel det är. Med de andra talen blir ut-talen olika.`,
      diagnose: () => 'Inte riktigt. Räkna ut talet med båda reglerna. Blev det samma tal?' }); },
  bakTabell(){ const m=rnd(3,9), ins=olika(2,1,5).sort((a,b)=>a-b), z=rnd(6,12), y=z*m;
    return numQ({ prompt:'Maskinen gör samma sak med varje tal. Vilket tal stoppades in på sista raden?', answer:z,
      figure:tabell(IU, [...ins.map(v => [v, v*m]), ['?', y]]),
      hints:['Hitta regeln först. Vilket räknesätt tar sedan tillbaka den?',`Regeln är · ${m}. Räkna baklänges: ${y} / ${m}.`],
      solution:`Regeln är · ${m}. Baklänges: ${y} / ${m} = ${z}. Kontroll: ${z} · ${m} = ${y}.`,
      wrongs:[[y-(ins[0]*m-ins[0]),'Du räknade som om regeln var plus. Passar plus på alla rader?'],[y*m,'Du tog gånger igen. Vilket räknesätt tar tillbaka gånger?']] }); }
};

/* ---------- Del 4: Skattkartan (matematik-ak4-koordinatsystem) ---------- */
const xyOlika = () => { let x, y; do { x=rnd(1,9); y=rnd(1,9); } while (x===y); return [x, y]; };
const K = {
  /* Spår 1 */
  lasA(){ const [x, y]=xyOlika(), y2 = y < 9 ? y+1 : y-1;
    return choiceQ({ instr:'Välj koordinaterna.', prompt:'Vilka koordinater har punkten A?', options:[P(x,y), P(y,x), P(x,y2)], answer:P(x,y),
      figure:koord([{x, y, namn:'A'}]),
      hints:['Börja på 0. Hur många steg åt höger går du till punkten?','Räkna steg åt höger. Räkna sedan steg uppåt. Skriv först x, sedan y.'],
      solution:`Från 0 går du ${x} steg åt höger och ${y} steg uppåt. A = ${P(x,y)}.`,
      diagnose: () => 'Inte riktigt. Först x, sedan y. Gick du åt höger först?' }); },
  stegFran0(){ const [x, y]=xyOlika(), hoger=Math.random()<0.5, ans = hoger ? x : y;
    return numQ({ prompt:`Du ska rita punkten ${P(x,y)}. Hur många steg ${hoger ? 'åt höger' : 'uppåt'} går du från 0?`, answer:ans,
      figure:koord([]),
      hints:['Vilket tal säger hur långt åt höger, det första eller det andra?',`Det första talet är x: åt höger. Det andra är y: uppåt. Titta på ${hoger ? 'det första' : 'det andra'} talet.`],
      solution:`I ${P(x,y)} är x = ${x} och y = ${y}. Du går ${x} steg åt höger och ${y} steg uppåt.`,
      wrongs:[[hoger ? y : x, `Det är ${hoger ? 'det andra talet, y. Det säger hur långt uppåt' : 'det första talet, x. Det säger hur långt åt höger'}. Vilket tal ska du titta på?`]] }); },
  vilkenPunkt(){ const [x, y]=xyOlika(); let x3, y3; do { x3=rnd(1,9); y3=rnd(1,9); } while ((x3===x && y3===y) || (x3===y && y3===x));
    const namn=shuffle(['A','B','C']), pts=[{x, y, namn:namn[0]}, {x:y, y:x, namn:namn[1]}, {x:x3, y:y3, namn:namn[2]}];
    return choiceQ({ instr:'Välj punkten.', prompt:`Vilken punkt har koordinaterna ${P(x,y)}?`, options:['A','B','C'], answer:namn[0],
      figure:koord(pts.sort((a,b)=>a.namn<b.namn?-1:1)),
      hints:['Börja på 0. Gå först åt höger, sedan uppåt.',`Gå ${x} steg åt höger och sedan ${y} steg uppåt. Vilken punkt står där?`],
      solution:`${P(x,y)}: ${x} steg åt höger och ${y} steg uppåt. Där står punkten ${namn[0]}. Punkten ${namn[1]} är ${P(y,x)}, där har talen bytt plats.`,
      diagnose: () => 'Inte riktigt. Först x, sedan y. Gick du åt höger först?' }); },
  paAxeln(){ const [x, y]=xyOlika(), xAxel=Math.random()<0.5;
    const ratt = xAxel ? P(x,0) : P(0,y);
    return choiceQ({ instr:'Välj punkten.', prompt:`Vilken punkt ligger på ${xAxel ? 'x-axeln' : 'y-axeln'}?`, options:[P(x,0), P(0,y), P(x,y)], answer:ratt,
      hints:[xAxel ? 'x-axeln är den liggande linjen längst ner. Hur långt uppåt är en punkt som ligger på den?' : 'y-axeln är den stående linjen längst till vänster. Hur långt åt höger är en punkt som ligger på den?',
        xAxel ? 'En punkt på x-axeln har gått 0 steg uppåt. Då är y = 0.' : 'En punkt på y-axeln har gått 0 steg åt höger. Då är x = 0.'],
      solution: xAxel ? `${P(x,0)} har y = 0. Den har inte gått uppåt alls, så den ligger på x-axeln.` : `${P(0,y)} har x = 0. Den har inte gått åt höger alls, så den ligger på y-axeln.`,
      diagnose: () => 'Inte riktigt. Vilket av talen måste vara 0 för att punkten ska ligga på axeln?' }); },

  /* Spår 2 */
  lasaFlera(){ let pts;
    do { pts=['A','B','C','D'].map(n => ({x:rnd(1,9), y:rnd(1,9), namn:n})); } while (new Set(pts.map(p=>p.x+','+p.y)).size < 4);
    const kand=pts.filter(p => p.x !== p.y); if (!kand.length) { pts[0].x = pts[0].y === 9 ? 1 : 9; kand.push(pts[0]); }
    const t=pick(kand), x2 = t.x < 9 ? t.x+1 : t.x-1;
    return choiceQ({ instr:'Välj koordinaterna.', prompt:`Vilka koordinater har punkten ${t.namn}?`, options:[P(t.x,t.y), P(t.y,t.x), P(x2,t.y)], answer:P(t.x,t.y),
      figure:koord(pts),
      hints:['Först x, sedan y. Hur många steg åt höger ligger punkten?',`Sätt fingret på ${t.namn}. Gå rakt ner till x-axeln och läs av. Gå sedan rakt åt vänster till y-axeln och läs av.`],
      solution:`${t.namn} ligger ${t.x} steg åt höger och ${t.y} steg uppåt. ${t.namn} = ${P(t.x,t.y)}.`,
      diagnose: () => 'Inte riktigt. Läs av noga och skriv först x, sedan y.' }); },
  hogst(){ let pts; const hojd=Math.random()<0.5;
    do { const xs=olika(3,1,9), ys=olika(3,1,9); pts=['A','B','C'].map((n,i) => ({x:xs[i], y:ys[i], namn:n})); }
    while (pts.reduce((a,b)=>b.y>a.y?b:a).namn === pts.reduce((a,b)=>b.x>a.x?b:a).namn);
    const t = hojd ? pts.reduce((a,b)=>b.y>a.y?b:a) : pts.reduce((a,b)=>b.x>a.x?b:a), txt = p => `${p.namn} ${P(p.x,p.y)}`;
    return choiceQ({ instr:'Välj punkten.', prompt:`Vilken punkt ligger ${hojd ? 'högst upp' : 'längst till höger'}: ${andList(pts.map(txt))}?`, options:pts.map(txt), answer:txt(t),
      hints:[`Vilket tal säger hur ${hojd ? 'högt upp' : 'långt åt höger'} en punkt ligger, det första eller det andra?`,`${hojd ? 'Det andra talet är y. Jämför y' : 'Det första talet är x. Jämför x'} för alla punkterna.`],
      solution:`${hojd ? 'Hur högt upp en punkt ligger visas av y, det andra talet' : 'Hur långt åt höger en punkt ligger visas av x, det första talet'}. ${t.namn} har störst ${hojd ? 'y' : 'x'}: ${hojd ? t.y : t.x}.`,
      diagnose: () => `Inte riktigt. Tittade du på rätt tal? ${hojd ? 'Uppåt är y, det andra talet.' : 'Åt höger är x, det första talet.'}` }); },
  hornRektangel(){ let a, b, c, d, opts;
    do { [a, c]=olika(2,1,9).sort((p,q)=>p-q); [b, d]=olika(2,1,9).sort((p,q)=>p-q); opts=[P(a,d), P(d,a), P(c,a)]; } while (new Set(opts).size < 3 || a===d);
    return choiceQ({ instr:'Välj koordinaterna.', prompt:`En rektangel har tre hörn i A ${P(a,b)}, B ${P(c,b)} och C ${P(c,d)}. Var ligger det fjärde hörnet D?`, options:opts, answer:P(a,d),
      figure:koord([{x:a,y:b,namn:'A'},{x:c,y:b,namn:'B'},{x:c,y:d,namn:'C'}], { figurer:[{p:[[a,b],[c,b],[c,d]], sluten:false}], besk:'A, B och C är förbundna med linjer' }),
      hints:['D ligger rakt ovanför A och lika högt som C. Vad betyder det för x och y?',`D har samma x som A (${a}) och samma y som C (${d}).`],
      solution:`D ligger rakt ovanför A, så x = ${a}. D ligger lika högt som C, så y = ${d}. D = ${P(a,d)}.`,
      diagnose: () => 'Inte riktigt. Vilket hörn har D samma x som? Och samma y som? Skriv först x, sedan y.' }); },
  avstand(){ let x1, x2; do { [x1, x2]=olika(2,0,10).sort((p,q)=>p-q); } while (x2-x1 < 2);
    const y=rnd(1,9), ans=x2-x1;
    return numQ({ prompt:`Punkterna A ${P(x1,y)} och B ${P(x2,y)} ligger lika högt. Hur många steg är det från A till B?`, answer:ans,
      figure:koord([{x:x1,y,namn:'A'},{x:x2,y,namn:'B'}]),
      hints:['Vilken koordinat är olika för A och B?',`x går från ${x1} till ${x2}. Räkna ${x2} − ${x1}, eller räkna rutorna.`],
      solution:`Punkterna har samma y. x går från ${x1} till ${x2}: ${x2} − ${x1} = ${ans} steg.`,
      wrongs:[[x1+x2,`Du lade ihop x-koordinaterna. Hur många steg är det från ${x1} till ${x2}?`],[y,'Det är y, hur högt punkterna ligger. Hur långt är det åt sidan mellan dem?']] }); },

  /* Spår 3 */
  paRad(){ const dubbel=Math.random()<0.5, c=rnd(1,4), f = x => dubbel ? 2*x : x+c;
    const t = dubbel ? pick([4,5]) : rnd(5,10-c), ans=f(t);
    return numQ({ prompt:`Punkterna ${P(1,f(1))}, ${P(2,f(2))} och ${P(3,f(3))} följer ett mönster. Vilken y-koordinat har punkten i mönstret när x är ${t}?`, answer:ans,
      hints:['Hur hänger y ihop med x i varje punkt? Jämför talen i varje parentes.', dubbel ? 'I varje punkt är y dubbelt så stort som x.' : `I varje punkt är y ${c} mer än x.`],
      solution: dubbel ? `y är alltid dubbelt så stort som x. När x är ${t} blir y = 2 · ${t} = ${ans}. Punkten är ${P(t,ans)}.` : `y är alltid ${c} mer än x. När x är ${t} blir y = ${t} + ${c} = ${ans}. Punkten är ${P(t,ans)}.`,
      wrongs:[[t,'Det är x. Vilket y hör till det x-värdet?'],[dubbel ? t+1 : t*2, 'Pröva din regel på de tre punkterna. Stämmer den för alla?']] }); },
  summaRegel(){ const s=rnd(7,10); let as, b, off;
    do { as=olika(3,0,s); b=rnd(1,s-1); off = Math.random()<0.5 ? 1 : -1; } while (as.includes(b) || !iRuta(s-b+off));
    const ratt=P(b, s-b+off), opts=[...as.map(a => P(a, s-a)), ratt];
    return choiceQ({ instr:'Välj punkten.', prompt:`Tre av punkterna följer samma regel. Vilken punkt passar inte: ${opts.join(', ')}?`, options:opts, answer:ratt,
      hints:['Lägg ihop x och y för varje punkt. Vad märker du?',`För tre av punkterna blir x + y = ${s}.`],
      solution:`I tre punkter är x + y = ${s}. I ${ratt} är x + y = ${s+off}. Den passar inte.`,
      diagnose: () => 'Inte riktigt. Räkna x + y för punkten du valde. Blir det samma som för de andra?' }); },
  bytaPlats(){ const [n1]=tvaNamn(), [x, y]=xyOlika(), ans=Math.abs(x-y);
    return numQ({ prompt:`${n1} skulle rita punkten ${P(x,y)}, men bytte plats på talen och ritade ${P(y,x)}. Hur många steg åt sidan måste punkten flyttas för att x ska bli rätt?`, answer:ans,
      figure:koord([{x:y, y:x, namn:'?'}]),
      hints:[`Vilket x har punkten nu, och vilket x ska den ha?`,`Nu är x = ${y}. Det ska vara ${x}. Hur många steg är det mellan ${y} och ${x}?`],
      solution:`Punkten har x = ${y} men ska ha x = ${x}. Avståndet är ${Math.max(x,y)} − ${Math.min(x,y)} = ${ans} steg ${x > y ? 'åt höger' : 'åt vänster'}. Sedan ska den också flyttas ${ans} steg ${x > y ? 'nedåt' : 'uppåt'}.`,
      wrongs:[[x+y,'Du lade ihop talen. Hur långt är det mellan dem?']] }); },
  rakLinje(){ const c=rnd(0,3), t=rnd(5,10-c), ratt=P(t,t+c), opts=[ratt, P(t, t+c+1 <= 10 ? t+c+1 : t+c-1), c ? P(t+c, t) : P(t-1, t)];
    return choiceQ({ instr:'Välj punkten.', prompt:`Punkterna ${P(1,1+c)}, ${P(2,2+c)} och ${P(3,3+c)} ligger på en rak linje. Vilken av punkterna ligger på samma linje?`, options:opts, answer:ratt,
      figure:koord([{x:1,y:1+c,namn:''},{x:2,y:2+c,namn:''},{x:3,y:3+c,namn:''}]),
      hints:['Hur ändras x och y från en punkt till nästa?', c ? `x och y ökar lika mycket varje gång. y är alltid ${c} mer än x.` : 'x och y ökar lika mycket varje gång. y är alltid lika med x.'],
      solution: c ? `På linjen är y alltid ${c} mer än x. I ${ratt} är ${t+c} = ${t} + ${c}. Den ligger på linjen.` : `På linjen är y alltid lika med x. Därför ligger ${ratt} på linjen.`,
      diagnose: () => 'Inte riktigt. Kolla regeln mellan x och y. Stämmer den för punkten du valde?' }); }
};

/* ---------- Del 5: Förflytta i koordinatsystemet (matematik-ak4-forflytta-i-koordinatsystemet) ---------- */
const RIKT = [['åt höger',1,0],['åt vänster',-1,0],['uppåt',0,1],['nedåt',0,-1]];
const F = {
  /* Spår 1 */
  flytta(){ const x=rnd(3,7), y=rnd(3,7), d=rnd(1,3), r=pick(RIKT), dx=r[1]*d, dy=r[2]*d;
    const ratt=P(x+dx, y+dy), opts=[ratt, P(x+dy, y+dx), P(x-dx, y-dy)];
    return choiceQ({ instr:'Välj koordinaterna.', prompt:`Punkten P ligger i ${P(x,y)}. Den flyttas ${d} steg ${r[0]}. Var hamnar den?`, options:opts, answer:ratt,
      figure:koord([{x, y, namn:'P'}]),
      hints:['Vilken koordinat ändras när du flyttar åt höger eller vänster? Och uppåt eller nedåt?',`${r[1] ? 'Höger och vänster ändrar x.' : 'Upp och ner ändrar y.'} ${r[1]+r[2] > 0 ? 'Talet blir större.' : 'Talet blir mindre.'}`],
      solution:`${d} steg ${r[0]} ändrar ${r[1] ? 'x' : 'y'}: ${r[1] ? `${x} ${dx>0?'+':'−'} ${d} = ${x+dx}` : `${y} ${dy>0?'+':'−'} ${d} = ${y+dy}`}. P hamnar i ${ratt}.`,
      diagnose: () => 'Inte riktigt. Höger och vänster ändrar x. Upp och ner ändrar y. Ändrade du rätt tal?' }); },
  nyKoordinat(){ const x=rnd(4,7), y=rnd(4,7), d=rnd(2,3), r=pick(RIKT), dx=r[1]*d, dy=r[2]*d, axel = r[1] ? 'x' : 'y', ans = r[1] ? x+dx : y+dy;
    return numQ({ prompt:`Punkten P ${P(x,y)} flyttas ${d} steg ${r[0]}. Vilken blir den nya ${axel}-koordinaten?`, answer:ans,
      figure:koord([{x, y, namn:'P'}]),
      hints:[`Vilket tal är ${axel} nu? Blir det större eller mindre när du flyttar ${r[0]}?`,`${axel} är ${r[1] ? x : y}. ${r[1]+r[2] > 0 ? `Lägg till ${d}.` : `Dra bort ${d}.`}`],
      solution:`${axel} var ${r[1] ? x : y}. ${d} steg ${r[0]} ger ${ans}. P hamnar i ${P(x+dx, y+dy)}.`,
      wrongs:[[r[1] ? x-dx : y-dy, `Åt vilket håll? ${r[1]+r[2] > 0 ? 'Talet ska bli större.' : 'Talet ska bli mindre.'} Lägg till eller dra bort?`],[r[1] ? y+dx : x+dy, `Du ändrade den andra koordinaten. ${r[1] ? 'Höger och vänster ändrar x.' : 'Upp och ner ändrar y.'} Vilket tal ska ändras?`]] }); },
  vadHander(){ const r=pick(RIKT), d=rnd(1,5), ratt = r[1]>0 ? 'x blir större' : r[1]<0 ? 'x blir mindre' : r[2]>0 ? 'y blir större' : 'y blir mindre';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`En punkt flyttas ${d} steg ${r[0]}. Vad händer med koordinaterna?`, options:['x blir större','x blir mindre','y blir större','y blir mindre'], answer:ratt,
      hints:['Vilken koordinat ändras: x för höger och vänster, y för upp och ner?','Åt höger och uppåt blir talet större. Åt vänster och nedåt blir det mindre.'],
      solution:`När en punkt flyttas ${r[0]} gäller: ${ratt}.`,
      diagnose: () => 'Inte riktigt. Höger och vänster ändrar x. Upp och ner ändrar y. Åt höger och uppåt blir talet större.' }); },
  hurLangt(){ const vagrat=Math.random()<0.5; let a, b; do { [a, b]=olika(2,1,9); } while (Math.abs(a-b) < 2);
    const fast=rnd(1,9), R = vagrat ? {x:a, y:fast} : {x:fast, y:a}, S = vagrat ? {x:b, y:fast} : {x:fast, y:b}, ans=Math.abs(b-a);
    const rikt = vagrat ? (b>a ? 'åt höger' : 'åt vänster') : (b>a ? 'uppåt' : 'nedåt');
    return numQ({ prompt:`Punkten R ${P(R.x,R.y)} har flyttats ${rikt} till S ${P(S.x,S.y)}. Hur många steg har den flyttats?`, answer:ans,
      figure:koord([{...R, namn:'R'}, {...S, namn:'S'}]),
      hints:['Vilken koordinat har ändrats?',`${vagrat ? 'x' : 'y'} gick från ${a} till ${b}. Hur många steg är det?`],
      solution:`${vagrat ? 'x' : 'y'} ändras från ${a} till ${b}. Det är ${ans} steg ${rikt}.`,
      wrongs:[[a+b,`Du lade ihop. Hur många steg är det från ${a} till ${b}?`]] }); },

  /* Spår 2 */
  tvaRiktningar(){ let dx, dy; do { dx=icke0(-3,3); dy=icke0(-3,3); } while (Math.abs(dx)===Math.abs(dy));
    const x=rnd(3,7), y=rnd(3,7), ratt=P(x+dx, y+dy), opts=[ratt, P(x+dy, y+dx), P(x-dx, y+dy)];
    return choiceQ({ instr:'Välj koordinaterna.', prompt:`Roboten står i ${P(x,y)}. Den går ${flyttText(dx,dy)}. Var hamnar den?`, options:opts, answer:ratt,
      figure:koord([{x, y, namn:'R'}]),
      hints:['Ta en flyttning i taget. Vad händer med x? Vad händer med y?',`x: ${x} ${dx>0?'+':'−'} ${Math.abs(dx)}. y: ${y} ${dy>0?'+':'−'} ${Math.abs(dy)}.`],
      solution:`x: ${x} ${dx>0?'+':'−'} ${Math.abs(dx)} = ${x+dx}. y: ${y} ${dy>0?'+':'−'} ${Math.abs(dy)} = ${y+dy}. Roboten hamnar i ${ratt}.`,
      diagnose: () => 'Inte riktigt. Höger och vänster ändrar x, upp och ner ändrar y. Kolla också åt vilket håll.' }); },
  beskrivFlytt(){ let dx, dy; do { dx=icke0(-4,4); dy=icke0(-4,4); } while (Math.abs(dx)===Math.abs(dy));
    const x1=rnd(4,6), y1=rnd(4,6), x2=x1+dx, y2=y1+dy, ratt=flyttText(dx,dy);
    return choiceQ({ instr:'Välj flyttningen.', prompt:`En punkt flyttas från ${P(x1,y1)} till ${P(x2,y2)}. Hur har den flyttats?`, options:[ratt, flyttText(dy,dx), flyttText(-dx,dy)], answer:ratt,
      figure:koord([{x:x1, y:y1, namn:'Från'}, {x:x2, y:y2, namn:'Till'}]),
      hints:['Jämför x för de två punkterna. Jämför sedan y.',`x går från ${x1} till ${x2}. y går från ${y1} till ${y2}.`],
      solution:`x går från ${x1} till ${x2}: ${riktX(dx)}. y går från ${y1} till ${y2}: ${riktY(dy)}.`,
      diagnose: () => 'Inte riktigt. Ändringen i x visar höger eller vänster. Ändringen i y visar upp eller ner.' }); },
  triangel(){ const A=[rnd(1,3), rnd(4,5)], B=[A[0]+rnd(2,3), A[1]], C=[A[0]+1, A[1]+rnd(2,3)], dx=rnd(1,4), dy=icke0(-3,3);
    const hn=pick(['A','B','C']), H={A,B,C}[hn], axel=pick(['x','y']), ans = axel==='x' ? H[0]+dx : H[1]+dy;
    return numQ({ prompt:`Triangeln har hörnen A ${P(...A)}, B ${P(...B)} och C ${P(...C)}. Den flyttas ${flyttText(dx,dy)}. Vilken blir den nya ${axel}-koordinaten för hörnet ${hn}?`, answer:ans,
      figure:koord([{x:A[0],y:A[1],namn:'A'},{x:B[0],y:B[1],namn:'B'},{x:C[0],y:C[1],namn:'C'}], { figurer:[{p:[A,B,C]}], besk:'Punkterna bildar en triangel' }),
      hints:['När en figur flyttas, flyttas alla hörn lika mycket. Vilken flyttning ändrar ' + axel + '?',`${hn} har ${axel} = ${axel==='x' ? H[0] : H[1]}. ${axel==='x' ? riktX(dx) : riktY(dy)}.`],
      solution:`${hn} ${P(...H)} flyttas ${flyttText(dx,dy)} och hamnar i ${P(H[0]+dx, H[1]+dy)}. Den nya ${axel}-koordinaten är ${ans}.`,
      wrongs:[[axel==='x' ? H[0]+dy : H[1]+dx, `Du använde fel flyttning. ${axel==='x' ? 'Höger och vänster ändrar x.' : 'Upp och ner ändrar y.'}`],[axel==='x' ? H[0]-dx : H[1]-dy,'Åt vilket håll flyttas triangeln? Ska talet bli större eller mindre?']] }); },
  tvaFlytt(){ let x, y, m1, m2, fx, fy, opts;
    do { x=rnd(2,8); y=rnd(2,8); m1=[icke0(-3,3), icke0(-3,3)]; m2=[icke0(-3,3), icke0(-3,3)]; fx=x+m1[0]+m2[0]; fy=y+m1[1]+m2[1];
      opts=[P(fx,fy), P(x+m1[0], y+m1[1]), P(fy,fx)]; } while (!iRuta(fx) || !iRuta(fy) || !iRuta(x+m1[0]) || !iRuta(y+m1[1]) || new Set(opts).size < 3 || (fx===x && fy===y));
    return choiceQ({ instr:'Välj koordinaterna.', prompt:`Roboten startar i ${P(x,y)}. Först går den ${flyttText(...m1)}. Sedan går den ${flyttText(...m2)}. Var hamnar den?`, options:opts, answer:opts[0],
      figure:koord([{x, y, namn:'Start'}]),
      hints:['Ta en flyttning i taget. Var står roboten efter den första?',`Efter den första flyttningen står roboten i ${P(x+m1[0], y+m1[1])}. Flytta sedan därifrån.`],
      solution:`Först: ${P(x,y)} → ${P(x+m1[0], y+m1[1])}. Sedan: ${P(x+m1[0], y+m1[1])} → ${P(fx,fy)}.`,
      diagnose: () => 'Inte riktigt. Gjorde du båda flyttningarna? Skrev du först x, sedan y?' }); },

  /* Spår 3 */
  hurLangtRyms(){ const s=rnd(2,3), a=rnd(1,4), b=rnd(1,4), hoger=Math.random()<0.5, ans = hoger ? 10-(a+s) : 10-(b+s);
    return numQ({ prompt:`En kvadrat har hörnen ${P(a,b)}, ${P(a+s,b)}, ${P(a+s,b+s)} och ${P(a,b+s)}. Koordinatsystemet går till 10. Hur många steg ${hoger ? 'åt höger' : 'uppåt'} kan kvadraten flyttas som längst?`, answer:ans,
      figure:koord([], { figurer:[{p:[[a,b],[a+s,b],[a+s,b+s],[a,b+s]]}], besk:`En kvadrat med hörnen ${P(a,b)}, ${P(a+s,b)}, ${P(a+s,b+s)} och ${P(a,b+s)}` }),
      hints:[`Vilket hörn ligger ${hoger ? 'längst till höger' : 'högst upp'}? Det slår i kanten först.`,`Det hörnet har ${hoger ? `x = ${a+s}` : `y = ${b+s}`}. Hur många steg är det till 10?`],
      solution:`Hörnen ${hoger ? `längst till höger har x = ${a+s}` : `högst upp har y = ${b+s}`}. 10 − ${hoger ? a+s : b+s} = ${ans} steg.`,
      wrongs:[[hoger ? 10-a : 10-b, `Du räknade från hörnet ${hoger ? 'längst till vänster' : 'längst ner'}. Vilket hörn slår i kanten först?`]] }); },
  varLag(){ let dx, dy, x, y, opts;
    do { dx=icke0(-4,4); dy=icke0(-4,4); x=rnd(1,9); y=rnd(1,9); opts=[P(x-dx,y-dy), P(x+dx,y+dy), P(x-dy,y-dx)]; }
    while (Math.abs(dx)===Math.abs(dy) || ![x-dx,y-dy,x+dx,y+dy,x-dy,y-dx].every(iRuta) || new Set(opts).size < 3);
    return choiceQ({ instr:'Välj koordinaterna.', prompt:`En triangel flyttades ${flyttText(dx,dy)}. Nu ligger hörnet A i ${P(x,y)}. Var låg A från början?`, options:opts, answer:opts[0],
      hints:['Räkna baklänges. Hur flyttar du tillbaka?',`Tillbaka är ${flyttText(-dx,-dy)}.`],
      solution:`Flytta tillbaka: ${flyttText(-dx,-dy)}. x: ${x} → ${x-dx}. y: ${y} → ${y-dy}. A låg i ${P(x-dx,y-dy)}.`,
      diagnose: () => 'Inte riktigt. Du ska räkna baklänges. Flyttade du åt motsatt håll?' }); },
  endaFlytt(){ let st, m, fx, fy, dx, dy;
    do { st=[rnd(2,8), rnd(2,8)]; m=[0,1,2].map(() => [icke0(-4,4), icke0(-3,3)]); dx=m.reduce((s,v)=>s+v[0],0); dy=m.reduce((s,v)=>s+v[1],0); fx=st[0]+dx; fy=st[1]+dy; }
    while (!dx || !dy || !iRuta(fx) || !iRuta(fy) || Math.abs(dx)===Math.abs(dy));
    const ratt=flyttText(dx,dy);
    return choiceQ({ instr:'Välj flyttningen.', prompt:`En robot startar i ${P(...st)}. Den går ${flyttText(...m[0])}, sedan ${flyttText(...m[1])} och sist ${flyttText(...m[2])}. Vilken enda flyttning tar den dit direkt?`, options:[ratt, flyttText(-dx,dy), flyttText(dx,-dy)], answer:ratt,
      hints:['Räkna ut var roboten hamnar. Jämför sedan med start.',`Höger och vänster: ${m.map(v=>v[0]>0?`+${v[0]}`:`−${-v[0]}`).join(' ')}. Upp och ner: ${m.map(v=>v[1]>0?`+${v[1]}`:`−${-v[1]}`).join(' ')}.`],
      solution:`Roboten hamnar i ${P(fx,fy)}. Från ${P(...st)} dit är det ${ratt}.`,
      diagnose: () => 'Inte riktigt. Höger och vänster tar ut varandra, och upp och ner också. Kolla tecknen.' }); },
  sammaFlytt(){ let d1, d2, e, dx, dy, opts;
    do { d1=[rnd(1,9), rnd(1,9)]; dx=icke0(-4,4); dy=icke0(-4,4); d2=[d1[0]+dx, d1[1]+dy]; e=[rnd(1,9), rnd(1,9)];
      opts=[P(e[0]+dx,e[1]+dy), P(e[0]-dx,e[1]-dy), P(e[0]+dy,e[1]+dx)]; }
    while (![...d2, e[0]+dx, e[1]+dy, e[0]-dx, e[1]-dy, e[0]+dy, e[1]+dx].every(iRuta) || new Set(opts).size < 3 || (e[0]===d1[0] && e[1]===d1[1]));
    return choiceQ({ instr:'Välj koordinaterna.', prompt:`En rektangel har flyttats. Hörnet D gick från ${P(...d1)} till ${P(...d2)}. Hörnet E låg i ${P(...e)}. Var hamnar E?`, options:opts, answer:opts[0],
      hints:['Hur flyttades D? Alla hörn flyttas lika mycket.',`D flyttades ${flyttText(dx,dy)}. Gör samma sak med E.`],
      solution:`D flyttades ${flyttText(dx,dy)}. E flyttas lika mycket: ${P(...e)} → ${opts[0]}.`,
      diagnose: () => 'Inte riktigt. Flyttade du E åt samma håll och lika långt som D?' }); }
};

/* ---------- Del 6: Hur långt på en timme? (matematik-ak4-hur-langt-pa-en-timme) ---------- */
const TS = ['Tid','Sträcka'];
const H = {
  /* Spår 1 */
  dubbelTid(){ const [n1]=tvaNamn(), v=rnd(8,16), ans=2*v;
    return numQ({ prompt:`${n1} cyklar ${v} km på en timme i jämn takt. Hur långt kommer ${n1} på 2 timmar?`, answer:ans,
      figure:tabell(TS, [['1 timme', `${v} km`], ['2 timmar', '?']]),
      hints:['Dubbel tid, vad händer då med sträckan?',`Räkna ${v} · 2.`],
      solution:`Dubbel tid ger dubbel sträcka: ${v} · 2 = ${ans} km.`,
      wrongs:[[v+2,`Du lade till 2. ${n1} kommer ${v} km varje timme. Vad blir ${v} + ${v}?`],[v/2,'Det är halva sträckan. Blir det längre eller kortare på 2 timmar?']] }); },
  halvtimme(){ const [n1]=tvaNamn(), v=2*rnd(3,10), ans=v/2;
    return numQ({ prompt:`${n1} cyklar ${v} km på en timme i jämn takt. Hur långt kommer ${n1} på en halvtimme?`, answer:ans,
      figure:tabell(TS, [['1 timme', `${v} km`], ['en halvtimme', '?']]),
      hints:['En halvtimme är halva tiden. Vad händer då med sträckan?',`Räkna ${v} / 2.`],
      solution:`Halva tiden ger halva sträckan: ${v} / 2 = ${ans} km.`,
      wrongs:[[v*2,'Det är dubbelt så långt. Blir det längre eller kortare på en halvtimme?'],[30,'30 är antalet minuter i en halvtimme. Hur långt kommer man på halva tiden?']] }); },
  minuter(){ const t=pick([['en timme',60],['en halvtimme',30],['två timmar',120]]);
    return numQ({ prompt:`Hur många minuter är ${t[0]}?`, answer:t[1],
      hints:['Hur många minuter går det på ett varv för minutvisaren?', t[1]===60 ? 'Minutvisaren går ett varv på en timme. Det är 60 minuter.' : t[1]===30 ? 'En timme är 60 minuter. En halvtimme är hälften.' : 'En timme är 60 minuter. Två timmar är dubbelt så mycket.'],
      solution: t[1]===60 ? 'En timme är 60 minuter.' : t[1]===30 ? 'En timme är 60 minuter. En halvtimme är 60 / 2 = 30 minuter.' : 'En timme är 60 minuter. Två timmar är 60 · 2 = 120 minuter.',
      wrongs:[[100,'En timme är inte 100 minuter. Hur många minuter går på ett varv på klockan?'],[50,'En timme är 60 minuter. Vad är hälften av 60?'],[t[1]===120 ? 200 : 600,'En timme är 60 minuter. Vad blir 60 · 2?']] }); },
  baklanges(){ const [n1]=tvaNamn(), v=rnd(8,15), k=rnd(2,4), d=k*v;
    return numQ({ prompt:`${n1} cyklar ${v} km på en timme i jämn takt. Hur många timmar tar det att cykla ${d} km?`, answer:k,
      figure:tabell(TS, [['1 timme', `${v} km`], ['? timmar', `${d} km`]]),
      hints:[`Hur många gånger ryms ${v} km i ${d} km?`,`Räkna ${d} / ${v}. Eller pröva: ${v}, ${2*v}, ${3*v} …`],
      solution:`${d} / ${v} = ${k}. Det tar ${k} timmar. Kontroll: ${k} · ${v} = ${d}.`,
      wrongs:[[v,`Det är sträckan på en timme. Hur många gånger ryms ${v} i ${d}?`],[d-v,`Du drog bort ${v}. Hur många gånger ryms ${v} i ${d}?`]] }); },

  /* Spår 2 */
  tabellMin(){ const [n1]=tvaNamn(), v=2*rnd(5,15), t=pick([30,90,120]), ans=v*t/60;
    return numQ({ prompt:`${n1} cyklar i jämn takt. Hur många km ska stå där frågetecknet är?`, answer:ans,
      figure:tabell(TS, [['60 minuter', `${v} km`], [`${t} minuter`, '?']]),
      hints:[`Hur många halvtimmar är ${t} minuter?`, t === 30 ? `30 minuter är en halvtimme. Hur långt kommer ${n1} på en halvtimme?` : `30 minuter är en halvtimme: ${v} / 2 = ${v/2} km. ${t} minuter är ${t/30} halvtimmar.`],
      solution: t === 30 ? `30 minuter är en halvtimme, alltså hälften av en timme: ${v} / 2 = ${ans} km.` : `En halvtimme ger ${v/2} km. ${t} minuter är ${t/30} halvtimmar: ${t/30} · ${v/2} = ${ans} km.`,
      wrongs:[[t,`${t} är antalet minuter. Hur långt kommer ${n1} på den tiden?`],[v+t/30,'Du lade till. Hur många halvtimmar är det, och hur långt per halvtimme?']] }); },
  tvaResenarer(){ const [n1, n2]=tvaNamn(), a=rnd(3,6), b=rnd(12,20), t=rnd(2,3), ans=(b-a)*t;
    return numQ({ prompt:`${n1} går ${a} km på en timme. ${n2} cyklar ${b} km på en timme. De startar samtidigt på samma ställe och åt samma håll. Hur långt är det mellan dem efter ${t} timmar?`, answer:ans,
      hints:['Hur långt har var och en kommit efter ' + t + ' timmar?',`${n1}: ${t} · ${a} = ${t*a} km. ${n2}: ${t} · ${b} = ${t*b} km. Räkna skillnaden.`],
      solution:`${n1} har kommit ${t*a} km och ${n2} ${t*b} km. ${t*b} − ${t*a} = ${ans} km.`,
      wrongs:[[b*t,`Det är hur långt ${n2} har kommit. Hur långt har ${n1} kommit?`],[(a+b)*t,'De går åt samma håll. Ska du lägga ihop eller räkna skillnaden?'],[b-a,'Det är skillnaden efter en timme. Hur blir det efter ' + t + ' timmar?']] }); },
  langResa(){ let v; do { v=rnd(61,95); } while (v % 10 === 0);
    const t=rnd(2,5), tio=Math.floor(v/10)*10, ent=v-tio, ans=v*t;
    return numQ({ prompt:`Ett tåg kör ${v} km på en timme i jämn takt. Hur långt kör det på ${t} timmar?`, answer:ans,
      hints:['Hur långt på en timme? Hur många timmar?',`Räkna ${t} · ${v}. Dela upp: ${t} · ${tio} = ${t*tio} och ${t} · ${ent} = ${t*ent}.`],
      solution:`${t} · ${v} = ${t*tio} + ${t*ent} = ${ans} km.`,
      wrongs:[[v+t,`Du lade till ${t}. Tåget kör ${v} km varje timme. Vad blir ${t} · ${v}?`],[t*tio+ent,`Du tog bara tiotalen gånger ${t}. Ska entalen också tas gånger ${t}?`]] }); },
  vemLangst(){ const [n1, n2]=tvaNamn(), a=rnd(3,8), b=Math.random()<0.25 ? 2*a : 2*a+pick([-3,-2,-1,1,2,3]);
    const ans = 2*a > b ? n1 : 2*a < b ? n2 : 'De kommer lika långt';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${n1} springer ${a} km på en halvtimme. ${n2} cyklar ${b} km på en timme. Båda håller jämn takt. Vem kommer längst på en timme?`, options:[n1, n2, 'De kommer lika långt'], answer:ans,
      hints:[`Hur långt kommer ${n1} på en hel timme?`,`En timme är två halvtimmar: ${a} + ${a} = ${2*a} km. Jämför med ${b} km.`],
      solution:`${n1}: ${a} · 2 = ${2*a} km på en timme. ${n2}: ${b} km. ${ans === 'De kommer lika långt' ? 'De kommer lika långt.' : `${ans} kommer längst.`}`,
      diagnose: () => 'Inte riktigt. Jämför samma tid. Hur långt kommer var och en på en hel timme?' }); },

  /* Spår 3 */
  kvart(){ const [n1]=tvaNamn(), v=pick([8,12,16,20,24]), t=pick([['en kvart',1],['45 minuter',3],['1 timme och 15 minuter',5]]), ans=v*t[1]/4;
    return numQ({ prompt:`${n1} cyklar ${v} km på en timme i jämn takt. Hur långt kommer ${n1} på ${t[0]}?`, answer:ans,
      hints:['Hur många kvartar är det på en timme? Hur långt kommer man på en kvart?',`En kvart är en fjärdedel av en timme: ${v} / 4.${t[1] === 1 ? '' : ` ${cap(t[0])} är ${t[1]} kvartar.`}`],
      solution: t[1] === 1 ? `En kvart är en fjärdedel av en timme: ${v} / 4 = ${ans} km.` : `En kvart: ${v} / 4 = ${v/4} km. ${cap(t[0])} är ${t[1]} kvartar: ${t[1]} · ${v/4} = ${ans} km.`,
      wrongs:[[15*t[1],'Det är antalet minuter. Hur långt kommer man på den tiden?'],[v/2,'Det är sträckan på en halvtimme. Hur många kvartar är det?']] }); },
  vemForst(){ const [n1, n2]=tvaNamn(); let a, tM, D, b, tN, s;
    do { a=pick([8,10,12,15,16]); tM=rnd(1,3); D=a*tM; const bs=[3,4,5,6].filter(x => D % x === 0 && D/x > tM && D/x - tM <= 4); b = bs.length ? pick(bs) : 0; } while (!b);
    tN=D/b; do { s = tN - tM + pick([-1,0,1]); } while (s < 1); const n2Klar=tN-s, ans = n2Klar < tM ? n2 : n2Klar > tM ? n1 : 'De kommer fram samtidigt';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Till lägret är det ${D} km. ${n1} cyklar ${a} km på en timme. ${n2} går ${b} km på en timme, men startar ${s} ${s===1 ? 'timme' : 'timmar'} före ${n1}. Båda håller jämn takt. Vem kommer fram först?`, options:[n1, n2, 'De kommer fram samtidigt'], answer:ans,
      hints:['Hur många timmar tar resan för var och en? Tänk sedan på starten.',`${n1}: ${D} / ${a} = ${tM} ${tM===1 ? 'timme' : 'timmar'}. ${n2}: ${D} / ${b} = ${tN} timmar, men med ${s} ${s===1 ? 'timmes' : 'timmars'} försprång.`],
      solution:`${n1} behöver ${tM} ${tM===1 ? 'timme' : 'timmar'}. ${n2} behöver ${tN} timmar men startar ${s} före, så ${n2} är framme ${n2Klar === 0 ? 'när ' + n1 + ' startar' : `${Math.abs(n2Klar)} ${Math.abs(n2Klar)===1 ? 'timme' : 'timmar'} ${n2Klar > 0 ? 'efter' : 'före'} att ${n1} startar`}. ${ans === 'De kommer fram samtidigt' ? 'De kommer fram samtidigt.' : `${ans} kommer fram först.`}`,
      diagnose: () => 'Inte riktigt. Räkna tiden för var och en. Glöm inte att den ena startar före.' }); },
  perTimme(){ const v=rnd(52,95), t=rnd(2,4), T=v*t;
    return numQ({ prompt:`Ett tåg kör ${T} km på ${t} timmar i jämn takt. Hur långt kör det på en timme?`, answer:v,
      hints:['Vilket räknesätt delar sträckan lika på timmarna?',`Räkna ${T} / ${t}. Börja med ${t} · ${Math.floor(v/10)*10} = ${t*Math.floor(v/10)*10}. Hur mycket är kvar att dela?`],
      solution:`${T} / ${t} = ${v} km. Kontroll: ${t} · ${v} = ${T}.`,
      wrongs:[[T*t,`Blir det längre eller kortare på en timme än på ${t} timmar?`],[T-t,`Du drog bort ${t}. Sträckan ska delas lika på ${t} timmar.`]] }); },
  hittaFel(){ const [n1, n2]=tvaNamn(); let v; do { v=2*rnd(4,12); } while (v===30);
    return numQ({ prompt:`${n1} cyklar ${v} km på en timme i jämn takt. ${n2} säger: ”På 30 minuter kommer ${n1} 30 km.” Hur långt kommer ${n1} egentligen på 30 minuter?`, answer:v/2,
      hints:['Vilken del av en timme är 30 minuter?',`30 minuter är en halvtimme. Räkna ${v} / 2.`],
      solution:`30 minuter är en halvtimme. Halva tiden ger halva sträckan: ${v} / 2 = ${v/2} km. ${n2} blandade ihop minuter och kilometer.`,
      wrongs:[[30,`Det är ${n2}s svar. Minuter och kilometer är olika saker. Vilken del av en timme är 30 minuter?`],[v*2,'Det är sträckan på 2 timmar. Blir det längre eller kortare på 30 minuter?']] }); }
};

omrade({
  arskurs:4, amne:'matematik', omrade:'samband-och-forandring', namn:'Samband och förändring',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak4-dubbelt-halften', spar:1, uppgift:D.receptDubbel },
    { del:'matematik-ak4-pris-per-styck', spar:1, uppgift:Pr.prisPerStyck },
    { del:'matematik-ak4-in-och-ut-maskinen', spar:1, uppgift:M.plusRegel },
    { del:'matematik-ak4-koordinatsystem', spar:2, uppgift:K.lasaFlera },
    { del:'matematik-ak4-forflytta-i-koordinatsystemet', spar:2, uppgift:F.tvaRiktningar },
    { del:'matematik-ak4-hur-langt-pa-en-timme', spar:3, uppgift:H.kvart },
    { del:'matematik-ak4-dubbelt-halften', spar:3, uppgift:D.hittaFelet },
    { del:'matematik-ak4-in-och-ut-maskinen', spar:3, uppgift:M.sammaUt }
  ],
  delar:{
    'matematik-ak4-dubbelt-halften':{
      titel:'Dubbelt så många',
      forklaring:[
        '[[Dubbelt]] betyder två gånger så mycket. Du räknar gånger 2.',
        '[[Hälften]] betyder att du delar i två lika delar. Du räknar delat med 2.',
        'Ett [[recept]] gäller för en [[sats]]. Gör du dubbelt så mycket, blir allt dubbelt. Varje sak ska bli gånger 2, inte plus 1.',
        'När det ena blir dubbelt och det andra också blir dubbelt kallas det ett [[proportionellt samband]].'
      ],
      exempel:{ titel:'Exempel: 2 satser trolldeg', steg:['1 sats: 2 dl vetemjöl och 1 dl salt.','2 satser är dubbelt så mycket. Allt blir gånger 2.','2 · 2 = 4 dl vetemjöl och 1 · 2 = 2 dl salt.','En halv sats är hälften: 1 dl vetemjöl och en halv dl salt.'] },
      ord:{
        'dubbelt':'Två gånger så mycket. Dubbelt av 7 är 14.',
        'hälften':'Delat i två lika delar. Hälften av 10 är 5.',
        'recept':'En lista med vad som behövs och hur mycket.',
        'sats':'Så mycket som receptet ger en gång.',
        'proportionellt samband':'När det ena blir dubbelt så blir det andra också dubbelt.'
      },
      antal:8,
      spar:{
        1:[D.dubbla, D.halvera, D.receptDubbel, D.receptHalv],
        2:[D.satser, D.tabellLucka, D.problemHalv, D.dubbelDubbel],
        3:[D.bakat, D.arDubbelt, D.mangaSatser, D.hittaFelet]
      }
    },
    'matematik-ak4-pris-per-styck':{
      titel:'Pris per styck',
      forklaring:[
        '[[Pris per styck]] är vad en sak kostar.',
        'När du vet vad ett [[paket]] kostar, delar du priset med antalet i paketet. Då får du priset för en.',
        'Sedan tar du priset för en gånger så många du vill köpa. Då får du priset för flera.'
      ],
      exempel:{ titel:'Exempel: 4 ark kostar 24 kr', steg:['Pris per styck: 24 / 4 = 6 kr.','7 ark: 7 · 6 = 42 kr.','Gå via priset för en.'] },
      ord:{
        'pris per styck':'Vad en sak kostar.',
        'paket':'Flera saker som säljs tillsammans.'
      },
      antal:8,
      spar:{
        1:[Pr.prisForFlera, Pr.prisPerStyck, Pr.valjRakning, Pr.tabellEn],
        2:[Pr.viaEn, Pr.kortDiv, Pr.tabellBak, Pr.pasar],
        3:[Pr.tvaVagar, Pr.inteJamnt, Pr.budget, Pr.jamfor]
      }
    },
    'matematik-ak4-in-och-ut-maskinen':{
      titel:'In- och ut-maskinen',
      forklaring:[
        'En maskin gör samma sak med varje tal som stoppas in. Det maskinen gör kallas [[regel]].',
        'Talet du stoppar in är [[in-tal]]. Talet som kommer ut är [[ut-tal]].',
        'En rad räcker inte för att hitta regeln. 2 in och 8 ut kan vara + 6 eller · 4. Pröva regeln på alla rader.'
      ],
      exempel:{ titel:'Exempel: 2 in ger 8 ut, 3 in ger 12 ut', steg:['Pröva + 6: 2 + 6 = 8. Men 3 + 6 = 9, inte 12.','Pröva · 4: 2 · 4 = 8 och 3 · 4 = 12. Den passar.','Regeln är · 4. 5 in ger 5 · 4 = 20 ut.'] },
      ord:{
        'regel':'Det maskinen gör med varje tal, till exempel + 6 eller · 4.',
        'in-tal':'Talet som stoppas in i maskinen.',
        'ut-tal':'Talet som kommer ut ur maskinen.'
      },
      antal:8,
      spar:{
        1:[M.plusRegel, M.gangerRegel, M.nastaUt, M.valjRegel],
        2:[M.hittaOchAnvand, M.bakPlus, M.storTal, M.vemHarRatt],
        3:[M.blandadOrdning, M.tillbakaRegel, M.sammaUt, M.bakTabell]
      },
      skriv:{
        uppgift:'En kompis ser att 2 in ger 8 ut och säger: ”Regeln är + 6.” Skriv till kompisen och förklara varför en rad inte räcker. Visa hur ni kan ta reda på regeln.',
        checklista:['Har du skrivit att flera regler kan passa en rad?','Har du gett ett exempel på en annan regel?','Har du visat hur man prövar regeln på en ny rad?','Har du skrivit hela meningar?'],
        exempel:'Du kan börja så här: ”Hej! + 6 passar, men det gör · 4 också …”',
        modell:{
          1:'Hej! + 6 passar på raden. Men · 4 passar också, för 2 · 4 = 8. Vi behöver en rad till. Om 3 in ger 12 ut, är regeln · 4.',
          2:'Hej! Både + 6 och · 4 gör 2 till 8. Därför räcker inte en rad. Vi stoppar in ett nytt tal, till exempel 3. Med + 6 blir det 9 och med · 4 blir det 12. Det tal som kommer ut visar vilken regel det är.',
          3:'Hej! En rad räcker inte, eftersom flera regler kan ge samma ut-tal. 2 in och 8 ut passar både + 6 och · 4. Vi måste pröva regeln på fler rader. Ett smart prov är att stoppa in 0. Med + 6 kommer 6 ut, men med · 4 kommer 0 ut. Först när regeln passar alla rader kan vi lita på den.'
        }
      }
    },
    'matematik-ak4-koordinatsystem':{
      titel:'Skattkartan',
      forklaring:[
        'Ett [[koordinatsystem]] är som en karta med rutor. Den liggande linjen är [[x-axeln]]. Den stående linjen är [[y-axeln]].',
        'En [[punkt]] har två [[koordinater]]. Den första säger hur långt åt höger. Den andra säger hur långt uppåt.',
        'Först x, sedan y. (3, 2) och (2, 3) är två olika punkter.'
      ],
      exempel:{ titel:'Exempel: var är skatten (7, 4)?', steg:['Sätt fingret på 0.','Gå 7 steg åt höger längs x-axeln.','Gå sedan 4 steg uppåt. Där är skatten.'] },
      ord:{
        'koordinatsystem':'Två linjer med tal, en liggande och en stående. Med dem kan man visa var en punkt är.',
        'x-axeln':'Den liggande linjen. Den visar hur långt åt höger.',
        'y-axeln':'Den stående linjen. Den visar hur långt uppåt.',
        'punkt':'En prick på ett visst ställe i koordinatsystemet.',
        'koordinater':'Två tal som visar var punkten är, till exempel (3, 2).'
      },
      antal:8,
      spar:{
        1:[K.lasA, K.stegFran0, K.vilkenPunkt, K.paAxeln],
        2:[K.lasaFlera, K.hogst, K.hornRektangel, K.avstand],
        3:[K.paRad, K.summaRegel, K.bytaPlats, K.rakLinje]
      }
    },
    'matematik-ak4-forflytta-i-koordinatsystemet':{
      titel:'Förflytta i koordinatsystemet',
      forklaring:[
        'En [[förflyttning]] beskrivs med steg åt höger eller vänster och steg uppåt eller nedåt.',
        'Höger och vänster ändrar x. Upp och ner ändrar y. Åt höger och uppåt blir talen större. Åt vänster och nedåt blir de mindre.',
        'När en figur flyttas, flyttas alla [[hörn]] lika mycket.'
      ],
      exempel:{ titel:'Exempel: roboten i (2, 3)', steg:['Roboten går 5 steg åt höger. x blir 2 + 5 = 7.','Sedan går den 2 steg uppåt. y blir 3 + 2 = 5.','Roboten hamnar i (7, 5).'] },
      ord:{
        'förflyttning':'När något flyttas från ett ställe till ett annat.',
        'hörn':'Ställe där två sidor i en figur möts.'
      },
      antal:8,
      spar:{
        1:[F.flytta, F.nyKoordinat, F.vadHander, F.hurLangt],
        2:[F.tvaRiktningar, F.beskrivFlytt, F.triangel, F.tvaFlytt],
        3:[F.hurLangtRyms, F.varLag, F.endaFlytt, F.sammaFlytt]
      }
    },
    'matematik-ak4-hur-langt-pa-en-timme':{
      titel:'Hur långt på en timme?',
      forklaring:[
        '[[Sträcka]] är hur långt man färdas. Den mäts ofta i km.',
        'I [[jämn takt]] kommer man lika långt varje timme. Dubbel tid ger dubbel sträcka. Halva tiden ger halva sträckan.',
        'En timme är 60 minuter. En [[halvtimme]] är 30 minuter. En [[kvart]] är 15 minuter.',
        'Tabellen kan läsas åt båda hållen. Om man cyklar 12 km på en timme, tar 36 km 3 timmar.'
      ],
      exempel:{ titel:'Exempel: 12 km på en timme', steg:['2 timmar: 12 · 2 = 24 km.','En halvtimme: 12 / 2 = 6 km.','Baklänges: 36 km tar 36 / 12 = 3 timmar.'] },
      ord:{
        'sträcka':'Hur långt man färdas.',
        'jämn takt':'Lika långt varje timme.',
        'halvtimme':'30 minuter, halva timmen.',
        'kvart':'15 minuter, en fjärdedel av en timme.'
      },
      antal:8,
      spar:{
        1:[H.dubbelTid, H.halvtimme, H.minuter, H.baklanges],
        2:[H.tabellMin, H.tvaResenarer, H.langResa, H.vemLangst],
        3:[H.kvart, H.vemForst, H.perTimme, H.hittaFel]
      }
    }
  }
});

})();
/* === SLUT: samband-och-forandring === */

/* === OMRÅDE: problemlosning === */
/* ==========================================================
   ELEVGUIDEN – MATEMATIK ÅRSKURS 4, PROBLEMLÖSNING
   Sex delar som i Lektionsguiden (se innehall/struktur.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje uppgift är en funktion som ger nya tal varje gång.
   ========================================================== */
(function(){

const NAMN = ['Amira','Elias','Noah','Sara','Liam','Hiba','Omar','Maja','Leo','Nora','Adam','Ella','Yusuf','Alva','Ali','Saga'];
const namn = () => pick(NAMN);
const flera = n => shuffle(NAMN).slice(0, n);
const DAGAR = ['måndag','tisdag','onsdag','torsdag','fredag','lördag','söndag'];
/* Rätt böjning: st(1,'cykel','cyklar') ger 1 cykel */
const st = (n, en, fler) => `${n} ${n === 1 ? en : fler}`;
const dag = i => DAGAR[((i % 7) + 7) % 7];
/* Tvåsiffrigt tal som inte slutar på 0 eller 5, så att avrundningen blir tydlig */
const tvasiffrigt = (lo=2, hi=9) => rnd(lo, hi) * 10 + pick([1,2,3,4,6,7,8,9]);
const r10 = n => Math.round(n / 10) * 10;
const r100 = n => Math.round(n / 100) * 100;
/* Tresiffrigt tal där tiotalen inte ligger nära 50 */
const tresiffrigt = (lo, hi) => rnd(lo, hi) * 100 + pick([rnd(1, 39), rnd(61, 99)]);

/* ---------- Figurer (bara currentColor, så att de syns i nattläge) ---------- */
const FIGP = {
  prickar(n, vad){
    const x0 = 24, step = (300 - 48) / (n - 1);
    let c = '';
    for (let i = 0; i < n; i++) c += `<circle cx="${x0 + i*step}" cy="30" r="7" fill="currentColor"/>`;
    return `<svg viewBox="0 0 300 60" role="img" aria-label="${n} ${vad} i en rad, ritade som prickar">${c}</svg>`;
  },
  bord(n){
    const s = 40, W = Math.max(300, n*s + 40), x0 = (W - n*s) / 2;
    let r = '';
    for (let i = 0; i < n; i++) r += `<rect x="${x0 + i*s}" y="15" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2.5"/>`;
    return `<svg viewBox="0 0 ${W} 70" role="img" aria-label="${n} fyrkantiga bord som står ihop i en rad">${r}</svg>`;
  },
  tabell(kol, rader, label){
    const W = 300, h = 28, cw = W / kol.length, H = h * (rader.length + 1) + 4;
    let t = '';
    kol.forEach((k, i) => { t += `<text x="${i*cw + cw/2}" y="${h - 9}" text-anchor="middle" font-weight="bold">${k}</text>`; });
    rader.forEach((r, j) => r.forEach((v, i) => { t += `<text x="${i*cw + cw/2}" y="${h*(j+2) - 9}" text-anchor="middle">${v}</text>`; }));
    let l = `<rect x="1" y="1" width="${W-2}" height="${H-4}" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
    for (let j = 1; j <= rader.length; j++) l += `<line x1="1" y1="${h*j}" x2="${W-1}" y2="${h*j}" stroke="currentColor" stroke-width="${j === 1 ? 2 : 1}"/>`;
    for (let i = 1; i < kol.length; i++) l += `<line x1="${i*cw}" y1="1" x2="${i*cw}" y2="${H-3}" stroke="currentColor" stroke-width="1"/>`;
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">${l}${t}</svg>`;
  }
};

/* ---------- Del 1: Förstå problemet (matematik-ak4-forsta-problemet) ---------- */
/* Problem i ett steg med en sak som inte behövs */
function enkelt(){
  const N = namn(), t = rnd(0, 3);
  if (t === 0) { const a = rnd(3,6), b = pick([10,12,15,20]); let c; do { c = rnd(2,4); } while (c === a);
    return { text:`I klassrummet finns ${a} lådor med ${b} pennor i varje. Läraren har ${c} saxar på bordet.`, q:'Hur många pennor finns det i lådorna?',
      tal:[a,b], x:c, xdesc:'saxarna', calc:`${a} · ${b}`, ans:a*b, enh:'pennor',
      wrongs:[[a*b+c,'Du räknade med saxarna också. Behövs saxarna för att svara på frågan?'],[a+b,'Det är lika många pennor i varje låda. Ska du lägga ihop eller räkna gånger?']] }; }
  if (t === 1) { const a = rnd(2,5), b = pick([6,8,10,12]); let c; do { c = rnd(2,4); } while (c === a);
    return { text:`${N} har ${a} askar med ${b} kritor i varje. ${N} har haft askarna i ${c} år.`, q:`Hur många kritor har ${N}?`,
      tal:[a,b], x:c, xdesc:'hur länge askarna har funnits', calc:`${a} · ${b}`, ans:a*b, enh:'kritor',
      wrongs:[[a*b+c,'Du räknade med åren också. Behövs de för att veta hur många kritor det är?'],[a+b,'Det är lika många kritor i varje ask. Ska du lägga ihop eller räkna gånger?']] }; }
  if (t === 2) { const a = rnd(12,25), b = rnd(5,11), c = 600;
    return { text:`På en gård finns ${a} kor och ${b} hästar. En ko väger ungefär ${c} kg.`, q:'Hur många fler kor än hästar finns det?',
      tal:[a,b], x:c, xdesc:'vad en ko väger', calc:`${a} − ${b}`, ans:a-b, enh: a-b === 1 ? 'ko fler' : 'kor fler',
      wrongs:[[a+b,'Frågan är hur många fler. Ska du lägga ihop eller ta skillnaden?']] }; }
  const a = rnd(8,16), b = rnd(2,3), c = 60;
  return { text:`Ett fotbollslag har ${a} spelare. Tränaren köper ${b} bollar till varje spelare. En match är ${c} minuter.`, q:'Hur många bollar köper tränaren?',
    tal:[a,b], x:c, xdesc:'hur lång en match är', calc:`${a} · ${b}`, ans:a*b, enh:'bollar',
    wrongs:[[a+b,'Varje spelare får lika många bollar. Ska du lägga ihop eller räkna gånger?'],[a*b+c,'Du räknade med matchens minuter. Behövs de för att veta antalet bollar?']] };
}

const F = {
  /* Spår 1 */
  vadBehovsInte(){ const N = namn(), t = rnd(0,3); let s, x, q, beh;
    if (t === 0) { const a = rnd(3,6), b = pick([10,12,15]), c = rnd(2,5);
      s = [`Det finns ${a} lådor i klassrummet.`, `I varje låda ligger ${b} pennor.`]; x = `Läraren har ${c} saxar på bordet.`; q = 'Hur många pennor finns det i lådorna?'; beh = 'antalet lådor och antalet pennor i varje låda'; }
    else if (t === 1) { const a = rnd(12,25), b = rnd(5,11);
      s = [`På en gård finns ${a} kor.`, `Det finns också ${b} hästar.`]; x = 'En ko äter mycket gräs varje dag.'; q = 'Hur många fler kor än hästar finns det?'; beh = 'antalet kor och antalet hästar'; }
    else if (t === 2) { const a = pick([80,96,120,150]), b = rnd(20,60), c = rnd(6,12);
      s = [`En bok har ${a} sidor.`, `${N} har läst ${b} sidor.`]; x = `Boken har ${c} kapitel.`; q = `Hur många sidor har ${N} kvar att läsa?`; beh = 'hur många sidor boken har och hur många som är lästa'; }
    else { const a = rnd(4,8), b = pick([40,50,60]), c = pick(['9.15','10.30','13.45']);
      s = [`Ett tåg har ${a} vagnar.`, `Varje vagn har ${b} platser.`]; x = `Tåget går klockan ${c}.`; q = 'Hur många platser finns det på tåget?'; beh = 'antalet vagnar och antalet platser i varje vagn'; }
    const alla = s.slice(); alla.splice(rnd(0,2), 0, x);
    return choiceQ({ instr:'Välj den mening som inte behövs för att svara på frågan.', prompt:`${alla.join(' ')} ${q}`, options:alla, answer:x,
      hints:['Vad är frågan? Vilka tal behöver du för att svara på den?', `Läs frågan igen: ${q} Pröva sedan en mening i taget. Kan du svara utan den?`],
      solution:`Frågan är: ${q} Du behöver ${beh}. Meningen "${x}" behövs inte.`,
      diagnose: () => 'Inte riktigt. Den meningen har ett tal som du behöver. Vilken mening handlar om något annat än frågan?' }); },
  vadSoks(){ const N = namn(), t = rnd(0,3); let text, opt;
    if (t === 0) { const a = rnd(4,6), b = pick([10,20]), c = rnd(5,15);
      text = `En hylla har ${a} hyllplan. På varje hyllplan står ${b} böcker. ${c} böcker är utlånade. Hur många böcker står på hyllan nu?`;
      opt = ['Hur många böcker är kvar på hyllan?', 'Hur många böcker lånas ut?', 'Hur många hyllplan finns det?']; }
    else if (t === 1) { const a = rnd(40,55), b = rnd(3,6), c = 50;
      text = `${a} elever och ${b} vuxna ska åka buss till museet. Bussen har ${c} platser. Räcker det med en buss?`;
      opt = ['Får alla plats i bussen?', 'Hur många vuxna följer med?', 'När öppnar museet?']; }
    else if (t === 2) { const a = rnd(2,4), d = 5;
      text = `${N} cyklar ${a} km till skolan och ${a} km hem. Det gör ${N} ${d} dagar. Hur långt cyklar ${N} på ${d} dagar?`;
      opt = [`Hur långt cyklar ${N} sammanlagt på ${d} dagar?`, 'Hur långt är det till skolan?', `Hur många dagar cyklar ${N}?`]; }
    else { const a = rnd(10,20), b = rnd(5,12), c = rnd(2,5);
      text = `I en korg ligger ${a} äpplen och ${b} päron. ${N} äter ${c} äpplen. Hur många äpplen finns kvar i korgen?`;
      opt = ['Hur många äpplen är kvar?', 'Hur många päron finns det?', `Hur många äpplen äter ${N}?`]; }
    return choiceQ({ instr:'Vad söker vi? Välj frågan med egna ord.', prompt:text, options:opt, answer:opt[0],
      hints:['Vilken mening slutar med ett frågetecken?', 'Ringa in frågan. Säg den sedan med egna ord. Vilket alternativ betyder samma sak?'],
      solution:`Frågan i texten betyder samma sak som: ${opt[0]}`,
      diagnose: () => 'Inte riktigt. Det du valde står redan i texten eller frågas inte efter. Vad vill frågan att du tar reda på?' }); },
  ettSteg(){ const p = enkelt();
    return numQ({ prompt:`${p.text} ${p.q}`, answer:p.ans,
      hints:['Vilka tal behöver du för att svara på frågan? Vilket tal behövs inte?', `Stryk över det om ${p.xdesc}. Räkna sedan ${p.calc}.`],
      solution:`Du behöver ${p.tal[0]} och ${p.tal[1]}. Talet ${numSp(p.x)} behövs inte. ${p.calc} = ${p.ans}. Svar: ${p.ans} ${p.enh}.`,
      wrongs:p.wrongs }); },
  vilkaTal(){ const p = enkelt(), [a, b] = p.tal, x = numSp(p.x), ratt = `${a} och ${b}`;
    return choiceQ({ instr:'Välj de tal som behövs.', prompt:`${p.text} ${p.q} Vilka tal behöver du för att svara?`, options:[ratt, `${a} och ${x}`, `${a}, ${b} och ${x}`], answer:ratt,
      hints:['Vad är frågan? Vilken mening handlar om något annat?', `Stryk över det om ${p.xdesc}. Vilka tal är kvar?`],
      solution:`Frågan är: ${p.q} Du behöver ${ratt}. Talet ${x} behövs inte, för det handlar om ${p.xdesc}.`,
      diagnose: () => 'Inte riktigt. Ett av talen du valde behövs inte. Hjälper det dig att svara på frågan?' }); },

  /* Spår 2 */
  tvaOnodiga(){ const t = rnd(0,2); let text, ans, calc, x, wrongs;
    if (t === 0) { const a = rnd(18,30), b = rnd(4,12), m = pick([40,45,50]), k = pick(['18.30','19.00','17.45']);
      text = `Skolkören har ${a} sångare. Inför konserten kommer ${b} nya sångare. Konserten börjar klockan ${k} och är ${m} minuter lång. Varje sångare behöver ett notblad. Hur många notblad behövs?`;
      ans = a+b; calc = `${a} + ${b}`; x = 'när konserten börjar och hur lång den är';
      wrongs = [[a+b+m,'Du räknade med konsertens längd. Behövs den för att veta antalet notblad?'],[a,'Kommer det fler sångare? Alla sångare behöver ett notblad.']]; }
    else if (t === 1) { const a = rnd(120,250), b = rnd(15,45), c = rnd(4,6), k = pick(['16.00','17.00','18.00']);
      text = `På en hylla står ${a} böcker. På måndag lånas ${b} böcker ut. Hyllan har ${c} hyllplan. Biblioteket stänger klockan ${k}. Hur många böcker står kvar på hyllan?`;
      ans = a-b; calc = `${a} − ${b}`; x = 'hyllplanen och när biblioteket stänger';
      wrongs = [[a+b,'Böckerna lånas ut. Blir det fler eller färre böcker på hyllan?'],[a-b-c,'Du räknade med hyllplanen. Behövs de för att svara?']]; }
    else { const a = rnd(40,70), b = rnd(5,15), v = rnd(3,5), k = rnd(2,4);
      text = `${a} cyklister startar i ett lopp. ${b} cyklister bryter loppet. Loppet är ${v} varv och varje varv är ${k} km. Hur många cyklister kommer i mål?`;
      ans = a-b; calc = `${a} − ${b}`; x = 'antalet varv och hur långt ett varv är';
      wrongs = [[a+b,'Cyklisterna som bryter kommer inte i mål. Ska du lägga till eller dra bort?'],[v*k,'Det är hur långt loppet är. Vad frågar problemet efter?']]; }
    return numQ({ prompt:text, answer:ans,
      hints:['Två saker i texten behövs inte för att svara. Vilka?', `Stryk över ${x}. Räkna sedan ${calc}.`],
      solution:`${cap(x)} behövs inte. ${calc} = ${ans}.`, wrongs }); },
  fraganForst(){ const N = namn(), t = rnd(0,2); let text, opt;
    if (t === 0) { const d = rnd(2,4), m = pick([45,50,60]), s = rnd(12,18);
      text = `Hur många minuter tränar ${N} på en vecka? ${N} tränar fotboll ${d} dagar i veckan, ${m} minuter varje gång. Laget har ${s} spelare.`;
      opt = [`Hur länge tränar ${N} sammanlagt på en vecka?`, 'Hur många spelare finns i laget?', `Hur många dagar tränar ${N}?`]; }
    else if (t === 1) { const b = rnd(6,10), p = rnd(4,6), s = rnd(30,45);
      text = `Hur många stolar saknas? I matsalen står ${b} bord. Vid varje bord ska ${p} elever sitta. Det finns ${s} stolar.`;
      opt = ['Hur många fler stolar behövs?', 'Hur många bord finns det?', 'Hur många stolar finns det nu?']; }
    else { const a = pick([96,120,150]), b = rnd(6,10), k = rnd(3,6);
      text = `Hur många sidor har ${N} kvar att läsa? Boken har ${a} sidor. ${N} läser ${b} sidor varje kväll och har läst i ${k} kvällar.`;
      opt = ['Hur många sidor är det kvar tills boken är slut?', `Hur många sidor läser ${N} varje kväll?`, 'Hur många sidor har boken?']; }
    return choiceQ({ instr:'Välj frågan med egna ord.', prompt:text, options:opt, answer:opt[0],
      hints:['Var i texten står frågan den här gången?', 'Frågan står först. Säg den med egna ord. Vilket alternativ betyder samma sak?'],
      solution:`Frågan står först i texten. Med egna ord: ${opt[0]}`,
      diagnose: () => 'Inte riktigt. Det står redan i texten. Läs den första meningen igen. Vad vill de veta?' }); },
  forstSteg(){ const t = rnd(0,2); let text, opt, sol;
    if (t === 0) { const p = rnd(4,7), b = pick([12,20,24]), s = rnd(30, p*b - 10);
      text = `Ett bageri bakar ${p} plåtar med ${b} bullar på varje. På förmiddagen säljer de ${s} bullar. Hur många bullar har de kvar?`;
      opt = ['Hur många bullar de bakar', 'Hur många bullar de säljer', 'Hur många plåtar de har'];
      sol = `Först: hur många bullar de bakar, ${p} · ${b} = ${p*b}. Sedan ${p*b} − ${s} = ${p*b-s}.`; }
    else if (t === 1) { const r = rnd(3,5), b = rnd(10,18), s = rnd(15, r*b - 5);
      text = `Klassen ska sätta upp ${r} rader med ${b} bilder i varje rad. De har redan satt upp ${s} bilder. Hur många bilder har de kvar att sätta upp?`;
      opt = ['Hur många bilder det blir totalt', 'Hur många bilder de redan har satt upp', 'Hur många rader det blir'];
      sol = `Först: hur många bilder det blir totalt, ${r} · ${b} = ${r*b}. Sedan ${r*b} − ${s} = ${r*b-s}.`; }
    else { const b = rnd(6,10), p = rnd(4,6), s = rnd(b*p - 15, b*p - 3);
      text = `I matsalen står ${b} bord. Vid varje bord ska ${p} elever sitta. Det finns ${s} stolar. Hur många stolar saknas?`;
      opt = ['Hur många stolar som behövs', 'Hur många stolar som finns', 'Hur många bord som finns'];
      sol = `Först: hur många stolar som behövs, ${b} · ${p} = ${b*p}. Sedan ${b*p} − ${s} = ${b*p-s}.`; }
    return choiceQ({ instr:'Vad måste du räkna ut först?', prompt:text, options:opt, answer:opt[0],
      hints:['Kan du svara på frågan direkt, eller saknas ett tal?', 'Du behöver ett tal som inte står i texten. Vilket tal måste du räkna fram innan du kan svara?'],
      solution:sol,
      diagnose: () => 'Inte riktigt. Det talet står redan i texten. Vilket tal saknas för att du ska kunna svara?' }); },
  tvaSteg(){ const t = rnd(0,1);
    if (t === 0) { const p = rnd(4,7), b = pick([12,20,24]), s = rnd(30, p*b - 10), k = rnd(6,8), ans = p*b - s;
      return numQ({ prompt:`Ett bageri bakar ${p} plåtar med ${b} bullar på varje. På förmiddagen säljer de ${s} bullar. Bageriet öppnar klockan ${k}. Hur många bullar har de kvar till eftermiddagen?`, answer:ans,
        hints:['Vad måste du räkna ut först? Vilken mening behövs inte?', `Räkna först hur många bullar de bakar: ${p} · ${b}. Dra sedan bort ${s}.`],
        solution:`${p} · ${b} = ${p*b} bullar. ${p*b} − ${s} = ${ans} bullar. Att bageriet öppnar klockan ${k} behövs inte.`,
        wrongs:[[p*b,'Det är hur många bullar de bakar. Hur många har de sålt?'],[p*b-s-k,'Du räknade med klockslaget. Behövs det för att svara?']] }); }
    const r = rnd(3,5), b = rnd(10,18), s = rnd(15, r*b - 5), v = rnd(5,8), ans = r*b - s;
    return numQ({ prompt:`Klassen ska sätta upp ${r} rader med ${b} bilder i varje rad. De har redan satt upp ${s} bilder. Väggen är ${v} meter lång. Hur många bilder har de kvar att sätta upp?`, answer:ans,
      hints:['Vad måste du räkna ut först? Vilken mening behövs inte?', `Räkna först hur många bilder det blir totalt: ${r} · ${b}. Dra sedan bort ${s}.`],
      solution:`${r} · ${b} = ${r*b} bilder. ${r*b} − ${s} = ${ans} bilder. Väggens längd behövs inte.`,
      wrongs:[[r*b,'Det är alla bilder. Hur många har de redan satt upp?'],[r*b-s-v,'Du räknade med väggens längd. Behövs den för att svara?']] }); },

  /* Spår 3 */
  vemForstatt(){ const [A, B] = flera(2), t = rnd(0,1), ratt = pick([A, B]), fel = ratt === A ? B : A;
    let prob, bra, daligt, sol;
    if (t === 0) { const tot = rnd(250,350), k = rnd(110,200), st = rnd(2,3);
      prob = `Det är ${tot} km till stugan. Bilen har kört ${k} km. Den har stannat ${st} gånger. Hur långt är det kvar till stugan?`;
      bra = `Jag vet att det är ${tot} km totalt och att bilen har kört ${k} km. Jag söker hur långt det är kvar.`;
      daligt = `Jag vet ${tot} km, ${k} km och ${st} gånger. Jag söker hur långt bilen har kört.`;
      sol = `Det är kvar ${tot} − ${k} = ${tot-k} km. Att bilen har stannat behövs inte.`; }
    else { const a = pick([120,150,180]), b = rnd(40,90), c = rnd(8,20);
      prob = `En bok har ${a} sidor. Klassen har läst ${b} sidor högt. Boken har ${c} bilder. Hur många sidor är kvar att läsa?`;
      bra = `Jag vet att boken har ${a} sidor och att ${b} är lästa. Jag söker hur många sidor som är kvar.`;
      daligt = `Jag vet ${a} sidor, ${b} sidor och ${c} bilder. Jag söker hur många sidor boken har.`;
      sol = `Det är kvar ${a} − ${b} = ${a-b} sidor. Bilderna behövs inte.`; }
    const anteck = ratt === A ? [bra, daligt] : [daligt, bra];
    return choiceQ({ instr:'Välj den som har förstått problemet.', prompt:`Problemet: ${prob} ${A} skrev: "${anteck[0]}" ${B} skrev: "${anteck[1]}" Vem har förstått problemet?`,
      options:[A, B, 'Båda'], answer:ratt,
      hints:['Vad frågar problemet efter? Vem skriver samma sak efter "Jag söker"?', 'Jämför vad de skriver efter "Jag söker". Vem har också sett vad som inte behövs?'],
      solution:`${ratt} har förstått problemet. ${fel} söker något som redan står i texten och tar med ett tal som inte behövs. ${sol}`,
      diagnose: () => 'Inte riktigt. Läs frågan i problemet igen. Söker båda samma sak som frågan?' }); },
  iOrd(){ const t = rnd(0,1), m = pick([[2,'dubbelt så många'],[3,'tre gånger så många'],[4,'fyra gånger så många']]), n = rnd(4,9);
    const [mer, fa, alla, beh, behText] = t === 0 ? ['guppy','neontetror','fiskar','akvariet', `Akvariet rymmer ${pick([40,60,80])} liter.`] : ['tulpaner','rosor','blommor','rabatten', `Rabatten är ${rnd(3,6)} meter lång.`];
    const ans = n + m[0]*n;
    return numQ({ prompt:`${t === 0 ? 'I ett akvarium' : 'I en rabatt'} finns ${m[1]} ${mer} som ${fa}. Det finns ${n} ${fa}. ${behText} Hur många ${alla} finns det i ${beh}?`, answer:ans,
      hints:[`Ett tal står i ord. Hur många ${mer} finns det?`, `${cap(m[1])} betyder ${m[0]} · ${n} = ${m[0]*n} ${mer}. Lägg sedan till ${fa}na.`],
      solution:`${mer.charAt(0).toUpperCase() + mer.slice(1)}: ${m[0]} · ${n} = ${m[0]*n}. Alla: ${m[0]*n} + ${n} = ${ans} ${alla}. Det som står om ${beh}s storlek behövs inte.`,
      wrongs:[[m[0]*n,`Det är bara ${mer}. Frågan gäller alla ${alla}. Vilka fattas?`],[n+m[0],`${cap(m[1])} betyder inte ${m[0]} fler. Hur räknar du "${m[1]}"?`]] }); },
  gomdFraga(){ const [A, B] = flera(2), a = rnd(8,20), g = rnd(4, 2*a - 3), p = rnd(2,4), ans = 2*a - g;
    return numQ({ prompt:`${A} har ${a} kulor. ${B} har dubbelt så många kulor som ${A}. Kulorna ligger i ${p} påsar. ${B} ger bort ${g} kulor. Hur många kulor har ${B} kvar?`, answer:ans,
      hints:[`Det finns en gömd fråga. Hur många kulor har ${B} från början?`, `${B} har 2 · ${a} = ${2*a} kulor. Dra sedan bort ${g}.`],
      solution:`${B} har 2 · ${a} = ${2*a} kulor. ${2*a} − ${g} = ${ans}. Påsarna behövs inte.`,
      wrongs:[[a-g,`Frågan gäller ${B}. Hur många kulor har ${B} från början?`],[2*a,`Det är hur många ${B} har från början. Vad händer sedan?`],[a+2*a-g,`Frågan gäller bara ${B}s kulor. Ska ${A}s kulor räknas med?`]] }); },
  sammaText(){ let a, b, g, t;
    do { a = rnd(12,24); b = rnd(8,16); g = rnd(3,9); t = rnd(2,7); } while (new Set([a,b,g,t]).size < 4 || g >= a || t >= b);
    const fr = pick([['Hur många frukter låg i korgen från början?', `${a} och ${b}`, `${a} + ${b} = ${a+b}`],
                     ['Hur många päron är kvar i korgen?', `${b} och ${t}`, `${b} − ${t} = ${b-t}`],
                     ['Hur många äpplen är inte gröna?', `${a} och ${g}`, `${a} − ${g} = ${a-g}`]]);
    return choiceQ({ instr:'Välj de tal som behövs för just den här frågan.', prompt:`I en korg ligger ${a} äpplen och ${b} päron. ${g} av äpplena är gröna. Läraren tar ${t} päron ur korgen. ${fr[0]}`,
      options:[`${a} och ${b}`, `${b} och ${t}`, `${a} och ${g}`], answer:fr[1],
      hints:['Börja med frågan. Vilka frukter handlar den om?', 'Samma tal kan behövas till en fråga men inte till en annan. Vilka meningar handlar om det frågan gäller?'],
      solution:`Till frågan behöver du ${fr[1]}: ${fr[2]}. De andra talen behövs inte just här.`,
      diagnose: () => 'Inte riktigt. De talen passar en annan fråga om korgen. Vad frågar just den här frågan efter?' }); }
};

/* ---------- Del 2: Rita så ser du (matematik-ak4-rita-en-bild) ---------- */
const B = {
  /* Spår 1 */
  trad(){ const n = rnd(4,6), d = rnd(2,5), ans = (n-1)*d;
    return numQ({ prompt:`Det står ${n} träd i en rad. Det är ${d} meter mellan varje träd. Hur långt är det från första till sista trädet?`, answer:ans,
      figure:FIGP.prickar(n, 'träd'),
      hints:['Hur många mellanrum finns det mellan träden i bilden?', `Rita ett streck i varje mellanrum. Det är ${n-1} mellanrum, och varje är ${d} meter.`],
      solution:`${n} träd har ${n-1} mellanrum. ${n-1} · ${d} = ${ans} meter.`,
      wrongs:[[n*d,'Räkna mellanrummen i bilden. Är de lika många som träden?']] }); },
  bordIhop(){ const n = rnd(2,3), ans = 2*n + 2;
    return numQ({ prompt:`Ett fyrkantigt bord har plats för 4 personer, en på varje sida. ${n === 2 ? 'Två' : 'Tre'} bord ställs ihop i en rad. Hur många får plats nu?`, answer:ans,
      figure:FIGP.bord(n),
      hints:['Kan någon sitta där borden möts?', `Rita en prick för varje person. Det blir ${n} på varje långsida och 1 på varje kortsida.`],
      solution:`${n} på ena långsidan, ${n} på andra och 1 på varje kortsida: ${n} + ${n} + 1 + 1 = ${ans} personer.`,
      wrongs:[[4*n,'Rita borden. Kan någon sitta där borden möts?']] }); },
  band(){ const n = rnd(3,7), ans = n - 1;
    return numQ({ prompt:`Ett band ska klippas i ${n} bitar. Hur många klipp behövs?`, answer:ans,
      hints:['Hur många klipp behövs för att få två bitar?', `Rita ett långt streck. Rita små tvärstreck tills du har ${n} bitar. Räkna tvärstrecken.`],
      solution:`Ett klipp ger 2 bitar, två klipp ger 3 bitar. Det blir alltid ett klipp färre än bitar: ${n} − 1 = ${ans} klipp.`,
      wrongs:[[n,'Rita bandet och klippen. Hur många klipp ger två bitar?']] }); },
  trappa(){ const djur = pick(['En katt','En ekorre','En fågel']), a = rnd(1,4), b = rnd(2,5), c = rnd(1, a+b-1), ans = a + b - c;
    return numQ({ prompt:`${djur} sitter på trappsteg ${a}. Den hoppar upp ${b} steg och sedan ner ${c} steg. På vilket steg sitter den nu?`, answer:ans,
      hints:['Rita en trappa. Var börjar djuret?', `Från steg ${a} upp ${b} steg blir steg ${a+b}. Gå sedan ner ${c} steg.`],
      solution:`${a} + ${b} = ${a+b}. ${a+b} − ${c} = ${ans}. Den sitter på steg ${ans}.`,
      wrongs:[[a+b+c,'Ner betyder att djuret går tillbaka. Ska du lägga till eller dra bort?']] }); },

  /* Spår 2 */
  staket(){ const n = rnd(6,10), d = rnd(2,4), ans = (n-1)*d;
    return numQ({ prompt:`Ett rakt staket har ${n} stolpar. Det är ${d} meter mellan varje stolpe. Hur långt är det från första till sista stolpen?`, answer:ans,
      hints:['Rita stolparna som prickar. Hur många mellanrum blir det?', `Det blir ett mellanrum färre än stolparna: ${n-1} mellanrum på ${d} meter.`],
      solution:`${n} stolpar har ${n-1} mellanrum. ${n-1} · ${d} = ${ans} meter.`,
      wrongs:[[n*d,'Rita prickarna. Är mellanrummen lika många som stolparna?']] }); },
  bordRad(){ const n = rnd(4,8), ans = 2*n + 2;
    return numQ({ prompt:`Ett fyrkantigt bord har plats för 4 personer, en på varje sida. ${n} bord ställs ihop i en lång rad. Hur många får plats?`, answer:ans,
      hints:['Rita borden. Var kan ingen sitta när borden står ihop?', `Det blir ${n} personer på varje långsida och 1 på varje kortsida.`],
      solution:`${n} + ${n} + 1 + 1 = ${ans} personer.`,
      wrongs:[[4*n,'Rita borden. Kan någon sitta där två bord möts?']] }); },
  rep(){ const p = pick([2,3,4]), k = rnd(3,8), L = p*k, ans = k - 1;
    return numQ({ prompt:`Ett rep är ${L} meter långt. Det klipps i bitar som är ${p} meter långa. Hur många klipp behövs?`, answer:ans,
      hints:['Hur många bitar blir det? Behövs det lika många klipp?', `Det blir ${L} / ${p} = ${k} bitar. Rita repet och klippen.`],
      solution:`${L} / ${p} = ${k} bitar. Det behövs ett klipp färre än bitar: ${k} − 1 = ${ans} klipp.`,
      wrongs:[[k,'Det är antalet bitar. Hur många klipp behövs för att få två bitar?']] }); },
  trappa2(){ const djur = pick(['En katt','En ekorre','En fågel']), a = rnd(2,5), b = rnd(3,6), c = rnd(1, a+b-1), e = rnd(2,6), ans = a + b - c + e;
    return numQ({ prompt:`${djur} sitter på trappsteg ${a}. Den hoppar upp ${b} steg, ner ${c} steg och upp ${e} steg. På vilket steg sitter den nu?`, answer:ans,
      hints:['Rita en trappa och följ djuret ett hopp i taget. Var är det efter första hoppet?', `Efter första hoppet: steg ${a+b}. Efter andra: steg ${a+b-c}. Gå sedan upp ${e} steg.`],
      solution:`${a} + ${b} = ${a+b}. ${a+b} − ${c} = ${a+b-c}. ${a+b-c} + ${e} = ${ans}.`,
      wrongs:[[a+b+c+e,'Ett av hoppen går nedåt. Ska du lägga till eller dra bort då?']] }); },

  /* Spår 3 */
  snigel(){ const u = rnd(3,5), g = u - rnd(1,2), D = rnd(u+3, 15), ans = Math.ceil((D-u)/(u-g)) + 1;
    return numQ({ prompt:`En snigel ska upp ur en grop som är ${D} dm djup. På dagen kryper den ${u} dm uppåt. På natten glider den ${g} dm nedåt. Efter hur många dagar är snigeln uppe?`, answer:ans,
      hints:['Rita gropen med ett streck för varje dm. Var är snigeln efter första dagen och första natten?', `Varje dag och natt kommer snigeln ${u-g} dm högre. Men den sista dagen når den kanten innan natten kommer.`],
      solution:`Efter varje natt är snigeln ${u-g} dm högre. När den har ${u} dm eller mindre kvar på morgonen klarar den resten på en dag. Det sker dag ${ans}.`,
      wrongs:[[Math.ceil(D/(u-g)),'Snigeln är uppe så fort den når kanten på dagen. Glider den ner den sista natten?']] }); },
  staketRunt(){ const n = rnd(8,20), d = rnd(2,5), ans = n*d;
    return numQ({ prompt:`Ett staket går runt en gård, hela vägen runt. Det har ${n} stolpar och det är ${d} meter mellan varje stolpe. Hur långt är staketet?`, answer:ans,
      hints:['Rita en ring med några stolpar. Hur många mellanrum blir det när staketet går runt?', `När staketet går runt finns det ett mellanrum mellan sista och första stolpen också. Det blir ${n} mellanrum.`],
      solution:`Runt en gård är mellanrummen lika många som stolparna: ${n} · ${d} = ${ans} meter.`,
      wrongs:[[(n-1)*d,'Det gäller ett rakt staket. Rita en ring. Finns det ett mellanrum mellan sista och första stolpen?']] }); },
  regel(){ const n = rnd(5,12), d = rnd(2,5), ratt = '(antal stolpar − 1) · avståndet';
    return choiceQ({ instr:'Välj regeln som alltid stämmer för ett rakt staket.', prompt:`Ett rakt staket har ${n} stolpar med ${d} meter mellan varje stolpe. Vilken regel ger längden på staketet?`,
      options:[ratt, 'antal stolpar · avståndet', '(antal stolpar + 1) · avståndet'], answer:ratt,
      hints:['Rita ett staket med 3 stolpar. Hur många mellanrum blir det?', 'Pröva varje regel på staketet med 3 stolpar. Vilken ger rätt antal mellanrum?'],
      solution:`Ett rakt staket har ett mellanrum färre än stolparna. Här: (${n} − 1) · ${d} = ${(n-1)*d} meter.`,
      diagnose: () => 'Inte riktigt. Pröva regeln på ett litet staket som du ritar. Blir mellanrummen rätt?' }); },
  bordPersoner(){ const n = rnd(5,15), P = 2*n + 2;
    const w = P % 4 === 0 ? [[P/4,'Varje bord har 4 platser bara när det står ensamt. Hur många platser ger varje nytt bord i raden?']] : [];
    return numQ({ prompt:`Fyrkantiga bord ställs ihop i en lång rad. Varje bord har plats för 4 personer när det står ensamt. ${P} personer ska sitta vid raden. Hur många bord behövs?`, answer:n,
      hints:['Rita 1, 2 och 3 bord. Hur många platser kommer till för varje nytt bord?', `Kortsidorna ger alltid 2 platser. Resten, ${P} − 2 = ${P-2}, sitter på långsidorna, 2 vid varje bord.`],
      solution:`${P} − 2 = ${P-2} platser på långsidorna. ${P-2} / 2 = ${n} bord. Kontroll: ${n} + ${n} + 2 = ${P}.`,
      wrongs:[...w, [P-2,'Det är platserna på långsidorna. Hur många platser har varje bord där?']] }); }
};

/* ---------- Del 3: Pröva och ordna (matematik-ak4-prova-systematiskt) ---------- */
const P = {
  /* Spår 1 */
  cyklar(){ const f = rnd(4,6), t = rnd(2, f-1), w = 2*f + t;
    return numQ({ prompt:`På skolgården står ${f} fordon: cyklar och trehjulingar. Tillsammans har de ${w} hjul. Hur många trehjulingar är det?`, answer:t,
      figure:FIGP.tabell(['cyklar','trehjulingar','hjul'], [[f,0,2*f],[f-1,1,2*f+1],['','',''],['','','']], `En tabell med kolumnerna cyklar, trehjulingar och hjul. Första raden: ${f} cyklar, 0 trehjulingar, ${2*f} hjul. Andra raden: ${f-1} cyklar, 1 trehjuling, ${2*f+1} hjul. Två tomma rader.`),
      hints:['Titta på tabellen. Hur många hjul kommer till för varje ny trehjuling?', `Fortsätt tabellen en rad i taget: ${f-2} cyklar och 2 trehjulingar ger ${2*f+2} hjul. Sluta när det blir ${w} hjul.`],
      solution:`${st(f-t,'cykel','cyklar')} och ${st(t,'trehjuling','trehjulingar')}: ${f-t} · 2 + ${t} · 3 = ${w} hjul.`,
      wrongs:[[f-t,'Det är antalet cyklar. Frågan gäller trehjulingarna.']] }); },
  tvaTal(){ const a = rnd(2,8), d = rnd(2,6), s = 2*a + d;
    return numQ({ prompt:`Två tal blir ${s} tillsammans. Det ena talet är ${d} större än det andra. Vilket är det större talet?`, answer:a+d,
      hints:[`Pröva två tal som skiljer sig med ${d}. Blir summan ${s}?`, `Gör en tabell: 1 och ${1+d} blir ${2+d}. 2 och ${2+d} blir ${4+d}. Fortsätt tills summan blir ${s}.`],
      solution:`${a} och ${a+d}: ${a} + ${a+d} = ${s}, och ${a+d} är ${d} större än ${a}. Det större talet är ${a+d}.`,
      wrongs:[[a,'Det är det mindre talet. Vilket är det större?'],[s-d,`Pröva: om det större talet är ${s-d}, vad blir summan?`]] }); },
  honsTabell(){ const h = rnd(4,7), ans = 2*h + 6;
    return numQ({ prompt:`På en gård finns höns och kaniner, ${h} djur tillsammans. En höna har 2 ben och en kanin har 4 ben. Hur många ben blir det med 3 kaniner?`, answer:ans,
      figure:FIGP.tabell(['kaniner','höns','ben'], [[0,h,2*h],[1,h-1,2*h+2],[2,h-2,2*h+4],[3,h-3,'?']], `En tabell med kolumnerna kaniner, höns och ben. 0 kaniner och ${h} höns ger ${2*h} ben. 1 kanin och ${h-1} höns ger ${2*h+2} ben. 2 kaniner och ${h-2} höns ger ${2*h+4} ben. 3 kaniner och ${h-3} höns: frågetecken.`),
      hints:['Hur mycket ökar antalet ben från en rad till nästa?', 'Varje ny kanin tar en hönas plats. Då kommer 2 ben till.'],
      solution:`3 · 4 + ${h-3} · 2 = ${12} + ${2*(h-3)} = ${ans} ben.`,
      wrongs:[[2*h+8,'En kanin har 4 ben, men en höna försvinner samtidigt. Hur många ben kommer till?']] }); },
  provaSvar(){ const f = rnd(4,7), t = rnd(1, f-2), w = 2*f + t;
    const alt = [t, t+1, t === 1 ? t+2 : t-1].map(x => `${st(f-x,'cykel','cyklar')} och ${st(x,'trehjuling','trehjulingar')}`);
    return choiceQ({ instr:'Pröva varje svar. Välj det som stämmer.', prompt:`På skolgården står ${f} fordon: cyklar och trehjulingar. Tillsammans har de ${w} hjul. Vilket svar stämmer?`, options:alt, answer:alt[0],
      hints:['Hur många hjul blir det för varje svar?', 'En cykel har 2 hjul och en trehjuling har 3. Räkna hjulen för varje svar.'],
      solution:`${f-t} · 2 + ${t} · 3 = ${2*(f-t)} + ${3*t} = ${w} hjul. Det stämmer.`,
      diagnose: () => 'Inte riktigt. Pröva ditt svar: hur många hjul blir det? Stämmer det med texten?' }); },

  /* Spår 2 */
  honsKaniner(){ const h = rnd(6,12), k = rnd(1, h-1), b = 2*h + 2*k;
    return numQ({ prompt:`På en gård finns höns och kaniner. De har tillsammans ${h} huvuden och ${b} ben. Hur många kaniner finns det?`, answer:k,
      hints:['Gör en tabell. Hur många ben blir det om alla är höns?', `Alla höns ger ${2*h} ben. Varje kanin i stället för en höna ger 2 ben till. Hur många kaniner behövs för ${b} ben?`],
      solution:`${st(k,'kanin','kaniner')} och ${st(h-k,'höna','höns')}: ${k} · 4 + ${h-k} · 2 = ${b} ben.`,
      wrongs:[[h-k,'Det är antalet höns. Hur många kaniner?'],[b/4,'Alla djuren är inte kaniner. Pröva i en tabell.']] }); },
  tvaTal2(){ const a = rnd(5,15), d = rnd(2,10), s = 2*a + d;
    return numQ({ prompt:`Två tal blir ${s} tillsammans. Det ena talet är ${d} större än det andra. Vilket är det mindre talet?`, answer:a,
      hints:[`Pröva ett par tal som skiljer sig med ${d}. Är summan för stor eller för liten?`, `Pröva till exempel 5 och ${5+d}. Summan blir ${10+d}. Ändra ett steg i taget tills summan blir ${s}.`],
      solution:`${a} + ${a+d} = ${s}. Det mindre talet är ${a}.`,
      wrongs:[[a+d,'Det är det större talet. Vilket är det mindre?'],[s-d,`Pröva: om det mindre talet är ${s-d}, blir summan ${s}?`]] }); },
  lador(){ let p, q, x, y, N, losn;
    do { [p, q] = pick([[3,5],[4,5],[3,7]]); x = rnd(1,5); y = rnd(1,4); N = p*x + q*y;
      losn = []; for (let a = 1; a*p < N; a++) if ((N - a*p) % q === 0) losn.push(a); } while (losn.length !== 1);
    return numQ({ prompt:`Bollar packas i lådor med ${p} eller ${q} bollar. Det finns ${N} bollar. Alla lådor ska vara fulla, och det ska finnas minst en låda av varje sort. Hur många lådor med ${q} bollar blir det?`, answer:y,
      hints:[`Pröva i ordning. Om det finns 1 låda med ${q} bollar, går resten att dela i lådor med ${p}?`, `Gör en tabell: 1, 2, 3 … lådor med ${q}. Räkna hur många bollar som blir kvar och om det går jämnt upp med ${p}.`],
      solution:`${st(y,'låda','lådor')} med ${q} bollar ger ${q*y}. ${N} − ${q*y} = ${p*x}, och det blir ${st(x,'låda','lådor')} med ${p}. Kontroll: ${p*x} + ${q*y} = ${N}.`,
      wrongs:[[x,`Det är antalet lådor med ${p} bollar. Frågan gäller lådorna med ${q}.`]] }); },
  spindlar(){ const n = rnd(4,8), s = rnd(1, n-1), b = 8*s + 6*(n-s);
    return numQ({ prompt:`I en burk finns spindlar och skalbaggar, ${n} djur tillsammans. En spindel har 8 ben och en skalbagge har 6 ben. Tillsammans har de ${b} ben. Hur många spindlar finns det?`, answer:s,
      hints:['Börja med att alla är skalbaggar. Hur många ben blir det?', `Alla skalbaggar ger ${6*n} ben. Varje spindel i stället för en skalbagge ger 2 ben till.`],
      solution:`${st(s,'spindel','spindlar')} och ${st(n-s,'skalbagge','skalbaggar')}: ${s} · 8 + ${n-s} · 6 = ${b} ben.`,
      wrongs:[[n-s,'Det är antalet skalbaggar. Hur många spindlar?']] }); },

  /* Spår 3 */
  omojligt(){ const N = namn(), h = rnd(6,10), fall = rnd(0,3); let b, svar;
    const O = ['Ja, det kan stämma', 'Nej, antalet ben måste bli ett jämnt tal', 'Nej, det blir för många ben', 'Nej, det blir för få ben'];
    if (fall === 0) { b = 2*h + 2*rnd(1, h-1); svar = O[0]; }
    else if (fall === 1) { b = 2*h + 2*rnd(0, h-1) + 1; svar = O[1]; }
    else if (fall === 2) { b = 4*h + 2*rnd(1,3); svar = O[2]; }
    else { b = 2*h - 2*rnd(1,2); svar = O[3]; }
    return choiceQ({ instr:'Välj svaret med rätt förklaring.', prompt:`${N} säger: "Jag har höns och kaniner med ${h} huvuden och ${b} ben." Kan det stämma?`, options:O, answer:svar,
      hints:['Hur många ben blir det om alla är höns? Om alla är kaniner?', `Alla höns ger ${2*h} ben och alla kaniner ger ${4*h} ben. Ligger ${b} mellan? Kan antalet bli udda när alla djur har 2 eller 4 ben?`],
      solution:`Med ${h} djur blir det mellan ${2*h} och ${4*h} ben, och alltid ett jämnt tal. ${b} ben: ${svar.toLowerCase()}.`,
      diagnose: () => 'Inte riktigt. Tänk på det minsta och det största antalet ben. Och kan summan av tvåor och fyror bli udda?' }); },
  allaSatt(){ let p, q, N, s;
    do { [p, q] = pick([[4,6],[3,5],[2,5]]); N = rnd(20,36); s = []; for (let a = 0; a*p <= N; a++) if ((N - a*p) % q === 0) s.push([a, (N - a*p)/q]); } while (s.length < 2);
    const nolla = s.some(([a, b]) => a === 0 || b === 0);
    return numQ({ prompt:`Du ska köpa frimärken för exakt ${N} kr. Det finns frimärken för ${p} kr och för ${q} kr. Du får också använda bara en sort. På hur många olika sätt kan du göra det?`, answer:s.length,
      hints:[`Pröva i ordning. Hur många ${p}-kronorsfrimärken kan du ta, och räcker resten till ${q}-kronorsfrimärken?`, `Gör en tabell: 0, 1, 2 … frimärken för ${p} kr. Skriv hur mycket som blir kvar och om det går jämnt upp med ${q}.`],
      solution:`Sätten är: ${s.map(([a, b]) => `${a} för ${p} kr och ${b} för ${q} kr`).join('; ')}. Det blir ${s.length} sätt. Tabellen visar att inga fler finns.`,
      wrongs: nolla ? [[s.length - 1,'Har du med sätten där du bara använder en sort?']] : [] }); },
  summaProdukt(){ let a, b; do { a = rnd(2,9); b = rnd(a+1, 12); } while (a*b > 80);
    return numQ({ prompt:`Två tal blir ${a+b} tillsammans. Om du multiplicerar dem blir det ${a*b}. Vilket är det större talet?`, answer:b,
      hints:[`Pröva par med summan ${a+b} i ordning: 1 och ${a+b-1}, 2 och ${a+b-2} … Vad blir de gånger varandra?`, 'Skriv paren i en tabell med kolumnerna tal 1, tal 2 och gånger. Sluta när produkten stämmer.'],
      solution:`${a} + ${b} = ${a+b} och ${a} · ${b} = ${a*b}. Det större talet är ${b}.`,
      wrongs:[[a,'Det är det mindre talet. Vilket är det större?']] }); },
  taletJagTanker(){ let lo, d, r, kand;
    do { lo = 10 * rnd(1,6); d = pick([3,4]); r = rnd(1, d-1); kand = []; for (let n = lo+1; n < lo+20; n++) if (n % 5 === 0 && n % d === r) kand.push(n); } while (kand.length !== 1);
    const ans = kand[0];
    return numQ({ prompt:`Jag tänker på ett tal mellan ${lo} och ${lo+20}. Talet finns i 5-ans tabell. När jag delar talet med ${d} blir det ${r} över. Vilket tal tänker jag på?`, answer:ans,
      hints:['Vilka tal mellan de två talen finns i 5-ans tabell? Skriv upp dem.', `Pröva varje tal du skrev: dela med ${d}. Hur mycket blir över?`],
      solution:`Talen i 5-ans tabell är ${andList([lo+5, lo+10, lo+15])}. Bara ${ans} ger ${r} över när du delar med ${d}: ${ans} = ${d} · ${(ans-r)/d} + ${r}.`,
      wrongs:[] }); }
};

/* ---------- Del 4: Leta mönster (matematik-ak4-leta-monster) ---------- */
const M = {
  /* Spår 1 */
  vika(){ const k = rnd(3,5), ans = 2 ** k;
    return numQ({ prompt:`Ett papper viks på mitten, om och om igen. Hur många delar blir det efter ${k} vikningar?`, answer:ans,
      figure:FIGP.tabell(['vikningar','delar'], [[1,2],[2,4],[3, k === 3 ? '?' : ''], ...(k > 3 ? [[k,'?']] : [])], `En tabell med kolumnerna vikningar och delar. 1 vikning ger 2 delar. 2 vikningar ger 4 delar.${k > 3 ? ' Raden för 3 vikningar är tom.' : ''} Raden för ${k} vikningar har ett frågetecken.`),
      hints:['Vad händer med antalet delar för varje ny vikning?', 'Varje vikning delar varje del i två. Antalet delar blir dubbelt så många varje gång.'],
      solution:`2, 4, 8, 16, 32 … Efter ${k} vikningar blir det ${ans} delar.`,
      wrongs:[[2*k,'Delarna blir inte 2 fler varje gång. Vad händer med varje del när du viker en gång till?']] }); },
  pool(){ const n = rnd(3,5), ans = 4*n + 4;
    return numQ({ prompt:`En fyrkantig pool har en rad plattor runt om. Hur många plattor behövs runt en pool som är ${n} · ${n} m?`, answer:ans,
      figure:FIGP.tabell(['pool','plattor'], [['1 · 1 m',8],['2 · 2 m',12],[`${n} · ${n} m`,'?']], `En tabell med kolumnerna pool och plattor. Poolen 1 · 1 m har 8 plattor. Poolen 2 · 2 m har 12 plattor. Poolen ${n} · ${n} m har ett frågetecken.`),
      hints:['Hur många plattor kommer till från en pool till nästa?', `Det kommer 4 plattor till varje gång: 8, 12, 16 … Fortsätt till ${n} · ${n} m.`],
      solution:`8, 12, 16, 20, 24 … Poolen ${n} · ${n} m behöver ${ans} plattor.`,
      wrongs:[[4*n,'Glöm inte hörnen. Hur många plattor kom till varje gång i tabellen?']] }); },
  veckodag(){ const s = rnd(0,6), d = pick([8,9,10,11,12,13,15,16,17,18,19,20]), r = d % 7;
    const opt = [dag(s+r), dag(s+r+1), dag(s+r-1)];
    return choiceQ({ instr:'Välj rätt veckodag.', prompt:`I dag är det ${dag(s)}. Vilken veckodag är det om ${d} dagar?`, options:opt, answer:opt[0],
      hints:['Efter 7 dagar är det samma veckodag igen. Hur många hela veckor ryms i dagarna?', `${d} = ${d-r} + ${r}. Efter ${d-r} dagar är det ${dag(s)} igen. Gå sedan ${st(r, "dag", "dagar")} fram.`],
      solution:`${d - r} dagar är hela veckor. Det blir ${st(r, "dag", "dagar")} över. ${cap(st(r, "dag", "dagar"))} efter ${dag(s)} är det ${dag(s+r)}.`,
      diagnose: () => 'Inte riktigt. Ta bort hela veckor först. Hur många dagar blir över?' }); },
  talfoljd(){ const a = rnd(1,9), k = rnd(2,6), t = [a, a+k, a+2*k, a+3*k], ans = a + 4*k;
    return numQ({ prompt:`Talen följer ett mönster: ${t.join(', ')}, … Vilket tal kommer sedan?`, answer:ans,
      hints:['Hur mycket ökar talen från ett tal till nästa?', `Talen ökar med ${k} varje gång. Lägg till ${k} till ${t[3]}.`],
      solution:`Mönstret är +${k}. ${t[3]} + ${k} = ${ans}.`,
      wrongs:[[t[3]+1,`Talen ökar inte med 1. Hur mycket är det mellan ${t[0]} och ${t[1]}?`]] }); },

  /* Spår 2 */
  vika2(){ const k = rnd(6,8), ans = 2 ** k;
    return numQ({ prompt:`Ett papper viks på mitten, om och om igen. 1 vikning ger 2 delar, 2 vikningar ger 4 delar och 3 vikningar ger 8 delar. Hur många delar skulle det bli efter ${k} vikningar?`, answer:ans,
      hints:['Vad händer med antalet delar för varje ny vikning?', `Dubbla varje gång: 8, 16, 32 … Fortsätt till ${k} vikningar.`],
      solution:`2, 4, 8, 16, 32, 64, 128, 256 … Efter ${k} vikningar blir det ${ans} delar.`,
      wrongs:[[2*k,'Delarna blir inte 2 fler varje gång. Vad händer med varje del när du viker?'],[2 ** (k-1),'Räkna vikningarna igen. Har du dubblat lika många gånger som det finns vikningar?']] }); },
  pool2(){ const n = rnd(10,25), ans = 4*n + 4;
    return numQ({ prompt:`En fyrkantig pool har en rad plattor runt om. Poolen 1 · 1 m behöver 8 plattor och poolen 2 · 2 m behöver 12. Hur många plattor behövs runt en pool som är ${n} · ${n} m?`, answer:ans,
      hints:['Rita poolen 3 · 3 m. Hur många plattor finns längs varje sida, och hur många i hörnen?', `Längs varje sida ligger ${n} plattor, och det finns 4 hörn: 4 · ${n} + 4.`],
      solution:`4 · ${n} + 4 = ${4*n} + 4 = ${ans} plattor.`,
      wrongs:[[4*n,'Hörnen saknas. Hur många plattor ligger i hörnen?'],[n*n,'Det är rutorna i själva poolen. Frågan gäller plattorna runt om.']] }); },
  veckodag2(){ const s = rnd(0,6); let d; do { d = rnd(30,100); } while (d % 7 === 0); const r = d % 7;
    const opt = [dag(s+r), dag(s+r+1), dag(s+r-1)];
    return choiceQ({ instr:'Välj rätt veckodag.', prompt:`I dag är det ${dag(s)}. Vilken veckodag är det om ${d} dagar?`, options:opt, answer:opt[0],
      hints:['Var sjunde dag är det samma veckodag igen. Hur många hela veckor ryms i dagarna?', `${d} = 7 · ${(d-r)/7} + ${r}. Gå ${st(r, "dag", "dagar")} fram från ${dag(s)}.`],
      solution:`${d} dagar är ${(d-r)/7} hela veckor och ${st(r, "dag", "dagar")} till. ${cap(st(r, "dag", "dagar"))} efter ${dag(s)} är det ${dag(s+r)}.`,
      diagnose: () => 'Inte riktigt. Ta bort hela veckor först. Hur många dagar blir över?' }); },
  matcher(){ const n = rnd(5,8), ans = n*(n-1)/2;
    return numQ({ prompt:`I en turnering möter varje lag alla andra lag en gång. 2 lag ger 1 match, 3 lag ger 3 matcher och 4 lag ger 6 matcher. Hur många matcher blir det med ${n} lag?`, answer:ans,
      hints:['Hur mycket kommer till varje gång ett nytt lag kommer med?', 'Det kommer till +2, +3, +4 … Det nya laget möter alla lag som redan finns.'],
      solution:`1, 3, 6, 10, 15, 21, 28 … Med ${n} lag blir det ${ans} matcher.`,
      wrongs:[[n*(n-1),'Då räknas varje match två gånger. Två lag möts bara en gång.']] }); },

  /* Spår 3 */
  udda(){ const n = rnd(6,12), sist = 2*n - 1, ans = n*n;
    return numQ({ prompt:`1 = 1, 1 + 3 = 4, 1 + 3 + 5 = 9. Vad blir 1 + 3 + 5 + … + ${sist}?`, answer:ans,
      hints:['Titta på svaren 1, 4, 9. Vilka tal är det? Hur många udda tal lägger du ihop varje gång?', `Med 1 tal blir det 1 · 1, med 2 tal 2 · 2, med 3 tal 3 · 3. Hur många udda tal finns det från 1 till ${sist}?`],
      solution:`Från 1 till ${sist} finns ${n} udda tal. Summan blir ${n} · ${n} = ${ans}.`,
      wrongs:[[(n+1)*(n+1),`Räkna hur många udda tal det är från 1 till ${sist}. Är det lika många som du tror?`],[(n-1)*(n-1),`Räkna hur många udda tal det är från 1 till ${sist}. Är det lika många som du tror?`],[sist*sist,`Du räknade med det sista talet. Hur många udda tal lägger du ihop?`]] }); },
  linjer(){ const k = rnd(3,6), ans = 2 ** k - 1;
    return numQ({ prompt:`Ett papper viks på mitten ${k} gånger och vecklas ut. Hur många vikningslinjer syns?`, answer:ans,
      figure:FIGP.tabell(['vikningar','delar','linjer'], [[1,2,1],[2,4,3],[k,'','?']], `En tabell med kolumnerna vikningar, delar och linjer. 1 vikning: 2 delar och 1 linje. 2 vikningar: 4 delar och 3 linjer. ${k} vikningar: delar tomt och linjer frågetecken.`),
      hints:['Hur hänger delar och linjer ihop i tabellen?', `Det är alltid en linje färre än delar. Räkna först delarna efter ${k} vikningar.`],
      solution:`Efter ${k} vikningar blir det ${2 ** k} delar. Linjerna är en färre: ${2 ** k} − 1 = ${ans}.`,
      wrongs:[[2 ** k,'Det är antalet delar. Hur hänger delar och linjer ihop i tabellen?'],[k,'Varje vikning ger fler än en ny linje. Titta i tabellen.']] }); },
  kalender(){ const m = pick([['mars',31,'april'],['april',30,'maj'],['maj',31,'juni'],['juni',30,'juli'],['augusti',31,'september'],['september',30,'oktober'],['oktober',31,'november'],['januari',31,'februari']]);
    const s = rnd(0,6), r = m[1] % 7, opt = [dag(s+r), dag(s+r+1), dag(s+r-1)];
    return choiceQ({ instr:'Välj rätt veckodag.', prompt:`Den 1 ${m[0]} är en ${dag(s)}. ${cap(m[0])} har ${m[1]} dagar. Vilken veckodag är den 1 ${m[2]}?`, options:opt, answer:opt[0],
      hints:['Den 1 ' + m[2] + ` kommer ${m[1]} dagar efter den 1 ${m[0]}. Hur många hela veckor ryms i ${m[1]} dagar?`, `${m[1]} = 28 + ${r}. Efter 28 dagar är det ${dag(s)} igen. Gå sedan ${st(r, "dag", "dagar")} fram.`],
      solution:`${m[1]} dagar är 4 hela veckor och ${r} dagar. Det räcker att titta på dagarna som blir över. ${r} dagar efter ${dag(s)} är det ${dag(s+r)}.`,
      diagnose: () => 'Inte riktigt. Ta bort hela veckor. Hur många dagar blir över, och hur långt flyttar veckodagen då?' }); },
  sidnummer(){ const N = rnd(25,99), ans = 9 + 2*(N-9);
    return numQ({ prompt:`Ett häfte har ${N} sidor. Hur många siffror behövs för att skriva alla sidnummer från 1 till ${N}?`, answer:ans,
      hints:['Börja med sidorna 1–9 och 10–19. Hur många siffror har varje sidnummer där?', `Sidorna 1–9 har 1 siffra var, alltså 9 siffror. Sidorna 10–${N} är ${N-9} sidor med 2 siffror var.`],
      solution:`1–9: 9 siffror. 10–${N}: ${N-9} · 2 = ${2*(N-9)} siffror. Totalt 9 + ${2*(N-9)} = ${ans}.`,
      wrongs:[[N,'Från 10 och uppåt har varje sidnummer två siffror.'],[2*N,'Sidorna 1–9 har bara en siffra var.']] }); }
};

/* ---------- Del 5: Överslag och rimlighet (matematik-ak4-overslag-och-rimlighet) ---------- */
const ENHETER = [
  ['Ett klassrum är 9 ___ långt.', 'm', ['cm','m','km']],
  ['En penna är 15 ___ lång.', 'cm', ['cm','m','km']],
  ['En skolbuss är 12 ___ lång.', 'm', ['cm','m','km']],
  ['En dörr är 2 ___ hög.', 'm', ['cm','m','km']],
  ['Det är 40 ___ mellan två städer.', 'km', ['cm','m','km']],
  ['En film är 90 ___ lång.', 'minuter', ['sekunder','minuter','timmar']],
  ['En lektion är 60 ___ lång.', 'minuter', ['sekunder','minuter','timmar']],
  ['Ett äpple väger 150 ___.', 'g', ['g','kg','ton']],
  ['En hund väger 20 ___.', 'kg', ['g','kg','ton']],
  ['En mjölkförpackning rymmer 1 ___.', 'liter', ['ml','dl','liter']]
];
const O = {
  /* Spår 1 */
  overslag(){ const a = tvasiffrigt(1,8), b = rnd(3,9), ra = r10(a), annan = ra > a ? ra - 10 : ra + 10;
    return numQ({ prompt:`Gör ett överslag av ${a} · ${b}. Avrunda ${a} till närmaste tiotal. Vad blir överslaget?`, answer:ra*b,
      hints:[`Vilket tiotal ligger ${a} närmast?`, `${a} är ungefär ${ra}. Räkna ${ra} · ${b}.`],
      solution:`${a} är ungefär ${ra}. ${ra} · ${b} = ${ra*b}. Svaret blir ungefär ${ra*b}.`,
      wrongs:[[a*b,'Det är det exakta svaret. Överslaget gör du med det avrundade talet.'],[annan*b,`Vilket tiotal ligger ${a} närmast, ${Math.min(ra, annan)} eller ${Math.max(ra, annan)}?`]] }); },
  rimligt(){ const a = tvasiffrigt(1,9), b = rnd(3,9), E = a*b, ra = r10(a);
    const tredje = Math.round(E/10);
    const opt = [numSp(E), numSp(E*10), numSp(tredje)];
    return choiceQ({ instr:'Välj det svar som är rimligt.', prompt:`Vilket svar på ${a} · ${b} är rimligt? Gör ett överslag.`, options:opt, answer:opt[0],
      hints:[`Vilket tiotal ligger ${a} nära?`, `${ra} · ${b} = ${ra*b}. Vilket svar ligger närmast?`],
      solution:`Överslag: ${ra} · ${b} = ${ra*b}. ${numSp(E)} ligger nära. Det är rimligt.`,
      diagnose: () => 'Inte riktigt. Jämför med överslaget. Är svaret ungefär tio gånger för stort eller för litet?' }); },
  enhet(){ const [t, ratt, alt] = pick(ENHETER);
    return choiceQ({ instr:'Välj den enhet som är rimlig.', prompt:t, options:alt, answer:ratt,
      hints:['Tänk på något du känner till. Är det ungefär lika stort?', `Pröva varje enhet i meningen. Vilken låter rimlig?`],
      solution:`${t.replace('___', ratt)} Det är rimligt.`,
      diagnose: () => 'Inte riktigt. Läs meningen med den enheten. Blir det för stort eller för litet?' }); },
  miniraknare(){ const N = namn(), a = tresiffrigt(1,4), b = tresiffrigt(1,4), E = a + b, fall = rnd(0,2);
    const O3 = ['Ja, det är rimligt', 'Nej, det är för stort', 'Nej, det är för litet'];
    const visat = fall === 0 ? E : fall === 1 ? E*10 : Math.floor(E/10);
    return choiceQ({ instr:'Gör ett överslag och välj.', prompt:`${N} räknar ${a} + ${b} på miniräknaren. Den visar ${numSp(visat)}. Är det rimligt?`, options:O3, answer:O3[fall],
      hints:['Vilket hundratal ligger varje tal nära?', `Överslag: ${r100(a)} + ${r100(b)} = ${r100(a)+r100(b)}. Ligger ${numSp(visat)} nära det?`],
      solution:`Överslag: ${r100(a)} + ${r100(b)} = ${r100(a)+r100(b)}. Rätt svar är ${numSp(E)}. ${O3[fall]}.`,
      diagnose: () => 'Inte riktigt. Jämför det som miniräknaren visar med ditt överslag.' }); },

  /* Spår 2 */
  overslagHundra(){ const minus = Math.random() < .5; let a, b;
    if (minus) { do { a = tresiffrigt(4,9); b = tresiffrigt(1,4); } while (r100(a) <= r100(b)); }
    else { a = tresiffrigt(1,6); b = tresiffrigt(1,3); }
    const ans = minus ? r100(a) - r100(b) : r100(a) + r100(b), ex = minus ? a - b : a + b, op = minus ? '−' : '+';
    return numQ({ prompt:`Gör ett överslag av ${a} ${op} ${b}. Avrunda båda talen till närmaste hundratal. Vad blir överslaget?`, answer:ans,
      hints:['Vilket hundratal ligger varje tal närmast?', `${a} är ungefär ${r100(a)} och ${b} är ungefär ${r100(b)}. Räkna ${r100(a)} ${op} ${r100(b)}.`],
      solution:`${r100(a)} ${op} ${r100(b)} = ${ans}. Det exakta svaret ${ex} ligger nära.`,
      wrongs:[[ex,'Det är det exakta svaret. Överslaget gör du med avrundade tal.']] }); },
  vemRatt(){ const [A, B2, C] = flera(3), k = rnd(5,9), e = pick([21,22,23,24,26,27,28,29]), E = k*e;
    const pst = shuffle([[A, E], [B2, E*10], [C, k+e]]);
    return choiceQ({ instr:'Välj den som har rätt.', prompt:`En skola har ${k} klasser med ${e} elever i varje. ${pst.map(([n, v]) => `${n} säger att det är ${numSp(v)} elever.`).join(' ')} Vem har rätt?`, options:[A, B2, C], answer:A,
      hints:[`Gör ett överslag. ${e} är ungefär ${r10(e)}.`, `${k} · ${r10(e)} = ${k*r10(e)}. Vems svar ligger nära?`],
      solution:`Överslag: ${k} · ${r10(e)} = ${k*r10(e)}. ${A} har rätt: ${k} · ${e} = ${E}. ${B2}s svar är tio gånger för stort, och ${C} har lagt ihop talen.`.replace(/ss svar/g, 's svar'),
      diagnose: () => 'Inte riktigt. Gör ett överslag och jämför. Är svaret alldeles för stort eller för litet?' }); },
  enhetRatt(){ const [t, ratt, alt] = pick(ENHETER), anv = Math.random() < .4 ? ratt : pick(alt.filter(x => x !== ratt));
    const ovriga = alt.filter(x => x !== anv);
    const opt = ['Ja, det är rimligt', ...ovriga.map(x => `Nej, det ska vara ${x}`)];
    const svar = anv === ratt ? opt[0] : `Nej, det ska vara ${ratt}`;
    return choiceQ({ instr:'Är svaret rimligt? Välj.', prompt:t.replace('___', anv), options:opt, answer:svar,
      hints:['Tänk på något du känner till. Är det ungefär lika stort?', 'Pröva de andra enheterna i meningen. Vilken låter rimligast?'],
      solution:`Det rimliga är: ${t.replace('___', ratt)}`,
      diagnose: () => 'Inte riktigt. Läs meningen med den enheten. Blir det för stort eller för litet?' }); },
  delatNolla(){ const b = rnd(3,6), h = rnd(1,2), u = rnd(1,9), q = 100*h + u, a = q*b;
    return numQ({ prompt:`Räkna ut ${numSp(a)} / ${b}. Gör ett överslag först, så att du kan kontrollera svaret.`, answer:q,
      hints:[`Vilket ungefärligt tal ligger ${a} nära, som går att dela med ${b}?`, `${numSp(a)} är ungefär ${numSp(100*h*b)}. ${numSp(100*h*b)} / ${b} = ${100*h}. Svaret ska alltså vara ungefär ${100*h}.`],
      solution:`Överslag: ${numSp(100*h*b)} / ${b} = ${100*h}. Exakt: ${numSp(a)} / ${b} = ${q}, eftersom ${b} · ${q} = ${numSp(a)}.`,
      wrongs:[[10*h + u,`Jämför med överslaget: svaret ska vara ungefär ${100*h}. Har en nolla försvunnit?`]] }); },

  /* Spår 3 */
  hittarFelet(){ let a, b, E, w1;
    do { a = tvasiffrigt(2,8); b = rnd(3,9); E = a*b; const s = String(E), ti = +s[s.length-2], en = +s[s.length-1];
      w1 = +(s.slice(0, -2) + en + ti); } while (w1 === E || Math.abs(w1 - E) > 27);
    const w2 = E*10, [A, B2] = flera(2);
    const opt = [`${B2}s svar`, `${A}s svar`, 'Båda svaren'].map(x => x.replace('ss svar', 's svar'));
    return choiceQ({ instr:'Välj det fel som ett överslag hittar.', prompt:`Två elever räknade ${a} · ${b}. ${A} fick ${numSp(w1)}. ${B2} fick ${numSp(w2)}. Båda svaren är fel. Vilket fel hittar ett överslag?`, options:opt, answer:opt[0],
      hints:[`Gör ett överslag: ${a} är ungefär ${r10(a)}. Vad blir ${r10(a)} · ${b}?`, `Överslaget är ${r10(a)*b}. Vilket svar ligger långt ifrån? Vilket ligger så nära att överslaget inte märker felet?`],
      solution:`Överslag: ${r10(a)} · ${b} = ${r10(a)*b}. ${numSp(w2)} är ungefär tio gånger för stort, det hittar överslaget. ${numSp(w1)} ligger nära överslaget, så det felet syns inte. Det rätta svaret är ${E}. Det felet hittar du genom att kontrollera sista siffran: ${a % 10} · ${b} slutar på ${(a % 10) * b % 10}.`,
      diagnose: () => 'Inte riktigt. Ett överslag visar bara ungefär hur stort svaret är. Vilket svar ligger nära överslaget ändå?' }); },
  uppat(){ const p = pick([39,49,59,69,79,89]), n = rnd(3,7), ans = n*(p+1);
    return numQ({ prompt:`Ett spel kostar ${p} kr. En klass vill köpa ${n} spel och vill vara säker på att pengarna räcker. Gör ett överslag där du avrundar priset uppåt till närmaste tiotal. Vad blir överslaget?`, answer:ans,
      hints:['Om du vill vara säker på att pengarna räcker, ska överslaget bli lite för stort eller lite för litet?', `${p} avrundat uppåt är ${p+1}. Räkna ${n} · ${p+1}.`],
      solution:`${n} · ${p+1} = ${ans} kr. Spelen kostar lite mindre än så. Har klassen ${ans} kr räcker pengarna säkert.`,
      wrongs:[[n*(p-9),'Du avrundade nedåt. Då kan det kosta mer än överslaget. Åt vilket håll ska du avrunda för att vara säker?'],[n*p,'Det är det exakta priset. Gör ett överslag med avrundat pris.']] }); },
  treTal(){ const N = namn(), fall = rnd(0,2); let text, E, ov, sak;
    if (Math.random() < .3) { text = 'Ett dygn har 24 timmar. En timme har 60 minuter och en minut har 60 sekunder.'; E = 86400; ov = '20 · 60 · 60 = 72 000, eller 25 · 60 · 60 = 90 000'; sak = 'sekunder på ett dygn'; }
    else { const k = rnd(3,9), e = pick([21,22,23,24,26,27,28,29]), p = rnd(2,5); text = `En skola har ${k} klasser. I varje klass finns ${e} elever. Varje elev får ${p} pennor.`; E = k*e*p; ov = `${k} · ${r10(e)} · ${p} = ${k*r10(e)*p}`; sak = 'pennor'; }
    const visat = fall === 0 ? E : fall === 1 ? E*10 : Math.round(E/10);
    const O3 = ['Ja, det är rimligt', 'Nej, det är ungefär tio gånger för stort', 'Nej, det är ungefär tio gånger för litet'];
    return choiceQ({ instr:'Gör ett överslag och välj.', prompt:`${text} ${N} säger att det blir ${numSp(visat)} ${sak}. Är det rimligt?`, options:O3, answer:O3[fall],
      hints:['Avrunda talen så att de blir enkla att räkna med. Vad blir överslaget?', `Överslag: ${ov}. Jämför med ${numSp(visat)}.`],
      solution:`Överslag: ${ov}. Det exakta svaret är ${numSp(E)}. ${O3[fall]}.`,
      diagnose: () => 'Inte riktigt. Jämför antalet siffror i svaret med ditt överslag.' }); },
  badaAvrunda(){ const a = tvasiffrigt(1,8), b = tvasiffrigt(1,8), ans = r10(a)*r10(b), ned = Math.floor(a/10)*10 * Math.floor(b/10)*10;
  return numQ({ prompt:`Gör ett överslag av ${a} · ${b}. Avrunda båda talen till närmaste tiotal. Vad blir överslaget?`, answer:ans,
    hints:['Vilket tiotal ligger varje tal närmast?', `${a} är ungefär ${r10(a)} och ${b} är ungefär ${r10(b)}. Räkna ${r10(a)} · ${r10(b)}.`],
    solution:`${r10(a)} · ${r10(b)} = ${numSp(ans)}. Det exakta svaret ${numSp(a*b)} ligger nära.`,
    wrongs:[[ned,'Avrundade du båda talen till det tiotal som ligger närmast? Kolla entalssiffrorna.'],[a*b,'Det är det exakta svaret. Överslaget gör du med avrundade tal.']] }); }
};

/* ---------- Del 6: Gör egna problem (matematik-ak4-gor-egna-problem) ---------- */
const G = {
  /* Spår 1 */
  vadSaknas(){ const N = namn(), t = rnd(0,3); let text, opt;
    if (t === 0) { const b = rnd(3,9); text = `${N} har några kulor. ${N} får ${b} kulor av en kompis. Hur många kulor har ${N} nu?`; opt = [`Hur många kulor ${N} har från början`, 'Vad kompisen heter', `Hur många kulor ${N} får`]; }
    else if (t === 1) { const c = pick([40,50,60]); text = `En klass ska åka buss. Bussen har ${c} platser. Räcker det med en buss?`; opt = ['Hur många som ska åka', 'Vilken färg bussen har', 'Hur många platser bussen har']; }
    else if (t === 2) { const a = pick([60,80,100]); text = `${N} läser lika många sidor varje kväll i en bok med ${a} sidor. Hur många kvällar tar det att läsa ut boken?`; opt = [`Hur många sidor ${N} läser varje kväll`, 'Vad boken heter', 'Hur många sidor boken har']; }
    else { const p = rnd(3,6); text = `Ett bageri bakar bullar på ${p} plåtar. Hur många bullar bakar bageriet?`; opt = ['Hur många bullar som får plats på varje plåt', 'När bageriet öppnar', 'Hur många plåtar det finns']; }
    return choiceQ({ instr:'Vad saknas för att problemet ska gå att lösa?', prompt:text, options:opt, answer:opt[0],
      hints:['Pröva att lösa problemet. Vilket tal behöver du men hittar inte?', 'Ett problem ska ha det vi vet med tal. Vilket tal fattas för att kunna räkna?'],
      solution:`Det som saknas är: ${opt[0].charAt(0).toLowerCase() + opt[0].slice(1)}. Utan det går det inte att räkna.`,
      diagnose: () => 'Inte riktigt. Det står redan i texten, eller så behövs det inte för att räkna. Vilket tal fattas?' }); },
  losKort(){ const t = rnd(0,3); let text, ans, sol, wrongs;
    if (t === 0) { const h = rnd(3,6), g = rnd(4,9); ans = h*g; text = `Djurparken har ${h} hägn med ${g} getter i varje. Hur många getter finns det?`; sol = `${h} · ${g} = ${ans} getter.`; wrongs = [[h+g,'Det är lika många getter i varje hägn. Ska du lägga ihop eller räkna gånger?']]; }
    else if (t === 1) { const l = rnd(3,5), p = rnd(6,12); ans = l*p; text = `Skolträdgården har ${l} odlingslådor med ${p} plantor i varje. Hur många plantor finns det?`; sol = `${l} · ${p} = ${ans} plantor.`; wrongs = [[l+p,'Det är lika många plantor i varje låda. Ska du lägga ihop eller räkna gånger?']]; }
    else if (t === 2) { const p = rnd(4,8), lag = rnd(4,9), e = p*lag; ans = lag; text = `På idrottsdagen ska ${e} elever delas i lag med ${p} i varje lag. Hur många lag blir det?`; sol = `${e} / ${p} = ${ans} lag.`; wrongs = [[e-p,'Lagen ska vara lika stora. Vilket räknesätt delar upp i lika stora grupper?']]; }
    else { const a = rnd(150,250), b = rnd(20,45); ans = a - b; text = `På en hylla står ${a} böcker. ${b} böcker lånas ut. Hur många böcker står kvar?`; sol = `${a} − ${b} = ${ans} böcker.`; wrongs = [[a+b,'Böckerna lånas ut. Blir det fler eller färre på hyllan?']]; }
    return numQ({ prompt:`En kompis har skrivit ett problem: "${text}" Lös kompisens problem.`, answer:ans,
      hints:['Vad vet du? Vad söker du?', 'Ringa in frågan. Vilket räknesätt passar till det som händer i problemet?'],
      solution:sol, wrongs }); },
  vilkenFraga(){ const t = rnd(0,3); let kort, opt;
    if (t === 0) { const h = rnd(3,6), g = rnd(4,9), m = rnd(2,4); kort = `Djurparken: ${h} hägn med ${g} getter i varje. Varje get får ${m} morötter om dagen.`; opt = ['Hur många getter finns det?', 'Hur gamla är getterna?', 'Hur många djurskötare finns det?']; }
    else if (t === 1) { const s = rnd(40,70), b = rnd(5,15); kort = `Cykelloppet: ${s} cyklister startar. ${b} cyklister bryter loppet.`; opt = ['Hur många cyklister kommer i mål?', 'Vem vinner loppet?', 'Hur lång tid tar loppet?']; }
    else if (t === 2) { const a = rnd(3,6), d = rnd(2,4); kort = `Rymdstationen: ${a} astronauter. Varje astronaut dricker ${d} påsar dryck om dagen.`; opt = ['Hur många påsar dricker de tillsammans på en dag?', 'Hur många dagar tar resan?', 'Hur många fönster har stationen?']; }
    else { const a = rnd(150,250), b = rnd(20,45); kort = `Biblioteket: ${a} böcker står på hyllan. ${b} böcker lånas ut på måndag.`; opt = ['Hur många böcker står kvar på hyllan?', 'Hur många böcker lämnas tillbaka?', 'Hur tjock är varje bok?']; }
    return choiceQ({ instr:'Välj frågan som går att svara på med talen på kortet.', prompt:kort, options:opt, answer:opt[0],
      hints:['Vilka tal finns på kortet? Vad kan du räkna ut med dem?', 'Pröva varje fråga. Står talen du behöver på kortet?'],
      solution:`"${opt[0]}" går att svara på med talen på kortet. De andra frågorna behöver tal som inte finns där.`,
      diagnose: () => 'Inte riktigt. Det talet står inte på kortet. Vilken fråga kan du räkna ut med det som står där?' }); },
  vilketProblem(){ const N = namn(), sak = pick(['bullar','kulor','äpplen','pennor']), a = rnd(3,6), b = rnd(4,9);
    const opt = [`${N} har ${a} påsar med ${b} ${sak} i varje. Hur många ${sak} har ${N}?`, `${N} har ${a} påsar med ${sak}. Hur många ${sak} har ${N}?`, `${N} har ${a} påsar med ${b} ${sak} i varje.`];
    return choiceQ({ instr:'Välj det problem som går att lösa.', prompt:'Tre elever har skrivit var sitt problem. Vilket problem går att lösa?', options:opt, answer:opt[0],
      hints:['Ett bra problem har tal och en fråga. Vilket problem har båda?', 'Kontrollera varje problem: finns alla tal som behövs? Finns det en fråga?'],
      solution:`Problemet som har både ${b} ${sak} i varje påse och en fråga går att lösa: ${a} · ${b} = ${a*b} ${sak}. Ett av de andra saknar ett tal, och ett saknar frågan.`,
      diagnose: () => 'Inte riktigt. Kontrollera: finns alla tal som behövs? Finns det en fråga?' }); },

  /* Spår 2 */
  losTvaSteg(){ const t = rnd(0,2); let text, ans, sol, wrongs;
    if (t === 0) { const l = rnd(3,5), p = rnd(8,12), s = rnd(5, l*p - 10), v = rnd(2,4); ans = l*p - s;
      text = `Skolträdgården har ${l} odlingslådor med ${p} plantor i varje. Sniglar äter upp ${s} plantor. Det finns ${v} vattenkannor. Hur många plantor finns kvar?`;
      sol = `${l} · ${p} = ${l*p}. ${l*p} − ${s} = ${ans} plantor. Vattenkannorna behövs inte.`; wrongs = [[l*p,'Det är alla plantor från början. Vad gör sniglarna?'],[l*p-s-v,'Du räknade med vattenkannorna. Behövs de?']]; }
    else if (t === 1) { const h = rnd(3,5), g = rnd(4,8), m = rnd(2,3); ans = h*g*m;
      text = `Djurparken har ${h} hägn med ${g} getter i varje. Varje get får ${m} morötter om dagen. Parken öppnar klockan 10. Hur många morötter behövs varje dag?`;
      sol = `${h} · ${g} = ${h*g} getter. ${h*g} · ${m} = ${ans} morötter. Klockslaget behövs inte.`; wrongs = [[h*g,'Det är antalet getter. Hur många morötter får varje get?']]; }
    else { const a = rnd(150,250), b = rnd(20,45), c = rnd(10,25), hp = rnd(4,6); ans = a - b + c;
      text = `På en hylla står ${a} böcker. ${b} böcker lånas ut på måndag. ${c} böcker lämnas tillbaka på tisdag. Hyllan har ${hp} hyllplan. Hur många böcker står på hyllan på tisdag kväll?`;
      sol = `${a} − ${b} = ${a-b}. ${a-b} + ${c} = ${ans} böcker. Hyllplanen behövs inte.`; wrongs = [[a-b-c,'Böckerna som lämnas tillbaka ställs på hyllan igen. Blir det fler eller färre?'],[a-b,'Det är efter måndag. Vad händer på tisdag?']]; }
    return numQ({ prompt:`En kompis har skrivit ett problem i två steg: "${text}" Lös kompisens problem.`, answer:ans,
      hints:['Vad måste du räkna ut först? Finns det något som inte behövs?', 'Ta ett steg i taget. Skriv svaret på första steget innan du går vidare.'],
      solution:sol, wrongs }); },
  tvaRakningar(){ const N = namn(), sak = pick(['kritor','kulor','klistermärken']), a = rnd(3,6), b = rnd(6,12), c = rnd(3,9), d = rnd(20,40);
    const opt = [`${N} har ${a} askar med ${b} ${sak} i varje. ${N} ger bort ${c} ${sak}. Hur många ${sak} har ${N} kvar?`,
                 `${N} har ${a} askar med ${b} ${sak} i varje. Hur många ${sak} har ${N}?`,
                 `${N} har ${d} ${sak}. ${N} ger bort ${c} ${sak}. Hur många ${sak} har ${N} kvar?`];
    return choiceQ({ instr:'Välj det problem som behöver två räkningar.', prompt:'Vilket problem behöver två räkningar?', options:opt, answer:opt[0],
      hints:['Lös varje problem i huvudet. Hur många räkningar gör du?', 'Om du först måste räkna ut hur många det finns, och sedan räkna en gång till, behövs två räkningar.'],
      solution:`I problemet där ${N} har ${a} askar och ger bort ${c} ${sak} räknar du först ${a} · ${b} = ${a*b} och sedan ${a*b} − ${c} = ${a*b-c}. Det är två räkningar. De andra behöver bara en.`,
      diagnose: () => 'Inte riktigt. Det problemet löser du med en enda räkning. Vilket behöver ett steg till?' }); },
  fragaForSvar(){ let kort, fr;
    if (Math.random() < .5) { let e, p, st, m;
      do { p = rnd(4,8); e = p * rnd(6,12); st = rnd(2,4); m = pick([10,15,20]); } while (new Set([e/p, st*m, 2*p]).size < 3);
      kort = `Idrottsdagen: ${e} elever ska delas i lag med ${p} i varje lag. Det finns ${st} stationer. Varje station tar ${m} minuter.`;
      fr = [['Hur många lag blir det?', e/p, `${e} / ${p} = ${e/p}`], ['Hur många minuter tar alla stationerna?', st*m, `${st} · ${m} = ${st*m}`], ['Hur många elever är det i två lag?', 2*p, `2 · ${p} = ${2*p}`]]; }
    else { let a, d, t;
      do { a = rnd(2,6); d = rnd(2,4); t = rnd(3,9); } while (new Set([a*d, d*t, a*d*t]).size < 3);
      kort = `Rymdstationen: ${a} astronauter. Varje astronaut dricker ${d} påsar dryck om dagen. Resan tar ${t} dagar.`;
      fr = [['Hur många påsar dricker alla på en dag?', a*d, `${a} · ${d} = ${a*d}`], ['Hur många påsar dricker en astronaut under hela resan?', d*t, `${d} · ${t} = ${d*t}`], ['Hur många påsar dricker alla under hela resan?', a*d*t, `${a} · ${d} · ${t} = ${a*d*t}`]]; }
    const v = pick(fr);
    return choiceQ({ instr:'Välj frågan som passar till svaret.', prompt:`${kort} Vilken fråga har svaret ${v[1]}?`, options:fr.map(x => x[0]), answer:v[0],
      hints:['Räkna ut svaret på varje fråga. Vilken ger rätt tal?', 'Ta en fråga i taget. Vilka tal på kortet behövs, och vilket räknesätt?'],
      solution:`${v[0]} ${v[2]}.`,
      diagnose: () => 'Inte riktigt. Räkna ut svaret på frågan du valde. Blir det samma tal?' }); },
  rattaKompis(){ const N = namn(), a = rnd(3,6), b = rnd(8,12), c = rnd(4,15), ans = a*b - c, w = pick([a*b, a*b + c]);
    return numQ({ prompt:`En kompis har skrivit ett problem: "${N} har ${a} påsar med ${b} kulor i varje. ${N} ger bort ${c} kulor. Hur många kulor har ${N} kvar?" Kompisen svarade ${w}. Vad är rätt svar?`, answer:ans,
      hints:['Vad händer i problemet? Hur många kulor finns från början, och vad händer sedan?', `Först ${a} · ${b} = ${a*b}. Sedan ger ${N} bort ${c}.`],
      solution:`${a} · ${b} = ${a*b}. ${a*b} − ${c} = ${ans} kulor. ${w === a*b ? 'Kompisen glömde det andra steget.' : 'Kompisen lade till kulorna i stället för att dra bort dem.'}`,
      wrongs:[[w,'Det är kompisens svar. Vad har kompisen glömt eller räknat fel?']] }); },

  /* Spår 3 */
  strategi(){ const ST = ['Rita en bild','Pröva systematiskt','Leta mönster'];
    const pr = pick([
      () => [`Det står ${rnd(5,9)} lyktstolpar längs en väg, med ${rnd(3,6)} meter mellan varje. Hur långt är det från första till sista stolpen?`, 0, 'Bilden visar att det är ett mellanrum färre än stolparna.'],
      () => [`Ett rep ska klippas i ${rnd(4,8)} bitar. Hur många klipp behövs?`, 0, 'Bilden visar klippen mellan bitarna.'],
      () => { const h = rnd(6,10); return [`På en gård finns höns och kaniner. De har ${h} huvuden och ${2*h + 2*rnd(1,h-1)} ben. Hur många av varje?`, 1, 'Du prövar en kanin i taget och skriver försöken i en tabell.']; },
      () => [`Bollar packas i lådor med 3 eller 5 bollar. Det finns ${pick([19,22,23,26])} bollar. Hur många lådor av varje sort?`, 1, 'Du prövar antalet lådor i ordning tills det går jämnt upp.'],
      () => [`Ett papper viks på mitten ${rnd(6,9)} gånger. Hur många delar blir det?`, 2, 'Du börjar med de första vikningarna och ser att delarna dubblas.'],
      () => [`I dag är det ${dag(rnd(0,6))}. Vilken veckodag är det om ${rnd(40,90)} dagar?`, 2, 'Veckodagarna börjar om var sjunde dag.']
    ])();
    return choiceQ({ instr:'Välj den strategi som passar bäst.', prompt:pr[0], options:ST, answer:ST[pr[1]],
      hints:['Är problemet för stort att räkna direkt? Behöver du se det, pröva dig fram eller börja med små fall?', 'Rita när platser och mellanrum spelar roll. Pröva när två sorter ska stämma. Leta mönster när något upprepas eller växer.'],
      solution:`${ST[pr[1]]} passar bäst. ${pr[2]}`,
      diagnose: () => 'Inte riktigt. Den strategin kan fungera, men är det den som hjälper mest här? Vad är det som händer i problemet?' }); },
  ettSvar(){ const N = namn(); let s, d; do { s = rnd(14,30); d = rnd(2,8); } while ((s - d) % 2 !== 0);
    const h = rnd(6,9), udda = 2*h + 2*rnd(1,h-2) + 1, B = 2*h + 2*rnd(1,h-1);
    const ett = pick([`Två tal blir ${s} tillsammans. Det ena talet är ${d} större än det andra. Vilka är talen?`, `På en gård finns höns och kaniner. De har ${h} huvuden och ${B} ben. Hur många av varje?`]);
    const manga = pick([`Två tal blir ${s} tillsammans. Vilka är talen?`, `${N} köper frimärken för 4 kr och 6 kr, för exakt 24 kr. Hur många av varje?`]);
    const inget = `På en gård finns höns och kaniner. De har ${h} huvuden och ${udda} ben. Hur många av varje?`;
    return choiceQ({ instr:'Välj det problem som har exakt ett svar.', prompt:'Vilket problem har exakt ett svar?', options:[ett, manga, inget], answer:ett,
      hints:['Pröva varje problem. Hittar du ett svar, flera svar eller inget svar?', 'Två djur med 2 och 4 ben kan aldrig få ett udda antal ben. Och om bara summan är känd kan två tal vara många olika par.'],
      solution:`"${ett}" har exakt ett svar. "${manga}" har flera svar. Höns och kaniner med ${udda} ben saknar svar, för antalet ben blir alltid jämnt.`,
      diagnose: () => 'Inte riktigt. Pröva det problemet. Finns det fler än ett svar, eller inget alls?' }); },
  andraTal(){ const h = rnd(6,10), B = 2*h + 2*rnd(1,h-1);
    const jamna = shuffle(Array.from({length:h-1}, (_, i) => 2*h + 2*(i+1)).filter(x => x !== B)).slice(0,2);
    const udda = 2*h + 2*rnd(1,h-2) + 1;
    return choiceQ({ instr:'Välj det tal som gör att problemet saknar svar.', prompt:`Ett problem: "På en gård finns höns och kaniner. De har ${h} huvuden och ${B} ben. Hur många av varje?" Om du byter ${B} mot ett annat tal, vilket tal gör att problemet saknar svar?`,
      options:[String(udda), String(jamna[0]), String(jamna[1])], answer:String(udda),
      hints:['Alla djur har 2 eller 4 ben. Kan antalet ben bli ett udda tal?', `Med ${h} djur blir det mellan ${2*h} och ${4*h} ben, och alltid ett jämnt tal.`],
      solution:`${udda} är udda. Höns och kaniner har 2 eller 4 ben, så antalet ben blir alltid jämnt. ${jamna[0]} och ${jamna[1]} fungerar.`,
      diagnose: () => 'Inte riktigt. Med det talet går det att hitta höns och kaniner som stämmer. Pröva! Vilket tal kan aldrig bli antalet ben?' }); },
  losKompis3(){ if (Math.random() < .5) { const a = rnd(2,6), d = rnd(2,4), t = rnd(3,9), ans = a*d*t;
      return numQ({ prompt:`En kompis har skrivit ett problem: "${a} astronauter ska resa till en rymdstation. Varje astronaut dricker ${d} påsar dryck om dagen. Resan tar ${t} dagar. Stationen har 2 fönster. Hur många påsar dryck behövs för hela resan?" Lös kompisens problem.`, answer:ans,
        hints:['Vilka tal behövs, och vilket behövs inte? Vad räknar du först?', `Räkna först hur många påsar alla dricker på en dag: ${a} · ${d}. Gånga sedan med antalet dagar.`],
        solution:`${a} · ${d} = ${a*d} påsar om dagen. ${a*d} · ${t} = ${ans} påsar. Fönstren behövs inte.`,
        wrongs:[[a*d,'Det är för en dag. Hur många dagar tar resan?'],[d*t,'Det är för en astronaut. Hur många astronauter är det?']] }); }
    const h = rnd(3,5), g = rnd(4,8), m = rnd(2,4), k = rnd(2,3), ans = h*g*m*k;
    return numQ({ prompt:`En kompis har skrivit ett problem: "Djurparken har ${h} hägn med ${g} getter i varje. Varje get får ${m} morötter om dagen. Parken öppnar klockan 10. Hur många morötter behövs på ${k} dagar?" Lös kompisens problem.`, answer:ans,
      hints:['Det finns flera steg. Vad räknar du ut först?', `Först antalet getter: ${h} · ${g}. Sedan morötter på en dag. Sist för ${k} dagar.`],
      solution:`${h} · ${g} = ${h*g} getter. ${h*g} · ${m} = ${h*g*m} morötter om dagen. ${h*g*m} · ${k} = ${ans} morötter. Klockslaget behövs inte.`,
      wrongs:[[h*g*m,`Det är för en dag. Hur många dagar gäller frågan?`],[h*g,'Det är antalet getter. Hur många morötter får varje get?']] }); }
};

omrade({
  arskurs:4, amne:'matematik', omrade:'problemlosning', namn:'Problemlösning',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak4-forsta-problemet', spar:1, uppgift:F.vadBehovsInte },
    { del:'matematik-ak4-rita-en-bild', spar:1, uppgift:B.trad },
    { del:'matematik-ak4-prova-systematiskt', spar:1, uppgift:P.cyklar },
    { del:'matematik-ak4-leta-monster', spar:2, uppgift:M.matcher },
    { del:'matematik-ak4-overslag-och-rimlighet', spar:2, uppgift:O.vemRatt },
    { del:'matematik-ak4-gor-egna-problem', spar:3, uppgift:G.ettSvar },
    { del:'matematik-ak4-forsta-problemet', spar:3, uppgift:F.iOrd },
    { del:'matematik-ak4-prova-systematiskt', spar:3, uppgift:P.omojligt }
  ],
  delar:{
    'matematik-ak4-forsta-problemet':{
      titel:'Förstå problemet',
      forklaring:[
        'Ett [[problem]] är en uppgift där du själv ska komma på hur du löser den. Räkna inte direkt. Läs först.',
        'Ta reda på tre saker. Vad vet vi? Vad söker vi? Vilken [[information]] behövs inte?',
        'Säg sedan frågan med [[egna ord]]. Först då väljer du hur du ska räkna.'
      ],
      exempel:{ titel:'Exempel: Räcker bussen?', steg:[
        '4A har 24 elever och 4B har 27 elever. 4 vuxna följer med. Museet öppnar kl. 10. Bussen har 50 platser. Räcker det med en buss?',
        'Vi vet: 24 elever, 27 elever, 4 vuxna och 50 platser.',
        'Vi söker: får alla plats på 50 platser?',
        'Behövs inte: när museet öppnar.',
        'Räkna: 24 + 27 + 4 = 55. 55 är fler än 50. Det räcker inte med en buss.'] },
      ord:{
        'problem':'En uppgift där du själv ska komma på hur du löser den.',
        'information':'Det som texten berättar, till exempel tal och fakta.',
        'egna ord':'Att säga samma sak, men på ditt eget sätt.'
      },
      antal:8,
      spar:{
        1:[F.vadBehovsInte, F.vadSoks, F.ettSteg, F.vilkaTal],
        2:[F.tvaOnodiga, F.fraganForst, F.forstSteg, F.tvaSteg],
        3:[F.vemForstatt, F.iOrd, F.gomdFraga, F.sammaText]
      }
    },
    'matematik-ak4-rita-en-bild':{
      titel:'Rita så ser du',
      forklaring:[
        'En enkel bild hjälper dig att se det som texten säger. Att rita är en [[strategi]], ett sätt att lösa problem.',
        'Bilden behöver inte vara fin. Använd prickar och streck. Rita en prick för varje stolpe och se varje [[mellanrum]].',
        'Arbeta i fyra steg: förstå, planera, lös och kontrollera. Kontrollera med bilden att svaret är [[rimligt]].'
      ],
      exempel:{ titel:'Exempel: Staketet', steg:[
        'Ett staket har 6 stolpar. Det är 2 meter mellan varje stolpe. Hur långt är det från första till sista stolpen?',
        'Rita 6 prickar på en rad. Varje prick är en stolpe.',
        'Räkna mellanrummen mellan prickarna. Det är 5.',
        '5 · 2 = 10. Det är 10 meter. Det är ett mellanrum färre än stolparna.'] },
      ord:{
        'strategi':'Ett sätt att lösa ett problem, till exempel att rita en bild.',
        'mellanrum':'Avståndet mellan två saker.',
        'rimligt':'Att svaret kan stämma.'
      },
      antal:8,
      spar:{
        1:[B.trad, B.bordIhop, B.band, B.trappa],
        2:[B.staket, B.bordRad, B.rep, B.trappa2],
        3:[B.snigel, B.staketRunt, B.regel, B.bordPersoner]
      }
    },
    'matematik-ak4-prova-systematiskt':{
      titel:'Pröva och ordna',
      forklaring:[
        'Ibland kan du inte räkna ut svaret direkt. Då kan du [[pröva]].',
        'Pröva [[systematiskt]]. Börja med ett enkelt försök och ändra ett steg i taget.',
        'Skriv varje försök i en [[tabell]]. Då missar du inget, och du ser åt vilket håll du ska ändra.'
      ],
      exempel:{ titel:'Exempel: Höns och kaniner', steg:[
        'Höns och kaniner har tillsammans 8 huvuden och 22 ben. Hur många av varje?',
        'Börja med 0 kaniner och 8 höns. Det blir 16 ben.',
        '1 kanin och 7 höns ger 18 ben. Varje ny kanin ger 2 ben till.',
        '2 kaniner ger 20 ben. 3 kaniner ger 22 ben.',
        'Svar: 3 kaniner och 5 höns. Kontroll: 3 · 4 + 5 · 2 = 22.'] },
      ord:{
        'pröva':'Testa om något stämmer.',
        'systematiskt':'I ordning, ett steg i taget.',
        'tabell':'Rader och kolumner där du skriver dina försök.'
      },
      antal:8,
      spar:{
        1:[P.cyklar, P.tvaTal, P.honsTabell, P.provaSvar],
        2:[P.honsKaniner, P.tvaTal2, P.lador, P.spindlar],
        3:[P.omojligt, P.allaSatt, P.summaProdukt, P.taletJagTanker]
      }
    },
    'matematik-ak4-leta-monster':{
      titel:'Leta mönster',
      forklaring:[
        'Ibland är ett problem för stort att räkna direkt. Då kan du leta efter ett [[mönster]].',
        'Börja med [[de första fallen]]. Skriv dem i en tabell.',
        'Titta på vad som händer från en rad till nästa. Fortsätt mönstret till svaret.',
        'Kontrollera mönstret. Ett mönster du kan förklara kan du lita på.'
      ],
      exempel:{ titel:'Exempel: Turneringen', steg:[
        '8 lag. Varje lag möter alla andra lag en gång. Hur många matcher blir det?',
        'Börja litet: 2 lag ger 1 match. 3 lag ger 3 matcher. 4 lag ger 6 matcher.',
        'Varje gång kommer det till: +2, +3, +4.',
        'Fortsätt: 5 lag ger 10, 6 lag ger 15, 7 lag ger 21 och 8 lag ger 28.',
        'Varför? Det nya laget möter alla lag som redan finns.'] },
      ord:{
        'mönster':'Något som händer på samma sätt varje gång.',
        'de första fallen':'De minsta exemplen, som du börjar med.'
      },
      antal:8,
      spar:{
        1:[M.vika, M.pool, M.veckodag, M.talfoljd],
        2:[M.vika2, M.pool2, M.veckodag2, M.matcher],
        3:[M.udda, M.linjer, M.kalender, M.sidnummer]
      }
    },
    'matematik-ak4-overslag-och-rimlighet':{
      titel:'Överslag och rimlighet',
      forklaring:[
        'Ett [[överslag]] är en snabb räkning med avrundade tal. Då vet du ungefär vad svaret ska bli.',
        'Före: gör ett överslag. Efter: jämför ditt svar med överslaget. Ligger svaret långt ifrån är det troligen fel, även om det kommer från en [[miniräknare]].',
        'Tänk också på storlek och [[enhet]]. En skolbuss är 12 m lång, inte 12 cm.'
      ],
      exempel:{ titel:'Exempel: 28 lådor med 48 pennor', steg:[
        '28 är ungefär 30. 48 är ungefär 50.',
        '30 · 50 = 1 500. Svaret ska vara ungefär 1 500.',
        'Miniräknaren visar 13 440. Det är nästan tio gånger för stort.',
        'Kanske trycktes 480 i stället för 48. Rätt svar är 1 344. Det ligger nära 1 500, så det är [[rimligt]].'] },
      ord:{
        'överslag':'En snabb räkning med avrundade tal, så att du vet ungefär vad svaret blir.',
        'miniräknare':'En liten maskin eller app som räknar åt dig.',
        'enhet':'Det som står efter talet, till exempel cm, kg eller minuter.',
        'rimligt':'Att svaret kan stämma.'
      },
      antal:8,
      spar:{
        1:[O.overslag, O.rimligt, O.enhet, O.miniraknare],
        2:[O.overslagHundra, O.vemRatt, O.enhetRatt, O.delatNolla],
        3:[O.hittarFelet, O.uppat, O.treTal, O.badaAvrunda]
      }
    },
    'matematik-ak4-gor-egna-problem':{
      titel:'Gör egna problem',
      forklaring:[
        'Du kan själv skriva ett [[eget problem]]. Ett bra problem har fyra saker.',
        'Det vi vet står med tal. Det finns en tydlig fråga. Talen går att räkna med. Och du har löst problemet själv först.',
        'Hitta på namn, eller använd djur och robotar. När en kompis löser ditt problem kan kompisen ge [[respons]].'
      ],
      exempel:{ titel:'Exempel: Går det att lösa?', steg:[
        'Saga har några kulor. Saga får fler av en kompis. Hur många har Saga? Det går inte att lösa, för talen saknas.',
        'Nytt problem: Saga har 3 påsar med 12 kulor i varje. Saga ger 9 kulor till en kompis. Hur många kulor har Saga kvar?',
        'Lös det själv: 3 · 12 = 36 och 36 − 9 = 27.',
        'Svar: Saga har 27 kulor kvar.'] },
      ord:{
        'eget problem':'Ett matematikproblem som du hittar på och skriver själv.',
        'respons':'Det en kompis säger om ditt arbete: två saker som fungerar och en fråga.'
      },
      antal:8,
      spar:{
        1:[G.vadSaknas, G.losKort, G.vilkenFraga, G.vilketProblem],
        2:[G.losTvaSteg, G.tvaRakningar, G.fragaForSvar, G.rattaKompis],
        3:[G.strategi, G.ettSvar, G.andraTal, G.losKompis3]
      },
      skriv:{
        uppgift:'Skriv ett eget matematikproblem. Det ska ha tal och en tydlig fråga, och det ska gå att lösa. Hitta på namnen. Lös sedan problemet och skriv svaret.',
        checklista:['Finns det tal i problemet?','Finns det en tydlig fråga?','Går problemet att lösa med talen som står där?','Har du löst problemet själv och skrivit svaret?','Har du hittat på namnen?'],
        exempel:'Du kan börja så här: ”I en skolträdgård finns 4 odlingslådor. I varje låda …”',
        modell:{
          1:'Djurparken har 5 hägn. I varje hägn finns 8 getter. Hur många getter finns det i djurparken? Lösning: 5 · 8 = 40. Svar: Det finns 40 getter.',
          2:'Skolträdgården har 4 odlingslådor med 12 plantor i varje. Sniglar äter upp 15 plantor. Det finns 3 vattenkannor. Hur många plantor finns kvar? Lösning: 4 · 12 = 48 och 48 − 15 = 33. Svar: 33 plantor finns kvar. Vattenkannorna behövs inte för att svara.',
          3:'Det står 7 lyktstolpar längs en gångväg. Det är 5 meter mellan varje stolpe. Hur långt är det från första till sista stolpen? Jag valde strategin rita en bild, eftersom bilden visar att det finns ett mellanrum färre än stolparna. Lösning: 6 · 5 = 30. Svar: 30 meter. Problemet har exakt ett svar, för alla tal som behövs finns med.'
        }
      }
    }
  }
});

})();
/* === SLUT: problemlosning === */
