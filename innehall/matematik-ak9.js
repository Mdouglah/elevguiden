/* ==========================================================
   ELEVGUIDEN – MATEMATIK ÅRSKURS 9
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: taluppfattning-och-tals-anvandning === */
/* === OMRÅDE: taluppfattning-och-tals-anvandning (matematik åk 9) === */
/* Delat skrivs med : som i Lektionsguidens lektioner för åk 7–9. */
(function(){

/* ---------- Hjälpfunktioner ---------- */
const NAMN = ['Amira','Elias','Noah','Sara','Liam','Hiba','Omar','Maja','Leo','Nora','Sami','Mira','Adam','Lea'];
const NEG_INSTR = 'Skriv svaret som ett tal. Minustecken skriver du med -.';
const avr = v => Math.round(v * 1e6) / 1e6;
const r1 = v => Math.round(v * 10) / 10;
/* Rätt svar först, sedan felalternativ utan dubbletter */
const alt = (ratt, fel) => [ratt, ...[...new Set(fel)].filter(f => f !== ratt)].slice(0, 4);
/* Ett tal i grundpotensform: 4,5 och 7 -> 4,5 · 10⁷ */
const gpf = (m, e) => `${fmt(m)} · 10${supStr(e)}`;
/* m · 10^e som vanligt tal, med mellanrum i grupper om tre: 45 000 och 0,000 45 */
function talStr(m, e){
  const s = String(m).replace('.', ''), ip = String(Math.floor(m)).length;
  let punkt = ip + e, siffror = s;
  if (punkt <= 0) { siffror = '0'.repeat(1 - punkt) + siffror; punkt = 1; }
  if (punkt > siffror.length) siffror += '0'.repeat(punkt - siffror.length);
  let hel = siffror.slice(0, punkt).replace(/^0+(?=\d)/, ''), dec = siffror.slice(punkt).replace(/0+$/, '');
  hel = hel.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  dec = dec.replace(/(\d{3})(?=\d)/g, '$1 ');
  return dec ? `${hel},${dec}` : hel;
}
/* Ett slumpat tal som är minst 1 och mindre än 10, med högst en decimal */
const mant = (helChans = 0.4) => { if (Math.random() < helChans) return rnd(2,9); let k; do { k = rnd(11,99); } while (k % 10 === 0); return k / 10; };
/* Kvadratrot med "≈" när den inte går jämnt ut */
/* Tal med exakt en decimal: 9 -> 9,0 */
const d1 = v => v.toFixed(1).replace('.', ',');
const kvadrattal = n => Number.isInteger(Math.sqrt(n));

/* ---------- Del 1: Grundpotensform och prefix (matematik-ak9-grundpotensform) ---------- */
const PREFIX = { 3:['k','kilo'], 6:['M','mega'], 9:['G','giga'], '-3':['m','milli'], '-6':['µ','mikro'], '-9':['n','nano'] };
const G = {
  /* Spår 1 */
  /* Från gamla Elevguiden (POT8.f2), med talen som i lektionen */
  storaTal(){ const m = mant(), e = rnd(3,7), tal = talStr(m, e), ratt = gpf(m, e), fel10 = gpf(avr(m * 10), e - 1);
    return choiceQ({ instr:'Välj talet i grundpotensform.', prompt:`Skriv ${tal} i grundpotensform.`,
      options:alt(ratt, [fel10, gpf(m, e - 1), gpf(m, e + 1), `${fmt(avr(m / 10))} · 10${supStr(e + 1)}`]), answer:ratt,
      hints:['Talet före · 10 ska vara minst 1 och mindre än 10. Var ska decimaltecknet stå då?', `Flytta decimaltecknet så att det blir ${fmt(m)}. Räkna hur många steg du flyttar. Det blir exponenten.`],
      solution:`${tal} = ${fmt(m)} · ${numSp(10 ** e)} = ${ratt}. Decimaltecknet flyttas ${e} steg åt vänster.`,
      diagnose: raw => raw === fel10 || raw.startsWith('0,') ? 'Värdet stämmer, men talet före · 10 ska vara minst 1 och mindre än 10. Vilket tal blir det?' : `Räkna stegen en gång till. Hur många steg flyttas decimaltecknet i ${tal}?` }); },
  /* Från gamla Elevguiden (ROT9.f2) */
  tillTal(){ const m = mant(), e = rnd(2,6), ans = Math.round(m * 10 ** e);
    return numQ({ prompt:`Skriv ${gpf(m, e)} som ett vanligt tal.`, answer:ans,
      hints:[`Exponenten är ${e}. Åt vilket håll flyttas decimaltecknet när exponenten är positiv?`, `Flytta decimaltecknet ${e} steg åt höger i ${fmt(m)} och fyll på med nollor.`],
      solution:`${gpf(m, e)} = ${fmt(m)} · ${numSp(10 ** e)} = ${numSp(ans)}. Decimaltecknet flyttas ${e} steg åt höger.`,
      wrongs:[[Math.round(m * 10 ** (e + 1)), `Decimaltecknet ska flyttas ${e} steg. Hur många steg flyttade du det?`],[Math.round(m * 10 ** (e - 1)), `Decimaltecknet ska flyttas ${e} steg. Hur många steg flyttade du det?`],[avr(m * 10 * e), `Du räknade ${fmt(m)} · 10 · ${e}. Hur mycket är 10${supStr(e)}?`]] }); },
  /* Från gamla Elevguiden (POT8.u2 och ROT9.f3) */
  smaTal(){ const d = rnd(2,9), e = rnd(2,5), tal = talStr(d, -e);
    if (Math.random() < 0.5) { const ratt = gpf(d, -e);
      return choiceQ({ instr:'Välj talet i grundpotensform.', prompt:`Skriv ${tal} i grundpotensform.`,
        options:alt(ratt, [gpf(d, e), gpf(d, -(e - 1)), `0,${d} · 10${supStr(-(e - 1))}`]), answer:ratt,
        hints:[`Är ${tal} större eller mindre än 1? Vad betyder det för exponenten?`, `Flytta decimaltecknet åt höger tills det står ${d}. Räkna stegen. Exponenten blir minus så många steg.`],
        solution:`Decimaltecknet flyttas ${e} steg åt höger: ${tal} = ${ratt}. Ett tal mellan 0 och 1 får negativ exponent.`,
        diagnose: raw => raw.startsWith('0,') ? 'Värdet stämmer, men talet före · 10 ska vara minst 1 och mindre än 10. Vilket tal blir det?' : raw === gpf(d, e) ? `10${supStr(e)} är ett stort tal. Är ${tal} stort eller litet?` : 'Räkna stegen igen. Hur många steg flyttas decimaltecknet åt höger tills det står en siffra före det?' }); }
    const ratt = tal;
    return choiceQ({ instr:'Välj det rätta talet.', prompt:`Skriv ${gpf(d, -e)} som ett decimaltal.`,
      options:alt(ratt, [talStr(d, -e - 1), talStr(d, -e + 1), numSp(d * 10 ** e)]), answer:ratt,
      hints:['En negativ exponent betyder att talet är mindre än 1. Åt vilket håll flyttas decimaltecknet?', `Flytta decimaltecknet ${e} steg åt vänster i ${d} och fyll på med nollor.`],
      solution:`${gpf(d, -e)} = ${tal}. Decimaltecknet flyttas ${e} steg åt vänster.`,
      diagnose: raw => raw === numSp(d * 10 ** e) ? 'Minustecknet i exponenten betyder att talet är mindre än 1. Åt vilket håll ska decimaltecknet flyttas?' : `Räkna stegen igen. Hur många steg ska decimaltecknet flyttas?` }); },
  prefix(){ const [stor, liten, ord, sak, slut] = pick([['km','m','kilo','En promenad är',' lång'],['kg','g','kilo','En väska väger',''],['m','mm','milli','En bräda är',' lång'],['liter','ml','milli','En hink rymmer',''],['kW','W','kilo','En spis drar','']]);
    const v = pick([2,3,4,5,6,1.5,2.5,0.5,0.8,1.2,3.5]), ans = avr(v * 1000), kilo = ord === 'kilo';
    const forklar = kilo ? `${ord} betyder 10³ = 1 000. 1 ${stor} = 1 000 ${liten}.` : `${ord} betyder 10⁻³, alltså en tusendel. 1 ${stor} = 1 000 ${liten}.`;
    return numQ({ instr:`Svara i ${liten}, bara talet.`, prompt:`${sak} ${fmt(v)} ${stor}${slut}. Hur många ${liten} är det?`, answer:ans,
      hints:[kilo ? `Vad betyder prefixet ${ord}?` : `Hur många ${liten} går det på 1 ${stor}? Tänk på vad ${ord} betyder.`, `${forklar} Räkna ${fmt(v)} · 1 000.`],
      solution:`${forklar} ${fmt(v)} · 1 000 = ${numSp(ans)} ${liten}.`,
      wrongs:[[avr(v * 100), '1 000 har tre nollor. Hur många steg ska decimaltecknet flyttas?'],[avr(v * 10), '1 000 har tre nollor. Hur många steg ska decimaltecknet flyttas?']] }); },

  /* Spår 2 */
  skrivOm(){
    if (Math.random() < 0.65) { let k; do { k = rnd(11,99); } while (k % 10 === 0); const e = Math.random() < 0.6 ? rnd(2,6) : -rnd(3,7), m = k / 10, ratt = gpf(m, e + 1);
      return choiceQ({ instr:'Välj talet i grundpotensform.', prompt:`Skriv ${k} · 10${supStr(e)} i grundpotensform.`,
        options:alt(ratt, [gpf(m, e - 1), gpf(m, e), `${fmt(k / 100)} · 10${supStr(e + 2)}`]), answer:ratt,
        hints:[`Är ${k} minst 1 och mindre än 10? Vad behöver du ändra?`, `${k} = ${fmt(m)} · 10. Då blir det ${fmt(m)} · 10 · 10${supStr(e)}.`],
        solution:`${k} · 10${supStr(e)} = ${fmt(m)} · 10¹ · 10${supStr(e)} = ${ratt}. Talet före · 10 blev tio gånger mindre, så exponenten blir ett steg större: ${negStr(e)} + 1 = ${negStr(e + 1)}.`,
        diagnose: raw => raw === gpf(m, e) ? `Talet ${fmt(m)} är tio gånger mindre än ${k}. Vad måste hända med tiopotensen för att värdet ska vara samma?` : raw === gpf(m, e - 1) ? 'Talet före · 10 blev mindre. Ska exponenten då bli större eller mindre?' : 'Talet före · 10 ska vara minst 1 och mindre än 10. Är det det?' }); }
    const d = rnd(2,9), e = -rnd(2,5), ratt = gpf(d, e - 1);
    return choiceQ({ instr:'Välj talet i grundpotensform.', prompt:`Skriv 0,${d} · 10${supStr(e)} i grundpotensform.`,
      options:alt(ratt, [gpf(d, e + 1), gpf(d, e), gpf(d, -(e - 1))]), answer:ratt,
      hints:[`0,${d} är mindre än 1. Vad blir 0,${d} skrivet som ${d} · 10 upphöjt till något?`, `0,${d} = ${d} · 10⁻¹. Då blir det ${d} · 10⁻¹ · 10${supStr(e)}. Lägg ihop exponenterna.`],
      solution:`0,${d} · 10${supStr(e)} = ${d} · 10⁻¹ · 10${supStr(e)} = ${ratt}, eftersom ${negStr(e)} + (−1) = ${negStr(e - 1)}.`,
      diagnose: raw => raw === gpf(d, e + 1) ? `${d} är tio gånger större än 0,${d}. Ska tiopotensen då bli större eller mindre?` : raw === gpf(d, e) ? 'Värdet ändrades när du tog bort nollan. Hur gör du tiopotensen tio gånger mindre?' : 'Talet är mindre än 1. Ska exponenten vara positiv eller negativ?' }); },
  exponent(){ const m = mant(0.25), stort = Math.random() < 0.5, e = stort ? rnd(4,9) : -rnd(3,7), tal = talStr(m, e);
    return numQ({ instr:NEG_INSTR, prompt:`${tal} = ${fmt(m)} · 10ˣ. Vilket tal är x?`, answer:e,
      hints:[`Är ${tal} större eller mindre än 1? Blir exponenten positiv eller negativ?`, `Räkna hur många steg decimaltecknet flyttas för att ${tal} ska bli ${fmt(m)}.`],
      solution:`Decimaltecknet flyttas ${Math.abs(e)} steg åt ${stort ? 'vänster' : 'höger'}. ${tal} = ${gpf(m, e)}, så x = ${negStr(e)}.${stort ? '' : ' Tal mellan 0 och 1 får negativ exponent.'}`,
      wrongs:[[-e, stort ? 'Talet är större än 1. Ska exponenten vara positiv eller negativ?' : 'Talet är mindre än 1. Ska exponenten vara positiv eller negativ?'],[e + 1, 'Räkna stegen igen. Hur många siffror passerar decimaltecknet?'],[e - 1, 'Räkna stegen igen. Hur många siffror passerar decimaltecknet?']] }); },
  prefixGpf(){ const p = pick([3,6,9,-3,-6,-9]), [bok, ord] = PREFIX[p], bas = p === 6 || p === 9 ? 'W' : p === 3 || p === -3 ? pick(['m','g']) : 'm';
    const enhet = bok + bas, m = pick([1.2,2.5,3,4,6.4,7,8.5,1.5,2]), s = rnd(-2,2), v = talStr(m, s), ratt = `${gpf(m, p + s)} ${bas}`;
    const fel = [`${gpf(m, s - p)} ${bas}`, `${gpf(m, p + s - 1)} ${bas}`, `${gpf(m, p + s + 1)} ${bas}`];
    return choiceQ({ instr:'Välj det rätta svaret.', prompt:`Skriv ${v} ${enhet} i ${bas} i grundpotensform.`,
      options:alt(ratt, fel), answer:ratt,
      hints:[`Vad betyder prefixet ${ord} (${bok}) som tiopotens?`, `${ord} = 10${supStr(p)}. Skriv först ${v} i grundpotensform: ${gpf(m, s)}. Gångra sedan med 10${supStr(p)} och lägg ihop exponenterna.`],
      solution:`${v} ${enhet} = ${gpf(m, s)} · 10${supStr(p)} ${bas} = ${ratt}, eftersom ${negStr(s)} + ${negPar(p)} = ${negStr(p + s)}.`,
      diagnose: raw => raw === fel[0] ? `${ord} betyder 10${supStr(p)}. Ska den exponenten läggas till eller dras bort?` : `Skriv ${v} i grundpotensform först. Vilken exponent får det, och vad blir den tillsammans med ${negStr(p)}?` }); },
  jamfor(){ const start = rnd(-8,4), ex = shuffle([start, start + rnd(1,2), start + rnd(3,4)]);
    let ms; do { ms = ex.map(() => mant(0.5)); } while (new Set(ms).size < 3);
    const tal = ex.map((e, i) => [gpf(ms[i], e), ms[i] * 10 ** e]), storst = Math.random() < 0.5;
    const svar = tal.reduce((a, b) => (storst ? b[1] > a[1] : b[1] < a[1]) ? b : a);
    return choiceQ({ instr:`Välj det tal som är ${storst ? 'störst' : 'minst'}.`, prompt:`Vilket tal är ${storst ? 'störst' : 'minst'}: ${andList(tal.map(t => t[0])).replace(' och ', ' eller ')}?`,
      options:tal.map(t => t[0]), answer:svar[0],
      hints:[`Titta först på exponenterna. Vilken exponent är ${storst ? 'störst' : 'minst'}? Tänk på att −3 är större än −5.`, 'Exponenten avgör storleksordningen. Talet före · 10 spelar bara roll när exponenterna är lika.'],
      solution:`Exponenterna är ${andList(ex.map(negStr))}. ${storst ? 'Störst' : 'Minst'} exponent har ${svar[0]}, så det talet är ${storst ? 'störst' : 'minst'}. Talet före · 10 är alltid mindre än 10, så det kan inte ändra ordningen.`,
      diagnose: () => `Jämför exponenterna först. Ett steg i exponenten är tio gånger så mycket. Vilken exponent är ${storst ? 'störst' : 'minst'}?` }); },

  /* Spår 3 */
  /* Från gamla Elevguiden (POT8.u3 och ROT9.u2) */
  ganger(){ const [a, b] = pick([[2,3],[3,3],[2,4],[1.5,4],[2,5],[4,5],[5,6],[3,4],[2.5,4],[5,8],[1.2,3]]);
    let m, n; do { m = rnd(-6,8); n = rnd(-6,8); } while (m === 0 || n === 0 || m + n === 0 || (m > 0 && n > 0 && Math.random() < 0.4));
    const p = avr(a * b), stor = p >= 10, mm = stor ? avr(p / 10) : p, ee = m + n + (stor ? 1 : 0), ratt = gpf(mm, ee);
    const ejGpf = stor ? gpf(p, m + n) : null;
    const fel = [stor ? ejGpf : gpf(mm, m + n + 1), gpf(mm, m * n), gpf(avr(a + b), m + n), stor ? gpf(mm, m + n) : gpf(mm, m + n - 1)];
    return choiceQ({ instr:'Välj svaret i grundpotensform.', prompt:`Räkna ut (${gpf(a, m)}) · (${gpf(b, n)}). Svara i grundpotensform.`,
      options:alt(ratt, fel), answer:ratt,
      hints:['Gångra talen för sig och tiopotenserna för sig. Vad händer med exponenterna när du gångrar?', `${fmt(a)} · ${fmt(b)} = ${fmt(p)} och 10${supStr(m)} · 10${supStr(n)} = 10${supStr(m + n)}.${stor ? ` Är ${fmt(p)} mindre än 10?` : ''}`],
      solution:`${fmt(a)} · ${fmt(b)} = ${fmt(p)} och ${negStr(m)} + ${negPar(n)} = ${negStr(m + n)}.${stor ? ` ${fmt(p)} · 10${supStr(m + n)} är inte grundpotensform. ${fmt(p)} = ${fmt(mm)} · 10, så svaret blir ${ratt}.` : ` Svaret är ${ratt}.`}`,
      diagnose: raw => raw === ejGpf ? `Värdet stämmer, men ${fmt(p)} är inte mindre än 10. Hur skriver du ${fmt(p)} som ett tal mellan 1 och 10 gånger 10?` : raw === gpf(mm, m * n) ? 'När du gångrar potenser med samma bas, ska exponenterna gångras eller läggas ihop?' : 'Gångra talen med varandra och lägg ihop exponenterna. Är talet före · 10 mellan 1 och 10?' }); },
  /* Från gamla Elevguiden (ROT9.u1), här med : som i lektionen */
  delat(){ const [a, b] = pick([[8,2],[9,3],[6,2],[6,3],[8,4],[2,8],[3,6],[1.2,4],[7.5,2.5],[2,5],[9,4.5]]);
    let m, n; do { m = rnd(-7,9); n = rnd(-7,7); } while (m === 0 || n === 0 || m === n);
    const p = avr(a / b), liten = p < 1, mm = liten ? avr(p * 10) : p, ee = m - n - (liten ? 1 : 0), ratt = gpf(mm, ee), ejGpf = liten ? gpf(p, m - n) : null;
    const fel = [liten ? ejGpf : gpf(mm, m - n - 1), gpf(mm, m + n), a > b ? gpf(avr(a - b), m - n) : gpf(avr(a * b), m - n), liten ? gpf(mm, m - n) : gpf(mm, m - n + 1)];
    return choiceQ({ instr:'Välj svaret i grundpotensform.', prompt:`Räkna ut (${gpf(a, m)}) : (${gpf(b, n)}). Svara i grundpotensform.`,
      options:alt(ratt, fel), answer:ratt,
      hints:['Dela talen för sig och tiopotenserna för sig. Vad händer med exponenterna när du delar?', `${fmt(a)} : ${fmt(b)} = ${fmt(p)} och ${negStr(m)} − ${negPar(n)} = ${negStr(m - n)}.${liten ? ` Är ${fmt(p)} minst 1?` : ''}`],
      solution:`${fmt(a)} : ${fmt(b)} = ${fmt(p)} och 10${supStr(m)} : 10${supStr(n)} = 10${supStr(m - n)}.${liten ? ` ${fmt(p)} är mindre än 1. ${fmt(p)} = ${fmt(mm)} · 10⁻¹, så svaret blir ${ratt}.` : ` Svaret är ${ratt}.`}`,
      diagnose: raw => raw === ejGpf ? `Värdet stämmer, men ${fmt(p)} är mindre än 1. Hur skriver du det som ett tal mellan 1 och 10 gånger 10⁻¹?` : raw === gpf(mm, m + n) ? 'När du delar potenser med samma bas, ska exponenterna läggas ihop eller dras ifrån?' : `Dela talen och dra bort exponenterna. Vad blir ${negStr(m)} − ${negPar(n)}?` }); },
  vilketSant(){
    const SANT = [['0,000 52 = 5,2 · 10⁻⁴','Decimaltecknet flyttas 4 steg åt höger, och talet är mindre än 1.'],['6 400 000 = 6,4 · 10⁶','Decimaltecknet flyttas 6 steg åt vänster.'],['3 mm = 3 · 10⁻³ m','milli betyder 10⁻³.'],['2 · 10⁻³ är större än 9 · 10⁻⁵','−3 är större än −5, så 2 · 10⁻³ = 0,002 är större än 0,000 09.'],['1 µm = 1 000 nm','10⁻⁶ : 10⁻⁹ = 10³ = 1 000.'],['7,1 · 10³ = 7 100','Decimaltecknet flyttas 3 steg åt höger.'],['5 GW = 5 · 10⁹ W','giga betyder 10⁹.'],['(2 · 10³) · (3 · 10⁻⁵) = 6 · 10⁻²','2 · 3 = 6 och 3 + (−5) = −2.']];
    const FALSKT = [['0,000 52 = 5,2 · 10⁴','Talet är mindre än 1, så exponenten ska vara negativ: 5,2 · 10⁻⁴.'],['64 · 10⁵ är skrivet i grundpotensform','64 är inte mindre än 10. Rätt är 6,4 · 10⁶.'],['0,5 · 10³ är skrivet i grundpotensform','0,5 är mindre än 1. Rätt är 5 · 10².'],['(3 · 10⁴) · (2 · 10⁵) = 6 · 10²⁰','Exponenterna läggs ihop: 6 · 10⁹.'],['9 · 10⁻⁵ är större än 2 · 10⁻³','−3 är större än −5, så 2 · 10⁻³ är störst.'],['1 km = 10⁶ m','kilo betyder 10³, så 1 km = 10³ m.'],['10⁻² = −100','10⁻² = 0,01. En negativ exponent ger ett litet positivt tal.'],['4 · 10⁻³ = 0,000 4','4 · 10⁻³ = 0,004. Decimaltecknet flyttas 3 steg, inte 4.']];
    const s = pick(SANT), f = shuffle(FALSKT).slice(0, 2), alla = [s, ...f];
    return choiceQ({ instr:'Välj det påstående som stämmer.', prompt:'Bara ett av påståendena stämmer. Vilket?', options:alla.map(x => x[0]), answer:s[0],
      hints:['Kontrollera varje påstående. Är talet före · 10 mellan 1 och 10? Stämmer tecknet i exponenten?', 'Stora tal har positiv exponent och tal mellan 0 och 1 negativ. Vid gånger läggs exponenterna ihop.'],
      solution:`${s[0]} stämmer. ${s[1]} De andra stämmer inte: ${f.map(x => x[1]).join(' ')}`,
      diagnose: raw => { const x = f.find(y => y[0] === raw); return x ? `Kontrollera: ${x[1]} Vilket av de andra påståendena stämmer?` : null; } }); },
  ljuset(){ const t = rnd(0,2);
    if (t === 0) { const [plats, m, e] = pick([['solen',1.5,11],['Mars, när Mars är som närmast,',6,10],['Saturnus, när Saturnus är som närmast,',1.2,12]]);
      const sek = m * 10 ** e / (3 * 10 ** 8), min = sek / 60, ans = r1(min);
      return numQ({ instr:'Svara i minuter. Avrunda till en decimal.', prompt:`Ljuset färdas ungefär 3 · 10⁸ m på en sekund. Avståndet från jorden till ${plats} är ungefär ${gpf(m, e)} m. Hur många minuter tar det för ljuset att färdas den sträckan?`, answer:ans,
        hints:['Hur många sekunder tar det? Dela sträckan med hur långt ljuset färdas på en sekund.', `${gpf(m, e)} : (3 · 10⁸) = ${fmt(m / 3)} · 10${supStr(e - 8)} = ${numSp(sek)} sekunder. Hur många minuter är det?`],
        solution:`${gpf(m, e)} : (3 · 10⁸) = ${fmt(m / 3)} · 10${supStr(e - 8)} = ${numSp(sek)} s. ${numSp(sek)} : 60 ≈ ${fmt(Math.round(min * 100) / 100)} ≈ ${fmt(ans)} minuter.`,
        wrongs:[[sek, 'Det är antalet sekunder. Hur många minuter är det?'],[r1(m * 10 ** e / 3e8 / 3600), 'Du delade med 3 600. Hur många sekunder är en minut?']] }); }
    if (t === 1) { const [sak, v, fran, till, p1, p2, slut, o1, o2] = pick([['En röd blodkropp är ungefär',7,'µm','nm',-6,-9,' bred','mikro','nano'],['En bakterie är ungefär',2,'µm','nm',-6,-9,' lång','mikro','nano'],['Ett hårstrå är ungefär',0.08,'mm','µm',-3,-6,' tjockt','milli','mikro'],['Ett pappersark är ungefär',0.1,'mm','µm',-3,-6,' tjockt','milli','mikro']]);
      const ans = avr(v * 10 ** (p1 - p2));
      return numQ({ instr:`Svara i ${till}, bara talet.`, prompt:`${sak} ${fmt(v)} ${fran}${slut}. Hur många ${till} är det?`, answer:ans,
        hints:[`Vilken tiopotens betyder ${o1}, och vilken betyder ${o2}?`, `${fran} = 10${supStr(p1)} m och ${till} = 10${supStr(p2)} m. 10${supStr(p1)} : 10${supStr(p2)} = 10${supStr(p1 - p2)} = 1 000. Alltså är 1 ${fran} = 1 000 ${till}.`],
        solution:`1 ${fran} = 10${supStr(p1)} m och 1 ${till} = 10${supStr(p2)} m. Det skiljer 10³ = 1 000 gånger. ${fmt(v)} · 1 000 = ${numSp(ans)} ${till}.`,
        wrongs:[[avr(v / 1000), `Är en ${till} större eller mindre än en ${fran}? Ska antalet bli större eller mindre?`],[avr(v * 100), '1 000 har tre nollor. Hur många steg ska decimaltecknet flyttas?']] }); }
    const ans = 390;
    return numQ({ instr:'Avrunda till hela tiotal. Du får använda miniräknare.', prompt:'Avståndet till solen är ungefär 1,5 · 10¹¹ m och avståndet till månen är ungefär 3,84 · 10⁸ m. Hur många gånger längre bort är solen än månen?', answer:ans,
      hints:['Hur jämför du två tal för att se hur många gånger större det ena är? Vilket räknesätt?', 'Räkna 1,5 · 10¹¹ : (3,84 · 10⁸). Dela talen för sig och tiopotenserna för sig: 1,5 : 3,84 och 10¹¹ : 10⁸.'],
      solution:'1,5 : 3,84 ≈ 0,39 och 10¹¹ : 10⁸ = 10³. 0,39 · 10³ ≈ 390. Solen är ungefär 390 gånger längre bort än månen.',
      wrongs:[[39, 'Kontrollera tiopotensen: 10¹¹ : 10⁸ = 10³. Vad blir 0,39 · 1 000?'],[3900, 'Kontrollera tiopotensen: 10¹¹ : 10⁸ = 10³. Vad blir 0,39 · 1 000?']] }); }
};

/* ---------- Del 2: Kvadratrötter (matematik-ak9-kvadratrotter) ---------- */
const IRR = ['√2','√3','√5','√7','√10','√12','√15','√20'], IRR2 = ['√18','π','√50','√0,5','√8','√27'];
const RAT = ['√16','√9','0,5','3/4','√25','1,5','√36','√49'], RAT2 = ['√25','1/3','2,5','0,333…','√0,36','√1,44','−4','0,121212…'];
const K = {
  /* Spår 1 */
  /* Från gamla Elevguiden (ROT9.g1) */
  rot(){ const r = Math.random() < 0.1 ? pick([20,30]) : rnd(4,15), n = r * r;
    return numQ({ prompt:`Vad är √${n}?`, answer:r,
      hints:[`Vilket tal gånger sig självt blir ${n}?`, `Pröva dig fram, till exempel ${r - 1} · ${r - 1} = ${(r - 1) ** 2}. Är det för lite eller för mycket?`],
      solution:`${r} · ${r} = ${n}, så √${n} = ${r}.`,
      wrongs:[[n / 2, `Kvadratroten är inte hälften av talet. Vilket tal gånger sig självt blir ${n}?`]] }); },
  /* Från gamla Elevguiden (ROT9.g2) */
  kvadrat(){
    if (Math.random() < 0.5) { const a = rnd(11,20);
      return numQ({ prompt:`Räkna ut ${a}².`, answer:a * a,
        hints:[`Vad betyder den lilla tvåan i ${a}²?`, `${a}² = ${a} · ${a}.`],
        solution:`${a}² = ${a} · ${a} = ${a * a}. Därför är √${a * a} = ${a}.`,
        wrongs:[[2 * a, `${a}² betyder ${a} · ${a}, inte ${a} · 2. Vad blir ${a} · ${a}?`]] }); }
    const r = rnd(4,12), n = r * r, fel = shuffle([n - 1, n + 1, n + 2, n - 2, 2 * r * 3, r * 10].filter(x => !kvadrattal(x) && x !== n)).slice(0, 3);
    return choiceQ({ instr:'Välj kvadrattalet.', prompt:`Vilket av talen är ett kvadrattal?`, options:[`${n}`, ...fel.map(String)], answer:`${n}`,
      hints:['Ett kvadrattal är ett heltal gånger sig självt. Vilka kvadrattal kan du utantill?', `Pröva ${r - 1} · ${r - 1}, ${r} · ${r} och ${r + 1} · ${r + 1}. Vilket tal i listan får du?`],
      solution:`${r} · ${r} = ${n}, så ${n} är ett kvadrattal och √${n} = ${r}. De andra talen går inte att skriva som ett heltal gånger sig självt.`,
      diagnose: raw => `${raw} ligger mellan två kvadrattal men är inte själv ett. Vilket heltal gånger sig självt finns i listan?` }); },
  /* Från gamla Elevguiden (ROT9.g3) */
  mellan(){ let n; do { n = rnd(5,150); } while (kvadrattal(n));
    const k = Math.floor(Math.sqrt(n)), o = a => `${a} och ${a + 1}`, h = Math.floor(n / 2);
    const andra = shuffle([-2,-1,1,2].filter(d => k + d >= 1)).slice(0, 2).map(d => k + d), opts = [o(k), ...andra.map(o), o([k, ...andra].includes(h) ? k + 3 : h)];
    return choiceQ({ instr:'Välj de två heltalen.', prompt:`Mellan vilka två heltal ligger √${n}?`, options:opts, answer:o(k),
      hints:[`Vilka kvadrattal ligger närmast ${n}, ett under och ett över?`, `${k}² = ${k * k} och ${k + 1}² = ${(k + 1) ** 2}. ${n} ligger mellan dem.`],
      solution:`${k}² = ${k * k} och ${k + 1}² = ${(k + 1) ** 2}. Eftersom ${k * k} < ${n} < ${(k + 1) ** 2} ligger √${n} mellan ${k} och ${k + 1}.`,
      diagnose: () => `Kvadratroten är inte hälften av talet. Vilka kvadrattal ligger närmast ${n}?` }); },
  sortera(){ const fragaIrr = Math.random() < 0.5;
    const ratt = fragaIrr ? pick(IRR) : pick(RAT), fel = shuffle(fragaIrr ? RAT : [...IRR, 'π']).slice(0, 3);
    const varfor = { '√16':'√16 = 4.', '√9':'√9 = 3.', '0,5':'0,5 = 1/2.', '3/4':'3/4 är ett bråk.', '√25':'√25 = 5.', '1,5':'1,5 = 3/2.', '√36':'√36 = 6.', '√49':'√49 = 7.' };
    return choiceQ({ instr:`Välj det tal som är ${fragaIrr ? 'irrationellt' : 'rationellt'}.`, prompt:`Vilket av talen är ${fragaIrr ? 'ett irrationellt' : 'ett rationellt'} tal?`, options:[ratt, ...fel], answer:ratt,
      hints:['Ett rationellt tal kan skrivas som ett bråk. Vilka rötter blir heltal?', 'Kvadratroten ur ett tal som inte är ett kvadrattal har decimaler som aldrig tar slut och inte upprepas. Den är irrationell. Det är π också.'],
      solution: fragaIrr ? `${ratt} är irrationellt, eftersom ${ratt.slice(1)} inte är ett kvadrattal. Decimalerna tar aldrig slut och upprepas inte. De andra talen kan skrivas som bråk.` : `${ratt} är rationellt. ${varfor[ratt]} De andra är irrationella: rötter ur tal som inte är kvadrattal, och π.`,
      diagnose: raw => fragaIrr ? `${raw} är rationellt, eftersom det kan skrivas som ett bråk. Vilket tal har decimaler som aldrig tar slut och aldrig upprepas?` : `${raw} har decimaler som aldrig tar slut och inte upprepas. Vilket tal kan skrivas som ett bråk?` }); },

  /* Spår 2 */
  /* Från gamla Elevguiden (ROT9.f1), med varianterna från lektionen */
  raknaMed(){ const t = rnd(0,3);
    if (t === 0) { const a = rnd(2,9), b = rnd(2,9);
      return numQ({ prompt:`Räkna ut √${a * a} + √${b * b}.`, answer:a + b,
        hints:['Ta roten ur varje tal för sig. Vad är den första roten?', `√${a * a} = ${a}. Vad är √${b * b}?`],
        solution:`√${a * a} + √${b * b} = ${a} + ${b} = ${a + b}.`,
        wrongs:[[avr(Math.sqrt(a * a + b * b)), 'Du lade ihop talen under rottecknen först. Får man det? Vad blir det om du tar roten ur vart och ett för sig?']] }); }
    if (t === 1) { const [a, b, c] = pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17]]);
      return numQ({ prompt:`Räkna ut √(${a * a} + ${b * b}).`, answer:c,
        hints:['Vad ska räknas först, det som står inom parentesen eller roten?', `${a * a} + ${b * b} = ${c * c}. Vad är √${c * c}?`],
        solution:`√(${a * a} + ${b * b}) = √${c * c} = ${c}. Det blir inte samma som √${a * a} + √${b * b} = ${a + b}.`,
        wrongs:[[a + b, `Du tog roten ur talen var för sig. Parentesen ska räknas först. Vad blir ${a * a} + ${b * b}?`]] }); }
    if (t === 2) { const n = pick([2,3,5,7,10,13,17]);
      return numQ({ prompt:`Räkna ut (√${n})².`, answer:n,
        hints:[`(√${n})² betyder √${n} · √${n}. Vad betyder √${n}?`, `√${n} är det tal som gånger sig självt blir ${n}.`],
        solution:`(√${n})² = √${n} · √${n} = ${n}. Att ta roten ur och att upphöja till 2 tar ut varandra.`,
        wrongs:[[n * n, `Du räknade ${n} · ${n}. Vad är √${n} · √${n}?`],[2 * n, 'Exponenten 2 betyder inte gånger 2. Vad är √n · √n?']] }); }
    const [n, r] = pick([['0,09',0.3],['0,64',0.8],['0,25',0.5],['1,44',1.2],['0,16',0.4],['0,49',0.7]]);
    return numQ({ prompt:`Räkna ut √${n}.`, answer:r,
      hints:[`Vilket tal gånger sig självt blir ${n}? Tänk på hur många decimaler svaret får.`, `${fmt(r)} · ${fmt(r)} = ${n}. Kontrollera: ett tal med en decimal gånger sig självt får två decimaler.`],
      solution:`${fmt(r)} · ${fmt(r)} = ${n}, så √${n} = ${fmt(r)}.`,
      wrongs:[[avr(r / 10), `Kontrollera: vad blir ${fmt(avr(r / 10))} · ${fmt(avr(r / 10))}? Hur många decimaler får det?`],[avr(r * r / 2), 'Kvadratroten är inte hälften. Vilket tal gånger sig självt blir talet?']] }); },
  uppskatta(){ let n, s; do { n = rnd(10,150); s = Math.sqrt(n); } while (kvadrattal(n) || Math.abs((s * 10) % 1 - 0.5) < 0.12);
    const k = Math.floor(s), ans = r1(s), w = [[k, `${k} är för lite, eftersom ${k}² = ${k * k}. Hur mycket mer än ${k} är roten?`]];
    if (Math.floor(s * 10) / 10 !== ans && Math.floor(s * 10) / 10 !== k) w.push([Math.floor(s * 10) / 10, 'Titta på nästa decimal. Ska du avrunda uppåt eller nedåt?']);
    const lo = r1(ans - 0.1), hi = r1(ans + 0.1);
    return numQ({ instr:'Avrunda till en decimal.', prompt:`Uppskatta √${n} med en decimal. Kontrollera sedan med miniräknare.`, answer:ans,
      hints:[`Mellan vilka heltal ligger √${n}? Ligger ${n} närmare ${k * k} eller ${(k + 1) ** 2}?`, `Pröva: ${fmt(ans)}² = ${fmt(avr(ans * ans))}. Jämför med ${fmt(lo)}² = ${fmt(avr(lo * lo))} och ${fmt(hi)}² = ${fmt(avr(hi * hi))}.`],
      solution:`${k}² = ${k * k} och ${k + 1}² = ${(k + 1) ** 2}, så roten ligger mellan ${k} och ${k + 1}. √${n} ≈ ${fmt(Math.round(s * 1000) / 1000)} ≈ ${fmt(ans)}.`,
      wrongs:w }); },
  sortera2(){ const fragaIrr = Math.random() < 0.5;
    const ratt = fragaIrr ? pick(IRR2) : pick(RAT2), fel = shuffle(fragaIrr ? RAT2 : IRR2).slice(0, 3);
    const varfor = { '√25':'√25 = 5.', '1/3':'1/3 är ett bråk. Decimalerna 0,333… tar aldrig slut, men de upprepas.', '2,5':'2,5 = 5/2.', '0,333…':'0,333… = 1/3. Decimalerna upprepas.', '√0,36':'√0,36 = 0,6.', '√1,44':'√1,44 = 1,2.', '−4':'−4 = −4/1. Heltal är rationella.', '0,121212…':'0,121212… upprepar 12 hela tiden. Upprepade decimaler är rationella.' };
    return choiceQ({ instr:`Välj det tal som är ${fragaIrr ? 'irrationellt' : 'rationellt'}.`, prompt:`Vilket av talen är ${fragaIrr ? 'ett irrationellt' : 'ett rationellt'} tal?`, options:[ratt, ...fel], answer:ratt,
      hints:['Kan talet skrivas som ett bråk? Decimaler som upprepas i ett mönster går att skriva som bråk.', 'Räkna ut rötterna. Blir det ett heltal eller ett tal med ändliga decimaler, som √1,44 = 1,2? Roten ur ett heltal som inte är ett kvadrattal är irrationell, och π är också irrationellt. Roten ur ett decimaltal är rationell bara om decimaltalet kan skrivas som ett bråk i kvadrat.'],
      solution: fragaIrr ? `${ratt} är irrationellt. ${ratt === 'π' ? 'Decimalerna i π tar aldrig slut och upprepas inte.' : ratt === '√0,5' ? '0,5 = 1/2, och 1/2 går inte att skriva som ett bråk i kvadrat. Därför tar decimalerna i √0,5 ≈ 0,707 aldrig slut och upprepas inte.' : `${ratt.slice(1)} är inte ett heltal i kvadrat, så decimalerna tar aldrig slut och upprepas inte.`} De andra talen kan skrivas som bråk.` : `${ratt} är rationellt. ${varfor[ratt]} De andra är irrationella.`,
      diagnose: raw => fragaIrr ? `${raw} är rationellt, eftersom det kan skrivas som ett bråk. Vilket tal har decimaler som aldrig tar slut och aldrig upprepas?` : `${raw} har decimaler som aldrig tar slut och inte upprepas. Vilket tal kan skrivas som ett bråk?` }); },
  /* En variant kommer från gamla Elevguiden (ROT9.u3) */
  mattan(){
    if (Math.random() < 0.5) { const [A, s] = pick([['6,25',2.5],['2,25',1.5],['12,25',3.5],['0,64',0.8],['1,44',1.2],['20,25',4.5]]), sak = pick(['matta','duk','filt']);
      return numQ({ instr:'Svara i meter, bara talet.', prompt:`En kvadratisk ${sak} har arean ${A} m². Hur lång är en sida?`, answer:s,
        hints:['Arean av en kvadrat är sidan · sidan. Vilket räknesätt går baklänges?', `Sidan är √${A}. Pröva ${fmt(Math.floor(s))} · ${fmt(Math.floor(s))} och ${fmt(Math.floor(s) + 1)} · ${fmt(Math.floor(s) + 1)}. Roten ligger mellan dem.`],
        solution:`Sidan är √${A} = ${fmt(s)} m, eftersom ${fmt(s)} · ${fmt(s)} = ${A}.`,
        wrongs:[[avr(parseFloat(A.replace(',', '.')) / 4), 'Du delade arean med 4. Det gäller för omkretsen. Vilket tal gånger sig självt blir arean?'],[avr(parseFloat(A.replace(',', '.')) / 2), 'Kvadratroten är inte hälften. Vilket tal gånger sig självt blir arean?']] }); }
    const s = rnd(4,15), A = s * s;
    return numQ({ instr:'Svara i meter, bara talet.', prompt:`En kvadratisk gräsmatta har arean ${A} m². Hur lång är omkretsen?`, answer:4 * s,
      hints:['Hur lång är en sida? Arean av en kvadrat är sidan · sidan.', `Sidan är √${A} = ${s} m. Omkretsen är fyra sidor.`],
      solution:`Sidan: √${A} = ${s} m. Omkretsen: 4 · ${s} = ${4 * s} m.`,
      wrongs:[[s, 'Det är en sida. Hur många sidor har kvadraten?'],[A / 4, 'Du delade arean med 4. Hur lång är en sida först?'],[4 * A, 'Arean är inte en sida. Vad är √arean?']] }); },

  /* Spår 3 */
  regel(){ const [a, b, ganger] = pick([[2,8,true],[3,12,true],[5,20,true],[2,18,true],[3,27,true],[2,32,true],[50,2,false],[72,2,false],[75,3,false],[48,3,false],[98,2,false]]);
    const ans = ganger ? Math.sqrt(a * b) : Math.sqrt(a / b), op = ganger ? '·' : ':', inne = ganger ? a * b : a / b;
    return numQ({ prompt:`Räkna ut √${a} ${op} √${b}.`, answer:ans,
      hints:[`√${a} och √${b} är irrationella. Kan du räkna ihop dem under ett rottecken, som √4 ${op} √9 = √(4 ${op} 9)?`, `√${a} ${op} √${b} = √(${a} ${op} ${b}) = √${inne}.`],
      solution:`√${a} ${op} √${b} = √(${a} ${op} ${b}) = √${inne} = ${ans}. Regeln gäller för gånger och delat, men inte för plus.`,
      wrongs:[[inne, `Det är talet under rottecknet. Vad är √${inne}?`],[ganger ? a + b : a - b, `Du räknade med talen utan rötter. Vad blir √(${a} ${op} ${b})?`]] }); },
  vilketSant(){
    const SANT = [['√4 · √9 = √36','√4 · √9 = 2 · 3 = 6 och √36 = 6.'],['√50 : √2 = 5','√50 : √2 = √25 = 5.'],['(√7)² = 7','√7 · √7 = 7.'],['√0,49 = 0,7','0,7 · 0,7 = 0,49.'],['√2 · √8 = 4','√2 · √8 = √16 = 4.'],['√40 ligger mellan 6 och 7','6² = 36 och 7² = 49.']];
    const FALSKT = [['√9 + √16 = √25','√9 + √16 = 3 + 4 = 7, men √25 = 5. Regeln gäller inte för plus.'],['√0,4 = 0,2','0,2 · 0,2 = 0,04, inte 0,4.'],['√2 = 1,414','1,414² = 1,999396. √2 är irrationell, så 1,414 är bara ett närmevärde.'],['√100 = 50','√100 = 10, eftersom 10 · 10 = 100.'],['√36 − √4 = √32','√36 − √4 = 6 − 2 = 4, men √32 är inte 4.'],['(√5)² = 25','√5 · √5 = 5.'],['√90 ligger mellan 8 och 9','9² = 81 och 10² = 100, så √90 ligger mellan 9 och 10.']];
    const s = pick(SANT), f = shuffle(FALSKT).slice(0, 2), alla = [s, ...f];
    return choiceQ({ instr:'Välj det påstående som stämmer.', prompt:'Bara ett av påståendena stämmer. Vilket?', options:alla.map(x => x[0]), answer:s[0],
      hints:['Räkna ut båda sidor i varje påstående. Blir de lika?', 'Kom ihåg: √a · √b = √(a · b), men √a + √b är inte √(a + b).'],
      solution:`${s[0]} stämmer. ${s[1]} De andra stämmer inte: ${f.map(x => x[1]).join(' ')}`,
      diagnose: raw => { const x = f.find(y => y[0] === raw); return x ? `Kontrollera: ${x[1]} Vilket av de andra påståendena stämmer?` : null; } }); },
  mellanDec(){ let n, s; do { n = rnd(3,99); s = Math.sqrt(n); } while (kvadrattal(n) || Math.abs((s * 10) % 1) < 0.03 || Math.abs((s * 10) % 1) > 0.97);
    const lo = Math.floor(s * 10) / 10, o = a => `${d1(a)} och ${d1(r1(a + 0.1))}`, k = Math.floor(s);
    const opts = [o(lo), ...shuffle([-0.3,-0.2,-0.1,0.1,0.2,0.3]).slice(0, 3).map(d => o(r1(lo + d)))];
    return choiceQ({ instr:'Välj de två talen.', prompt:`√${n} ligger mellan två tal med en decimal som skiljer 0,1. Vilka?`, options:opts, answer:o(lo),
      hints:[`Mellan vilka heltal ligger √${n}? Pröva sedan tal med en decimal i kvadrat.`, `${d1(lo)}² = ${fmt(avr(lo * lo))} och ${d1(r1(lo + 0.1))}² = ${fmt(avr(r1(lo + 0.1) ** 2))}. Ligger ${n} mellan dem?`],
      solution:`${d1(lo)}² = ${fmt(avr(lo * lo))} och ${d1(r1(lo + 0.1))}² = ${fmt(avr(r1(lo + 0.1) ** 2))}. ${n} ligger mellan, så √${n} ligger mellan ${o(lo)}. Man kan fortsätta med fler decimaler, men det tar aldrig slut eftersom √${n} är irrationell.`,
      diagnose: raw => { const a = parseFloat(raw.replace(',', '.')); return `Räkna ${d1(a)}². Är det mindre eller större än ${n}?`; } }); },
  dubbel(){ const t = rnd(0,2);
    if (t === 0) { const A = pick([2,3,5,6,7,8]), k = pick([2,3]);
      return numQ({ instr:'Svara i cm², bara talet.', prompt:`En kvadrat har arean ${A} cm². En annan kvadrat har ${k === 2 ? 'dubbelt' : 'tre gånger'} så lång sida. Vilken area har den?`, answer:A * k * k,
        hints:[`Om sidan är s, vad blir arean när sidan är ${k}s?`, `Arean blir ${k}s · ${k}s = ${k * k} · s · s. Den blir ${k * k} gånger så stor.`],
        solution:`Den första sidan är √${A} cm. Den nya sidan är ${k} · √${A} cm. Arean blir ${k} · ${k} · ${A} = ${A * k * k} cm².`,
        wrongs:[[A * k, `Arean blir inte bara ${k} gånger så stor. Vad blir ${k}s · ${k}s?`]] }); }
    if (t === 1) { const k = pick([2,3,4,5]), A = pick([2,3,5]);
      return numQ({ instr:'Skriv svaret som ett tal.', prompt:`Kvadrat A har arean ${A} cm² och kvadrat B har arean ${A * k * k} cm². Hur många gånger längre är sidan i B än sidan i A?`, answer:k,
        hints:['Sidan är kvadratroten ur arean. Hur kan du jämföra √A och √B?', `√${A * k * k} : √${A} = √(${A * k * k} : ${A}) = √${k * k}.`],
        solution:`√${A * k * k} : √${A} = √${k * k} = ${k}. Sidan i B är ${k} gånger så lång, fast arean är ${k * k} gånger så stor.`,
        wrongs:[[k * k, `Det är hur många gånger större arean är. Hur förhåller sig sidorna?`]] }); }
    const k = pick([2,3,4,5]), namn = pick(NAMN);
    return numQ({ instr:'Skriv svaret som ett tal.', prompt:`${namn} vill rita en kvadrat med ${k * k} gånger så stor area som en kvadrat med sidan 1 cm. Hur lång ska sidan vara i cm?`, answer:k,
      hints:[`Arean av den lilla kvadraten är 1 cm². Vilken area ska den stora ha?`, `Den stora ska ha arean ${k * k} cm². Sidan är √${k * k}.`],
      solution:`Arean ska vara ${k * k} · 1 = ${k * k} cm². Sidan är √${k * k} = ${k} cm.`,
      wrongs:[[k * k, `${k * k} är arean. Vilket tal gånger sig självt blir ${k * k}?`],[k * k / 4, 'Det gäller för omkretsen. Vilket tal gånger sig självt blir arean?']] }); }
};

omrade({
  arskurs:9, amne:'matematik', omrade:'taluppfattning-och-tals-anvandning', namn:'Taluppfattning och tals användning',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak9-grundpotensform', spar:1, uppgift:G.storaTal },
    { del:'matematik-ak9-kvadratrotter', spar:1, uppgift:K.mellan },
    { del:'matematik-ak9-grundpotensform', spar:2, uppgift:G.exponent },
    { del:'matematik-ak9-kvadratrotter', spar:2, uppgift:K.raknaMed },
    { del:'matematik-ak9-grundpotensform', spar:3, uppgift:G.ganger },
    { del:'matematik-ak9-kvadratrotter', spar:3, uppgift:K.regel }
  ],
  delar:{
    'matematik-ak9-grundpotensform':{
      titel:'Grundpotensform och prefix',
      forklaring:[
        'Ett tal i [[grundpotensform]] skrivs som ett tal som är minst 1 och mindre än 10, gånger en [[tiopotens]]: 52 000 000 = 5,2 · 10⁷. Exponenten visar hur många steg decimaltecknet flyttas.',
        'Stora tal får positiv exponent. Tal mellan 0 och 1 får [[negativ exponent]]: 0,000 34 = 3,4 · 10⁻⁴. Mönstret är 10² = 100, 10¹ = 10, 10⁰ = 1, 10⁻¹ = 0,1 och 10⁻² = 0,01.',
        'Exponenten visar talets [[storleksordning]]. 2 · 10⁻³ är större än 9 · 10⁻⁵, eftersom −3 är större än −5.',
        'Ett [[prefix]] är ett kort sätt att skriva en tiopotens: kilo (k) = 10³, mega (M) = 10⁶, giga (G) = 10⁹, milli (m) = 10⁻³, mikro (µ) = 10⁻⁶ och nano (n) = 10⁻⁹. 5 km = 5 · 10³ m.'
      ],
      exempel:{ titel:'Exempel: 6 400 000 och 0,009', steg:['6 400 000: flytta decimaltecknet tills det står 6,4. Det blir 6 steg åt vänster.','6 400 000 = 6,4 · 10⁶. Talet är stort, så exponenten är positiv.','0,009: flytta decimaltecknet tills det står 9. Det blir 3 steg åt höger.','0,009 = 9 · 10⁻³. Talet är mindre än 1, så exponenten är negativ.'] },
      ord:{
        'grundpotensform':'Ett tal som är minst 1 och mindre än 10, gånger en tiopotens, till exempel 5,2 · 10⁷.',
        'tiopotens':'En potens med basen 10, till exempel 10⁴ = 10 000 eller 10⁻² = 0,01.',
        'negativ exponent':'En exponent med minustecken. Den ger ett tal mellan 0 och 1: 10⁻³ = 0,001.',
        'storleksordning':'Ungefär hur stort ett tal är, alltså vilken tiopotens det ligger vid.',
        'prefix':'Ett förled framför en enhet som betyder en tiopotens, till exempel kilo = 10³ och milli = 10⁻³.'
      },
      antal:8,
      spar:{
        1:[G.storaTal, G.tillTal, G.smaTal, G.prefix],
        2:[G.skrivOm, G.exponent, G.prefixGpf, G.jamfor],
        3:[G.ganger, G.delat, G.vilketSant, G.ljuset]
      }
    },
    'matematik-ak9-kvadratrotter':{
      titel:'Kvadratrötter',
      forklaring:[
        '[[Kvadratroten]] ur ett tal är det positiva tal som gånger sig självt blir talet: √49 = 7, eftersom 7 · 7 = 49. Att ta roten ur är motsatsen till att upphöja till 2.',
        'Tal som 1, 4, 9, 16 och 25 är [[kvadrattal]]. Deras rötter är heltal. Andra rötter ligger mellan två heltal: √20 ligger mellan 4 och 5, eftersom 16 < 20 < 25. Då kan du [[uppskatta]] roten.',
        'Ett [[rationellt tal]] kan skrivas som ett bråk, till exempel 0,5 = 1/2 och √16 = 4. Roten ur ett tal som inte är ett kvadrattal har decimaler som aldrig tar slut och aldrig upprepas. Den är ett [[irrationellt tal]], liksom π.',
        'Vid gånger och delat kan rötter räknas ihop: √2 · √8 = √16 = 4. Vid plus går det inte: √9 + √16 = 7, men √25 = 5.'
      ],
      exempel:{ titel:'Exempel: √81 och √30', steg:['9 · 9 = 81, så √81 = 9. 81 är ett kvadrattal.','30 är inte ett kvadrattal. 5² = 25 och 6² = 36.','Alltså ligger √30 mellan 5 och 6, lite närmare 5.','5,5² = 30,25, så √30 ≈ 5,5. Decimalerna tar aldrig slut: √30 är irrationell.'] },
      ord:{
        'kvadratroten':'Det positiva tal som gånger sig självt blir talet under tecknet. √49 = 7.',
        'kvadrattal':'Ett heltal gånger sig självt, till exempel 36 = 6 · 6.',
        'uppskatta':'Räkna ut ungefär, till exempel genom att jämföra med kvadrattal.',
        'rationellt tal':'Ett tal som kan skrivas som ett bråk, till exempel 3, 0,25 eller 1/3.',
        'irrationellt tal':'Ett tal med decimaler som aldrig tar slut och aldrig upprepas, till exempel √2 och π.'
      },
      antal:8,
      spar:{
        1:[K.rot, K.kvadrat, K.mellan, K.sortera],
        2:[K.raknaMed, K.uppskatta, K.sortera2, K.mattan],
        3:[K.regel, K.vilketSant, K.mellanDec, K.dubbel]
      },
      skriv:{
        uppgift:'Förklara skillnaden mellan rationella och irrationella tal. Ge ett exempel på varje sort och förklara varför √49 är rationellt men √2 inte är det.',
        checklista:['Har du förklarat vad ett rationellt tal är?','Har du förklarat vad ett irrationellt tal är?','Har du gett ett exempel på varje sort?','Har du förklarat skillnaden mellan √49 och √2?'],
        exempel:'Du kan börja så här: ”Ett rationellt tal är ett tal som kan skrivas som …”',
        modell:{
          1:'Ett rationellt tal kan skrivas som ett bråk, till exempel 1/2 = 0,5. √49 = 7, och 7 kan skrivas som 7/1. Därför är √49 rationellt. √2 är ungefär 1,414, men decimalerna tar aldrig slut. Därför är √2 irrationellt.',
          2:'Ett rationellt tal kan skrivas som ett bråk, till exempel 3/4 eller 0,5 = 1/2. Ett irrationellt tal har decimaler som aldrig tar slut och aldrig upprepas, till exempel π. √49 = 7 eftersom 7 · 7 = 49, och 7 = 7/1 är rationellt. 2 är inte ett kvadrattal, så √2 ligger mellan 1 och 2. Hur många decimaler man än tar blir det aldrig exakt 2 när man upphöjer till 2: 1,41² = 1,9881 och 1,414² = 1,999396. √2 är irrationellt.',
          3:'Rationella tal kan skrivas som ett bråk a/b med heltal. Deras decimaler tar antingen slut, som 0,25 = 1/4, eller upprepas, som 0,333… = 1/3. Irrationella tal har decimaler som aldrig tar slut och aldrig bildar ett mönster, till exempel π och √2. √49 = 7 = 7/1, alltså rationellt, eftersom 49 är ett kvadrattal. 2 är inget kvadrattal. Närmevärdena 1,4, 1,41 och 1,414 kommer allt närmare, men inget av dem blir exakt 2 i kvadrat. Det går att bevisa att √2 inte kan skrivas som ett bråk. Därför kan ingen linjal mäta sidan i en kvadrat med arean 2 cm² exakt.'
        }
      }
    }
  }
});

})();
/* === SLUT: taluppfattning-och-tals-anvandning === */

/* === OMRÅDE: algebra === */
/* === OMRÅDE: algebra (matematik åk 9) === */
/* Delat skrivs med : som i Lektionsguidens lektioner för åk 7–9. */
(function(){

/* ---------- Hjälpfunktioner ---------- */
const NAMN = ['Amira','Elias','Noah','Sara','Liam','Hiba','Omar','Maja','Leo','Nora','Sami','Mira','Adam','Lea'];
const NEG_INSTR = 'Skriv svaret som ett tal. Minustecken skriver du med -.';
const avr = v => Math.round(v * 1000) / 1000;
const r1 = v => Math.round(v * 10) / 10;
/* Rätt svar först, sedan felalternativ utan dubbletter */
const alt = (ratt, fel) => [ratt, ...[...new Set(fel)].filter(f => f !== ratt)].slice(0, 4);
/* 3 och "x²" -> 3x², 1 -> x² */
const kx2 = k => k === 1 ? 'x²' : `${k}x²`;
/* Positiv eller negativ lösning: texten och svaret */
const vilken = () => Math.random() < 0.5 ? ['positiva', 1] : ['negativa', -1];

/* ---------- Del 1: Enkla andragradsekvationer (matematik-ak9-andragradsekvationer) ---------- */
const A = {
  /* Spår 1 */
  losPosNeg(){ const a = rnd(2,15), n = a * a, [ord, tk] = vilken(), ans = tk * a;
    return numQ({ instr:NEG_INSTR, prompt:`Ekvationen x² = ${n} har två lösningar. Skriv den ${ord} lösningen.`, answer:ans,
      hints:[`Vilket tal gånger sig självt blir ${n}? Finns det ett negativt tal som också fungerar?`, `${a} · ${a} = ${n} och (−${a}) · (−${a}) = ${n}. Minus gånger minus blir plus.`],
      solution:`x = ${a} eller x = −${a}, eftersom ${a} · ${a} = ${n} och (−${a}) · (−${a}) = ${n}. Den ${ord} lösningen är ${negStr(ans)}.`,
      wrongs:[[-ans, `Det är den andra lösningen. Vilken av dem är den ${ord}?`],[n / 2, `x² betyder x · x, inte x · 2. Vilket tal gånger sig självt blir ${n}?`]] }); },
  vilketTal(){ const a = rnd(2,12), n = a * a, ratt = Math.random() < 0.5 ? a : -a;
    const fel = shuffle([avr(n / 2), n, -n, 2 * a, -2 * a, a + 1, -(a + 1)].filter(v => Math.abs(v) !== a)).slice(0, 3);
    return choiceQ({ instr:'Välj det tal som är en lösning.', prompt:`Vilket av talen är en lösning till ekvationen x² = ${n}?`,
      options:alt(negStr(ratt), fel.map(negStr)), answer:negStr(ratt),
      hints:['Sätt in varje tal i stället för x. Vilket tal gånger sig självt blir rätt?', `Kom ihåg att minus gånger minus blir plus: (−${a}) · (−${a}) = ${n}.`],
      solution:`${negPar(ratt)} · ${negPar(ratt)} = ${n}, så x = ${negStr(ratt)} är en lösning. Ekvationen har också lösningen x = ${negStr(-ratt)}.`,
      diagnose: raw => { const v = parseFloat(raw.replace('−', '-').replace(',', '.')); return `Kontrollera: ${negPar(v)} · ${negPar(v)} = ${negStr(avr(v * v))}. Är det ${n}?`; } }); },
  ensamt(){ const a = rnd(2,12), t = rnd(0,2); let ekv, steg, x2 = a * a, w;
    if (t === 0) { const c = rnd(2,30); ekv = `x² + ${c} = ${x2 + c}`; steg = `Dra bort ${c} på båda sidor: x² = ${x2 + c} − ${c} = ${x2}.`; w = [[x2 + c, 'Det är högerledet. Vad blir x² när du har tagit bort det som läggs till?']]; }
    else if (t === 1) { const c = rnd(1, Math.min(20, x2 - 1)); ekv = `x² − ${c} = ${x2 - c}`; steg = `Lägg till ${c} på båda sidor: x² = ${x2 - c} + ${c} = ${x2}.`; w = []; }
    else { const k = rnd(2,5); ekv = `${k}x² = ${k * x2}`; steg = `Dela båda sidor med ${k}: x² = ${k * x2} : ${k} = ${x2}.`; w = [[avr(k * x2 / 2), `Du delade med 2. Vilket tal står framför x²?`]]; }
    return numQ({ instr:'Skriv den positiva lösningen.', prompt:`Lös ekvationen ${ekv}.`, answer:a,
      hints:['Få x² ensamt först. Vad ska bort från sidan där x² står?', `${steg} Vilket tal gånger sig självt blir ${x2}?`],
      solution:`${steg} x = ${a} eller x = −${a}. Den positiva lösningen är ${a}.`,
      wrongs:[[x2, `Det är x². Vad är x?`], ...w] }); },
  grasmatta(){ const [sak, enh, lo, hi] = pick([['gräsmatta','m',5,15],['matta','m',2,5],['bordsskiva','dm',6,12],['plattsättning','m',3,9]]), s = rnd(lo, hi), Ar = s * s;
    return numQ({ instr:`Svara i ${enh}, bara talet.`, prompt:`En kvadratisk ${sak} har arean ${Ar} ${enh}². Hur lång är en sida?`, answer:s,
      hints:[`Kalla sidan x. Vilken ekvation får du för arean?`, `x² = ${Ar}. Lösningarna är x = ${s} och x = −${s}. Vilken är rimlig för en längd?`],
      solution:`x · x = ${Ar}, alltså x² = ${Ar}. x = ${s} eller x = −${s}. En längd kan inte vara negativ, så sidan är ${s} ${enh}.`,
      wrongs:[[-s, 'Kan en längd vara negativ? Vilken lösning är rimlig?'],[Ar / 4, `Du delade med 4. Det gäller för omkretsen. Vilket tal gånger sig självt blir ${Ar}?`],[Ar / 2, 'x² betyder x · x. Vilket tal gånger sig självt blir arean?']] }); },

  /* Spår 2 */
  flerSteg(){ const a = rnd(2,10), k = rnd(2,5), c = rnd(1,40), plus = Math.random() < 0.5, [ord, tk] = vilken(), ans = tk * a, x2 = a * a;
    const ekv = plus ? `${k}x² + ${c} = ${k * x2 + c}` : `${k}x² − ${c} = ${negStr(k * x2 - c)}`;
    const s1 = plus ? `${k}x² = ${k * x2 + c} − ${c} = ${k * x2}` : `${k}x² = ${negStr(k * x2 - c)} + ${c} = ${k * x2}`;
    return numQ({ instr:NEG_INSTR, prompt:`Lös ekvationen ${ekv}. Skriv den ${ord} lösningen.`, answer:ans,
      hints:[`Få x² ensamt i två steg. Vad tar du bort först, ${c} eller ${k}?`, `${s1}. Dela sedan med ${k}: x² = ${x2}.`],
      solution:`${s1}. x² = ${k * x2} : ${k} = ${x2}. x = ${a} eller x = −${a}. Den ${ord} lösningen är ${negStr(ans)}.`,
      wrongs:[[-ans, `Det är den andra lösningen. Vilken av dem är den ${ord}?`],[tk * x2, 'Det är x². Vad är x?'],[tk * k * x2, `Det är ${k}x². Vad blir x² och sedan x?`]] }); },
  decimal(){
    if (Math.random() < 0.5) { const [n, r] = pick([['0,64',0.8],['0,09',0.3],['1,21',1.1],['0,36',0.6],['2,25',1.5],['0,49',0.7]]);
      return numQ({ instr:'Skriv den positiva lösningen.', prompt:`Lös ekvationen x² = ${n}.`, answer:r,
        hints:[`Vilket tal gånger sig självt blir ${n}? Hur många decimaler får det talet?`, `${fmt(r)} · ${fmt(r)} = ${n}. Ett tal med en decimal gånger sig självt får två decimaler.`],
        solution:`x = ${fmt(r)} eller x = −${fmt(r)}, eftersom ${fmt(r)} · ${fmt(r)} = ${n}. Den positiva lösningen är ${fmt(r)}.`,
        wrongs:[[avr(r / 10), `Kontrollera: vad blir ${fmt(avr(r / 10))} · ${fmt(avr(r / 10))}?`],[avr(r * r / 2), 'x² betyder x · x. Vilket tal gånger sig självt blir talet?']] }); }
    let n, s; do { n = rnd(5,99); s = Math.sqrt(n); } while (Number.isInteger(s) || Math.abs((s * 10) % 1 - 0.5) < 0.1);
    const ans = r1(s), w = [[Math.floor(s), 'Det är bara heltalsdelen. Hur ska svaret avrundas till en decimal?']];
    if (Math.floor(s * 10) / 10 !== ans) w.push([Math.floor(s * 10) / 10, 'Titta på nästa decimal. Ska du avrunda uppåt eller nedåt?']);
    return numQ({ instr:'Skriv den positiva lösningen. Avrunda till en decimal.', prompt:`Lös ekvationen x² = ${n}. Använd miniräknare.`, answer:ans,
      hints:[`${n} är inte ett kvadrattal. Mellan vilka heltal ligger √${n}?`, `x = √${n}. Räkna √${n} på miniräknaren och avrunda till en decimal.`],
      solution:`x = √${n} ≈ ${fmt(Math.round(s * 1000) / 1000)} ≈ ${fmt(ans)} eller x = −√${n} ≈ −${fmt(ans)}.`,
      wrongs:w }); },
  antal(){ const t = rnd(0,2), a = rnd(2,10), c = rnd(2,15); let ekv, ratt, varfor;
    if (t === 0) { ekv = pick([`x² = ${a * a}`, `x² − ${c} = ${negStr(a * a - c)}`, `x² + ${c} = ${a * a + c}`]); ratt = 'Två lösningar'; varfor = `x² blir ett positivt tal, ${a * a}. Då finns det två lösningar: x = ${a} och x = −${a}.`; }
    else if (t === 1) { ekv = pick(['x² = 0', `x² + ${c} = ${c}`, `${a}x² = 0`]); ratt = 'En lösning'; varfor = 'x² blir 0. Bara 0 · 0 = 0, så den enda lösningen är x = 0.'; }
    else { const b = rnd(1, c - 1); ekv = pick([`x² = −${a * a}`, `x² + ${c} = ${b}`]); ratt = 'Ingen lösning'; varfor = 'x² blir negativt. Ett tal gånger sig självt kan aldrig bli negativt, varken för positiva eller negativa tal.'; }
    return choiceQ({ instr:'Välj hur många lösningar ekvationen har.', prompt:`Hur många lösningar har ekvationen ${ekv}?`,
      options:['Två lösningar','En lösning','Ingen lösning'], answer:ratt,
      hints:['Få x² ensamt först. Är x² positivt, noll eller negativt?', 'Ett positivt tal ger två lösningar, 0 ger en lösning och ett negativt tal ger ingen, eftersom x · x aldrig blir negativt.'],
      solution:varfor,
      diagnose: () => 'Få x² ensamt och titta på talet du får. Kan ett tal gånger sig självt bli det talet, och på hur många sätt?' }); },
  problem(){
    if (Math.random() < 0.5) { const s = pick([6,8,10,12,14,16]);
      const [L, B] = pick([[2 * s, s / 2],[4 * s, s / 4],[s * 9 / 6, s * 4 / 6]].filter(([x, y]) => Number.isInteger(x) && Number.isInteger(y) && x !== y));
      return numQ({ instr:'Svara i cm, bara talet.', prompt:`En kvadrat har samma area som en rektangel som är ${L} cm lång och ${B} cm bred. Hur lång är kvadratens sida?`, answer:s,
        hints:['Hur stor är rektangelns area? Kalla kvadratens sida x och ställ upp en ekvation.', `Arean är ${L} · ${B} = ${L * B} cm². x² = ${L * B}.`],
        solution:`Rektangelns area: ${L} · ${B} = ${L * B} cm². x² = ${L * B}, så x = ${s} eller x = −${s}. En sida kan inte vara negativ, så sidan är ${s} cm.`,
        wrongs:[[L * B, 'Det är arean. Vilket tal gånger sig självt blir arean?'],[(L + B) / 2, 'Det är medelvärdet av sidorna. Vad blir rektangelns area?']] }); }
    const t = rnd(2,6), h = 5 * t * t;
    return numQ({ instr:'Svara i sekunder, bara talet.', prompt:`En boll släpps från ${h} meters höjd. Sträckan s meter som den faller på t sekunder är ungefär s = 5t². Luftmotståndet räknas inte med. Hur lång tid tar det innan bollen når marken?`, answer:t,
      hints:['Bollen ska falla hela höjden. Vilket tal ska s vara i formeln?', `5t² = ${h}. Dela med 5: t² = ${h / 5}.`],
      solution:`5t² = ${h}, så t² = ${h} : 5 = ${t * t}. t = ${t} eller t = −${t}. En tid kan inte vara negativ här, så det tar ${t} sekunder.`,
      wrongs:[[t * t, 'Det är t². Vad är t?'],[-t, 'Kan tiden vara negativ här? Vilken lösning är rimlig?']] }); },

  /* Spår 3 */
  parentes(){ const p = rnd(1,6), q = rnd(2,10), plus = Math.random() < 0.5, storst = Math.random() < 0.5;
    const l1 = plus ? q - p : q + p, l2 = plus ? -q - p : -q + p, ans = storst ? Math.max(l1, l2) : Math.min(l1, l2);
    const ekv = `(x ${plus ? '+' : '−'} ${p})² = ${q * q}`, inne = `x ${plus ? '+' : '−'} ${p}`;
    return numQ({ instr:NEG_INSTR, prompt:`Lös ekvationen ${ekv}. Skriv den ${storst ? 'största' : 'minsta'} lösningen.`, answer:ans,
      hints:[`Det som står inom parentesen gånger sig självt blir ${q * q}. Vilka två värden kan parentesen ha?`, `${inne} = ${q} eller ${inne} = −${q}. Lös båda ekvationerna.`],
      solution:`${inne} = ${q} ger x = ${negStr(l1)}. ${inne} = −${q} ger x = ${negStr(l2)}. Den ${storst ? 'största' : 'minsta'} lösningen är ${negStr(ans)}.`,
      wrongs:[[storst ? q : -q, `Det är värdet på parentesen. Vad blir x när ${inne} har det värdet?`],[storst ? Math.min(l1, l2) : Math.max(l1, l2), `Det är den andra lösningen. Vilken är ${storst ? 'störst' : 'minst'}?`]] }); },
  tappad(){ const t = rnd(0,2), namn = pick(NAMN);
    if (t === 0) { const k = rnd(2,9);
      return numQ({ instr:NEG_INSTR, prompt:`${namn} löser x² = ${k}x genom att dela båda sidor med x och får x = ${k}. Vilken lösning har ${namn} tappat?`, answer:0,
        hints:[`Vad händer med ekvationen om du sätter in ett tal som gör båda sidor lika med noll?`, `Pröva x = 0: 0² = 0 och ${k} · 0 = 0. Man får inte dela med x om x kan vara 0.`],
        solution:`x = 0 är också en lösning, eftersom 0² = 0 och ${k} · 0 = 0. När ${namn} delade med x försvann den lösningen, för man får inte dela med 0.`,
        wrongs:[[-k, `Kontrollera: (−${k})² = ${k * k}, men ${k} · (−${k}) = −${k * k}. Är det lika?`]] }); }
    if (t === 1) { const a = rnd(3,15);
      return numQ({ instr:NEG_INSTR, prompt:`${namn} löser x² = ${a * a} och svarar x = ${a}. Vilken lösning saknas?`, answer:-a,
        hints:[`Finns det ett annat tal som gånger sig självt också blir ${a * a}?`, `Minus gånger minus blir plus. Vad blir (−${a}) · (−${a})?`],
        solution:`(−${a}) · (−${a}) = ${a * a}, så x = −${a} är också en lösning.`,
        wrongs:[[a, `Det är ${namn}s lösning. Vilken är den andra?`]] }); }
    const p = rnd(1,5), q = rnd(3,10), l2 = -q - p;
    return numQ({ instr:NEG_INSTR, prompt:`${namn} löser (x + ${p})² = ${q * q} och svarar x = ${negStr(q - p)}. Vilken lösning saknas?`, answer:l2,
      hints:[`${namn} använde bara x + ${p} = ${q}. Vilket annat värde kan x + ${p} ha?`, `x + ${p} = −${q}. Lös den ekvationen.`],
      solution:`x + ${p} kan vara ${q} eller −${q}. x + ${p} = −${q} ger x = −${q} − ${p} = ${negStr(l2)}.`,
      wrongs:[[-(q - p), `Kontrollera: sätt in x = ${negStr(-(q - p))}. Blir (x + ${p})² = ${q * q}?`],[-q, `Det är värdet på x + ${p}. Vad blir x?`]] }); },
  vilketSant(){
    const SANT = [['√49 = 7','√ betyder den positiva roten, så √49 = 7.'],['x² = 49 har lösningarna 7 och −7','Både 7 · 7 och (−7) · (−7) blir 49.'],['x² = 0 har en lösning','Bara 0 · 0 = 0.'],['(−5)² = 25','(−5) · (−5) = 25.'],['x² = −16 saknar lösning','Inget tal gånger sig självt blir negativt.'],['x² + 9 = 9 har en lösning','x² = 0 ger bara x = 0.']];
    const FALSKT = [['√49 = −7','√ betyder den positiva roten. √49 = 7.'],['x² = −16 har lösningen −4','(−4) · (−4) = 16, inte −16. Ekvationen saknar lösning.'],['x² = 25 har bara lösningen 5','x = −5 fungerar också.'],['x² = 0 saknar lösning','x = 0 är en lösning, eftersom 0 · 0 = 0.'],['(−5)² = −25','(−5) · (−5) = 25. Minus gånger minus blir plus.'],['x² = 36 har lösningarna 18 och −18','18 · 18 = 324. Lösningarna är 6 och −6.']];
    const s = pick(SANT), f = shuffle(FALSKT).filter(x => x[0].slice(0, 6) !== s[0].slice(0, 6)).slice(0, 2), alla = [s, ...f];
    return choiceQ({ instr:'Välj det påstående som stämmer.', prompt:'Bara ett av påståendena stämmer. Vilket?', options:alla.map(x => x[0]), answer:s[0],
      hints:['Pröva talen. Blir talet gånger sig självt det som står?', 'Tänk på skillnaden: √49 är bara den positiva roten, men x² = 49 har två lösningar.'],
      solution:`${s[0]} stämmer. ${s[1]} De andra stämmer inte: ${f.map(x => x[1]).join(' ')}`,
      diagnose: raw => { const x = f.find(y => y[0] === raw); return x ? `Kontrollera: ${x[1]} Vilket av de andra påståendena stämmer?` : null; } }); },
  ramFall(){
    if (Math.random() < 0.5) { const k = pick([4,9,16,25]), r = Math.sqrt(k);
      return numQ({ prompt:`En boll faller s = 5t² meter på t sekunder. Hur många gånger längre tid tar det att falla ${k} gånger så långt?`, answer:r,
        hints:['Pröva med ett eget exempel. Hur långt faller bollen på 1 sekund? Hur lång tid tar det att falla ' + k + ' gånger så långt?', `På 1 s faller bollen 5 m. ${k} · 5 = ${5 * k} m. 5t² = ${5 * k} ger t² = ${k}.`],
        solution:`På 1 s faller bollen 5 · 1² = 5 m. ${k} gånger så långt är ${5 * k} m. 5t² = ${5 * k}, så t² = ${k} och t = ${r} s. Tiden blir ${r} gånger så lång, eftersom t står i kvadrat: √${k} = ${r}.`,
        wrongs:[[k, `Sträckan beror på t². Om t blir ${k} gånger så lång, hur många gånger längre blir sträckan?`],[k / 2, 'Pröva med ett eget exempel. Vilket t ger rätt sträcka?']] }); }
    const x = pick([10,12,15,20,24,30]), b = pick([2,3,4,5]), tot = (x + 2 * b) ** 2;
    return numQ({ instr:'Svara i cm, bara talet.', prompt:`Ett kvadratiskt foto har en ram som är ${b} cm bred runt om. Hela tavlan, med ram, är en kvadrat med arean ${tot} cm². Hur lång är fotots sida?`, answer:x,
      hints:[`Kalla fotots sida x. Hur lång är hela tavlans sida, med ramen på båda sidor?`, `Tavlans sida är x + ${2 * b}. (x + ${2 * b})² = ${tot}, så x + ${2 * b} = √${tot} = ${x + 2 * b}.`],
      solution:`(x + ${2 * b})² = ${tot}. x + ${2 * b} = ${x + 2 * b} eller x + ${2 * b} = −${x + 2 * b}. Bara den positiva är rimlig. x = ${x + 2 * b} − ${2 * b} = ${x} cm.`,
      wrongs:[[x + 2 * b, 'Det är tavlans sida med ramen. Hur mycket tar ramen upp?'],[x + b, `Ramen finns på båda sidor. Hur mycket ska bort, ${b} cm eller ${2 * b} cm?`]] }); }
};

/* ---------- Del 2: Visa att det alltid gäller (matematik-ak9-visa-att-det-galler) ---------- */
const BEVIS = 'Det är ett bevis med variabler. Det visar att det alltid gäller.', EXEMPEL = 'Det är bara exempel. Det visar inte att det alltid gäller.', MOTEX = 'Det är ett motexempel. Det visar att påståendet är falskt.', RAKNEFEL = 'Det finns ett räknefel i uträkningen.';
const V = {
  /* Spår 1 */
  trick(){ const a = rnd(3,9), b = 2 * rnd(1, a - 1), ans = a - b / 2;
    return numQ({ prompt:`Tankeläsartricket: 1) Tänk på ett tal. 2) Lägg till ${a}. 3) Gångra med 2. 4) Dra bort ${b}. 5) Dela med 2. 6) Dra bort talet du tänkte på. Vilket tal blir svaret alltid?`, answer:ans,
      hints:['Pröva med ett tal, till exempel 5. Vad blir svaret? Pröva sedan med ett annat tal.', `Skriv med n: n, n + ${a}, 2n + ${2 * a}, 2n + ${2 * a - b}, n + ${ans}. Vad blir kvar när du drar bort n?`],
      solution:`Med n: 1) n  2) n + ${a}  3) 2n + ${2 * a}  4) 2n + ${2 * a - b}  5) n + ${ans}  6) ${ans}. Talet n försvinner, så svaret blir alltid ${ans}.`,
      wrongs:[[2 * a - b, 'Har du delat med 2 i steg 5?'],[a, `Kom ihåg steg 4, där du drar bort ${b}. Vad händer med det i steg 5?`]] }); },
  skrivMedN(){
    const L = [['ett jämnt tal','2n',['n + 2','2n + 1','n²'],'Ett jämnt tal är 2 gånger ett heltal.'],
      ['ett udda tal','2n + 1',['2n','n + 1','n²'],'Ett udda tal är ett mer än ett jämnt tal.'],
      ['tre tal i rad (n är det minsta)','n, n + 1 och n + 2',['n, 2n och 3n','n, n + 2 och n + 4','n + 1, n + 1 och n + 1'],'Varje tal är ett mer än talet före.'],
      ['talet efter n','n + 1',['n − 1','2n','n + n'],'Talet efter är ett mer.'],
      ['talet före n','n − 1',['n + 1','n : 2','2n − 2'],'Talet före är ett mindre.'],
      ['två jämna tal i rad','2n och 2n + 2',['2n och 2n + 1','n och n + 2','2n och 3n'],'Jämna tal i rad skiljer 2.'],
      ['ett tal i 3:ans tabell','3n',['n + 3','n³','n : 3'],'Talen i 3:ans tabell är 3 gånger ett heltal.']];
    const [vad, ratt, fel, varfor] = pick(L);
    return choiceQ({ instr:'Välj rätt uttryck. n är ett heltal.', prompt:`Vilket uttryck beskriver ${vad}?`, options:[ratt, ...fel], answer:ratt,
      hints:['Pröva med några tal i stället för n, till exempel n = 1, 2 och 3. Vilket uttryck ger rätt sorts tal varje gång?', varfor],
      solution:`${cap(vad)} kan skrivas ${ratt}. ${varfor}`,
      diagnose: raw => `Pröva med n = 1, 2 och 3 i ${raw}. Får du alltid ${vad}?` }); },
  motexempel(){
    const L = [['Ett tal gånger sig självt blir alltid större än talet.', ['1','0','0,5'], ['3','5','10','2','7'], v => `${v} · ${v} = ${fmt(avr(parseFloat(v.replace(',', '.')) ** 2))}, och det är inte större än ${v}.`],
      ['Alla udda tal är primtal.', ['9','15','21','25'], ['3','5','7','11','13'], v => `${v} är udda men kan delas med ${v === '25' ? 5 : 3}, så det är inte ett primtal.`],
      ['Om man delar ett tal med 2 blir det alltid mindre.', ['0','−6','−10'], ['8','5','12','20'], v => v === '0' ? '0 : 2 = 0, och det är inte mindre än 0.' : `${v} : 2 = ${negStr(parseFloat(v.replace('−', '-')) / 2)}, och det är större än ${v}.`],
      ['Alla tal som slutar på 4 kan delas med 4.', ['14','34','54','74'], ['24','44','64','84'], v => `${v} slutar på 4, men ${v} : 4 = ${fmt(parseFloat(v) / 4)}. Det går inte jämnt ut.`],
      ['Alla tal som kan delas med 3 är udda.', ['6','12','18','24'], ['9','15','21','27'], v => `${v} kan delas med 3, men ${v} är jämnt.`]];
    const [pst, mot, ok, varfor] = pick(L), m = pick(mot), fel = shuffle(ok).slice(0, 3);
    return choiceQ({ instr:'Välj motexemplet.', prompt:`Påstående: ”${pst}” Vilket tal är ett motexempel, alltså ett tal som visar att påståendet inte alltid stämmer?`, options:[m, ...fel], answer:m,
      hints:['Pröva varje tal i påståendet. För vilket tal stämmer det inte?', 'Ett motexempel är ett enda exempel där påståendet är falskt. Pröva särskilt tal som 0, 1, negativa tal och decimaltal om de finns med.'],
      solution:`${m} är ett motexempel. ${varfor(m)} Ett enda motexempel räcker för att visa att påståendet inte alltid gäller.`,
      diagnose: raw => `För ${raw} stämmer påståendet. Ett motexempel ska vara ett tal där det inte stämmer. Vilket tal är det?` }); },
  brytUt(){
    const L = [['Summan av två jämna tal är jämn.','2a + 2b = 2 · (___)','a + b',['a · b','2a + 2b','a + 2b']],
      ['Summan av tre jämna tal är jämn.','2a + 2b + 2c = 2 · (___)','a + b + c',['abc','2a + b + c','a + b']],
      ['Ett jämnt tal gånger ett heltal är jämnt.','2a · b = 2 · (___)','ab',['a + b','2ab','b']],
      ['Summan av tre tal i rad kan delas med 3.','n + (n + 1) + (n + 2) = 3 · (___)','n + 1',['n','n + 3','3n + 3']],
      ['Ett jämnt tal plus 6 är jämnt.','2a + 6 = 2 · (___)','a + 3',['a + 6','2a + 3','a']],
      ['Summan av två tal i 5:ans tabell kan delas med 5.','5a + 5b = 5 · (___)','a + b',['ab','5a + b','a + 5b']]];
    const [pst, uttr, ratt, fel] = pick(L), k = uttr.includes('3 ·') ? 3 : uttr.includes('5 ·') ? 5 : 2;
    return choiceQ({ instr:'Välj det som ska stå i parentesen.', prompt:`Påstående: ${pst} Visa det genom att fylla i: ${uttr}`, options:[ratt, ...fel], answer:ratt,
      hints:[`Vilket tal har alla delar gemensamt? Om du bryter ut ${k}, vad blir kvar?`, `Dela varje del med ${k}. Kontrollera sedan genom att multiplicera in ${k} igen.`],
      solution:`${uttr.replace('___', ratt)}. Eftersom uttrycket kan skrivas som ${k} gånger ett heltal, gäller påståendet för alla heltal.`,
      diagnose: raw => `Multiplicera in ${k} i (${raw}). Får du samma uttryck som till vänster?` }); },

  /* Spår 2 */
  trick2(){ const k = rnd(2,5), a = rnd(3,9), j = rnd(1, a - 1), b = k * j, ans = a - j;
    if (Math.random() < 0.3) { const ratt = `${k}n + ${k * a}`;
      return choiceQ({ instr:'Välj rätt uttryck.', prompt:`Tankeläsartricket: 1) Tänk på ett tal n. 2) Lägg till ${a}. 3) Gångra med ${k}. Vilket uttryck har du efter steg 3?`,
        options:alt(ratt, [`${k}n + ${a}`, `n + ${k * a}`, `${k}n + ${k + a}`]), answer:ratt,
        hints:[`Efter steg 2 har du n + ${a}. Vad betyder det att gångra hela det med ${k}?`, `${k}(n + ${a}): båda delarna ska gångras med ${k}.`],
        solution:`${k}(n + ${a}) = ${k}n + ${k * a}. Båda delarna i parentesen gångras med ${k}.`,
        diagnose: () => `Har du gångrat både n och ${a} med ${k}?` }); }
    return numQ({ prompt:`Tankeläsartricket: 1) Tänk på ett tal. 2) Lägg till ${a}. 3) Gångra med ${k}. 4) Dra bort ${b}. 5) Dela med ${k}. 6) Dra bort talet du tänkte på. Vilket tal blir svaret alltid?`, answer:ans,
      hints:['Pröva med två olika tal. Blir svaret samma? Visa sedan med n.', `n, n + ${a}, ${k}n + ${k * a}, ${k}n + ${k * a - b}. Dela med ${k}: n + ${ans}.`],
      solution:`1) n  2) n + ${a}  3) ${k}n + ${k * a}  4) ${k}n + ${k * a - b}  5) n + ${ans}  6) ${ans}. Talet n försvinner, så svaret blir alltid ${ans}, även för negativa tal och decimaltal.`,
      wrongs:[[k * a - b, `Har du delat med ${k} i steg 5?`],[a - b, `I steg 5 delas allt med ${k}, även det du drog bort. Vad blir ${b} : ${k}?`]] }); },
  visaUttryck(){
    const L = [['Summan av två udda tal är jämn.','(2a + 1) + (2b + 1) = 2a + 2b + 2 = 2(a + b + 1)',['(2a + 1) + (2b + 1) = 2a + 2b + 1','(2a + 1) + (2b + 1) = 4ab + 2','2a + 2b = 2(a + b)'],'Två udda tal skrivs 2a + 1 och 2b + 1. Summan blir 2 gånger ett heltal, alltså jämn.'],
      ['Ett udda tal plus ett jämnt tal är udda.','(2a + 1) + 2b = 2(a + b) + 1',['(2a + 1) + 2b = 2(a + b + 1)','(2a + 1) + 2b = 4ab + 1','2a + 2b = 2(a + b)'],'Summan blir 2 gånger ett heltal plus 1, alltså udda.'],
      ['Summan av tre tal i rad är 3 gånger mittentalet.','(n − 1) + n + (n + 1) = 3n',['(n − 1) + n + (n + 1) = 3n + 2','n + 2n + 3n = 6n','n + (n + 1) + (n + 2) = 3n'],'Med mittentalet n blir talen n − 1, n och n + 1. −1 och +1 tar ut varandra.'],
      ['Ett jämnt tal gånger ett jämnt tal kan delas med 4.','2a · 2b = 4ab',['2a · 2b = 2ab','2a + 2b = 4ab','2a · 2b = 4a + 4b'],'Två jämna tal skrivs 2a och 2b. Produkten blir 4 gånger ett heltal.'],
      ['Summan av två tal i rad är udda.','n + (n + 1) = 2n + 1',['n + (n + 1) = 2n','n + (n + 2) = 2n + 2','n + (n + 1) = n² + 1'],'Summan blir 2 gånger ett heltal plus 1, alltså udda.']];
    const [pst, ratt, fel, varfor] = pick(L);
    return choiceQ({ instr:'Välj den uträkning som visar påståendet.', prompt:`Påstående: ${pst} Vilken uträkning visar att det alltid gäller?`, options:[ratt, ...fel], answer:ratt,
      hints:['Börjar uträkningen med rätt sorts tal? Hur skrivs ett jämnt tal, ett udda tal och tal i rad med variabler?', 'Kontrollera också varje steg: stämmer förenklingen, och visar slutet det som påståendet säger?'],
      solution:`${ratt}. ${varfor}`,
      diagnose: () => 'Kontrollera två saker: börjar uträkningen med rätt sorts tal, och stämmer förenklingen? Vad får du om du prövar med ett par tal?' }); },
  bevisEllerInte(){ const namn = pick(NAMN), t = rnd(0,2);
    const S = [
      [`${namn} prövar 2 + 4, 6 + 8 och 10 + 12. Alla summor är jämna. ${namn} säger att summan av två jämna tal alltid är jämn.`,
       `${namn} prövar 1 + 3, 5 + 7 och 9 + 11. Alla summor är jämna. ${namn} säger att summan av två udda tal alltid är jämn.`,
       `${namn} prövar 4 + 5 + 6 och 10 + 11 + 12. Båda summorna kan delas med 3. ${namn} säger att det gäller för alla tre tal i rad.`],
      [`Påståendet är: ”Alla udda tal är primtal.” ${namn} visar att 9 är udda och att 9 = 3 · 3.`,
       `Påståendet är: ”Ett tal gånger sig självt blir alltid större.” ${namn} visar att 0,5 · 0,5 = 0,25.`,
       `Påståendet är: ”Summan av två tal är större än båda talen.” ${namn} visar att 5 + (−2) = 3.`],
      [`${namn} skriver två jämna tal som 2a och 2b och visar att 2a + 2b = 2(a + b).`,
       `${namn} skriver tre tal i rad som n, n + 1 och n + 2 och visar att summan är 3n + 3 = 3(n + 1).`,
       `${namn} skriver två udda tal som 2a + 1 och 2b + 1 och visar att summan är 2(a + b + 1).`]];
    const ratt = [EXEMPEL, MOTEX, BEVIS][t], varfor = ['Exempel kan visa att något verkar stämma, men det kan finnas tal som inte är prövade.', 'Ett enda motexempel räcker för att visa att ett påstående inte alltid gäller.', 'Variablerna står för alla heltal, så uträkningen gäller för alla tal på en gång.'][t];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${pick(S[t])} Vad stämmer om det ${namn} har gjort?`, options:[EXEMPEL, MOTEX, BEVIS], answer:ratt,
      hints:[`Har ${namn} räknat med bestämda tal eller med variabler? Visar uträkningen att påståendet stämmer eller att det inte stämmer?`, 'Exempel visar inte att något alltid gäller. Ett motexempel visar att något inte alltid gäller. Ett resonemang med variabler kan visa att det alltid gäller.'],
      solution:`${ratt} ${varfor}`,
      diagnose: () => `Titta på vad ${namn} räknar med: bestämda tal eller variabler? Och stödjer uträkningen påståendet eller visar den att det är falskt?` }); },
  motexempel2(){
    const L = [['Om a är större än b, så är a² större än b².', ['a = 1 och b = −3','a = 2 och b = −5','a = 0 och b = −1'], ['a = 5 och b = 2','a = 3 och b = 1','a = 10 och b = 4'], 'Här är a större än b, men a² är mindre än b², eftersom b är negativt.'],
      ['x² är alltid större än x.', ['x = 0,5','x = 1','x = 0'], ['x = 3','x = −2','x = 4'], 'För tal från 0 till 1 är x² inte större än x.'],
      ['Summan av två primtal är alltid jämn.', ['2 och 3','2 och 5','2 och 11'], ['3 och 5','5 och 7','3 och 11'], '2 är ett jämnt primtal. 2 plus ett udda primtal blir udda.'],
      ['När man delar ett tal med ett annat blir svaret mindre än det första talet.', ['6 delat med 0,5','8 delat med 1','5 delat med 0,2'], ['6 delat med 2','10 delat med 5','9 delat med 3'], v => { const [t, d] = v.split(' delat med '); return `${t} : ${d} = ${fmt(Math.round(parseFloat(t) / parseFloat(d.replace(',', '.')) * 100) / 100)}, och det är inte mindre än ${t}. Att dela med talet 1, eller med ett positivt tal under 1, ger inte ett mindre svar.`; }],
      ['Två tal gånger varandra blir alltid mer än talen plus varandra.', ['1 och 5','0 och 4','2 och 2'], ['3 och 4','5 och 6','4 och 10'], v => { const [a, b] = v.split(' och ').map(Number); return `${a} · ${b} = ${a * b}, men ${a} + ${b} = ${a + b}. Produkten är inte mer än summan.`; }]];
    const [pst, mot, ok, varfor] = pick(L), m = pick(mot), fel = shuffle(ok).slice(0, 3);
    return choiceQ({ instr:'Välj motexemplet.', prompt:`Påstående: ”${pst}” Vilket exempel är ett motexempel?`, options:[m, ...fel], answer:m,
      hints:['Pröva varje exempel. För vilket är påståendet falskt?', 'Tänk särskilt på 0, 1, negativa tal, decimaltal och talet 2 bland primtalen.'],
      solution:`${m} är ett motexempel. ${typeof varfor === 'function' ? varfor(m) : varfor} Ett enda motexempel räcker för att visa att påståendet inte alltid gäller.`,
      diagnose: raw => `Pröva ${raw}: där stämmer påståendet. Vilket exempel får påståendet att bli falskt?` }); },

  /* Spår 3 */
  visa3(){
    const L = [['Två udda tal gånger varandra blir udda.','(2a + 1)(2b + 1) = 4ab + 2a + 2b + 1 = 2(2ab + a + b) + 1',['(2a + 1)(2b + 1) = 4ab + 1 = 2 · 2ab + 1','(2a + 1)(2b + 1) = 2a + 2b + 2 = 2(a + b + 1)','(2a + 1)(2b + 1) = 4ab + 2a + 2b + 1 = 2(2ab + a + b + 1)'],'Produkten blir 2 gånger ett heltal plus 1, alltså udda.'],
      ['Skillnaden mellan kvadraterna av två tal i rad är summan av talen.','(n + 1)² − n² = n² + 2n + 1 − n² = 2n + 1 = n + (n + 1)',['(n + 1)² − n² = n² + 1 − n² = 1','(n + 1)² − n² = 2n + 2 = 2(n + 1)','(n + 1)² − n² = n + 1 − n = 1'],'(n + 1)² = n² + 2n + 1. Skillnaden 2n + 1 är summan av n och n + 1.'],
      ['Kvadraten av ett jämnt tal kan delas med 4.','(2n)² = 2n · 2n = 4n²',['(2n)² = 2n²','(2n)² = 2n + 2n = 4n','(2n)² = 4 + n²'],'Kvadraten blir 4 gånger ett heltal.'],
      ['Kvadraten av ett udda tal är udda.','(2n + 1)² = 4n² + 4n + 1 = 2(2n² + 2n) + 1',['(2n + 1)² = 4n² + 1 = 2 · 2n² + 1','(2n + 1)² = 4n² + 4n + 1 = 4(n² + n + 1)','(2n + 1)² = 2n² + 1'],'Kvadraten blir 2 gånger ett heltal plus 1, alltså udda.']];
    const [pst, ratt, fel, varfor] = pick(L);
    return choiceQ({ instr:'Välj den uträkning som visar påståendet.', prompt:`Påstående: ${pst} Vilken uträkning är ett korrekt bevis?`, options:[ratt, ...fel], answer:ratt,
      hints:['Kontrollera varje steg. Har alla termer kommit med när parenteserna multiplicerats?', 'Kom ihåg (a + b)² = (a + b)(a + b) = a² + 2ab + b². Kontrollera också sista steget genom att multiplicera in igen.'],
      solution:`${ratt}. ${varfor}`,
      diagnose: raw => `Pröva uträkningen med ett tal, till exempel ${raw.includes('b') ? 'a = 1 och b = 2' : 'n = 3'}. Blir vänster och höger sida lika i varje steg?` }); },
  regelAnvand(){ const t = rnd(0,2);
    if (t === 0) { const k = rnd(20,99), ans = 2 * k + 1;
      return numQ({ prompt:`8² − 7² = 64 − 49 = 15 = 7 + 8. Regeln är att skillnaden mellan kvadraterna av två tal i rad är summan av talen. Använd regeln: vad är ${k + 1}² − ${k}²?`, answer:ans,
        hints:['Vilka två tal i rad är det? Vad säger regeln att skillnaden blir?', `Enligt regeln blir det ${k} + ${k + 1}.`],
        solution:`${k + 1}² − ${k}² = ${k} + ${k + 1} = ${ans}. Det stämmer eftersom (n + 1)² − n² = 2n + 1 = n + (n + 1).`,
        wrongs:[[1, '(n + 1)² är inte n² + 1. Vad säger regeln?'],[2 * k, `Summan av ${k} och ${k + 1} är inte ${2 * k}. Vad blir ${k} + ${k + 1}?`]] }); }
    if (t === 1) { const m = rnd(10,60), S = 3 * m, storst = Math.random() < 0.5, ans = storst ? m + 1 : m - 1;
      return numQ({ prompt:`Summan av tre tal i rad är alltid 3 gånger mittentalet. Tre tal i rad har summan ${S}. Vilket är det ${storst ? 'största' : 'minsta'} talet?`, answer:ans,
        hints:['Vad är mittentalet om summan är 3 gånger mittentalet?', `Mittentalet är ${S} : 3 = ${m}. Talen är ${m - 1}, ${m} och ${m + 1}.`],
        solution:`Mittentalet är ${S} : 3 = ${m}. Talen är ${m - 1}, ${m} och ${m + 1}. Det ${storst ? 'största' : 'minsta'} är ${ans}. Kontroll: ${m - 1} + ${m} + ${m + 1} = ${S}.`,
        wrongs:[[m, 'Det är mittentalet. Vilket tal är ett mer eller ett mindre?'],[storst ? m - 1 : m + 1, `Det är det ${storst ? 'minsta' : 'största'} talet. Vilket söks?`]] }); }
    const m = rnd(10,40), S = 5 * m, storst = Math.random() < 0.5, ans = storst ? m + 2 : m - 2;
    return numQ({ prompt:`Fem tal i rad kan skrivas n − 2, n − 1, n, n + 1 och n + 2. Summan av fem tal i rad är ${S}. Vilket är det ${storst ? 'största' : 'minsta'} talet?`, answer:ans,
      hints:['Lägg ihop de fem uttrycken. Vad händer med −2, −1, +1 och +2?', `Summan är 5n = ${S}, så n = ${m}.`],
      solution:`(n − 2) + (n − 1) + n + (n + 1) + (n + 2) = 5n. 5n = ${S} ger n = ${m}. Talen är ${m - 2} till ${m + 2}, och det ${storst ? 'största' : 'minsta'} är ${ans}.`,
      wrongs:[[m, 'Det är mittentalet n. Vilket tal är två mer eller två mindre?']] }); },
  granska(){ const namn = pick(NAMN), t = rnd(0,3);
    const S = [
      [`${namn} vill visa att summan av två udda tal är jämn och skriver: (2a + 1) + (2b + 1) = 2a + 2b + 1.`, `${namn} vill visa att summan av tre tal i rad kan delas med 3 och skriver: n + (n + 1) + (n + 2) = 3n + 2.`, `${namn} vill visa att (n + 1)² − n² = 2n + 1 och skriver: (n + 1)² − n² = n² + 1 − n² = 1.`],
      [`${namn} prövar n = 1, 2, 3, 4 och 5 och får att n² + n + 41 blir ett primtal varje gång. ${namn} säger att det gäller för alla n.`, `${namn} prövar 3 · 5, 7 · 9 och 11 · 13. Alla svar är udda. ${namn} säger att två udda tal gånger varandra alltid blir udda.`, `${namn} prövar 2², 4² och 6². Alla kan delas med 4. ${namn} säger att kvadraten av ett jämnt tal alltid kan delas med 4.`],
      [`Påståendet är att n² + n + 41 alltid är ett primtal. ${namn} räknar 40² + 40 + 41 = 1 681 = 41 · 41.`, `Påståendet är att 2ⁿ − 1 alltid är ett primtal. ${namn} räknar 2⁴ − 1 = 15 = 3 · 5.`, `Påståendet är att x² alltid är större än x. ${namn} räknar 0,5² = 0,25.`],
      [`${namn} visar att två udda tal gånger varandra blir udda: (2a + 1)(2b + 1) = 4ab + 2a + 2b + 1 = 2(2ab + a + b) + 1.`, `${namn} visar att summan av tre tal i rad kan delas med 3: n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1).`, `${namn} visar att kvadraten av ett jämnt tal kan delas med 4: (2n)² = 4n².`]];
    const ratt = [RAKNEFEL, EXEMPEL, MOTEX, BEVIS][t], varfor = ['Kontrollera förenklingen steg för steg. Ett felaktigt steg gör att slutsatsen inte är visad.', 'Hur många exempel man än prövar kan det finnas tal som inte är prövade. Till exempel blir n² + n + 41 inte ett primtal för n = 40.', 'Ett enda exempel där påståendet inte stämmer räcker för att visa att det är falskt.', 'Uträkningen gäller för alla heltal, eftersom den är gjord med variabler och varje steg stämmer.'][t];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${pick(S[t])} Vad stämmer?`, options:[RAKNEFEL, EXEMPEL, MOTEX, BEVIS], answer:ratt,
      hints:[`Räknar ${namn} med bestämda tal eller med variabler? Om det är variabler: stämmer varje steg?`, 'Multiplicera in och förenkla själv. Pröva också uträkningen med ett tal, till exempel n = 2.'],
      solution:`${ratt} ${varfor}`,
      diagnose: () => 'Räknar uträkningen med bestämda tal eller med variabler? Om det är variabler: stämmer varje steg när du sätter in ett tal?' }); },
  trickAndra(){ const b = 2 * rnd(1,5), R = rnd(2,9), ans = R + b / 2;
    return numQ({ prompt:`Tricket: 1) Tänk på ett tal. 2) Lägg till ett tal. 3) Gångra med 2. 4) Dra bort ${b}. 5) Dela med 2. 6) Dra bort talet du tänkte på. Vilket tal ska läggas till i steg 2 för att svaret alltid ska bli ${R}?`, answer:ans,
      hints:['Kalla talet du tänker på n och talet i steg 2 för a. Vilket uttryck har du efter steg 6?', `Efter steg 3: 2n + 2a. Efter steg 4: 2n + 2a − ${b}. Efter steg 5: n + a − ${b / 2}. Efter steg 6: a − ${b / 2}. Det ska bli ${R}.`],
      solution:`Med n och a blir svaret a − ${b / 2}. a − ${b / 2} = ${R} ger a = ${ans}. Kontroll med talet 1: 1 + ${ans} = ${1 + ans}, · 2 = ${2 * (1 + ans)}, − ${b} = ${2 * (1 + ans) - b}, : 2 = ${(2 * (1 + ans) - b) / 2}, − 1 = ${R}.`,
      wrongs:[[R + b, `I steg 5 delas allt med 2, även ${b}. Hur mycket påverkar ${b} svaret till slut?`],[R, `Kom ihåg steg 4, där du drar bort ${b}. Hur mycket påverkar det svaret?`]] }); }
};

omrade({
  arskurs:9, amne:'matematik', omrade:'algebra', namn:'Algebra',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak9-andragradsekvationer', spar:1, uppgift:A.losPosNeg },
    { del:'matematik-ak9-visa-att-det-galler', spar:1, uppgift:V.skrivMedN },
    { del:'matematik-ak9-andragradsekvationer', spar:2, uppgift:A.antal },
    { del:'matematik-ak9-visa-att-det-galler', spar:2, uppgift:V.bevisEllerInte },
    { del:'matematik-ak9-andragradsekvationer', spar:3, uppgift:A.parentes },
    { del:'matematik-ak9-visa-att-det-galler', spar:3, uppgift:V.regelAnvand }
  ],
  delar:{
    'matematik-ak9-andragradsekvationer':{
      titel:'Enkla andragradsekvationer',
      forklaring:[
        'En [[andragradsekvation]] är en ekvation där x står i kvadrat, till exempel x² = 49. Den har [[två lösningar]]: x = 7 och x = −7, eftersom både 7 · 7 och (−7) · (−7) blir 49.',
        'Få först x² ensamt på ena sidan. Ta sedan [[kvadratroten]] och skriv både den positiva och den negativa lösningen: 3x² = 75 ger x² = 25, alltså x = 5 eller x = −5.',
        'x² = 0 har bara en lösning, x = 0. x² = −4 har ingen lösning, eftersom ett tal gånger sig självt aldrig blir negativt.',
        'Tänk på [[rimlighet]]. Gäller ekvationen en längd eller en tid är oftast bara den positiva lösningen rimlig.'
      ],
      exempel:{ titel:'Exempel: 2x² + 3 = 75', steg:['Dra bort 3 på båda sidor: 2x² = 72.','Dela båda sidor med 2: x² = 36.','Ta kvadratroten: x = 6 eller x = −6.','Kontroll: 2 · 6 · 6 + 3 = 75 och 2 · (−6) · (−6) + 3 = 75.'] },
      ord:{
        'andragradsekvation':'En ekvation där x står i kvadrat, till exempel x² = 5.',
        'två lösningar':'Två olika tal som båda gör ekvationen sann, till exempel 7 och −7 i x² = 49.',
        'kvadratroten':'Det positiva tal som gånger sig självt blir talet. √36 = 6.',
        'rimlighet':'Om svaret passar i verkligheten. En längd kan till exempel inte vara negativ.'
      },
      antal:8,
      spar:{
        1:[A.losPosNeg, A.vilketTal, A.ensamt, A.grasmatta],
        2:[A.flerSteg, A.decimal, A.antal, A.problem],
        3:[A.parentes, A.tappad, A.vilketSant, A.ramFall]
      }
    },
    'matematik-ak9-visa-att-det-galler':{
      titel:'Visa att det alltid gäller',
      forklaring:[
        'Exempel kan visa att något verkar stämma. Men bara ett resonemang med [[variabler|variabel]] visar att det alltid gäller. Ett sådant resonemang kallas ett [[bevis]].',
        'Ett jämnt tal kan skrivas 2n och ett udda tal 2n + 1. Tre tal i rad kan skrivas n, n + 1 och n + 2. Då står n för alla heltal på en gång. Det kallas att [[generalisera]].',
        'Kan ett uttryck skrivas som 2 · (något heltal) är det jämnt: 2a + 2b = 2(a + b). Kan det skrivas som 2 · (något) + 1 är det udda.',
        'För att visa att ett påstående är falskt räcker det med ett enda [[motexempel]]. ”Ett tal gånger sig självt blir alltid större” är falskt, eftersom 0,5 · 0,5 = 0,25.'
      ],
      exempel:{ titel:'Exempel: summan av två udda tal är jämn', steg:['Pröva: 3 + 5 = 8 och 7 + 9 = 16. Det verkar stämma, men exempel är inget bevis.','Skriv två udda tal med variabler: 2a + 1 och 2b + 1.','(2a + 1) + (2b + 1) = 2a + 2b + 2 = 2(a + b + 1).','Summan är 2 gånger ett heltal, alltså jämn. Det gäller för alla udda tal.'] },
      ord:{
        'variabel':'En bokstav som står för ett tal, till exempel n. Den kan stå för vilket tal som helst.',
        'bevis':'Ett resonemang som visar att något alltid gäller, inte bara i några exempel.',
        'generalisera':'Visa att något gäller i alla fall, till exempel genom att räkna med n i stället för bestämda tal.',
        'motexempel':'Ett exempel som visar att ett påstående inte alltid stämmer.'
      },
      antal:8,
      spar:{
        1:[V.trick, V.skrivMedN, V.motexempel, V.brytUt],
        2:[V.trick2, V.visaUttryck, V.bevisEllerInte, V.motexempel2],
        3:[V.visa3, V.regelAnvand, V.granska, V.trickAndra]
      },
      skriv:{
        uppgift:'Visa att summan av tre tal i rad alltid kan delas med 3. Börja gärna med ett par exempel, men visa sedan med variabler och förklara med ord varför det gäller för alla tal.',
        checklista:['Har du prövat med minst ett exempel?','Har du skrivit de tre talen med en variabel?','Har du förenklat summan och brutit ut 3?','Har du förklarat varför exemplen inte räcker men uträkningen gör det?'],
        exempel:'Du kan börja så här: ”Jag prövar först 4 + 5 + 6 = 15, som kan delas med 3. Men för att visa att det alltid gäller kallar jag det minsta talet n …”',
        modell:{
          1:'Jag prövar: 4 + 5 + 6 = 15 och 15 : 3 = 5. Det stämmer. Nu visar jag med n. Talen är n, n + 1 och n + 2. Summan är 3n + 3 = 3(n + 1). Det är 3 gånger ett tal, så det kan delas med 3.',
          2:'Exempel: 4 + 5 + 6 = 15 = 3 · 5 och 10 + 11 + 12 = 33 = 3 · 11. Det verkar stämma, men exempel visar inte att det gäller för alla tal. Kalla det minsta talet n. Då är talen n, n + 1 och n + 2. Summan blir n + n + 1 + n + 2 = 3n + 3 = 3(n + 1). Eftersom summan är 3 gånger ett heltal kan den alltid delas med 3, vilket heltal n än är.',
          3:'Om jag kallar mittentalet n blir talen n − 1, n och n + 1. Summan blir 3n, eftersom −1 och +1 tar ut varandra. Summan är alltså 3 gånger mittentalet, och därför alltid delbar med 3. Det gäller även för negativa tal: −1 + 0 + 1 = 0 = 3 · 0. Exempel som 4 + 5 + 6 = 15 kan bara visa att det verkar stämma, men uträkningen med n gäller för alla heltal på en gång. Samma idé visar att summan av fem tal i rad är 5 gånger mittentalet, men summan av fyra tal i rad kan inte alltid delas med 4: 1 + 2 + 3 + 4 = 10.'
        }
      }
    }
  }
});

})();
/* === SLUT: algebra === */

/* === OMRÅDE: geometri === */
/* === OMRÅDE: geometri (matematik åk 9) === */
/* Delat skrivs med : som i Lektionsguidens lektioner för åk 7–9. */
(function(){

/* ---------- Hjälpfunktioner ---------- */
const NAMN = ['Amira','Elias','Noah','Sara','Liam','Hiba','Omar','Maja','Leo','Nora','Sami','Mira','Adam','Lea'];
const PI_INSTR = enh => `Använd π ≈ 3,14. Du får avrunda till en decimal. Svara i ${enh}, bara talet.`;
const avr = v => Math.round(v * 1000) / 1000;
const pi = v => avr(3.14 * v);
/* Rätt svar först, sedan felalternativ utan dubbletter */
const alt = (ratt, fel) => [ratt, ...[...new Set(fel)].filter(f => f !== ratt)].slice(0, 4);
/* Stora tal i texten får mellanrum: 10000 -> 10 000 (inte decimalerna) */
const sp = t => typeof t === 'string' ? t.replace(/(?<![\d,])\d{4,}/g, m => m.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')) : t;
const fix = o => ({ ...o, prompt:sp(o.prompt), hints:o.hints.map(sp), solution:sp(o.solution), wrongs:(o.wrongs || []).map(w => [w[0], sp(w[1])]) });
const nQ = o => numQ(fix(o)), cQ = o => choiceQ(fix(o));

/* ---------- Ritverktyg ---------- */
const svg = (w, h, label, inner) => `<svg viewBox="-16 0 ${w + 16} ${h}" role="img" aria-label="${label} Figuren är inte ritad i rätt storlek.">${inner}${txt(w - 4, 12, 'Inte ritad i rätt storlek', 'end', 11)}</svg>`;
const txt = (x, y, s, anchor='middle', size=14) => `<text x="${Math.round(x)}" y="${Math.round(y)}" text-anchor="${anchor}" style="font-size:${size}px">${s}</text>`;
const lin = (p, q, w=2.5, streckad=false) => `<line x1="${Math.round(p[0])}" y1="${Math.round(p[1])}" x2="${Math.round(q[0])}" y2="${Math.round(q[1])}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round"${streckad ? ' stroke-dasharray="6 4"' : ''}/>`;
const poly = pts => `<polygon points="${pts.map(p => p.map(Math.round).join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>`;
const lbl = (x, y, s, a='middle') => s ? txt(x, y, s, a) : '';

/* L-form: ett hörn uppe till höger är bortskuret. s = { top, notchV, notchH, right, bottom, left } */
function lFig(s, beskr){
  const P = [[40,30],[150,30],[150,88],[255,88],[255,150],[40,150]];
  const t = poly(P) + lbl(95, 23, s.top) + lbl(157, 63, s.notchV, 'start') + lbl(203, 81, s.notchH) + lbl(262, 124, s.right, 'start') + lbl(148, 170, s.bottom) + lbl(33, 95, s.left, 'end');
  return svg(300, 180, `En L-formad figur. ${beskr}`, t);
}
/* T-form: en liggande rektangel överst och en stående under */
function tFig(W, h1, w, h2){
  const P = [[30,30],[250,30],[250,72],[175,72],[175,155],[105,155],[105,72],[30,72]];
  const t = poly(P) + txt(140, 23, W) + txt(23, 56, h1, 'end') + txt(140, 173, w) + txt(182, 118, h2, 'start');
  return svg(300, 180, `En T-formad figur. Den övre delen är ${W} bred och ${h1} hög. Den nedre delen är ${w} bred och ${h2} hög.`, t);
}
/* Rektangel med en halvcirkel på högra sidan */
function halvFig(L, B){
  const t = `<path d="M190,40 L40,40 L40,140 L190,140 A50,50 0 0 0 190,40" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>` + lin([190,40], [190,140], 1.5, true) + txt(115, 160, L) + txt(33, 95, B, 'end');
  return svg(300, 172, `En rektangel som är ${L} lång och ${B} bred. På den högra sidan sitter en halvcirkel. Den streckade linjen visar var rektangeln och halvcirkeln möts.`, t);
}
/* Rektangel med en halvcirkel i varje ände, som en löparbana */
function bananFig(L, d){
  const t = `<path d="M90,50 L210,50 A40,40 0 0 1 210,130 L90,130 A40,40 0 0 1 90,50" fill="none" stroke="currentColor" stroke-width="2.5"/>` + lin([90,50], [90,130], 1.5, true) + lin([210,50], [210,130], 1.5, true) + txt(150, 42, L) + txt(204, 95, d, 'end');
  return svg(300, 160, `En figur som är en rektangel med en halvcirkel i varje ände. De raka sidorna är ${L} långa. Bredden, som också är halvcirklarnas diameter, är ${d}.`, t);
}
/* Rektangulär gräsmatta med en rund damm */
function dammFig(a, b, r){
  const t = poly([[30,28],[250,28],[250,150],[30,150]]) + `<circle cx="140" cy="89" r="32" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="2"/>` + lin([140,89], [172,89], 1.5) + `<circle cx="140" cy="89" r="2.5" fill="currentColor"/>` + txt(156, 82, r, 'middle', 13) + txt(140, 168, a) + txt(23, 94, b, 'end');
  return svg(300, 178, `En rektangel som är ${a} lång och ${b} bred. Mitt i finns en cirkel med radien ${r}.`, t);
}
/* Fönster: rektangel med en halvcirkel ovanpå */
function fonsterFig(w, h){
  const t = `<path d="M90,85 L90,172 L210,172 L210,85 A60,60 0 0 0 90,85" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>` + lin([90,85], [210,85], 1.5, true) + txt(150, 190, w) + txt(83, 133, h, 'end');
  return svg(300, 198, `Ett fönster som är en rektangel med en halvcirkel ovanpå. Rektangeln är ${w} bred och ${h} hög.`, t);
}
/* Randigt område: kvadrat minus cirkel, eller ring */
function randigFig(typ, a, b){
  if (typ === 'kvadrat') {
    const t = `<path d="M90,30 H210 V150 H90 Z M150,30 A60,60 0 1 0 150,150 A60,60 0 1 0 150,30 Z" fill-rule="evenodd" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="2.5"/>` + txt(150, 168, a);
    return svg(300, 178, `En kvadrat med sidan ${a}. I kvadraten finns en cirkel som når alla fyra sidor. Området mellan kvadraten och cirkeln är färgat.`, t);
  }
  const t = `<path d="M150,20 A70,70 0 1 0 150,160 A70,70 0 1 0 150,20 Z M150,55 A35,35 0 1 0 150,125 A35,35 0 1 0 150,55 Z" fill-rule="evenodd" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="2.5"/>` + lin([150,90], [150 - 70 * 0.8, 90 - 70 * 0.6], 1.5) + lin([150,90], [185,90], 1.5) + `<circle cx="150" cy="90" r="2.5" fill="currentColor"/>` + txt(98, 70, a, 'end', 13) + txt(168, 84, b, 'middle', 13);
  return svg(300, 178, `Två cirklar med samma mittpunkt. Den stora har radien ${a} och den lilla radien ${b}. Ringen mellan dem är färgad.`, t);
}
/* Rätvinklig trapets: vänster sida lodrät, höger sida sned */
function trapetsFig(b, a, h){
  const t = poly([[40,150],[250,150],[170,40],[40,40]]) + lin([170,40], [170,150], 1.5, true) + `<polyline points="40,138 52,138 52,150" fill="none" stroke="currentColor" stroke-width="1.5"/><polyline points="40,52 52,52 52,40" fill="none" stroke="currentColor" stroke-width="1.5"/>` + txt(145, 168, b) + txt(105, 33, a) + txt(33, 98, h, 'end');
  return svg(300, 178, `En fyrhörning med två räta vinklar till vänster. Nedre sidan är ${b}, övre sidan är ${a} och den lodräta vänstra sidan är ${h}. Den högra sidan är sned. En streckad lodrät linje går från övre högra hörnet ner till nedre sidan.`, t);
}
/* Husgavel: rektangel med en likbent triangel ovanpå */
function husFig(w, hv, tt){
  const t = poly([[60,150],[220,150],[220,88],[140,30],[60,88]]) + lin([60,88], [220,88], 1.5, true) + lin([140,30], [140,88], 1.5, true) + txt(140, 168, w) + txt(227, 123, hv, 'start') + txt(146, 68, tt, 'start', 13);
  return svg(300, 178, `En husgavel: en rektangel som är ${w} bred och ${hv} hög, med en triangel ovanpå. Triangelns höjd är ${tt}. De två sneda takkanterna är lika långa.`, t);
}
/* Två likformiga trianglar, en liten och en stor */
function triPar(sBas, sSida, bBas, bSida){
  const t = poly([[20,150],[110,150],[45,95]]) + poly([[150,150],[294,150],[190,62]]) + txt(65, 168, sBas) + txt(27, 124, sSida, 'end') + txt(222, 168, bBas) + txt(163, 108, bSida, 'end');
  const beskr = sSida && bSida ? `I den lilla är basen ${sBas} och den vänstra sidan ${sSida}. I den stora är basen ${bBas} och den vänstra sidan ${bSida}.` : `Den lilla har basen ${sBas} och den stora har basen ${bBas}.`;
  return svg(300, 178, `Två likformiga trianglar. ${beskr}`, t);
}
/* Triangel med en linje parallell med basen */
function toppFig(p, q, r){
  const A = [150,20], B = [40,160], C = [260,160], D = [100.5,83], E = [199.5,83];
  const t = poly([A, B, C]) + lin(D, E) + txt(119, 52, p, 'end') + txt(64, 126, q, 'end') + txt(150, 76, r) + txt(150, 178, '?');
  return svg(300, 186, `En stor triangel. En linje inne i triangeln är parallell med basen, så att den bildar en liten triangel upptill. Den vänstra sidan är delad i ${p} upptill och ${q} nedtill. Den parallella linjen är ${r}. Basen är okänd.`, t);
}

/* ---------- Del 1: Likformighet och skala (matematik-ak9-likformighet) ---------- */
const L = {
  /* Spår 1 */
  forstora(){ const [a, b, c] = pick([[4,5,6],[3,4,5],[5,6,8],[6,8,9],[3,5,7],[2,3,4]]), k = pick([2,3,4,1.5]), sida = pick([a, b, c]), ans = avr(sida * k);
    return nQ({ instr:'Svara i cm, bara talet.', prompt:`En triangel har sidorna ${a} cm, ${b} cm och ${c} cm. Den förstoras med skalfaktorn ${fmt(k)}. Hur lång blir sidan som var ${sida} cm?`, answer:ans,
      hints:['Vad betyder skalfaktorn? Ska sidorna gångras med den eller ökas med den?', `Alla sidor gångras med ${fmt(k)}. Räkna ${sida} · ${fmt(k)}.`],
      solution:`${sida} · ${fmt(k)} = ${fmt(ans)} cm. Alla sidor gångras med samma tal, så triangeln får samma form.`,
      wrongs:[[avr(sida + k), `Likformiga figurer förstoras med gånger, inte med plus. Vad blir ${sida} · ${fmt(k)}?`]] }); },
  arLikformig(){ const a = rnd(3,8), b = rnd(2, a - 1), k = pick([2,3]), d = a * (k - 1), ratt = `${a * k} cm · ${b * k} cm`;
    const fel = [`${a * k} cm · ${b + d} cm`, `${a * k} cm · ${b} cm`, `${a * k} cm · ${b * k + 1} cm`, `${a * k + 1} cm · ${b * k} cm`];
    return cQ({ instr:'Välj den rektangel som är likformig med A.', prompt:`Rektangel A är ${a} cm lång och ${b} cm bred. Vilken av rektanglarna är likformig med A?`,
      options:alt(ratt, fel), answer:ratt,
      hints:['I likformiga figurer är alla sidor gångrade med samma tal. Hur många gånger längre är den långa sidan?', `Den långa sidan ${a * k} cm är ${k} gånger så lång som ${a} cm. Vilken rektangel har också den korta sidan ${k} gånger så lång?`],
      solution:`${a * k} : ${a} = ${k} och ${b * k} : ${b} = ${k}. Båda sidorna är gångrade med ${k}, så ${ratt} är likformig med A.`,
      diagnose: raw => raw === fel[0] ? `Här har båda sidorna blivit ${d} cm längre. Är de gångrade med samma tal?` : `Räkna ut hur många gånger längre varje sida är. Blir det samma tal för båda?` }); },
  skala(){ const s = pick([20,50,100,200]), Lm = pick({ 20:[0.8,1,1.2,1.5,2], 50:[2,2.5,3,4,5], 100:[4,5,6,8,10,12], 200:[6,8,10,12,15,20] }[s]), rit = avr(Lm * 100 / s);
    const sak = Lm <= 2 ? 'ett bord' : Lm <= 6 ? 'ett rum' : 'ett hus', Sak = cap(sak);
    if (Math.random() < 0.5) return nQ({ instr:'Svara i meter, bara talet.', prompt:`En ritning har skala 1:${s}. ${Sak} är ${fmt(rit)} cm långt på ritningen. Hur långt är det i verkligheten?`, answer:Lm,
      hints:[`Vad betyder skala 1:${s}? Hur mycket är 1 cm på ritningen i verkligheten?`, `1 cm på ritningen är ${s} cm i verkligheten. Räkna ${fmt(rit)} · ${s} och gör om till meter.`],
      solution:`${fmt(rit)} · ${s} = ${fmt(avr(rit * s))} cm = ${fmt(Lm)} m.`,
      wrongs:[[avr(rit * s), 'Det är i centimeter. Hur många meter är det?'],[avr(rit / s), `I verkligheten är saker större. Ska du gångra eller dela med ${s}?`]] });
    return nQ({ instr:'Svara i cm, bara talet.', prompt:`En ritning har skala 1:${s}. ${Sak} är ${fmt(Lm)} m långt i verkligheten. Hur långt blir det på ritningen?`, answer:rit,
      hints:['Gör om längden till centimeter först. Ska talet bli större eller mindre på ritningen?', `${fmt(Lm)} m = ${fmt(Lm * 100)} cm. Dela med ${s}.`],
      solution:`${fmt(Lm)} m = ${fmt(Lm * 100)} cm. ${fmt(Lm * 100)} : ${s} = ${fmt(rit)} cm.`,
      wrongs:[[avr(Lm / s), 'Har du gjort om meter till centimeter först?'],[avr(Lm * 100 * s), `På ritningen är saker mindre. Ska du gångra eller dela med ${s}?`]] }); },
  skalfaktorn(){ const k = pick([2,3,4,1.5,2.5]), s = k % 1 ? 2 * rnd(1,4) : rnd(2,8), S = avr(s * k);
    return nQ({ instr:'Skriv skalfaktorn som ett tal.', prompt:`Trianglarna är likformiga. Den stora är en förstoring av den lilla. Vilken är skalfaktorn?`, answer:k,
      figure:triPar(`${s} cm`, '', `${fmt(S)} cm`, ''),
      hints:['Skalfaktorn visar hur många gånger längre sidorna blir. Vilket räknesätt jämför det?', `Dela den stora basen med den lilla: ${fmt(S)} : ${s}.`],
      solution:`${fmt(S)} : ${s} = ${fmt(k)}. Skalfaktorn är ${fmt(k)}, så alla sidor i den stora triangeln är ${fmt(k)} gånger så långa.`,
      wrongs:[[avr(S - s), 'Det är skillnaden. Hur många gånger längre är den stora basen?'],[avr(s / S), 'Du delade åt fel håll. Den stora är en förstoring, så skalfaktorn är större än 1. Vilken bas ska stå först när du delar?']] }); },

  /* Spår 2 */
  /* Från gamla Elevguiden (PYT9.f3), här med figur */
  okandSida(){ const k = pick([1.5,2,2.5,3]); let a, b; do { a = rnd(2,8); b = rnd(2,8); } while (a === b || (k % 1 && (a % 2 || b % 2) && Math.random() < 0.7));
    const ka = avr(a * k), ans = avr(b * k), basKand = Math.random() < 0.5;
    const fig = basKand ? triPar(`${a} cm`, `${b} cm`, `${fmt(ka)} cm`, 'x') : triPar(`${b} cm`, `${a} cm`, 'x', `${fmt(ka)} cm`);
    return nQ({ instr:'Svara i cm, bara talet.', prompt:'Trianglarna är likformiga. Hur lång är sidan x?', answer:ans, figure:fig,
      hints:['Vilka sidor motsvarar varandra? Hur många gånger längre är den stora triangelns sidor?', `Skalfaktorn är ${fmt(ka)} : ${a} = ${fmt(k)}. Gångra den motsvarande sidan ${b} cm med ${fmt(k)}.`],
      solution:`Skalfaktorn är ${fmt(ka)} : ${a} = ${fmt(k)}. x = ${b} · ${fmt(k)} = ${fmt(ans)} cm.`,
      wrongs:[[avr(b + ka - a), 'Likformiga figurer förstoras med gånger, inte med plus. Vilken är skalfaktorn?'],[avr(b / k), 'Den stora triangeln har längre sidor. Ska du gångra eller dela med skalfaktorn?']] }); },
  kartskala(){ const t = rnd(0,2);
    if (t === 0) { const s = pick([10000,25000,50000]), cm = pick([2,3,4,5,6,8]), m = cm * s / 100;
      return nQ({ instr:'Svara i meter, bara talet.', prompt:`En karta har skala 1:${s}. Avståndet mellan två platser är ${cm} cm på kartan. Hur långt är det i verkligheten?`, answer:m,
        hints:[`Hur långt är 1 cm på kartan i verkligheten?`, `1 cm är ${s} cm = ${s / 100} m i verkligheten. Räkna ${cm} · ${s / 100}.`],
        solution:`${cm} · ${s} = ${cm * s} cm = ${m} m${m >= 1000 ? ` = ${fmt(m / 1000)} km` : ''}.`,
        wrongs:[[cm * s, 'Det är i centimeter. Hur många meter är det?'],[cm * s / 1000, 'Kontrollera omvandlingen. 100 cm är 1 m. Hur många meter blir det?']] }); }
    if (t === 1) { const s = pick([25000,50000,100000]), km = pick([1.5,2,2.5,3,3.5,4,5]), cm = avr(km * 100000 / s);
      return nQ({ instr:'Svara i cm, bara talet.', prompt:`En karta har skala 1:${s}. Två platser ligger ${fmt(km)} km från varandra. Hur långt är det på kartan?`, answer:cm,
        hints:['Gör om kilometer till centimeter först. Hur många centimeter är 1 km?', `1 km = 100 000 cm. ${fmt(km)} km = ${avr(km * 100000)} cm. Dela med ${s}.`],
        solution:`${fmt(km)} km = ${avr(km * 100000)} cm. ${avr(km * 100000)} : ${s} = ${fmt(cm)} cm.`,
        wrongs:[[avr(km * 1000 / s), 'Kontrollera omvandlingen. Hur många centimeter är 1 km?'],[avr(cm * 10), 'Kontrollera omvandlingen. 1 km = 1 000 m = 100 000 cm. Hur många centimeter är sträckan i verkligheten?']] }); }
    const [k, bild, djur] = pick([[5,3,'en myra'],[10,4,'en myra'],[5,6,'en skalbagge'],[10,5,'en nyckelpiga'],[20,6,'en loppa'],[4,8,'en humla']]), mm = avr(bild * 10 / k);
    return nQ({ instr:'Svara i mm, bara talet.', prompt:`En bild av ${djur} är förstorad i skala ${k}:1. På bilden är djuret ${bild} cm långt. Hur långt är det i verkligheten?`, answer:mm,
      hints:[`Vad betyder skala ${k}:1? Är bilden större eller mindre än verkligheten?`, `Bilden är ${k} gånger större. ${bild} cm = ${bild * 10} mm. Dela med ${k}.`],
      solution:`${bild} cm = ${bild * 10} mm. ${bild * 10} : ${k} = ${fmt(mm)} mm.`,
      wrongs:[[bild * 10 * k, `Skala ${k}:1 är en förstoring. Ska djuret vara större eller mindre i verkligheten?`],[avr(bild / k), 'Det är i centimeter. Hur många mm är det?']] }); },
  areaskala(){ const t = rnd(0,2), k = pick([2,3,4,5]);
    if (t === 0) return nQ({ prompt:`En rektangel förstoras med skalfaktorn ${k}. Hur många gånger så stor blir arean?`, answer:k * k,
      hints:['Pröva med en rektangel, till exempel 1 cm · 2 cm. Vilka mått och vilken area får förstoringen?', `Båda sidorna blir ${k} gånger så långa. Arean blir ${k} · ${k} gånger så stor.`],
      solution:`Båda sidorna gångras med ${k}, så arean gångras med ${k} · ${k} = ${k * k}. Till exempel blir 1 cm · 2 cm = 2 cm² till ${k} cm · ${2 * k} cm = ${2 * k * k} cm².`,
      wrongs:[[k, 'Det gäller för sidorna. Arean är bas gånger höjd. Hur många gånger större blir den?'],[2 * k, `Pröva med ett exempel. Vad blir arean av en rektangel som är ${k} cm lång och ${2 * k} cm bred?`]] });
    const A = pick([6,8,10,12,15,20]), kk = t === 1 ? pick([2,3]) : 0.5, ny = avr(A * kk * kk);
    return nQ({ instr:'Svara i cm², bara talet.', prompt:`En figur har arean ${A} cm². Den ${kk < 1 ? 'förminskas' : 'förstoras'} med skalfaktorn ${fmt(kk)}. Vilken area får den nya figuren?`, answer:ny,
      hints:['Vad händer med arean när alla sidor gångras med skalfaktorn?', `Arean gångras med ${fmt(kk)} · ${fmt(kk)} = ${fmt(kk * kk)}.`],
      solution:`Areaskalan är ${fmt(kk)} · ${fmt(kk)} = ${fmt(kk * kk)}. ${A} · ${fmt(kk * kk)} = ${fmt(ny)} cm².`,
      wrongs:[[avr(A * kk), `Det gäller för sidorna. Arean gångras med skalfaktorn två gånger. Vad blir ${fmt(kk)} · ${fmt(kk)}?`]] }); },
  likformigaTri(){ const [a, b, c] = pick([[3,4,5],[4,5,6],[5,6,8],[2,3,4],[5,5,8],[6,7,9]]), t = Math.random() < 0.5 ? 0 : rnd(1,2), k = pick([2,3]);
    let S, ratt;
    if (t === 0) { S = [a * k, b * k, c * k]; ratt = 'Ja, alla sidor är gångrade med samma tal'; }
    else if (t === 1) { const d = rnd(2,4); S = [a + d, b + d, c + d]; ratt = 'Nej, sidorna är inte gångrade med samma tal'; }
    else { S = [a * k, b * k, c * k + 1]; ratt = 'Nej, sidorna är inte gångrade med samma tal'; }
    const kvot = S.map((x, i) => { const q = x / [a, b, c][i]; return (Number.isInteger(q * 100) ? "= " : "≈ ") + fmt(Math.round(q * 100) / 100); });
    return cQ({ instr:'Välj det som stämmer.', prompt:`Triangel E har sidorna ${a} cm, ${b} cm och ${c} cm. Triangel F har sidorna ${S[0]} cm, ${S[1]} cm och ${S[2]} cm. Är trianglarna likformiga?`,
      options:['Ja, alla sidor är gångrade med samma tal','Nej, sidorna är inte gångrade med samma tal','Ja, alla sidor har blivit lika mycket längre'], answer:ratt,
      hints:['Dela varje sida i F med motsvarande sida i E. Blir det samma tal varje gång?', `${S[0]} : ${a} ${kvot[0]}. Räkna ut de andra två på samma sätt.`],
      solution:`${S[0]} : ${a} ${kvot[0]}, ${S[1]} : ${b} ${kvot[1]} och ${S[2]} : ${c} ${kvot[2]}. ${t === 0 ? `Alla förhållanden är ${k}, så trianglarna är likformiga.` : 'Förhållandena är inte lika, så trianglarna är inte likformiga.'}`,
      diagnose: raw => raw.includes('lika mycket') ? 'Att alla sidor blir lika mycket längre ändrar formen. Gäller det gånger eller plus för likformighet?' : 'Räkna ut alla tre förhållandena. Är de lika?' }); },

  /* Spår 3 */
  areaskala3(){ const t = rnd(0,2);
    if (t === 0) { let s, R; do { s = pick([10,20,25,50]); R = pick([20,40,50,60,80,100]); } while (!Number.isInteger(R * 1000 / (s * s)));
      const m = avr(R / (s * s)), sak = pick([['segelbåt','Modellens segel','seglet på den riktiga båten'],['villa','Modellens golv','golvet i den riktiga villan'],['buss','Modellens tak','taket på den riktiga bussen']]);
      return nQ({ instr:'Svara i m², bara talet.', prompt:`En modell av en ${sak[0]} är byggd i skala 1:${s}. ${sak[1]} har arean ${fmt(m)} m². Hur stor är arean av ${sak[2]}?`, answer:R,
        hints:['Längderna är ' + s + ' gånger större i verkligheten. Hur många gånger större blir arean?', `Arean blir ${s} · ${s} = ${s * s} gånger större. Räkna ${fmt(m)} · ${s * s}.`],
        solution:`Areaskalan är ${s} · ${s} = ${s * s}. ${fmt(m)} · ${s * s} = ${R} m².`,
        wrongs:[[avr(m * s), `Det gäller för längderna. Arean har två längder gånger varandra. Hur många gånger större blir den?`]] }); }
    if (t === 1) { const k = rnd(2,6);
      return nQ({ instr:'Skriv skalfaktorn som ett tal.', prompt:`En figur förstoras. Den nya figuren har ${k * k} gånger så stor area. Vilken är skalfaktorn för längderna?`, answer:k,
        hints:['Om skalfaktorn är k, hur många gånger större blir arean?', `Arean blir k · k gånger större. Vilket tal gånger sig självt blir ${k * k}?`],
        solution:`k · k = ${k * k}, så k = √${k * k} = ${k}. Längderna är ${k} gånger så långa.`,
        wrongs:[[k * k, 'Det är areaskalan. Hur stor är skalfaktorn för längderna?'],[k * k / 2, `Vilket tal gånger sig självt blir ${k * k}?`]] }); }
    const s = pick([5000,10000,20000]), cm2 = pick([2,3,4,5,6,8]), m2 = cm2 * (s / 100) ** 2;
    return nQ({ instr:'Svara i m², bara talet.', prompt:`En karta har skala 1:${s}. En park är ${cm2} cm² på kartan. Hur stor area har parken i verkligheten?`, answer:m2,
      hints:[`1 cm på kartan är ${s / 100} m i verkligheten. Hur stor area är en ruta på 1 cm · 1 cm i verkligheten?`, `1 cm² motsvarar ${s / 100} m · ${s / 100} m = ${(s / 100) ** 2} m². Gångra med ${cm2}.`],
      solution:`1 cm motsvarar ${s / 100} m, så 1 cm² motsvarar ${s / 100} · ${s / 100} = ${(s / 100) ** 2} m². ${cm2} · ${(s / 100) ** 2} = ${m2} m².`,
      wrongs:[[cm2 * s / 100, 'Det gäller för längder. Hur stor blir arean av en ruta på 1 cm · 1 cm?']] }); },
  /* Från gamla Elevguiden (PYT9.u3) */
  skugga(){ const [h, s] = pick([[1,2],[1.5,2],[2,3],[1.5,3],[2,5],[1,4]]), S = s * rnd(3,8), ans = avr(S * h / s), [sak, best] = pick([['En flaggstång','flaggstången'],['Ett träd','trädet'],['En lyktstolpe','lyktstolpen']]);
    return nQ({ instr:'Svara i meter, bara talet.', prompt:`${sak} kastar en ${fmt(S)} m lång skugga. Samtidigt kastar en ${fmt(h)} m lång pinne en ${fmt(s)} m lång skugga. Hur hög är ${best}?`, answer:ans,
      hints:['Solens strålar bildar två likformiga trianglar. Hur många gånger längre är den långa skuggan än pinnens skugga?', `${fmt(S)} : ${fmt(s)} = ${fmt(S / s)}. Höjden är lika många gånger större än pinnens höjd.`],
      solution:`Skalfaktorn är ${fmt(S)} : ${fmt(s)} = ${fmt(S / s)}. Höjden är ${fmt(S / s)} · ${fmt(h)} = ${fmt(ans)} m. Trianglarna är likformiga eftersom solen står lika högt och båda står lodrätt.`,
      wrongs:[[avr(S * s / h), 'Du har ställt upp förhållandet åt fel håll. Hur många gånger längre är den långa skuggan än pinnens skugga?'],[avr(S - s + h), 'Likformighet handlar om gånger, inte om plus och minus. Vilken är skalfaktorn?']] }); },
  vilketSant(){
    const SANT = [['Alla kvadrater är likformiga','Alla vinklar är 90° och alla sidor gångras med samma tal.'],['Alla liksidiga trianglar är likformiga','Alla vinklar är 60°.'],['Två cirklar är alltid likformiga','En cirkel förstoras bara genom att radien gångras med ett tal.'],['Om skalfaktorn är 3 blir arean 9 gånger så stor','Arean gångras med 3 · 3 = 9.'],['Skala 1:100 betyder att 1 cm på ritningen är 1 m i verkligheten','100 cm = 1 m.']];
    const FALSKT = [['Alla rektanglar är likformiga','En rektangel som är 2 cm lång och 1 cm bred har inte samma form som en som är 3 cm lång och 1 cm bred.'],['Om alla sidor ökar med 2 cm blir figuren likformig','Likformighet kräver att sidorna gångras med samma tal, inte att de ökar lika mycket.'],['Om skalfaktorn är 3 blir arean 3 gånger så stor','Arean gångras med 3 · 3 = 9.'],['Alla rätvinkliga trianglar är likformiga','De andra två vinklarna kan vara olika, till exempel 30° och 60° eller 45° och 45°.'],['Alla romber är likformiga','Sidorna är lika långa, men vinklarna kan vara olika.'],['Skala 1:50 betyder att 1 cm på ritningen är 50 m i verkligheten','1 cm på ritningen är 50 cm i verkligheten.']];
    const s = pick(SANT), f = shuffle(FALSKT).filter(x => !(x[0].includes('skalfaktorn är 3') && s[0].includes('skalfaktorn är 3'))).slice(0, 2), alla = [s, ...f];
    return cQ({ instr:'Välj det påstående som stämmer.', prompt:'Bara ett av påståendena stämmer. Vilket?', options:alla.map(x => x[0]), answer:s[0],
      hints:['Likformiga figurer har lika stora vinklar och sidor som gångras med samma tal. Gäller det alltid för figurerna i påståendet?', 'Försök hitta ett motexempel till varje påstående. Det som inte går att motbevisa stämmer.'],
      solution:`${s[0]} stämmer. ${s[1]} ${f.map(x => `”${x[0]}” stämmer inte. ${x[1]}`).join(' ')}`,
      diagnose: raw => { const x = f.find(y => y[0] === raw); return x ? `Kontrollera: ${x[1]} Vilket av de andra påståendena stämmer?` : null; } }); },
  topp(){ const [p, q] = pick([[2,2],[3,3],[4,2],[2,3],[4,6],[3,6],[2,4],[5,5],[6,3]]), r = pick([2,3,4,5,6]), k = (p + q) / p, ans = avr(r * k);
    return nQ({ instr:'Svara i cm, bara talet.', prompt:`Linjen inne i triangeln är parallell med basen. Den lilla triangeln upptill är likformig med den stora. Måtten är i cm. Hur lång är basen?`, answer:ans,
      figure:toppFig(`${p}`, `${q}`, `${r}`),
      hints:['Hur lång är hela den vänstra sidan i den stora triangeln? Vilken sida i den lilla triangeln motsvarar den?', `Hela sidan är ${p} + ${q} = ${p + q}. Skalfaktorn är ${p + q} : ${p} = ${fmt(k)}. Gångra ${r} med den.`],
      solution:`Den lilla triangeln har sidan ${p} och den stora ${p} + ${q} = ${p + q}. Skalfaktorn är ${p + q} : ${p} = ${fmt(k)}. Basen är ${r} · ${fmt(k)} = ${fmt(ans)} cm.`,
      wrongs:[[avr(r * (p + q) / q), `Den lilla triangelns sida är ${p}, inte ${q}. Vilka sidor motsvarar varandra?`],[r + q, 'Likformighet handlar om gånger, inte om plus. Vilken är skalfaktorn?'],[avr(r * q / p), `Den stora triangelns sida är hela sidan, ${p} + ${q}. Vilken är skalfaktorn då?`]] }); }
};

/* ---------- Del 2: Sammansatta figurer (matematik-ak9-sammansatta-figurer) ---------- */
/* Mått till en L-form. W bred, H hög, hörnet w × h är bortskuret. */
function lMatt(){ const W = rnd(8,16), H = rnd(6,12), w = rnd(3, W - 3), h = rnd(2, H - 2); return { W, H, w, h, top:W - w, right:H - h }; }
const TRIP = [[3,4,5],[4,3,5],[6,8,10],[8,6,10],[5,12,13],[12,5,13],[9,12,15],[12,9,15]];
const S = {
  /* Spår 1 */
  lForm(){ const m = lMatt(), ans = m.top * m.H + m.w * m.right;
    return nQ({ instr:'Svara i cm², bara talet.', prompt:'Hur stor area har figuren? Måtten är i cm.', answer:ans,
      figure:lFig({ top:`${m.top}`, notchV:`${m.h}`, notchH:`${m.w}`, right:`${m.right}`, bottom:`${m.W}`, left:`${m.H}` }, `Nedre sidan är ${m.W} cm och vänstra sidan ${m.H} cm. Övre sidan är ${m.top} cm. Hörnet uppe till höger är bortskuret: ${m.h} cm ner och ${m.w} cm åt höger. Högra sidan är ${m.right} cm.`),
      hints:['Kan du dela figuren i två rektanglar? Var drar du linjen?', `Dra en lodrät linje. Den vänstra rektangeln är ${m.top} · ${m.H}. Den högra är ${m.w} · ${m.right}.`],
      solution:`Vänster rektangel: ${m.top} · ${m.H} = ${m.top * m.H} cm². Höger rektangel: ${m.w} · ${m.right} = ${m.w * m.right} cm². Arean: ${m.top * m.H} + ${m.w * m.right} = ${ans} cm². Du kan också räkna ${m.W} · ${m.H} − ${m.w} · ${m.h}.`,
      wrongs:[[m.W * m.H, 'Det är arean av hela rektangeln runt figuren. Vilken del saknas?'],[2 * m.W + 2 * m.H, 'Det är omkretsen. Hur räknar du arean av rektanglarna?']] }); },
  rektHalv(){ const Lg = rnd(6,14), B = 2 * rnd(2,5), r = B / 2, ans = avr(Lg * B + 3.14 * r * r / 2);
    return nQ({ instr:PI_INSTR('cm²'), prompt:'Figuren är en rektangel och en halvcirkel. Hur stor är hela figurens area?', answer:ans,
      figure:halvFig(`${Lg} cm`, `${B} cm`),
      hints:['Vilka två figurer består den av? Hur stor är radien i halvcirkeln?', `Radien är halva bredden: ${B} : 2 = ${r} cm. Halvcirkelns area är 3,14 · ${r} · ${r} : 2.`],
      solution:`Rektangeln: ${Lg} · ${B} = ${Lg * B} cm². Halvcirkeln: 3,14 · ${r} · ${r} : 2 = ${fmt(pi(r * r / 2))} cm². Hela arean: ${Lg * B} + ${fmt(pi(r * r / 2))} = ${fmt(ans)} cm².`,
      wrongs:[[avr(Lg * B + 3.14 * r * r), 'Du tog med en hel cirkel. Hur stor del av en cirkel är det?'],[avr(Lg * B + 3.14 * B * B / 2), `Du räknade med diametern. Radien är halva diametern. Hur lång är den?`],[Lg * B, 'Det är bara rektangeln. Vad är halvcirkelns area?']] }); },
  tForm(){ const W = rnd(8,14), h1 = rnd(2,4), w = rnd(2,4), h2 = rnd(4,9), ans = W * h1 + w * h2;
    return nQ({ instr:'Svara i cm², bara talet.', prompt:'Hur stor area har den T-formade figuren?', answer:ans,
      figure:tFig(`${W} cm`, `${h1} cm`, `${w} cm`, `${h2} cm`),
      hints:['Vilka två rektanglar består figuren av?', `Den övre rektangeln är ${W} · ${h1}. Den nedre är ${w} · ${h2}.`],
      solution:`Övre: ${W} · ${h1} = ${W * h1} cm². Nedre: ${w} · ${h2} = ${w * h2} cm². Arean: ${W * h1} + ${w * h2} = ${ans} cm².`,
      wrongs:[[W * (h1 + h2), 'Hela figuren är inte så bred. Hur bred är den nedre delen?'],[W * h1 * w * h2, 'Areorna ska läggas ihop, inte gångras. Vad blir summan?']] }); },
  rum(){ const m = lMatt(), ans = 2 * m.W + 2 * m.H;
    return nQ({ instr:'Svara i meter, bara talet.', prompt:'Ett rum har formen i figuren. Det ska få en list längs alla väggar. Hur lång list behövs? Måtten är i meter.', answer:ans,
      figure:lFig({ top:`${m.top}`, notchV:`${m.h}`, notchH:`${m.w}`, right:`${m.right}`, bottom:`${m.W}`, left:`${m.H}` }, `Rummets väggar är ${m.W} m, ${m.H} m, ${m.top} m, ${m.h} m, ${m.w} m och ${m.right} m långa.`),
      hints:['Listen ska gå runt hela rummet. Hur många väggar har det?', 'Lägg ihop alla sex sidorna.'],
      solution:`${m.W} + ${m.H} + ${m.top} + ${m.h} + ${m.w} + ${m.right} = ${ans} m.`,
      wrongs:[[m.top * m.H + m.w * m.right, 'Det är golvets area. Hur lång är kanten runt rummet?'],[m.W + m.H + m.top + m.right, 'Har du räknat med alla sex väggarna? Vilka två små väggar i hörnet fattas?']] }); },

  /* Spår 2 */
  dammen(){ const a = rnd(10,20), b = rnd(8,15), r = rnd(1,3), ans = avr(a * b - 3.14 * r * r);
    return nQ({ instr:PI_INSTR('m²'), prompt:'En rektangulär gräsmatta har en rund damm. Hur stor area har gräset?', answer:ans,
      figure:dammFig(`${a} m`, `${b} m`, `r = ${r} m`),
      hints:['Hur stor är hela rektangeln? Vad ska dras bort?', `Hela rektangeln är ${a} · ${b}. Dammen är en cirkel: 3,14 · ${r} · ${r}.`],
      solution:`Rektangeln: ${a} · ${b} = ${a * b} m². Dammen: 3,14 · ${r} · ${r} = ${fmt(pi(r * r))} m². Gräset: ${a * b} − ${fmt(pi(r * r))} = ${fmt(ans)} m².`,
      wrongs:[[avr(a * b + 3.14 * r * r), 'Dammen är inte gräs. Ska den läggas till eller dras bort?'],[avr(a * b - 3.14 * 2 * r * 2 * r), 'Du räknade med diametern. Radien är utritad. Vad blir 3,14 · r · r?'],[a * b, 'Det är hela rektangeln. Hur stor är dammen?']] }); },
  banan(){ const Lg = rnd(4,12), d = 2 * rnd(1,3), r = d / 2;
    if (Math.random() < 0.5) { const ans = avr(2 * Lg + 3.14 * d);
      return nQ({ instr:PI_INSTR('m'), prompt:'En rabatt har formen av en rektangel med en halvcirkel i varje ände. Hur lång är omkretsen?', answer:ans,
        figure:bananFig(`${Lg} m`, `${d} m`),
        hints:['Vilka delar har kanten? Räknas de streckade linjerna?', `Kanten är två raka sidor och två halvcirklar. Två halvcirklar blir en hel cirkel med omkretsen 3,14 · ${d}.`],
        solution:`Raka sidor: 2 · ${Lg} = ${2 * Lg} m. Två halvcirklar är en hel cirkel: 3,14 · ${d} = ${fmt(pi(d))} m. Omkretsen: ${2 * Lg} + ${fmt(pi(d))} = ${fmt(ans)} m. De streckade linjerna räknas inte.`,
        wrongs:[[avr(2 * Lg + 2 * d + 3.14 * d), 'De streckade linjerna är inte en del av kanten. Ska de räknas?'],[avr(2 * Lg + 3.14 * d / 2), 'Det finns två halvcirklar. Hur mycket blir de tillsammans?']] }); }
    const ans = avr(Lg * d + 3.14 * r * r);
    return nQ({ instr:PI_INSTR('m²'), prompt:'En rabatt har formen av en rektangel med en halvcirkel i varje ände. Hur stor är arean?', answer:ans,
      figure:bananFig(`${Lg} m`, `${d} m`),
      hints:['Vilka figurer består den av? Vad blir två halvcirklar tillsammans?', `Rektangeln är ${Lg} · ${d}. Två halvcirklar blir en hel cirkel med radien ${r} m.`],
      solution:`Rektangeln: ${Lg} · ${d} = ${Lg * d} m². Två halvcirklar är en cirkel: 3,14 · ${r} · ${r} = ${fmt(pi(r * r))} m². Arean: ${Lg * d} + ${fmt(pi(r * r))} = ${fmt(ans)} m².`,
      wrongs:[[avr(Lg * d + 3.14 * d * d), 'Du räknade med diametern. Radien är halva diametern. Hur lång är den?'],[avr(Lg * d + 3.14 * r * r / 2), 'Det finns två halvcirklar. Hur mycket blir de tillsammans?'],[Lg * d, 'Det är bara rektangeln. Hur stora är halvcirklarna?']] }); },
  saknade(){ const m = lMatt(), omk = Math.random() < 0.5, ans = omk ? 2 * m.W + 2 * m.H : m.W * m.H - m.w * m.h;
    return nQ({ instr:omk ? 'Svara i cm, bara talet.' : 'Svara i cm², bara talet.', prompt:`Två sidor, a och b, saknar mått. Hur ${omk ? 'lång är omkretsen' : 'stor är arean'}? Måtten är i cm.`, answer:ans,
      figure:lFig({ top:`${m.top}`, notchV:'a', notchH:'b', right:`${m.right}`, bottom:`${m.W}`, left:`${m.H}` }, `Nedre sidan är ${m.W} cm, vänstra sidan ${m.H} cm, övre sidan ${m.top} cm och högra sidan ${m.right} cm. Hörnets två sidor heter a (lodrät) och b (vågrät).`),
      hints:['Hur kan du räkna ut a och b från de sidor du vet? Jämför den nedre sidan med den övre.', `b = ${m.W} − ${m.top} = ${m.w} cm och a = ${m.H} − ${m.right} = ${m.h} cm.`],
      solution:`b = ${m.W} − ${m.top} = ${m.w} cm och a = ${m.H} − ${m.right} = ${m.h} cm. ${omk ? `Omkretsen: ${m.W} + ${m.H} + ${m.top} + ${m.h} + ${m.w} + ${m.right} = ${ans} cm.` : `Arean: ${m.W} · ${m.H} − ${m.w} · ${m.h} = ${m.W * m.H} − ${m.w * m.h} = ${ans} cm².`}`,
      wrongs: omk ? [[m.W + m.H + m.top + m.right, 'Du glömde a och b. Hur långa är de?'],[m.W * m.H - m.w * m.h, 'Det är arean. Hur lång är kanten runt figuren?']] : [[m.W * m.H, 'Det är hela rektangeln. Hur stort är hörnet som saknas?'],[2 * m.W + 2 * m.H, 'Det är omkretsen. Hur räknar du arean?']] }); },
  /* Pythagoras sats i sammansatta figurer, som i gamla Elevguiden (PYT9) */
  pytFigur(){ const [x, y, z] = pick(TRIP);
    if (Math.random() < 0.5) { const a = rnd(3,10), b = a + x, h = y, ans = a + b + h + z;
      return nQ({ instr:'Svara i cm, bara talet.', prompt:'Hur lång är omkretsen av fyrhörningen? Den sneda sidan får du räkna ut med Pythagoras sats.', answer:ans,
        figure:trapetsFig(`${b} cm`, `${a} cm`, `${h} cm`),
        hints:['Den streckade linjen bildar en rätvinklig triangel med den sneda sidan. Hur långa är triangelns kateter?', `Kateterna är ${b} − ${a} = ${x} cm och ${h} cm. Den sneda sidan c: c² = ${x}² + ${h}² = ${x * x + h * h}.`],
        solution:`Kateterna är ${x} cm och ${h} cm. c² = ${x * x} + ${h * h} = ${z * z}, så c = ${z} cm. Omkretsen: ${a} + ${b} + ${h} + ${z} = ${ans} cm.`,
        wrongs:[[a + b + 2 * h, 'Den sneda sidan är längre än den lodräta. Hur lång blir den med Pythagoras sats?'],[a + b + h, 'Du glömde den sneda sidan. Hur lång är den?']] }); }
    const half = x, tt = y, s = z, w = 2 * half, hv = rnd(3,8), ans = w + 2 * hv + 2 * s;
    return nQ({ instr:'Svara i m, bara talet.', prompt:'En husgavel ska få en list längs hela kanten. Hur lång list behövs? Takkanterna får du räkna ut med Pythagoras sats.', answer:ans,
      figure:husFig(`${w} m`, `${hv} m`, `${tt} m`),
      hints:['Den streckade höjden delar taket i två rätvinkliga trianglar. Hur långa är kateterna?', `Kateterna är halva bredden, ${half} m, och takhöjden ${tt} m. Takkanten s: s² = ${half}² + ${tt}² = ${half * half + tt * tt}.`],
      solution:`s² = ${half * half} + ${tt * tt} = ${s * s}, så s = ${s} m. Listen: ${w} + 2 · ${hv} + 2 · ${s} = ${ans} m. Den streckade linjen räknas inte.`,
      wrongs:[[w + 2 * hv + 2 * tt, 'Takkanten är sned och längre än takhöjden. Hur lång blir den med Pythagoras sats?'],[2 * w + 2 * hv + 2 * s, 'Den streckade linjen är inte en del av kanten. Ska den räknas?'],[w + 2 * hv + s, 'Taket har två takkanter. Har du räknat med båda?']] }); },

  /* Spår 3 */
  fonster(){ const w = pick([60,80,100,120]), h = pick([80,90,100,120,140]), r = w / 2;
    if (Math.random() < 0.5) { const ans = avr(w * h + 3.14 * r * r / 2);
      return nQ({ instr:PI_INSTR('cm²'), prompt:'Ett fönster har formen i figuren. Hur stor area glas behövs?', answer:ans,
        figure:fonsterFig(`${w} cm`, `${h} cm`),
        hints:['Vilka figurer består fönstret av? Hur stor är halvcirkelns radie?', `Radien är ${w} : 2 = ${r} cm. Halvcirkeln: 3,14 · ${r} · ${r} : 2.`],
        solution:`Rektangeln: ${w} · ${h} = ${w * h} cm². Halvcirkeln: 3,14 · ${r} · ${r} : 2 = ${fmt(pi(r * r / 2))} cm². Glaset: ${w * h} + ${fmt(pi(r * r / 2))} = ${fmt(ans)} cm².`,
        wrongs:[[avr(w * h + 3.14 * r * r), 'Det är en halv cirkel ovanpå. Har du tagit med en hel?'],[avr(w * h + 3.14 * w * w / 2), 'Du räknade med diametern. Hur lång är radien?']] }); }
    const ans = avr(w + 2 * h + 3.14 * w / 2);
    return nQ({ instr:PI_INSTR('cm'), prompt:'Ett fönster har formen i figuren. Hur lång list behövs runt hela fönstret?', answer:ans,
      figure:fonsterFig(`${w} cm`, `${h} cm`),
      hints:['Vilka delar har kanten? Räknas den streckade linjen?', `Kanten är tre raka sidor (${w} + ${h} + ${h}) och en halvcirkel. En hel cirkels omkrets är 3,14 · ${w}.`],
      solution:`Raka sidor: ${w} + ${h} + ${h} = ${w + 2 * h} cm. Halvcirkeln: 3,14 · ${w} : 2 = ${fmt(pi(w / 2))} cm. Listen: ${w + 2 * h} + ${fmt(pi(w / 2))} = ${fmt(ans)} cm. Den streckade linjen räknas inte.`,
      wrongs:[[avr(2 * w + 2 * h + 3.14 * w / 2), 'Den streckade linjen är inte en del av kanten. Ska den räknas?'],[avr(w + 2 * h + 3.14 * w), 'Det är bara en halvcirkel. Hur mycket av cirkelns omkrets ska med?']] }); },
  randigt(){
    if (Math.random() < 0.5) { const s = 2 * rnd(2,6), r = s / 2, ans = avr(s * s - 3.14 * r * r);
      return nQ({ instr:PI_INSTR('cm²'), prompt:'Hur stor area har det färgade området mellan kvadraten och cirkeln?', answer:ans,
        figure:randigFig('kvadrat', `${s} cm`),
        hints:['Vilken stor figur ska du börja med, och vad ska dras bort? Hur stor är cirkelns radie?', `Cirkeln når kvadratens sidor, så diametern är ${s} cm och radien ${r} cm. Räkna ${s} · ${s} − 3,14 · ${r} · ${r}.`],
        solution:`Kvadraten: ${s} · ${s} = ${s * s} cm². Cirkeln: 3,14 · ${r} · ${r} = ${fmt(pi(r * r))} cm². Det färgade området: ${s * s} − ${fmt(pi(r * r))} = ${fmt(ans)} cm².`,
        wrongs:[[pi(r * r), 'Det är cirkelns area. Det färgade området ligger utanför cirkeln. Vad ska du dra bort cirkeln från?']] }); }
    const R = rnd(5,10), r = rnd(2, R - 2), ans = avr(3.14 * (R * R - r * r));
    return nQ({ instr:PI_INSTR('cm²'), prompt:'Hur stor area har den färgade ringen?', answer:ans,
      figure:randigFig('ring', `${R} cm`, `${r} cm`),
      hints:['Ringen är den stora cirkeln minus den lilla. Hur stor är varje cirkels area?', `Stor: 3,14 · ${R} · ${R}. Liten: 3,14 · ${r} · ${r}. Dra bort den lilla från den stora.`],
      solution:`Stor cirkel: 3,14 · ${R} · ${R} = ${fmt(pi(R * R))} cm². Liten cirkel: 3,14 · ${r} · ${r} = ${fmt(pi(r * r))} cm². Ringen: ${fmt(pi(R * R))} − ${fmt(pi(r * r))} = ${fmt(ans)} cm².`,
      wrongs:[[avr(3.14 * (R - r) * (R - r)), 'Du drog bort radierna först. Hur stor är varje cirkels area, om du räknar dem för sig?'],[pi(R * R), 'Det är hela den stora cirkeln. Vad ska dras bort?']] }); },
  sammaArea(){ const [N, a, b] = pick([[12,3,4],[16,4,4],[18,3,6],[20,4,5],[24,4,6],[30,5,6],[36,6,6]]), ans = 2 * (a + b);
    const lang = 2 * (N + 1);
    return nQ({ instr:'Svara med antalet rutsidor, bara talet.', prompt:`En figur ska byggas av ${N} hela rutor som sitter ihop sida mot sida. Varje ruta är en kvadrat med sidan 1. Vilken är den minsta omkrets figuren kan ha?`, answer:ans,
      hints:['Ska figuren vara lång och smal eller så nära en kvadrat som möjligt för att få kort omkrets?', `Pröva rektanglar med arean ${N}, till exempel 1 · ${N}, 2 · ${N / 2} och ${a} · ${b}. Räkna omkretsen för varje.`],
      solution:`Figurer nära en kvadrat har kortast omkrets. Rektangeln ${a} · ${b} = ${N} ger omkretsen 2 · (${a} + ${b}) = ${ans}. En lång rad med ${N} rutor har omkretsen ${lang}. Samma area kan alltså ha olika omkrets.`,
      wrongs:[[lang, 'Det är omkretsen för en lång rad. Kan en mer kvadratisk figur få kortare omkrets?'],[N, 'Det är arean, antalet rutor. Hur många rutsidor går runt figuren?']] }); },
  granska(){ const namn = pick(NAMN);
    if (Math.random() < 0.5) { const Lg = rnd(6,14), B = 2 * rnd(2,5), fel = avr(2 * Lg + 2 * B + 3.14 * B / 2), ans = avr(2 * Lg + B + 3.14 * B / 2);
      return nQ({ instr:PI_INSTR('cm'), prompt:`${namn} räknar omkretsen av figuren så här: 2 · ${Lg} + 2 · ${B} + 3,14 · ${B} : 2 = ${fmt(fel)} cm. Vad är rätt omkrets?`, answer:ans,
        figure:halvFig(`${Lg} cm`, `${B} cm`),
        hints:[`Vilka sidor finns på kanten runt hela figuren? Räknade ${namn} med någon sida som är inne i figuren?`, `Den streckade sidan, ${B} cm, är skarven mellan rektangeln och halvcirkeln. Den ska inte räknas.`],
        solution:`${namn} tog med skarven. Kanten är ${Lg} + ${Lg} + ${B} + halvcirkeln 3,14 · ${B} : 2 = ${fmt(pi(B / 2))}. Omkretsen: ${2 * Lg + B} + ${fmt(pi(B / 2))} = ${fmt(ans)} cm.`,
        wrongs:[[fel, `Det är ${namn}s svar. Vilken sida ligger inne i figuren?`],[avr(2 * Lg + B + 3.14 * B), 'Det är bara en halvcirkel på kanten. Hur mycket av cirkelns omkrets ska med?']] }); }
    const m = lMatt(), fel = 2 * (m.top + m.H) + 2 * (m.w + m.right), ans = 2 * m.W + 2 * m.H;
    return nQ({ instr:'Svara i cm, bara talet.', prompt:`${namn} delar figuren i två rektanglar och lägger ihop deras omkretsar: ${2 * (m.top + m.H)} + ${2 * (m.w + m.right)} = ${fel} cm. Vad är rätt omkrets? Måtten är i cm.`, answer:ans,
      figure:lFig({ top:`${m.top}`, notchV:`${m.h}`, notchH:`${m.w}`, right:`${m.right}`, bottom:`${m.W}`, left:`${m.H}` }, `Sidorna är ${m.W} cm, ${m.H} cm, ${m.top} cm, ${m.h} cm, ${m.w} cm och ${m.right} cm.`),
      hints:[`När ${namn} lägger ihop två omkretsar, vilken linje räknas då fast den ligger inne i figuren?`, `Skarven, ${m.right} cm lång, räknas två gånger i ${namn}s uträkning. Den ska inte räknas alls. Lägg i stället ihop de sex sidorna.`],
      solution:`Skarven mellan rektanglarna är ${m.right} cm och kom med två gånger: ${fel} − 2 · ${m.right} = ${ans} cm. Kontroll: ${m.W} + ${m.H} + ${m.top} + ${m.h} + ${m.w} + ${m.right} = ${ans} cm.`,
      wrongs:[[fel, `Det är ${namn}s svar. Vilken linje ligger inne i figuren?`],[fel - m.right, 'Skarven kom med i båda omkretsarna. Hur många gånger ska den dras bort?']] }); }
};

/* ---------- Ny del: Pyramid, kon och klot (matematik-ak9-pyramid-kon-klot) ---------- */
/* Kon, pyramid och klot. Måtten skrivs bredvid figuren. */
const spetsFig = (typ, bas, h) => { const kon = typ === 'kon', x = 130, yb = 138, yt = 28;
  const t = (kon ? `<path d="M65,${yb} L${x},${yt} L195,${yb} A65,15 0 0 1 65,${yb}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M65,${yb} A65,15 0 0 1 195,${yb}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>` + (bas.startsWith('d') ? lin([65,yb], [195,yb], 1.5) : lin([x,yb], [195,yb], 1.5))
    : `<path d="M60,${yb} L155,158 L205,125 L${x},${yt} Z M155,158 L${x},${yt}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>` + lin([60,yb], [108,112], 1.5, true) + lin([108,112], [205,125], 1.5, true) + lin([108,112], [x,yt], 1.5, true))
    + lin([x,yt], [x,yb - 4], 1.5, true) + txt(215, 80, `h = ${h}`, 'start') + txt(kon ? x : 100, 178, bas);
  return svg(300, 186, `${kon ? 'En kon' : 'En pyramid med kvadratisk basyta'}. ${kon ? (bas.startsWith('d') ? 'Diametern' : 'Radien') : 'Sidan i basytan'} är ${bas.replace(/^[drs] = /, '')} och höjden är ${h}.`, t); };
const klotFig = matt => svg(300, 176, `Ett klot. ${matt.startsWith('d') ? 'Diametern' : 'Radien'} är ${matt.replace(/^[dr] = /, '')}.`, `<circle cx="150" cy="90" r="68" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M82,90 A68,17 0 0 0 218,90" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M82,90 A68,17 0 0 1 218,90" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>` + (matt.startsWith('d') ? lin([82,90], [218,90], 2) : lin([150,90], [218,90], 2)) + `<circle cx="150" cy="90" r="3" fill="currentColor"/>` + txt(226, 95, matt, 'start', 13));
/* Med pi: samma hjälp när eleven har avrundat sitt svar till en decimal */
const pQ = o => nQ({ ...o, wrongs:o.wrongs.flatMap(([v, t]) => [[v, t], [Math.round((v + 1e-9) * 10) / 10, t]]) });
const KK = {
  /* Spår 1 */
  spetsBV(){ let B, h; do { B = rnd(8,60); h = rnd(4,15); } while (B * h % 3); const V = B * h / 3, typ = pick(['pyramid','kon']);
    return nQ({ instr:'Svara i cm³, bara talet.', prompt:`En ${typ} har basytan ${B} cm² och höjden ${h} cm. Vad är volymen?`, answer:V,
      hints:[`En ${typ} har en spets. Hur stor del av ett prisma eller en cylinder med samma basyta och höjd rymmer den?`, `Räkna ${B} · ${h} och dela sedan med 3.`],
      solution:`V = B · h : 3 = ${B} · ${h} : 3 = ${B * h} : 3 = ${V} cm³.`, wrongs:[[B * h, 'Det är volymen av hela prismat eller cylindern. Hur många sådana spetsiga kroppar ryms i den?']] }); },
  konICylinder(){ const V = 3 * rnd(15,200), upp = Math.random() < 0.5, par = pick([['kon','cylinder'],['pyramid','rätblock']]), be = par[1] === 'rätblock' ? 'Ett' : 'En', best = par[1] === 'rätblock' ? 'rätblocket' : 'cylindern', p = par[0] === 'kon' ? 'konen' : 'pyramiden';
    return nQ({ instr:'Svara i cm³, bara talet.', prompt:`${be} ${par[1]} och en ${par[0]} har samma basyta och samma höjd. ${upp ? `${cap(p)} har volymen ${V / 3} cm³. Vad är ${best === 'cylindern' ? 'cylinderns' : 'rätblockets'} volym?` : `${cap(best)} har volymen ${V} cm³. Vad är ${p === 'konen' ? 'konens' : 'pyramidens'} volym?`}`, answer:upp ? V : V / 3,
      hints:[`Vilken av kropparna rymmer mest? Hur många gånger mer?`, `${cap(p)} rymmer en tredjedel av ${best}.`],
      solution:upp ? `Tre lika stora ${par[0] === 'kon' ? 'konor' : 'pyramider'} fyller ${best}. 3 · ${V / 3} = ${V} cm³.` : `${cap(p)} rymmer en tredjedel: ${V} : 3 = ${V / 3} cm³.`,
      wrongs:[[upp ? V / 9 : V * 3, `Vilken kropp är störst, ${p} eller ${best}? Blir ditt svar rimligt?`],[upp ? V * 2 / 3 : V / 2, 'Hur många fulla behövs för att fylla den större kroppen? Det är fler än två.']] }); },
  konR(){ let r, h; do { r = rnd(2,6); h = rnd(4,15); } while ((r * r * h) % 3); const V = pi(r * r * h / 3);
    return pQ({ instr:PI_INSTR('cm³'), prompt:`En kon har radien ${r} cm och höjden ${h} cm. Vad är volymen?`, figure:spetsFig('kon', `r = ${r} cm`, `${h} cm`), answer:V,
      hints:['Vilken form har basytan? Börja med att räkna ut dess area.', `Basytan är 3,14 · ${r} · ${r} = ${fmt(pi(r * r))} cm². Gånga med höjden ${h} och dela med 3.`],
      solution:`B = 3,14 · ${r} · ${r} = ${fmt(pi(r * r))} cm². V = ${fmt(pi(r * r))} · ${h} : 3 = ${fmt(V)} cm³.`,
      wrongs:[[pi(r * r * h), 'Det är volymen av en cylinder med samma mått. Vad skiljer en kon från en cylinder?'],[pi(r * h / 3), `Du har gångrat med ${r} en gång. Hur räknar du ut arean av en cirkel?`]] }); },
  lada(){ let a, b, c; do { a = rnd(4,12); b = rnd(2,8); c = rnd(2,8); } while (a <= b || b === c || a === c || 2 * (a * b + a * c + b * c) === a * b * c); const A = 2 * (a * b + a * c + b * c);
    return nQ({ instr:'Svara i cm², bara talet.', prompt:`En ask är ${a} cm lång, ${b} cm bred och ${c} cm hög. Hur stor är begränsningsarean, alltså hela ytan utanpå?`, answer:A,
      hints:['Hur många sidor har asken? Vilka är lika stora?', `Sidorna är två och två lika: ${a} · ${b}, ${a} · ${c} och ${b} · ${c}.`],
      solution:`${a} · ${b} = ${a * b}, ${a} · ${c} = ${a * c} och ${b} · ${c} = ${b * c}. Summan är ${A / 2}, och det finns två av varje: 2 · ${A / 2} = ${A} cm².`,
      wrongs:[[A / 2, 'Du har räknat tre sidor. Hur många har asken?'],[a * b * c, 'Det är volymen. Vad frågar uppgiften efter, det som ryms inuti eller ytan utanpå?']] }); },

  /* Spår 2 */
  pyrKvadrat(){ let s, h; do { s = rnd(4,15); h = rnd(4,15); } while (s * s * h % 3 || s * s * h / 3 > 900); const V = s * s * h / 3;
    return nQ({ instr:'Svara i cm³, bara talet.', prompt:`En pyramid har en kvadratisk basyta med sidan ${s} cm. Höjden är ${h} cm. Vad är volymen?`, figure:spetsFig('pyramid', `s = ${s} cm`, `${h} cm`), answer:V,
      hints:['Vad är arean av kvadraten i botten? Vad gör du sedan, när kroppen har en spets?', `B = ${s} · ${s} = ${s * s} cm². Räkna ${s * s} · ${h} : 3.`],
      solution:`B = ${s} · ${s} = ${s * s} cm². V = ${s * s} · ${h} : 3 = ${V} cm³.`,
      wrongs:[[s * s * h, 'Det är volymen av ett rätblock med samma basyta och höjd. Hur stor del av det är en pyramid?'],[s * h / 3, `Du har gångrat med ${s} en gång. Hur räknar du ut arean av kvadraten?`]] }); },
  klotV(){ const r = pick([3,6,9,1.5]), dia = Math.random() < 0.6, V = pi(4 * r * r * r / 3), m = dia ? `d = ${fmt(2 * r)} cm` : `r = ${fmt(r)} cm`, R = fmt(r);
    return pQ({ instr:PI_INSTR('cm³'), prompt:`Ett klot har ${dia ? `diametern ${fmt(2 * r)}` : `radien ${R}`} cm. Vad är volymen?`, figure:klotFig(m), answer:V,
      hints:[dia ? 'Formeln för klotets volym använder radien. Vad är radien här?' : 'Vilken formel gäller för klotets volym? Hur många gånger ska radien gångras?', `Räkna 4 · 3,14 · ${R} · ${R} · ${R} och dela med 3.`],
      solution:`${dia ? `Radien är ${fmt(2 * r)} : 2 = ${R} cm. ` : ''}V = 4 · 3,14 · ${R} · ${R} · ${R} : 3 = ${fmt(V)} cm³.`,
      wrongs:[[pi(4 * r * r), 'Du har räknat med radien två gånger. Vilken formel gäller för volymen?'],[pi(4 * 8 * r * r * r / 3), 'Har du använt diametern i stället för radien?'],[pi(4 * r * r * r), 'Titta på slutet av formeln. Vad ska du göra till sist?']] }); },
  yta(){ if (Math.random() < 0.5) { const r = rnd(2,10), A = pi(4 * r * r);
      return pQ({ instr:PI_INSTR('cm²'), prompt:`Ett klot har radien ${r} cm. Hur stor är begränsningsarean?`, figure:klotFig(`r = ${r} cm`), answer:A,
        hints:['Begränsningsarea är ytan utanpå. Vilken av klotets formler ger en area?', `Räkna 4 · 3,14 · ${r} · ${r}.`],
        solution:`4 · 3,14 · ${r} · ${r} = ${fmt(A)} cm².`, wrongs:[[pi(r * r), 'Det är arean av en cirkel. Hur många sådana cirklar blir klotets yta?'],...(r === 3 ? [] : [[Math.round(4 * 3.14 * r * r * r / 3 * 10) / 10, 'Det är volymen. Vilken formel gäller för ytan utanpå?']])] }); }
    let r, h; do { r = rnd(2,6); h = rnd(4,15); } while (r === h); const A = pi(2 * r * r + 2 * r * h);
    return pQ({ instr:PI_INSTR('cm²'), prompt:`En cylinder har radien ${r} cm och höjden ${h} cm. Hur stor är hela begränsningsarean, med botten och lock?`, answer:A,
      hints:['Vilka delar består ytan av om du klipper upp cylindern och viker ut den?', `Två cirklar: 2 · 3,14 · ${r} · ${r} = ${fmt(pi(2 * r * r))}. Sidan är en rektangel: 2 · 3,14 · ${r} · ${h}.`],
      solution:`Två cirklar: 2 · 3,14 · ${r} · ${r} = ${fmt(pi(2 * r * r))} cm². Sidan: 2 · 3,14 · ${r} · ${h} = ${fmt(pi(2 * r * h))} cm². Tillsammans ${fmt(A)} cm².`,
      wrongs:[[pi(2 * r * h), 'Det är bara den rundade sidan. Vilka fler ytor har cylindern?'],[pi(r * r + 2 * r * h), 'Du har räknat en cirkel. Hur många cirklar har cylindern?'],[pi(r * r * h), 'Det är volymen. Vad frågar uppgiften efter?']] }); },
  rymmerMest(){ let r, h, B, k, V, W; do { r = rnd(3,6); h = 3 * rnd(3,7); B = rnd(20,80); k = rnd(5,12); V = pi(r * r * h / 3); W = B * k; } while ((r === 5 && h === 18) || Math.abs(V - W) < 0.04 * V || Math.abs(V - W) > 0.45 * V);
    const O = ['Bägaren','Lådan','De rymmer lika mycket'], ratt = V > W ? O[0] : O[1];
    return cQ({ instr:'Välj det som stämmer. Använd π ≈ 3,14.', prompt:`En bägare har formen av en kon med radien ${r} cm och höjden ${h} cm. En låda är ett rätblock med basytan ${B} cm² och höjden ${k} cm. Vilken rymmer mest?`, options:O, answer:ratt,
      hints:['Vilken av kropparna har en spets? Vad betyder det för formeln?', `Bägaren: 3,14 · ${r} · ${r} · ${h} : 3. Lådan: ${B} · ${k}.`],
      solution:`Bägaren: 3,14 · ${r} · ${r} · ${h} : 3 = ${fmt(V)} cm³. Lådan: ${B} · ${k} = ${W} cm³. ${ratt} rymmer mest.`,
      diagnose: () => 'Räkna ut båda volymerna. Har du delat med 3 för den som har en spets, och bara för den?' }); },

  /* Spår 3 */
  baklanges(){ if (Math.random() < 0.5) { const s = rnd(3,10), h = 3 * rnd(2,6), V = s * s * h / 3;
      return nQ({ instr:'Svara i cm, bara talet.', prompt:`En pyramid har en kvadratisk basyta med sidan ${s} cm. Volymen är ${V} cm³. Hur hög är den?`, answer:h,
        hints:['Hur mycket skulle ett rätblock med samma basyta och höjd rymma?', `B · h = 3 · ${V} = ${3 * V}, och B = ${s * s}. Vad är h?`],
        solution:`3 · ${V} = ${3 * V}. B = ${s} · ${s} = ${s * s} cm². h = ${3 * V} : ${s * s} = ${h} cm.`, wrongs:[[h / 3, 'Du har delat volymen med basytan. Vad gör trean i formeln?']] }); }
    const r = pick([2,3,4,5,10,20]), A = pi(4 * r * r);
    return nQ({ instr:'Använd π ≈ 3,14. Svara i cm, bara talet.', prompt:`Ett klot har begränsningsarean ${fmt(A)} cm². Hur stor är radien?`, answer:r,
      hints:['Vilken formel ger klotets begränsningsarea? Vilken del av den känner du inte till?', `r · r = ${fmt(A)} : 12,56 = ${r * r}. Vilket tal gånger sig självt blir det?`],
      solution:`4 · 3,14 = 12,56. r · r = ${fmt(A)} : 12,56 = ${r * r}, så r = ${r} cm.`, wrongs:[[r * r, 'Det är r · r. Vilket tal gånger sig självt ger det?'],[2 * r, 'Är det diametern du har räknat ut? Vad är radien?']] }); },
  skalning(){ const k = pick([2,3,4]), [text, e, varfor] = pick([['Radien i ett klot blir K gånger så stor. Hur många gånger större blir volymen?',3,'Radien står tre gånger i formeln för volymen'],['Radien i ett klot blir K gånger så stor. Hur många gånger större blir begränsningsarean?',2,'Radien står två gånger i formeln för begränsningsarean'],['Radien i en kon blir K gånger så stor, men höjden är samma. Hur många gånger större blir volymen?',2,'Radien står två gånger i formeln för konens volym'],['Höjden i en pyramid blir K gånger så stor, men basytan är samma. Hur många gånger större blir volymen?',1,'Höjden står en gång i formeln för volymen']]), ans = k ** e;
    return nQ({ prompt:text.replace('K', k).replace('gånger större', 'gånger så stor'), answer:ans,
      hints:['Hur många gånger står måttet i formeln?', `Pröva med måttet 1 cm och sedan ${k} cm. Jämför svaren.`],
      solution:`${varfor}. ${e === 1 ? `Därför blir den ${k} gånger så stor.` : `Därför blir den ${Array(e).fill(k).join(' · ')} = ${ans} gånger så stor.`}`,
      wrongs:[[k, 'Räkna hur många gånger måttet står i formeln. Vad händer varje gång?'],[k * e, 'Ska faktorerna läggas ihop eller gångras med varandra?'],[k ** 3, 'Räkna en gång till hur många gånger måttet står i formeln.'],[k ** 2, 'Räkna en gång till hur många gånger måttet står i formeln.']] }); },
  glass(){ const r = pick([3,3,6]), h = r === 3 ? rnd(8,14) : rnd(12,20), K1 = pi(r * r * h / 3), H = pi(2 * r * r * r / 3), V = avr(K1 + H), sak = pick(['En leksak','En träfigur','En godisform']);
    return pQ({ instr:PI_INSTR('cm³'), prompt:`${sak} är en kon med ett halvklot ovanpå. Båda har radien ${r} cm, och konen är ${h} cm hög. Vad är hela volymen?`, answer:V,
      hints:['Vilka två volymer ska du räkna ut? Hur stor del av ett klot är ett halvklot?', `Konen: 3,14 · ${r} · ${r} · ${h} : 3 = ${fmt(K1)}. Halvklotet är hälften av 4 · 3,14 · ${r} · ${r} · ${r} : 3.`],
      solution:`Konen: 3,14 · ${r} · ${r} · ${h} : 3 = ${fmt(K1)} cm³. Halvklotet: 4 · 3,14 · ${r} · ${r} · ${r} : 3 : 2 = ${fmt(H)} cm³. Tillsammans ${fmt(V)} cm³.`,
      wrongs:[[avr(K1 + 2 * H), 'Du har räknat med ett helt klot. Hur mycket av klotet finns med?'],[K1, 'Det är bara konen. Vad sitter ovanpå?'],[avr(3 * K1 + H), 'Har du delat med 3 för konen?']] }); },
  granska(){ const t = rnd(0,3), O = ['Diametern är använd som radie','Trean är glömd','Det är arean som är uträknad, inte volymen','Allt stämmer'], N = pick(NAMN), kon = t === 1 || (t !== 2 && Math.random() < 0.5), r = 2 * rnd(2,4), h = 3 * rnd(3,5), rr = t === 0 ? 2 * r : r;
    const vad = kon ? `en kon med diametern ${2 * r} cm och höjden ${h} cm` : `ett klot med diametern ${2 * r} cm`, slut = x => Math.round(x * 10) / 10, ca = x => near(slut(x), x) ? '=' : '≈', v = (x) => `${ca(x)} ${fmt(slut(x))}`;
    const rad = kon ? `3,14 · ${rr} · ${rr} · ${h}${t === 1 ? '' : ' : 3'} ${v(3.14 * rr * rr * h / (t === 1 ? 1 : 3))} cm³` : t === 2 ? `4 · 3,14 · ${r} · ${r} ${v(4 * 3.14 * r * r)} cm³` : `4 · 3,14 · ${rr} · ${rr} · ${rr} : 3 ${v(4 * 3.14 * rr ** 3 / 3)} cm³`;
    const rr2 = kon ? `3,14 · ${r} · ${r} · ${h} : 3 ${v(3.14 * r * r * h / 3)} cm³` : `4 · 3,14 · ${r} · ${r} · ${r} : 3 ${v(4 * 3.14 * r ** 3 / 3)} cm³`;
    return cQ({ instr:'Granska uträkningen. Välj det som stämmer.', prompt:`${N} ska räkna ut volymen av ${vad}. ${N} skriver: V = ${rad}. Vad stämmer?`, options:O, answer:O[t],
      hints:['Vilken formel gäller? Jämför den med uträkningen, del för del.', `Radien är hälften av diametern. Vad är hälften av ${2 * r}?`],
      solution:`${O[t]}. Radien är ${r} cm. Volymen är ${rr2}.`, diagnose: () => 'Jämför uträkningen med formeln. Stämmer radien, antalet gånger den står där och slutet?' }); }
};

omrade({
  arskurs:9, amne:'matematik', omrade:'geometri', namn:'Geometri',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak9-likformighet', spar:1, uppgift:L.forstora },
    { del:'matematik-ak9-sammansatta-figurer', spar:1, uppgift:S.lForm },
    { del:'matematik-ak9-pyramid-kon-klot', spar:1, uppgift:KK.spetsBV },
    { del:'matematik-ak9-likformighet', spar:2, uppgift:L.okandSida },
    { del:'matematik-ak9-sammansatta-figurer', spar:2, uppgift:S.dammen },
    { del:'matematik-ak9-pyramid-kon-klot', spar:2, uppgift:KK.pyrKvadrat },
    { del:'matematik-ak9-likformighet', spar:3, uppgift:L.topp },
    { del:'matematik-ak9-sammansatta-figurer', spar:3, uppgift:S.granska }
  ],
  delar:{
    'matematik-ak9-likformighet':{
      titel:'Likformighet och skala',
      forklaring:[
        'Två figurer är [[likformiga]] om de har samma form. Alla vinklar som motsvarar varandra är lika stora, och alla sidor gångras med samma tal, [[skalfaktorn]].',
        'Sidor som ligger på samma ställe i figurerna kallas [[motsvarande sidor]]. Dela en sida i den stora figuren med motsvarande sida i den lilla, så får du skalfaktorn. Om sidorna bara ökar lika mycket blir figuren inte likformig.',
        '[[Skala]] 1:100 betyder att 1 cm på ritningen är 100 cm i verkligheten. Skala 5:1 är en förstoring: 5 cm på bilden är 1 cm i verkligheten.',
        'Om sidorna gångras med skalfaktorn k blir arean k · k gånger så stor. Det kallas [[areaskala]]. Skalfaktorn 3 ger nio gånger så stor area.'
      ],
      exempel:{ titel:'Exempel: en triangel med sidorna 4 cm, 5 cm och 6 cm förstoras', steg:['Den nya triangelns kortaste sida är 8 cm. Skalfaktorn är 8 : 4 = 2.','De andra sidorna: 5 · 2 = 10 cm och 6 · 2 = 12 cm.','Arean blir 2 · 2 = 4 gånger så stor.','Hade alla sidor i stället ökat med 4 cm, till 8, 9 och 10 cm, hade formen ändrats.'] },
      ord:{
        'likformiga':'Har samma form men kan ha olika storlek. Alla sidor är gångrade med samma tal.',
        'skalfaktorn':'Talet som alla sidor gångras med när en figur förstoras eller förminskas.',
        'motsvarande sidor':'Sidor som ligger på samma ställe i två likformiga figurer.',
        'skala':'Hur mycket en ritning eller karta är förminskad eller förstorad, till exempel 1:100.',
        'areaskala':'Hur många gånger arean ändras. Den är skalfaktorn gånger skalfaktorn.'
      },
      antal:8,
      spar:{
        1:[L.forstora, L.arLikformig, L.skala, L.skalfaktorn],
        2:[L.okandSida, L.kartskala, L.areaskala, L.likformigaTri],
        3:[L.areaskala3, L.skugga, L.vilketSant, L.topp]
      }
    },
    'matematik-ak9-sammansatta-figurer':{
      titel:'Sammansatta figurer',
      forklaring:[
        'En [[sammansatt figur]] består av flera enkla figurer, till exempel rektanglar, trianglar och halvcirklar. [[Dela upp]] figuren i delar som du kan räkna med.',
        '[[Arean]] är summan av delarnas areor. Ibland är det enklare att räkna en stor figur och dra bort det som saknas, till exempel ett hål.',
        '[[Omkretsen]] är bara kanten runt hela figuren. Skarven mellan två delar ligger inne i figuren och räknas inte.',
        'En [[halvcirkel]] har arean 3,14 · r · r : 2 och en böjd kant som är 3,14 · d : 2. Radien r är halva diametern d. Vi räknar med π ≈ 3,14.'
      ],
      exempel:{ titel:'Exempel: en rektangel 8 cm · 4 cm med en halvcirkel på kortsidan', steg:['Rektangelns area: 8 · 4 = 32 cm².','Halvcirkelns diameter är 4 cm, så radien är 2 cm. Arean: 3,14 · 2 · 2 : 2 = 6,28 cm².','Hela arean: 32 + 6,28 = 38,28 cm².','Omkretsen: 8 + 4 + 8 + 3,14 · 4 : 2 = 20 + 6,28 = 26,28 cm. Skarven på 4 cm räknas inte.'] },
      ord:{
        'sammansatt figur':'En figur som består av flera enkla figurer.',
        'dela upp':'Dra linjer så att figuren blir delar du kan räkna med, till exempel två rektanglar.',
        'arean':'Hur stor yta en figur har, till exempel i cm².',
        'omkretsen':'Hur lång kanten runt hela figuren är.',
        'halvcirkel':'En halv cirkel. Arean är 3,14 · r · r : 2.'
      },
      antal:8,
      spar:{
        1:[S.lForm, S.rektHalv, S.tForm, S.rum],
        2:[S.dammen, S.banan, S.saknade, S.pytFigur],
        3:[S.fonster, S.randigt, S.sammaArea, S.granska]
      }
    },
    'matematik-ak9-pyramid-kon-klot':{
      titel:'Pyramid, kon och klot',
      forklaring:[
        'En [[pyramid]] och en [[kon]] har en [[basyta]] och en spets. De rymmer en tredjedel så mycket som ett prisma eller en cylinder med samma basyta och samma höjd: V = B · h : 3.',
        'Konens basyta är en cirkel: B = 3,14 · r · r. Höjden mäts rakt upp till spetsen, inte längs den sneda sidan.',
        'Ett [[klot]] är helt runt, som en boll. Volymen är V = 4 · 3,14 · r · r · r : 3. Vi räknar med π ≈ 3,14.',
        '[[Begränsningsarean]] är hela ytan utanpå en kropp. Lägg ihop arean av alla sidor. För ett klot är den 4 · 3,14 · r · r.'
      ],
      exempel:{ titel:'Exempel: en kon med diametern 8 cm och höjden 6 cm', steg:['Radien är hälften av diametern: 8 : 2 = 4 cm.','Basytan: B = 3,14 · 4 · 4 = 50,24 cm².','Volymen: V = 50,24 · 6 : 3 = 100,48 cm³, ungefär 1 dl.','En cylinder med samma mått rymmer tre gånger så mycket: 301,44 cm³.'] },
      ord:{
        'pyramid':'En kropp med en månghörning i botten och en spets.',
        'kon':'En kropp med en cirkel i botten och en spets, som en strut.',
        'basyta':'Ytan i botten på en kropp.',
        'klot':'En helt rund kropp, som en boll.',
        'begränsningsarean':'Hela ytan utanpå en kropp, till exempel i cm².'
      },
      antal:8,
      spar:{
        1:[KK.spetsBV, KK.konICylinder, KK.konR, KK.lada],
        2:[KK.pyrKvadrat, KK.klotV, KK.yta, KK.rymmerMest],
        3:[KK.baklanges, KK.skalning, KK.glass, KK.granska]
      },
      skriv:{
        uppgift:'Nora säger: ”En kon är spetsig, så den måste rymma hälften av en cylinder med samma basyta och höjd.” Skriv till Nora och förklara vad som stämmer. Beskriv ett försök som visar det och ta med ett exempel med siffror.',
        checklista:['Har du skrivit hur stor del av cylindern som konen rymmer?','Har du beskrivit ett försök som visar det?','Har du räknat ett exempel med samma basyta och höjd?','Har du skrivit hela meningar?'],
        exempel:'Du kan börja så här: ”Hej Nora! Det ser ut som hälften, men …”',
        modell:{
          1:'Hej Nora! Det ser ut som hälften, men konen rymmer en tredjedel. Du kan fylla en kon med ris och hälla i cylindern. Då behövs tre konor. Om basytan är 10 cm² och höjden 6 cm rymmer cylindern 60 cm³ och konen 20 cm³.',
          2:'Hej Nora! Från sidan ser konen ut som en halv cylinder, men den smalnar av åt alla håll. Därför rymmer den bara en tredjedel. Bygg en kon och en cylinder med samma basyta och höjd, fyll konen med ris och häll över. Cylindern blir full efter tre konor. Ett exempel: med basytan 24 cm² och höjden 10 cm rymmer cylindern 24 · 10 = 240 cm³ och konen 240 : 3 = 80 cm³.',
          3:'Hej Nora! Från sidan är konen en triangel och cylindern en rektangel, och en sådan triangel är hälften av rektangeln. Men en volym har tre mått. Halvvägs upp är konens radie hälften så stor, och då är cirkeln där bara en fjärdedel av basytan. Därför blir volymen mindre än hälften. Ett försök med ris visar att tre konor fyller cylindern. Med radien 3 cm och höjden 20 cm rymmer cylindern 3,14 · 3 · 3 · 20 = 565,2 cm³ och konen 565,2 : 3 = 188,4 cm³.'
        }
      }
    }
  }
});

})();
/* === SLUT: geometri === */

/* === OMRÅDE: sannolikhet-och-statistik === */
/* === OMRÅDE: sannolikhet-och-statistik (matematik åk 9) === */
/* Delat skrivs med : som i Lektionsguidens lektioner för åk 7–9. */
(function(){

/* ---------- Hjälpfunktioner ---------- */
/* Namn som inte slutar på s, så att genitiv blir rätt (Hibas, Omars) */
const NAMN = ['Amira','Noah','Sara','Liam','Hiba','Omar','Maja','Leo','Nora','Adam','Lea','Mira','Yasmin','Ali','Kim','Cleo','Dani','Eli'];
const namn = () => pick(NAMN);
const st = (n, en, fler) => `${numSp(n)} ${n === 1 ? en : fler}`;
const BRAK_INSTR = 'Skriv svaret som ett bråk, till exempel 2/3. Förkorta så långt det går.';
const fr = (n, d) => { const g = gcd(n, d); return { n: n / g, d: d / g }; };
const frS = (n, d) => fracStr(n, d);
const sortera = a => a.slice().sort((x, y) => x - y);
const median = s => s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
/* Kvartiler med Lektionsguidens metod: vid udda antal räknas medianen inte med i någon halva */
const halvor = s => { const h = Math.floor(s.length / 2); return [s.slice(0, h), s.slice(s.length - h)]; };
const kvartiler = s => halvor(s).map(median);
const lista = a => a.map(fmt).join(', ');
/* Medianen av två tal som uträkning: (a + b) : 2 = c */
const medText = h => h.length % 2 ? `${fmt(median(h))}` : `(${fmt(h[h.length / 2 - 1])} + ${fmt(h[h.length / 2])}) : 2 = ${fmt(median(h))}`;
const slumpLista = (n, lo, hi) => Array.from({ length:n }, () => rnd(lo, hi));

/* Datamängder i vardagen */
const DATA = [
  { sak:'Restiden i minuter för bussresor', enh:'minuter', lo:12, hi:34 },
  { sak:'Temperaturen kl. 12 under några dagar i april (°C)', enh:'grader', lo:2, hi:16 },
  { sak:'Väntetiden i minuter vid ett kafé', enh:'minuter', lo:1, hi:15 },
  { sak:'Höjden i cm på några plantor', enh:'cm', lo:10, hi:38 },
  { sak:'Antalet sidor som några elever läste under en vecka', enh:'sidor', lo:20, hi:90 }
];
const ORDTAL = ['noll','ett','två','tre','fyra','fem','sex','sju','åtta','nio','tio','elva'];

/* Lådagram. lador: [{ namn, v:[min, q1, median, q3, max] }]. Axeln går från lo till hi. */
function ladFig(lador, lo, hi, rubrik, aria){
  const L = 40, R = 286, rad = 58, T = rubrik ? 34 : 14, B = T + rad * lador.length + 8;
  const X = v => L + (R - L) * (v - lo) / (hi - lo);
  const lbl = hi - lo > 30 ? 10 : 5;
  let t = rubrik ? `<text x="${(L + R) / 2}" y="18" text-anchor="middle" style="font-weight:600">${rubrik}</text>` : '';
  for (let v = lo; v <= hi; v++) {
    const stor = v % lbl === 0;
    t += `<line x1="${X(v)}" y1="${B}" x2="${X(v)}" y2="${B + (stor ? 9 : 5)}" stroke="currentColor" stroke-width="${stor ? 1.8 : 1}"/>`;
    if (stor) { t += `<text x="${X(v)}" y="${B + 24}" text-anchor="middle">${v}</text><line x1="${X(v)}" y1="${T}" x2="${X(v)}" y2="${B}" stroke="currentColor" stroke-width="1" opacity=".8"/>`; }
  }
  t += `<line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="currentColor" stroke-width="2"/>`;
  lador.forEach((l, i) => {
    const y = T + i * rad + rad / 2, [a, q1, m, q3, b] = l.v;
    t += `<text x="${L - 8}" y="${y + 5}" text-anchor="end">${l.namn}</text>`;
    t += `<line x1="${X(a)}" y1="${y}" x2="${X(q1)}" y2="${y}" stroke="currentColor" stroke-width="2"/><line x1="${X(q3)}" y1="${y}" x2="${X(b)}" y2="${y}" stroke="currentColor" stroke-width="2"/>`;
    t += `<line x1="${X(a)}" y1="${y - 9}" x2="${X(a)}" y2="${y + 9}" stroke="currentColor" stroke-width="2"/><line x1="${X(b)}" y1="${y - 9}" x2="${X(b)}" y2="${y + 9}" stroke="currentColor" stroke-width="2"/>`;
    t += `<rect x="${X(q1)}" y="${y - 16}" width="${X(q3) - X(q1)}" height="32" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="2"/>`;
    t += `<line x1="${X(m)}" y1="${y - 16}" x2="${X(m)}" y2="${y + 16}" stroke="currentColor" stroke-width="3"/>`;
  });
  return `<svg viewBox="0 0 300 ${B + 34}" role="img" aria-label="${aria}">${t}</svg>`;
}
const ladAria = l => `${l.namn}: minsta värde ${l.v[0]}, nedre kvartil ${l.v[1]}, median ${l.v[2]}, övre kvartil ${l.v[3]} och största värde ${l.v[4]}`;

/* Datamängd med 10 tal där kvartilerna (tal 3 och tal 8 i ordning) och medianen skiljer sig från varandra */
function tioTal(lo, hi){
  for (;;) { const a = slumpLista(10, lo, hi), s = sortera(a), [q1, q3] = kvartiler(s);
    if (q3 - q1 >= 2 && s[9] - s[0] > q3 - q1 + 2 && q1 > s[0] && q3 < s[9]) return { a, s, q1, q3 }; }
}

/* ---------- Del 1: Spridningsmått (matematik-ak9-spridning) ---------- */
const MATT = [
  ['Variationsbredd', 'det största värdet minus det minsta värdet'],
  ['Kvartilavstånd', 'den övre kvartilen minus den nedre kvartilen'],
  ['Median', 'talet i mitten när värdena står i ordning'],
  ['Nedre kvartil', 'mitten av den nedre halvan av värdena'],
  ['Övre kvartil', 'mitten av den övre halvan av värdena']
];
const KAFE = ['Kafé Lind', 'Kafé Ek'];

const S = {
  /* Spår 1 */
  variationsbredd(){ const c = pick(DATA); let a, s;
    do { a = slumpLista(rnd(7, 9), c.lo, c.hi); s = sortera(a); } while (s[s.length - 1] - s[0] < 4 || a[0] === s[0] || a[a.length - 1] === s[s.length - 1]);
    const mx = s[s.length - 1], mn = s[0], ans = mx - mn, felOrd = a[a.length - 1] - a[0];
    return numQ({ prompt:`${c.sak}: ${lista(a)}. Vad är variationsbredden?`, answer:ans,
      hints:['Vilket är det största värdet och vilket är det minsta?', `Största: ${mx}. Minsta: ${mn}. Räkna ${mx} − ${mn}.`],
      solution:`I ordning: ${lista(s)}. Variationsbredden är största minus minsta: ${mx} − ${mn} = ${ans} ${c.enh}.`,
      wrongs:[[mx, 'Det är det största värdet. Vad är det minsta värdet, och hur stor är skillnaden?'], ...(felOrd > 0 ? [[felOrd, 'Du räknade sista talet minus första talet. Står talen i ordning? Vilket är störst och vilket är minst?']] : [])] }); },
  kvartilSorterad(){ const c = pick(DATA); let s;
    do { s = sortera(slumpLista(7, c.lo, c.hi)); } while (!(s[0] < s[1] && s[1] < s[3] && s[3] < s[5] && s[5] < s[6] && s[1] !== s[2]));
    const ovre = Math.random() < .5, ans = ovre ? s[5] : s[1], felMed = ovre ? (s[4] + s[5]) / 2 : (s[1] + s[2]) / 2;
    const halva = ovre ? s.slice(4) : s.slice(0, 3);
    return numQ({ instr:'Skriv svaret som ett tal. Det kan bli ett decimaltal.', prompt:`${c.sak}, redan i ordning: ${lista(s)}. Vad är den ${ovre ? 'övre' : 'nedre'} kvartilen?`, answer:ans,
      hints:['Hitta medianen först. Vilka tal hör till den ' + (ovre ? 'övre' : 'nedre') + ' halvan?', `Medianen är ${s[3]}. Den räknas inte med i någon halva. Den ${ovre ? 'övre' : 'nedre'} halvan är ${lista(halva)}. Vilket tal är i mitten?`],
      solution:`Medianen är ${s[3]}, talet i mitten. Den ${ovre ? 'övre' : 'nedre'} halvan är ${lista(halva)}. Mitten av den är ${ans}, så den ${ovre ? 'övre' : 'nedre'} kvartilen är ${ans}.`,
      wrongs:[[felMed, 'Räknade du med medianen i halvan? Vid udda antal hör medianen inte till någon halva. Vilka tre tal är kvar?'], [s[3], 'Det är medianen. Vilket tal är i mitten av den ' + (ovre ? 'övre' : 'nedre') + ' halvan?'], [ovre ? s[6] : s[0], `Det är det ${ovre ? 'största' : 'minsta'} värdet. Vilket tal är i mitten av halvan?`]] }); },
  vilketMatt(){ const [ratt, def] = pick(MATT), andra = shuffle(MATT.filter(m => m[0] !== ratt)).slice(0, 3), omvand = Math.random() < .5;
    if (omvand) return choiceQ({ instr:'Välj det som stämmer.', prompt:`Vad är ${ratt.toLowerCase()}?`, options:[cap(def), ...andra.map(m => cap(m[1]))], answer:cap(def),
      hints:['Tänk på talen i ordning. Handlar ordet om mitten, om en halva eller om en skillnad?', ratt.includes('kvartil') && ratt !== 'Kvartilavstånd' ? 'Kvartilerna delar talen i fyra delar. Varje halva har sin egen mitt.' : ratt === 'Median' ? 'Medianen är ett lägesmått. Var ligger den?' : 'Ett spridningsmått är en skillnad mellan två tal. Vilka två?'],
      solution:`${ratt} är ${def}.`,
      diagnose: () => 'Inte riktigt. Läs alternativen igen. Vilket av dem beskriver just det här måttet?' });
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Vad kallas ${def}?`, options:[ratt, ...andra.map(m => m[0])], answer:ratt,
      hints:['Tänk på talen i ordning. Handlar beskrivningen om mitten, om en halva eller om en skillnad?', def.includes('minus') ? 'Det är en skillnad, alltså ett spridningsmått. Mellan vilka tal?' : 'Det är ett läge bland talen. Är det mitten av alla tal eller av en halva?'],
      solution:`${cap(def)} kallas ${ratt.toLowerCase()}.`,
      diagnose: () => 'Inte riktigt. Läs beskrivningen igen. Vilket ord passar just den?' }); },
  jamforSpridning(){ const M = rnd(5, 9), tat = Math.random() < .5 ? 0 : 1;
    let A, B; do {
      A = sortera([M - rnd(1, 2), M - rnd(0, 1), M - rnd(0, 1), M, M + rnd(0, 1), M + rnd(0, 1), M + rnd(1, 3)]);
      B = sortera([M - rnd(3, 4), M - rnd(2, 3), M - rnd(1, 2), M, M + rnd(2, 3), M + rnd(3, 5), M + rnd(5, 7)]);
    } while (median(A) !== M || median(B) !== M);
    const lista2 = tat === 0 ? [A, B] : [B, A], vA = A[6] - A[0], vB = B[6] - B[0], ratt = KAFE[tat];
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`Väntetid i minuter vid två kaféer. ${KAFE[0]}: ${lista(lista2[0])}. ${KAFE[1]}: ${lista(lista2[1])}. Båda har medianen ${M} minuter. Vid vilket kafé vet du bäst hur länge du får vänta?`,
      options:[...KAFE, 'Det går inte att avgöra, eftersom medianen är lika'], answer:ratt,
      hints:['Medianen är lika. Vilket mått visar hur utspridda väntetiderna är?', `Räkna variationsbredden för båda: största minus minsta.`],
      solution:`${ratt}: ${A[6]} − ${A[0]} = ${vA} minuter. ${KAFE[1 - tat]}: ${B[6]} − ${B[0]} = ${vB} minuter. Vid ${ratt} ligger väntetiderna tätare, så där vet du bäst hur länge du får vänta.`,
      diagnose: raw => raw.startsWith('Det går') ? 'Medianen är lika, men spridningen kan skilja sig. Vilket kafé har minst variationsbredd?' : 'Inte riktigt. Räkna största minus minsta för varje kafé. Var är skillnaden minst?' }); },

  /* Spår 2 */
  kvartilavstand(){ const c = pick(DATA), { a, s, q1, q3 } = tioTal(c.lo, c.hi), ans = q3 - q1, fel = a[7] - a[2];
    return numQ({ prompt:`${c.sak}: ${lista(a)}. Vad är kvartilavståndet?`, answer:ans,
      hints:['Skriv talen i ordning. Var delar medianen talen i två halvor?', `I ordning: ${lista(s)}. Nedre halvan är de fem första talen och övre halvan de fem sista. Vilket tal är i mitten av varje halva?`],
      solution:`I ordning: ${lista(s)}. Nedre halvan: ${lista(s.slice(0, 5))}, nedre kvartil ${q1}. Övre halvan: ${lista(s.slice(5))}, övre kvartil ${q3}. Kvartilavståndet är ${q3} − ${q1} = ${ans} ${c.enh}.`,
      wrongs:[[s[9] - s[0], 'Det är variationsbredden. Vilka är kvartilerna, och hur stor är skillnaden mellan dem?'], [q3, 'Det är den övre kvartilen. Vad är den nedre kvartilen, och vad blir skillnaden?'], ...(fel > 0 ? [[fel, 'Står talen i ordning? Skriv dem i ordning först. Vilka blir kvartilerna då?']] : [])] }); },
  kvartilUdda(){ const c = pick(DATA); let a, s;
    do { a = slumpLista(9, c.lo, c.hi); s = sortera(a); } while (s[1] === s[2] || s[6] === s[7] || s[2] === s[4] || s[4] === s[6]);
    const ovre = Math.random() < .5, [lag, hog] = halvor(s), [q1, q3] = kvartiler(s), ans = ovre ? q3 : q1, felMed = ovre ? s[6] : s[2], h = ovre ? hog : lag;
    return numQ({ instr:'Skriv svaret som ett tal. Det kan bli ett decimaltal.', prompt:`${c.sak}: ${lista(a)}. Vad är den ${ovre ? 'övre' : 'nedre'} kvartilen?`, answer:ans,
      hints:['Skriv talen i ordning och hitta medianen. Det är nio tal. Hör medianen till någon halva?', `I ordning: ${lista(s)}. Medianen är ${s[4]} och räknas inte med. Den ${ovre ? 'övre' : 'nedre'} halvan är ${lista(h)}.`],
      solution:`I ordning: ${lista(s)}. Medianen är ${s[4]}. Den ${ovre ? 'övre' : 'nedre'} halvan är ${lista(h)}. Mitten av fyra tal: ${medText(h)}. Den ${ovre ? 'övre' : 'nedre'} kvartilen är ${fmt(ans)}.`,
      wrongs:[[felMed, 'Räknade du med medianen i halvan? Vid udda antal hör medianen inte till någon halva. Vilka fyra tal är kvar?'], [s[4], 'Det är medianen. Vad är mitten av den ' + (ovre ? 'övre' : 'nedre') + ' halvan?']] }); },
  extremvarde(){ let v; do { v = slumpLista(9, 2, 7); } while (new Set(v).size < 4);
    const E = rnd(20, 30), alla = shuffle([...v, E]), typ = pick(['vb', 'kv', 'medel']);
    const opts = ['Variationsbredden', 'Kvartilavståndet', 'Medianen', 'Medelvärdet'];
    const fraga = { vb:'Vilket spridningsmått påverkas mest av det tunga paketet?', kv:'Vilket spridningsmått beskriver bäst hur utspridda de flesta paketen är?', medel:'Vilket lägesmått dras upp mest av det tunga paketet?' }[typ];
    const ratt = { vb:'Variationsbredden', kv:'Kvartilavståndet', medel:'Medelvärdet' }[typ];
    const s = sortera(alla), [q1, q3] = kvartiler(s);
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`Tio paket vägdes (kg): ${lista(alla)}. Ett paket väger mycket mer än de andra. ${fraga}`, options:opts, answer:ratt,
      hints:['Vilka mått räknas med det största värdet, och vilka bryr sig bara om mitten av talen?', typ === 'medel' ? 'Medelvärdet räknas med alla tal. Medianen är bara talet i mitten.' : 'Variationsbredden använder det största värdet. Kvartilavståndet använder bara mittenhälften.'],
      solution:{ vb:`Variationsbredden är ${E} − ${s[0]} = ${E - s[0]} kg och styrs helt av det tunga paketet. Kvartilavståndet (${q3} − ${q1} = ${q3 - q1} kg) påverkas knappt.`,
        kv:`Kvartilavståndet är ${q3} − ${q1} = ${q3 - q1} kg. Det visar spridningen i mittenhälften och påverkas knappt av det tunga paketet. Variationsbredden, ${E - s[0]} kg, ger en överdriven bild.`,
        medel:`Medelvärdet räknas med alla tal, så det tunga paketet på ${E} kg drar upp det. Medianen, ${fmt(median(s))} kg, påverkas knappt.` }[typ],
      diagnose: raw => (raw === 'Medianen' || raw === 'Medelvärdet') && typ !== 'medel' ? 'Medianen och medelvärdet är lägesmått. Frågan gäller ett spridningsmått. Vilket?' : typ === 'medel' && raw !== 'Medianen' ? 'Frågan gäller ett lägesmått, alltså ett mått på ett typiskt värde. Vilka mått är det?' : 'Inte riktigt. Vilket mått räknas med alla tal eller med det största talet?' }); },
  lasLadagram(){ const lo = 5 * rnd(1, 4), hi = lo + 25; let v;
    do { v = sortera([rnd(lo + 1, lo + 8), rnd(lo + 5, lo + 12), rnd(lo + 9, lo + 16), rnd(lo + 13, lo + 20), rnd(lo + 17, hi - 1)]); } while (new Set(v).size < 5 || v[1] - v[0] < 2 || v[4] - v[3] < 2 || v[2] - v[1] < 2 || v[3] - v[2] < 2);
    const l = { namn:'', v }, typ = pick(['vb', 'kv', 'med']), sak = pick([['Höjden på plantor (cm)', 'cm'], ['Poäng på ett prov', 'poäng'], ['Restid till skolan (minuter)', 'minuter']]);
    const fraga = { vb:'Vad är variationsbredden?', kv:'Vad är kvartilavståndet?', med:'Vad är medianen?' }[typ], ans = { vb:v[4] - v[0], kv:v[3] - v[1], med:v[2] }[typ];
    return numQ({ prompt:`Lådagrammet visar ${sak[0].toLowerCase()}. ${fraga}`, answer:ans,
      figure:ladFig([l], lo, hi, sak[0], `Ett lådagram. ${ladAria({ namn:'Värdena', v })}.`),
      hints:[typ === 'med' ? 'Ett lådagram visar minsta värde, nedre kvartil, median, övre kvartil och största värde. Vilket av dem är medianen?' : 'Ett lådagram visar minsta värde, nedre kvartil, median (strecket i lådan), övre kvartil och största värde. Vilka två värden behöver du?', { vb:`Läs av ändarna på strecken: ${v[0]} och ${v[4]}.`, kv:`Läs av lådans kanter: ${v[1]} och ${v[3]}.`, med:'Medianen är det tjocka strecket inne i lådan.' }[typ]],
      solution:{ vb:`Minsta värde ${v[0]}, största ${v[4]}. Variationsbredden är ${v[4]} − ${v[0]} = ${ans} ${sak[1]}.`, kv:`Lådan går från nedre kvartilen ${v[1]} till övre kvartilen ${v[3]}. Kvartilavståndet är ${v[3]} − ${v[1]} = ${ans} ${sak[1]}.`, med:`Strecket i lådan står vid ${v[2]}. Medianen är ${v[2]} ${sak[1]}.` }[typ],
      wrongs:typ === 'vb' ? [[v[3] - v[1], 'Det är kvartilavståndet, lådans bredd. Var börjar och slutar hela lådagrammet?']] : typ === 'kv' ? [[v[4] - v[0], 'Det är variationsbredden. Var börjar och slutar själva lådan?'], [v[3], 'Det är den övre kvartilen. Hur bred är lådan?']] : [[v[1], 'Det är lådans vänstra kant, den nedre kvartilen. Var står strecket inne i lådan?']] }); },

  /* Spår 3 */
  saknatVarde(){ for (;;) {
      const s = sortera(slumpLista(8, 10, 40)), [q1, q3] = kvartiler(s), K = q3 - q1, x = s[6];
      if (K < 3 || s[5] === s[6] || s[6] === s[7] || s[4] === s[5]) continue;
      const visa = s.map((v, i) => i === 6 ? 'x' : fmt(v)).join(', ');
      return numQ({ instr:'Skriv svaret som ett tal.', prompt:`Åtta tal står i ordning: ${visa}. Kvartilavståndet är ${fmt(K)}. Vilket tal är x?`, answer:x,
        hints:['Räkna först den nedre kvartilen. Hur stor måste då den övre kvartilen vara?', `Nedre kvartilen är ${medText(s.slice(1, 3))}. Övre kvartilen är ${fmt(q1)} + ${fmt(K)} = ${fmt(q3)}. Den är mitten av ${s[5]} och x.`],
        solution:`Nedre halvan: ${lista(s.slice(0, 4))}. Nedre kvartil: ${medText(s.slice(1, 3))}. Övre kvartil: ${fmt(q1)} + ${fmt(K)} = ${fmt(q3)}. Den är mitten av ${s[5]} och x, så ${s[5]} + x = 2 · ${fmt(q3)} = ${fmt(2 * q3)}. x = ${fmt(2 * q3)} − ${s[5]} = ${x}.`,
        wrongs:[[q3, `${fmt(q3)} är den övre kvartilen. Den ligger mitt emellan ${s[5]} och x. Vilket tal måste x vara då?`], [s[5] + K, 'Kvartilavståndet är skillnaden mellan kvartilerna, inte mellan två av talen. Vad blir den övre kvartilen?']] }); } },
  laggTill(){ const c = pick([DATA[0], DATA[3]]), { a, s, q1, q3 } = tioTal(c.lo, c.hi), E = s[9] + rnd(15, 30), s2 = sortera([...s, E]), [n1, n3] = kvartiler(s2), ans = n3 - n1;
    if (ans === q3 - q1) return S.laggTill();
    return numQ({ prompt:`${c.sak}: ${lista(a)}. Ett elfte värde, ${E}, läggs till. Vad blir kvartilavståndet nu?`, answer:ans,
      hints:['Nu är det elva tal. Skriv dem i ordning. Vilket tal är medianen, och vilka tal hör till varje halva?', `I ordning: ${lista(s2)}. Medianen är det sjätte talet, ${s2[5]}. Varje halva har fem tal.`],
      solution:`I ordning: ${lista(s2)}. Medianen ${s2[5]} räknas inte med. Nedre halvan: ${lista(s2.slice(0, 5))}, kvartil ${n1}. Övre halvan: ${lista(s2.slice(6))}, kvartil ${n3}. Kvartilavståndet är ${n3} − ${n1} = ${ans}. Före var det ${q3} − ${q1} = ${q3 - q1}. Variationsbredden ökade från ${s[9] - s[0]} till ${E - s[0]}, så den påverkas mycket mer.`,
      wrongs:[[q3 - q1, 'Det är kvartilavståndet före. Nu finns elva tal. Vilka tal hör till varje halva nu?'], [E - s2[0], 'Det är den nya variationsbredden. Vilka är kvartilerna nu?']] }); },
  jamforLadagram(){ const typ = pick(['kv', 'vb', 'lika']);
    for (;;) {
      const m = rnd(14, 22), kvS = rnd(3, 5), kvL = kvS + rnd(3, 6), lo = 0, hi = 40;
      const smal = [m - rnd(9, 13), m - rnd(1, kvS - 1), m, 0, m + rnd(10, 16)]; smal[3] = smal[1] + kvS;
      const bred = [m - rnd(4, 6), m - rnd(2, kvL - 2), m, 0, m + rnd(5, 8)]; bred[3] = bred[1] + (typ === 'lika' ? kvS : kvL);
      if (smal[0] < 1 || smal[4] > 39 || bred[3] >= bred[4] - 1 || smal[3] >= smal[4] - 1 || bred[1] <= bred[0] || smal[1] <= smal[0] || bred[3] <= m || smal[3] <= m) continue;
      const vbS = smal[4] - smal[0], vbB = bred[4] - bred[0];
      if (vbS <= vbB + 2) continue;
      const forstA = Math.random() < .5, A = forstA ? smal : bred, B = forstA ? bred : smal, lA = { namn:'A', v:A }, lB = { namn:'B', v:B };
      const kvA = A[3] - A[1], kvB = B[3] - B[1], vbA = A[4] - A[0], vbBB = B[4] - B[0];
      const ratt = typ === 'vb' ? (vbA > vbBB ? 'Sort A' : 'Sort B') : typ === 'lika' ? 'Lika stor' : (kvA > kvB ? 'Sort A' : 'Sort B');
      const fraga = typ === 'vb' ? 'Vilken sort har störst spridning om du ser till alla plantor?' : 'Vilken sort har störst spridning i mittenhälften av plantorna?';
      return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`Lådagrammen visar höjden i cm på plantor av två sorter, A och B. ${fraga}`, options:['Sort A', 'Sort B', 'Lika stor'], answer:ratt,
        figure:ladFig([lA, lB], lo, hi, 'Plantornas höjd (cm)', `Två lådagram. ${ladAria(lA)}. ${ladAria(lB)}.`),
        hints:[typ === 'vb' ? 'Spridningen för alla plantor visas av hela lådagrammet, från minsta till största värde. Vilket mått är det?' : 'Mittenhälften av plantorna ligger inne i lådan. Vilket mått är lådans bredd?', typ === 'vb' ? `A: ${A[4]} − ${A[0]}. B: ${B[4]} − ${B[0]}.` : `A: ${A[3]} − ${A[1]}. B: ${B[3]} − ${B[1]}.`],
        solution:typ === 'vb' ? `Variationsbredd: A ${A[4]} − ${A[0]} = ${vbA} cm, B ${B[4]} − ${B[0]} = ${vbBB} cm. ${ratt} har störst spridning sett till alla plantor. Kvartilavståndet är A ${kvA} cm och B ${kvB} cm, så måtten kan peka åt olika håll.`
          : `Kvartilavstånd: A ${A[3]} − ${A[1]} = ${kvA} cm, B ${B[3]} − ${B[1]} = ${kvB} cm. ${ratt === 'Lika stor' ? 'Spridningen i mittenhälften är lika stor, fast variationsbredden skiljer sig.' : `${ratt} har störst spridning i mittenhälften, fast variationsbredden är A ${vbA} cm och B ${vbBB} cm.`}`,
        diagnose: () => typ === 'vb' ? 'Inte riktigt. Alla plantor finns mellan strecken längst ut. Hur långt är det mellan dem för varje sort?' : 'Inte riktigt. Det är lådan som visar mittenhälften, inte strecken. Hur bred är varje låda?' }); } },
  hittaFelet(){ for (;;) {
      const a = slumpLista(9, 3, 30), s = sortera(a), [q1, q3] = kvartiler(s), typ = pick(['ratt', 'med', 'ordning']), N = namn();
      let lag, hog;
      if (typ === 'ratt') [lag, hog] = halvor(s);
      else if (typ === 'med') { lag = s.slice(0, 5); hog = s.slice(4); }
      else { lag = a.slice(0, 4); hog = a.slice(5); }
      const w1 = median(lag), w3 = median(hog);
      if (typ !== 'ratt' && (near(w1, q1) || near(w3, q3))) continue;
      if (typ === 'ordning' && near(median(a), s[4])) continue;
      if (s[1] === s[2] || s[6] === s[7]) continue;
      const opts = { ratt:'Lösningen är rätt', med:'Medianen har räknats med i båda halvorna', ordning:'Talen står inte i ordning' };
      return choiceQ({ instr:'Granska lösningen och välj.', prompt:`Talen är ${lista(a)}. ${N} räknar kvartilerna så här: ”Nedre halvan: ${lista(lag)}, nedre kvartil ${fmt(w1)}. Övre halvan: ${lista(hog)}, övre kvartil ${fmt(w3)}.”`, options:Object.values(opts), answer:opts[typ],
        hints:['Gör själv: skriv talen i ordning, hitta medianen och dela i två halvor. Får du samma halvor?', `I ordning: ${lista(s)}. Medianen är ${s[4]}. Hur många tal ska varje halva ha när det är nio tal?`],
        solution:{ ratt:`I ordning: ${lista(s)}. Medianen ${s[4]} räknas inte med, så varje halva har fyra tal. Nedre kvartil ${fmt(q1)} och övre kvartil ${fmt(q3)}. ${N}s lösning är rätt.`,
          med:`${N} har tagit med medianen ${s[4]} i båda halvorna, så varje halva får fem tal. Vid udda antal räknas medianen inte med. Rätt: nedre kvartil ${fmt(q1)} och övre kvartil ${fmt(q3)}.`,
          ordning:`${N} har delat talen som de står, utan att skriva dem i ordning först. I ordning: ${lista(s)}. Rätt: nedre kvartil ${fmt(q1)} och övre kvartil ${fmt(q3)}.` }[typ],
        diagnose: () => 'Inte riktigt. Skriv talen i ordning själv och jämför halvorna med lösningen. Vad skiljer sig?' }); } }
};

/* ---------- Del 2: Simulera slumpen (matematik-ak9-simulera-slumpen) ---------- */
/* Rutnät för två tärningar (tomt, eleven tänker sig kryssen) */
function utfallFig(){
  const L = 70, T = 40, c = 30;
  let t = `<text x="${L + 3 * c}" y="16" text-anchor="middle">Tärning 1</text><text x="16" y="${T + 3 * c}" text-anchor="middle" transform="rotate(-90 16 ${T + 3 * c})">Tärning 2</text>`;
  for (let i = 1; i <= 6; i++) {
    t += `<text x="${L + (i - .5) * c}" y="${T - 8}" text-anchor="middle">${i}</text><text x="${L - 10}" y="${T + (i - .5) * c + 5}" text-anchor="end">${i}</text>`;
  }
  for (let i = 0; i <= 6; i++) {
    t += `<line x1="${L}" y1="${T + i * c}" x2="${L + 6 * c}" y2="${T + i * c}" stroke="currentColor" stroke-width="1.5"/><line x1="${L + i * c}" y1="${T}" x2="${L + i * c}" y2="${T + 6 * c}" stroke="currentColor" stroke-width="1.5"/>`;
  }
  return `<svg viewBox="0 0 270 ${T + 6 * c + 10}" role="img" aria-label="Ett tomt rutnät med 6 gånger 6 rutor. Överst står tärning 1 med talen 1 till 6, till vänster tärning 2 med talen 1 till 6. Varje ruta är ett utfall.">${t}</svg>`;
}
/* Händelser med en tärning: [text, antal gynnsamma] (från gamla Elevguiden, SA.g1) */
const EN_TARNING = [['en sexa', 1], ['en etta', 1], ['ett jämnt tal', 3], ['ett udda tal', 3], ['mer än 4', 2], ['högst 2', 2], ['minst 3', 4], ['något annat än en sexa', 5]];
/* Händelser med två tärningar: [text, villkor] */
const TVA_TARNINGAR = [
  ['minst en tärning visar 6', (a, b) => a === 6 || b === 6],
  ['ingen tärning visar 6', (a, b) => a !== 6 && b !== 6],
  ['båda tärningarna visar 6', (a, b) => a === 6 && b === 6],
  ['summan blir 7', (a, b) => a + b === 7],
  ['summan blir 10', (a, b) => a + b === 10],
  ['båda tärningarna visar samma tal', (a, b) => a === b],
  ['summan blir högst 4', (a, b) => a + b <= 4],
  ['minst en tärning visar 1 eller 2', (a, b) => a <= 2 || b <= 2]
];
const raknaUtfall = f => { let n = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (f(a, b)) n++; return n; };

const R = {
  /* Spår 1 */
  relFrekvens(){ const typ = pick([['kastade en tärning', 'sexor', 'sexa', 6], ['singlade slant', 'krona', 'krona', 2], ['snurrade ett lyckohjul med fyra lika stora fält', 'vinster', 'vinst', 4]]);
    const n = pick([20, 25, 40, 50, 100, 200]); let k; do { k = Math.round(n / typ[3]) + rnd(-Math.ceil(n / 12), Math.ceil(n / 12)); } while (k < 1 || k >= n || (k / n * 100) % 1 !== 0 || near(k / n, 1 / typ[3]));
    const N = namn(), ans = k / n;
    return numQ({ instr:'Skriv svaret som ett decimaltal, till exempel 0,25.', prompt:`${N} ${typ[0]} ${n} gånger och fick ${typ[2]} ${st(k, 'gång', 'gånger')}. Vad är den relativa frekvensen för ${typ[2]}?`, answer:ans,
      hints:['Relativ frekvens är antal gånger det hände delat med antal försök. Vilka två tal är det här?', `Räkna ${k} : ${n}.`],
      solution:`${k} : ${n} = ${fmt(ans)}. Det är ${fmt(ans * 100)} % av försöken. Den relativa frekvensen är ett uppskattat värde på sannolikheten.`,
      wrongs:[[k, `${k} är antalet gånger. Hur stor del av alla ${n} försök är det?`], ...(near(ans * 100, k) ? [] : [[ans * 100, `${fmt(ans * 100)} är svaret i procent. Hur skriver du det som decimaltal?`]]), [n / k, 'Du delade försöken med antalet. Vilket tal ska stå först i divisionen?']].filter((w, i, A) => A.findIndex(v => near(v[0], w[0])) === i) }); },
  /* Från gamla Elevguiden (SA.g1) */
  enTarning(){ const [ev, k] = pick(EN_TARNING);
    return fracQ({ instr:BRAK_INSTR, prompt:`Du kastar en vanlig tärning. Hur stor är den beräknade sannolikheten att du får ${ev}?`, answer:fr(k, 6),
      hints:['Hur många olika utfall finns det på en tärning? Hur många av dem räknas?', `${k} av de 6 utfallen räknas som ${ev}.`],
      solution:`Det finns 6 lika troliga utfall och ${k} av dem är ${k === 1 ? 'gynnsamt' : 'gynnsamma'}. Sannolikheten är ${k}/6${gcd(k, 6) > 1 ? ` = ${frS(k, 6)}` : ''}.` }); },
  /* Från gamla Elevguiden (SA.u2) */
  vantatAntal(){ const N = 6 * pick([5, 10, 20, 50]), [ev, k] = pick([['en sexa', 1], ['ett jämnt tal', 3], ['en etta eller en tvåa', 2], ['mer än 2', 4]]), ans = N * k / 6;
    return numQ({ prompt:`Du kastar en tärning ${N} gånger. Ungefär hur många gånger kan du räkna med att få ${ev}?`, answer:ans,
      hints:[`Hur stor är sannolikheten att få ${ev} i ett kast?`, `Sannolikheten är ${frS(k, 6)}. Räkna ${N} · ${frS(k, 6)}, alltså ${N} : ${6 / gcd(k, 6)}${k / gcd(k, 6) > 1 ? ` · ${k / gcd(k, 6)}` : ''}.`],
      solution:`Sannolikheten är ${frS(k, 6)}. ${N} · ${frS(k, 6)} = ${ans}. Det blir sällan exakt ${ans}, men ungefär så många.`,
      wrongs:[[N - ans, `Det är antalet gånger du inte får ${ev}. Hur många gånger får du det?`], [N / 6, k > 1 ? `Det är antalet för ett av utfallen. Hur många utfall räknas som ${ev}?` : 'Kontrollera sannolikheten. Hur många utfall räknas?']].filter(w => !near(w[0], ans)) }); },
  simuleraSiffror(){ const p = pick([30, 40, 60, 70, 80]), tr = p / 10, sifs = Array.from({ length:10 }, () => rnd(0, 9)), traff = sifs.filter(x => x < tr).length, N = namn();
    const sport = pick([['en basketspelare', 'straffkast'], ['en fotbollsspelare', 'straffar'], ['en innebandyspelare', 'straffslag']]);
    return numQ({ prompt:`${cap(sport[0])} sätter ${p} % av sina ${sport[1]}. ${N} simulerar 10 ${sport[1]} med slumpsiffror: siffrorna 0–${tr - 1} betyder träff och ${tr}–9 betyder miss. Slumpsiffrorna blev ${sifs.join(' ')}. Hur många träffar blev det?`, answer:traff,
      hints:[`Vilka siffror betyder träff? Är det ${tr} av de 10 siffrorna?`, `Räkna hur många av slumpsiffrorna som är ${tr - 1} eller mindre.`],
      solution:`Träff är 0–${tr - 1}, alltså ${tr} av 10 siffror = ${p} %. Siffrorna som ger träff: ${sifs.filter(x => x < tr).join(' ') || 'inga'}. Det blev ${st(traff, 'träff', 'träffar')}. Beräknat väntar man sig ${tr} träffar på 10 försök, men en simulering kan avvika.`,
      wrongs:[[10 - traff, 'Det är antalet missar. Vilka siffror betyder träff?'], ...(traff !== tr && 10 - traff !== tr ? [[tr, `${tr} är så många träffar man väntar sig. Hur många blev det i just den här simuleringen?`]] : [])] }); },

  /* Spår 2 */
  tvaTarningar(){ const [ev, f] = pick(TVA_TARNINGAR), k = raknaUtfall(f);
    return fracQ({ instr:BRAK_INSTR, prompt:`Du kastar två tärningar. Hur stor är den beräknade sannolikheten att ${ev}?`, answer:fr(k, 36), figure:utfallFig(),
      hints:['Hur många utfall finns det med två tärningar? Tänk dig ett kryss i varje ruta där händelsen inträffar.', `Det finns 6 · 6 = 36 utfall. Räkna rutorna där ${ev}.`],
      solution:`Det finns 36 lika troliga utfall. I ${k} av dem gäller att ${ev}. Sannolikheten är ${k}/36${gcd(k, 36) > 1 ? ` = ${frS(k, 36)}` : ''}.` }); },
  valjSimulering(){ const tarn = Math.random() < .5;
    if (tarn) { const alla = ['Sidan 1', 'Sidorna 1 och 2', 'Sidorna 1, 2 och 3', 'Sidorna 1, 2, 3 och 4'], k = rnd(1, 4), p = frS(k, 6), ratt = alla[k - 1];
      return choiceQ({ instr:'Välj den simulering som passar.', prompt:`Sannolikheten att ett lag vinner en match är ungefär ${p}. Du vill simulera många matcher med en tärning. Vilka sidor kan betyda vinst?`, options:alla, answer:ratt,
        hints:['Hur stor del av tärningens sex sidor ska betyda vinst?', `${p} av 6 sidor är ${k === 1 ? '1 sida' : `${k} sidor`}.`],
        solution:`${p}${gcd(k, 6) > 1 ? ` = ${k}/6` : ''}, så ${k === 1 ? '1 sida' : `${k} sidor`} av tärningens 6 ska betyda vinst. ${ratt} fungerar.`,
        diagnose: () => `Inte riktigt. Hur många av sex sidor blir ${p}?` }); }
    const p = pick([20, 30, 40, 50, 60, 70]), k = p / 10, alla = [2, 3, 4, 5, 6, 7], val = shuffle(alla.filter(x => x !== k)).slice(0, 2);
    const txt = n => `Siffrorna 0–${n - 1}`;
    return choiceQ({ instr:'Välj den simulering som passar.', prompt:`En busslinje är i tid vid ${p} % av turerna. Du vill simulera turer med slumpsiffror 0–9. Vilka siffror kan betyda att bussen är i tid?`, options:[txt(k), ...val.map(txt)], answer:txt(k),
      hints:['Det finns tio olika slumpsiffror. Hur många av dem ska betyda ”i tid”?', `${p} % av 10 siffror är ${k} siffror.`],
      solution:`${p} % av 10 siffror är ${k} siffror. ${txt(k)} är ${k} siffror, så det fungerar.`,
      diagnose: raw => { const m = raw.match(/0–(\d)/), n = m ? +m[1] + 1 : 0; return `${raw} är ${n} siffror, alltså ${n * 10} %. Hur många siffror behövs för ${p} %?`; } }); },
  tolkaResultat(){ const N = namn(), typ = pick(['fa', 'exakt', 'minne']);
    if (typ === 'fa') { const n = pick([10, 12, 15, 20]), k = Math.round(n / 3) + rnd(0, 1), ratt = 'Det är en relativ frekvens från få kast. Den kan skilja mycket från sannolikheten 1/6';
      return choiceQ({ instr:'Välj det som stämmer bäst.', prompt:`${N} kastade en tärning ${n} gånger och fick ${st(k, 'sexa', 'sexor')}. ${N} säger: ”Sannolikheten för en sexa är alltså ${frS(k, n)}.” Vad stämmer?`,
        options:[ratt, `${N} har rätt, sannolikheten är ${frS(k, n)}`, `Sannolikheten är ${k}/6`], answer:ratt,
        hints:['Är det samma sak att räkna ut en sannolikhet och att göra ett försök?', `Den beräknade sannolikheten för en sexa är 1/6. Vad visar ${k} av ${n}?`],
        solution:`${k} av ${n} är en relativ frekvens. Med få kast kan den hamna långt från den beräknade sannolikheten 1/6. Med många fler kast hamnar den oftast närmare 1/6.`,
        diagnose: () => 'Inte riktigt. Vad är skillnaden mellan resultatet av några försök och den beräknade sannolikheten?' }); }
    if (typ === 'exakt') { const n = pick([100, 200, 500]), ratt = `Det blir ungefär ${n / 2}, men sällan exakt ${n / 2}`;
      return choiceQ({ instr:'Välj det som stämmer bäst.', prompt:`${N} ska singla slant ${n} gånger och säger: ”Det blir exakt ${n / 2} krona.” Vad stämmer?`,
        options:[ratt, `Det blir alltid exakt ${n / 2} krona`, 'Det blir alltid fler klave än krona'], answer:ratt,
        hints:['Sannolikheten för krona är 1/2. Betyder det att hälften alltid blir krona?', 'Slumpen gör att resultatet varierar lite varje gång.'],
        solution:`Väntat antal är ${n} · 1/2 = ${n / 2}, men slumpen gör att det blir lite fler eller färre. Den relativa frekvensen hamnar oftast nära 0,5.`,
        diagnose: () => 'Inte riktigt. Blir resultatet likadant varje gång man gör försöket?' }); }
    const k = rnd(4, 7), ratt = 'Myntet minns inte tidigare kast. Sannolikheten för krona är fortfarande 1/2';
    return choiceQ({ instr:'Välj det som stämmer bäst.', prompt:`${N} har singlat slant och fått klave ${k} gånger i rad. ${N} säger: ”Nu måste det bli krona.” Vad stämmer?`,
      options:[ratt, 'Krona är mer troligt nu, eftersom det inte har kommit på länge', 'Klave är mer troligt nu, eftersom det har kommit så många gånger'], answer:ratt,
      hints:['Påverkar de tidigare kasten myntet?', 'Varje kast är ett nytt försök med samma sannolikhet.'],
      solution:'Varje kast är oberoende av de tidigare. Sannolikheten för krona är 1/2 i nästa kast, hur många klave det än har blivit innan.',
      diagnose: () => 'Inte riktigt. Kan myntet minnas vad det har visat tidigare?' }); },
  vantatMotUtfall(){ const fall = pick([['kastade en tärning', 'sexor', 1, 6], ['kastade en tärning', 'jämna tal', 1, 2], ['singlade slant', 'krona', 1, 2], ['snurrade ett lyckohjul med fem lika stora fält, varav ett vinstfält,', 'vinster', 1, 5]]);
    const [txt, ut, a, b] = fall, n = b * pick([20, 30, 40, 50]), vant = n * a / b; let k; do { k = vant + rnd(-Math.ceil(vant / 5), Math.ceil(vant / 5)); } while (k === vant || k <= 0);
    const N = namn(), ans = Math.abs(k - vant), fler = k > vant;
    return numQ({ prompt:`${N} ${txt} ${n} gånger och fick ${k} ${ut}. Hur många ${fler ? 'fler' : 'färre'} är det än det väntade antalet enligt den beräknade sannolikheten?`, answer:ans,
      hints:['Räkna först det väntade antalet: antal försök gånger sannolikheten.', `Sannolikheten är ${frS(a, b)}. ${n} · ${frS(a, b)} = ${vant}. Jämför med ${k}.`],
      solution:`Väntat antal: ${n} · ${frS(a, b)} = ${vant}. ${N} fick ${k}, alltså ${ans} ${fler ? 'fler' : 'färre'}. Relativ frekvens: ${k} : ${n} ${near(Math.round(k / n * 1000) / 1000, k / n) ? '=' : '≈'} ${fmt(Math.round(k / n * 1000) / 1000)}, beräknat ${fmt(Math.round(a / b * 1000) / 1000)}${near(Math.round(a / b * 1000) / 1000, a / b) ? '' : ' (avrundat)'}.`,
      wrongs:[[vant, 'Det är det väntade antalet. Hur stor är skillnaden mot det som hände?'], [k, `Det är antalet ${N} fick. Hur många väntade man sig, och hur stor är skillnaden?`]] }); },

  /* Spår 3 */
  komplement(){ const typ = pick(['mynt', 'tarn3', 'hjul']);
    if (typ === 'mynt') { const n = rnd(2, 4), d = 2 ** n;
      return fracQ({ instr:BRAK_INSTR, prompt:`Du singlar slant ${ORDTAL[n]} gånger. Hur stor är sannolikheten att du får krona minst en gång?`, answer:fr(d - 1, d),
        hints:['Det är enklare att räkna den motsatta händelsen först. Vad är motsatsen till ”minst en krona”?', `Motsatsen är klave alla gånger: ${Array(n).fill('1/2').join(' · ')} = 1/${d}. Räkna 1 − 1/${d}.`],
        solution:`Motsatsen är klave ${n === 2 ? 'båda gångerna' : `alla ${ORDTAL[n]} gångerna`}: ${Array(n).fill('1/2').join(' · ')} = 1/${d}. Minst en krona: 1 − 1/${d} = ${d - 1}/${d}.` }); }
    if (typ === 'tarn3') return fracQ({ instr:BRAK_INSTR, prompt:'Du kastar tre tärningar. Hur stor är sannolikheten att minst en tärning visar 6?', answer:fr(91, 216),
      hints:['Räkna den motsatta händelsen först: att ingen tärning visar 6.', 'Ingen sexa: 5/6 · 5/6 · 5/6 = 125/216. Räkna 1 − 125/216.'],
      solution:'Ingen sexa: 5/6 · 5/6 · 5/6 = 125/216. Minst en sexa: 1 − 125/216 = 91/216. Att lägga ihop 1/6 + 1/6 + 1/6 blir fel, eftersom utfall med flera sexor då räknas flera gånger.' });
    const n = pick([4, 5, 8, 10]), k = rnd(1, n - 2), ej = n - k;
    return fracQ({ instr:BRAK_INSTR, prompt:`Ett lyckohjul har ${n} lika stora fält. ${k === 1 ? 'Ett' : cap(ORDTAL[k])} av fälten är ${k === 1 ? 'grönt' : 'gröna'}. Du snurrar två gånger. Hur stor är sannolikheten att det blir grönt minst en gång?`, answer:fr(n * n - ej * ej, n * n),
      hints:['Vad är motsatsen till ”grönt minst en gång”? Räkna den först.', `Inte grönt någon gång: ${ej}/${n} · ${ej}/${n} = ${ej * ej}/${n * n}. Räkna 1 minus det.`],
      solution:`Inte grönt någon gång: ${ej}/${n} · ${ej}/${n} = ${ej * ej}/${n * n}. Grönt minst en gång: 1 − ${ej * ej}/${n * n} = ${n * n - ej * ej}/${n * n}${gcd(n * n - ej * ej, n * n) > 1 ? ` = ${frS(n * n - ej * ej, n * n)}` : ''}.` }); },
  /* Från gamla Elevguiden (SA.u1 och SA.u3) */
  aterlaggning(){ const r = rnd(2, 5), b = rnd(2, 5), t = r + b, med = Math.random() < .5;
    if (med) return fracQ({ instr:BRAK_INSTR, prompt:`I en påse ligger ${r} röda och ${b} blå kulor. Du tar en kula, tittar på färgen och lägger tillbaka den. Sedan tar du en kula till. Hur stor är sannolikheten att båda är röda?`, answer:fr(r * r, t * t),
      hints:['Kulan läggs tillbaka. Är chansen lika stor andra gången som första?', `Båda gångerna är chansen ${r}/${t}. Multiplicera.`],
      solution:`${r}/${t} · ${r}/${t} = ${r * r}/${t * t}${gcd(r * r, t * t) > 1 ? ` = ${frS(r * r, t * t)}` : ''}.` });
    return fracQ({ instr:BRAK_INSTR, prompt:`I en påse ligger ${r} röda och ${b} blå kulor. Du tar två kulor, en i taget, och lägger inte tillbaka den första. Hur stor är sannolikheten att båda är röda?`, answer:fr(r * (r - 1), t * (t - 1)),
      hints:['Hur stor är chansen att den första kulan är röd? Hur många kulor finns kvar sedan?', `Om den första var röd finns ${st(r - 1, 'röd', 'röda')} kvar av ${t - 1} kulor. Räkna ${r}/${t} · ${r - 1}/${t - 1}.`],
      solution:`${r}/${t} · ${r - 1}/${t - 1} = ${r * (r - 1)}/${t * (t - 1)}${gcd(r * (r - 1), t * (t - 1)) > 1 ? ` = ${frS(r * (r - 1), t * (t - 1))}` : ''}. En simulering med riktiga kulor skulle ge en relativ frekvens nära det.` }); },
  simMedel(){ const typ = Math.random() < .5;
    let v; do { v = typ ? Array.from({ length:5 }, () => rnd(3, 10)) : Array.from({ length:5 }, () => rnd(1, 14)); } while ((v.reduce((x, y) => x + y, 0) % 5) === 0 && Math.random() < .5);
    const sum = v.reduce((x, y) => x + y, 0), ans = sum / 5;
    const prompt = typ ? `Biblioteket ger ett av tre lika vanliga bokmärken, A, B eller C, med varje lånad bok. Hur många böcker behöver man låna för att få alla tre? Hiba simulerar med en tärning (1–2 = A, 3–4 = B, 5–6 = C) och kastar tills alla tre har kommit. Fem omgångar gav ${lista(v)} kast. Vad blir medelvärdet?`
      : `Hur många kast behövs i genomsnitt för att få en sexa med en tärning? Omar kastar tills sexan kommer och gör om det fem gånger. Det behövdes ${lista(v)} kast. Vad blir medelvärdet?`;
    return numQ({ instr:'Skriv svaret som ett tal. Det kan bli ett decimaltal.', prompt, answer:ans,
      hints:['Medelvärdet är summan delat med antalet omgångar.', `${v.join(' + ')} = ${sum}. Dela med 5.`],
      solution:`(${v.join(' + ')}) : 5 = ${sum} : 5 = ${fmt(ans)}. ${typ ? 'Beräknat är medelvärdet 5,5 böcker. Med bara fem omgångar blir uppskattningen osäker. Fler omgångar gör den säkrare.' : 'Beräknat är medelvärdet 6 kast. Med bara fem omgångar blir uppskattningen osäker. Fler omgångar gör den säkrare.'}`,
      wrongs:[[sum, `${sum} är summan. Hur många omgångar ska den delas på?`], [median(sortera(v)), 'Det är medianen. Hur räknar du ut medelvärdet?']].filter(w => !near(w[0], ans)) }); },
  hittaFelet(){ const typ = pick(['dubbel', 'plus3', 'gang']);
    if (typ === 'dubbel') { const ratt = 'Utfallet där båda tärningarna visar 6 räknas två gånger';
      return choiceQ({ instr:'Välj den förklaring som stämmer.', prompt:'Två tärningar kastas. En elev säger: ”Sannolikheten att minst en tärning visar 6 är 1/6 + 1/6 = 2/6.” Varför stämmer det inte?',
        options:[ratt, 'Man ska multiplicera: 1/6 · 1/6 = 1/36', 'Det stämmer, svaret är 2/6 = 1/3'], answer:ratt,
        hints:['Tänk på rutnätet med 36 utfall. Hur många rutor har minst en sexa?', 'En rad och en kolumn med sexor har 6 rutor var, men de har en ruta gemensam.'],
        solution:'Det finns 6 + 6 − 1 = 11 utfall med minst en sexa, eftersom 6 och 6 bara är ett utfall. Sannolikheten är 11/36, inte 12/36 = 2/6. 1/36 är sannolikheten att båda visar 6.',
        diagnose: raw => raw.startsWith('Man ska') ? '1/6 · 1/6 är sannolikheten att båda visar 6. Frågan gäller minst en. Hur många rutor i rutnätet har minst en sexa?' : 'Räkna rutorna med minst en sexa i rutnätet. Blir det 12 av 36?' }); }
    if (typ === 'plus3') { const ratt = 'Utfall med flera sexor räknas mer än en gång';
      return choiceQ({ instr:'Välj den förklaring som stämmer.', prompt:'Tre tärningar kastas. En elev säger: ”Sannolikheten att minst en visar 6 är 1/6 + 1/6 + 1/6 = 1/2.” Varför stämmer det inte?',
        options:[ratt, 'Man ska multiplicera: 1/6 · 1/6 · 1/6', 'Det stämmer, svaret är 1/2'], answer:ratt,
        hints:['Vad händer med kast där två eller tre tärningar visar 6 när man lägger ihop?', 'Räkna i stället motsatsen: ingen sexa.'],
        solution:'När man lägger ihop räknas kast med flera sexor flera gånger. Rätt: 1 − 5/6 · 5/6 · 5/6 = 1 − 125/216 = 91/216, vilket är mindre än 1/2.',
        diagnose: () => 'Inte riktigt. Pröva med motsatsen: hur stor är sannolikheten att ingen tärning visar 6?' }); }
    const k = pick([2, 3]), ratt = `Sannolikheten för minst en krona är 1 − ${Array(k).fill('1/2').join(' · ')}`;
    return choiceQ({ instr:'Välj den förklaring som stämmer.', prompt:`Du singlar slant ${ORDTAL[k]} gånger. En elev säger: ”Sannolikheten för minst en krona är ${Array(k).fill('1/2').join(' · ')} = 1/${2 ** k}.” Vad stämmer?`,
      options:[ratt, `Det stämmer, svaret är 1/${2 ** k}`, `Sannolikheten är ${k} · 1/2`], answer:ratt,
      hints:[`Vad betyder ${Array(k).fill('1/2').join(' · ')}? Vilken händelse räknar det ut?`, `${Array(k).fill('1/2').join(' · ')} är sannolikheten för krona alla gånger. Minst en krona är motsatsen till klave alla gånger.`],
      solution:`${Array(k).fill('1/2').join(' · ')} = 1/${2 ** k} är sannolikheten för krona ${k === 2 ? 'båda gångerna' : `alla ${ORDTAL[k]} gångerna`}. Minst en krona är motsatsen till klave varje gång: 1 − 1/${2 ** k} = ${2 ** k - 1}/${2 ** k}.`,
      diagnose: raw => raw.startsWith('Sannolikheten är') ? `${k} · 1/2 = ${fmt(k / 2)}. Kan en sannolikhet bli ${k === 2 ? '1, alltså säker' : 'större än 1'}? Vad är motsatsen till minst en krona?` : 'Inte riktigt. Vilken händelse räknar multiplikationen ut: krona alla gånger eller minst en gång?' }); }
};

/* ---------- Ny del: Risk och chans (matematik-ak9-risk-och-chans) ---------- */
/* Påhittade händelser i vardagen. Sjukdom, olyckor och spel om pengar är inte med. */
const RHAND = [
  { hel:['bussturer','bussturerna'], ut:'var försenade', bra:'var i tid', ej:'var inte i tid', risk:'att en busstur är försenad' },
  { hel:['paket','paketen'], ut:'kom fram för sent', bra:'kom fram i tid', ej:'kom inte fram i tid', risk:'att ett paket kommer fram för sent' },
  { hel:['glödlampor','lamporna'], ut:'slutade lysa det första året', bra:'lyste hela det första året', ej:'lyste inte hela året', risk:'att en lampa slutar lysa det första året' },
  { hel:['böcker på biblioteket','böckerna'], ut:'lämnades tillbaka för sent', bra:'lämnades tillbaka i tid', ej:'lämnades inte tillbaka i tid', risk:'att en bok lämnas tillbaka för sent' },
  { hel:['frön','fröna'], ut:'grodde aldrig', bra:'grodde', ej:'grodde inte', risk:'att ett frö inte gror' }
];
const RC = {
  /* Spår 1 */
  tillProcent(){ const h = pick(RHAND); let N, p; do { N = pick([200,250,400,500,1000,2000]); p = pick([0.5,1,1.5,2,2.5,3,4,6,8,12]); } while (!Number.isInteger(N * p / 100)); const k = N * p / 100;
    return numQ({ instr:'Skriv svaret i procent, bara talet.', prompt:`${k} av ${numSp(N)} ${h.hel[0]} ${h.ut}. Hur stor är risken ${h.risk}, i procent?`, answer:p,
      hints:['Hur många gånger hände det, och av hur många?', `Räkna ${k} : ${numSp(N)} och gör om till procent.`],
      solution:`${k} : ${numSp(N)} = ${fmt(p / 100)} = ${fmt(p)} %.`,
      wrongs:[[k, `${k} är antalet. Hur stor del av ${numSp(N)} är det?`], [p / 100, `${fmt(p / 100)} är rätt som decimaltal. Hur skriver du det i procent?`], [p * 10, 'Du är nära, men kontrollera steget från decimaltal till procent. Vad är 0,01 i procent?'], [100 - p, 'Det är chansen att det går bra. Hur stor är risken?']] }); },
  perTusen(){ const h = pick(RHAND), r = rnd(2,9), t = rnd(3,20), N = 1000 * t, ans = r * t;
    return numQ({ prompt:`Risken ${h.risk} är ${r} per 1 000. Ungefär hur många av ${numSp(N)} ${h.hel[0]} kan man räkna med att det gäller?`, answer:ans,
      hints:[`Hur många grupper om 1 000 finns det i ${numSp(N)}?`, `Det finns ${t} grupper, och i varje händer det ungefär ${r} gånger.`],
      solution:`${numSp(N)} : 1 000 = ${t}. ${t} · ${r} = ${ans}. Det är en uppskattning, inte ett exakt svar.`,
      wrongs:[[r, `Så många är det av 1 000. Hur många blir det av ${numSp(N)}?`], [N * r / 100, `Du har räknat ${r} procent. Vad betyder ${r} per 1 000?`], [t, 'Så många grupper om 1 000 finns det. Hur många gånger händer det i varje grupp?']] }); },
  storst(){ const namn3 = shuffle(['Rabatt i kafeterian','Solsken på lördag','En ledig plats vid fönstret','Tåget har en cafévagn']).slice(0,3); let p; do { p = [5 * rnd(1,8), rnd(3,45), rnd(20,450) / 10]; } while (Math.min(Math.abs(p[0] - p[1]), Math.abs(p[1] - p[2]), Math.abs(p[0] - p[2])) < 2);
    const f = [`${p[0] / 5} av 20`, `${p[1]} %`, `${Math.round(p[2] * 10)} av 1 000`], i = p.indexOf(Math.max(...p));
    return choiceQ({ instr:'Välj det som är mest sannolikt.', prompt:`Här är tre påhittade chanser. ${namn3.map((n, j) => `${n}: ${f[j]}.`).join(' ')} Vilket är mest sannolikt?`, options:namn3, answer:namn3[i],
      hints:['Talen är skrivna på olika sätt. Vilken form kan alla få, så att de går att jämföra?', `Gör om till procent. ${f[0]} är ${p[0] / 5} : 20, och ${f[2]} är ${Math.round(p[2] * 10)} : 1 000.`],
      solution:`${namn3[0]}: ${p[0]} %. ${namn3[1]}: ${p[1]} %. ${namn3[2]}: ${fmt(p[2])} %. Störst är ${fmt(p[i])} %.`,
      diagnose: () => 'Inte riktigt. Gör om alla tre till procent först. Vilket tal blir störst?' }); },
  prognos(){ const p = pick([10,20,40,70,80,90]), k = p / 10, R = `När prognosen ser ut så brukar det regna ungefär ${k} av 10 gånger`;
    const w = [[`Det regnar ${p} % av tiden`, 'Siffran säger inget om hur länge det regnar. Vad säger den om hur ofta det händer?'], [p < 50 ? 'Det regnar inte' : 'Det regnar säkert', `${p} % är varken 0 % eller 100 %. Kan man vara säker då?`], [`Det regnar i ${p} % av landet`, 'Prognosen gäller en plats och en tid. Vad säger den om hur ofta det händer?']];
    return choiceQ({ instr:'Välj den förklaring som stämmer.', prompt:`Prognosen för klockan 16 visar ${p} % sannolikhet för regn. Vad betyder det?`, options:[R, ...w.map(x => x[0])], answer:R,
      hints:['En sannolikhet säger hur ofta något brukar hända. Kan den säga säkert vad som händer i dag?', `Tänk dig tio dagar med samma prognos. Hur många av dem är ${p} %?`],
      solution:`${R}. Det kan regna, och det kan vara torrt. Siffran säger hur sannolikt det är.`, diagnose: raw => (w.find(x => x[0] === raw) || [0, null])[1] }); },

  /* Spår 2 */
  motsatt(){ const h = pick(RHAND); let N, p; do { N = pick([200,400,500,800,1200,2000]); p = pick([91.5,92.5,94,95.5,96,97.5,98.5]); } while (!Number.isInteger(N * (100 - p) / 100)); const ans = N * (100 - p) / 100;
    return numQ({ prompt:`${fmt(p)} % av ${numSp(N)} ${h.hel[0]} ${h.bra}. Hur många ${h.ej}?`, answer:ans,
      hints:['Hur många procent är kvar till 100 %?', `100 − ${fmt(p)} = ${fmt(100 - p)}. Räkna ${fmt(100 - p)} % av ${numSp(N)}.`],
      solution:`100 % − ${fmt(p)} % = ${fmt(100 - p)} %. ${fmt((100 - p) / 100)} · ${numSp(N)} = ${ans}.`,
      wrongs:[[N * p / 100, `Så många ${h.bra}. Hur många ${h.ej}?`], [100 - p, `${fmt(100 - p)} % är andelen. Hur många är det av ${numSp(N)}?`], [ans * 10, `Kontrollera var decimaltecknet hamnar. Vad är 1 % av ${numSp(N)}?`]] }); },
  procentenheter(){ const h = pick(RHAND); let a, b, rel; do { a = pick([4,5,8,10,12,16,20,25]); b = rnd(2, a - 1); rel = (a - b) / a * 100; } while (!Number.isInteger(rel) || rel === a - b || rel < 10); const enh = Math.random() < .5, ans = enh ? a - b : rel;
    return numQ({ instr:'Skriv bara talet.', prompt:`Risken ${h.risk} minskade från ${a} % till ${b} %. Hur många ${enh ? 'procentenheter' : 'procent'} minskade risken?`, answer:ans,
      hints:[enh ? 'Procentenheter är skillnaden mellan två procenttal. Vilka två tal ska du jämföra?' : 'Minskningen ska jämföras med startvärdet. Vilket är startvärdet?', enh ? `Räkna ${a} − ${b}.` : `Skillnaden är ${a} − ${b} = ${a - b}. Räkna ${a - b} : ${a}.`],
      solution:enh ? `${a} − ${b} = ${st(a - b, 'procentenhet', 'procentenheter')}. Jämfört med startvärdet är det en minskning med ${rel} %.` : `${a} − ${b} = ${a - b}. ${a - b} : ${a} = ${fmt(rel / 100)} = ${rel} %. Skillnaden är också ${st(a - b, 'procentenhet', 'procentenheter')}.`,
      wrongs:[[enh ? rel : a - b, enh ? 'Så många procent minskade risken, jämfört med startvärdet. Vad är skillnaden mellan procenttalen?' : `Det är skillnaden i procentenheter. Hur stor del av ${a} är den?`], [b, `Så stor är risken nu. Hur mycket har den ändrats?`], ...(enh ? [] : [[Math.round((a - b) / b * 1000) / 10, `Du delade med ${b}. Vilket är startvärdet?`]])] }); },
  jamfor(){ const n = shuffle(['linje 1','linje 2','linje 5','linje 7']).slice(0,2); const mal = pick([0,1,2]); let A, B, a, b;
    do { A = 50 * rnd(3,12); B = 50 * rnd(3,12); a = rnd(6,40); b = rnd(6,40); } while (A === B || a === b || (mal === 2 ? a * B !== b * A : mal === 0 ? !(a / A > b / B + .01 && a < b) : !(b / B > a / A + .01 && b < a)));
    const lk = x => near(x * 1000, Math.round(x * 1000)) ? '=' : '≈', opt = [cap(n[0]), cap(n[1]), 'Risken är lika stor'], pr = x => fmt(Math.round(x * 1000) / 10);
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`På ${n[0]} var ${a} av ${A} bussturer försenade. På ${n[1]} var ${b} av ${B} försenade. På vilken linje är risken störst att bussen är försenad?`, options:opt, answer:opt[mal],
      hints:['Antalet turer är olika. Räcker det att jämföra hur många som var försenade?', `Räkna andelen för varje linje: ${a} : ${A} och ${b} : ${B}.`],
      solution:`${cap(n[0])}: ${a} : ${A} ${lk(a / A)} ${pr(a / A)} %. ${cap(n[1])}: ${b} : ${B} ${lk(b / B)} ${pr(b / B)} %. ${mal === 2 ? 'Risken är lika stor, fast antalet är olika.' : `Risken är störst på ${n[mal]}, fast färre turer var försenade där.`}`,
      diagnose: () => 'Inte riktigt. Jämför andelar i stället för antal. Hur stor del av turerna var försenade på varje linje?' }); },
  gangerStorre(){ const h = pick(RHAND), a = rnd(2,9), g = rnd(2,8), b = a * g; const [N1, N2, fak] = pick([[1000,10000,10],[1000,1000,1],[100,1000,10]]); const stor = `${b} av ${numSp(N1)}`, liten = `${a} av ${numSp(N2)}`, ans = g * fak; if (b >= N1) return RC.gangerStorre();
    return numQ({ prompt:`Risken ${h.risk} var ${stor} förra året. I år är den ${liten}. Hur många gånger större var risken förra året?`, answer:ans,
      hints:['Är det samma antal i botten i båda? Vad behöver du göra innan du jämför?', fak === 1 ? `Räkna ${b} : ${a}.` : `${stor} är lika mycket som ${b * fak} av ${numSp(N2)}. Jämför med ${a}.`],
      solution:fak === 1 ? `${b} : ${a} = ${g}. Risken var ${g} gånger så stor förra året.` : `${stor} = ${b * fak} av ${numSp(N2)}. ${b * fak} : ${a} = ${ans}. Risken var ${ans} gånger så stor förra året.`,
      wrongs:[[fak === 1 ? b - a : g, fak === 1 ? 'Det är skillnaden. Hur många gånger större är det?' : `Du jämförde ${b} med ${a}. Men är det av lika många?`], [b * fak - a, 'Det är skillnaden. Hur många gånger större är det?']] }); },

  /* Spår 3 */
  baklanges(){ const h = pick(RHAND); let f, p, v; do { f = pick([4,5,8,10,12,15,20,25,30,40]); p = pick([10,20,25,30,40,60]); v = f * (100 - p) / 100; } while (!Number.isInteger(v * 10) || v === f);
    return numQ({ instr:'Svara per 1 000, bara talet.', prompt:`Risken ${h.risk} har minskat med ${p} %. Nu är den ${fmt(v)} per 1 000. Hur stor var den före minskningen, per 1 000?`, answer:f,
      hints:['Vilket värde räknas procenten av, det gamla eller det nya?', `Det nya värdet är ${100 - p} % av det gamla. Räkna ${fmt(v)} : ${fmt((100 - p) / 100)}.`],
      solution:`${100 - p} % av det gamla värdet är ${fmt(v)}. ${fmt(v)} : ${fmt((100 - p) / 100)} = ${f} per 1 000. Kontroll: ${fmt((100 - p) / 100)} · ${f} = ${fmt(v)}.`,
      wrongs:[[v * (100 + p) / 100, `Du lade till ${p} % av det nya värdet. Vilket värde räknades procenten av?`], [v * (100 - p) / 100, 'Då blir det ännu mindre. Var risken större eller mindre förut?']] }); },
  badaGar(){ const [s1, s2] = pick([['bussen kommer i tid','det är ledigt i cykelstallet'],['paketet kommer i tid','grannen är hemma och kan ta emot det'],['det blir uppehåll på lördagen','det blir uppehåll på söndagen']]), a = 10 * rnd(5,9), b = 10 * rnd(5,9), ans = a * b / 100;
    return numQ({ instr:'Skriv svaret i procent, bara talet.', prompt:`Chansen att ${s1} är ${a} %. Chansen att ${s2} är ${b} %. Räkna med att händelserna inte påverkar varandra. Hur stor är chansen att båda händer?`, answer:ans,
      hints:['Blir chansen att båda händer större eller mindre än chansen för en av dem?', `Räkna ${fmt(a / 100)} · ${fmt(b / 100)}.`],
      solution:`${fmt(a / 100)} · ${fmt(b / 100)} = ${fmt(ans / 100)} = ${fmt(ans)} %.`,
      wrongs:[[a + b, 'En chans kan inte vara mer än 100 %. Hur räknar du ut att båda händer?'], [(a + b) / 2, 'Det är medelvärdet. Kan chansen att båda händer vara större än chansen för en av dem?'], [100 - ans, 'Det är risken att minst en av dem inte händer. Hur stor är chansen att båda händer?'], [ans / 100, `${fmt(ans / 100)} är rätt som decimaltal. Hur skriver du det i procent?`]] }); },
  minstEn(){ const [e, n, vad] = pick([['ett paket','två paket','kommer fram för sent'],['en lampa','två lampor','slutar lysa det första året'],['ett frö','två frön','inte gror']]), p = pick([10,20,30,40,50]), q = 100 - p, ans = 100 - q * q / 100;
    return numQ({ instr:'Skriv svaret i procent, bara talet.', prompt:`Risken att ${e} ${vad} är ${p} %. Du har ${n}, och de påverkar inte varandra. Hur stor är risken att minst ${e.startsWith('en') ? 'en' : 'ett'} av de två ${vad}?`, answer:ans,
      hints:['Vad är motsatsen till minst en? Är den enklare att räkna ut?', `Chansen att det går bra båda gångerna är ${fmt(q / 100)} · ${fmt(q / 100)} = ${fmt(q * q / 10000)}. Vad är kvar till 1?`],
      solution:`Går bra båda gångerna: ${fmt(q / 100)} · ${fmt(q / 100)} = ${fmt(q * q / 10000)}. Minst en: 1 − ${fmt(q * q / 10000)} = ${fmt(ans / 100)} = ${fmt(ans)} %.`,
      wrongs:[[2 * p, `Då räknas fallet när det händer båda gångerna två gånger. Hur stor är chansen att det inte händer någon gång?`], [p * p / 100, 'Det är risken att det händer båda gångerna. Vad betyder minst en?'], [q * q / 100, 'Det är chansen att det går bra båda gångerna. Vad är kvar till 100 %?']] }); },
  rubrik(){ const a = rnd(1,4), N = pick([20000,50000,100000]), g = 3, f = pick([
      [`En nyhet säger: ”Tre gånger så vanligt att vykort försvinner!” Risken har gått från ${a} till ${a * g} av ${numSp(N)}. Vad stämmer bäst?`, 'Nyheten är sann, men det är fortfarande mycket ovanligt', ['Nyheten är falsk','De flesta vykort försvinner nu','Risken har ökat med 300 procentenheter'], `${a * g} är ${g} gånger så mycket som ${a}. Men ${a * g} av ${numSp(N)} är bara ${fmt(a * g / N * 100)} %.`],
      ['På en fröpåse står det: ”Våra frön gror 20 % oftare!” Vad behöver du veta först för att bedöma siffran?', 'Hur ofta andra frön gror', ['Vilken färg blommorna får','Hur stor påsen är','Hur många som har köpt påsen'], '20 % oftare än vad? Man behöver veta startvärdet, och helst vem som har räknat och när.'],
      ['Under ett år var 95 % av ett bussbolags turer i tid. Vad säger siffran om din buss i morgon?', 'Den är troligen i tid, men det är inte säkert', ['Den är säkert i tid','Den blir 5 % försenad','Siffran säger att var femte buss är sen'], 'Statistiken gäller många turer. Den säger vad som är sannolikt, men lovar ingenting om en enda tur.'],
      [`Stad A hade 60 borttappade nycklar till hittegodset och stad B hade 30. Stad A har 40 000 invånare och stad B har 10 000. Vad stämmer?`, 'Antalet är störst i A, men andelen är störst i B', ['Både antalet och andelen är störst i A','Andelen är lika stor i båda','Man kan bara jämföra antalet'], 'A: 60 : 40 000 = 0,0015. B: 30 : 10 000 = 0,003. Räknat per invånare är det dubbelt så många i B.']]);
    return choiceQ({ instr:'Välj det svar som stämmer bäst.', prompt:f[0], options:[f[1], ...f[2]], answer:f[1],
      hints:['Vad säger siffran, och vad säger den inte? Jämfört med vad?', 'Skilj på hur stor en ändring är och hur stor risken är. Skilj också på antal och andel.'],
      solution:`${f[1]}. ${f[3]}`, diagnose: () => 'Inte riktigt. Titta på siffrorna i texten igen. Hur många gäller det, och av hur många?' }); }
};

omrade({
  arskurs:9, amne:'matematik', omrade:'sannolikhet-och-statistik', namn:'Sannolikhet och statistik',
  vadKanDu:[
    { del:'matematik-ak9-spridning', spar:1, uppgift:S.variationsbredd },
    { del:'matematik-ak9-simulera-slumpen', spar:1, uppgift:R.relFrekvens },
    { del:'matematik-ak9-risk-och-chans', spar:1, uppgift:RC.tillProcent },
    { del:'matematik-ak9-spridning', spar:2, uppgift:S.kvartilavstand },
    { del:'matematik-ak9-simulera-slumpen', spar:2, uppgift:R.tvaTarningar },
    { del:'matematik-ak9-risk-och-chans', spar:2, uppgift:RC.procentenheter },
    { del:'matematik-ak9-spridning', spar:3, uppgift:S.laggTill },
    { del:'matematik-ak9-simulera-slumpen', spar:3, uppgift:R.komplement }
  ],
  delar:{
    'matematik-ak9-spridning':{
      titel:'Spridningsmått',
      forklaring:[
        'Ett lägesmått som [[median]]en räcker inte alltid. Två datamängder kan ha samma median men vara olika utspridda. Då behövs ett [[spridningsmått]].',
        '[[Variationsbredd]]en är största värdet minus minsta värdet. Den är enkel att räkna, men ett enda [[extremvärde]] kan göra den mycket stor.',
        'Skriv talen i ordning. Medianen delar dem i en nedre och en övre halva. Vid udda antal räknas medianen inte med i någon halva. Mitten av varje halva är den nedre och den övre [[kvartil]]en.',
        '[[Kvartilavstånd]]et är övre kvartilen minus nedre kvartilen. Det visar spridningen i mittenhälften och påverkas knappt av ett extremvärde. Ett [[lådagram]] visar alla måtten i en bild.'
      ],
      exempel:{ titel:'Exempel: 7, 4, 9, 12, 6, 8, 10, 5, 9, 11 °C', steg:['I ordning: 4, 5, 6, 7, 8, 9, 9, 10, 11, 12.','Variationsbredd: 12 − 4 = 8 °C.','Medianen: (8 + 9) : 2 = 8,5. Nedre halvan är 4, 5, 6, 7, 8 och övre halvan 9, 9, 10, 11, 12.','Nedre kvartil 6 och övre kvartil 10. Kvartilavstånd: 10 − 6 = 4 °C.'] },
      ord:{
        'median':'Talet i mitten när värdena står i ordning.',
        'spridningsmått':'Ett mått som visar hur utspridda värdena är.',
        'variationsbredd':'Största värdet minus minsta värdet.',
        'extremvärde':'Ett värde som är mycket större eller mindre än de andra.',
        'kvartil':'Mitten av den nedre eller den övre halvan av värdena.',
        'kvartilavstånd':'Övre kvartilen minus nedre kvartilen. Spridningen i mittenhälften.',
        'lådagram':'En bild med en låda från nedre till övre kvartil, ett streck för medianen och linjer ut till minsta och största värde.'
      },
      antal:8,
      spar:{
        1:[S.variationsbredd, S.kvartilSorterad, S.vilketMatt, S.jamforSpridning],
        2:[S.kvartilavstand, S.kvartilUdda, S.extremvarde, S.lasLadagram],
        3:[S.saknatVarde, S.laggTill, S.jamforLadagram, S.hittaFelet]
      },
      skriv:{
        uppgift:'Väntetid i minuter vid två kaféer. Kafé Lind: 3, 4, 4, 5, 5, 6, 8. Kafé Ek: 1, 2, 3, 5, 8, 10, 12. Båda har medianen 5 minuter. Du har en kort rast. Vilket kafé väljer du? Motivera med variationsbredd och kvartilavstånd.',
        checklista:['Har du räknat variationsbredden för båda kaféerna?','Har du räknat kvartilerna och kvartilavståndet?','Har du förklarat vad måtten säger om väntetiden?','Har du skrivit vilket kafé du väljer och varför?'],
        exempel:'Du kan börja så här: ”Båda kaféerna har medianen 5 minuter, men …”',
        modell:{
          1:'Kafé Lind har variationsbredden 8 − 3 = 5 minuter. Kafé Ek har 12 − 1 = 11 minuter. Vid Kafé Lind ligger väntetiderna närmare varandra. Jag väljer Kafé Lind, för där vet jag bättre hur länge jag får vänta.',
          2:'Båda kaféerna har medianen 5 minuter, så ett typiskt värde är lika. Men spridningen skiljer sig. Kafé Lind: variationsbredd 8 − 3 = 5 och kvartiler 4 och 6, så kvartilavståndet är 2 minuter. Kafé Ek: variationsbredd 12 − 1 = 11 och kvartiler 2 och 10, så kvartilavståndet är 8 minuter. Jag väljer Kafé Lind, eftersom väntetiden där är mer förutsägbar när rasten är kort.',
          3:'Medianen är 5 minuter på båda ställena, så lägesmåttet hjälper inte. Spridningsmåtten gör det. Kafé Lind har variationsbredd 5 och kvartilavstånd 6 − 4 = 2 minuter. Kafé Ek har variationsbredd 11 och kvartilavstånd 10 − 2 = 8 minuter. Kvartilavståndet är bäst att jämföra, eftersom det inte styrs av ett enda extremt värde, och det visar att mittenhälften av väntetiderna vid Kafé Ek är fyra gånger så utspridd. Vid Kafé Ek kan jag ha tur och vänta 1 minut, men risken att vänta 10–12 minuter är stor. Med en kort rast väljer jag Kafé Lind. Med bara sju mätningar per kafé är slutsatsen ändå osäker.'
        }
      }
    },
    'matematik-ak9-simulera-slumpen':{
      titel:'Simulera slumpen',
      forklaring:[
        'Att [[simulera]] är att härma ett slumpförsök många gånger, till exempel med tärningar, mynt eller [[slumptal]]. Siffrorna 0–6 kan till exempel betyda träff när sannolikheten är 70 %.',
        'Den [[relativa frekvensen]] är antal gånger det hände delat med antal försök. Den är ett uppskattat värde på [[sannolikhet]]en.',
        'Ju fler försök, desto närmare den beräknade sannolikheten hamnar den relativa frekvensen oftast. Det kallas [[stora talens lag]]. Några få försök kan ge ett resultat långt från sannolikheten.',
        'Ibland är det enklare att räkna den motsatta händelsen. Minst en sexa med två tärningar är 1 − 25/36 = 11/36.'
      ],
      exempel:{ titel:'Exempel: minst en sexa med två tärningar', steg:['Simulering: 30 kast gav minst en sexa 9 gånger. Relativ frekvens: 9 : 30 = 0,3.','Beräkning: 36 utfall. 11 av dem har minst en sexa, så sannolikheten är 11/36 ≈ 0,31.','1/6 + 1/6 = 12/36 blir fel, eftersom 6 och 6 räknas två gånger.','Klassens alla kast tillsammans hamnar oftast närmare 0,31 än ett pars 30 kast.'] },
      ord:{
        'simulera':'Härma ett slumpförsök, till exempel med tärning eller slumptal, för att se vad som brukar hända.',
        'slumptal':'Tal som kommer i en ordning som inte går att förutsäga, till exempel siffrorna 0–9.',
        'relativa frekvensen':'Antal gånger det hände delat med antal försök.',
        'sannolikhet':'Hur troligt något är, från 0 (omöjligt) till 1 (säkert).',
        'stora talens lag':'Med många försök hamnar den relativa frekvensen oftast nära sannolikheten.'
      },
      antal:8,
      spar:{
        1:[R.relFrekvens, R.enTarning, R.vantatAntal, R.simuleraSiffror],
        2:[R.tvaTarningar, R.valjSimulering, R.tolkaResultat, R.vantatMotUtfall],
        3:[R.komplement, R.aterlaggning, R.simMedel, R.hittaFelet]
      }
    },
    'matematik-ak9-risk-och-chans':{
      titel:'Risk och chans',
      forklaring:[
        'En [[risk]] och en [[chans]] är båda sannolikheter. Vi säger risk om det vi inte vill ska hända och chans om det vi hoppas på.',
        'Med [[statistik]] kan man uppskatta sannolikheten: hur många gånger har det hänt, av hur många? 3 av 200 är 3 : 200 = 0,015 = 1,5 %.',
        'Gör om till samma form innan du jämför, till exempel procent eller per 1 000. Jämför andelar, inte bara antal.',
        'Från 10 % till 12 % är 2 [[procentenheter]], men risken har blivit 20 % större, eftersom 2 är 20 % av 10. Fråga alltid: hur stor var den från början?',
        'Statistik gäller många fall. Den säger vad som är sannolikt, inte vad som säkert händer i ett enda fall.'
      ],
      exempel:{ titel:'Exempel: regnar det just nu?', steg:['SMHI skriver att sannolikheten för nederbörd vid en tidpunkt som man väljer på måfå i Sverige oftast är mellan 10 och 20 %.','Tänk dig att du tittar ut vid 60 olika tidpunkter under ett år.','10 % av 60 är 6, och 20 % av 60 är 12.','Du kan räkna med nederbörd ungefär 6 till 12 av gångerna. Det kan bli fler eller färre, för det är en uppskattning.'] },
      ord:{
        'risk':'Sannolikheten för något man inte vill ska hända.',
        'chans':'Sannolikheten för något man hoppas på.',
        'statistik':'Siffror som man har samlat in och ordnat.',
        'procentenheter':'Skillnaden mellan två procenttal. Från 10 % till 12 % är 2 procentenheter.'
      },
      antal:8,
      spar:{
        1:[RC.tillProcent, RC.perTusen, RC.storst, RC.prognos],
        2:[RC.motsatt, RC.procentenheter, RC.jamfor, RC.gangerStorre],
        3:[RC.baklanges, RC.badaGar, RC.minstEn, RC.rubrik]
      }
    }
  }
});

})();
/* === SLUT: sannolikhet-och-statistik === */

/* === OMRÅDE: samband-och-forandring === */
/* === OMRÅDE: samband-och-forandring (matematik åk 9) === */
/* Delat skrivs med : som i Lektionsguidens lektioner för åk 7–9. */
(function(){

/* ---------- Hjälpfunktioner ---------- */
/* Namn som inte slutar på s, så att genitiv blir rätt */
const NAMN = ['Amira','Noah','Sara','Liam','Hiba','Omar','Maja','Leo','Nora','Adam','Lea','Mira','Yasmin','Ali','Kim','Cleo','Dani','Eli'];
const namn = () => pick(NAMN);
const st = (n, en, fler) => `${numSp(n)} ${n === 1 ? en : fler}`;
const NEG_INSTR = 'Skriv svaret som ett tal. Det kan vara negativt.';
const KR_HELA = 'Skriv svaret i kronor. Avrunda till hela kronor.';
const r2 = x => Math.round(x * 100) / 100;
const r4 = x => Math.round(x * 10000) / 10000;
/* Decimaltal med upp till fyra decimaler (fmt avrundar till tre) */
const f4 = x => String(r4(x)).replace('.', ',');
const ejHalv = x => Math.abs(Math.abs(x - Math.floor(x)) - 0.5) > 0.03;
/* Tal med mellanrum och komma, utan onödiga decimaler: 4161.6 -> 4 161,6 */
const kr = x => numSp(r2(x));
/* "=" om talet är exakt, annars "≈" */
const lik = (x, y) => near(x, y) ? '=' : '≈';
/* y = kx + m med riktigt minustecken, utan "1x" och utan "+ 0" */
const kxText = k => k === 1 ? 'x' : k === -1 ? '−x' : `${negStr(k)}x`;
const formel = (k, m) => `y = ${kxText(k)}${m > 0 ? ` + ${fmt(m)}` : m < 0 ? ` − ${fmt(-m)}` : ''}`;
/* k · x + m som uträkning, till exempel −3 · 4 + 2 */
const insatt = (k, x, m) => `${k === 1 ? negStr(x) : k === -1 ? `−${negPar(x)}` : `${negStr(k)} · ${negPar(x)}`}${m > 0 ? ` + ${fmt(m)}` : m < 0 ? ` − ${fmt(-m)}` : ''}`;
const nollSkip = () => { let k; do { k = rnd(-5, 5); } while (k === 0); return k; };

/* Tabell med rader: [['x', 0, 1, 2], ['y', 4, 7, 10]] */
function tabell(rader, aria){
  const kol = rader[0].length - 1, L = 60, W = 300, cw = (W - L - 4) / kol, h = 34;
  let t = '';
  rader.forEach((r, i) => {
    const y = 4 + i * h;
    t += `<rect x="2" y="${y}" width="${L - 2}" height="${h}" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="12" y="${y + 22}">${r[0]}</text>`;
    for (let k = 1; k <= kol; k++) {
      const x = L + (k - 1) * cw;
      t += `<rect x="${x}" y="${y}" width="${cw}" height="${h}" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="${x + cw / 2}" y="${y + 22}" text-anchor="middle">${typeof r[k] === 'number' ? negStr(r[k]) : r[k]}</text>`;
    }
  });
  return `<svg viewBox="0 0 ${W} ${rader.length * h + 8}" role="img" aria-label="${aria}">${t}</svg>`;
}
const tabellAria = (xs, ys) => `En tabell med x och y. ${xs.map((x, i) => `x = ${negStr(x)}: y = ${negStr(ys[i])}`).join(', ')}.`;

/* Koordinatsystem med x från 0 till xmax och y från 0 till ymax. Linjen ritas mellan två punkter. */
function graf({ k, m, xmax = 6, ymax, ystep = 1, ylab = 2, aria }){
  const W = 300, H = 230, L = 40, R = 286, T = 16, B = 196;
  const X = v => L + (R - L) * v / xmax, Y = v => B - (B - T) * v / ymax;
  let t = '';
  for (let v = 0; v <= xmax; v++) t += `<line x1="${X(v)}" y1="${T}" x2="${X(v)}" y2="${B}" stroke="currentColor" stroke-width="1" opacity=".8"/><text x="${X(v)}" y="${B + 18}" text-anchor="middle">${v}</text>`;
  for (let v = 0; v <= ymax; v += ystep) { t += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" stroke="currentColor" stroke-width="1" opacity=".8"/>`; if (v % ylab === 0) t += `<text x="${L - 6}" y="${Y(v) + 5}" text-anchor="end">${v}</text>`; }
  t += `<line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="currentColor" stroke-width="2"/><line x1="${L}" y1="${B}" x2="${L}" y2="${T - 4}" stroke="currentColor" stroke-width="2"/><text x="${R - 4}" y="${B - 6}" text-anchor="end">x</text><text x="${L + 8}" y="${T + 6}">y</text>`;
  /* Linjen klipps vid y = 0 och y = ymax */
  let x1 = 0, x2 = xmax;
  if (k < 0) x2 = Math.min(xmax, (0 - m) / k); else if (k > 0) x2 = Math.min(xmax, (ymax - m) / k);
  t += `<line x1="${X(x1)}" y1="${Y(k * x1 + m)}" x2="${X(x2)}" y2="${Y(k * x2 + m)}" stroke="currentColor" stroke-width="3"/>`;
  for (let v = 0; v <= xmax; v++) { const y = k * v + m; if (y >= 0 && y <= ymax) t += `<circle cx="${X(v)}" cy="${Y(y)}" r="4" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; }
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${aria}">${t}</svg>`;
}

/* ---------- Del 1: Räta linjens ekvation (matematik-ak9-rata-linjen) ---------- */
/* Saker som minskar lika mycket varje timme: [start, minskning per timme, text] */
const MINSKAR = [
  { sak:'Ett ljus', start:[16, 18, 20, 24, 30], per:[2, 3], enh:'cm', txt:(L, d) => `Ett ljus är ${L} cm långt och blir ${d} cm kortare varje timme.`, slut:'ljuset är slut', fraga:'är ljuset slut', y:'ljusets längd i cm' },
  { sak:'En mobil', start:[100], per:[4, 5, 10, 20, 25], enh:'%', txt:(L, d) => `En mobil är laddad till 100 % och batteriet minskar med ${d} procentenheter varje timme.`, slut:'batteriet är tomt', fraga:'är batteriet tomt', y:'batteriets laddning i procent' },
  { sak:'En vattendunk', start:[20, 24, 30, 36, 40], per:[2, 3, 4], enh:'liter', txt:(L, d) => `En vattendunk på ett läger innehåller ${L} liter. Varje timme tappas ${d} liter ur den.`, slut:'dunken är tom', fraga:'är dunken tom', y:'antal liter i dunken' }
];
/* Fast avgift och pris per sak. Ibland är priset per sak större än avgiften, så att svaret inte går att gissa. */
const AVGIFT = [
  { txt:(k, m) => `Ett mobilabonnemang kostar ${m} kr i månaden plus ${k} kr per GB surf.`, x:'antalet GB', en:'GB', ks:[10, 15, 20, 25], ms:[49, 79, 99, 129] },
  { txt:(k, m) => `Att bowla kostar ${k} kr per runda plus ${m} kr för skohyra.`, x:'antalet rundor', en:'runda', ks:[45, 50, 60, 70], ms:[15, 20, 25, 30] },
  { txt:(k, m) => `Att hyra en elsparkcykel kostar ${m} kr i startavgift plus ${k} kr per minut.`, x:'antalet minuter', en:'minut', ks:[2, 3, 4], ms:[10, 15, 20] },
  { txt:(k, m) => `Ett klättergym tar ${k} kr per besök och ${m} kr en gång för ett medlemskort.`, x:'antalet besök', en:'besök', ks:[90, 100, 120], ms:[50, 60, 80] }
];

const L = {
  /* Spår 1 */
  lasKM(){ let k, m; do { k = nollSkip(); m = rnd(-6, 6); } while (m === 0 || Math.abs(m) === Math.abs(k) || Math.abs(k) === 1);
    const ratt = formel(k, m), opts = [...new Set([ratt, formel(m, k), formel(-k, m), formel(k, -m), formel(-m, k)])].slice(0, 4);
    return choiceQ({ instr:'Välj den linje som stämmer.', prompt:`Vilken linje har k = ${negStr(k)} och m = ${negStr(m)}?`, options:opts, answer:ratt,
      hints:['I y = kx + m står k framför x. Vilket tal står ensamt?', `k = ${negStr(k)} ska stå framför x, och m = ${negStr(m)} ska stå ensamt, med sitt tecken.`],
      solution:`k står framför x och m står ensamt: ${ratt}.${m < 0 ? ` Ett negativt m skrivs med minustecken.` : ''}`,
      diagnose: () => 'Inte riktigt. Vilket tal står framför x i den linje du valde? Stämmer tecknen?' }); },
  /* Från gamla Elevguiden (FN.g2), nu med negativa k */
  vardeY(){ let k, m; do { k = nollSkip(); m = rnd(-6, 8); } while (m === 0 || Math.abs(k) === 1); const x = rnd(1, 6), ans = k * x + m;
    return numQ({ instr:NEG_INSTR, prompt:`En linje har ekvationen ${formel(k, m)}. Vad är y när x = ${x}?`, answer:ans,
      hints:['Byt ut x mot talet. Vad räknas först, gånger eller plus?', `${negStr(k)} · ${x} = ${negStr(k * x)}. ${m > 0 ? 'Lägg till' : 'Dra bort'} ${Math.abs(m)}.`],
      solution:`y = ${insatt(k, x, m)} = ${negStr(k * x)}${m > 0 ? ` + ${m}` : ` − ${-m}`} = ${negStr(ans)}.`,
      wrongs:[[k + x + m, `${kxText(k)} betyder ${negStr(k)} gånger x. Vad blir ${negStr(k)} · ${x}?`], [-k * x + m, `Tecknet på k följer med. Är ${negStr(k)} · ${x} positivt eller negativt?`], [k * (x + m), 'Gånger räknas före plus. Vad blir k · x först?']] }); },
  /* Från gamla Elevguiden (FN.f2 och FN.g3), nu med linjer som lutar nedåt */
  lasGraf(){ const k = pick([-3, -2, -1, 1, 2, 3]), m = k < 0 ? rnd(-k * 4, 14) : rnd(1, 6), ymax = 16, fraga = pick(['k', 'm']);
    const fig = graf({ k, m, ymax, aria:`En rät linje i ett koordinatsystem. Linjen skär y-axeln vid ${m} och går genom punkterna ${[1, 2, 3].map(x => `(${x}, ${k * x + m})`).join(', ')}.` });
    if (fraga === 'm') return numQ({ prompt:'Grafen visar en rät linje. Vad är m i linjens ekvation y = kx + m?', answer:m, figure:fig,
      hints:['m är där linjen skär y-axeln. Vad är x där?', 'Följ linjen till x = 0 och läs av y.'],
      solution:`När x = 0 är y = ${m}. Linjen skär y-axeln vid ${m}, så m = ${m}.`,
      wrongs:[[k, 'Det är lutningen, hur mycket y ändras för varje steg. Var skär linjen y-axeln?'], [-k, 'Det är hur mycket y ändras för varje steg. Var skär linjen y-axeln?']] });
    return numQ({ instr:NEG_INSTR, prompt:'Grafen visar en rät linje. Vad är k i linjens ekvation y = kx + m?', answer:k, figure:fig,
      hints:['Hur mycket ändras y när x ökar med 1? Går linjen uppåt eller nedåt?', `Vid x = 1 är y = ${k + m}. Vid x = 2 är y = ${2 * k + m}.`],
      solution:`${2 * k + m} − ${k + m} = ${negStr(k)}. y ${k > 0 ? 'ökar' : 'minskar'} med ${Math.abs(k)} för varje steg åt höger, så k = ${negStr(k)}.${k < 0 ? ' Linjen lutar nedåt, därför är k negativt.' : ''}`,
      wrongs:[[m, 'Det är där linjen skär y-axeln, alltså m. Hur mycket ändras y för varje steg?'], ...(k < 0 ? [[-k, 'Linjen lutar nedåt. Ska k då vara positivt eller negativt?']] : [])] }); },
  /* Från gamla Elevguiden (FN.f1), nu med negativa k */
  tabellK(){ let k, m; do { k = nollSkip(); m = rnd(-4, 20); } while (m === 0 || m === k || (k < 0 && m + 3 * k < -10));
    const a = rnd(0, 3), xs = [a, a + 1, a + 2, a + 3], ys = xs.map(x => k * x + m);
    return numQ({ instr:NEG_INSTR, prompt:'Tabellen visar en linjär funktion y = kx + m. Vad är k?', answer:k, figure:tabell([['x', ...xs], ['y', ...ys]], tabellAria(xs, ys)),
      hints:['Hur mycket ändras y när x ökar med 1? Blir y större eller mindre?', `Räkna ${negStr(ys[1])} − ${negPar(ys[0])}.`],
      solution:`${negStr(ys[1])} − ${negPar(ys[0])} = ${negStr(k)}. Varje gång x ökar med 1 ${k > 0 ? 'ökar' : 'minskar'} y med ${Math.abs(k)}, så k = ${negStr(k)}.`,
      wrongs:[[ys[0], `Det är y när x = ${a}. Hur mycket ändras y för varje steg?`], ...(k < 0 ? [[-k, 'y blir mindre för varje steg. Ska k vara positivt eller negativt?']] : [])] }); },

  /* Spår 2 */
  tvaPunkter(){ let k, x1, dx, m; do { k = nollSkip(); x1 = rnd(0, 4); dx = rnd(2, 4); m = rnd(-5, 10); } while (m === 0 || Math.abs(k) === 1 && Math.random() < .5);
    const x2 = x1 + dx, y1 = k * x1 + m, y2 = k * x2 + m, dy = y2 - y1, fraga = x1 === 0 ? 'k' : pick(['k', 'm']);
    const P = `(${x1}, ${negStr(y1)}) och (${x2}, ${negStr(y2)})`;
    if (fraga === 'k') return numQ({ instr:NEG_INSTR, prompt:`En rät linje går genom punkterna ${P}. Vad är k?`, answer:k,
      hints:['k är ändringen i y delat med ändringen i x. Hur mycket ändras x och y mellan punkterna?', `Ändringen i y: ${negStr(y2)} − ${negPar(y1)} = ${negStr(dy)}. Ändringen i x: ${x2} − ${x1} = ${dx}.`],
      solution:`k = (${negStr(y2)} − ${negPar(y1)}) : (${x2} − ${x1}) = ${negStr(dy)} : ${dx} = ${negStr(k)}.`,
      wrongs:[[dy, `${negStr(dy)} är ändringen i y. Hur många steg i x är det på?`], ...(dy % 1 === 0 && dx % Math.abs(dy) === 0 ? [[dx / dy, 'Du delade ändringen i x med ändringen i y. Vilken ska stå först?']] : []), [-k, 'Kontrollera tecknet. Ökar eller minskar y när x ökar?']] });
    return numQ({ instr:NEG_INSTR, prompt:`En rät linje går genom punkterna ${P}. Vad är m, alltså där linjen skär y-axeln?`, answer:m,
      hints:['Räkna först k: ändringen i y delat med ändringen i x. Gå sedan baklänges till x = 0.', `k = ${negStr(dy)} : ${dx} = ${negStr(k)}. Från x = ${x1} till x = 0 är det ${x1} steg bakåt: ${negStr(y1)} − ${negPar(k * x1)}.`],
      solution:`k = ${negStr(dy)} : ${dx} = ${negStr(k)}. Sätt in (${x1}, ${negStr(y1)}): ${negStr(y1)} = ${negStr(k)} · ${x1} + m, så m = ${negStr(y1)} − ${negPar(k * x1)} = ${negStr(m)}. Ekvationen är ${formel(k, m)}.`,
      wrongs:[[y1, `Det är y när x = ${x1}. Vad är y när x = 0?`], [k, 'Det är k, lutningen. Vad är y när x = 0?'], [y1 + k * x1, `Gick du åt rätt håll? När x minskar med 1 ändras y med −k. Vad blir det på ${x1} steg?`]] }); },
  /* Från gamla Elevguiden (FN.f3), nu med negativa k */
  formelTabell(){ let k, m; do { k = nollSkip(); m = rnd(-5, 12); } while (m === 0 || Math.abs(m) === Math.abs(k) || Math.abs(k) === 1 || m + 3 * k === 0);
    const xs = [0, 1, 2, 3], ys = xs.map(x => k * x + m), ratt = formel(k, m);
    const opts = [...new Set([ratt, formel(m, k), formel(-k, m), formel(k, m + k)])];
    return choiceQ({ instr:'Välj den ekvation som passar tabellen.', prompt:'Vilken ekvation beskriver linjen i tabellen?', figure:tabell([['x', ...xs], ['y', ...ys]], tabellAria(xs, ys)), options:opts, answer:ratt,
      hints:['Vad är y när x = 0? Hur mycket ändras y för varje steg?', `När x = 0 är y = ${negStr(m)}, så m = ${negStr(m)}. y ändras med ${negStr(k)} för varje steg, så k = ${negStr(k)}.`],
      solution:`k = ${negStr(k)} och m = ${negStr(m)}, så ekvationen är ${ratt}. Kontroll: x = 3 ger ${insatt(k, 3, m)} = ${negStr(ys[3])}.`,
      diagnose: () => `Pröva ekvationen du valde med x = 0 och x = 1. Blir det ${negStr(ys[0])} och ${negStr(ys[1])}?` }); },
  minskar(){ const c = pick(MINSKAR); let Lv, d; do { Lv = pick(c.start); d = pick(c.per); } while (Lv % d !== 0 || Lv / d < 3);
    const tid = Lv / d, fraga = pick(['k', 'tid']);
    if (fraga === 'k') return numQ({ instr:NEG_INSTR, prompt:`${c.txt(Lv, d)} Sambandet skrivs y = kx + m, där x är antalet timmar och y är ${c.y}. Vad är k?`, answer:-d,
      hints:['k är hur mycket y ändras varje timme. Blir y större eller mindre?', `y minskar med ${d} varje timme. Vilket tecken får k då?`],
      solution:`y minskar med ${d} varje timme, så k = −${d}. m = ${Lv} är värdet från början. Ekvationen är ${formel(-d, Lv)}. Ett negativt k betyder att linjen lutar nedåt.`,
      wrongs:[[d, `${cap(c.sak.toLowerCase())} minskar. Ska k då vara positivt eller negativt?`], [Lv, 'Det är värdet från början, alltså m. Hur mycket ändras y varje timme?']] });
    return numQ({ instr:'Skriv svaret i timmar, bara talet.', prompt:`${c.txt(Lv, d)} Efter hur många timmar ${c.fraga}?`, answer:tid,
      hints:[`Skriv ekvationen: ${formel(-d, Lv)}. Vad är y när ${c.slut}?`, `Lös ${Lv} − ${d}x = 0, alltså ${d}x = ${Lv}.`],
      solution:`${formel(-d, Lv)}. När ${c.slut} är y = 0: ${Lv} − ${d}x = 0 ger x = ${Lv} : ${d} = ${tid} timmar.`,
      wrongs:[[Lv - d, `Det är vad som finns kvar efter en timme. När är y = 0?`], [Lv * d, `Du multiplicerade. Hur många gånger ryms ${d} i ${Lv}?`]] }); },
  /* Från gamla Elevguiden (FN.u1), nu med andra sammanhang */
  avgift(){ const c = pick(AVGIFT), k = pick(c.ks), m = pick(c.ms), ratt = `y = ${k}x + ${m}`;
    const opts = [ratt, `y = ${m}x + ${k}`, `y = ${k + m}x`, `y = ${k}x`];
    return choiceQ({ instr:'Välj den ekvation som stämmer.', prompt:`${c.txt(k, m)} Vilken ekvation ger kostnaden y kr, där x är ${c.x}?`, options:opts, answer:ratt,
      hints:['Vilken del av kostnaden ändras med x, och vilken betalar du bara en gång?', `Det som betalas för varje ${c.en} står framför x. Det fasta beloppet står ensamt.`],
      solution:`Du betalar ${k} kr för varje, alltså ${k}x. ${m} kr betalar du en gång. Ekvationen är ${ratt}. Här är k = ${k} och m = ${m}.`,
      diagnose: raw => raw === `y = ${k + m}x` ? `Då betalar du ${m} kr för varje gång. Betalas ${m} kr bara en gång?` : raw === `y = ${k}x` ? `Var finns de ${m} kronorna som bara betalas en gång?` : 'Inte riktigt. Vilket tal ska gångras med x? Det som betalas för varje, eller det som betalas en gång?' }); },

  /* Spår 3 */
  parallell(){ let k, m, c; do { k = nollSkip(); m = rnd(-5, 8); c = rnd(-4, 9); } while (m === 0 || c === 0 || c === m || Math.abs(k) === 1 || c === k || Math.abs(c - k) === Math.abs(k) || c - k === 0 || c - k === m);
    const typ = pick(['y', 'punkt']), mR = typ === 'y' ? c : c - k, ratt = formel(k, mR);
    const opts = [...new Set([ratt, formel(-k, mR), formel(k, typ === 'y' ? c - k : c), formel(mR === 0 ? 1 : mR, k)])].filter(o => o !== formel(k, m)).slice(0, 4);
    const punkt = typ === 'y' ? `(0, ${negStr(c)})` : `(1, ${negStr(c)})`;
    return choiceQ({ instr:'Välj den linje som stämmer.', prompt:`Vilken linje är parallell med ${formel(k, m)} och går genom punkten ${punkt}?`, options:opts, answer:ratt,
      hints:['Parallella linjer har samma lutning. Vilket tal ska stå framför x?', typ === 'y' ? `k = ${negStr(k)}. Punkten ligger på y-axeln, så m = ${negStr(c)}.` : `k = ${negStr(k)}. Sätt in x = 1 och y = ${negStr(c)}: ${negStr(c)} = ${negStr(k)} · 1 + m. Vad blir m?`],
      solution:typ === 'y' ? `Parallell linje: samma k = ${negStr(k)}. Punkten (0, ${negStr(c)}) ligger på y-axeln, så m = ${negStr(c)}. Linjen är ${ratt}.`
        : `Parallell linje: samma k = ${negStr(k)}. ${negStr(c)} = ${negStr(k)} · 1 + m ger m = ${negStr(c)} − ${negPar(k)} = ${negStr(c - k)}. Linjen är ${ratt}. Kontroll: x = 1 ger ${insatt(k, 1, c - k)} = ${negStr(c)}.`,
      diagnose: () => 'Inte riktigt. Har linjen du valde samma k, och ligger punkten på linjen när du sätter in den?' }); },
  punktLangre(){ let k, x1, dx, m; do { k = nollSkip(); x1 = rnd(1, 4); dx = rnd(2, 4); m = rnd(-6, 10); } while (m === 0 || Math.abs(k) === 1);
    const x2 = x1 + dx, y1 = k * x1 + m, y2 = k * x2 + m, X = x2 + rnd(3, 8), ans = k * X + m;
    return numQ({ instr:NEG_INSTR, prompt:`En rät linje går genom (${x1}, ${negStr(y1)}) och (${x2}, ${negStr(y2)}). Vad är y när x = ${X}?`, answer:ans,
      hints:['Bestäm först k och m. Hur mycket ändras y för varje steg i x?', `k = (${negStr(y2)} − ${negPar(y1)}) : ${dx} = ${negStr(k)}. Bestäm m och sätt in x = ${X}.`],
      solution:`k = ${negStr(y2 - y1)} : ${dx} = ${negStr(k)}. m = ${negStr(y1)} − ${negPar(k * x1)} = ${negStr(m)}, så ${formel(k, m)}. y = ${insatt(k, X, m)} = ${negStr(ans)}.`,
      wrongs:[[k * X, 'Du glömde m. Var skär linjen y-axeln?'], [y2 + (y2 - y1) * (X - x2), `Hur mycket ändras y för varje steg i x, inte för ${dx} steg?`]] }); },
  skarning(){ let k1, k2, xs, m1, m2; do { k1 = rnd(1, 4); k2 = pick([-3, -2, -1, 1, 2]); xs = rnd(1, 6); m1 = rnd(-3, 6); m2 = k1 * xs + m1 - k2 * xs; } while (k1 === k2 || m1 === 0 || m2 === 0 || m2 === m1 || Math.abs(m2) > 25);
    const ys = k1 * xs + m1, fraga = pick(['x', 'y']);
    return numQ({ instr:NEG_INSTR, prompt:`Linjerna ${formel(k1, m1)} och ${formel(k2, m2)} skär varandra. Vad är ${fraga}-koordinaten för skärningspunkten?`, answer:fraga === 'x' ? xs : ys,
      hints:['I skärningspunkten har båda linjerna samma y. Vilken ekvation får du då?', `${kxText(k1)}${m1 > 0 ? ' + ' + m1 : ' − ' + (-m1)} = ${kxText(k2)}${m2 > 0 ? ' + ' + m2 : ' − ' + (-m2)}. Samla x på ena sidan.`],
      solution:`${kxText(k1)}${m1 > 0 ? ' + ' + m1 : ' − ' + (-m1)} = ${kxText(k2)}${m2 > 0 ? ' + ' + m2 : ' − ' + (-m2)} ger ${kxText(k1 - k2)} = ${negStr(m2 - m1)}${k1 - k2 === 1 ? '' : `, alltså x = ${xs}`}. y = ${insatt(k1, xs, m1)} = ${negStr(ys)}. Skärningspunkten är (${xs}, ${negStr(ys)}).`,
      wrongs:fraga === 'x' ? [[ys, 'Det är y-koordinaten. Vad är x?'], [m2 - m1, `Det är ${negStr(k1 - k2)}x. Vad blir x?`]] : [[xs, 'Det är x-koordinaten. Sätt in den i en av ekvationerna. Vad blir y?']] }); },
  /* Från gamla Elevguiden (FN.u2), nu med två kända kostnader */
  tvaKostnader(){ const c = pick(AVGIFT), k = pick(c.ks), m = pick(c.ms); let a, b; do { a = rnd(2, 6); b = a + rnd(2, 5); } while (false);
    const Pa = k * a + m, Pb = k * b + m, N = namn(), fraga = pick(['m', 'x']), ord = c.x.replace('antalet ', '');
    if (fraga === 'm') return numQ({ instr:'Skriv svaret i kronor, bara talet.', prompt:`Kostnaden följer y = kx + m, där x är ${c.x}. ${N} betalade ${Pa} kr för ${a} ${ord} och ${Pb} kr för ${b} ${ord}. Hur stor är den fasta kostnaden m?`, answer:m,
      hints:[`Hur mycket kostar ${b - a} ${ord} till? Vad blir priset för en?`, `k = (${Pb} − ${Pa}) : (${b} − ${a}) = ${k}. Dra bort ${a} · ${k} från ${Pa}.`],
      solution:`k = (${Pb} − ${Pa}) : (${b} − ${a}) = ${Pb - Pa} : ${b - a} = ${k} kr. m = ${Pa} − ${a} · ${k} = ${Pa} − ${k * a} = ${m} kr. Ekvationen är y = ${k}x + ${m}.`,
      wrongs:[[k, 'Det är priset för en, alltså k. Vad blir kvar av kostnaden när du drar bort det som beror på x?'], [Pb - Pa, `Det är vad ${b - a} ${ord} till kostar. Vad kostar en, och vad är den fasta delen?`], [Math.round(Pa / a * 100) / 100, 'Du delade hela kostnaden med antalet. Men en del betalas bara en gång. Hur stor är den?']] });
    const X = b + rnd(2, 6), P = k * X + m;
    return numQ({ instr:`Skriv svaret som ett tal (${c.x}).`, prompt:`Kostnaden följer y = kx + m, där x är ${c.x}. ${N} betalade ${Pa} kr för ${a} ${ord} och ${Pb} kr för ${b} ${ord}. Hur många ${ord} får ${N} för ${P} kr?`, answer:X,
      hints:['Bestäm först k och m med de två kostnaderna.', `k = ${k} och m = ${m}. Lös ${k}x + ${m} = ${P}.`],
      solution:`k = ${Pb - Pa} : ${b - a} = ${k}, m = ${Pa} − ${a} · ${k} = ${m}. ${k}x + ${m} = ${P} ger ${k}x = ${P - m} och x = ${X}.`,
      wrongs:[[Math.round(P / k * 100) / 100, `Du glömde den fasta kostnaden ${m} kr. Vad blir kvar när du drar bort den?`], [P - m, `${P - m} är ${k}x. Vad blir x?`]] }); }
};

/* ---------- Del 2: Ränta och lån (matematik-ak9-ranta-och-lan) ---------- */
const SPAR = ['ett sparkonto', 'ett sparkonto för en ny cykel', 'ett sparkonto för en resa', 'ett sparkonto för en mobil'];
const pctText = p => `${fmt(p)} %`;

const RL = {
  /* Spår 1 */
  rantaEttAr(){ const B = pick([2000, 4000, 5000, 8000, 10000, 12000, 15000, 20000, 25000]), p = pick([1, 1.5, 2, 2.5, 3, 4, 5]), ans = B * p / 100, N = namn(), lan = Math.random() < .4;
    const prompt = lan ? `${N} lånar ${numSp(B)} kr till en elcykel. Räntan är ${pctText(p)} per år. Hur mycket blir räntan för ett år?` : `${N} har ${numSp(B)} kr på ${pick(SPAR)} med ${pctText(p)} ränta per år. Hur mycket ränta får ${N} efter ett år?`;
    return numQ({ instr:'Skriv svaret i kronor, bara talet.', prompt, answer:ans,
      hints:['Räntan för ett år är belopp gånger räntesats. Hur skriver du räntesatsen som decimaltal?', `${pctText(p)} = ${fmt(p / 100)}. Räkna ${numSp(B)} · ${fmt(p / 100)}.`],
      solution:`${pctText(p)} = ${fmt(p / 100)}. ${numSp(B)} · ${fmt(p / 100)} = ${kr(ans)} kr.`,
      wrongs:[[B * p, `Du räknade med ${fmt(p)} i stället för ${pctText(p)}. Hur skriver du ${pctText(p)} som decimaltal?`], [B + ans, 'Det är beloppet plus räntan. Hur mycket är bara räntan?'], [B * p / 10, `${pctText(p)} är ${fmt(p)} ${p === 1 ? 'hundradel' : 'hundradelar'}, inte tiondelar. Vad blir ${pctText(p)} som decimaltal?`]] }); },
  /* Snabblån: vad det kostar (Mustafas svar på fråga 16). Avgift per månad och 18 % ränta; hela kostnaden är alltid lägre än lånet. */
  snabbKostnad(){ const [Lv, F] = pick([[2000, 40], [2000, 50], [3000, 40], [4000, 50], [4000, 55], [5000, 55]]), R = Lv * 0.18, ans = 12 * F + Math.round(R);
    return numQ({ instr:'Skriv svaret i kronor, bara talet.', prompt:`Ett snabblån på ${numSp(Lv)} kr har en avgift på ${F} kr i månaden. Räntan är ${numSp(Math.round(R))} kr för ett år. Hur mycket kostar lånet under ett år, utöver de ${numSp(Lv)} kronorna?`, answer:ans,
      hints:['Avgiften betalas varje månad. Hur många gånger blir det på ett år?', `Avgifterna är 12 · ${F} kr. Lägg sedan till räntan.`],
      solution:`Avgifter: 12 · ${F} = ${numSp(12 * F)} kr. Med räntan: ${numSp(12 * F)} + ${numSp(Math.round(R))} = ${numSp(ans)} kr. Dessutom ska de ${numSp(Lv)} kronorna betalas tillbaka.`,
      wrongs:[[F + Math.round(R), 'Du räknade med avgiften för en enda månad. Hur många månader har ett år?'], [12 * F, 'Det är avgifterna. Vad mer kostar lånet?'], [Lv + ans, `Det är allt som ska betalas, även de ${numSp(Lv)} kronorna. Hur mycket är bara kostnaden?`]] }); },
  snabbAr(){ const [Lv, F] = pick([[2000, 40], [2000, 50], [3000, 40], [4000, 50], [4000, 55], [5000, 55], [6000, 45]]), p = pick([18, 20]), R = Lv * p / 100, ans = 12 * F + R;
    return numQ({ instr:'Skriv svaret i kronor, bara talet.', prompt:`Ett snabblån på ${numSp(Lv)} kr har ${p} % ränta per år och en avgift på ${F} kr i månaden. Hela lånet betalas tillbaka efter ett år. Hur mycket kostar lånet, utöver de ${numSp(Lv)} kronorna?`, answer:ans,
      hints:['Vilka två delar består kostnaden av? Hur ofta betalas avgiften?', `Räntan är ${numSp(Lv)} · ${fmt(p / 100)}. Avgifterna är 12 · ${F}.`],
      solution:`Räntan: ${numSp(Lv)} · ${fmt(p / 100)} = ${numSp(R)} kr. Avgifterna: 12 · ${F} = ${numSp(12 * F)} kr. Totalt: ${numSp(ans)} kr. Det är ungefär ${Math.round(100 * ans / Lv)} % av lånet, mycket mer än räntan på ${p} %.`,
      wrongs:[[R + F, 'Du räknade med avgiften för en enda månad. Hur många månader har ett år?'], [R, 'Det är bara räntan. Vad kostar avgifterna på ett år?'], [12 * F, 'Det är bara avgifterna. Hur stor är räntan?'], [Lv + ans, `Det är allt som ska betalas, även de ${numSp(Lv)} kronorna. Hur mycket är bara kostnaden?`]] }); },
  snabbMotBank(){ const [Lv, F, b] = pick([[4000, 40, 5], [5000, 50, 6], [2000, 45, 5], [3000, 45, 6], [6000, 35, 5], [5000, 50, 5]]), bank = Lv * b / 100, R = Lv * 18 / 100, snabb = R + 12 * F, ans = snabb / bank;
    return numQ({ instr:'Skriv svaret som ett tal.', prompt:`Någon jämför två lån på ${numSp(Lv)} kr i ett år. Snabblånet har 18 % ränta och en avgift på ${F} kr i månaden. Banklånet har ${b} % ränta och ingen avgift. Hur många gånger så mycket kostar snabblånet som banklånet?`, answer:ans,
      hints:['Vad kostar varje lån på ett år? Glöm inte att avgiften betalas varje månad.', `Snabblånet: ${numSp(Lv)} · 0,18 + 12 · ${F}. Banklånet: ${numSp(Lv)} · ${fmt(b / 100)}.`],
      solution:`Snabblånet: ${numSp(R)} + ${numSp(12 * F)} = ${numSp(snabb)} kr. Banklånet: ${numSp(bank)} kr. ${numSp(snabb)} : ${numSp(bank)} = ${fmt(ans)}. Snabblånet kostar ${fmt(ans)} gånger så mycket, både för att räntan är högre och för att avgifterna läggs till.`,
      wrongs:[[Math.round(1800 / b) / 100, 'Du jämförde bara räntorna. Vad blir det när avgifterna är med?'], [Math.round(100 * (R + F) / bank) / 100, 'Du räknade med avgiften för en enda månad. Hur många månader har ett år?'], [snabb - bank, 'Det är skillnaden i kronor. Hur många gånger så mycket är det?']] }); },
  /* Från gamla Elevguiden (FF9.g1), nu om ränta */
  faktor(){ const p = pick([1, 1.5, 2, 2.5, 3, 4, 5, 6]), f = r4(1 + p / 100), omvand = Math.random() < .4;
    if (omvand) return numQ({ instr:'Skriv svaret i procent, bara talet.', prompt:`Pengarna på ett sparkonto multipliceras med ${fmt(f)} varje år. Hur stor är räntesatsen?`, answer:p,
      hints:['Förändringsfaktorn är 100 % plus räntan, skrivet som decimaltal. Hur mycket är mer än 1?', `${fmt(f)} = ${fmt(100 + p)} %. Hur långt är det från 100 %?`],
      solution:`${fmt(f)} = ${fmt(100 + p)} %. Räntesatsen är ${fmt(100 + p)} − 100 = ${fmt(p)} %.`,
      wrongs:[[100 + p, `${fmt(100 + p)} % är hela det nya beloppet. Hur mycket har det ökat?`], [r4(f - 1), `${f4((f - 1))} är räntan som decimaltal. Hur många procent är det?`]] });
    return numQ({ instr:'Skriv förändringsfaktorn som ett decimaltal, till exempel 1,03.', prompt:`Ett sparkonto har ${pctText(p)} ränta per år. Räntan läggs till pengarna. Vilken är förändringsfaktorn för ett år?`, answer:f,
      hints:['Efter ett år har du hela beloppet plus räntan. Hur många procent är det?', `100 % + ${pctText(p)} = ${fmt(100 + p)} %. Skriv det som decimaltal.`],
      solution:`100 % + ${pctText(p)} = ${fmt(100 + p)} % = ${fmt(f)}.`,
      wrongs:[[r4(p / 100), `${f4((p / 100))} är bara räntan. Förändringsfaktorn ska också ha med hela beloppet. Vad blir 1 + ${f4((p / 100))}?`], [100 + p, `Det är procenten. Hur skriver du ${fmt(100 + p)} % som decimaltal?`], ...(p < 10 ? [[r4(1 + p / 10), `${pctText(p)} är ${fmt(p / 100)}, inte ${fmt(p / 10)}. Vad blir 1 + ${fmt(p / 100)}?`]] : [])] }); },
  /* Från gamla Elevguiden (FF9.f1), nu som sparande med ränta på ränta i två år */
  sparaTvaAr(){ let B, p, v; do { B = 500 * rnd(4, 30); p = pick([1, 2, 3, 4, 5]); v = B * (1 + p / 100) ** 2; } while (!ejHalv(v) || near(v, Math.round(v)) && Math.random() < .5);
    const f = 1 + p / 100, ett = r2(B * f), ans = Math.round(v), N = namn();
    return numQ({ instr:KR_HELA, prompt:`${N} sätter in ${numSp(B)} kr på ${pick(SPAR)} med ${p} % ränta per år. Räntan läggs till varje år. Hur mycket finns på kontot efter 2 år?`, answer:ans,
      hints:['Vilken förändringsfaktor hör till räntan? Hur många gånger ska du multiplicera med den?', `Faktorn är ${fmt(f)}. Räkna ${numSp(B)} · ${fmt(f)} · ${fmt(f)}.`],
      solution:`Förändringsfaktorn är ${fmt(f)}. Efter 1 år: ${numSp(B)} · ${fmt(f)} = ${kr(ett)} kr. Efter 2 år: ${kr(ett)} · ${fmt(f)} ${lik(r2(v), v)} ${kr(v)} ${near(v, ans) ? '' : `≈ ${numSp(ans)} `}kr. Det andra året får ${N} ränta på räntan.`,
      wrongs:[[Math.round(B * (1 + 2 * p / 100)), `Då har du räknat ${p} % på ${numSp(B)} kr båda åren. Det andra året räknas räntan på det nya beloppet. Vad blir ${kr(ett)} · ${fmt(f)}?`], [Math.round(ett), 'Det är beloppet efter ett år. Hur blir det efter nästa år?']] }); },
  tvaLan(){ const Lv = pick([10000, 20000, 30000, 40000]), ra = pick([5, 6, 7, 8]), rb = ra - pick([1, 2]), diff = Lv * (ra - rb) / 100, mal = pick(['A', 'B', 'lika']);
    const F = mal === 'lika' ? diff : mal === 'B' ? diff - pick([50, 100, 150].filter(x => diff - x >= 50)) : diff + pick([50, 100, 200]);
    const kA = Lv * ra / 100, kB = Lv * rb / 100 + F, ans = { A:'Lån A kostar minst', B:'Lån B kostar minst', lika:'De kostar lika mycket' }[mal];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Noah vill låna ${numSp(Lv)} kr i ett år till en moped. Lån A har ${ra} % ränta och ingen avgift. Lån B har ${rb} % ränta och ${numSp(F)} kr i avgift. Vilket lån kostar minst?`,
      options:['Lån A kostar minst', 'Lån B kostar minst', 'De kostar lika mycket'], answer:ans,
      hints:['Vad kostar varje lån? Räkna räntan och lägg till avgiften.', `Lån A: ${numSp(Lv)} · ${fmt(ra / 100)}. Lån B: ${numSp(Lv)} · ${fmt(rb / 100)} + ${numSp(F)}.`],
      solution:`Lån A: ${numSp(Lv)} · ${fmt(ra / 100)} = ${numSp(kA)} kr. Lån B: ${numSp(Lv * rb / 100)} + ${numSp(F)} = ${numSp(kB)} kr. ${{ A:'Lån A kostar minst, fast räntan är högre. Avgiften gör lån B dyrare.', B:'Lån B kostar minst, trots avgiften.', lika:'De kostar lika mycket.' }[mal]}`,
      diagnose: () => 'Inte riktigt. Den lägsta räntan behöver inte ge det billigaste lånet. Vad kostar varje lån med avgiften?' }); },

  /* Spår 2 */
  /* Från gamla Elevguiden (FF9.u1) */
  rantaPaRanta(){ let N, p, y, v; do { N = pick([5000, 8000, 10000, 15000, 20000]); p = pick([2, 3, 4, 5]); y = pick([3, 4, 5]); v = N * (1 + p / 100) ** y; } while (!ejHalv(v));
    const f = 1 + p / 100, ans = Math.round(v), lin = N * (1 + y * p / 100);
    return numQ({ instr:'Avrunda till hela kronor. Du får använda miniräknare.', prompt:`Du sätter in ${numSp(N)} kr på ett sparkonto med ${p} % ränta per år. Räntan läggs till varje år. Hur mycket finns på kontot efter ${y} år?`, answer:ans,
      hints:[`Förändringsfaktorn är ${fmt(f)}. Hur många gånger ska du multiplicera med den?`, `Räkna ${numSp(N)} · ${fmt(f)}${supStr(y)}, alltså ${numSp(N)} · ${Array(y).fill(fmt(f)).join(' · ')}.`],
      solution:`${numSp(N)} · ${fmt(f)}${supStr(y)} ≈ ${numSp(ans)} kr. Räntan blir ${numSp(ans - N)} kr, mer än ${y} · ${numSp(N * p / 100)} = ${numSp(y * N * p / 100)} kr, eftersom det blir ränta på ränta.`,
      wrongs:[[lin, `Du räknade ${p} % av ${numSp(N)} kr varje år. Med ränta på ränta räknas räntan på det nya beloppet. Vad blir ${numSp(N)} · ${fmt(f)}${supStr(y)}?`], [Math.round(N * f), 'Det är beloppet efter ett år. Hur många år frågar uppgiften om?'], [ans - N, 'Det är räntan. Hur mycket finns det på kontot?']] }); },
  amortering(){ const a = pick([4000, 5000, 6000, 10000]), n = pick([2, 3, 4]), r = pick([3, 4, 5, 6]), Lv = a * n, rantor = Array.from({ length:n }, (_, i) => (Lv - i * a) * r / 100), tot = rantor.reduce((x, y) => x + y, 0);
    return numQ({ instr:'Skriv svaret i kronor, bara talet.', prompt:`Ett lån på ${numSp(Lv)} kr till en moped betalas tillbaka med ${numSp(a)} kr i slutet av varje år, i ${n} år. Det kallas amortering. Räntan är ${r} % per år och räknas på skulden vid årets början. Hur mycket ränta betalas totalt?`, answer:tot,
      hints:['Skulden blir mindre varje år. Räkna räntan år för år. Vad är skulden vid början av år 2?', `År 1: ${numSp(Lv)} · ${fmt(r / 100)} = ${numSp(rantor[0])} kr. År 2: ${numSp(Lv - a)} · ${fmt(r / 100)} = ${numSp(rantor[1])} kr.`],
      solution:`${rantor.map((x, i) => `År ${i + 1}: ${numSp(Lv - i * a)} · ${fmt(r / 100)} = ${numSp(x)} kr`).join('. ')}. Total ränta: ${rantor.map(numSp).join(' + ')} = ${numSp(tot)} kr. Totalt betalas ${numSp(Lv + tot)} kr.`,
      wrongs:[[Lv * r / 100 * n, `Då har du räknat ränta på hela lånet varje år. Men skulden minskar med ${numSp(a)} kr varje år. Vad blir räntan år 2?`], [Lv * r / 100, 'Det är räntan för det första året. Hur blir det de andra åren?'], [Lv + tot, 'Det är allt som betalas, lånet plus räntan. Hur mycket är bara räntan?']] }); },
  vilkenRantesats(){ const B = pick([4000, 5000, 8000, 10000, 12000, 15000, 20000]), p = pick([1, 1.5, 2, 2.5, 3, 4, 5, 6]), R = B * p / 100;
    if (!Number.isInteger(R)) return RL.vilkenRantesats();
    const lan = Math.random() < .5, N = namn();
    return numQ({ instr:'Skriv svaret i procent, bara talet.', prompt:lan ? `${N} lånar ${numSp(B)} kr i ett år och betalar ${numSp(R)} kr i ränta. Hur stor är räntesatsen?` : `${N} har ${numSp(B)} kr på ett sparkonto och får ${numSp(R)} kr i ränta på ett år. Hur stor är räntesatsen?`, answer:p,
      hints:['Räntesatsen är räntan delat med beloppet. Vilket tal ska stå först?', `Räkna ${numSp(R)} : ${numSp(B)} och skriv svaret i procent.`],
      solution:`${numSp(R)} : ${numSp(B)} = ${fmt(p / 100)} = ${pctText(p)}. Kontroll: ${numSp(B)} · ${fmt(p / 100)} = ${numSp(R)} kr.`,
      wrongs:[[r4(p / 100), `${f4((p / 100))} är rätt som decimaltal. Hur många procent är det?`], [r2(B / R), 'Du delade beloppet med räntan. Vilket tal ska stå först?']] }); },
  /* Från gamla Elevguiden (FF9.f2) */
  procentenheter(){ const [a, b] = pick([[2, 3], [4, 5], [2, 5], [4, 6], [5, 6], [1, 2], [2, 2.5], [4, 5], [5, 8]]), pe = r2(b - a), pc = r2((b - a) / a * 100), enh = Math.random() < .5;
    const sak = pick(['Räntan på ett sparkonto', 'Räntan på ett billån', 'Räntan på ett studielån']), pE = `${fmt(pe)} ${pe === 1 ? 'procentenhet' : 'procentenheter'}`;
    return numQ({ instr:'Skriv svaret som ett tal.', prompt:`${sak} höjs från ${pctText(a)} till ${pctText(b)}. ${enh ? 'Hur många procentenheter är höjningen?' : 'Hur många procent är höjningen?'}`, answer:enh ? pe : pc,
      hints:enh ? ['Procentenheter är skillnaden mellan två procentsatser. Vilka två tal jämför du?', `Räkna ${fmt(b)} − ${fmt(a)}.`] : ['Procent jämför höjningen med räntan från början. Hur stor är höjningen?', `Höjningen är ${pE}. Hur många procent är ${fmt(pe)} av ${fmt(a)}? Räkna ${fmt(pe)} : ${fmt(a)}.`],
      solution:enh ? `${fmt(b)} − ${fmt(a)} = ${pE}. Räknat i procent är höjningen ${fmt(pc)} %.` : `${fmt(b)} − ${fmt(a)} = ${pE}. ${fmt(pe)} : ${fmt(a)} = ${f4((pc / 100))} = ${fmt(pc)} %.`,
      wrongs:enh ? [[pc, `Det är höjningen i procent. Procentenheter är bara skillnaden mellan ${pctText(b)} och ${pctText(a)}. Vad blir den?`]] : [[pe, `Det är höjningen i procentenheter. Hur många procent av ${fmt(a)} är ${fmt(pe)}?`], ...(near(r4(pe / a), pe) ? [] : [[r4(pe / a), `${f4((pe / a))} är rätt som decimaltal. Hur många procent är det?`]])] }); },

  /* Spår 3 */
  fordubbling(){ for (;;) {
      const p = pick([3, 4, 5, 6, 7, 9, 10, 12]), r = pick([1.5, 2]), f = 1 + p / 100; let n = 0; while (f ** n <= r) n++;
      if (f ** n / r < 1.004 || r / f ** (n - 1) < 1.004) continue;
      const N = pick([5000, 10000, 20000]), lin = Math.ceil((r - 1) * 100 / p), ord = r === 2 ? 'fördubblats' : 'ökat med hälften';
      return numQ({ instr:'Skriv antalet hela år. Du får använda miniräknare.', prompt:`${numSp(N)} kr sätts in på ett sparkonto med ${p} % ränta per år. Räntan läggs till varje år. Efter hur många hela år har pengarna för första gången ${ord}?`, answer:n,
        hints:[`${r === 2 ? 'Fördubblats' : 'Ökat med hälften'} betyder att ${fmt(f)}ⁿ ska bli större än ${fmt(r)}, där n är antalet år. Pröva med några år.`, `Pröva: ${fmt(f)}${supStr(n - 1)} ≈ ${fmt(Math.round(f ** (n - 1) * 1000) / 1000)}. Räcker det? Pröva ett år till.`],
        solution:`Efter ${n - 1} år: ${fmt(f)}${supStr(n - 1)} ≈ ${fmt(Math.round(f ** (n - 1) * 1000) / 1000)}, alltså ungefär ${numSp(Math.round(N * f ** (n - 1)))} kr. Det räcker inte. Efter ${n} år: ${fmt(f)}${supStr(n)} ≈ ${fmt(Math.round(f ** n * 1000) / 1000)}, alltså ungefär ${numSp(Math.round(N * f ** n))} kr. Svaret är ${n} år.`,
        wrongs:lin !== n ? [[lin, `Du räknade som om räntan blir lika stor varje år. Med ränta på ränta växer pengarna snabbare. Vad blir ${fmt(f)}${supStr(lin)}?`]] : [] }); } },
  tvaSatt(){ for (;;) {
      const a = pick([5000, 10000]), n = 3, r = pick([4, 5, 6, 8]), Lv = a * n, s1 = a * r / 100 * (n * (n + 1) / 2), v2 = Lv * ((1 + r / 100) ** n - 1);
      if (!ejHalv(v2)) continue;
      const s2 = Math.round(v2), ans = s2 - s1;
      return numQ({ instr:KR_HELA, prompt:`Ett lån på ${numSp(Lv)} kr har ${r} % ränta per år. Sätt 1: betala tillbaka ${numSp(a)} kr i slutet av varje år i ${n} år, med ränta på skulden vid årets början. Sätt 2: betala allt efter ${n} år, med ränta på ränta. Hur mycket mer ränta kostar sätt 2?`, answer:ans,
        hints:['Räkna den totala räntan för varje sätt. I sätt 1 blir skulden mindre varje år.', `Sätt 1: ${[0, 1, 2].map(i => `${numSp(Lv - i * a)} · ${fmt(r / 100)}`).join(' + ')}. Sätt 2: ${numSp(Lv)} · ${fmt(1 + r / 100)}³ − ${numSp(Lv)}.`],
        solution:`Sätt 1: ${[0, 1, 2].map(i => numSp((Lv - i * a) * r / 100)).join(' + ')} = ${numSp(s1)} kr. Sätt 2: ${numSp(Lv)} · ${fmt(1 + r / 100)}³ ${lik(r2(Lv * (1 + r / 100) ** 3), Lv * (1 + r / 100) ** 3)} ${kr(Lv * (1 + r / 100) ** 3)} kr, så räntan är ${lik(s2, v2)} ${numSp(s2)} kr. Sätt 2 kostar ${numSp(ans)} kr mer, eftersom hela skulden ligger kvar och det blir ränta på ränta.`,
        wrongs:[[s2, 'Det är räntan med sätt 2. Hur mycket mer är det än med sätt 1?'], [Math.round(Lv * r / 100 * n) - s1, `Räknade du sätt 2 som ${r} % på ${numSp(Lv)} kr varje år? Räntan läggs till skulden. Vad blir ${numSp(Lv)} · ${fmt(1 + r / 100)}³?`]] }); } },
  avgiftKostar(){ if (Math.random() < .55) {
      let Lv, r, F; do { Lv = pick([10000, 20000, 25000, 40000, 50000]); r = pick([3, 4, 5, 6]); F = pick([100, 200, 250, 300, 500]); } while (!near(r2(r + 100 * F / Lv), r + 100 * F / Lv));
      const ans = r2(r + 100 * F / Lv), kost = Lv * r / 100 + F;
      return numQ({ instr:'Skriv svaret i procent, bara talet.', prompt:`Ett lån på ${numSp(Lv)} kr i ett år har ${r} % ränta och ${numSp(F)} kr i avgift. Hur många procent av lånet kostar det totalt? Det är ett enkelt sätt att räkna den effektiva räntan.`, answer:ans,
        hints:['Vad kostar lånet totalt, med ränta och avgift?', `Kostnad: ${numSp(Lv * r / 100)} + ${numSp(F)} = ${numSp(kost)} kr. Räkna ${numSp(kost)} : ${numSp(Lv)}.`],
        solution:`Räntan: ${numSp(Lv)} · ${fmt(r / 100)} = ${numSp(Lv * r / 100)} kr. Totalt: ${numSp(kost)} kr. ${numSp(kost)} : ${numSp(Lv)} = ${f4((ans / 100))} = ${fmt(ans)} %. Avgiften gör att lånet kostar mer än räntesatsen ${r} % visar.`,
        wrongs:[[r, `Det är räntesatsen utan avgift. Vad kostar lånet med avgiften ${numSp(F)} kr?`], ...(near(r2(100 * F / Lv), r) ? [] : [[r2(100 * F / Lv), 'Det är bara avgiften i procent. Vad blir det med räntan?']])] }); }
    const Lv = pick([2000, 3000, 6000]), r = pick([6, 8, 12]), man = Lv * r / 100 / 12, F = pick([100, 150, 200, 300]), ans = r2(F / man);
    if (!Number.isInteger(man) || !near(ans, F / man)) return RL.avgiftKostar();
    return numQ({ instr:'Skriv svaret som ett tal.', prompt:`Leo ska köpa en mobil för ${numSp(Lv)} kr. Butikens delbetalning kostar ${F} kr i avgift för en månad. Ett banklån på ${numSp(Lv)} kr har ${r} % ränta per år och ingen avgift. Hur många gånger dyrare är butikens delbetalning än banklånet under en månad?`, answer:ans,
      hints:['Vad kostar banklånet under en månad? En månad är en tolftedel av ett år.', `Ett år: ${numSp(Lv)} · ${fmt(r / 100)} = ${numSp(Lv * r / 100)} kr. En månad: ${numSp(Lv * r / 100)} : 12 = ${fmt(man)} kr. Räkna ${F} : ${fmt(man)}.`],
      solution:`Banklånet: ${numSp(Lv)} · ${fmt(r / 100)} = ${numSp(Lv * r / 100)} kr per år, och ${numSp(Lv * r / 100)} : 12 = ${fmt(man)} kr för en månad. ${F} : ${fmt(man)} = ${fmt(ans)}. Delbetalningen kostar ${fmt(ans)} gånger så mycket.`,
      wrongs:[[r2(F / (Lv * r / 100)), 'Du jämförde med räntan för ett helt år. Vad kostar banklånet under en månad?'], [F - man, `${fmt(F - man)} kr är skillnaden. Hur många gånger dyrare är det?`]] }); },
  /* Från gamla Elevguiden (FF9.f3), nu om sparande */
  baklanges(){ let N, p, y, X; do { N = 100 * rnd(20, 150); p = pick([2, 3, 4, 5]); y = pick([1, 2]); X = r2(N * (1 + p / 100) ** y); } while (!near(X, N * (1 + p / 100) ** y));
    const f = 1 + p / 100, fel = Math.round(X * (1 - p / 100) ** y * 100) / 100;
    return numQ({ instr:'Skriv svaret i kronor, bara talet.', prompt:`Sara satte in pengar på ett sparkonto med ${p} % ränta per år. Räntan läggs till varje år. Efter ${st(y, 'år', 'år')} finns ${kr(X)} kr på kontot. Hur mycket satte Sara in?`, answer:N,
      hints:[`Insättningen · ${y === 1 ? fmt(f) : `${fmt(f)} · ${fmt(f)}`} = ${kr(X)}. Hur kommer du tillbaka?`, `Dela ${kr(X)} med ${y === 1 ? fmt(f) : `${fmt(f)} två gånger, eller med ${f4((f * f))}`}.`],
      solution:`Insättning · ${y === 1 ? fmt(f) : f4((f * f))} = ${kr(X)}. ${kr(X)} : ${y === 1 ? fmt(f) : f4((f * f))} = ${numSp(N)} kr. Kontroll: ${numSp(N)} · ${y === 1 ? fmt(f) : `${fmt(f)} · ${fmt(f)}`} = ${kr(X)} kr.`,
      wrongs:[[fel, y === 2 ? `Du drog bort ${p} % två gånger, med början från ${kr(X)} kr. Men räntan räknades varje år på det mindre beloppet. Vad blir det om du delar med förändringsfaktorn två gånger i stället?` : `Du drog bort ${p} % av ${kr(X)} kr. Men räntan räknades på det mindre beloppet. Vad blir det om du delar med förändringsfaktorn i stället?`], ...(y === 2 ? [[r2(X / f), 'Det är beloppet efter ett år. Hur mycket var det året innan?']] : [])] }); }
};

omrade({
  arskurs:9, amne:'matematik', omrade:'samband-och-forandring', namn:'Samband och förändring',
  vadKanDu:[
    { del:'matematik-ak9-rata-linjen', spar:1, uppgift:L.lasKM },
    { del:'matematik-ak9-ranta-och-lan', spar:1, uppgift:RL.rantaEttAr },
    { del:'matematik-ak9-rata-linjen', spar:2, uppgift:L.tvaPunkter },
    { del:'matematik-ak9-ranta-och-lan', spar:2, uppgift:RL.amortering },
    { del:'matematik-ak9-rata-linjen', spar:3, uppgift:L.skarning },
    { del:'matematik-ak9-ranta-och-lan', spar:3, uppgift:RL.tvaSatt }
  ],
  delar:{
    'matematik-ak9-rata-linjen':{
      titel:'Räta linjens ekvation',
      forklaring:[
        'Alla räta linjer utom lodräta kan skrivas y = kx + m. Det är en [[linjär funktion]].',
        'Talet k är [[lutning]]en, eller [[riktningskoefficient]]en: hur mycket y ändras när x ökar med 1. Är k positivt lutar linjen uppåt. Är k negativt lutar den nedåt.',
        'Talet m visar var linjen [[skär y-axeln]], alltså y när x = 0.',
        'Från två punkter: k = ändringen i y delat med ändringen i x. Sätt sedan in en punkt för att hitta m. Linjer med samma k är [[parallella]].'
      ],
      exempel:{ titel:'Exempel: linjen genom (1, 3) och (3, 7)', steg:['Ändringen i y: 7 − 3 = 4. Ändringen i x: 3 − 1 = 2.','k = 4 : 2 = 2.','Sätt in (1, 3): 3 = 2 · 1 + m, så m = 1.','Ekvationen är y = 2x + 1. Kontroll med (3, 7): 2 · 3 + 1 = 7.'] },
      ord:{
        'linjär funktion':'En funktion vars graf är en rät linje, y = kx + m.',
        'lutning':'Hur mycket y ändras när x ökar med 1. Det är talet k.',
        'riktningskoefficient':'Ett annat ord för lutningen k.',
        'skär y-axeln':'Där linjen korsar den lodräta axeln. Där är x = 0 och y = m.',
        'parallella':'Linjer som har samma lutning och aldrig korsar varandra.'
      },
      antal:8,
      spar:{
        1:[L.lasKM, L.vardeY, L.lasGraf, L.tabellK],
        2:[L.tvaPunkter, L.formelTabell, L.minskar, L.avgift],
        3:[L.parallell, L.punktLangre, L.skarning, L.tvaKostnader]
      }
    },
    'matematik-ak9-ranta-och-lan':{
      titel:'Ränta och lån',
      forklaring:[
        '[[Ränta]] är priset för att låna pengar, eller det man får för att spara. [[Räntesats]]en är hur många procent räntan är per år.',
        'Räntan för ett år = belopp · räntesats. 3 % ränta på 10 000 kr är 10 000 · 0,03 = 300 kr.',
        'Läggs räntan till varje år blir det [[ränta på ränta]]. Multiplicera med förändringsfaktorn en gång för varje år, till exempel 1,03 för 3 %.',
        'Ett [[lån]] kostar ränta plus avgifter. Därför jämför man lån med den [[effektiva räntan|effektiv ränta]]. Den som [[amorterar|amortering]] betalar av på skulden, och då blir räntan mindre för varje år. Hög ränta, höga avgifter och lång tid gör ett lån dyrt. [[Snabblån]] har ofta både hög ränta och höga avgifter.'
      ],
      exempel:{ titel:'Exempel: 1 500 kr på ett sparkonto med 6 % ränta i två år', steg:['6 % = 0,06. Räntan första året: 1 500 · 0,06 = 90 kr.','Förändringsfaktorn är 1,06.','Efter två år: 1 500 · 1,06 · 1,06 = 1 685,40 kr.','Räntan blir 185,40 kr, mer än 2 · 90 = 180 kr, eftersom det andra året ger ränta på ränta.'] },
      ord:{
        'ränta':'Priset för att låna pengar, eller det man får för att spara.',
        'räntesats':'Hur många procent räntan är per år.',
        'ränta på ränta':'När räntan läggs till och nästa års ränta räknas på det nya, större beloppet.',
        'lån':'Pengar man får låna och betala tillbaka, oftast med ränta.',
        'effektiv ränta':'Vad ett lån kostar per år i procent, när avgifterna är medräknade.',
        'snabblån':'Ett litet lån som går fort att få. Det kostar ofta mycket i förhållande till hur lite man lånar.',
        'amortering':'Att betala tillbaka en del av lånet, så att skulden blir mindre.'
      },
      antal:8,
      spar:{
        1:[RL.rantaEttAr, RL.faktor, RL.sparaTvaAr, RL.tvaLan, RL.snabbKostnad],
        2:[RL.rantaPaRanta, RL.amortering, RL.vilkenRantesats, RL.procentenheter, RL.snabbAr],
        3:[RL.fordubbling, RL.tvaSatt, RL.avgiftKostar, RL.baklanges, RL.snabbMotBank]
      },
      skriv:{
        uppgift:'Elias vill låna 20 000 kr i ett år till en moped. Lån A har 7 % ränta och ingen avgift. Lån B har 5 % ränta och 300 kr i avgift. Räkna ut vad lånen kostar, välj lån och förklara vad som gör ett lån dyrt.',
        checklista:['Har du räknat ut räntan för båda lånen?','Har du lagt till avgiften för lån B?','Har du skrivit vilket lån du väljer och varför?','Har du förklarat vad som gör ett lån dyrt?'],
        exempel:'Du kan börja så här: ”Lån A kostar 20 000 · 0,07 = …”',
        modell:{
          1:'Lån A kostar 20 000 · 0,07 = 1 400 kr. Lån B kostar 20 000 · 0,05 = 1 000 kr plus 300 kr, alltså 1 300 kr. Lån B är billigast. Ett lån blir dyrt om räntan eller avgiften är hög.',
          2:'Lån A: 20 000 · 0,07 = 1 400 kr i ränta. Lån B: 20 000 · 0,05 = 1 000 kr i ränta och 300 kr i avgift, totalt 1 300 kr. Elias bör välja lån B, som är 100 kr billigare. Det visar att man inte bara kan titta på räntan, utan måste räkna med avgifterna. Ett lån blir dyrt om räntan är hög, om avgifterna är höga och om det tar lång tid att betala tillbaka.',
          3:'Lån A kostar 1 400 kr och lån B kostar 1 000 + 300 = 1 300 kr, så lån B är billigast. Den effektiva räntan för lån B är 1 300 : 20 000 = 6,5 %, alltså lägre än 7 %. Men avgiften väger tyngre ju mindre man lånar: på 5 000 kr skulle lån B kosta 250 + 300 = 550 kr mot 350 kr för lån A. Ett lån blir dyrt av hög ränta, höga avgifter och lång tid, eftersom räntan då läggs på räntan om man inte betalar av. Därför är det klokt att jämföra den effektiva räntan och att amortera.'
        }
      }
    }
  }
});

})();
/* === SLUT: samband-och-forandring === */

/* === OMRÅDE: problemlosning === */
/* === OMRÅDE: problemlosning (matematik åk 9) === */
/* Delat skrivs med : som i Lektionsguidens lektioner för åk 7–9. */
(function(){

/* ---------- Hjälpfunktioner ---------- */
/* Namn som inte slutar på s, så att genitiv blir rätt */
const NAMN = ['Amira','Noah','Sara','Liam','Hiba','Omar','Maja','Leo','Nora','Adam','Lea','Mira','Yasmin','Ali','Kim','Cleo','Dani','Eli','Noor'];
const namn = () => pick(NAMN);
const tvaNamn = () => { const s = shuffle(NAMN); return [s[0], s[1], s[2]]; };
const st = (n, en, fler) => `${numSp(n)} ${n === 1 ? en : fler}`;
const r1 = x => Math.round(x * 10) / 10;
const r2 = x => Math.round(x * 100) / 100;
const lik = (x, y) => near(x, y) ? '=' : '≈';
/* h = 0,9n + 9,1 utan "1n" och "+ 0" */
const modell = (v, k, m, x = 'n') => `${v} = ${k === 1 ? '' : fmt(k)}${x}${m > 0 ? ` + ${fmt(m)}` : m < 0 ? ` − ${fmt(-m)}` : ''}`;

/* Tabell med rader: [['Antal', 1, 2], ['Höjd (cm)', 10, 11]] */
function tabell(rader, aria){
  const kol = rader[0].length - 1, L = 96, W = 300, cw = (W - L - 4) / kol, h = 34;
  let t = '';
  rader.forEach((r, i) => {
    const y = 4 + i * h;
    t += `<rect x="2" y="${y}" width="${L - 2}" height="${h}" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="8" y="${y + 22}" style="font-size:13px">${r[0]}</text>`;
    for (let k = 1; k <= kol; k++) {
      const x = L + (k - 1) * cw;
      t += `<rect x="${x}" y="${y}" width="${cw}" height="${h}" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="${x + cw / 2}" y="${y + 22}" text-anchor="middle">${typeof r[k] === 'number' ? fmt(r[k]) : r[k]}</text>`;
    }
  });
  return `<svg viewBox="0 0 ${W} ${rader.length * h + 8}" role="img" aria-label="${aria}">${t}</svg>`;
}

/* ---------- Del 1: Bygga en modell (matematik-ak9-matematisk-modell) ---------- */
/* Staplar av likadana saker: varje ny sak gör stapeln d cm högre. Första saken är s cm hög. */
const STAPEL = [
  { en:'mugg', fler:'muggar', ny:'ny', forsta:'den första muggen', torn:'Likadana muggar staplas i varandra till ett torn.', ds:[0.8, 0.9, 1, 1.2, 1.5], s:[9, 10, 11, 12] },
  { en:'stol', fler:'stolar', ny:'ny', forsta:'den första stolen', torn:'Likadana stolar staplas på varandra.', ds:[4, 5, 6, 8], s:[80, 82, 85, 90] },
  { en:'plastback', fler:'plastbackar', ny:'ny', forsta:'den första plastbacken', torn:'Likadana plastbackar staplas i varandra.', ds:[2, 2.5, 3, 4], s:[20, 24, 25, 30] },
  { en:'glas', fler:'glas', ny:'nytt', forsta:'det första glaset', torn:'Likadana plastglas staplas i varandra.', ds:[0.5, 0.8, 1, 1.5], s:[8, 9, 10, 12] }
];
const stapel = () => { const c = pick(STAPEL), d = pick(c.ds), s = pick(c.s); return { c, d, s, b:r2(s - d) }; };

/* Samband där talen i modellen betyder något. k = talet framför variabeln, m = talet som står ensamt. */
const BETYDER = [
  { modell:(k, m) => `L = ${m} − ${k}t`, txt:'Ett ljus brinner. L är ljusets längd i cm och t är antalet timmar.', ks:[2, 3], ms:[18, 20, 24], k:k => `Hur många cm kortare ljuset blir varje timme`, m:() => 'Ljusets längd från början', fel:'Hur många timmar ljuset brinner' },
  { modell:(k, m) => `h = ${k}v + ${m}`, txt:'En planta växer. h är höjden i cm och v är antalet veckor.', ks:[2, 3, 4], ms:[8, 10, 12, 15], k:() => 'Hur många cm plantan växer varje vecka', m:() => 'Plantans höjd när mätningen började', fel:'Hur många veckor plantan har växt' },
  { modell:(k, m) => `K = ${k}s + ${m}`, txt:'En taxiresa kostar K kr när den är s km lång.', ks:[12, 14, 15, 16], ms:[40, 45, 50, 60], k:() => 'Priset för varje km', m:() => 'Startavgiften', fel:'Hur många km resan är' },
  { modell:(k, m) => `V = ${k}t + ${m}`, txt:'En tunna fylls med regnvatten. V är antalet liter och t är antalet timmar.', ks:[3, 4, 5], ms:[20, 30, 40], k:() => 'Hur många liter som rinner in varje timme', m:() => 'Hur mycket vatten som fanns från början', fel:'Hur många timmar det har regnat' }
];
/* Modeller och skäl till att de slutar stämma: [beskrivning, när, rätt skäl, skäl som inte spelar roll] */
const ANTAG = [
  ['Ett torn av likadana muggar följer modellen h = n + 9, där n är antalet muggar.', 'för ett torn med 300 muggar', ['Ett så högt torn kan luta eller välta', 'Muggarna kan tryckas ihop av vikten'], ['Muggarna har olika färg', 'Tornet byggs en tisdag']],
  ['En planta växer enligt modellen h = 3v + 10, där v är antalet veckor.', 'efter tre år', ['Plantan slutar växa när den är fullvuxen'], ['Plantan står i en blå kruka', 'Man mäter med en linjal i trä']],
  ['Ett te svalnar enligt modellen T = 80 − 1,8t, där t är antalet minuter.', 'efter en timme', ['Teet kan inte bli kallare än rummet'], ['Koppen är röd', 'Teet är av ett annat märke']],
  ['Batteriet i en mobil följer modellen B = 100 − 8t, där t är antalet timmar.', 'under en hel dag', ['Mobilen används olika mycket under olika timmar'], ['Mobilen har ett grönt skal', 'Mobilen köptes förra året']],
  ['Ett ljus brinner enligt modellen L = 24 − 2t, där t är antalet timmar.', 'om ljuset står ute i vinden', ['Det drar, så att ljuset brinner fortare'], ['Ljuset är vitt', 'Ljuset köptes i en affär']]
];
/* Modeller som ger orimliga svar: [text, rätt skäl, två felaktiga skäl] */
const ORIMLIG = [
  () => { const L = pick([18, 20, 24]), d = pick([2, 3]), t = Math.ceil(L / d) + rnd(1, 3); return [`Ett ljus följer modellen L = ${L} − ${d}t, där L är längden i cm och t är antalet timmar. Modellen säger att ljuset är ${negStr(L - d * t)} cm efter ${t} timmar.`, 'Ett ljus kan inte bli kortare än 0 cm. Modellen gäller bara tills ljuset är slut', ['Ljuset börjar växa igen när det har brunnit ut', `Modellen ska ge ${L - d * t < 0 ? -(L - d * t) : L - d * t} cm, det är bara ett teckenfel`]]; },
  () => { const r = pick([1.5, 1.8, 2]), t = pick([50, 60]); return [`Ett te i ett rum som är 20 °C följer modellen T = 80 − ${fmt(r)}t, där t är antalet minuter. Modellen säger att teet är ${negStr(r1(80 - r * t))} °C efter ${t} minuter.`, 'Teet kan inte bli kallare än rummet. Det svalnar långsammare och långsammare', ['Teet fryser till is efter en timme', 'Det stämmer, modellen bygger på riktiga mätningar']]; },
  () => { const k = pick([2, 3, 4]), m = 10, v = 104; return [`En planta följer modellen h = ${k}v + ${m}, där h är höjden i cm och v är antalet veckor. Modellen säger att plantan är ${numSp(k * v + m)} cm efter två år.`, 'Plantan växer inte lika mycket varje vecka hela tiden. Den slutar växa', ['Det stämmer, eftersom plantan växer varje vecka', 'Modellen ska räkna med dagar i stället för veckor']]; },
  () => { const n = pick([500, 1000, 2000]); return [`Ett torn av muggar följer modellen h = n + 9, där h är höjden i cm och n är antalet muggar. Modellen säger att ${numSp(n)} muggar ger ett torn på ${numSp(n + 9)} cm.`, 'Ett så högt torn kan inte stå upprätt, så modellen gäller bara för låga torn', ['Det stämmer, eftersom varje mugg alltid lägger till 1 cm', `Höjden ska vara ${numSp(9 * n)} cm`]]; }
];

/* Te som svalnar i ett rum som är 20 °C. Skillnaden mot rummet blir f gånger så stor var tionde minut. */
function teData(){ const D = pick([60, 64, 80]), f = pick([0.5, 0.6, 0.7, 0.75, 0.8]), ts = [0, 10, 20, 30, 40], T = ts.map((t, i) => Math.round(20 + D * f ** i)); return { D, f, ts, T }; }
const teAria = (ts, T) => `En tabell. Tid i minuter: ${ts.join(', ')}. Temperatur i grader: ${T.join(', ')}.`;

const M = {
  /* Spår 1 */
  anvand(){ const { c, d, s, b } = stapel(), N = rnd(15, 40), ans = r2(d * N + b);
    return numQ({ instr:'Skriv svaret i cm. Det kan bli ett decimaltal.', prompt:`${c.torn} En modell för höjden är ${modell('h', d, b)}, där n är antalet ${c.fler} och h är höjden i cm. Hur hög blir stapeln med ${N} ${c.fler} enligt modellen?`, answer:ans,
      hints:['Sätt in antalet i stället för n. Vad räknas först, gånger eller plus?', `${fmt(d)} · ${N} = ${fmt(r2(d * N))}. Lägg till ${fmt(b)}.`],
      solution:`h = ${fmt(d)} · ${N} + ${fmt(b)} = ${fmt(r2(d * N))} + ${fmt(b)} = ${fmt(ans)} cm.`,
      wrongs:[[r2(d * N), `Du glömde talet ${fmt(b)}. Vad betyder det i modellen?`], [r2(s * N), `Då har du räknat varje ${c.en} som ${fmt(s)} cm hög. Men de står i varandra. Vad säger modellen?`]] }); },
  vadBetyder(){ const c = pick(BETYDER), k = pick(c.ks), m = pick(c.ms), fraga = pick(['k', 'm']), opts = [c.k(k), c.m(m), c.fel];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${c.txt} Modellen är ${c.modell(k, m)}. Vad betyder talet ${fraga === 'k' ? k : m} i verkligheten?`, options:opts, answer:fraga === 'k' ? opts[0] : opts[1],
      hints:['Vilket tal står ihop med variabeln, och vilket står ensamt?', fraga === 'k' ? `${k} gångras med variabeln. Det händer en gång för varje steg.` : `${m} står ensamt. Det är värdet när variabeln är 0.`],
      solution:fraga === 'k' ? `${k} står framför variabeln och gångras med den. Det betyder: ${c.k(k).toLowerCase()}.` : `${m} står ensamt och är värdet från början, när variabeln är 0: ${c.m(m).toLowerCase()}.`,
      diagnose: raw => raw === c.fel ? 'Det är vad variabeln betyder, inte ett av talen. Vilket tal står ihop med variabeln?' : 'Inte riktigt. Talet ihop med variabeln ändras för varje steg. Talet som står ensamt gäller från början. Vilket är vilket?' }); },
  antagande(){ const [txt, nar, ratt, fel] = pick(ANTAG), r = pick(ratt);
    return choiceQ({ instr:'Välj det som kan göra att modellen inte stämmer.', prompt:`${txt} Vad kan göra att modellen inte stämmer ${nar}?`, options:[r, ...fel], answer:r,
      hints:['En modell bygger på antaganden. Vad antar modellen om verkligheten?', 'Vilket alternativ påverkar själva talen i modellen? De andra spelar ingen roll för resultatet.'],
      solution:`${r}. Modellen antar att det ändras lika mycket hela tiden. Det stämmer bara så länge antagandena stämmer.`,
      diagnose: () => 'Inte riktigt. Skulle det alternativet ändra talen i modellen? Vilket alternativ gör det?' }); },
  okningPerSak(){ const { c, d, s, b } = stapel(), n1 = rnd(1, 3), n2 = n1 + pick([2, 4, 5]), h1 = r2(d * n1 + b), h2 = r2(d * n2 + b), ans = d;
    return numQ({ instr:'Skriv svaret i cm. Det kan bli ett decimaltal.', prompt:`${c.torn} Med ${st(n1, c.en, c.fler)} är stapeln ${fmt(h1)} cm hög och med ${n2} ${c.fler} är den ${fmt(h2)} cm. Hur mycket högre blir stapeln för varje ${c.ny} ${c.en}?`, answer:ans,
      hints:[`Hur mycket högre blir stapeln, och för hur många nya ${c.fler}?`, `${fmt(h2)} − ${fmt(h1)} = ${fmt(r2(h2 - h1))} cm för ${n2 - n1} ${c.fler}. Dela med ${n2 - n1}.`],
      solution:`${fmt(h2)} − ${fmt(h1)} = ${fmt(r2(h2 - h1))} cm. ${fmt(r2(h2 - h1))} : ${n2 - n1} = ${fmt(ans)} cm för varje ${c.ny} ${c.en}.`,
      wrongs:[[r2(h2 - h1), `Det är för ${n2 - n1} ${c.fler}. Hur mycket blir det för ${c.ny === 'nytt' ? 'ett' : 'en'}?`], [r2(h2 / n2), `Du delade hela höjden med antalet. Men ${c.forsta} är högre än det som läggs till. Hur mycket ökar höjden mellan mätningarna?`]] }); },

  /* Spår 2 */
  hurManga(){ for (;;) {
      const { c, d, b } = stapel(), T = c.en === 'stol' ? pick([150, 160, 180, 200]) : pick([50, 60, 80, 100]), x = (T - b) / d;
      if (x < 4) continue;
      const ans = Math.ceil(x - 1e-9), ner = Math.floor(x + 1e-9);
      return numQ({ instr:`Skriv svaret som ett tal (antalet ${c.fler}).`, prompt:`${c.torn} En modell för höjden är ${modell('h', d, b)}, där n är antalet ${c.fler} och h är höjden i cm. Hur många ${c.fler} behövs för att stapeln ska bli minst ${T} cm hög?`, answer:ans,
        hints:[`Ställ upp en ekvation: ${fmt(d)}n + ${fmt(b)} = ${T}. Vad gör du först?`, `${fmt(d)}n = ${fmt(r2(T - b))}. Dela med ${fmt(d)}${near(x, ans) ? '' : ' och avrunda så att stapeln blir minst så hög'}.`],
        solution:`${fmt(d)}n + ${fmt(b)} = ${T} ger ${fmt(d)}n = ${fmt(r2(T - b))} och n = ${fmt(r2(T - b))} : ${fmt(d)} ${lik(r2(x), x)} ${fmt(r2(x))}. ${near(x, ans) ? `Det behövs ${ans} ${c.fler}.` : `${ner} ${c.fler} räcker inte, så det behövs ${ans}.`}`,
        wrongs:[...(near(x, ans) ? [] : [[ner, `Med ${ner} ${c.fler} blir stapeln ${fmt(r2(d * ner + b))} cm. Räcker det?`]]), [Math.round(T / d), `Du glömde talet ${fmt(b)}. Vad blir kvar av ${T} cm när du drar bort det?`]] }); } },
  bygga(){ const { c, d, b } = stapel(), n1 = rnd(1, 3), n2 = n1 + pick([3, 4, 5]), h1 = r2(d * n1 + b), h2 = r2(d * n2 + b), N = rnd(20, 50), ans = r2(d * N + b);
    return numQ({ instr:'Skriv svaret i cm. Det kan bli ett decimaltal.', prompt:`${c.torn} Med ${st(n1, c.en, c.fler)} är stapeln ${fmt(h1)} cm och med ${n2} ${c.fler} är den ${fmt(h2)} cm. Bygg en linjär modell. Hur hög blir stapeln med ${N} ${c.fler} enligt modellen?`, answer:ans,
      hints:['Hur mycket högre blir stapeln för varje ny sak? Vad blir höjden när n = 0?', `Ökning: (${fmt(h2)} − ${fmt(h1)}) : ${n2 - n1} = ${fmt(d)} cm. Startvärde: ${fmt(h1)} − ${n1 === 1 ? '' : `${n1} · `}${fmt(d)} = ${fmt(b)}.`],
      solution:`Ökning per ${c.en}: ${fmt(r2(h2 - h1))} : ${n2 - n1} = ${fmt(d)} cm. Startvärde: ${fmt(h1)} − ${fmt(r2(n1 * d))} = ${fmt(b)}. Modellen är ${modell('h', d, b)}. Med ${N} ${c.fler}: ${fmt(d)} · ${N} + ${fmt(b)} = ${fmt(ans)} cm.`,
      wrongs:[[r2(h2 / n2 * N), `Du räknade som om höjden är proportionell mot antalet. Men stapeln har en höjd även när n = 0. Hur stor är den?`], [r2(d * N), 'Du glömde startvärdet. Vad blir höjden när n = 0?']] }); },
  jamforMatning(){ for (;;) {
      const { f, ts, T } = teData(), r = (T[0] - T[1]) / 10, t = pick([30, 40]), i = t / 10, mod = r1(T[0] - r * t), diff = r1(T[i] - mod);
      if (!near(r, r1(r)) || diff <= 0) continue;
      return numQ({ instr:'Skriv svaret i grader. Det kan bli ett decimaltal.', prompt:`En kopp te mättes i ett rum som är 20 °C. Mira gör en linjär modell av de två första mätningarna: teet svalnar ${fmt(r)} °C per minut, alltså T = ${T[0]} − ${fmt(r)}t. Hur många grader skiljer modellen från mätningen efter ${t} minuter?`, answer:diff,
        figure:tabell([['Tid (min)', ...ts], ['Temp (°C)', ...T]], teAria(ts, T)),
        hints:[`Räkna vad modellen säger efter ${t} minuter. Vad visar mätningen?`, `Modellen: ${T[0]} − ${fmt(r)} · ${t} = ${negStr(mod)} °C. Mätningen: ${T[i]} °C.`],
        solution:`Modellen: ${T[0]} − ${fmt(r)} · ${t} = ${T[0]} − ${fmt(r1(r * t))} = ${negStr(mod)} °C. Mätningen: ${T[i]} °C. Skillnaden är ${T[i]} − ${negPar(mod)} = ${fmt(diff)} grader. Teet svalnar långsammare och långsammare, så den linjära modellen stämmer allt sämre.`,
        wrongs:[[mod, `Det är vad modellen säger. Hur mycket skiljer det från mätningen, ${T[i]} °C?`], [T[i], `Det är mätningen. Vad säger modellen, och hur stor är skillnaden?`]] }); } },
  orimlig(){ const [txt, ratt, fel] = pick(ORIMLIG)();
    return choiceQ({ instr:'Välj den förklaring som stämmer bäst.', prompt:`${txt} Varför stämmer det inte?`, options:[ratt, ...fel], answer:ratt,
      hints:['Kan svaret hända i verkligheten? Vad i verkligheten sätter en gräns?', 'En linjär modell antar att det ändras lika mycket hela tiden. Gäller det här?'],
      solution:`${ratt}. En modell gäller bara så länge antagandena stämmer. Därför ska man alltid jämföra med verkligheten.`,
      diagnose: () => 'Inte riktigt. Tänk på verkligheten. Vad är det som gör att modellen slutar stämma?' }); },

  /* Spår 3 */
  battreModell(){ for (;;) {
      const { f, ts, T } = teData(), d4 = T[4] - 20, ans = Math.round(20 + d4 * f), lin = T[4] - (T[3] - T[4]);
      if (!ejHalv(20 + d4 * f) || lin === ans) continue;
      const kv = [1, 2, 3, 4].map(i => (T[i] - 20) / (T[i - 1] - 20));
      return numQ({ instr:'Skriv svaret i hela grader.', prompt:`En kopp te mättes i ett rum som är 20 °C. Skillnaden mellan teet och rummet blir ungefär lika många gånger mindre var tionde minut. Bygg en modell av det och förutsäg temperaturen efter 50 minuter.`, answer:ans,
        figure:tabell([['Tid (min)', ...ts], ['Temp (°C)', ...T]], teAria(ts, T)),
        hints:['Räkna skillnaden mellan teet och rummet vid varje mätning. Med vilket tal multipliceras skillnaden var tionde minut?', `Skillnaderna är ${T.map(x => x - 20).join(', ')}. Till exempel ${T[1] - 20} : ${T[0] - 20} ≈ ${fmt(f)}. Skillnaden efter 40 minuter är ${d4}.`],
        solution:`Skillnaderna mot rummet: ${T.map(x => x - 20).join(', ')}. Var tionde minut blir skillnaden ungefär ${fmt(f)} gånger så stor (till exempel ${T[1] - 20} : ${T[0] - 20} ${lik(r2(kv[0]), kv[0])} ${fmt(r2(kv[0]))}). Efter 50 minuter: ${d4} · ${fmt(f)} ${lik(d4 * f, r1(d4 * f))} ${fmt(r1(d4 * f))}, och 20 + ${fmt(r1(d4 * f))} ≈ ${ans} °C.`,
        wrongs:[[lin, `Du fortsatte som om teet svalnar lika mycket som de sista tio minuterna. Men skillnaden mot rummet blir mindre och mindre. Med vilket tal multipliceras den?`], [Math.round(d4 * f), 'Det är skillnaden mot rummet. Vilken temperatur har teet då?']] }); } },
  valjModell(){ const typ = pick(['plus', 'ganger', 'minus']), xs = [0, 1, 2, 3, 4]; let ys;
    if (typ === 'plus') { const k = rnd(3, 12), m = rnd(5, 40); ys = xs.map(x => k * x + m); }
    else if (typ === 'minus') { const k = rnd(3, 9), m = rnd(4 * k + 5, 80); ys = xs.map(x => m - k * x); }
    else { const [f, s] = pick([[2, rnd(2, 10)], [3, rnd(1, 4)], [1.5, 16 * rnd(1, 4)]]); ys = xs.map(x => s * f ** x); }
    const opts = { plus:'Den ökar med samma tal varje steg', ganger:'Den multipliceras med samma tal varje steg', minus:'Den minskar med samma tal varje steg' };
    const sak = pick([['Vecka', 'Antal'], ['Dag', 'Mängd'], ['Timme', 'Antal']]);
    return choiceQ({ instr:'Välj den modell som passar.', prompt:`Tabellen visar mätningar. Vilken beskrivning passar mätningarna?`, options:Object.values(opts), answer:opts[typ],
      figure:tabell([[sak[0], ...xs], [sak[1], ...ys]], `En tabell. ${sak[0]}: ${xs.join(', ')}. ${sak[1]}: ${ys.map(fmt).join(', ')}.`),
      hints:['Räkna skillnaden mellan talen som står bredvid varandra. Är den lika varje gång?', 'Om skillnaden inte är lika: räkna kvoten, alltså nästa tal delat med talet före.'],
      solution:typ === 'ganger' ? `Skillnaderna blir större och större, men kvoten är lika: ${fmt(ys[1])} : ${fmt(ys[0])} = ${fmt(ys[1] / ys[0])} och ${fmt(ys[2])} : ${fmt(ys[1])} = ${fmt(ys[2] / ys[1])}. ${opts.ganger}.` : `Skillnaden är ${fmt(Math.abs(ys[1] - ys[0]))} varje gång. ${opts[typ]}. En linjär modell passar.`,
      diagnose: () => 'Inte riktigt. Räkna skillnaden mellan talen bredvid varandra. Är den lika? Annars, är kvoten lika?' }); },
  narGransen(){ const fall = pick([
      { txt:(p) => `Batteriet i en mobil är 100 % och minskar med ${p} procentenheter i timmen. Modellen är B = 100 − ${p}t.`, ps:[6, 7, 8, 9, 12, 15], G:[20, 15, 10], fr:(G) => `Efter hur många hela timmar är batteriet för första gången under ${G} %?`, start:100 },
      { txt:(p, L) => `En vattendunk innehåller ${L} liter och ${p} liter tappas ur varje timme. Modellen är V = ${L} − ${p}t.`, ps:[3, 4, 7], G:[5, 8, 10], fr:(G) => `Efter hur många hela timmar finns det för första gången mindre än ${G} liter kvar?`, start:pick([40, 50, 60]) }]);
    for (;;) { const p = pick(fall.ps), G = pick(fall.G), S = fall.start, ans = Math.floor((S - G) / p) + 1, fore = S - p * (ans - 1), efter = S - p * ans;
      if ((S - G) % p === 0 && Math.random() < .7) continue;
      return numQ({ instr:'Skriv antalet hela timmar.', prompt:`${fall.txt(p, S)} ${fall.fr(G)}`, answer:ans,
        hints:[`Ställ upp: ${S} − ${p}t < ${G}. Hur mycket får minska?`, `${S} − ${G} = ${S - G}. ${S - G} : ${p} ${lik(r2((S - G) / p), (S - G) / p)} ${fmt(r2((S - G) / p))}. Pröva hela timmar runt det.`],
        solution:`Efter ${ans - 1} timmar: ${S} − ${p} · ${ans - 1} = ${fore}, inte under ${G}. Efter ${ans} timmar: ${S} − ${p} · ${ans} = ${negStr(efter)}, under ${G}. Svaret är ${ans} timmar. Modellen antar att det minskar lika mycket varje timme.`,
        wrongs:[[ans - 1, `Efter ${ans - 1} timmar är det ${fore} kvar. Är det under ${G}?`], [Math.round(S / p), `Det är när det är helt slut. Frågan gäller när det blir under ${G}. När händer det?`]] }); } },
  vilkenModell(){ const mal = pick(['Modell A', 'Modell B', 'Modell A', 'Modell B', 'De stämmer lika bra']); for (;;) {
      const k = rnd(2, 4), m = rnd(5, 15), brus = [0, rnd(-1, 1), rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)], h = [0, 1, 2, 3, 4].map(v => k * v + m + brus[v]);
      const kA = h[1] - h[0], kB = (h[4] - h[0]) / 4, v = pick([2, 3]), A = h[0] + kA * v, B = h[0] + kB * v, dA = Math.abs(A - h[v]), dB = Math.abs(B - h[v]);
      if (kA === kB || kA <= 0) continue;
      const ratt = near(dA, dB) ? 'De stämmer lika bra' : dA < dB ? 'Modell A' : 'Modell B';
      if (ratt !== mal) continue;
      return choiceQ({ instr:'Välj det som stämmer.', prompt:`En plantas höjd mättes varje vecka. Modell A bygger på vecka 0 och 1: h = ${fmt(kA)}v + ${h[0]}. Modell B bygger på vecka 0 och 4: h = ${fmt(kB)}v + ${h[0]}. Vilken modell stämmer bäst med mätningen vecka ${v}?`, options:['Modell A', 'Modell B', 'De stämmer lika bra'], answer:ratt,
        figure:tabell([['Vecka', 0, 1, 2, 3, 4], ['Höjd (cm)', ...h]], `En tabell. Vecka 0 till 4. Höjd i cm: ${h.join(', ')}.`),
        hints:[`Räkna vad varje modell säger vecka ${v}. Vad visar mätningen?`, `A: ${fmt(kA)} · ${v} + ${h[0]} = ${fmt(A)}. B: ${fmt(kB)} · ${v} + ${h[0]} = ${fmt(B)}. Mätningen: ${h[v]}.`],
        solution:`Vecka ${v}: A ger ${fmt(A)} cm och B ger ${fmt(B)} cm. Mätningen är ${h[v]} cm. A missar med ${fmt(dA)} cm och B med ${fmt(dB)} cm. ${ratt === 'De stämmer lika bra' ? 'De stämmer lika bra.' : `${ratt} stämmer bäst.`} Modell B bygger på fler veckor, men det är mätningarna som visar vilken modell som träffar bäst.`,
        diagnose: () => `Inte riktigt. Räkna vad båda modellerna ger vecka ${v} och jämför med mätningen. Vilken skillnad är minst?` }); } }
};
function ejHalv(x){ return Math.abs(Math.abs(x - Math.floor(x)) - 0.5) > 0.03; }

/* ---------- Del 2: Välj och värdera strategi (matematik-ak9-valja-strategi) ---------- */
const STRATEGI = { prova:'Pröva systematiskt', bak:'Arbeta baklänges', ekv:'Ställa upp en ekvation' };
/* Djur eller saker med två sorters antal ben eller hjul */
const PAR = [
  { a:['höns', 'höns'], b:['kanin', 'kaniner'], na:2, nb:4, hel:'huvuden', del:'ben', plats:'På en gård finns höns och kaniner.' },
  { a:['motorcykel', 'motorcyklar'], b:['bil', 'bilar'], na:2, nb:4, hel:'fordon', del:'hjul', plats:'På en parkering står bilar och motorcyklar.' },
  { a:['pall', 'pallar'], b:['stol', 'stolar'], na:3, nb:4, hel:'möbler', del:'ben', plats:'I ett klassrum finns pallar med tre ben och stolar med fyra ben.' },
  { a:['cykel', 'cyklar'], b:['trehjuling', 'trehjulingar'], na:2, nb:3, hel:'cyklar och trehjulingar', del:'hjul', plats:'Vid en förskola står cyklar och trehjulingar.' }
];
const parFraga = (p, H, B) => p.hel === 'huvuden' ? `Tillsammans har de ${H} huvuden och ${B} ben.` : p.hel === 'fordon' ? `Det är ${H} fordon och ${B} hjul.` : p.hel === 'möbler' ? `Det är ${H} möbler och ${B} ben.` : `Det är ${H} stycken och ${B} hjul.`;

function talgata(){ const x = rnd(4, 15), a = rnd(2, 5), b = rnd(3, 12); return { x, a, b, c:a * x + b }; }

const V = {
  /* Spår 1 */
  baklanges(){ if (Math.random() < .5) { const { x, a, b, c } = talgata();
      return numQ({ prompt:`Jag tänker på ett tal. Jag multiplicerar det med ${a} och lägger till ${b}. Då får jag ${c}. Vilket tal tänker jag på?`, answer:x,
        hints:['Arbeta baklänges: börja med svaret och gör det motsatta, i omvänd ordning. Vad gjordes sist?', `Sist lades ${b} till. Räkna ${c} − ${b}, och dela sedan med ${a}.`],
        solution:`Baklänges: ${c} − ${b} = ${c - b}. ${c - b} : ${a} = ${x}. Kontroll: ${a} · ${x} + ${b} = ${c}.`,
        wrongs:[[c - b, `Det är talet gånger ${a}. Vad gör du sedan?`], ...((c + b) % a === 0 ? [[(c + b) / a, `Det motsatta till att lägga till ${b} är att dra bort ${b}. Vad blir ${c} − ${b}?`]] : []), ...(c % a === 0 ? [[c / a - b, 'Du gjorde stegen i fel ordning. Vilket steg gjordes sist, och ska därför göras först baklänges?']] : [])] }); }
    const N = namn(), r = rnd(3, 12), k = rnd(2, 8), ans = 2 * (r + k), sak = pick([['klistermärken', 'klistermärke'], ['kort', 'kort'], ['pärlor', 'pärla']]);
    return numQ({ prompt:`${N} ger bort hälften av sina ${sak[0]} och sedan ${k} till. Då har ${N} ${r} kvar. Hur många hade ${N} från början?`, answer:ans,
      hints:['Börja med det som är kvar och gå baklänges. Vad gjordes sist?', `Före de sista ${k}: ${r} + ${k} = ${r + k}. Det var hälften. Hur många var det från början?`],
      solution:`Baklänges: ${r} + ${k} = ${r + k}. Det var hälften, så från början: ${r + k} · 2 = ${ans}. Kontroll: hälften av ${ans} är ${ans / 2}, och ${ans / 2} − ${k} = ${r}.`,
      wrongs:[[r + k, `Det är hälften. Hur många var det från början?`], [2 * r + k, 'Gjorde du stegen i fel ordning? Vilket steg gjordes sist och ska ångras först?'], [2 * r - k, `${N} gav bort ${k}. Ska du då lägga till eller dra bort ${k} när du går baklänges?`]] }); },
  stolpar(){ const d = pick([1, 2, 2.5, 3, 4, 5]), n = rnd(4, 12), L = d * n, sak = pick([['Ett staket', 'stolpe', 'stolpar', 'en'], ['En rad med träd längs en gång', 'träd', 'träd', 'ett'], ['En rad med lyktor längs en stig', 'lykta', 'lyktor', 'en']]);
    return numQ({ prompt:`${sak[0]} är ${fmt(L)} m lång${sak[0].startsWith('Ett') ? 't' : ''}. Det ska stå ${sak[3]} ${sak[1]} var ${fmt(d)}:e meter, också i båda ändarna. Hur många ${sak[2]} behövs?`.replace(`var ${fmt(d)}:e meter`, d === 1 ? 'varje meter' : d === 2 ? 'varannan meter' : `med ${fmt(d)} m mellanrum`), answer:n + 1,
      hints:['Rita en bild med små tal. Hur många behövs om raden bara är två mellanrum lång?', `Det blir ${fmt(L)} : ${fmt(d)} = ${n} mellanrum. Hur många ${sak[2]} behövs för ${n} mellanrum?`],
      solution:`${fmt(L)} : ${fmt(d)} = ${n} mellanrum. Det behövs ${sak[3]} ${sak[1]} mer än antalet mellanrum, eftersom det står ${sak[3]} i båda ändarna: ${n} + 1 = ${n + 1}.`,
      wrongs:[[n, `${n} är antalet mellanrum. Rita: hur många behövs för 2 mellanrum?`], [n - 1, 'Har du räknat med de som står i ändarna?']] }); },
  namnaStrategi(){ const { x, a, b, c } = talgata(), N = namn(), typ = pick(Object.keys(STRATEGI));
    const pr1 = x > 8 ? 5 : 10, pr2 = x > 8 ? 12 : 6;
    const los = { prova:`${N} prövar ${pr1}: ${a} · ${pr1} + ${b} = ${a * pr1 + b}, ${a * pr1 + b < c ? 'för lite' : 'för mycket'}. Sedan ${pr2}: ${a * pr2 + b}, ${a * pr2 + b < c ? 'för lite' : a * pr2 + b > c ? 'för mycket' : 'rätt'}. Till sist ${x}: ${a} · ${x} + ${b} = ${c}. Svar: ${x}.`,
      bak:`${N} räknar ${c} − ${b} = ${c - b} och sedan ${c - b} : ${a} = ${x}. Svar: ${x}.`,
      ekv:`${N} skriver ${a}x + ${b} = ${c}. Sedan ${a}x = ${c - b} och x = ${x}. Svar: ${x}.` }[typ];
    return choiceQ({ instr:'Välj den strategi som används.', prompt:`Jag tänker på ett tal. Jag multiplicerar det med ${a} och lägger till ${b}. Då får jag ${c}. ${N}s lösning: ”${los}” Vilken strategi använder ${N}?`, options:Object.values(STRATEGI), answer:STRATEGI[typ],
      hints:['Läs lösningen steg för steg. Gissar och kontrollerar den, börjar den med svaret, eller skriver den en ekvation med x?', { prova:'Lösningen sätter in olika tal och ser om det blir för lite eller för mycket.', bak:'Lösningen börjar med svaret och gör det motsatta, i omvänd ordning.', ekv:'Lösningen skriver ett uttryck med x och löser det.' }[typ]],
      solution:{ prova:`${N} prövar tal och ändrar efter om det blir för lite eller för mycket. Det är att pröva systematiskt.`, bak:`${N} börjar med ${c} och gör stegen tvärtom: först minus ${b}, sedan delat med ${a}. Det är att arbeta baklänges.`, ekv:`${N} skriver ${a}x + ${b} = ${c} och löser den. Det är att ställa upp en ekvation.` }[typ],
      diagnose: () => 'Inte riktigt. Vad gör lösningen först: prövar den tal, börjar den med svaret, eller skriver den något med x?' }); },
  honsKaniner(){ const p = PAR[0], H = rnd(6, 12), k = rnd(1, H - 1), B = 2 * H + 2 * k, fraga = pick(['b', 'a']);
    return numQ({ prompt:`${p.plats} ${parFraga(p, H, B)} Hur många ${fraga === 'b' ? 'kaniner' : 'höns'} finns det?`, answer:fraga === 'b' ? k : H - k,
      hints:['Gör en tabell och pröva. Börja med lika många av varje. Blir det för många eller för få ben?', `Om alla vore höns skulle det bli ${2 * H} ben. Varje kanin ger 2 ben till. Hur många ben saknas?`],
      solution:`Om alla ${H} vore höns: ${2 * H} ben. Det saknas ${B} − ${2 * H} = ${B - 2 * H} ben. Varje kanin ger 2 ben till, så det finns ${B - 2 * H} : 2 = ${st(k, 'kanin', 'kaniner')} och ${H} − ${k} = ${H - k} höns. Kontroll: ${H - k} · 2 + ${k} · 4 = ${B}.`,
      wrongs:[[fraga === 'b' ? H - k : k, `Det är antalet ${fraga === 'b' ? 'höns' : 'kaniner'}. Hur många ${fraga === 'b' ? 'kaniner' : 'höns'} är det?`], [B / 4, 'Då räknar du som om alla är kaniner. Hur många huvuden blir det då?']].filter(w => !near(w[0], fraga === 'b' ? k : H - k)) }); },

  /* Spår 2 */
  tvaSorter(){ const p = pick(PAR.slice(1)), H = rnd(15, 40), nb = rnd(3, H - 3), B = p.na * (H - nb) + p.nb * nb, fraga = pick(['a', 'b']), ans = fraga === 'a' ? H - nb : nb, d = p.nb - p.na;
    return numQ({ prompt:`${p.plats} ${parFraga(p, H, B)} Hur många ${fraga === 'a' ? p.a[1] : p.b[1]} är det?`, answer:ans,
      hints:[`Välj en strategi: pröva systematiskt i en tabell, eller tänk dig att alla är ${p.a[1]}. Hur många ${p.del} blir det då?`, `Alla ${p.a[1]}: ${H} · ${p.na} = ${H * p.na} ${p.del}. Det saknas ${B - H * p.na}. Varje ${p.b[0]} ger ${d} till.`],
      solution:`Om alla vore ${p.a[1]}: ${H} · ${p.na} = ${H * p.na} ${p.del}. Det saknas ${B} − ${H * p.na} = ${B - H * p.na}. ${d === 1 ? `Varje ${p.b[0]} ger 1 till, så det är ${nb} ${p.b[1]}` : `Varje ${p.b[0]} ger ${d} till: ${B - H * p.na} : ${d} = ${nb} ${p.b[1]}`} och ${H} − ${nb} = ${H - nb} ${p.a[1]}. Kontroll: ${H - nb} · ${p.na} + ${nb} · ${p.nb} = ${B}.`,
      wrongs:[[fraga === 'a' ? nb : H - nb, `Det är antalet ${fraga === 'a' ? p.b[1] : p.a[1]}. Hur många ${fraga === 'a' ? p.a[1] : p.b[1]} blir det?`], ...(d === 1 ? [] : [[B - H * p.na, `Det är antalet ${p.del} som saknas. Hur många ${p.del} till ger varje ${p.b[0]}?`]])].filter((w, i, A) => !near(w[0], ans) && A.findIndex(v => near(v[0], w[0])) === i) }); },
  /* Från gamla Elevguiden (PL.u2) */
  delar(){ /* Egna rimliga prisintervall: x är priset för den billigare varan */
    const [[dyr, billig, dyrB, billigB], rs, xf] = pick([[['en pizza', 'en läsk', 'pizzan', 'läsken'], [3, 4], () => 5 * rnd(4, 6)], [['en jacka', 'en mössa', 'jackan', 'mössan'], [3, 4], () => 10 * rnd(10, 25)], [['en cykel', 'en hjälm', 'cykeln', 'hjälmen'], [3, 4], () => 50 * rnd(5, 12)], [['ett par skor', 'ett par strumpor', 'skorna', 'strumporna'], [3, 4], () => 10 * rnd(5, 10)]]);
    const r = pick(rs), x = xf(), T = (r + 1) * x;
    const ord = { 2:'dubbelt så mycket', 3:'tre gånger så mycket', 4:'fyra gånger så mycket' }[r];
    return numQ({ instr:'Skriv svaret i kronor, bara talet.', prompt:`${cap(dyr)} och ${billig} kostar tillsammans ${numSp(T)} kr. ${cap(dyrB)} kostar ${ord} som ${billigB}. Vad kostar ${dyrB}?`, answer:r * x,
      hints:[`Rita en stapel för ${billigB} och ${r} lika stora staplar för ${dyrB}. Hur många lika delar blir det?`, `${r + 1} delar är ${numSp(T)} kr. En del: ${numSp(T)} : ${r + 1} = ${x} kr.`],
      solution:`${cap(billigB)}: x kr. ${cap(dyrB)}: ${r}x kr. x + ${r}x = ${numSp(T)}, så ${r + 1}x = ${numSp(T)} och x = ${x}. ${cap(dyrB)} kostar ${r} · ${x} = ${numSp(r * x)} kr.`,
      wrongs:[[x, `Det är vad ${billigB} kostar. ${cap(dyrB)} kostar ${ord}. Hur mycket är det?`], [r2(T / r), `Det är ${r + 1} lika delar, inte ${r}. Hur stor är en del?`]] }); },
  /* Från gamla Elevguiden (PL.u3) */
  spara(){ const s = pick([100, 150, 200, 250]), w = rnd(6, 16), have = pick([200, 400, 600]), goal = have + s * w, N = namn(), sak = pick(['en cykel', 'en mobil', 'ett par hörlurar', 'en skateboard']);
    return numQ({ instr:'Skriv svaret i veckor, bara talet.', prompt:`${N} vill köpa ${sak} som kostar ${numSp(goal)} kr. ${N} har redan ${have} kr och sparar ${s} kr i veckan. Hur många veckor tar det innan ${N} har råd?`, answer:w,
      hints:['Hur mycket pengar saknas?', `Det saknas ${numSp(goal)} − ${have} = ${numSp(goal - have)} kr. Hur många veckor tar det att spara det?`],
      solution:`${numSp(goal)} − ${have} = ${numSp(goal - have)} kr. ${numSp(goal - have)} : ${s} = ${w} veckor. Kontroll: ${have} + ${w} · ${s} = ${numSp(goal)}.`,
      wrongs:[[r2(goal / s), `Glöm inte de ${have} kr som ${N} redan har. Hur mycket saknas?`], [goal - have, 'Det är hur mycket som saknas, i kronor. Hur många veckor tar det?']] }); },
  /* Från gamla Elevguiden (PL.u1) */
  grasfro(){ const a = pick([10, 12, 15]), b = pick([6, 8, 10]), per = pick([20, 25, 30]), price = pick([79, 89, 99]), A = a * b, packs = Math.ceil(A / per);
    if (A % per === 0) return V.grasfro();
    return numQ({ instr:'Skriv svaret i kronor, bara talet.', prompt:`En gräsmatta är ${a} m lång och ${b} m bred. Ett paket gräsfrö räcker till ${per} m² och kostar ${price} kr. Vad kostar det att så hela gräsmattan?`, answer:packs * price,
      figure:FIG.rect(a, b, 'm'),
      hints:['Börja med en bild. Hur stor är gräsmattans area?', `Arean är ${a} · ${b} = ${A} m². ${A} : ${per} ${lik(r2(A / per), A / per)} ${fmt(r2(A / per))}. Kan du köpa en del av ett paket?`],
      solution:`${a} · ${b} = ${A} m². ${A} : ${per} ${lik(r2(A / per), A / per)} ${fmt(r2(A / per))}, så det behövs ${packs} paket. ${packs} · ${price} = ${numSp(packs * price)} kr.`,
      wrongs:[[r2(A / per * price), 'Du kan inte köpa en del av ett paket. Hur många hela paket behövs?'], [(packs - 1) * price, `${packs - 1} paket räcker till ${(packs - 1) * per} m². Räcker det till ${A} m²?`], [A * price, `Ett paket räcker till ${per} m², inte 1 m². Hur många paket behövs?`]] }); },

  /* Spår 3 */
  formel(){ const fraga = pick(['kaniner', 'höns']), opts = ['(B − 2H) : 2', '(4H − B) : 2', '(B − H) : 2', 'B : 4'], ratt = fraga === 'kaniner' ? opts[0] : opts[1];
    const H = rnd(8, 15), k = rnd(2, H - 2), B = 2 * H + 2 * k;
    return choiceQ({ instr:'Välj den formel som stämmer.', prompt:`Det finns höns och kaniner med H huvuden och B ben tillsammans. Vilken formel ger antalet ${fraga}?`, options:opts, answer:ratt,
      hints:[fraga === 'kaniner' ? 'Tänk dig att alla är höns. Hur många ben blir det, och hur många saknas?' : 'Tänk dig att alla är kaniner. Hur många ben blir det, och hur många för mycket är det?', `Pröva formlerna med ett exempel: ${H} huvuden och ${B} ben ger ${k} kaniner och ${H - k} höns.`],
      solution:fraga === 'kaniner' ? `Om alla vore höns skulle det vara 2H ben. Det saknas B − 2H ben, och varje kanin ger 2 till. Antalet kaniner är (B − 2H) : 2. Exempel: (${B} − ${2 * H}) : 2 = ${k}.` : `Om alla vore kaniner skulle det vara 4H ben, alltså 4H − B för många. Varje höna har 2 ben färre. Antalet höns är (4H − B) : 2. Exempel: (${4 * H} − ${B}) : 2 = ${H - k}.`,
      diagnose: () => `Inte riktigt. Pröva formeln du valde med H = ${H} och B = ${B}. Får du ${fraga === 'kaniner' ? k : H - k}?` }); },
  ingenLosning(){ const typ = pick(['udda', 'manga', 'fa']);
    const ok = () => { const H = rnd(8, 20), k = rnd(2, H - 2); return [H, 2 * H + 2 * k]; };
    let a, b; do { a = ok(); b = ok(); } while (a[0] === b[0]);
    const H = rnd(8, 20), B = typ === 'udda' ? 2 * H + 2 * rnd(2, H - 2) + 1 : typ === 'manga' ? 4 * H + 2 * rnd(1, 4) : 2 * H - 2 * rnd(1, 3);
    const txt = ([h, bb]) => `${h} huvuden och ${bb} ben`, ratt = txt([H, B]);
    return choiceQ({ instr:'Välj det som saknar lösning.', prompt:'Det finns höns och kaniner, minst en av varje. För vilket av fallen finns det ingen lösning?', options:[ratt, txt(a), txt(b)], answer:ratt,
      hints:['Hur många ben blir det som minst och som mest med H huvuden? Kan antalet ben vara udda?', 'Höns har 2 ben och kaniner 4 ben, så antalet ben är alltid jämnt och ligger mellan 2H och 4H.'],
      solution:{ udda:`${B} är udda. Både 2 och 4 är jämna, så antalet ben måste vara jämnt. Därför saknar ${ratt} lösning.`, manga:`Med ${H} huvuden blir det som mest ${4 * H} ben, om alla är kaniner. ${B} ben är för många, så ${ratt} saknar lösning.`, fa:`Med ${H} huvuden blir det minst ${2 * H} ben, om alla är höns. ${B} ben är för få, så ${ratt} saknar lösning.` }[typ] + ' De andra fallen går att lösa.',
      diagnose: () => 'Inte riktigt. Kontrollera tre saker: är antalet ben jämnt, är det mer än 2H och är det mindre än 4H?' }); },
  hittaFelet(){ const typ = pick(['ratt', 'ordning', 'motsatt']), N = namn();
    let x, a, b, c; do { ({ x, a, b, c } = talgata()); } while (typ === 'ordning' && (b % a !== 0 || b === 0));
    const steg = { ratt:`${c} − ${b} = ${c - b}. ${c - b} : ${a} = ${x}. Svar: ${x}.`, ordning:`${c} : ${a} = ${c / a}. ${c / a} − ${b} = ${negStr(c / a - b)}. Svar: ${negStr(c / a - b)}.`, motsatt:`${c} − ${b} = ${c - b}. ${c - b} · ${a} = ${(c - b) * a}. Svar: ${(c - b) * a}.` }[typ];
    const opts = { ratt:'Lösningen är rätt', ordning:'Stegen är gjorda i fel ordning', motsatt:'Ett steg har fel räknesätt' };
    return choiceQ({ instr:'Granska lösningen och välj.', prompt:`Jag tänker på ett tal. Jag multiplicerar det med ${a} och lägger till ${b}. Då får jag ${c}. ${N} arbetar baklänges: ”${steg}”`, options:Object.values(opts), answer:opts[typ],
      hints:['Kontrollera svaret: multiplicera med ' + a + ' och lägg till ' + b + '. Blir det ' + c + '?', 'Baklänges gör man det motsatta, i omvänd ordning. Det som gjordes sist ångras först.'],
      solution:{ ratt:`Kontroll: ${a} · ${x} + ${b} = ${c}. Lösningen är rätt: först ångras plus ${b}, sedan gånger ${a}.`, ordning:`Kontroll: ${a} · ${negPar(c / a - b)} + ${b} = ${negStr(a * (c / a - b) + b)}, inte ${c}. ${N} delade först, men plus ${b} gjordes sist och ska ångras först: (${c} − ${b}) : ${a} = ${x}.`, motsatt:`Kontroll: ${a} · ${(c - b) * a} + ${b} = ${a * (c - b) * a + b}, inte ${c}. Det motsatta till att multiplicera med ${a} är att dela med ${a}: ${c - b} : ${a} = ${x}.` }[typ],
      diagnose: () => `Inte riktigt. Sätt in ${N}s svar i talgåtan. Blir det ${c}? Om inte, vilket steg är fel?` }); },
  stolparRunt(){ const d = pick([2, 2.5, 3, 4, 5]), na = rnd(3, 8), nb = rnd(2, 6), a = d * na, b = d * nb, ans = 2 * (na + nb);
    return numQ({ prompt:`En rektangulär hage är ${fmt(a)} m lång och ${fmt(b)} m bred. Runt hela hagen ska det stå en stolpe var ${fmt(d)}:e meter, också i alla hörn. Hur många stolpar behövs?`.replace(`var ${fmt(d)}:e meter`, d === 2 ? 'varannan meter' : `med ${fmt(d)} m mellanrum`), answer:ans,
      figure:FIG.rect(fmt(a), fmt(b), 'm'),
      hints:['Rita hagen. Blir det likadant som med ett rakt staket, där det behövs en stolpe mer än antalet mellanrum?', `Omkretsen är ${fmt(2 * (a + b))} m, alltså ${fmt(2 * (a + b))} : ${fmt(d)} = ${ans} mellanrum. Staketet går runt och slutar där det började.`],
      solution:`Omkretsen: ${fmt(a)} + ${fmt(b)} + ${fmt(a)} + ${fmt(b)} = ${fmt(2 * (a + b))} m. ${fmt(2 * (a + b))} : ${fmt(d)} = ${ans} mellanrum. När staketet går runt är första och sista stolpen samma, så det blir lika många stolpar som mellanrum: ${ans}.`,
      wrongs:[[ans + 1, 'Det gäller för ett rakt staket. Här går staketet runt. Är första och sista stolpen samma?'], [ans + 4, 'Hörnstolparna är redan med när du räknar mellanrummen runt hela hagen. Hur många mellanrum finns det?'], [2 * (na + 1) + 2 * (nb + 1), 'Du räknade varje sida som ett eget staket. Då räknas hörnen två gånger. Hur många blir det om varje hörn räknas en gång?']] }); }
};

omrade({
  arskurs:9, amne:'matematik', omrade:'problemlosning', namn:'Problemlösning',
  vadKanDu:[
    { del:'matematik-ak9-matematisk-modell', spar:1, uppgift:M.anvand },
    { del:'matematik-ak9-valja-strategi', spar:1, uppgift:V.baklanges },
    { del:'matematik-ak9-matematisk-modell', spar:2, uppgift:M.bygga },
    { del:'matematik-ak9-valja-strategi', spar:2, uppgift:V.tvaSorter },
    { del:'matematik-ak9-matematisk-modell', spar:3, uppgift:M.battreModell },
    { del:'matematik-ak9-valja-strategi', spar:3, uppgift:V.stolparRunt }
  ],
  delar:{
    'matematik-ak9-matematisk-modell':{
      titel:'Bygga en modell',
      forklaring:[
        'En [[matematisk modell]] är en förenklad beskrivning av verkligheten, till exempel en formel eller en graf.',
        'Man [[förenkla]]r och gör [[antagande]]n, ställer upp modellen, räknar och tolkar. Ökar något lika mycket varje steg passar en [[linjär modell]], till exempel h = n + 9.',
        'Med modellen kan man [[förutsäga]] vad som händer. Sedan jämför man med verkligheten och [[värdera]]r modellen: stämmer den, och när slutar den stämma?',
        'En modell stämmer bara så länge antagandena stämmer. Den kan förbättras, till exempel om något minskar med samma faktor i stället för samma antal.'
      ],
      exempel:{ titel:'Exempel: ett torn av muggar', steg:['Mätning: 1 mugg ger 10 cm, 8 muggar ger 17 cm.','Ökning: (17 − 10) : 7 = 1 cm per mugg. Startvärde: 10 − 1 = 9 cm.','Modell: h = n + 9. Med 20 muggar: 20 + 9 = 29 cm.','För 1 m: n + 9 = 100 ger n = 91 muggar. Men ett så högt torn kan luta, och muggarna kan tryckas ihop.'] },
      ord:{
        'matematisk modell':'En formel eller graf som beskriver något i verkligheten.',
        'förenkla':'Bortse från detaljer som inte spelar så stor roll.',
        'antagande':'Något vi bestämmer att räkna som sant, för att kunna räkna.',
        'linjär modell':'En modell där något ökar eller minskar lika mycket för varje steg. Grafen är en rät linje.',
        'förutsäga':'Räkna ut vad som kommer att hända, med hjälp av modellen.',
        'värdera':'Bedöma hur bra något är, och när det fungerar.'
      },
      antal:8,
      spar:{
        1:[M.anvand, M.vadBetyder, M.antagande, M.okningPerSak],
        2:[M.hurManga, M.bygga, M.jamforMatning, M.orimlig],
        3:[M.battreModell, M.valjModell, M.narGransen, M.vilkenModell]
      },
      skriv:{
        uppgift:'Ett torn av likadana muggar mättes: 1 mugg 10,0 cm, 2 muggar 11,1 cm, 4 muggar 12,9 cm, 6 muggar 15,0 cm och 8 muggar 17,0 cm. Ställ upp en modell, använd den för att räkna ut hur många muggar som behövs för ett torn på 1 meter, och värdera modellen.',
        checklista:['Har du skrivit modellen och förklarat vad talen betyder?','Har du räknat ut antalet muggar för 1 meter?','Har du skrivit minst ett antagande som modellen bygger på?','Har du skrivit när modellen kan sluta stämma?'],
        exempel:'Du kan börja så här: ”Tornet blir ungefär 1 cm högre för varje mugg, så …”',
        modell:{
          1:'Tornet blir ungefär 1 cm högre för varje mugg. Med 1 mugg är det 10 cm, så modellen är h = n + 9. För 1 meter: n + 9 = 100, alltså 91 muggar. Men ett så högt torn kan luta eller välta.',
          2:'Från 1 till 8 muggar ökar höjden med 17 − 10 = 7 cm, alltså 1 cm per mugg. Modellen blir h = n + 9, där 1 är hur mycket varje ny mugg lägger till och 9 är det som blir kvar av den första muggen. För 100 cm: n + 9 = 100 ger n = 91 muggar. Modellen antar att alla muggar är likadana och att de inte trycks ihop. Med 91 muggar kan tornet luta eller välta, så modellen stämmer nog bara för lägre torn.',
          3:'Mätningarna ligger nästan på en rät linje: från 1 till 8 muggar ökar höjden med 7 cm, alltså 1,0 cm per mugg. Modellen h = n + 9 betyder att varje ny mugg lägger till 1 cm och att 9 cm är den första muggens höjd minus den kant som syns. Ett torn med 0 muggar finns inte, så modellen gäller bara för n ≥ 1. För 1 meter: n + 9 = 100 ger n = 91 muggar. Mätningen vid 2 muggar (11,1 cm) och 4 muggar (12,9 cm) avviker lite från modellen, kanske för att det är svårt att mäta exakt. Antaganden: alla muggar är likadana, de trycks inte ihop och tornet står rakt. Med 91 muggar blir tornet ostadigt och muggarna längst ner kan tryckas ihop, så förutsägelsen är osäker. En bättre kontroll vore att bygga ett torn med till exempel 30 muggar och mäta.'
        }
      }
    },
    'matematik-ak9-valja-strategi':{
      titel:'Välj och värdera strategi',
      forklaring:[
        'Samma problem kan lösas på flera sätt. En [[strategi]] är ett sätt att lösa ett problem.',
        'Vanliga strategier: [[rita]] en bild, gör en [[tabell]], [[pröva systematiskt]], [[arbeta baklänges]] eller ställ upp en [[ekvation]] eller formel.',
        'En bra strategi passar problemet. [[Värdera]] lösningar med tre frågor: Är den tydlig? Är den snabb? Fungerar den även när talen blir stora?',
        'Kontrollera alltid svaret genom att sätta in det i problemet.'
      ],
      exempel:{ titel:'Exempel: 20 huvuden och 56 ben, höns och kaniner', steg:['Tabell: 10 höns och 10 kaniner ger 20 + 40 = 60 ben, för många. Pröva fler höns.','Smart tanke: om alla vore höns blir det 40 ben. Det saknas 16 ben.','Varje kanin ger 2 ben till: 16 : 2 = 8 kaniner och 12 höns.','Kontroll: 12 · 2 + 8 · 4 = 24 + 32 = 56. Med stora tal fungerar den smarta tanken eller en ekvation bättre än att pröva.'] },
      ord:{
        'strategi':'Ett sätt att lösa ett problem.',
        'rita':'Göra en bild av problemet, så att det blir tydligt.',
        'tabell':'Rader och kolumner där du skriver det du prövar.',
        'pröva systematiskt':'Pröva i en ordning och ändra lite i taget.',
        'arbeta baklänges':'Börja med svaret och gör det motsatta, steg för steg tillbaka.',
        'ekvation':'En likhet med en okänd, till exempel 3x + 7 = 52.',
        'värdera':'Bedöma hur bra en lösning är.'
      },
      antal:8,
      spar:{
        1:[V.baklanges, V.stolpar, V.namnaStrategi, V.honsKaniner],
        2:[V.tvaSorter, V.delar, V.spara, V.grasfro],
        3:[V.formel, V.ingenLosning, V.hittaFelet, V.stolparRunt]
      }
    }
  }
});

})();
/* === SLUT: problemlosning === */
