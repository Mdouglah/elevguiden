/* ==========================================================
   ELEVGUIDEN – MATEMATIK ÅRSKURS 5
   Områden och delar som i Lektionsguiden (se innehall/struktur.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: taluppfattning-och-tals-anvandning === */
/* === OMRÅDE: taluppfattning-och-tals-anvandning (matematik åk 5) === */
/* Delat skrivs med / som i Lektionsguidens lektioner för åk 4–6 (till exempel 52 / 10). */
(function(){

/* ---------- Hjälpfunktioner ---------- */
/* Hundradelar som text: 25 -> 0,25, 40 -> 0,4 */
const H = n => fmt(n/100);
/* Hundradelar med två decimaler: 40 -> 0,40 */
const D2 = n => (n/100).toFixed(2).replace('.', ',');
/* Kronor med två decimaler när det behövs: 1250 öre -> 12,50 */
const KR = n => n % 100 === 0 ? numSp(n/100) : numSp(Math.floor(n/100)) + ',' + String(n % 100).padStart(2, '0');
const lcm = (a,b) => a*b/gcd(a,b);
/* Singular eller plural: pl(1, 'tiondel', 'tiondelar') -> 1 tiondel */
const pl = (n, en, fler) => `${n} ${n === 1 ? en : fler}`;
const tiond = n => pl(n, 'tiondel', 'tiondelar');
const hund = n => pl(n, 'hundradel', 'hundradelar');
const STEG = ['', 'Ett steg', 'Två steg', 'Tre steg'];
const stegOrd = m => m === 10 ? 1 : m === 100 ? 2 : 3;
const NAMN = ['Amira','Elias','Noah','Sara','Liam','Hiba','Omar','Maja','Leo','Nora'];
/* Siffrorna i ett tal i hundradelar: [tiotal, ental, tiondelar, hundradelar] */
const siffror = n => [Math.floor(n/1000)%10, Math.floor(n/100)%10, Math.floor(n/10)%10, n%10];
/* Vanligt fel vid subtraktion: minsta siffran från den största i varje kolumn */
const kolumnFel = (a,b) => { const x=siffror(a), y=siffror(b); return Math.abs(x[0]-y[0])*1000 + Math.abs(x[1]-y[1])*100 + Math.abs(x[2]-y[2])*10 + Math.abs(x[3]-y[3]); };
/* Vanligt fel vid addition: glömmer att växla */
const utanVaxling = (a,b) => { const x=siffror(a), y=siffror(b); return ((x[0]+y[0])%10)*1000 + ((x[1]+y[1])%10)*100 + ((x[2]+y[2])%10)*10 + (x[3]+y[3])%10; };

/* Figurer */
function hundraruta(k){
  let t = '';
  for (let i = 0; i < 100; i++) {
    const r = Math.floor(i/10), c = i % 10;
    t += `<rect x="${5 + c*14}" y="${5 + r*14}" width="14" height="14" stroke="currentColor" stroke-width="1" ${i < k ? 'style="fill:var(--n-terracotta-soft)"' : 'fill="none"'}/>`;
  }
  return `<svg viewBox="0 0 150 150" role="img" aria-label="En hundraruta med 100 små rutor i 10 rader. ${k} rutor är färgade.">${t}</svg>`;
}
/* Staplar: rader [[antal delar, antal färgade], …] */
function staplar(rader){
  let t = '';
  const besk = [];
  rader.forEach(([d, n], i) => {
    const y = 10 + i*44, w = 260 / d;
    for (let j = 0; j < d; j++) t += `<rect x="${10 + j*w}" y="${y}" width="${w}" height="28" stroke="currentColor" stroke-width="1.5" ${j < n ? 'style="fill:var(--n-terracotta-soft)"' : 'fill="none"'}/>`;
    besk.push(`stapel ${i+1} är delad i ${d} lika delar${n ? ` och ${n} är färgade` : ' och ingen är färgad'}`);
  });
  return `<svg viewBox="0 0 280 ${rader.length*44 + 6}" role="img" aria-label="Lika långa staplar: ${besk.join(', ')}.">${t}</svg>`;
}
/* Tallinje för decimaltal: lo och hi i hundradelar, n steg, prick vid steg nummer m */
function tallinjeDec(lo, hi, n, m){
  const x0 = 20, x1 = 280, X = i => x0 + i*(x1 - x0)/n;
  let t = '';
  for (let i = 0; i <= n; i++) {
    const stor = i === 0 || i === n;
    t += `<line x1="${X(i)}" y1="${stor ? 20 : 25}" x2="${X(i)}" y2="${stor ? 44 : 39}" stroke="currentColor" stroke-width="${stor ? 2.5 : 1.5}"/>`;
  }
  t += `<text x="${X(0)}" y="62" text-anchor="middle">${H(lo)}</text><text x="${X(n)}" y="62" text-anchor="middle">${H(hi)}</text>`;
  t += `<circle cx="${X(m)}" cy="32" r="6" style="fill:var(--n-terracotta-soft)"/>`;
  return `<svg viewBox="0 0 300 70" role="img" aria-label="En tallinje från ${H(lo)} till ${H(hi)} med ${n} lika stora steg. En prick står vid steg nummer ${m} från ${H(lo)}."><line x1="10" y1="32" x2="290" y2="32" stroke="currentColor" stroke-width="2"/>${t}</svg>`;
}

/* ---------- Del 1: Tiondelar och hundradelar (matematik-ak5-decimaltal) ---------- */
const D = {
  /* Spår 1 */
  lasaRuta(){ const k = Math.random() < .3 ? rnd(1,9)*10 : rnd(11,89), r = Math.floor(k/10), e = k % 10;
    return numQ({ prompt:'Hur stor del av hundrarutan är färgad? Skriv svaret som ett decimaltal.', answer:k/100, figure:hundraruta(k),
      hints:['Hela rutan har 100 små rutor. Hur många av dem är färgade?',`En hel rad är en tiondel. En liten ruta är en hundradel. Här är det ${pl(r, "rad", "rader")}${e ? ` och ${pl(e, "ruta", "rutor")} till` : ''}.`],
      solution:`${k} av 100 rutor är färgade. Det är ${hund(k)}, alltså ${H(k)}.`,
      wrongs:[[k,`Du skrev antalet rutor. Hur skriver du ${hund(k)} som decimaltal?`]] }); },
  siffransVarde(){ const [e, t, h] = shuffle([1,2,3,4,5,6,7,8,9]).slice(0,3), n = e*100 + t*10 + h, tio = Math.random() < .5;
    const plats = tio ? 'tiondelarnas' : 'hundradelarnas', ans = tio ? t : h;
    return numQ({ prompt:`Vilken siffra står på ${plats} plats i talet ${H(n)}?`, answer:ans,
      hints:['Vilken plats kommer direkt efter decimaltecknet?','Först efter kommat kommer tiondelarna. Sedan kommer hundradelarna.'],
      solution:`I ${H(n)} finns ${e} ental, ${tiond(t)} och ${hund(h)}. På ${plats} plats står ${ans}.`,
      wrongs:[[e,'Den siffran står före kommat. Den visar ental. Vad kommer efter kommat?'],[tio ? h : t,`Det är siffran på ${tio ? 'hundradelarnas' : 'tiondelarnas'} plats. Vilken plats kommer först efter kommat?`]] }); },
  jamforaTva(){ const t = rnd(2,8), a = t*10, b = Math.random() < .65 ? (t-1)*10 + rnd(1,9) : t*10 + rnd(1,9), stor = Math.max(a,b);
    return choiceQ({ instr:'Välj det tal som är störst.', prompt:`Vilket tal är störst, ${H(a)} eller ${H(b)}?`, options:[H(a), H(b), 'De är lika stora'], answer:H(stor),
      hints:[`Hur många hundradelar är ${H(a)}?`,`Skriv ${H(a)} med två decimaler: ${D2(a)}. Jämför sedan ${hund(a)} med ${hund(b)}.`],
      solution:`${H(a)} = ${D2(a)}, alltså ${hund(a)}. ${H(b)} är ${hund(b)}. ${hund(stor)} är mest, så ${H(stor)} är störst.`,
      diagnose: () => 'Inte riktigt. Ett tal är inte större för att det har fler siffror. Skriv båda talen med två decimaler. Vilket är störst då?' }); },
  delarTillDecimal(){ const t = rnd(1,9), h = rnd(1,9), ans = (t*10 + h)/100;
    return numQ({ prompt:`Skriv ${tiond(t)} och ${hund(h)} som ett decimaltal.`, answer:ans,
      hints:['Finns det några ental? Vad skriver du då före decimaltecknet?','Skriv 0 före kommat. Sedan kommer siffran för tiondelarna och sist siffran för hundradelarna.'],
      solution:`0 ental, ${tiond(t)} och ${hund(h)} blir 0,${t}${h}.`,
      wrongs:[[(h*10 + t)/100,'Siffrorna har bytt plats. Vilken plats kommer först efter decimaltecknet?'],[t + h/10,'Det finns inga ental. Vad skriver du före decimaltecknet?']] }); },

  /* Spår 2 */
  lasaTallinje(){ const lo = rnd(0,2)*100 + rnd(0,9)*10, h = rnd(1,9), ans = (lo + h)/100;
    return numQ({ prompt:'Vilket tal står pricken vid?', answer:ans, figure:tallinjeDec(lo, lo + 10, 10, h),
      hints:['Hur stort är varje litet steg mellan de två talen?',`Från ${H(lo)} till ${H(lo+10)} är det 10 steg. Varje steg är en hundradel, 0,01. Räkna stegen fram till pricken.`],
      solution:`Pricken står ${h} steg efter ${H(lo)}. ${D2(lo)} + 0,0${h} = ${H(lo+h)}.`,
      wrongs:[[(lo + h*10)/100,'Varje steg är inte en tiondel här. Hur långt är det mellan talen, och hur många steg finns det?']] }); },
  ordna(){ const t = rnd(3,8), v1 = t*10, v2 = (t-1)*10 + rnd(2,9), v3 = rnd(1,9), ratt = [v3, v2, v1];
    const txt = a => a.map(H).join(' < ');
    return choiceQ({ instr:'Välj den ordning som stämmer.', prompt:`Vilken ordning är från minst till störst? Talen är ${shuffle([v1,v2,v3]).map(H).join(', ')}.`,
      options:[txt(ratt), txt([v1, v2, v3]), txt([v3, v1, v2])], answer:txt(ratt),
      hints:[`Skriv alla tal med två decimaler. Vad blir ${H(v1)} då?`,`Med två decimaler: ${D2(v1)}, ${D2(v2)} och ${D2(v3)}. Vilket tal har minst hundradelar?`],
      solution:`Med två decimaler blir talen ${D2(v3)}, ${D2(v2)} och ${D2(v1)}. Ordningen är ${txt(ratt)}.`,
      diagnose: () => 'Inte riktigt. Skriv alla tal med två decimaler och jämför antalet hundradelar. Vilket tal är minst?' }); },
  skrivDecimal(){ if (Math.random() < .5) { const e = rnd(1,9), h = rnd(1,9);
      return numQ({ prompt:`Skriv ${e} ental, 0 tiondelar och ${hund(h)} som ett decimaltal.`, answer:e + h/100,
        hints:['Vilken siffra ska stå direkt efter decimaltecknet när det finns 0 tiondelar?',`Skriv ${e} före kommat. Sedan 0 för tiondelarna och ${h} för hundradelarna.`],
        solution:`${e} ental, 0 tiondelar och ${hund(h)} blir ${e},0${h}.`,
        wrongs:[[e + h/10,'Det finns 0 tiondelar. Vilken siffra ska stå direkt efter decimaltecknet?']] }); }
    let n; do { n = rnd(11,99); } while (n % 10 === 0);
    return numQ({ prompt:`Skriv ${hund(n)} som ett decimaltal.`, answer:n/100,
      hints:['Hur många hundradelar går det på en hel?',`100 hundradelar är en hel. ${hund(n)} är mindre än en hel, så du skriver 0 före kommat.`],
      solution:`${hund(n)} är mindre än en hel. Det skrivs ${H(n)}.`,
      wrongs:[[n/10,`${tiond(n)} är mer än en hel. Hur många hundradelar går det på en hel?`],[n,'Hur många hundradelar går det på en hel?']] }); },
  storstAvFyra(){ const t = rnd(3,8), vals = [t*10, (t-1)*10 + rnd(5,9), rnd(1,9)];
    vals.push(Math.random() < .5 ? t*10 + rnd(1,9) : (t-2)*10 + rnd(1,9));
    const stor = Math.max(...vals);
    return choiceQ({ instr:'Välj det tal som är störst.', prompt:`Vilket tal är störst: ${shuffle(vals).map(H).join(', ')}?`, options:vals.map(H), answer:H(stor),
      hints:['Skriv alla tal med två decimaler. Hur många hundradelar är varje tal?','Titta först på tiondelarna. Är de lika, titta på hundradelarna.'],
      solution:`Med två decimaler: ${vals.slice().sort((a,b)=>a-b).map(D2).join(', ')}. Störst är ${H(stor)}.`,
      diagnose: () => 'Inte riktigt. Fler siffror betyder inte ett större tal. Jämför tiondelarna först. Vilket tal har flest tiondelar?' }); },

  /* Spår 3 */
  mittEmellan(){ const lo = rnd(0,4)*100 + rnd(0,8)*10, hi = lo + 10, ans = (lo + 5)/100;
    return numQ({ prompt:`Vilket tal ligger mitt emellan ${H(lo)} och ${H(hi)}?`, answer:ans,
      hints:['Skriv båda talen med två decimaler. Hur många hundradelar är det mellan dem?',`${D2(lo)} och ${D2(hi)} har 10 hundradelar mellan sig. Mitt emellan är 5 hundradelar från ${D2(lo)}.`],
      solution:`Mellan ${D2(lo)} och ${D2(hi)} är det 10 hundradelar. Hälften är 5 hundradelar. ${D2(lo)} + 0,05 = ${H(lo+5)}.`,
      wrongs:[[(lo + hi)/100,'Du lade ihop talen. Ligger svaret mellan dem?']] }); },
  hittaFelet(){ const t = rnd(3,8), b = (t-1)*10 + rnd(1,9), a = t*10, namn = pick(NAMN);
    const ratt = `${namn} har fel. ${H(a)} är ${hund(a)}. Det är mer än ${hund(b)}.`;
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${namn} säger att ${H(b)} är större än ${H(a)}, eftersom ${b} är större än ${t}. Vad stämmer?`,
      options:[ratt, `${namn} har rätt. Ett tal med fler siffror är alltid större.`, `${namn} har fel. Talen är lika stora.`], answer:ratt,
      hints:['Hur många hundradelar är varje tal?',`Skriv ${H(a)} med två decimaler: ${D2(a)}.`],
      solution:`${H(a)} = ${D2(a)}, alltså ${hund(a)}. ${H(b)} är ${hund(b)}. ${H(a)} är störst. ${namn} jämförde siffrorna som hela tal.`,
      diagnose: () => 'Inte riktigt. Skriv talen med lika många decimaler. Vilket har flest hundradelar?' }); },
  nastaHundradel(){ const e = rnd(0,3), a = rnd(1,8), lo = e*100 + a*10 + 9;
    return numQ({ prompt:`Räkna hundradelar framåt: ${H(lo-2)}, ${H(lo-1)}, ${H(lo)}, … Vilket tal kommer sedan?`, answer:(lo + 1)/100,
      hints:['Vad händer när du har 9 hundradelar och lägger till en hundradel till?','10 hundradelar är lika mycket som 1 tiondel. Växla, så att tiondelarna blir en mer.'],
      solution:`${H(lo)} + 0,01 = ${D2(lo+1)} = ${H(lo+1)}. 10 hundradelar blir 1 tiondel.`,
      wrongs:[[e + (a*100 + 10)/1000,'Efter 9 hundradelar kommer 10 hundradelar. Hur många tiondelar är 10 hundradelar?']] }); },
  narmastEtt(){ const v1 = rnd(7,9)*10, v2 = Math.random() < .6 ? v1 + rnd(1,9) : v1 - rnd(1,9), v3 = v1/10, vals = [v1, v2, v3];
    const bast = Math.max(...vals);
    return choiceQ({ instr:'Välj det tal som ligger närmast 1.', prompt:`Vilket tal ligger närmast 1: ${shuffle(vals).map(H).join(', ')}?`, options:vals.map(H), answer:H(bast),
      hints:['Hur mycket fattas till 1 för varje tal?','1 är 100 hundradelar. Skriv talen med två decimaler och räkna hur många hundradelar som fattas.'],
      solution:`Det som fattas till 1: ${vals.map(v => `${H(v)} → ${H(100 - v)}`).join(', ')}. Minst fattas för ${H(bast)}.`,
      diagnose: () => 'Inte riktigt. Räkna hur många hundradelar som fattas till 1 för varje tal. Var fattas minst?' })
  }
};

/* ---------- Del 2: Likvärdiga bråk (matematik-ak5-likvardiga-brak) ---------- */
/* Ett bråk a/b som inte går att förkorta, med b från listan */
const bas = lista => { let a, b; do { b = pick(lista); a = rnd(1, b-1); } while (gcd(a,b) !== 1); return [a, b]; };
const DELNAMN = { 2:'halva', 3:'tredjedel', 4:'fjärdedel', 5:'femtedel', 6:'sjättedel' };
const L = {
  /* Spår 1 */
  stapelForlang(){ const [a, b] = bas([2,3,4,5]), k = pick([2,3]);
    return numQ({ prompt:`I den övre stapeln är ${a}/${b} färgat. Den undre stapeln är lika lång men delad i ${b*k} delar. Hur många av de ${b*k} delarna ska färgas för att det ska bli lika mycket?`, answer:a*k,
      figure:staplar([[b, a], [b*k, 0]]),
      hints:['Hur många små delar går det på en av de stora delarna?',`Varje stor del blir ${k} små delar. Då blir ${a} stora delar ${a} · ${k} små delar.`],
      solution:`Varje del delas i ${k}. ${a} · ${k} = ${a*k}. Alltså är ${a}/${b} = ${a*k}/${b*k}.`,
      wrongs:[[a,'Delarna i den undre stapeln är mindre. Behövs det fler eller färre delar för att det ska bli lika mycket?']] }); },
  forlang(){ const [a, b] = bas([2,3,4,5,6]), k = rnd(2,4);
    return numQ({ prompt:`Skriv talet som saknas: ${a}/${b} = ?/${b*k}`, answer:a*k,
      hints:[`Nämnaren ${b} blev ${b*k}. Gånger vilket tal?`,`${b} · ${k} = ${b*k}. Gör samma sak med täljaren: ${a} · ${k}.`],
      solution:`${b} · ${k} = ${b*k}. Täljaren multipliceras med samma tal: ${a} · ${k} = ${a*k}. ${a}/${b} = ${a*k}/${b*k}.`,
      wrongs:[[a + b*k - b,'Du lade till lika mycket uppe och nere. Ska du lägga till eller multiplicera?']] }); },
  arDeLika(){ const [a, b] = bas([2,3,4,5]), k = pick([2,3]), sant = Math.random() < .5;
    const p = sant ? a*k : a + k, q = sant ? b*k : b + k, ja = 'Ja, de är lika stora', nej = 'Nej, de är olika stora';
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`Är ${a}/${b} och ${p}/${q} likvärdiga bråk?`, options:[ja, nej, 'Det går inte att veta'], answer:sant ? ja : nej,
      hints:['Kan du multiplicera täljaren och nämnaren i det första bråket med samma tal och få det andra?',`Prova: ${a} · ${k} = ${a*k} och ${b} · ${k} = ${b*k}. Blir det ${p}/${q}?`],
      solution: sant ? `${a} · ${k} = ${p} och ${b} · ${k} = ${q}. Båda multipliceras med ${k}, så ${a}/${b} = ${p}/${q}.`
                     : `${p}/${q} får du om du lägger till ${k} uppe och nere. Det ger inte samma värde. ${a}/${b} = ${a*k}/${b*k}, inte ${p}/${q}.`,
      diagnose: () => 'Inte riktigt. Bråken är likvärdiga bara om täljaren och nämnaren har multiplicerats med samma tal. Går det här?' }); },
  halften(){ const n = rnd(3,6), ratt = `${n}/${2*n}`;
    return choiceQ({ instr:'Välj det bråk som stämmer.', prompt:'Vilket bråk är lika mycket som 1/2?', options:[ratt, `${n+1}/${2*n}`, `${n}/${n+2}`], answer:ratt,
      hints:['Hur stor ska täljaren vara jämfört med nämnaren när bråket är en halv?','Ett bråk är lika med 1/2 när täljaren är hälften av nämnaren.'],
      solution:`Hälften av ${2*n} är ${n}. Därför är ${ratt} = 1/2. Du kan också förlänga: 1 · ${n} = ${n} och 2 · ${n} = ${2*n}.`,
      diagnose: () => 'Inte riktigt. Är täljaren precis hälften av nämnaren i det bråk du valde?' }); },

  /* Spår 2 */
  saknasNamnare(){ const [a, b] = bas([2,3,4,5,6,7,8,9]), k = rnd(2,6);
    return numQ({ prompt:`Skriv talet som saknas: ${a}/${b} = ${a*k}/?`, answer:b*k,
      hints:[`Täljaren ${a} blev ${a*k}. Gånger vilket tal?`,`${a} · ${k} = ${a*k}. Gör samma sak med nämnaren: ${b} · ${k}.`],
      solution:`Täljaren multipliceras med ${k}. Nämnaren också: ${b} · ${k} = ${b*k}. ${a}/${b} = ${a*k}/${b*k}.`,
      wrongs:[[b + a*k - a,'Du lade till lika mycket uppe och nere. Hur många gånger större blev täljaren?']] }); },
  forkorta(){ const [a, b] = bas([2,3,4,5,6,7,8,9,10]), k = rnd(2,6);
    return fracQ({ instr:'Skriv svaret som ett bråk, till exempel 2/3. Förkorta så långt det går.', prompt:`Förkorta ${a*k}/${b*k} så långt det går.`, answer:{n:a, d:b},
      hints:[`Vilket tal går både ${a*k} och ${b*k} att dividera med?`,`Dividera både täljaren och nämnaren med ${k}.`],
      solution:`${a*k} / ${k} = ${a} och ${b*k} / ${k} = ${b}. ${a*k}/${b*k} = ${a}/${b}. Det går inte att förkorta mer.` }); },
  saknasTaljare(){ const [a, b] = bas([2,3,4,5,6,8]), k = rnd(2,5), fel = a*k - (b*k - b);
    return numQ({ prompt:`Skriv talet som saknas: ${a*k}/${b*k} = ?/${b}`, answer:a,
      hints:[`Nämnaren ${b*k} blev ${b}. Delat med vilket tal?`,`${b*k} / ${k} = ${b}. Gör samma sak med täljaren: ${a*k} / ${k}.`],
      solution:`Nämnaren divideras med ${k}. Täljaren också: ${a*k} / ${k} = ${a}. ${a*k}/${b*k} = ${a}/${b}.`,
      wrongs: fel > 0 ? [[fel,'Du drog bort lika mycket uppe och nere. Ska du dra bort eller dividera?']] : [] }); },
  granskaFel(){ const [a, b] = bas([3,4,5,6,7,8]), namn = pick(NAMN), ratt = 'Nej. Täljaren och nämnaren ska multipliceras med samma tal.';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${namn} skriver ${a}/${b} = ${a+1}/${b+1}, eftersom båda talen blev 1 större. Stämmer det?`,
      options:[ratt, 'Ja. Båda talen blev lika mycket större.', 'Ja. Det blir alltid lika stort om man gör samma sak uppe och nere.'], answer:ratt,
      hints:['Hur förlänger man ett bråk? Lägger man till eller multiplicerar man?',`Förläng ${a}/${b} med 2: ${a*2}/${b*2}. Liknar det ${a+1}/${b+1}?`],
      solution:`Att lägga till 1 uppe och nere ändrar bråkets värde. ${a}/${b} och ${a+1}/${b+1} är olika stora. Likvärdiga bråk får du genom att multiplicera båda med samma tal, till exempel ${a}/${b} = ${a*2}/${b*2}.`,
      diagnose: () => 'Inte riktigt. Rita två lika långa staplar och prova. Slutar de färgade delarna på samma ställe?' }); },

  /* Spår 3 */
  inteLikvardig(){ const [a, b] = bas([2,3,4,5,6]), ks = shuffle([2,3,4,5]).slice(0,3), m = rnd(1,4), fejk = `${a+m}/${b+m}`;
    return choiceQ({ instr:'Välj det bråk som inte är lika stort.', prompt:`Vilket bråk är inte likvärdigt med ${a}/${b}?`, options:[...ks.map(k => `${a*k}/${b*k}`), fejk], answer:fejk,
      hints:['Förkorta varje bråk så långt det går. Blir det samma bråk?',`Ett likvärdigt bråk får du när täljaren och nämnaren multipliceras med samma tal. Gäller det för ${fejk}?`],
      solution:`${ks.map(k => `${a*k}/${b*k}`).join(', ')} är alla ${a}/${b} förlängt. ${fejk} får du om du lägger till ${m} uppe och nere, och det ändrar värdet.`,
      diagnose: () => 'Inte riktigt. Det bråket går att förkorta till samma bråk. Vilket bråk går inte det?' }); },
  antalInom(){ const [a, b] = bas([2,3,4,5]), N = b*rnd(4,8) + rnd(0,b-1), ans = Math.floor(N/b) - 1;
    const namnare = []; for (let k = 2; b*k <= N; k++) namnare.push(b*k);
    return numQ({ prompt:`Förläng ${a}/${b} med 2, 3, 4 och så vidare. Hur många av de nya bråken får en nämnare som är högst ${N}?`, answer:ans,
      hints:['Vilka nämnare får du när du förlänger? Skriv upp dem.',`Nämnarna blir ${b*2}, ${b*3}, ${b*4} och så vidare. Hur många av dem är ${N} eller mindre?`],
      solution:`Nämnarna blir ${andList(namnare.map(String))}. Det är ${ans} bråk.`,
      wrongs:[[ans + 1,`Räknade du med ${a}/${b}? Det bråket är inte förlängt.`]] }); },
  kedja(){ const [a, b] = bas([2,3,4,5]), k1 = rnd(2,4), k2 = pick([2,3,4,5,6].filter(x => x !== k1)), fel = a*k1 + b*k2 - b*k1;
    return numQ({ prompt:`Skriv talet som saknas: ${a*k1}/${b*k1} = ?/${b*k2}`, answer:a*k2,
      hints:['Förkorta först det första bråket så långt det går. Vad blir det?',`${a*k1}/${b*k1} = ${a}/${b}. Förläng sedan ${a}/${b} så att nämnaren blir ${b*k2}.`],
      solution:`Förkorta: ${a*k1}/${b*k1} = ${a}/${b}. Förläng med ${k2}: ${a}/${b} = ${a*k2}/${b*k2}.`,
      wrongs: fel > 0 ? [[fel,'Du ändrade täljaren lika mycket som nämnaren. Förkorta först, och förläng sedan.']] : [] }); },
  varfor(){ const b = pick([3,4,5]), a = rnd(1,b-1);
    const ratt = `Varje ${DELNAMN[b]} delas i två lika delar. Det blir dubbelt så många delar, men varje del är hälften så stor.`;
    return choiceQ({ instr:'Välj den förklaring som stämmer.', prompt:`Varför är ${a}/${b} och ${a*2}/${b*2} lika stora?`,
      options:[ratt, 'Man lägger till lika mycket uppe och nere, och det ändrar inte värdet.', `De är inte lika stora. ${a*2}/${b*2} är större, eftersom talen är större.`], answer:ratt,
      hints:[`Rita en stapel delad i ${b} delar. Vad händer om du delar varje del i två?`,'Fler delar betyder mindre delar. Hur mycket av stapeln är färgat?'],
      solution:`När varje ${DELNAMN[b]} delas i två blir det ${b*2} delar och ${a*2} färgade. Delarna är hälften så stora, så lika mycket är färgat. Därför multiplicerar man båda med 2.`,
      diagnose: () => 'Inte riktigt. Rita två lika långa staplar och jämför. Vad händer med storleken på delarna?' }); }
};

/* ---------- Del 3: Jämföra och storleksordna bråk (matematik-ak5-jamfora-brak) ---------- */
const val = ([n, d]) => n / d;
const brk = ([n, d]) => `${n}/${d}`;
const tvaOlika = (lo, hi) => { const a = rnd(lo, hi); let b; do { b = rnd(lo, hi); } while (b === a); return [a, b]; };
function treOrdningar(lista){ /* lista: tre tal i ordning från minst till störst, som text */
  const ratt = lista.join(' < '), omv = lista.slice().reverse().join(' < '), mitt = [lista[1], lista[0], lista[2]].join(' < ');
  return { ratt, options:[ratt, omv, mitt] };
}
const J = {
  /* Spår 1 */
  sammaNamnare(){ const n = rnd(4,12), [a, b] = tvaOlika(1, n-1), stor = Math.max(a,b);
    return choiceQ({ instr:'Välj det bråk som är störst.', prompt:`Vilket bråk är störst, ${a}/${n} eller ${b}/${n}?`, options:[`${a}/${n}`, `${b}/${n}`, 'De är lika stora'], answer:`${stor}/${n}`,
      hints:['Bråken har samma nämnare. Vad betyder det om delarnas storlek?','Delarna är lika stora. Jämför hur många delar det är: titta på täljarna.'],
      solution:`Båda bråken har nämnaren ${n}, så delarna är lika stora. ${stor} delar är fler än ${Math.min(a,b)}. ${stor}/${n} är störst.`,
      diagnose: () => 'Inte riktigt. När nämnaren är samma jämför du täljarna. Vilken täljare är störst?' }); },
  sammaTaljare(){ const a = rnd(1,4), [m, n] = tvaOlika(a+1, 12), stor = Math.min(m,n);
    return choiceQ({ instr:'Välj det bråk som är störst.', prompt:`Vilket bråk är störst, ${a}/${m} eller ${a}/${n}?`, options:[`${a}/${m}`, `${a}/${n}`, 'De är lika stora'], answer:`${a}/${stor}`,
      hints:['Bråken har samma täljare. Vilka delar är störst, de med liten eller stor nämnare?',`Tänk på en pizza. Är en ${stor}-del eller en ${Math.max(m,n)}-del störst?`],
      solution:`Täljarna är lika. Ju färre delar det hela är delat i, desto större är varje del. ${a}/${stor} är störst.`,
      diagnose: () => 'Inte riktigt. En stor nämnare betyder många små delar. Vilket bråk har de största delarna?' }); },
  jamforHalften(){ let d, n; do { d = rnd(3,12); n = rnd(1,d-1); } while (2*n === d);
    const mer = 2*n > d, ratt = mer ? 'Mer än 1/2' : 'Mindre än 1/2';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Är ${n}/${d} mer eller mindre än 1/2?`, options:['Mer än 1/2', 'Mindre än 1/2', 'Exakt 1/2'], answer:ratt,
      hints:[`Hur mycket är hälften av ${d}?`,`Hälften av ${d} är ${fmt(d/2)}. Är ${n} mer eller mindre än ${fmt(d/2)}?`],
      solution:`Hälften av ${d} är ${fmt(d/2)}. ${n} är ${mer ? 'mer' : 'mindre'} än ${fmt(d/2)}. Därför är ${n}/${d} ${mer ? 'mer' : 'mindre'} än 1/2.`,
      diagnose: () => 'Inte riktigt. Räkna ut hälften av nämnaren och jämför med täljaren.' }); },
  ordnaSamma(){ const n = rnd(5,12), t = shuffle(Array.from({length:n-1}, (_, i) => i+1)).slice(0,3).sort((a,b) => a-b);
    const o = treOrdningar(t.map(x => `${x}/${n}`));
    return choiceQ({ instr:'Välj den ordning som stämmer.', prompt:`Ordna från minst till störst: ${shuffle(t).map(x => `${x}/${n}`).join(', ')}.`, options:o.options, answer:o.ratt,
      hints:['Alla bråk har samma nämnare. Vad jämför du då?','Jämför täljarna. Minst täljare ger minst bråk.'],
      solution:`Nämnaren är ${n} i alla bråk. Täljarna i ordning: ${t.join(', ')}. Alltså ${o.ratt}.`,
      diagnose: () => 'Inte riktigt. Ordningen ska börja med det minsta bråket. Vilken täljare är minst?' }); },

  /* Spår 2 */
  viaHalften(){ let a, b, c, d; do { b = rnd(3,12); a = rnd(1,b-1); d = rnd(3,12); c = rnd(1,d-1); } while (!(2*a < b && 2*c > d) || b === d);
    const x = `${a}/${b}`, y = `${c}/${d}`, opts = Math.random() < .5 ? [x, y] : [y, x];
    return choiceQ({ instr:'Välj det bråk som är störst.', prompt:`Vilket bråk är störst, ${opts[0]} eller ${opts[1]}?`, options:[x, y, 'De är lika stora'], answer:y,
      hints:['Jämför varje bråk med 1/2. Är det mer eller mindre än hälften?',`Hälften av ${b} är ${fmt(b/2)}, och hälften av ${d} är ${fmt(d/2)}.`],
      solution:`${x} är mindre än 1/2, eftersom ${a} är mindre än ${fmt(b/2)}. ${y} är mer än 1/2, eftersom ${c} är mer än ${fmt(d/2)}. Därför är ${y} störst.`,
      diagnose: () => 'Inte riktigt. Jämför båda bråken med 1/2. Vilket är mer än hälften?' }); },
  fattas(){ const [d, e] = tvaOlika(3, 12), stor = Math.max(d,e), x = `${d-1}/${d}`, y = `${e-1}/${e}`;
    return choiceQ({ instr:'Välj det bråk som är störst.', prompt:`Vilket bråk är störst, ${x} eller ${y}?`, options:[x, y, 'De är lika stora'], answer:`${stor-1}/${stor}`,
      hints:['Hur mycket fattas till 1 hel för varje bråk?',`Det fattas 1/${d} och 1/${e}. Vilken bit är minst?`],
      solution:`Till 1 hel fattas 1/${d} och 1/${e}. 1/${stor} är den minsta biten. Där fattas minst, så ${stor-1}/${stor} är störst.`,
      diagnose: () => 'Inte riktigt. Det fattas en del i båda. Vilken av de två delarna är minst?' }); },
  liknamniga(){ let a, b, c, d; do { [b, d] = tvaOlika(2, 6); a = rnd(1,b-1); c = rnd(1,d-1); } while (a*d === b*c);
    const M = lcm(b,d), x = `${a}/${b}`, y = `${c}/${d}`, stor = a*d > c*b ? x : y;
    return choiceQ({ instr:'Välj det bråk som är störst.', prompt:`Gör bråken liknämniga. Vilket är störst, ${x} eller ${y}?`, options:[x, y, 'De är lika stora'], answer:stor,
      hints:[`Vilken nämnare kan både ${b} och ${d} förlängas till?`,`Förläng till ${M}-delar: ${x} = ${a*M/b}/${M} och ${y} = ${c*M/d}/${M}.`],
      solution:`${x} = ${a*M/b}/${M} och ${y} = ${c*M/d}/${M}. Nu har bråken samma nämnare. ${stor} är störst.`,
      diagnose: () => 'Inte riktigt. Förläng båda bråken till samma nämnare och jämför täljarna.' }); },
  ordnaTolftedelar(){ const LISTA = [[1,2],[1,3],[2,3],[1,4],[3,4],[1,6],[5,6],[5,12],[7,12],[1,12],[11,12]];
    const t = shuffle(LISTA).slice(0,3).sort((p,q) => val(p) - val(q)), o = treOrdningar(t.map(brk));
    return choiceQ({ instr:'Välj den ordning som stämmer.', prompt:`Ordna från minst till störst: ${shuffle(t).map(brk).join(', ')}.`, options:o.options, answer:o.ratt,
      hints:['Kan du skriva alla bråk som tolftedelar?',`Förläng till nämnaren 12: ${t.map(p => `${brk(p)} = ${p[0]*12/p[1]}/12`).join(', ')}.`],
      solution:`Som tolftedelar: ${t.map(p => `${p[0]*12/p[1]}/12`).join(', ')}. Ordningen blir ${o.ratt}.`,
      diagnose: () => 'Inte riktigt. Skriv alla bråk som tolftedelar och jämför täljarna.' }); },

  /* Spår 3 */
  storaTal(){ if (Math.random() < .5) { const [d, e] = tvaOlika(10, 20), stor = Math.max(d,e), x = `${d-1}/${d}`, y = `${e-1}/${e}`;
      return choiceQ({ instr:'Välj det bråk som är störst.', prompt:`Vilket bråk är störst, ${x} eller ${y}? Välj ett snabbt sätt att jämföra.`, options:[x, y, 'De är lika stora'], answer:`${stor-1}/${stor}`,
        hints:['Hur mycket fattas till 1 hel för varje bråk?',`Det fattas 1/${d} och 1/${e}. Vilken bit är minst?`],
        solution:`Till 1 hel fattas 1/${d} och 1/${e}. Minst fattas för ${stor-1}/${stor}, så det är störst.`,
        diagnose: () => 'Inte riktigt. Det fattas en del i båda. Vilken del är minst?' }); }
    let a, b, c, d; do { b = rnd(9,20); a = rnd(2,b-1); d = rnd(9,20); c = rnd(2,d-1); } while (!(2*a > b && 2*c < d) || b === d || 2*a - b > 3 || d - 2*c > 3);
    const x = `${a}/${b}`, y = `${c}/${d}`, opts = Math.random() < .5 ? [x, y] : [y, x];
    return choiceQ({ instr:'Välj det bråk som är störst.', prompt:`Vilket bråk är störst, ${opts[0]} eller ${opts[1]}? Välj ett snabbt sätt att jämföra.`, options:[x, y, 'De är lika stora'], answer:x,
      hints:['Jämför varje bråk med 1/2.',`Hälften av ${b} är ${fmt(b/2)}, och hälften av ${d} är ${fmt(d/2)}.`],
      solution:`${x} är mer än 1/2, eftersom ${a} är mer än ${fmt(b/2)}. ${y} är mindre än 1/2, eftersom ${c} är mindre än ${fmt(d/2)}. ${x} är störst.`,
      diagnose: () => 'Inte riktigt. Jämför båda bråken med 1/2. Vilket är mer än hälften?' }); },
  mellan(){ const b = rnd(3,9), a = rnd(1,b-2), c = a + 1, ratt = `${2*a+1}/${2*b}`;
    return choiceQ({ instr:'Välj det bråk som stämmer.', prompt:`Vilket bråk ligger mellan ${a}/${b} och ${c}/${b}?`, options:[ratt, `${c}/${b-1}`, `${a}/${b+1}`], answer:ratt,
      hints:[`Förläng båda bråken med 2. Vad blir de då?`,`${a}/${b} = ${2*a}/${2*b} och ${c}/${b} = ${2*c}/${2*b}. Vilket bråk ligger mellan dem?`],
      solution:`${a}/${b} = ${2*a}/${2*b} och ${c}/${b} = ${2*c}/${2*b}. Mellan dem ligger ${ratt}. ${c}/${b-1} är större än ${c}/${b}, och ${a}/${b+1} är mindre än ${a}/${b}.`,
      diagnose: () => 'Inte riktigt. Förläng båda bråken med 2, så ser du ett bråk mellan dem.' }); },
  pastaende(){ const [d, e] = tvaOlika(5, 12), stor = Math.max(d,e), lit = Math.min(d,e), namn = pick(NAMN);
    const ratt = `Nej. ${stor-1}/${stor} är störst, för 1/${stor} är en mindre bit än 1/${lit}.`;
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${namn} säger att ${d-1}/${d} och ${e-1}/${e} är lika stora, eftersom det bara fattas en del i båda. Stämmer det?`,
      options:[ratt, 'Ja. Det fattas en del i båda, så de är lika stora.', `Nej. ${lit-1}/${lit} är störst, för talen är mindre.`], answer:ratt,
      hints:['Det fattas en del i båda. Är delarna lika stora?',`Jämför 1/${d} och 1/${e}. Vilken bit är minst?`],
      solution:`I ${d-1}/${d} fattas 1/${d}, och i ${e-1}/${e} fattas 1/${e}. 1/${stor} är minst. Där fattas minst, så ${stor-1}/${stor} är störst.`,
      diagnose: () => 'Inte riktigt. Delarna som fattas är olika stora. Vilken del är minst?' }); },
  narmastEtt(){ let t; do { t = [0,1,2].map(() => { let d, k; do { d = rnd(4,12); k = rnd(1,3); } while (k >= d || gcd(d-k, d) !== 1); return [d-k, d]; }); }
    while (new Set(t.map(p => (p[1]-p[0])/p[1])).size < 3 || new Set(t.map(brk)).size < 3);
    const bast = t.slice().sort((p,q) => (p[1]-p[0])/p[1] - (q[1]-q[0])/q[1])[0];
    return choiceQ({ instr:'Välj det bråk som ligger närmast 1.', prompt:`Vilket bråk ligger närmast 1 hel: ${t.map(brk).join(', ')}?`, options:t.map(brk), answer:brk(bast),
      hints:['Hur mycket fattas till 1 hel för varje bråk?',`Det fattas ${t.map(p => `${p[1]-p[0]}/${p[1]}`).join(', ')}. Vilken av dem är minst?`],
      solution:`Det som fattas: ${t.map(p => `${brk(p)} → ${p[1]-p[0]}/${p[1]}`).join(', ')}. Minst fattas för ${brk(bast)}.`,
      diagnose: () => 'Inte riktigt. Räkna ut hur mycket som fattas till 1 för varje bråk och jämför.' }); }
};

/* ---------- Del 4: Gånger och delat med 10, 100 och 1000 (matematik-ak5-ganger-och-delat-med-tio) ---------- */
const TIO = [10, 100, 1000];
const G = {
  /* Spår 1 */
  heltalGanger(){ const a = rnd(2,99), m = pick([10,100]), ans = a*m, annat = m === 10 ? 100 : 10;
    return numQ({ prompt:`Räkna ut ${a} · ${m}.`, answer:ans,
      hints:[`Åt vilket håll flyttar siffrorna när du multiplicerar med ${m}?`,`Med ${m} flyttar varje siffra ${STEG[stegOrd(m)].toLowerCase()} åt vänster. Tomma platser fylls med nollor.`],
      solution:`Varje siffra flyttar ${STEG[stegOrd(m)].toLowerCase()} åt vänster. ${a} · ${m} = ${numSp(ans)}.`,
      wrongs:[[a*annat,`Hur många steg flyttar siffrorna med ${m}? Hur många nollor har ${m}?`]] }); },
  heltalDelat(){ const q = rnd(2,99), m = pick([10,100]), n = q*m, annat = m === 10 ? 100 : 10;
    return numQ({ prompt:`Räkna ut ${numSp(n)} / ${m}.`, answer:q,
      hints:[`Åt vilket håll flyttar siffrorna när du dividerar med ${m}?`,`Med ${m} flyttar varje siffra ${STEG[stegOrd(m)].toLowerCase()} åt höger.`],
      solution:`Varje siffra flyttar ${STEG[stegOrd(m)].toLowerCase()} åt höger. ${numSp(n)} / ${m} = ${q}.`,
      wrongs:[[n/annat,`Hur många steg flyttar siffrorna med ${m}?`],[n*m,'Du multiplicerade. Åt vilket håll flyttar siffrorna när du dividerar?']] }); },
  decimalGanger10(){ let v; do { v = rnd(11,99); } while (v % 10 === 0);
    const e = Math.floor(v/10), t = v % 10;
    return numQ({ prompt:`Räkna ut ${fmt(v/10)} · 10.`, answer:v,
      hints:['Varje siffra blir värd tio gånger mer. Åt vilket håll flyttar den?',`${e} ental blir ${e} tiotal. ${tiond(t)} blir ${t} ental. Decimaltecknet står still.`],
      solution:`Varje siffra flyttar ett steg åt vänster. ${fmt(v/10)} · 10 = ${v}.`,
      wrongs:[[v/10,`${fmt(v/10)}0 är samma tal som ${fmt(v/10)}. En nolla sist i ett decimaltal ändrar inte värdet. Hur flyttar siffrorna i stället?`],[v*10,'Med 10 flyttar siffrorna bara ett steg. Var hamnar entalssiffran?']] }); },
  steg(){ const m = pick(TIO), s = stegOrd(m), ganger = Math.random() < .5, a = ganger ? rnd(2,99) : rnd(2,99)*m;
    const hall = ganger ? 'vänster' : 'höger', annat = ganger ? 'höger' : 'vänster', s2 = s === 1 ? 2 : s - 1, ratt = `${STEG[s]} åt ${hall}`;
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Du räknar ${numSp(a)} ${ganger ? '·' : '/'} ${numSp(m)}. Hur flyttar siffrorna?`,
      options:[ratt, `${STEG[s]} åt ${annat}`, `${STEG[s2]} åt ${hall}`], answer:ratt,
      hints:[`Hur många nollor har ${numSp(m)}? Så många steg flyttar siffrorna.`,'Gånger gör talet större: siffrorna flyttar åt vänster. Delat gör talet mindre: siffrorna flyttar åt höger.'],
      solution:`${numSp(m)} har ${s} ${s === 1 ? 'nolla' : 'nollor'}. ${ganger ? 'Gånger' : 'Delat'} betyder att siffrorna flyttar ${STEG[s].toLowerCase()} åt ${hall}.`,
      diagnose: () => 'Inte riktigt. Blir talet större eller mindre? Och hur många nollor har talet du räknar med?' }); },

  /* Spår 2 */
  decGanger(){ let h; do { h = rnd(101,999); } while (h % 10 === 0);
    const m = pick(TIO), ans = h*m/100;
    return numQ({ prompt:`Räkna ut ${H(h)} · ${numSp(m)}.`, answer:ans,
      hints:[`Hur många steg flyttar siffrorna när du multiplicerar med ${numSp(m)}?`,`${STEG[stegOrd(m)]} åt vänster. Decimaltecknet står still, och tomma platser före det fylls med nollor.`],
      solution:`Varje siffra flyttar ${STEG[stegOrd(m)].toLowerCase()} åt vänster. ${H(h)} · ${numSp(m)} = ${numSp(ans)}.`,
      wrongs: TIO.filter(x => x !== m).map(x => [h*x/100, `Det blir om du räknar med ${numSp(x)}. Hur många steg ska siffrorna flytta med ${numSp(m)}?`]) }); },
  decDelat(){ let n; do { n = rnd(12,999); } while (n % 10 === 0);
    const m = pick(TIO), ans = n/m;
    return numQ({ prompt:`Räkna ut ${n} / ${numSp(m)}.`, answer:ans,
      hints:[`Åt vilket håll och hur många steg flyttar siffrorna när du dividerar med ${numSp(m)}?`,`${STEG[stegOrd(m)]} åt höger. Fyll tomma platser efter decimaltecknet med nollor${m === 1000 && n < 100 ? ', till exempel 0,0…' : ''}.`],
      solution:`Varje siffra flyttar ${STEG[stegOrd(m)].toLowerCase()} åt höger. ${n} / ${numSp(m)} = ${fmt(ans)}.`,
      wrongs: TIO.filter(x => x !== m).map(x => [n/x, `Det blir om du dividerar med ${numSp(x)}. Hur många steg ska siffrorna flytta med ${numSp(m)}?`]) }); },
  saknas(){ let v; do { v = rnd(11,99); } while (v % 10 === 0);
    const m = pick(TIO), r = v*m/10;
    return numQ({ prompt:`Vilket tal saknas? ${fmt(v/10)} · ? = ${numSp(r)}`, answer:m,
      hints:[`Hur många steg har siffrorna flyttat från ${fmt(v/10)} till ${numSp(r)}?`,'Ett steg är · 10, två steg är · 100 och tre steg är · 1 000.'],
      solution:`Siffrorna har flyttat ${STEG[stegOrd(m)].toLowerCase()} åt vänster. ${fmt(v/10)} · ${numSp(m)} = ${numSp(r)}.`,
      wrongs: TIO.filter(x => x !== m).map(x => [x, `${fmt(v/10)} · ${numSp(x)} = ${numSp(v*x/10)}. Hur många steg har siffrorna flyttat här?`]) }); },
  priser(){ const typ = rnd(0,2);
    if (typ === 0) { const X = rnd(20,90);
      return numQ({ instr:'Skriv svaret som ett tal (kronor).', prompt:`Ett paket med 100 klistermärken kostar ${X} kr. Vad kostar ett klistermärke?`, answer:X/100,
        hints:['Ska du multiplicera eller dividera för att få priset för ett?',`Dividera med 100: siffrorna flyttar två steg åt höger.`],
        solution:`${X} / 100 = ${H(X)}. Ett klistermärke kostar ${D2(X)} kr.`,
        wrongs:[[X/10,'Det är priset för 10 klistermärken. Hur många steg ska siffrorna flytta med 100?'],[X*100,'Priset för ett ska vara mindre. Ska du multiplicera eller dividera?']] }); }
    if (typ === 1) { const X = rnd(15,60)*100;
      return numQ({ instr:'Skriv svaret som ett tal (kronor).', prompt:`Skolan köper 1 000 pennor för ${numSp(X)} kr. Vad kostar en penna?`, answer:X/1000,
        hints:['Ska du multiplicera eller dividera för att få priset för en?','Dividera med 1 000: siffrorna flyttar tre steg åt höger.'],
        solution:`${numSp(X)} / 1 000 = ${fmt(X/1000)}. En penna kostar ${KR(X/10)} kr.`,
        wrongs:[[X/100,'Det är priset för 10 pennor. Hur många steg ska siffrorna flytta med 1 000?']] }); }
    const p = rnd(3,15)*50;
    return numQ({ instr:'Skriv svaret som ett tal (kronor).', prompt:`Ett suddgummi kostar ${KR(p)} kr. Vad kostar 100 suddgummin?`, answer:p,
      hints:['Ska du multiplicera eller dividera?','Multiplicera med 100: siffrorna flyttar två steg åt vänster.'],
      solution:`${KR(p)} · 100 = ${numSp(p)}. 100 suddgummin kostar ${numSp(p)} kr.`,
      wrongs:[[p/10,'Det är priset för 10 suddgummin. Hur många steg ska siffrorna flytta med 100?']] }); },

  /* Spår 3 */
  kedja(){ let v; do { v = rnd(11,99); } while (v % 10 === 0);
    const m1 = pick([100,1000]), m2 = pick([10,100].filter(x => x < m1)), mellan = v*m1/10, ans = mellan/m2;
    return numQ({ prompt:`Räkna ut ${fmt(v/10)} · ${numSp(m1)} / ${m2}.`, answer:ans,
      hints:['Ta ett steg i taget. Vad blir det första steget?',`${fmt(v/10)} · ${numSp(m1)} = ${numSp(mellan)}. Dividera sedan med ${m2}.`],
      solution:`${fmt(v/10)} · ${numSp(m1)} = ${numSp(mellan)}. ${numSp(mellan)} / ${m2} = ${numSp(ans)}. Siffrorna flyttar totalt ${stegOrd(m1) - stegOrd(m2) === 1 ? 'ett steg' : 'två steg'} åt vänster.`,
      wrongs:[[mellan,`Det är svaret efter första steget. Vad händer när du dividerar med ${m2}?`]] }); },
  hurMangaGanger(){ let v; do { v = rnd(11,99); } while (v % 10 === 0);
    const m = pick(TIO);
    return numQ({ prompt:`Hur många gånger större är ${numSp(v*m/10)} än ${fmt(v/10)}?`, answer:m,
      hints:['Hur många steg har siffrorna flyttat åt vänster?','Ett steg betyder 10 gånger större, två steg 100 gånger och tre steg 1 000 gånger.'],
      solution:`Siffrorna har flyttat ${STEG[stegOrd(m)].toLowerCase()} åt vänster. ${fmt(v/10)} · ${numSp(m)} = ${numSp(v*m/10)}. Talet är ${numSp(m)} gånger större.`,
      wrongs: TIO.filter(x => x !== m).map(x => [x, `Räkna stegen igen. Var står siffran ${Math.floor(v/10)} i de två talen?`]) }); },
  laggTillNolla(){ let v; do { v = rnd(11,99); } while (v % 10 === 0);
    const namn = pick(NAMN), ratt = `Nej. ${fmt(v/10)}0 är samma tal som ${fmt(v/10)}. Rätt svar är ${v}.`;
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${namn} säger: ”${fmt(v/10)} · 10 = ${fmt(v/10)}0. Man lägger bara till en nolla.” Stämmer det?`,
      options:[ratt, 'Ja. När man multiplicerar med 10 lägger man alltid till en nolla.', `Nej. Rätt svar är ${H(v)}.`], answer:ratt,
      hints:[`Är ${fmt(v/10)}0 större än ${fmt(v/10)}?`,'Varje siffra ska bli värd tio gånger mer. Åt vilket håll flyttar siffrorna?'],
      solution:`En nolla sist i ett decimaltal ändrar inte värdet. Siffrorna ska flytta ett steg åt vänster: ${fmt(v/10)} · 10 = ${v}. Regeln om att lägga till en nolla fungerar bara för hela tal.`,
      diagnose: () => 'Inte riktigt. Är talet du valde tio gånger större än det första talet?' }); },
  vikt(){ const sak = pick(['ark papper','gem','pärlor']);
    /* Rimliga vikter: ett ark ca 4–6 g, ett gem ca 0,5–1,5 g, en pärla ca 0,1–0,9 g */
    const X = sak === 'ark papper' ? rnd(40,60)*100 : sak === 'gem' ? rnd(5,15)*100 : rnd(1,9)*100;
    return numQ({ instr:'Skriv svaret som ett tal (gram).', prompt:`1 000 ${sak} väger ${numSp(X)} g. Hur mycket väger 10 ${sak}?`, answer:X/100,
      hints:['Hur många gånger färre är 10 än 1 000?','1 000 / 10 = 100. Dividera vikten med 100.'],
      solution:`10 är 100 gånger färre än 1 000. ${numSp(X)} / 100 = ${fmt(X/100)}. 10 ${sak} väger ${fmt(X/100)} g.`,
      wrongs:[[X/10,'Det är vikten för 100 stycken. Hur många gånger färre är 10 än 1 000?'],[X/1000,'Det är vikten för en. Hur mycket väger 10?']] }); }
};

/* ---------- Del 5: Addition och subtraktion med decimaltal (matematik-ak5-rakna-med-decimaltal) ---------- */
const utanNoll = (lo, hi) => { let n; do { n = rnd(lo, hi); } while (n % 10 === 0); return n; };
const A = {
  /* Spår 1 */
  plusTiondelar(){ let a, b; do { a = utanNoll(11,59); b = utanNoll(11,39); } while (a%10 + b%10 >= 10);
    return numQ({ prompt:`Räkna ut ${fmt(a/10)} + ${fmt(b/10)}.`, answer:(a+b)/10,
      hints:['Ställ upp talen så att decimaltecknen står under varandra. Vilka siffror räknar du först?',`Tiondelar för sig: ${a%10} + ${b%10} = ${a%10 + b%10}. Ental för sig: ${Math.floor(a/10)} + ${Math.floor(b/10)} = ${Math.floor(a/10) + Math.floor(b/10)}.`],
      solution:`Tiondelar: ${a%10} + ${b%10} = ${a%10 + b%10}. Ental: ${Math.floor(a/10)} + ${Math.floor(b/10)} = ${Math.floor(a/10) + Math.floor(b/10)}. Svaret är ${fmt((a+b)/10)}.`,
      wrongs:[[a+b,'Var ska decimaltecknet stå i svaret?']] }); },
  minusTiondelar(){ let a, b; do { a = utanNoll(31,99); b = utanNoll(11,a-10); } while (a%10 < b%10 || Math.floor(a/10) <= Math.floor(b/10));
    return numQ({ prompt:`Räkna ut ${fmt(a/10)} − ${fmt(b/10)}.`, answer:(a-b)/10,
      hints:['Ställ upp med decimaltecken under decimaltecken. Börja från höger. Vad blir tiondelarna?',`Tiondelar: ${a%10} − ${b%10} = ${a%10 - b%10}. Ental: ${Math.floor(a/10)} − ${Math.floor(b/10)} = ${Math.floor(a/10) - Math.floor(b/10)}.`],
      solution:`Tiondelar: ${a%10} − ${b%10} = ${a%10 - b%10}. Ental: ${Math.floor(a/10)} − ${Math.floor(b/10)} = ${Math.floor(a/10) - Math.floor(b/10)}. Svaret är ${fmt((a-b)/10)}.`,
      wrongs:[[a-b,'Var ska decimaltecknet stå i svaret?']] }); },
  fyllUt(){ const a = utanNoll(11,69), b = utanNoll(101,299), ans = (a*10 + b)/100;
    return numQ({ prompt:`Räkna ut ${fmt(a/10)} + ${H(b)}.`, answer:ans,
      hints:['Hur många decimaler har talen? Fyll ut så att de har lika många.',`${fmt(a/10)} = ${D2(a*10)}. Ställ upp ${D2(a*10)} + ${D2(b)} med decimaltecknen under varandra.`],
      solution:`${fmt(a/10)} = ${D2(a*10)}. ${D2(a*10)} + ${D2(b)} = ${D2(a*10 + b)}.`,
      wrongs:[[(a + b)/100,`Decimaltecknen hamnade inte under varandra. Fyll ut ${fmt(a/10)} med en nolla. Vad blir det?`]] }); },
  overslag(){ const tal = () => { let n; do { n = utanNoll(11,89); } while (n % 10 === 5); return n; };
    let a, b, o, plus; do { a = tal(); b = tal(); plus = Math.random() < .5; o = plus ? Math.round(a/10) + Math.round(b/10) : Math.round(a/10) - Math.round(b/10); } while (o < 1);
    const ratt = `Ungefär ${o}`;
    return choiceQ({ instr:'Välj det överslag som stämmer.', prompt:`Gör ett överslag. Ungefär hur mycket är ${fmt(a/10)} ${plus ? '+' : '−'} ${fmt(b/10)}?`,
      options:[ratt, `Ungefär ${o*10}`, `Ungefär ${fmt(o/10)}`], answer:ratt,
      hints:['Avrunda varje tal till närmaste hela tal. Vad blir det?',`${fmt(a/10)} är ungefär ${Math.round(a/10)}, och ${fmt(b/10)} är ungefär ${Math.round(b/10)}.`],
      solution:`${Math.round(a/10)} ${plus ? '+' : '−'} ${Math.round(b/10)} = ${o}. Svaret blir ungefär ${o}.`,
      diagnose: () => 'Inte riktigt. Avrunda talen till hela tal och räkna. Är svaret rimligt?' }); },

  /* Spår 2 */
  plusVaxla(){ let a, b; do { a = Math.random() < .5 ? utanNoll(11,79)*10 : utanNoll(101,799); b = utanNoll(101,799); } while (utanVaxling(a,b) === a + b);
    const fel = utanVaxling(a,b);
    return numQ({ prompt:`Räkna ut ${H(a)} + ${H(b)}.`, answer:(a+b)/100,
      hints:['Gör ett överslag först. Ställ sedan upp med decimaltecknen under varandra. Har talen lika många decimaler?',`Skriv ${D2(a)} + ${D2(b)}. Räkna från höger. 10 hundradelar växlar du till 1 tiondel.`],
      solution:`${D2(a)} + ${D2(b)} = ${D2(a+b)}. Överslag: ${Math.round(a/100)} + ${Math.round(b/100)} = ${Math.round(a/100) + Math.round(b/100)}.`,
      wrongs:[[fel/100,'Glömde du att växla? 10 hundradelar är 1 tiondel, och 10 tiondelar är 1 hel.']] }); },
  minusOlika(){ let a, b; do { a = utanNoll(31,99)*10; b = utanNoll(105, a - 50); } while (kolumnFel(a,b) === a - b);
    return numQ({ prompt:`Räkna ut ${fmt(a/100)} − ${H(b)}.`, answer:(a-b)/100,
      hints:['Talen har olika många decimaler. Vad gör du då?',`Fyll ut med en nolla: ${D2(a)} − ${D2(b)}. Räkna från höger och växla när det behövs.`],
      solution:`${D2(a)} − ${D2(b)} = ${D2(a-b)}. Kontroll: ${D2(a-b)} + ${D2(b)} = ${D2(a)}.`,
      wrongs:[[kolumnFel(a,b)/100,'Du tog den minsta siffran från den största i varje kolumn. Fyll ut med en nolla och växla. Vad blir hundradelarna då?']] }); },
  prisTillbaka(){ const ore = () => pick([25,50,75,90,95]), p1 = rnd(5,25)*100 + ore(), p2 = rnd(3,15)*100 + ore(), sak = pick([['ett block','en penna'],['en tidning','en dricka'],['en macka','en frukt'],['ett pussel','en kortlek']]);
    const ans = (5000 - p1 - p2)/100;
    return numQ({ instr:'Skriv svaret som ett tal (kronor).', prompt:`Du köper ${sak[0]} för ${KR(p1)} kr och ${sak[1]} för ${KR(p2)} kr. Du betalar med 50 kr. Hur mycket får du tillbaka?`, answer:ans,
      hints:['Ta det i två steg. Vad kostar allt tillsammans?',`${KR(p1)} + ${KR(p2)} = ${KR(p1+p2)} kr. Räkna sedan 50,00 − ${KR(p1+p2)}.`],
      solution:`${KR(p1)} + ${KR(p2)} = ${KR(p1+p2)} kr. 50,00 − ${KR(p1+p2)} = ${KR(5000-p1-p2)} kr.`,
      wrongs:[[(p1+p2)/100,'Det är vad allt kostar. Hur mycket blir kvar av 50 kr?']] }); },
  matt(){ let a, b; do { a = utanNoll(150,480); b = utanNoll(25,95); } while (kolumnFel(a,b) === a - b);
    const namn = pick(NAMN);
    return numQ({ instr:'Skriv svaret som ett tal (meter).', prompt:`Ett snöre är ${H(a)} m långt. ${namn} klipper av ${H(b)} m. Hur långt är snöret nu?`, answer:(a-b)/100,
      hints:['Vilket räknesätt passar? Gör ett överslag först.',`Ställ upp ${D2(a)} − ${D2(b)} med decimaltecknen under varandra. Växla när det behövs.`],
      solution:`${D2(a)} − ${D2(b)} = ${D2(a-b)}. Snöret är ${H(a-b)} m långt.`,
      wrongs:[[kolumnFel(a,b)/100,'Du tog den minsta siffran från den största i varje kolumn. Behöver du växla?'],[(a+b)/100,'Snöret blir kortare. Ska du lägga till eller dra bort?']] }); },

  /* Spår 3 */
  sifferGata(){ const T = rnd(3,10), a = utanNoll(105, T*100 - 105), ans = Math.round((T - a/100)*100)/100;
    return numQ({ prompt:`Vilket tal ska du lägga till ${H(a)} för att få ${T}?`, answer:ans,
      hints:['Vilket räknesätt kan du använda för att ta reda på det som fattas?',`Räkna ${T} − ${H(a)}. Skriv ${T} som ${T},00.`],
      solution:`${T},00 − ${D2(a)} = ${D2(T*100 - a)}. Kontroll: ${D2(a)} + ${D2(T*100 - a)} = ${T},00.`,
      wrongs:[[Math.round((T + a/100)*100)/100,`Du lade ihop talen. Ska svaret vara större eller mindre än ${T}?`],[kolumnFel(T*100, a)/100,'Du tog den minsta siffran från den största i varje kolumn. Fyll ut med nollor och växla.']] }); },
  granskaFel(){ let a, b; do { a = utanNoll(31,99)*10; b = utanNoll(105, a - 50); } while (kolumnFel(a,b) === a - b);
    const namn = pick(NAMN), fel = kolumnFel(a,b);
    return numQ({ prompt:`${namn} räknade ${fmt(a/100)} − ${H(b)} och fick ${H(fel)}. Vad är rätt svar?`, answer:(a-b)/100,
      hints:[`Kontrollera med addition: blir ${H(fel)} + ${H(b)} lika med ${fmt(a/100)}?`,`Fyll ut med en nolla: ${D2(a)} − ${D2(b)}. Växla från tiondelarna när hundradelarna inte räcker.`],
      solution:`${D2(a)} − ${D2(b)} = ${D2(a-b)}. ${namn} tog den minsta siffran från den största i varje kolumn i stället för att växla.`,
      wrongs:[[fel/100,`Det är svaret som ${namn} fick. Kontrollera med addition. Blir det rätt?`]] }); },
  treTal(){ const a = utanNoll(105,599), b = Math.random() < .5 ? utanNoll(11,59)*10 : utanNoll(105,499), c = utanNoll(105, a + b - 50), ans = (a + b - c)/100;
    return numQ({ prompt:`Räkna ut ${H(a)} + ${H(b)} − ${H(c)}.`, answer:ans,
      hints:['Räkna från vänster. Vad blir den första additionen?',`${H(a)} + ${H(b)} = ${H(a+b)}. Dra sedan bort ${H(c)}.`],
      solution:`${D2(a)} + ${D2(b)} = ${D2(a+b)}. ${D2(a+b)} − ${D2(c)} = ${D2(a+b-c)}.`,
      wrongs:[[(a + b + c)/100,'Det sista räknesättet är minus. Ska du lägga till eller dra bort?'],[(a - b - c)/100 > 0 ? (a - b - c)/100 : -1,'Det andra räknesättet är plus. Läs uttrycket igen.']] }); },
  jamforSummor(){ let a, b, c, d; do { a = utanNoll(105,499); b = Math.random() < .5 ? utanNoll(11,49)*10 : utanNoll(105,399); c = Math.random() < .5 ? utanNoll(11,49)*10 : utanNoll(105,499); d = utanNoll(105,399); }
    while (a + b === c + d || Math.abs((a + b) - (c + d)) > 60 || Math.round(a/100) + Math.round(b/100) !== Math.round(c/100) + Math.round(d/100));
    const x = `${H(a)} + ${H(b)}`, y = `${H(c)} + ${H(d)}`, stor = a + b > c + d ? x : y;
    return choiceQ({ instr:'Välj den summa som är störst.', prompt:`Vilken summa är störst: ${x} eller ${y}?`, options:[x, y, 'Summorna är lika stora'], answer:stor,
      hints:['Överslaget blir lika för båda. Vad behöver du göra då?',`Räkna ut båda summorna noga med uppställning. Ställ decimaltecken under decimaltecken.`],
      solution:`${x} = ${H(a+b)} och ${y} = ${H(c+d)}. ${stor} är störst. Överslaget räckte inte här, så du behövde räkna noga.`,
      diagnose: () => 'Inte riktigt. Räkna ut båda summorna noga och jämför.' }); }
};

/* ---------- Del 6: Samma tal – tre sätt (matematik-ak5-brak-decimal-procent) ---------- */
const PROC = [10,20,25,30,40,50,60,70,75,80,90];
const P = {
  /* Spår 1 */
  rutaProcent(){ const k = rnd(1,19)*5;
    return numQ({ instr:'Skriv svaret i procent.', prompt:'Hur många procent av hundrarutan är färgad?', answer:k, figure:hundraruta(k),
      hints:['Hur många små rutor finns det i hela hundrarutan?','Varje liten ruta är 1 %. Räkna de färgade rutorna. En hel rad är 10 rutor.'],
      solution:`${k} av 100 rutor är färgade. ${hund(k)} är ${k} %.`,
      wrongs:[[k/100,`Det är decimaltalet. Hur många procent är ${hund(k)}?`]] }); },
  enkelBrak(){ const [n, d] = pick([[1,2],[1,4],[3,4],[1,10],[3,10],[7,10],[9,10]]), ans = n*100/d;
    return numQ({ instr:'Skriv svaret i procent.', prompt:`Skriv ${n}/${d} i procent.`, answer:ans,
      hints:['Procent betyder hundradelar. Hur många hundradelar är bråket?',`Förläng så att nämnaren blir 100: ${n}/${d} = ${ans}/100.`],
      solution:`${n}/${d} = ${ans}/100 = ${ans} %.`,
      wrongs: d === 10 ? [[n,`${n}/10 är ${tiond(n)}. Hur många hundradelar är det?`]] : [] }); },
  decimalProcent(){ const v = pick([10,20,30,40,50,60,70,80,90,25,75]);
    return numQ({ instr:'Skriv svaret i procent.', prompt:`Skriv ${H(v)} i procent.`, answer:v,
      hints:[`Hur många hundradelar är ${H(v)}?`,`Skriv ${H(v)} med två decimaler: ${D2(v)}. Det är ${hund(v)}.`],
      solution:`${H(v)} = ${D2(v)} = ${hund(v)} = ${v} %.`,
      wrongs: v % 10 === 0 ? [[v/10,`${H(v)} är ${tiond(v/10)}. Hur många hundradelar är det?`]] : [] }); },
  parIhop(){ const p = pick(PROC);
    return choiceQ({ instr:'Välj det decimaltal som stämmer.', prompt:`Vilket decimaltal är lika mycket som ${p} %?`, options:[H(p), fmt(p/10), fmt(p/1000)], answer:H(p),
      hints:['Procent betyder hundradelar. Hur många hundradelar är det?',`${p} % är ${hund(p)}. Hur skriver du ${hund(p)} som decimaltal?`],
      solution:`${p} % = ${hund(p)} = ${H(p)}.`,
      diagnose: () => 'Inte riktigt. 100 % är en hel, alltså 1. Ska svaret vara mindre eller större än 1?' }); },

  /* Spår 2 */
  procentTillBrak(){ const p = pick(PROC), g = gcd(p, 100);
    return fracQ({ instr:'Skriv svaret som ett bråk, till exempel 2/3. Förkorta så långt det går.', prompt:`Skriv ${p} % som ett bråk.`, answer:{n:p/g, d:100/g},
      hints:[`${p} % är ${hund(p)}. Hur skriver du det som bråk?`,`${p}/100. Förkorta: dividera både täljaren och nämnaren med ${g}.`],
      solution:`${p} % = ${p}/100. Dividera båda med ${g}: ${p/g}/${100/g}.` }); },
  brakTillDecimal(){ const [n, d] = pick([[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[3,10],[7,10],[9,10]]), ans = n/d;
    return numQ({ prompt:`Skriv ${n}/${d} som decimaltal.`, answer:ans,
      hints:['Kan du förlänga bråket så att nämnaren blir 10 eller 100?',`${n}/${d} = ${n*100/d}/100. Hur skriver du det som decimaltal?`],
      solution:`${n}/${d} = ${n*100/d}/100 = ${fmt(ans)}.`,
      wrongs: d < 10 ? [[d/10, `${fmt(d/10)} är ${tiond(d)}. Hur många hundradelar är ${n}/${d}?`], [(n*10 + d)/100 < 1 ? (n*10 + d)/100 : -1, 'Siffrorna i bråket blir inte decimalerna. Förläng så att nämnaren blir 100.']] : [] }); },
  jamforOlika(){ const FR = [[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[3,10],[7,10],[9,10]];
    let f, dv, pv; do { f = pick(FR); const fv = f[0]*100/f[1]; dv = fv + pick([-10,-5,-3,3,5,10]); pv = fv + pick([-10,-5,-3,3,5,10]);
      var ok = dv > 0 && dv < 100 && pv > 0 && pv < 100 && new Set([fv, dv, pv]).size === 3; var vals = [fv, dv, pv]; } while (!ok);
    const txt = [brk(f), H(dv), `${pv} %`], stor = txt[vals.indexOf(Math.max(...vals))];
    return choiceQ({ instr:'Välj det tal som är störst.', prompt:`Vilket är störst: ${shuffle(txt).join(', ')}?`, options:txt, answer:stor,
      hints:['Skriv alla tre på samma sätt, till exempel som procent.',`${brk(f)} = ${vals[0]} %, ${H(dv)} = ${dv} %.`],
      solution:`Som procent: ${brk(f)} = ${vals[0]} %, ${H(dv)} = ${dv} % och ${pv} %. Störst är ${stor}.`,
      diagnose: () => 'Inte riktigt. Skriv om alla tre till procent och jämför.' }); },
  vardag(){ const typ = rnd(0,2);
    if (typ === 0) { let k; do { k = rnd(11,89); } while (k % 10 === 0);
      return numQ({ instr:'Skriv svaret som ett decimaltal.', prompt:`Av 100 elever cyklar ${k} till skolan. Hur stor del är det som decimaltal?`, answer:k/100,
        hints:['Hur många hundradelar av eleverna cyklar?',`${k} av 100 är ${hund(k)}.`],
        solution:`${k} av 100 = ${hund(k)} = ${H(k)}.`,
        wrongs:[[k,'Det är antalet elever. Hur skriver du hundradelar som decimaltal?']] }); }
    if (typ === 1) { const [n, d] = pick([[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[3,10],[7,10]]), namn = pick(NAMN);
      return numQ({ instr:'Skriv svaret i procent.', prompt:`${namn} har läst ${n}/${d} av en bok. Hur många procent av boken har ${namn} läst?`, answer:n*100/d,
        hints:['Förläng bråket så att nämnaren blir 100.',`${n}/${d} = ${n*100/d}/100.`],
        solution:`${n}/${d} = ${n*100/d}/100 = ${n*100/d} %.`,
        wrongs:[] }); }
    const p = pick(PROC), g = gcd(p,100);
    return fracQ({ instr:'Skriv svaret som ett bråk, till exempel 2/3. Förkorta så långt det går.', prompt:`Batteriet i en surfplatta visar ${p} %. Hur stor del av batteriet är laddat? Skriv det som ett bråk.`, answer:{n:p/g, d:100/g},
      hints:[`${p} % är ${hund(p)}. Hur skriver du det som bråk?`,`${p}/100. Dividera både täljaren och nämnaren med ${g}.`],
      solution:`${p} % = ${p}/100 = ${p/g}/${100/g}.` }); },

  /* Spår 3 */
  knepigaBrak(){ const [n, d] = pick([[1,5],[3,5],[1,20],[3,20],[7,20],[1,25],[3,25],[1,8],[3,8],[5,8],[1,50],[3,50]]), ans = n*100/d;
    return numQ({ instr:'Skriv svaret i procent.', prompt:`Skriv ${n}/${d} i procent.`, answer:ans,
      hints:['Vilket tal kan du multiplicera nämnaren med för att få 100?', d === 8 ? `1/8 är hälften av 1/4. 1/4 är 25 %. Hur mycket är hälften av 25 %?` : `${d} · ${100/d} = 100. Förläng: ${n}/${d} = ${ans}/100.`],
      solution: d === 8 ? `1/8 är hälften av 1/4 = 25 %, alltså 12,5 %. ${n}/8 = ${n} · 12,5 % = ${fmt(ans)} %.` : `${n}/${d} = ${n*100/d}/100 = ${ans} %.`,
      wrongs:[[n*10/d === ans ? -1 : n, 'Täljaren är inte procenten. Förläng så att nämnaren blir 100.']] }); },
  ordnaBlandade(){ const FR = [[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[3,10],[7,10],[9,10],[1,20],[3,20]];
    let f, dv, pv, vals; do { f = pick(FR); dv = rnd(5,95); pv = rnd(5,95); vals = [f[0]*100/f[1], dv, pv]; } while (new Set(vals).size < 3 || Math.min(...vals.map((v,i) => Math.min(...vals.filter((_,j) => j !== i).map(w => Math.abs(v-w))))) < 3);
    const txt = [brk(f), H(dv), `${pv} %`], idx = [0,1,2].sort((i,j) => vals[i] - vals[j]), o = treOrdningar(idx.map(i => txt[i]));
    return choiceQ({ instr:'Välj den ordning som stämmer.', prompt:`Ordna från minst till störst: ${shuffle(txt).join(', ')}.`, options:o.options, answer:o.ratt,
      hints:['Skriv alla tre på samma sätt, till exempel som procent.',`${brk(f)} = ${vals[0]} % och ${H(dv)} = ${dv} %.`],
      solution:`Som procent: ${brk(f)} = ${vals[0]} %, ${H(dv)} = ${dv} %, och ${pv} %. Ordningen blir ${o.ratt}.`,
      diagnose: () => 'Inte riktigt. Skriv om alla tre till procent och ordna dem.' }); },
  langDecimal(){ const LANG = { '1/3':'0,333…', '2/3':'0,666…', '1/6':'0,1666…', '5/6':'0,8333…', '1/9':'0,111…', '2/9':'0,222…' };
    const ratt = pick(Object.keys(LANG)), andra = shuffle(['1/4','3/4','1/5','2/5','1/8','3/8','7/20']).slice(0,2);
    return choiceQ({ instr:'Välj det bråk som stämmer.', prompt:'Vilket bråk blir ett decimaltal där decimalerna aldrig tar slut?', options:[ratt, ...andra], answer:ratt,
      hints:['Kan du förlänga bråket så att nämnaren blir 10, 100 eller 1 000?','Nämnare som 4, 5, 8 och 20 går att förlänga till 10, 100 eller 1 000. Går det med nämnaren 3, 6 eller 9?'],
      solution:`${ratt} går inte att förlänga så att nämnaren blir 10, 100 eller 1 000. Därför tar decimalerna aldrig slut: ${ratt} = ${LANG[ratt]}. ${andra.join(' och ')} går att förlänga, så de får ett slut.`,
      diagnose: () => 'Inte riktigt. Det bråket går att förlänga så att nämnaren blir 10, 100 eller 1 000. Vilket bråk går inte det?' }); },
  hittaFelet(){ const k = rnd(1,9), namn = pick(NAMN), ratt = `${namn} har fel. ${fmt(k/10)} är ${hund(k*10)}, alltså ${k*10} %.`;
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${namn} säger att ${fmt(k/10)} är lika mycket som ${k} %. Vad stämmer?`,
      options:[ratt, `${namn} har rätt. Siffran ${k} är densamma.`, `${namn} har fel. ${fmt(k/10)} är ${fmt(k/10)} %.`], answer:ratt,
      hints:[`Hur många hundradelar är ${fmt(k/10)}?`,`Skriv med två decimaler: ${D2(k*10)}. Procent betyder hundradelar.`],
      solution:`${fmt(k/10)} = ${D2(k*10)} = ${hund(k*10)} = ${k*10} %. ${k} % är bara ${H(k)}.`,
      diagnose: () => 'Inte riktigt. Procent betyder hundradelar. Hur många hundradelar är talet?' }); }
};

omrade({
  arskurs:5, amne:'matematik', omrade:'taluppfattning-och-tals-anvandning', namn:'Taluppfattning och tals användning',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak5-decimaltal', spar:1, uppgift:D.siffransVarde },
    { del:'matematik-ak5-likvardiga-brak', spar:1, uppgift:L.forlang },
    { del:'matematik-ak5-jamfora-brak', spar:1, uppgift:J.sammaNamnare },
    { del:'matematik-ak5-ganger-och-delat-med-tio', spar:2, uppgift:G.decGanger },
    { del:'matematik-ak5-rakna-med-decimaltal', spar:2, uppgift:A.plusVaxla },
    { del:'matematik-ak5-brak-decimal-procent', spar:3, uppgift:P.knepigaBrak },
    { del:'matematik-ak5-decimaltal', spar:3, uppgift:D.mittEmellan },
    { del:'matematik-ak5-jamfora-brak', spar:3, uppgift:J.storaTal }
  ],
  delar:{
    'matematik-ak5-decimaltal':{
      titel:'Tiondelar och hundradelar',
      forklaring:[
        'Ett [[decimaltal]] har ett [[decimaltecken]]. Det är ett komma. Före kommat står de hela talen. Efter kommat står delar av en hel.',
        'Första siffran efter kommat visar [[tiondelar]]. Andra siffran visar [[hundradelar]]. Det kallas [[positionssystemet]]: platsen bestämmer vad siffran är värd.',
        'Ett decimaltal är inte större för att det har fler siffror. 0,5 är 50 hundradelar. Det är mer än 0,25. Skriv talen med lika många decimaler när du jämför.',
        'På en [[tallinje]] ligger större tal längre till höger.'
      ],
      exempel:{ titel:'Exempel: Vilket är störst, 0,25 eller 0,5?', steg:['Skriv 0,5 med två decimaler: 0,50.','0,50 är 50 hundradelar. 0,25 är 25 hundradelar.','50 är mer än 25. Alltså är 0,5 störst.'] },
      ord:{
        'decimaltal':'Ett tal med komma, till exempel 3,47.',
        'decimaltecken':'Kommat i ett decimaltal.',
        'tiondelar':'En hel delad i tio lika delar. En tiondel är 0,1.',
        'hundradelar':'En hel delad i hundra lika delar. En hundradel är 0,01.',
        'positionssystemet':'Sättet vi skriver tal på. Siffrans plats visar vad den är värd.',
        'tallinje':'En linje där talen står i ordning. Till höger blir talen större.'
      },
      antal:8,
      spar:{
        1:[D.lasaRuta, D.siffransVarde, D.jamforaTva, D.delarTillDecimal],
        2:[D.lasaTallinje, D.ordna, D.skrivDecimal, D.storstAvFyra],
        3:[D.mittEmellan, D.hittaFelet, D.nastaHundradel, D.narmastEtt]
      },
      skriv:{
        uppgift:'En kompis säger att 0,45 är större än 0,5, eftersom 45 är större än 5. Skriv till kompisen. Förklara vilket tal som är störst och varför.',
        checklista:['Har du skrivit vilket tal som är störst?','Har du förklarat vad tiondelar eller hundradelar är?','Har du skrivit talen med lika många decimaler?','Har du skrivit hela meningar, så att kompisen förstår?'],
        exempel:'Du kan börja så här: ”Hej! Jag tror att du har tittat på hur många siffror talen har …”',
        modell:{
          1:'Hej! 0,5 är störst. 0,5 är samma sak som 0,50. Det är 50 hundradelar. 0,45 är 45 hundradelar. 50 är mer än 45.',
          2:'Hej! Du jämförde 45 och 5 som hela tal, men det är decimaltal. Första siffran efter kommat är tiondelar. 0,5 har 5 tiondelar och 0,45 har bara 4 tiondelar. Om man skriver 0,5 som 0,50 ser man att det är 50 hundradelar, och det är mer än 45 hundradelar. Alltså är 0,5 störst.',
          3:'Hej! Ett decimaltal är inte större för att det har fler siffror. Det som räknas är vad varje siffra är värd. I 0,5 står femman på tiondelarnas plats, och i 0,45 står fyran där. 5 tiondelar är mer än 4 tiondelar, så 0,5 är störst. Man kan också skriva båda talen med två decimaler: 0,50 och 0,45. Då ser man direkt att 50 hundradelar är mer än 45 hundradelar. På en tallinje ligger 0,5 längre till höger.'
        }
      }
    },
    'matematik-ak5-likvardiga-brak':{
      titel:'Likvärdiga bråk',
      forklaring:[
        'Ett bråk har en [[täljare]] över strecket och en [[nämnare]] under strecket. Nämnaren visar hur många delar det hela är delat i.',
        'Olika bråk kan vara lika stora. Då kallas de [[likvärdiga bråk]]. 2/3 och 4/6 är lika stora.',
        'Du [[förlänger|förlänga]] när du multiplicerar täljaren och nämnaren med samma tal. Du [[förkortar|förkorta]] när du dividerar båda med samma tal. Bråkets värde ändras inte.',
        'Att lägga till samma tal uppe och nere fungerar inte. 2/3 och 3/4 är inte lika stora.'
      ],
      exempel:{ titel:'Exempel: 2/3 = ?/12', steg:['Nämnaren 3 ska bli 12. 3 · 4 = 12.','Gör samma sak med täljaren: 2 · 4 = 8.','2/3 = 8/12. Båda bråken är lika stora.'] },
      ord:{
        'täljare':'Talet över strecket i ett bråk. Det visar hur många delar man har.',
        'nämnare':'Talet under strecket i ett bråk. Det visar hur många delar det hela är delat i.',
        'likvärdiga bråk':'Olika bråk som är lika stora, till exempel 1/2 och 2/4.',
        'förlänga':'Multiplicera täljaren och nämnaren med samma tal.',
        'förkorta':'Dividera täljaren och nämnaren med samma tal.'
      },
      antal:8,
      spar:{
        1:[L.stapelForlang, L.forlang, L.arDeLika, L.halften],
        2:[L.saknasNamnare, L.forkorta, L.saknasTaljare, L.granskaFel],
        3:[L.inteLikvardig, L.antalInom, L.kedja, L.varfor]
      }
    },
    'matematik-ak5-jamfora-brak':{
      titel:'Jämföra och storleksordna bråk',
      forklaring:[
        'När du [[storleksordnar|storleksordna]] bråk ställer du dem i ordning från minst till störst.',
        'Samma nämnare: jämför täljarna. 5/8 är större än 3/8. Samma täljare: bråket med minst nämnare är störst, eftersom delarna är större. 2/5 är större än 2/7.',
        'Du kan också jämföra med [[hälften]], alltså 1/2. Eller fråga dig hur mycket som fattas till 1 hel.',
        'Fungerar inget av det kan du göra bråken [[liknämniga]]. Då förlänger du dem så att de får samma nämnare.'
      ],
      exempel:{ titel:'Exempel: Vilket är störst, 2/3 eller 3/5?', steg:['Gör bråken liknämniga. Både 3 och 5 går att förlänga till 15.','2/3 = 10/15 och 3/5 = 9/15.','10/15 är mer än 9/15. Alltså är 2/3 störst.'] },
      ord:{
        'storleksordna':'Ställa i ordning från minst till störst.',
        'hälften':'1/2. Mitt på en stapel eller en tallinje från 0 till 1.',
        'liknämniga':'Bråk som har samma nämnare.'
      },
      antal:8,
      spar:{
        1:[J.sammaNamnare, J.sammaTaljare, J.jamforHalften, J.ordnaSamma],
        2:[J.viaHalften, J.fattas, J.liknamniga, J.ordnaTolftedelar],
        3:[J.storaTal, J.mellan, J.pastaende, J.narmastEtt]
      }
    },
    'matematik-ak5-ganger-och-delat-med-tio':{
      titel:'Gånger och delat med 10, 100 och 1000',
      forklaring:[
        'I en [[positionstabell]] har varje siffra sin plats. Platsen visar vad siffran är värd: tusental, hundratal, tiotal, ental, tiondelar och hundradelar.',
        'När du multiplicerar med 10 blir varje siffra värd tio gånger mer. Siffrorna flyttar ett steg åt vänster. Med 100 flyttar de två steg, och med 1 000 tre steg.',
        'När du dividerar med 10, 100 eller 1 000 flyttar siffrorna åt höger i stället.',
        'Decimaltecknet står still. Tomma platser före decimaltecknet fylls med nollor. En nolla sist i ett decimaltal ändrar inte talet: 3,40 är samma tal som 3,4.'
      ],
      exempel:{ titel:'Exempel: 3,4 · 100', steg:['Med 100 flyttar varje siffra två steg åt vänster.','Trean flyttar från entalen till hundratalen. Fyran flyttar från tiondelarna till tiotalen.','Entalsplatsen blir tom och fylls med en nolla: 3,4 · 100 = 340.'] },
      ord:{
        'positionstabell':'En tabell där varje siffra har sin plats och sitt värde.'
      },
      antal:8,
      spar:{
        1:[G.heltalGanger, G.heltalDelat, G.decimalGanger10, G.steg],
        2:[G.decGanger, G.decDelat, G.saknas, G.priser],
        3:[G.kedja, G.hurMangaGanger, G.laggTillNolla, G.vikt]
      }
    },
    'matematik-ak5-rakna-med-decimaltal':{
      titel:'Addition och subtraktion med decimaltal',
      forklaring:[
        'Gör ett [[överslag]] först. Avrunda talen till hela tal och räkna ungefär. Då ser du om svaret är rimligt.',
        'Ställ upp talen så att [[decimaltecknen|decimaltecken]] står under varandra. Då står tiondelar under tiondelar och hundradelar under hundradelar.',
        'Har talen olika många decimaler fyller du ut med en nolla: 4,5 = 4,50.',
        'Räkna från höger. [[Växla|växla]] som vanligt: 10 hundradelar är 1 tiondel, och 10 tiondelar är 1 hel.'
      ],
      exempel:{ titel:'Exempel: 7,2 − 3,85', steg:['Överslag: 7 − 4 = 3.','Fyll ut med en nolla: 7,20 − 3,85. Ställ decimaltecken under decimaltecken.','Räkna från höger och växla. Svaret är 3,35. Det ligger nära överslaget 3.'] },
      ord:{
        'överslag':'Ett ungefärligt svar som du räknar ut med avrundade tal.',
        'decimaltecken':'Kommat i ett decimaltal. Det ska stå under kommat i talet ovanför.',
        'växla':'Byta 10 hundradelar mot 1 tiondel, eller 10 tiondelar mot 1 hel. Det går också åt andra hållet.'
      },
      antal:8,
      spar:{
        1:[A.plusTiondelar, A.minusTiondelar, A.fyllUt, A.overslag],
        2:[A.plusVaxla, A.minusOlika, A.prisTillbaka, A.matt],
        3:[A.sifferGata, A.granskaFel, A.treTal, A.jamforSummor]
      }
    },
    'matematik-ak5-brak-decimal-procent':{
      titel:'Samma tal – tre sätt',
      forklaring:[
        'Samma del av en helhet kan skrivas på tre sätt: som [[bråk]], som decimaltal och som [[procent]].',
        'Procent betyder [[hundradelar]]. 50 % är 50 hundradelar. Det är samma sak som 0,50 = 0,5 och 1/2.',
        'Vill du skriva ett bråk i procent kan du förlänga så att nämnaren blir 100. 1/4 = 25/100 = 25 %.',
        'En [[hundraruta]] har 100 små rutor. Varje liten ruta är 1 % av hela rutan.'
      ],
      exempel:{ titel:'Exempel: Skriv 3/4 på tre sätt', steg:['Förläng så att nämnaren blir 100: 3/4 = 75/100.','75 hundradelar som decimaltal är 0,75.','75 hundradelar är 75 %. Alltså är 3/4 = 0,75 = 75 %.'] },
      ord:{
        'bråk':'Ett tal som visar en del av en helhet, till exempel 1/2.',
        'procent':'Hundradelar. Skrivs med tecknet %. 1 % är en hundradel.',
        'hundradelar':'En hel delad i hundra lika delar. En hundradel är 0,01 eller 1 %.',
        'hundraruta':'En ruta som är delad i 100 små rutor, 10 rader med 10 rutor.'
      },
      antal:8,
      spar:{
        1:[P.rutaProcent, P.enkelBrak, P.decimalProcent, P.parIhop],
        2:[P.procentTillBrak, P.brakTillDecimal, P.jamforOlika, P.vardag],
        3:[P.knepigaBrak, P.ordnaBlandade, P.langDecimal, P.hittaFelet]
      }
    }
  }
});

})();
/* === SLUT: taluppfattning-och-tals-anvandning === */
/* === SLUT: taluppfattning-och-tals-anvandning === */

/* === OMRÅDE: algebra === */
/* ==========================================================
   ELEVGUIDEN – MATEMATIK ÅRSKURS 5, OMRÅDET ALGEBRA
   Delar som i Lektionsguiden (se innehall/struktur.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje uppgift är en funktion som ger nya tal varje gång.
   Gånger skrivs · och delat skrivs / (som i Lektionsguiden åk 4–6).
   ========================================================== */
(function(){

/* ---------- Hjälp ---------- */
const lista = (s, d, n) => [...Array(n).keys()].map(i => s + d*i);
const IN = '\u00a0\u00a0\u00a0\u00a0';          /* indrag för rader inuti en upprepning */
const NAMN = ['Amira','Elias','Noah','Sara','Liam','Hiba','Omar','Maja','Yusuf','Ella'];
const tvaNamn = () => shuffle(NAMN).slice(0, 2);
/* Uttryck med ett obekant tal: p · x + k */
const ux = (p, k, v='x') => (p === 1 ? v : `${p} · ${v}`) + (k ? ` + ${k}` : '');
/* Tre eller fler olika alternativ: rätt svar + felaktiga (dubbletter tas bort) */
/* Singular eller plural: pl(1, 'ruta', 'rutor') -> 1 ruta */
const pl = (n, en, fler) => `${n} ${n === 1 ? en : fler}`;
const alt = (ratt, fel, n=3) => [ratt, ...[...new Set(fel)].filter(f => f !== ratt).slice(0, n - 1)];

/* ---------- Figurer ---------- */
/* Påsar (med ? på) och lösa kulor */
function pasar(p, k){
  const W = 300, bw = 46, gap = 14, kr = 9;
  const totW = p*bw + (p-1)*gap + (k ? 24 + k*(2*kr+6) : 0), x0 = (W - totW) / 2;
  let t = '';
  for (let i = 0; i < p; i++) {
    const x = x0 + i*(bw+gap);
    t += `<path d="M${x+8} 30 Q${x} 92 ${x+8} 100 L${x+bw-8} 100 Q${x+bw} 92 ${x+bw-8} 30 Z" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="${x+6}" y1="30" x2="${x+bw-6}" y2="30" stroke="currentColor" stroke-width="2.5"/><text x="${x+bw/2}" y="74" text-anchor="middle">?</text>`;
  }
  let x = x0 + p*bw + (p-1)*gap + 24 + kr;
  for (let j = 0; j < k; j++) { t += `<circle cx="${x}" cy="88" r="${kr}" stroke="currentColor" stroke-width="1.5" style="fill:var(--n-terracotta-soft)"/>`; x += 2*kr + 6; }
  const ord = p === 1 ? 'En påse' : `${p} påsar`;
  return `<svg viewBox="0 0 ${W} 115" role="img" aria-label="${ord} med lika många kulor i varje${k ? ` och ${pl(k, 'lös kula', 'lösa kulor')}` : ''}. Det står ett frågetecken på påsarna.">${t}</svg>`;
}
/* Programmet som en lista med rader. nr: visa radnummer. */
const kod = (rader, nr=false) => FIG.lastext('Programmet', rader.map((r, i) => nr ? `${i+1}\u00a0\u00a0${r}` : r));
/* Rutnät med roboten i rutan längst ner till vänster (pekar uppåt) och målet streckat: w rutor bred, h rutor hög */
function malRutnat(w, h){
  const C = 7, R = 6, s = 30, x0 = 10, y0 = 8, cx = c => x0 + c*s + s/2, cy = r => y0 + (R-1-r)*s + s/2;
  let t = '';
  for (let i = 0; i <= C; i++) t += `<line x1="${x0+i*s}" y1="${y0}" x2="${x0+i*s}" y2="${y0+R*s}" stroke="currentColor" stroke-width="0.8"/>`;
  for (let j = 0; j <= R; j++) t += `<line x1="${x0}" y1="${y0+j*s}" x2="${x0+C*s}" y2="${y0+j*s}" stroke="currentColor" stroke-width="0.8"/>`;
  t += `<polyline points="${cx(0)},${cy(0)} ${cx(0)},${cy(h)} ${cx(w)},${cy(h)} ${cx(w)},${cy(0)} ${cx(0)},${cy(0)}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="6 5"/>`;
  t += `<polygon points="${cx(0)},${cy(0)-10} ${cx(0)-8},${cy(0)+8} ${cx(0)+8},${cy(0)+8}" stroke="currentColor" stroke-width="1.5" style="fill:var(--n-terracotta-soft)"/>`;
  const form = w === h ? `en kvadrat där roboten går ${w} rutor på varje sida` : `en rektangel som är ${w} rutor bred och ${h} rutor hög`;
  return `<div style="max-width:240px"><svg viewBox="0 0 230 196" role="img" aria-label="Ett rutnät. Roboten står i rutan längst ner till vänster och pekar uppåt. Målet är streckat: ${form}.">${t}</svg></div>`;
}

/* ---------- Del 1: Talföljder med regel (matematik-ak5-talfoljder-med-regel) ---------- */
const T = {
  /* Spår 1 */
  nasta(){ const d=rnd(2,9), s=rnd(1,20), t=lista(s, d, 4), ans=s+4*d;
    return numQ({ prompt:`Talföljden börjar så här: ${t.join(', ')}, … Vilket tal kommer sedan?`, answer:ans,
      hints:['Hur mycket ökar talen varje gång?',`Från ${t[0]} till ${t[1]} är det ${d}. Vad blir ${t[3]} + ${d}?`],
      solution:`Regeln är: öka med ${d}. ${t[3]} + ${d} = ${ans}.`,
      wrongs:[[t[3]+1,'Du ökade med 1. Hur mycket ökar talen varje gång?']] }); },
  regelVal(){ const d=rnd(2,7), upp=Math.random()<.5, s=upp ? rnd(1,15) : rnd(4*d+5,60), t=lista(s, upp ? d : -d, 4);
    const ratt=`Börja på ${s} och ${upp ? 'öka' : 'minska'} med ${d}.`;
    return choiceQ({ instr:'Välj regeln.', prompt:`Vilken regel passar talföljden ${t.join(', ')}, …?`,
      options:[ratt, `Börja på ${s} och ${upp ? 'minska' : 'öka'} med ${d}.`, `Börja på ${s} och ${upp ? 'öka' : 'minska'} med ${d+1}.`], answer:ratt,
      hints:['Blir talen större eller mindre?',`Hur mycket är det från ${t[0]} till ${t[1]}? Och från ${t[1]} till ${t[2]}?`],
      solution:`Talföljden börjar på ${s}. ${t[0]} ${upp ? '+' : '−'} ${d} = ${t[1]}. Regeln är: börja på ${s} och ${upp ? 'öka' : 'minska'} med ${d}.`,
      diagnose: () => `Prova regeln du valde. Får du ${t[1]} när du börjar på ${t[0]}?` }); },
  minskar(){ const d=rnd(2,9), s=rnd(5*d+5,70), t=lista(s, -d, 4), ans=s-4*d;
    return numQ({ prompt:`Talföljden börjar så här: ${t.join(', ')}, … Vilket tal kommer sedan?`, answer:ans,
      hints:['Blir talen större eller mindre?',`Talen minskar med ${d}. Vad blir ${t[3]} − ${d}?`],
      solution:`Regeln är: minska med ${d}. ${t[3]} − ${d} = ${ans}.`,
      wrongs:[[t[3]+d,'Blir talen större eller mindre i talföljden?'],[t[3]-1,`Du minskade med 1. Hur mycket minskar talen varje gång?`]] }); },
  plats6(){ const d=rnd(2,6), s=rnd(1,12), t=lista(s, d, 3), ans=s+5*d;
    return numQ({ prompt:`Talföljden ${t.join(', ')}, … ökar med ${d} varje gång. Vilket tal står på plats 6?`, answer:ans,
      hints:['Hur många hopp är det från plats 1 till plats 6?',`Det är 5 hopp. Räkna ${s} + 5 · ${d}. Du kan också skriva talen ett i taget.`],
      solution:`Från plats 1 till plats 6 är det 5 hopp. ${s} + 5 · ${d} = ${s} + ${5*d} = ${ans}. Talföljden: ${lista(s, d, 6).join(', ')}.`,
      wrongs:[[s+6*d,'Du tog ett hopp för mycket. Hur många hopp är det från plats 1 till plats 2?'],[s+4*d,'Det är talet på plats 5. Vilket tal kommer efter?']] }); },

  /* Spår 2 */
  plats20(){ const d=rnd(3,9), s=rnd(2,20), n=pick([10,12,15,20]), t=lista(s, d, 4), ans=s+(n-1)*d;
    return numQ({ prompt:`Talföljden ${t.join(', ')}, … ökar med samma tal varje gång. Vilket tal står på plats ${n}?`, answer:ans,
      hints:[`Hur många hopp är det från plats 1 till plats ${n}?`,`Det är ${n-1} hopp, och varje hopp är ${d}. Räkna ${s} + ${n-1} · ${d}.`],
      solution:`Regeln är: börja på ${s} och öka med ${d}. Från plats 1 till plats ${n} är det ${n-1} hopp. ${s} + ${n-1} · ${d} = ${s} + ${(n-1)*d} = ${ans}.`,
      wrongs:[[s+n*d,`Du tog ${n} hopp. Kolla med plats 2: hur många hopp är det dit från plats 1?`],[n*d,'Glömde du starttalet? Var börjar talföljden?']] }); },
  dubbla(){ const s=rnd(1,3), t=[s, 2*s, 4*s, 8*s], n=pick([6,7]), ans=s*2**(n-1);
    return numQ({ prompt:`Talföljden ${t.join(', ')}, … följer en regel. Vilket tal står på plats ${n}?`, answer:ans,
      hints:['Ökar talen lika mycket varje gång? Vad händer med talen?',`Talen dubblas. Fortsätt: ${8*s} · 2 = ${16*s}, och så vidare till plats ${n}.`],
      solution:`Regeln är: börja på ${s} och dubbla varje gång. ${lista(0,1,n).map(i => s*2**i).join(', ')}. På plats ${n} står ${ans}.`,
      wrongs:[[8*s+(n-4)*4*s,'Du ökade lika mycket varje gång. Är stegen lika stora i den här talföljden?'],[s*2**(n-2),`Det är talet på plats ${n-1}. Vilket tal kommer efter?`]] }); },
  regelStart(){ let d, s; do { d=rnd(3,9); s=rnd(2,12); } while (d === s);
    const t=lista(s, d, 4), ratt=`Börja på ${s} och öka med ${d}.`;
    return choiceQ({ instr:'Välj regeln.', prompt:`Vilken regel passar talföljden ${t.join(', ')}, …?`,
      options:[ratt, `Börja på ${s} och dubbla varje gång.`, `Börja på ${t[1]} och öka med ${d}.`, `Börja på ${s} och öka med ${t[1]}.`], answer:ratt,
      hints:['En regel har två delar: starttalet och vad som händer varje gång. Vilket är starttalet?',`Starttalet är det första talet. Hur mycket är det från ${t[0]} till ${t[1]}, och från ${t[1]} till ${t[2]}?`],
      solution:`Talföljden börjar på ${s} och ökar med ${d} varje gång: ${t.join(', ')}. Regeln är: börja på ${s} och öka med ${d}.`,
      diagnose: () => `Prova regeln du valde. Får du talen ${t.slice(0,3).join(', ')}?` }); },
  plats10minus(){ const d=rnd(3,8), n=pick([8,10,12]), s=(n-1)*d+rnd(5,30), t=lista(s, -d, 4), ans=s-(n-1)*d;
    return numQ({ prompt:`Talföljden ${t.join(', ')}, … minskar med samma tal varje gång. Vilket tal står på plats ${n}?`, answer:ans,
      hints:[`Hur många hopp är det från plats 1 till plats ${n}?`,`Det är ${n-1} hopp, och varje hopp är ${d} nedåt. Räkna ${s} − ${n-1} · ${d}.`],
      solution:`Regeln är: börja på ${s} och minska med ${d}. ${s} − ${n-1} · ${d} = ${s} − ${(n-1)*d} = ${ans}.`,
      wrongs:[[s-n*d,`Du tog ${n} hopp. Hur många hopp är det från plats 1 till plats 2?`],[s+(n-1)*d,'Blir talen större eller mindre i talföljden?']] }); },

  /* Spår 3 */
  granska(){ const d=rnd(3,9), s=rnd(2,15), n=pick([15,20,25,30]), t=lista(s, d, 4), fel=s+n*d, ans=s+(n-1)*d, [namn]=tvaNamn();
    return numQ({ prompt:`Talföljden ${t.join(', ')}, … ökar med ${d} varje gång. ${namn} säger att talet på plats ${n} är ${s} + ${n} · ${d} = ${fel}. Vilket tal står egentligen på plats ${n}?`, answer:ans,
      hints:[`Kolla ${namn}s sätt på plats 2. Hur många hopp är det från plats 1 till plats 2?`,`Till plats 2 är det 1 hopp, alltså ett hopp färre än platsens nummer. Till plats ${n} är det ${n-1} hopp.`],
      solution:`Från plats 1 till plats ${n} är det ${n-1} hopp. ${s} + ${n-1} · ${d} = ${ans}. ${namn} tog ett hopp för mycket.`,
      wrongs:[[fel,`Det är ${namn}s svar. Kolla med plats 2: hur många hopp är det dit?`]] }); },
  vilkenPlats(){ const d=rnd(3,9), s=rnd(1,15), n=rnd(8,25), X=s+(n-1)*d, t=lista(s, d, 4);
    return numQ({ prompt:`Talföljden ${t.join(', ')}, … ökar med ${d} varje gång. På vilken plats står talet ${X}?`, answer:n,
      hints:[`Hur mycket större än ${s} är ${X}? Hur många hopp blir det?`,`${X} − ${s} = ${X-s}. Det är ${X-s} / ${d} = ${n-1} hopp från plats 1.`],
      solution:`${X} − ${s} = ${X-s}. ${X-s} / ${d} = ${n-1} hopp. Efter ${n-1} hopp från plats 1 är du på plats ${n}.`,
      wrongs:[[n-1,'Det är antalet hopp. På vilken plats hamnar du efter så många hopp från plats 1?']] }); },
  jamfor(){ let a, d, b, n, A, B;
    do { a=rnd(10,30); d=rnd(5,12); b=rnd(1,3); n=pick([5,6,7]); A=a+(n-1)*d; B=b*2**(n-1); } while (A === B);
    const ratt = A > B ? 'Talföljd A' : 'Talföljd B';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Talföljd A: ${lista(a, d, 4).join(', ')}, … ökar med ${d}. Talföljd B: ${[b,2*b,4*b,8*b].join(', ')}, … dubblas. Vilken talföljd har störst tal på plats ${n}?`,
      options:['Talföljd A','Talföljd B','De har lika stora tal där'], answer:ratt,
      hints:[`Räkna ut talet på plats ${n} i båda talföljderna. Hur gör du i en talföljd som dubblas?`,`A: ${a} + ${n-1} · ${d}. B: fortsätt att dubbla ${8*b} tills du är på plats ${n}.`],
      solution:`A på plats ${n}: ${a} + ${n-1} · ${d} = ${A}. B på plats ${n}: ${B}. ${A > B ? 'A' : 'B'} har störst tal. En talföljd som dubblas växer allt snabbare.`,
      diagnose: () => `Vad blir talet på plats ${n} i A? Och i B?` }); },
  tvaKanda(){ const d=rnd(3,9), s=rnd(2,20), p=pick([4,5]), v=s+(p-1)*d, ans=s+9*d;
    return numQ({ prompt:`En talföljd ökar med samma tal varje gång. På plats 1 står ${s} och på plats ${p} står ${v}. Vilket tal står på plats 10?`, answer:ans,
      hints:[`Hur många hopp är det från plats 1 till plats ${p}? Hur stort är då varje hopp?`,`Det är ${p-1} hopp och ${v} − ${s} = ${v-s}. Varje hopp är ${v-s} / ${p-1} = ${d}. Räkna sedan ${s} + 9 · ${d}.`],
      solution:`${v} − ${s} = ${v-s} på ${p-1} hopp, alltså ${d} per hopp. På plats 10: ${s} + 9 · ${d} = ${ans}.`,
      wrongs:[[s+10*d,'Hur många hopp är det från plats 1 till plats 10?'],[v+9*d,`Du räknade från plats ${p}. Hur många hopp är det från plats ${p} till plats 10?`]] }); }
};

/* ---------- Del 2: Det okända talet (matematik-ak5-uttryck) ---------- */
const U = {
  /* Spår 1 */
  pasarVal(){ const p=rnd(1,3), k=rnd(1,5), ratt=ux(p, k);
    return choiceQ({ instr:'Välj uttrycket. x är antalet kulor i en påse.', prompt:'Vilket uttryck visar hur många kulor det är i bilden?', figure:pasar(p, k),
      options:alt(ratt, shuffle([ux(k, p), ux(p, k+1), ux(p+1, k), `${p+k} · x`])), answer:ratt,
      hints:['Hur många påsar är det? Hur många lösa kulor?',`Det är ${p === 1 ? 'en påse' : `${p} påsar`} och ${pl(k, 'lös', 'lösa')}. ${p === 1 ? 'En påse skrivs x.' : `${p} påsar skrivs ${p} · x.`}`],
      solution:`${p === 1 ? 'En påse är x' : `${p} påsar är ${p} · x`}. Sedan ${pl(k, 'lös kula', 'lösa kulor')}: ${ratt}.`,
      diagnose: () => 'Räkna påsarna först. Varje påse är ett x. De lösa kulorna läggs till.' }); },
  pasarAntal(){ const p=rnd(1,3), k=rnd(1,6), n=rnd(2,6), ans=p*n+k;
    return numQ({ prompt:`Uttrycket är ${ux(p, k)}. Nu öppnar vi påsarna: det är ${n} kulor i varje påse. Hur många kulor är det totalt?`, answer:ans, figure:pasar(p, k),
      hints:['Hur många kulor är det i påsarna tillsammans?',`Sätt in x = ${n}. ${p === 1 ? `Påsen har ${n}.` : `${p} · ${n} = ${p*n}.`} Lägg sedan till ${k === 1 ? 'den lösa kulan' : `de ${k} lösa`}.`],
      solution:`x = ${n}. ${p === 1 ? `${n} + ${k}` : `${p} · ${n} + ${k} = ${p*n} + ${k}`} = ${ans} kulor.`,
      wrongs:[[p+n+k,`Du lade ihop alla tal. Hur många kulor är det i ${p === 1 ? 'påsen' : `${p} påsar`} med ${n} i varje?`],[p*n,'Glömde du de lösa kulorna?']] }); },
  varde(){ const k=rnd(2,9), n=rnd(3,12), ans=n+k;
    return numQ({ prompt:`Räkna ut värdet av x + ${k} när x = ${n}.`, answer:ans,
      hints:['Byt ut x mot talet. Vad står det då?',`Det står ${n} + ${k}.`],
      solution:`x + ${k} = ${n} + ${k} = ${ans}.`,
      wrongs:[[n*k,`Det står plus mellan x och ${k}. Vad blir ${n} + ${k}?`]] }); },
  vardeGanger(){ const p=rnd(2,5), n=rnd(3,9), ans=p*n;
    return numQ({ prompt:`Räkna ut värdet av ${p} · x när x = ${n}.`, answer:ans,
      hints:[`${p} · x betyder ${p} påsar med x i varje. Vad blir det när x = ${n}?`,`Räkna ${p} · ${n}.`],
      solution:`${p} · x = ${p} · ${n} = ${ans}.`,
      wrongs:[[p+n,`${p} · x betyder ${p} gånger x. Vad blir ${p} · ${n}?`]] }); },

  /* Spår 2 */
  vardeTvaSteg(){ const p=rnd(2,6), k=rnd(1,9), n=rnd(2,9), ans=p*n+k;
    return numQ({ prompt:`Räkna ut värdet av ${p} · x + ${k} när x = ${n}.`, answer:ans,
      hints:['Byt ut x mot talet. Vad räknar du först, gånger eller plus?',`${p} · ${n} = ${p*n}. Lägg sedan till ${k}.`],
      solution:`${p} · ${n} + ${k} = ${p*n} + ${k} = ${ans}.`,
      wrongs:[[p*(n+k),'Vad räknar du först, gånger eller plus?'],[p+n+k,`${p} · x betyder ${p} gånger x. Vad blir ${p} · ${n}?`]] }); },
  berattelseVal(){ const [a]=tvaNamn(), p=rnd(2,5), k=rnd(2,7), typ=rnd(0,2); let text, ratt, fel;
    if (typ===0) { text=`${a} har ${p} påsar med x kulor i varje och ${pl(k, 'lös kula', 'lösa kulor')}.`; ratt=ux(p, k); fel=[ux(k, p), `${p} + x + ${k}`, `${p} · (x + ${k})`]; }
    else if (typ===1) { text=`${a} har x klistermärken och får ${k} till.`; ratt=`x + ${k}`; fel=[`${k} · x`, `x − ${k}`]; }
    else { text=`${a} har ${p} askar med x pennor i varje.`; ratt=`${p} · x`; fel=[`x + ${p}`, `${p} + x + x`]; }
    return choiceQ({ instr:'Välj uttrycket.', prompt:`${text} Vilket uttryck visar hur många det är?`,
      options:alt(ratt, fel), answer:ratt,
      hints:['Vad vet vi inte? Det är x. Finns det flera lika grupper?','Flera lika grupper blir gånger. Något som läggs till blir plus.'],
      solution:`${text} Det skrivs ${ratt}.`,
      diagnose: () => 'Läs texten igen. Hur många grupper med x finns det? Läggs något till?' }); },
  vadBetyder(){ let p, k; do { p=rnd(2,5); k=rnd(1,6); } while (p === k);
    const ratt=`${p} påsar med x kulor i varje och ${pl(k, 'lös kula', 'lösa kulor')}`;
    return choiceQ({ instr:'Välj det som passar.', prompt:`Vilken bild passar uttrycket ${ux(p, k)}?`,
      options:[ratt, `${k} påsar med x kulor i varje och ${p} lösa kulor`, `en påse med x kulor och ${p+k} lösa kulor`], answer:ratt,
      hints:[`Vad betyder ${p} · x?`,`${p} · x betyder ${p} påsar med x i varje. + ${k} betyder ${pl(k, 'lös kula', 'lösa kulor')}.`],
      solution:`${p} · x är ${p} påsar med x kulor i varje. + ${k} är ${pl(k, 'lös kula', 'lösa kulor')}.`,
      diagnose: () => 'Talet framför x visar hur många påsar det är. Talet efter plus visar de lösa kulorna.' }); },
  vardeMinus(){ const p=rnd(2,4), n=rnd(3,9), k=rnd(1,p*n-1), ans=p*n-k;
    return numQ({ prompt:`Räkna ut värdet av ${p} · x − ${k} när x = ${n}.`, answer:ans,
      hints:['Byt ut x mot talet. Vad räknar du först?',`${p} · ${n} = ${p*n}. Dra sedan bort ${k}.`],
      solution:`${p} · ${n} − ${k} = ${p*n} − ${k} = ${ans}.`,
      wrongs:[[p*n+k,'Det står minus. Ska du lägga till eller dra bort?']].concat(n>k ? [[p*(n-k),'Vad räknar du först, gånger eller minus?']] : []) }); },

  /* Spår 3 */
  alltidLika(){ const p=rnd(3,5), summa=Array(p).fill('x').join(' + ');
    return choiceQ({ instr:'Välj det uttryck som alltid är lika mycket.', prompt:`Vilket uttryck är alltid lika med ${p} · x, vilket tal x än är?`,
      options:[summa, `x + ${p}`, Array(p).fill(p).join(' + ')], answer:summa,
      hints:['Prova med x = 10. Vilket uttryck får samma värde som ' + p + ' · 10?',`${p} · x betyder ${p} stycken x. Hur skriver man det med plus?`],
      solution:`${p} · x är ${p} stycken x: ${summa}. Med x = 10 blir båda ${p*10}. x + ${p} blir ${10+p}, och ${Array(p).fill(p).join(' + ')} är alltid ${p*p}.`,
      diagnose: () => 'Prova med två olika tal för x, till exempel 2 och 10. Blir uttrycken lika båda gångerna?' }); },
  hittaX(){ const p=rnd(2,6), x=rnd(2,10), k=rnd(1,9), V=p*x+k;
    return numQ({ prompt:`${p} · x + ${k} = ${V}. Vilket tal är x?`, answer:x,
      hints:[`Vad måste ${p} · x vara, om det blir ${V} när du lägger till ${k}?`,`${p} · x = ${V} − ${k} = ${V-k}. Vilket tal gånger ${p} blir ${V-k}?`],
      solution:`${V} − ${k} = ${V-k}. ${V-k} / ${p} = ${x}. Kolla: ${p} · ${x} + ${k} = ${V}.`,
      wrongs:[[V-k,`Det är ${p} · x. Vilket tal är x?`],[(V+k)/p,`Ska du lägga till ${k} eller dra bort ${k}?`]] }); },
  granskaVarde(){ const p=rnd(2,6), n=rnd(2,8), k=rnd(1,6), fel=p*(n+k), ans=p*n+k, [namn]=tvaNamn();
    return numQ({ prompt:`${namn} räknar ut ${p} · x + ${k} när x = ${n}. ${namn} får ${fel}. Vad är rätt värde?`, answer:ans,
      hints:[`Hur fick ${namn} ${fel}? Vilket räknesätt räknade ${namn} först?`,`Gånger räknas före plus: ${p} · ${n} = ${p*n}. Lägg sedan till ${k}.`],
      solution:`${p} · ${n} + ${k} = ${p*n} + ${k} = ${ans}. ${namn} räknade ${n} + ${k} först och fick ${p} · ${n+k} = ${fel}.`,
      wrongs:[[fel,`Det är ${namn}s svar. Vilket räknesätt räknas först, gånger eller plus?`]] }); },
  storstVarde(){ let n, a, b, c, d, v;
    do { n=rnd(3,8); a=rnd(2,4); b=rnd(5,15); c=rnd(2,5); d=rnd(1,10); v=[a*n, n+b, c*n-d]; } while (new Set(v).size < 3 || c*n-d <= 0 || c === a);
    const u=[`${a} · x`, `x + ${b}`, `${c} · x − ${d}`], i=v.indexOf(Math.max(...v));
    return choiceQ({ instr:'Välj uttrycket.', prompt:`Vilket uttryck har störst värde när x = ${n}?`,
      options:u, answer:u[i],
      hints:['Sätt in talet i stället för x i varje uttryck.',`${u[0]} = ${a} · ${n}. ${u[1]} = ${n} + ${b}. ${u[2]} = ${c} · ${n} − ${d}.`],
      solution:`${u[0]} = ${v[0]}, ${u[1]} = ${v[1]} och ${u[2]} = ${v[2]}. Störst är ${u[i]}.`,
      diagnose: () => 'Räkna ut värdet av alla tre uttrycken. Vilket blev störst?' }); }
};

/* ---------- Del 3: Uttryck från en text (matematik-ak5-uttryck-fran-text) ---------- */
const UTTR_INSTR = 'Välj uttrycket som passar texten.';
const X = {
  /* Spår 1 */
  plusText(){ const [a]=tvaNamn(), n=rnd(3,9), m=pick([['k','kort'],['p','pennor'],['b','böcker']]), v=m[0], ratt=`${v} + ${n}`;
    return choiceQ({ instr:UTTR_INSTR, prompt:`${a} har ${v} ${m[1]}. ${a} får ${n} ${m[1]} till. Hur många ${m[1]} har ${a} nu?`,
      options:[ratt, `${v} − ${n}`, `${n} · ${v}`], answer:ratt,
      hints:[`Vad vet vi inte? Det är ${v}. Läggs något till eller tas bort?`,`"Får ${n} till" betyder att ${n} läggs till. Det blir plus.`],
      solution:`${a} hade ${v} ${m[1]} och får ${n} till: ${ratt}.`,
      diagnose: () => 'Vilket ord i texten visar räknesättet? "Till" betyder plus.' }); },
  gruppGanger(){ const n=rnd(3,8), m=pick([['b','bullar på varje plåt','plåtar','Kocken bakar'],['k','kuber i varje burk','burkar','Det står'],['p','pennor i varje ask','askar','Läraren har']]), v=m[0], ratt=`${n} · ${v}`;
    return choiceQ({ instr:UTTR_INSTR, prompt:`Det finns ${v} ${m[1]}. ${m[3]} ${n} ${m[2]}. Hur många är det totalt?`,
      options:[ratt, `${n} + ${v}`, `${v} − ${n}`], answer:ratt,
      hints:['Finns det flera lika grupper?',`Det är ${n} grupper med ${v} i varje. Flera lika grupper blir gånger.`],
      solution:`${n} grupper med ${v} i varje: ${ratt}.`,
      diagnose: () => 'Orden "i varje" eller "på varje" visar att det är lika grupper. Vilket räknesätt blir det?' }); },
  minusText(){ const n=rnd(2,9), m=pick([['e',`Klassen har e elever. ${n} elever är på utflykt. Hur många är kvar i skolan?`],['s',`Ett band är s cm långt. Noah klipper bort ${n} cm. Hur långt är bandet nu?`],['k',`Det finns k kakor på ett fat. ${n} kakor äts upp. Hur många är kvar?`]]), v=m[0], ratt=`${v} − ${n}`;
    return choiceQ({ instr:UTTR_INSTR, prompt:m[1],
      options:[ratt, `${n} − ${v}`, `${v} + ${n}`], answer:ratt,
      hints:[`Vad vet vi inte? Det är ${v}. Blir det fler eller färre?`,`Något tas bort, så det blir minus. Vad har vi från början? Det skrivs först.`],
      solution:`Från början finns ${v}. ${n} tas bort: ${ratt}.`,
      diagnose: () => 'Det blir färre. Det man har från början skrivs först, sedan minus.' }); },
  vardeText(){ const a=rnd(2,5), n=rnd(3,9), ans=a*n;
    return numQ({ prompt:`Det finns k kuber i varje burk. Det står ${a} burkar på bordet. Uttrycket är ${a} · k. Hur många kuber är det om k = ${n}?`, answer:ans,
      hints:['Byt ut k mot talet. Vad står det då?',`Det står ${a} · ${n}.`],
      solution:`${a} · ${n} = ${ans} kuber.`,
      wrongs:[[a+n,`${a} · k betyder ${a} burkar med k i varje. Vad blir ${a} · ${n}?`]] }); },

  /* Spår 2 */
  kombinerat(){ const a=rnd(2,6), b=rnd(1,9), ratt=`${a} · k + ${b}`;
    return choiceQ({ instr:UTTR_INSTR, prompt:`Det finns k kuber i varje burk. Det står ${a} burkar på bordet och ${pl(b, 'lös kub', 'lösa kuber')} bredvid. Hur många kuber är det?`,
      options:alt(ratt, [`${a} + k + ${b}`, `${a} · (k + ${b})`, `${a+b} · k`], 4), answer:ratt,
      hints:['Vad vet vi inte? Finns det flera lika grupper? Läggs något till?',`${a} burkar med k i varje blir ${a} · k. ${b === 1 ? 'Den lösa kuben läggs till.' : `De ${b} lösa läggs till.`}`],
      solution:`${a} burkar med k i varje: ${a} · k. Plus ${pl(b, 'lös kub', 'lösa kuber')}: ${ratt}.`,
      diagnose: () => 'Bara burkarna har k kuber i varje. De lösa kuberna ligger inte i någon burk.' }); },
  flerFarre(){ const [a, b]=tvaNamn(), n=rnd(2,6), typ=rnd(0,2);
    const ord=['fler', 'färre', 'gånger så många'][typ], ratt=[`h + ${n}`, `h − ${n}`, `${n} · h`][typ];
    const text = typ===2 ? `${b} har ${n} gånger så många böcker som ${a}.` : `${b} har ${n} ${ord} böcker än ${a}.`;
    return choiceQ({ instr:UTTR_INSTR, prompt:`${a} har h böcker. ${text} Hur många böcker har ${b}?`,
      options:alt(ratt, [`h + ${n}`, `h − ${n}`, `${n} · h`, `${n} − h`], 4), answer:ratt,
      hints:[`Vilka ord i texten visar räknesättet?`,`"Fler" blir plus, "färre" blir minus och "gånger så många" blir gånger.`],
      solution:`"${typ===2 ? 'gånger så många' : `${n} ${ord}`}" betyder ${['plus', 'minus', 'gånger'][typ]}. ${b} har ${ratt} böcker.`,
      diagnose: () => `Läs igen: har ${b} fler eller färre än ${a}? Eller gånger så många?` }); },
  delaLika(){ const n=rnd(2,6), m=pick([['r','russin','barn'],['k','kulor','vänner'],['p','pennor','grupper']]), v=m[0], ratt=`${v} / ${n}`;
    return choiceQ({ instr:UTTR_INSTR, prompt:`Det finns ${v} ${m[1]}. De delas lika mellan ${n} ${m[2]}. Hur många får var och en?`,
      options:[ratt, `${n} / ${v}`, `${v} − ${n}`, `${n} · ${v}`], answer:ratt,
      hints:['Vilket räknesätt hör till "delas lika"?',`"Delas lika" blir delat med. Det som delas skrivs först: ${v}.`],
      solution:`${v} ${m[1]} delas lika i ${n} delar: ${ratt}. Ordningen spelar roll: ${n} / ${v} betyder något annat.`,
      diagnose: () => 'Vad är det som delas? Det skrivs först i uttrycket.' }); },
  vardeKomb(){ const [a]=tvaNamn(), n=rnd(2,4), b=pick([60,65,70,75,80,85,90]), c=pick([25,30,35,40]), ans=n*b+c;
    return numQ({ prompt:`En biobiljett kostar b kr. ${a} köper ${n} biljetter och en popcorn för ${c} kr. Uttrycket är ${n} · b + ${c}. Vad kostar allt om b = ${b}?`, answer:ans,
      hints:['Byt ut b mot priset. Vad räknar du först?',`${n} · ${b} = ${n*b}. Lägg sedan till ${c}.`],
      solution:`${n} · ${b} + ${c} = ${n*b} + ${c} = ${ans} kr.`,
      wrongs:[[n*(b+c),'Köper hen en popcorn eller en till varje biljett? Vad räknar du först?'],[n+b+c,`${n} · b betyder ${n} biljetter. Vad kostar ${n} biljetter?`]] }); },

  /* Spår 3 */
  tvaObekanta(){ const [a, b]=tvaNamn(), typ=rnd(0,1); let text, ratt, fel;
    if (typ===0) { text=`${a} har m kulor och ${b} har n kulor. De lägger ihop kulorna och delar lika mellan sig.`; ratt='(m + n) / 2'; fel=['m + n / 2', 'm · n / 2', '(m − n) / 2']; }
    else { const p=pick([40,50,60,75]); text=`${a} har m kr och ${b} har n kr. Tillsammans köper de en bok för ${p} kr. Hur mycket har de kvar?`; ratt=`m + n − ${p}`; fel=[`m + n + ${p}`, `${p} − m − n`, `m − n − ${p}`]; }
    return choiceQ({ instr:UTTR_INSTR, prompt:text, options:[ratt, ...fel], answer:ratt,
      hints:['Det finns två tal vi inte vet. Vad händer först, och vad händer sedan?', typ===0 ? 'Först läggs kulorna ihop: m + n. Sedan delas allt. Hur visar du att hela summan delas?' : 'Först lägger de ihop pengarna: m + n. Sedan tas priset bort.'],
      solution: typ===0 ? 'Först m + n, sedan delas hela summan med 2. Parentesen visar att summan delas: (m + n) / 2. I m + n / 2 delas bara n.' : `Först m + n, sedan tas boken bort: ${ratt}.`,
      diagnose: () => typ===0 ? 'Delas allt, eller bara det ena talet? Hur visar en parentes vad som räknas först?' : 'Blir det mer eller mindre pengar när de köper boken?' }); },
  rattaFel(){ const [namn]=tvaNamn(), n=rnd(3,6), b=rnd(1,5), ratt=`${n} · p + ${b}`;
    return choiceQ({ instr:'Välj det rätta uttrycket.', prompt:`${namn} ska skriva ett uttryck för "${n} paket med p pennor i varje och ${pl(b, 'lös penna', 'lösa pennor')}". ${namn} skriver ${n} + p + ${b}. Vilket uttryck är rätt?`,
      options:[ratt, `${n} + p + ${b}`, `${n} · (p + ${b})`], answer:ratt,
      hints:['Vad betyder "i varje"? Vilket räknesätt blir det?',`${n} paket med p i varje blir ${n} · p. De lösa pennorna ligger inte i paketen.`],
      solution:`"I varje" betyder lika grupper, alltså gånger: ${n} · p. Sedan ${pl(b, 'lös', 'lösa')}: ${ratt}. ${namn} skrev plus i stället för gånger.`,
      diagnose: () => 'Ligger de lösa pennorna i paketen? Vilket räknesätt hör till "i varje"?' }); },
  vilkenText(){ let a, c; do { a=rnd(2,6); c=rnd(1,9); } while (a === c);
    const ratt=`${a} plåtar med b bullar på varje, och ${pl(c, 'bulle', 'bullar')} till.`;
    return choiceQ({ instr:'Välj den text som passar uttrycket.', prompt:`Vilken text passar uttrycket ${a} · b + ${c}?`,
      options:[ratt, `${a} plåtar med b bullar på varje, och ${pl(c, 'bulle', 'bullar')} äts upp.`, `${a+c} plåtar med b bullar på varje.`], answer:ratt,
      hints:[`Vad betyder ${a} · b? Vad betyder + ${c}?`,`${a} · b är ${a} grupper med b i varje. + ${c} betyder att ${c} läggs till.`],
      solution:`${a} · b är ${a} plåtar med b bullar på varje. + ${c} betyder ${pl(c, 'bulle', 'bullar')} till. De andra texterna blir ${a} · b − ${c} och ${a+c} · b.`,
      diagnose: () => 'Skriv ett uttryck för texten du valde. Blir det samma uttryck?' }); },
  restDelas(){ let a, b; do { a=rnd(2,8); b=rnd(2,5); } while (a === b);
    const ratt=`(k − ${a}) / ${b}`;
    return choiceQ({ instr:UTTR_INSTR, prompt:`Det finns k kakor. ${a} kakor äts upp. Resten delas lika mellan ${b} barn. Hur många får varje barn?`,
      options:[ratt, `k − ${a} / ${b}`, `(k − ${b}) / ${a}`, `k / ${b} − ${a}`], answer:ratt,
      hints:['Vad händer först, och vad händer sedan?',`Först k − ${a}. Sedan delas resten med ${b}. Hur visar du att hela resten delas?`],
      solution:`Först äts ${a} upp: k − ${a}. Sedan delas hela resten: ${ratt}. Utan parentes skulle bara ${a} delas.`,
      diagnose: () => 'Vad räknas först i uttrycket du valde? Stämmer det med texten?' })
  }
};

/* ---------- Del 4: Formler i vardagen (matematik-ak5-formler-i-vardagen) ---------- */
const SAKER = [['penna','pennor',[6,12]],['glass','glassar',[12,25]],['biljett','biljetter',[15,40]],['bulle','bullar',[8,15]],['block','block',[10,20]]];
const F = {
  /* Spår 1 */
  prisEnkel(){ const v=pick(SAKER), s=rnd(v[2][0], v[2][1]), a=rnd(2,6), ans=a*s;
    return numQ({ prompt:`En ${v[0]} kostar ${s} kr. Formeln är pris = antal · styckpris. Vad kostar ${a} ${v[1]}?`, answer:ans,
      hints:['Vilket tal är antalet? Vilket är styckpriset?',`Antalet är ${a} och styckpriset är ${s}. Räkna ${a} · ${s}.`],
      solution:`pris = ${a} · ${s} = ${ans} kr.`,
      wrongs:[[a+s,'Formeln säger antal gånger styckpris. Vad blir ' + a + ' · ' + s + '?']] }); },
  omkretsRekt(){ const l=rnd(4,9), b=rnd(2,l-1), ans=2*l+2*b;
    return numQ({ prompt:`Omkretsen är vägen runt rektangeln. Formeln är O = 2 · l + 2 · b. Räkna ut omkretsen.`, answer:ans, figure:FIG.rect(l, b),
      hints:['Hur lång är längden l? Hur lång är bredden b?',`l = ${l} och b = ${b}. Räkna 2 · ${l} + 2 · ${b}.`],
      solution:`O = 2 · ${l} + 2 · ${b} = ${2*l} + ${2*b} = ${ans} cm.`,
      wrongs:[[l*b,'Det är arean, ytan inuti. Omkretsen är vägen runt. Hur många sidor har rektangeln?'],[l+b,'Det är bara två av sidorna. Hur många sidor har rektangeln?']] }); },
  vilketTal(){ let a, s; do { a=rnd(2,6); s=rnd(8,20); } while (a === s);
    const [namn]=tvaNamn(), fragaAntal=Math.random()<.5, ratt=String(fragaAntal ? a : s);
    return choiceQ({ instr:'Välj talet.', prompt:`Formeln är pris = antal · styckpris. ${namn} köper ${a} glassar för ${s} kr styck. Vilket tal är ${fragaAntal ? 'antalet' : 'styckpriset'}?`,
      options:[String(a), String(s), String(a*s)], answer:ratt,
      hints:['Styckpris betyder vad en sak kostar. Antal betyder hur många.',`${a} glassar är antalet. ${s} kr styck är styckpriset.`],
      solution:`Antalet är ${a} och styckpriset är ${s} kr. Priset blir ${a} · ${s} = ${a*s} kr.`,
      diagnose: () => '"Styck" betyder för en sak. Vilket tal står det "styck" efter?' }); },
  kvadratOmkrets(){ const s=rnd(2,9), ans=4*s;
    return numQ({ prompt:`En kvadrat har fyra lika långa sidor. Formeln för omkretsen är O = 4 · s. Räkna ut omkretsen.`, answer:ans, figure:FIG.square(s),
      hints:['Hur lång är en sida s?',`s = ${s}. Räkna 4 · ${s}.`],
      solution:`O = 4 · ${s} = ${ans} cm.`,
      wrongs:[[s*s,'Det är arean. Omkretsen är vägen runt. Hur många sidor har kvadraten?'],[2*s,'Det är bara två sidor. Hur många sidor har en kvadrat?']] }); },

  /* Spår 2 */
  styckprisSaknas(){ const s=rnd(6,25), a=rnd(3,8), p=a*s;
    return numQ({ prompt:`${a} biljetter kostar ${p} kr tillsammans. Formeln är pris = antal · styckpris. Vad kostar en biljett?`, answer:s,
      hints:[`${a} · styckpris = ${p}. Vilket tal gånger ${a} blir ${p}?`,`Räkna ${p} / ${a}.`],
      solution:`${p} / ${a} = ${s} kr. Kolla: ${a} · ${s} = ${p}.`,
      wrongs:[[p*a,'Blir en biljett dyrare än alla tillsammans? Ska du gånga eller dela?'],[p-a,`Formeln har gånger. Vilket tal gånger ${a} blir ${p}?`]] }); },
  antalSaknas(){ const [namn]=tvaNamn(), s=rnd(4,12), a=rnd(3,9), p=a*s;
    return numQ({ prompt:`Pennor kostar ${s} kr styck. ${namn} betalar ${p} kr. Formeln är pris = antal · styckpris. Hur många pennor köper ${namn}?`, answer:a,
      hints:[`antal · ${s} = ${p}. Vilket tal gånger ${s} blir ${p}?`,`Räkna ${p} / ${s}.`],
      solution:`${p} / ${s} = ${a} pennor. Kolla: ${a} · ${s} = ${p} kr.`,
      wrongs:[[p-s,`Formeln har gånger. Vilket tal gånger ${s} blir ${p}?`]] }); },
  omkretsBokstav(){ const l=rnd(10,30), b=rnd(5,l-1), ans=2*l+2*b;
    return numQ({ prompt:`Formeln för omkretsen av en rektangel är O = 2 · l + 2 · b. Räkna ut O när l = ${l} cm och b = ${b} cm.`, answer:ans,
      hints:['Sätt in talen i stället för l och b. Vad räknar du först?',`2 · ${l} = ${2*l} och 2 · ${b} = ${2*b}. Lägg ihop.`],
      solution:`O = 2 · ${l} + 2 · ${b} = ${2*l} + ${2*b} = ${ans} cm.`,
      wrongs:[[l*b,'Det är arean. Omkretsen är vägen runt.'],[l+b,'Det är halva vägen runt. Hur många långa och korta sidor finns det?'],[2*l+b,'Du tog bara en kort sida. Hur många korta sidor har en rektangel?']] }); },
  kanot(){ const f=pick([30,40,50]), c=pick([20,25,30]), t=rnd(2,5), ans=f+c*t;
    return numQ({ prompt:`Att hyra en kanot kostar ${f} kr plus ${c} kr per timme. Formeln är pris = ${f} + ${c} · t, där t är antalet timmar. Vad kostar det att hyra kanoten i ${t} timmar?`, answer:ans,
      hints:['Sätt in antalet timmar i stället för t. Vad räknar du först?',`${c} · ${t} = ${c*t}. Lägg sedan till ${f}.`],
      solution:`pris = ${f} + ${c} · ${t} = ${f} + ${c*t} = ${ans} kr.`,
      wrongs:[[(f+c)*t,'Vad räknar du först, plus eller gånger? Betalar du ' + f + ' kr varje timme?'],[f+c,'Det är priset för en timme. Hur många timmar är det?']] }); },

  /* Spår 3 */
  baklanges(){ const b=rnd(2,9), l=rnd(b+1,15), O=2*l+2*b;
    return numQ({ prompt:`En rektangel har omkretsen ${O} cm och längden ${l} cm. Formeln är O = 2 · l + 2 · b. Hur bred är rektangeln?`, answer:b,
      hints:['Hur mycket av omkretsen är de två långa sidorna? Hur mycket blir kvar?',`2 · ${l} = ${2*l}. ${O} − ${2*l} = ${O-2*l}. Det är två korta sidor.`],
      solution:`${O} − 2 · ${l} = ${O-2*l}. Det är två bredder, så b = ${O-2*l} / 2 = ${b} cm. Kolla: 2 · ${l} + 2 · ${b} = ${O}.`,
      wrongs:[[O-2*l,'Det är båda de korta sidorna tillsammans. Hur lång är en av dem?'],[O-l,'Rektangeln har två långa sidor. Hur mycket är båda tillsammans?']] }); },
  langreAn(){ const b=rnd(2,8), d=rnd(1,5), l=b+d, O=2*l+2*b;
    return numQ({ prompt:`En rektangel har omkretsen ${O} cm. Den är ${d} cm längre än den är bred. Hur bred är rektangeln?`, answer:b,
      hints:['Halva omkretsen är en längd och en bredd. Hur mycket är det?',`Halva omkretsen är ${O/2} cm. Det är två bredder plus ${d}. Ta bort ${d} och dela med 2.`],
      solution:`${O} / 2 = ${O/2}. Längd + bredd = ${O/2}, och längden är bredden + ${d}. ${O/2} − ${d} = ${O/2-d}, och ${O/2-d} / 2 = ${b} cm. Längden är ${l} cm. Kolla: 2 · ${l} + 2 · ${b} = ${O}.`,
      wrongs:[[l,`Det är längden. Hur bred är rektangeln, om den är ${d} cm kortare?`],[O/2,'Det är en längd och en bredd tillsammans. Hur bred är rektangeln?']] }); },
  lika(){ const c=pick([10,15,20]), diff=pick([5,10]), d=c+diff, t=rnd(2,6), f=diff*t;
    return numQ({ prompt:`Uthyrning A: pris = ${f} + ${c} · t. Uthyrning B: pris = ${d} · t. t är antalet timmar. Efter hur många timmar kostar cyklarna lika mycket?`, answer:t,
      hints:['Prova t = 1, 2, 3 … i båda formlerna. När blir priserna lika?',`B kostar ${diff} kr mer per timme, men A börjar på ${f} kr. Hur många timmar tar det för B att komma ikapp ${f} kr?`],
      solution:`B kommer ikapp ${diff} kr per timme: ${f} / ${diff} = ${t} timmar. Kolla: A = ${f} + ${c} · ${t} = ${f+c*t} kr och B = ${d} · ${t} = ${d*t} kr.`,
      wrongs:[[f/c,'Prova talet i båda formlerna. Blir priserna lika?']] }); },
  formelVal(){ const f=pick([10,15,20]), c=pick([25,30,35,40]), ratt=`p = ${f} + ${c} · a`;
    return choiceQ({ instr:'Välj formeln.', prompt:`På ett bad kostar entrén ${c} kr per person. Parkeringen kostar ${f} kr per bil. Vilken formel ger priset p för en bil med a personer?`,
      options:[ratt, `p = (${f} + ${c}) · a`, `p = ${c} + ${f} · a`], answer:ratt,
      hints:['Vad betalar man en gång, och vad betalar man för varje person?',`Entrén betalas för varje person: ${c} · a. Parkeringen betalas en gång: ${f}.`],
      solution:`Entrén: ${c} · a. Parkeringen en gång: ${f}. ${ratt}. Med (${f} + ${c}) · a skulle man betala parkering för varje person.`,
      diagnose: () => 'Prova formeln du valde med a = 2. Betalar bilen parkering en gång eller två?' }); }
};

/* ---------- Del 5: Instruktioner som upprepas (matematik-ak5-programmering) ---------- */
const START = 'Roboten pekar uppåt när programmet börjar.';
const HALL = ['uppåt', 'åt höger', 'nedåt', 'åt vänster'];
const P = {
  /* Spår 1 */
  hall(){ const a=rnd(1,4), b=rnd(1,4), typ=rnd(0,2); let rader, vrid;
    if (typ===0) { const s=pick(['höger','vänster']); rader=[`Gå fram ${a}`, `Sväng ${s}`, `Gå fram ${b}`]; vrid = s==='höger' ? 1 : 3; }
    else if (typ===1) { rader=[`Gå fram ${a}`, 'Sväng höger', `Gå fram ${b}`, 'Sväng höger']; vrid=2; }
    else { rader=[`Gå fram ${a}`, 'Sväng höger', `Gå fram ${b}`, 'Sväng vänster']; vrid=0; }
    return choiceQ({ instr:'Välj riktningen.', prompt:`${START} Åt vilket håll pekar roboten när programmet är klart?`, figure:kod(rader),
      options:HALL, answer:HALL[vrid],
      hints:['Gå fram ändrar inte riktningen. Vilka rader gör det?','Följ en rad i taget. Sväng höger är ett kvarts varv medsols, sväng vänster ett kvarts varv motsols.'],
      solution:`Bara svängarna ändrar riktningen. Roboten pekar ${HALL[vrid]} när programmet är klart.`,
      diagnose: () => 'Peka uppåt med fingret och vrid det för varje sväng i programmet.' }); },
  upprepaRutor(){ const n=rnd(2,5), k=rnd(2,4), ans=n*k;
    return numQ({ prompt:`${START} Hur många rutor går roboten?`, answer:ans, figure:kod([`Upprepa ${n} gånger:`, IN+`Gå fram ${k}`]),
      hints:['Det som står inuti upprepningen görs flera gånger. Hur många gånger?',`Roboten går ${k} rutor ${n} gånger. Räkna ${n} · ${k}.`],
      solution:`${n} gånger ${k} rutor: ${n} · ${k} = ${ans} rutor.`,
      wrongs:[[n+k,`Roboten går ${k} rutor varje gång. Hur många gånger gör den det?`],[k,'Det är en gång. Hur många gånger görs raden?']] }); },
  vadRitas(){ const k=pick([2,3,5]), ratt=`en kvadrat där varje sida är ${k} rutor`;
    return choiceQ({ instr:'Välj det som roboten ritar.', prompt:`${START} Vad ritar programmet?`, figure:kod(['Upprepa 4 gånger:', IN+`Gå fram ${k}`, IN+'Sväng höger']),
      options:[ratt, 'en kvadrat där varje sida är 4 rutor', `en rak linje som är ${4*k} rutor lång`], answer:ratt,
      hints:['Rita vägen med fingret. Vad gör roboten efter varje sida?',`Roboten går ${k} rutor och svänger. Det gör den 4 gånger.`],
      solution:`Roboten går ${k} rutor och svänger höger, 4 gånger. Det blir en kvadrat med sidan ${k}. Talet 4 visar hur många gånger, inte hur lång sidan är.`,
      diagnose: () => 'Vilket tal visar hur långt roboten går, och vilket visar hur många gånger?' }); },
  hurMangaGanger(){ const k=rnd(2,4), n=rnd(2,5), rader=[];
    for (let i = 0; i < n; i++) rader.push(`Gå fram ${k}`, 'Sväng höger');
    return numQ({ prompt:`Programmet kan skrivas kortare så här: Upprepa ___ gånger: Gå fram ${k} – Sväng höger. Vilket tal ska stå på strecket?`, answer:n, figure:kod(rader),
      hints:['Vilka rader kommer flera gånger?',`Paret "Gå fram ${k}" och "Sväng höger" kommer flera gånger. Räkna hur många par det är.`],
      solution:`Paret Gå fram ${k} – Sväng höger står ${n} gånger. Därför: Upprepa ${n} gånger.`,
      wrongs:[[2*n,'Det är antalet rader. Hur många rader är ett par?']] }); },

  /* Spår 2 */
  rektangel(){ let w, h; do { w=rnd(2,5); h=rnd(2,5); } while (w === h);
    const ratt=`Upprepa 2 gånger: Gå fram ${h} – Sväng höger – Gå fram ${w} – Sväng höger`;
    return choiceQ({ instr:'Välj programmet.', prompt:`${START} Vilket program ritar en rektangel som är ${w} rutor bred och ${h} rutor hög?`,
      options:[ratt, `Upprepa 4 gånger: Gå fram ${h} – Sväng höger`, `Upprepa 2 gånger: Gå fram ${h} – Sväng höger – Gå fram ${w}`], answer:ratt,
      hints:['En rektangel har två långa och två korta sidor. Vad upprepas?',`Uppåt ${h}, sväng, åt höger ${w}, sväng. Det görs två gånger.`],
      solution:`En sida på ${h} och en på ${w}, med en sväng efter varje. Det görs 2 gånger: ${ratt}.`,
      diagnose: () => 'Följ programmet du valde med fingret. Svänger roboten efter varje sida?' }); },
  trappa(){ const n=rnd(3,7), fraga=rnd(0,1), ans = fraga===0 ? n : 2*n;
    return numQ({ prompt: fraga===0 ? `${START} Hur många rutor högre upp står roboten när programmet är klart?` : `${START} Hur många rutor går roboten totalt?`, answer:ans,
      figure:kod([`Upprepa ${n} gånger:`, IN+'Gå fram 1', IN+'Sväng höger', IN+'Gå fram 1', IN+'Sväng vänster']),
      hints:['Vad gör roboten under ett varv i upprepningen?',`Under ett varv går roboten 1 upp och 1 åt höger. Det görs ${n} gånger.`],
      solution:`Programmet ritar en trappa. Varje varv: 1 upp och 1 åt höger. ${n} varv: ${n} rutor upp och ${n} åt höger, ${2*n} rutor totalt.`,
      wrongs: fraga===0 ? [[2*n,'Det är alla rutor. Hur många av dem går uppåt?'],[1,'Det är ett varv. Hur många gånger görs det?']] : [[n,'Under varje varv går roboten två gånger. Hur många rutor blir det?'],[2,'Det är ett varv. Hur många gånger görs det?']] }); },
  totalRutor(){ const n=rnd(2,4), a=rnd(2,4), b=rnd(1,5), ans=n*a+b;
    return numQ({ prompt:`${START} Hur många rutor går roboten totalt?`, answer:ans, figure:kod([`Upprepa ${n} gånger:`, IN+`Gå fram ${a}`, 'Sväng höger', `Gå fram ${b}`]),
      hints:['Vilka rader står inuti upprepningen? Det visar indraget.',`Bara Gå fram ${a} görs ${n} gånger. Gå fram ${b} görs en gång.`],
      solution:`${n} · ${a} = ${n*a} rutor uppåt. Sedan ${pl(b, 'ruta', 'rutor')} åt höger. ${n*a} + ${b} = ${ans} rutor.`,
      wrongs:[[n*(a+b),`Står Gå fram ${b} inuti upprepningen? Titta på indraget.`],[a+b,`Gå fram ${a} står inuti upprepningen. Hur många gånger görs den?`]] }); },
  fyllTal(){ const typ=rnd(0,2); let rader, mal, ans;
    if (typ===0) { const k=rnd(2,4); rader=['Upprepa ___ gånger:', IN+`Gå fram ${k}`, IN+'Sväng höger']; mal=`en kvadrat där varje sida är ${k} rutor`; ans=4; }
    else if (typ===1) { const w=rnd(2,3), h=w+rnd(1,2); rader=['Upprepa ___ gånger:', IN+`Gå fram ${h}`, IN+'Sväng höger', IN+`Gå fram ${w}`, IN+'Sväng höger']; mal=`en rektangel som är ${w} rutor bred och ${h} rutor hög`; ans=2; }
    else { ans=rnd(3,6); rader=['Upprepa ___ gånger:', IN+'Gå fram 1', IN+'Sväng höger', IN+'Gå fram 1', IN+'Sväng vänster']; mal=`en trappa med ${ans} steg`; }
    return numQ({ prompt:`${START} Programmet ska rita ${mal}. Vilket tal ska stå på strecket?`, answer:ans, figure:kod(rader),
      hints:['Vad ritar roboten under ett varv i upprepningen?', typ===0 ? 'Ett varv ritar en sida. Hur många sidor har en kvadrat?' : typ===1 ? 'Ett varv ritar en lång och en kort sida. Hur många av varje har en rektangel?' : 'Ett varv ritar ett steg. Hur många steg ska trappan ha?'],
      solution: typ===0 ? 'Ett varv ritar en sida. En kvadrat har 4 sidor: Upprepa 4 gånger.' : typ===1 ? 'Ett varv ritar en lång och en kort sida. En rektangel har två av varje: Upprepa 2 gånger.' : `Ett varv ritar ett steg. Trappan har ${ans} steg: Upprepa ${ans} gånger.`,
      wrongs: typ===1 ? [[4,'Ett varv ritar två sidor. Hur många varv behövs för fyra sidor?']] : [] }); },

  /* Spår 3 */
  nastlad(){ const a=rnd(2,4), b=rnd(2,3), c=rnd(1,3), ans=a*b*c;
    return numQ({ prompt:`${START} Det finns en upprepning inuti en upprepning. Hur många rutor går roboten totalt?`, answer:ans,
      figure:kod([`Upprepa ${a} gånger:`, IN+`Upprepa ${b} gånger:`, IN+IN+`Gå fram ${c}`, IN+'Sväng höger']),
      hints:['Hur många rutor går roboten under ett varv i den yttre upprepningen?',`Inuti: ${b} gånger ${pl(c, 'ruta', 'rutor')} = ${b*c} rutor. Det görs ${a} gånger.`],
      solution:`Den inre upprepningen: ${b} · ${c} = ${b*c} rutor. Den yttre görs ${a} gånger: ${a} · ${b*c} = ${ans} rutor.`,
      wrongs:[[a*c,`Gå fram ${c} står inuti två upprepningar. Hur många gånger görs den under ett yttre varv?`],[b*c,'Det är ett yttre varv. Hur många gånger görs det?'],[a+b+c,'Upprepning betyder gånger. Hur många gånger görs Gå fram totalt?']] }); },
  pekarHall(){ const n=rnd(5,11), typ=rnd(0,1);
    const rader = typ===0 ? [`Upprepa ${n} gånger:`, IN+'Gå fram 1', IN+'Sväng höger'] : [`Upprepa ${n} gånger:`, IN+'Sväng höger', IN+'Sväng höger', IN+'Sväng vänster'];
    const svar = HALL[n % 4];
    return choiceQ({ instr:'Välj riktningen.', prompt:`${START} Åt vilket håll pekar roboten när programmet är klart?`, figure:kod(rader),
      options:HALL, answer:svar,
      hints:[typ===0 ? 'Hur många svängar blir det totalt? Efter hur många svängar pekar roboten uppåt igen?' : 'Hur mycket vrider sig roboten under ett varv? Två höger och en vänster blir …?', `Efter 4 svängar åt höger pekar roboten uppåt igen. Det blir ${n} svängar åt höger totalt.`],
      solution:`${typ===1 ? 'Varje varv blir en sväng åt höger totalt. ' : ''}${n % 4 === 0 ? `${n} svängar åt höger är ${n/4} hela varv. Roboten pekar ${svar} igen.` : `${n} svängar åt höger. ${Math.floor(n/4)*4} av dem är ${Math.floor(n/4) === 1 ? 'ett helt varv' : `${Math.floor(n/4)} hela varv`}, och ${pl(n % 4, 'sväng', 'svängar')} blir kvar. Roboten pekar ${svar}.`}`,
      diagnose: () => 'Fyra svängar åt höger är ett helt varv. Hur många svängar blir kvar efter de hela varven?' }); },
  kortast(){ let w, h; do { w=rnd(2,5); h=rnd(2,5); } while (w === h);
    const rader=[]; for (let i = 0; i < 2; i++) rader.push(`Gå fram ${h}`, 'Sväng höger', `Gå fram ${w}`, 'Sväng höger');
    const ratt=`Upprepa 2 gånger: Gå fram ${h} – Sväng höger – Gå fram ${w} – Sväng höger`;
    return choiceQ({ instr:'Välj programmet.', prompt:`${START} Vilket program med upprepning ritar samma figur som programmet i rutan?`, figure:kod(rader),
      options:[ratt, `Upprepa 4 gånger: Gå fram ${h} – Sväng höger`, `Upprepa 2 gånger: Gå fram ${h} – Sväng höger – Gå fram ${w}`], answer:ratt,
      hints:['Vilka rader upprepas i programmet i rutan? I vilken ordning?',`De fyra första raderna kommer två gånger. Roboten går först ${h} uppåt.`],
      solution:`Raderna Gå fram ${h} – Sväng höger – Gå fram ${w} – Sväng höger kommer två gånger. Programmet ritar en rektangel som är ${w} bred och ${h} hög. I programmet utan den sista svängen svänger roboten inte efter den andra sidan, så det blir ingen rektangel.`,
      diagnose: () => 'Följ programmet du valde med fingret. Svänger roboten efter varje sida, och blir det samma rektangel?' }); },
  varv(){ let w, h; do { w=rnd(2,4); h=rnd(2,5); } while (w === h);
    const v=rnd(2,3), ans=2*v;
    return numQ({ prompt:`${START} Roboten ska gå runt rektangeln ${v} hela varv. Vilket tal ska stå på strecket?`, answer:ans,
      figure:kod(['Upprepa ___ gånger:', IN+`Gå fram ${h}`, IN+'Sväng höger', IN+`Gå fram ${w}`, IN+'Sväng höger']),
      hints:['Hur stor del av rektangeln ritar roboten under ett varv i upprepningen?',`Ett varv i upprepningen ritar två sidor, alltså en halv rektangel. Hur många behövs för ${v} hela varv?`],
      solution:`Ett varv i upprepningen är en halv väg runt. Ett helt varv runt rektangeln är 2 gånger. ${v} varv: ${v} · 2 = ${ans}.`,
      wrongs:[[v,'Ritar upprepningen hela rektangeln på ett varv, eller bara en del?'],[4*v,'Ett varv i upprepningen ritar två sidor. Hur många behövs för fyra sidor?']] }); }
};

/* ---------- Del 6: Hitta buggen (matematik-ak5-hitta-buggen) ---------- */
const MAL = 'Roboten pekar uppåt. Målet syns streckat i bilden.';
const bild = (w, h, rader) => malRutnat(w, h) + kod(rader, true);
const RADER3 = ['Rad 1','Rad 2','Rad 3'];
function rektRader(w, h){ return [`Gå fram ${h}`, 'Sväng höger', `Gå fram ${w}`, 'Sväng höger', `Gå fram ${h}`, 'Sväng höger', `Gå fram ${w}`]; }
const olikaWH = () => { let w, h; do { w=rnd(2,5); h=rnd(2,5); } while (w === h); return [w, h]; };
const B = {
  /* Spår 1 */
  vilkenRad(){ const s=rnd(2,4), typ=rnd(0,1), t=pick([2,3,4,5].filter(x => x !== s)), n=pick([3,5]);
    const rader = typ===0 ? ['Upprepa 4 gånger:', IN+`Gå fram ${t}`, IN+'Sväng höger'] : [`Upprepa ${n} gånger:`, IN+`Gå fram ${s}`, IN+'Sväng höger'];
    const ratt = typ===0 ? 'Rad 2' : 'Rad 1';
    return choiceQ({ instr:'Välj raden.', prompt:`${MAL} Programmet ska rita en kvadrat där varje sida är ${s} rutor. Vilken rad har buggen?`, figure:bild(s, s, rader),
      options:RADER3, answer:ratt,
      hints:['Följ programmet en rad i taget. Hur långa blir sidorna? Hur många sidor blir det?', typ===0 ? `Målets sidor är ${s} rutor. Hur långt går roboten på rad 2?` : `En kvadrat har 4 sidor. Hur många gånger upprepas det?`],
      solution: typ===0 ? `Rad 2 säger Gå fram ${t}, men sidan ska vara ${s}. Rätt rad: Gå fram ${s}.` : `Rad 1 säger ${n} gånger, men en kvadrat har 4 sidor. Rätt rad: Upprepa 4 gånger.`,
      diagnose: () => 'Jämför varje rad med målet. Vilken rad gör att roboten gör något annat än målet?' }); },
  rattTal(){ const s=rnd(2,4), t=pick([2,3,4,5].filter(x => x !== s));
    return numQ({ prompt:`${MAL} Programmet ska rita en kvadrat där varje sida är ${s} rutor. Buggen finns på rad 2. Vilket tal ska stå efter Gå fram på rad 2?`, answer:s,
      figure:bild(s, s, ['Upprepa 4 gånger:', IN+`Gå fram ${t}`, IN+'Sväng höger']),
      hints:['Hur lång är en sida i målet?',`Räkna rutorna på en sida i målet. Roboten ska gå så många rutor.`],
      solution:`Varje sida i målet är ${s} rutor. Rad 2 ska vara Gå fram ${s}, inte Gå fram ${t}. Testa sedan programmet igen.`,
      wrongs:[[t,'Det är talet som står där nu. Det är buggen. Hur lång är sidan i målet?'],[4,'4 är hur många gånger det upprepas. Hur lång är en sida?']] }); },
  upprepaTal(){ const typ=rnd(0,1); let rader, ans, w, h, fel;
    if (typ===0) { w=h=rnd(2,4); fel=pick([3,5]); rader=[`Upprepa ${fel} gånger:`, IN+`Gå fram ${w}`, IN+'Sväng höger']; ans=4; }
    else { [w, h]=olikaWH(); fel=pick([1,3]); rader=[`Upprepa ${fel} ${fel === 1 ? 'gång' : 'gånger'}:`, IN+`Gå fram ${h}`, IN+'Sväng höger', IN+`Gå fram ${w}`, IN+'Sväng höger']; ans=2; }
    return numQ({ prompt:`${MAL} Buggen finns på rad 1. Vilket tal ska stå där, så att roboten ritar målet och slutar där den började?`, answer:ans, figure:bild(w, h, rader),
      hints:['Vad ritar roboten under ett varv i upprepningen?', typ===0 ? 'Ett varv ritar en sida. Hur många sidor har målet?' : 'Ett varv ritar två sidor. Hur många varv behövs för fyra sidor?'],
      solution: typ===0 ? 'Ett varv ritar en sida. Kvadraten har 4 sidor, så rad 1 ska vara Upprepa 4 gånger.' : 'Ett varv ritar en lång och en kort sida. Rektangeln har fyra sidor, så rad 1 ska vara Upprepa 2 gånger.',
      wrongs:[[fel,'Det är talet som står där nu. Det är buggen. Hur många varv behövs?']].concat(typ===1 ? [[4,'Ett varv ritar två sidor. Hur många varv behövs för fyra sidor?']] : []) }); },
  svangFel(){ const s=rnd(2,4), ratt='Roboten svänger åt fel håll och kommer utanför rutnätet.';
    return choiceQ({ instr:'Välj det som blir fel.', prompt:`${MAL} Programmet ska rita kvadraten. Vad blir fel?`, figure:bild(s, s, ['Upprepa 4 gånger:', IN+`Gå fram ${s}`, IN+'Sväng vänster']),
      options:[ratt, 'Sidorna blir för långa.', 'Roboten går för få sidor.'], answer:ratt,
      hints:['Följ programmet med fingret. Åt vilket håll går roboten efter den första sidan?',`Efter ${s} rutor uppåt svänger roboten vänster. Vad finns till vänster om startrutan?`],
      solution:`Sidorna och antalet stämmer, men rad 3 är buggen. Roboten svänger vänster och går utanför rutnätet. Rätt rad: Sväng höger.`,
      diagnose: () => 'Kolla sidornas längd och antalet varv. Stämmer de? Vad är det då som blir fel?' }); },

  /* Spår 2 */
  testlogg(){ const [w, h]=olikaWH(), rader=rektRader(w, h), bug=rnd(1,6);
    let ny;
    if (bug % 2 === 1) { const ratt = bug === 3 ? w : h; ny = pick([2,3,4,5].filter(x => x !== ratt && x !== (bug === 3 ? h : w))); rader[bug-1]=`Gå fram ${ny}`; }
    else rader[bug-1]='Sväng vänster';
    return numQ({ prompt:`${MAL} Programmet ska rita rektangeln. Följ en rad i taget. På vilken rad finns buggen?`, answer:bug, figure:bild(w, h, rader),
      hints:['Läs en rad. Gör roboten samma sak som målet? Gå vidare till nästa rad.','Den första raden där roboten gör något annat än målet är buggen.'],
      solution:`Rad ${bug} säger ${rader[bug-1]}. ${bug % 2 === 1 ? `Där ska det stå Gå fram ${bug === 3 ? w : h}.` : 'Där ska det stå Sväng höger.'} Rätta raden och testa hela programmet igen.`,
      wrongs: bug < 7 ? [[bug+1,'Där syns felet, men gick roboten rätt på raden innan? Kolla raden före.']] : [] }); },
  bytPlats(){ const [w, h]=olikaWH(), rader=rektRader(w, h), i=rnd(1,6);
    [rader[i-1], rader[i]] = [rader[i], rader[i-1]];
    const ratt=`Rad ${i} och rad ${i+1}`, andra=shuffle([1,2,3,4,5,6].filter(j => j !== i)).slice(0,2).map(j => `Rad ${j} och rad ${j+1}`);
    return choiceQ({ instr:'Välj raderna.', prompt:`${MAL} Två rader som står bredvid varandra har bytt plats. Vilka?`, figure:bild(w, h, rader),
      options:[ratt, ...andra], answer:ratt,
      hints:['Roboten ska gå en sida och sedan svänga, om och om igen. Var bryts mönstret?','Följ en rad i taget. Var gör roboten något annat än målet första gången?'],
      solution:`Rad ${i} och rad ${i+1} har bytt plats. När de byter tillbaka går roboten en sida och svänger, hela vägen runt.`,
      diagnose: () => 'Hitta två rader i rad som är Gå fram eller Sväng båda två. Där har något bytt plats.' }); },
  rattInstruktion(){ const [w, h]=olikaWH(), rader=rektRader(w, h), bug=pick([3,5,7]), ratt = bug === 5 ? h : w, fel = bug === 5 ? w : h;
    rader[bug-1]=`Gå fram ${fel}`;
    return choiceQ({ instr:'Välj den rätta raden.', prompt:`${MAL} Rad ${bug} är fel. Vad ska stå på rad ${bug}?`, figure:bild(w, h, rader),
      options:[`Gå fram ${ratt}`, `Gå fram ${fel}`, 'Sväng höger'], answer:`Gå fram ${ratt}`,
      hints:[`Var står roboten och åt vilket håll pekar den när den kommer till rad ${bug}?`, bug === 5 ? 'Nu ska roboten gå nedåt, längs en hög sida. Hur hög är rektangeln?' : 'Nu ska roboten gå längs en bred sida. Hur bred är rektangeln?'],
      solution:`På rad ${bug} går roboten längs en ${bug === 5 ? 'hög' : 'bred'} sida. Den är ${ratt} rutor. Rätt rad: Gå fram ${ratt}.`,
      diagnose: () => 'Följ programmet med fingret fram till raden. Hur långt ska roboten gå där för att följa målet?' }); },
  slutRatt(){ const s=rnd(2,4), n=pick([5,6]), ratt='Nej. Roboten fortsätter efter kvadraten och slutar på fel ställe.';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${MAL} Figuren som ritas ser ut som kvadraten. Är programmet rätt?`, figure:bild(s, s, [`Upprepa ${n} gånger:`, IN+`Gå fram ${s}`, IN+'Sväng höger']),
      options:[ratt, 'Ja. Figuren blir rätt, så programmet är rätt.', 'Nej. Kvadraten blir för stor.'], answer:ratt,
      hints:['Hur många sidor har kvadraten? Hur många gånger upprepas det?',`Efter 4 varv är kvadraten klar. Vad gör roboten under varv ${n === 5 ? 5 : '5 och 6'}?`],
      solution:`Efter 4 varv är kvadraten klar. Sedan går roboten ${n-4} ${n === 5 ? 'sida' : 'sidor'} till, på linjer som redan finns, och slutar på fel ställe. Rätt rad 1: Upprepa 4 gånger. Testa både figuren och var roboten slutar.`,
      diagnose: () => 'Följ programmet. Var står roboten när programmet är klart?' }); },

  /* Spår 3 */
  andraVarvet(){ const [w, h]=olikaWH(), typ=rnd(0,1);
    const rader = typ===0 ? ['Upprepa 2 gånger:', IN+`Gå fram ${h}`, IN+'Sväng höger', IN+`Gå fram ${w}`, IN+'Sväng vänster'] : ['Upprepa 3 gånger:', IN+`Gå fram ${h}`, IN+'Sväng höger', IN+`Gå fram ${w}`, IN+'Sväng höger'];
    const ans = typ===0 ? 5 : 1;
    return numQ({ prompt:`${MAL} Följ programmet en rad i taget, varv för varv. På vilken rad finns buggen?`, answer:ans, figure:bild(w, h, rader),
      hints:['Under första varvet kan allt se rätt ut. Fortsätt följa programmet. Vad händer under nästa varv?', typ===0 ? 'Åt vilket håll pekar roboten när andra varvet börjar? Den ska gå nedåt.' : 'Hur många varv behövs för hela rektangeln? Vad händer efter det?'],
      solution: typ===0 ? `Efter rad 5 pekar roboten uppåt i stället för nedåt. Andra varvet går då uppåt igen. Rad 5 ska vara Sväng höger.` : `Två varv ritar hela rektangeln. Det tredje varvet går en gång till runt halva rektangeln, och roboten slutar på fel ställe. Rad 1 ska vara Upprepa 2 gånger.`,
      wrongs: typ===0 ? [[3,'Rad 3 svänger höger, som målet. Åt vilket håll pekar roboten efter rad 5?']] : [[5,'Rad 5 svänger höger, som målet. Hur många varv görs?']] }); },
  intesamma(){ const s=rnd(2,4), ratt=`Upprepa 2 gånger: Gå fram ${s} – Gå fram ${s} – Sväng höger`;
    return choiceQ({ instr:'Välj programmet som ritar något annat.', prompt:`Roboten pekar uppåt. Tre av programmen ritar samma kvadrat. Vilket program ritar något annat?`,
      options:[ratt, `Upprepa 4 gånger: Gå fram ${s} – Sväng höger`, `Upprepa 2 gånger: Gå fram ${s} – Sväng höger – Gå fram ${s} – Sväng höger`, `Upprepa 4 gånger: Sväng höger – Sväng vänster – Gå fram ${s} – Sväng höger`], answer:ratt,
      hints:['Följ varje program med fingret. Hur lång blir första sidan?','Två Gå fram i rad utan sväng emellan blir en lång sida.'],
      solution:`I ${ratt} går roboten ${s} + ${s} = ${2*s} rutor innan den svänger, och den ritar bara två sidor. De andra ritar en kvadrat med sidan ${s}. Sväng höger följt av sväng vänster tar ut varandra.`,
      diagnose: () => 'Följ programmet du valde. Blir det en kvadrat med sidan ' + s + '?' }); },
  testaMer(){ const [namn]=tvaNamn(), [w, h]=olikaWH(), ratt='Att roboten slutar på rätt ställe och pekar åt rätt håll.';
    return choiceQ({ instr:'Välj det som är bäst att kolla.', prompt:`${namn} har rättat en bugg i ett program som ska rita en rektangel som är ${w} rutor bred och ${h} rutor hög. Figuren ser rätt ut nu. Vad mer ska ${namn} kolla?`,
      options:[ratt, 'Att programmet har så många rader som möjligt.', 'Ingenting mer, figuren ser ju rätt ut.'], answer:ratt,
      hints:['Kan ett program rita rätt figur men ändå göra något fel?','Tänk på programmet med en upprepning för mycket. Var slutade roboten då?'],
      solution:'Ett program kan rita rätt figur men fortsätta för länge eller sluta åt fel håll. Därför testar man både figuren, var roboten slutar och åt vilket håll den pekar.',
      diagnose: () => 'Tänk på ett program som går ett varv för mycket. Syns det i figuren?' }); },
  lasMal(){ const [w, h]=olikaWH(), t=pick([2,3,4,5].filter(x => x !== w));
    return numQ({ prompt:`Roboten pekar uppåt. Målet finns bara i bilden. Läs av målet och rätta buggen. Vilket tal ska stå efter Gå fram på rad 4?`, answer:w,
      figure:bild(w, h, ['Upprepa 2 gånger:', IN+`Gå fram ${h}`, IN+'Sväng höger', IN+`Gå fram ${t}`, IN+'Sväng höger']),
      hints:['Rad 4 kommer efter första svängen. Åt vilket håll går roboten då?','Roboten går åt höger längs den övre sidan. Räkna hur många rutor den sidan är i bilden.'],
      solution:`Efter rad 3 pekar roboten åt höger. Målet är ${w} rutor brett, så rad 4 ska vara Gå fram ${w}.`,
      wrongs:[[t,'Det är talet som står där nu. Hur brett är målet i bilden?'],[h,'Det är höjden. Rad 4 går åt höger. Hur brett är målet?']] }); }
};

omrade({
  arskurs:5, amne:'matematik', omrade:'algebra', namn:'Algebra',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak5-talfoljder-med-regel', spar:1, uppgift:T.nasta },
    { del:'matematik-ak5-uttryck', spar:1, uppgift:U.varde },
    { del:'matematik-ak5-uttryck-fran-text', spar:1, uppgift:X.plusText },
    { del:'matematik-ak5-formler-i-vardagen', spar:2, uppgift:F.omkretsBokstav },
    { del:'matematik-ak5-programmering', spar:2, uppgift:P.totalRutor },
    { del:'matematik-ak5-hitta-buggen', spar:3, uppgift:B.andraVarvet },
    { del:'matematik-ak5-talfoljder-med-regel', spar:3, uppgift:T.granska },
    { del:'matematik-ak5-uttryck-fran-text', spar:3, uppgift:X.restDelas }
  ],
  delar:{
    'matematik-ak5-talfoljder-med-regel':{
      titel:'Talföljder med regel',
      forklaring:[
        'En [[talföljd]] är tal i en viss ordning. Talen följer en [[regel]].',
        'Regeln har två delar: ett [[starttal]] och vad som händer varje gång. Talen kan [[öka]] med samma tal, [[minska]] med samma tal eller [[dubblas|dubbla]].',
        'Varje tal står på en [[plats]]. Från plats 1 till plats 20 är det 19 hopp. Därför behöver du inte skriva alla tal för att veta vad som står på plats 20.'
      ],
      exempel:{ titel:'Exempel: 8, 13, 18, 23 … Vilket tal står på plats 20?', steg:['Regeln: börja på 8 och öka med 5.','Från plats 1 till plats 20 är det 19 hopp.','8 + 19 · 5 = 8 + 95 = 103.','Kolla med plats 2: 8 + 1 · 5 = 13. Det stämmer.'] },
      ord:{
        'talföljd':'Tal i en ordning som följer en regel, till exempel 2, 4, 6, 8.',
        'regel':'Det som bestämmer nästa tal. Den har ett starttal och vad som händer varje gång.',
        'starttal':'Det första talet i talföljden.',
        'öka':'Bli större. Öka med 5 betyder plus 5 varje gång.',
        'minska':'Bli mindre. Minska med 3 betyder minus 3 varje gång.',
        'dubbla':'Ta gånger 2. 4 dubblat blir 8.',
        'plats':'Var i ordningen ett tal står. Det första talet står på plats 1.'
      },
      antal:8,
      spar:{
        1:[T.nasta, T.regelVal, T.minskar, T.plats6],
        2:[T.plats20, T.dubbla, T.regelStart, T.plats10minus],
        3:[T.granska, T.vilkenPlats, T.jamfor, T.tvaKanda]
      },
      skriv:{
        uppgift:'En kompis vill veta vilket tal som står på plats 20 i talföljden 8, 13, 18, 23 … Skriv till kompisen och förklara hur man räknar ut det utan att skriva alla tal.',
        checklista:['Har du skrivit regeln, med starttal och hur mycket talen ökar?','Har du förklarat hur många hopp det är till plats 20?','Har du visat uträkningen?','Har du skrivit rätt svar?'],
        exempel:'Du kan börja så här: ”Hej! Först letar du efter regeln. Talföljden börjar på 8 och …”',
        modell:{
          1:'Hej! Talföljden börjar på 8. Den ökar med 5 varje gång. Från plats 1 till plats 20 är det 19 hopp. Varje hopp är 5. 19 · 5 = 95. 8 + 95 = 103. På plats 20 står 103.',
          2:'Hej! Regeln är: börja på 8 och öka med 5. Du behöver inte skriva alla tal. Från plats 1 till plats 20 är det 19 hopp, inte 20. Därför räknar du 8 + 19 · 5 = 8 + 95 = 103. Du kan kolla med plats 2: 8 + 1 · 5 = 13, och det stämmer.',
          3:'Hej! Regeln är: börja på 8 och öka med 5. Till vilken plats som helst är antalet hopp ett mindre än platsens nummer, eftersom man börjar på plats 1. Till plats 20 blir det 19 hopp: 8 + 19 · 5 = 103. Det vanliga felet är att räkna 20 hopp och få 108. Det kan man upptäcka genom att testa samma sätt på plats 2. Regeln fungerar bara när talen ökar lika mycket varje gång. Om talen dubblas måste man räkna vidare.'
        }
      }
    },
    'matematik-ak5-uttryck':{
      titel:'Det okända talet',
      forklaring:[
        'Ibland vet vi inte ett tal. Då kan vi skriva en bokstav, till exempel x. Bokstaven kallas ett [[obekant tal]] eller en [[variabel]].',
        'Tänk dig påsar med lika många kulor i varje. Vi vet inte hur många. Då är x antalet kulor i en påse. Två påsar skrivs 2 · x. Två påsar och 3 lösa kulor skrivs 2 · x + 3. Det är ett [[uttryck]].',
        'När vi vet vad x är kan vi räkna ut uttryckets [[värde]]. Om x = 4 blir 2 · x + 3 = 2 · 4 + 3 = 11.'
      ],
      exempel:{ titel:'Exempel: 3 påsar och 2 lösa kulor', steg:['Varje påse har x kulor. 3 påsar är 3 · x.','2 lösa kulor läggs till: 3 · x + 2.','Vi öppnar påsarna. Det är 5 kulor i varje, så x = 5.','3 · 5 + 2 = 15 + 2 = 17 kulor.'] },
      ord:{
        'obekant tal':'Ett tal vi inte vet än. Det skrivs ofta med en bokstav.',
        'variabel':'En bokstav som står för ett tal, till exempel x.',
        'uttryck':'Tal, bokstäver och räknesätt som hör ihop, till exempel 2 · x + 3.',
        'värde':'Vad uttrycket blir när du vet vilket tal bokstaven står för.'
      },
      antal:8,
      spar:{
        1:[U.pasarVal, U.pasarAntal, U.varde, U.vardeGanger],
        2:[U.vardeTvaSteg, U.berattelseVal, U.vadBetyder, U.vardeMinus],
        3:[U.alltidLika, U.hittaX, U.granskaVarde, U.storstVarde]
      }
    },
    'matematik-ak5-uttryck-fran-text':{
      titel:'Uttryck från en text',
      forklaring:[
        'Du kan skriva ett [[uttryck]] från en text. Ställ tre frågor när du läser.',
        'Vad vet vi inte? Det får en bokstav, ett [[obekant tal]]. Finns det flera lika grupper, till exempel [[i varje]]? Det blir gånger. Läggs något till eller tas bort? Det blir plus eller minus.',
        'Några ord hjälper dig: [[fler än]] och "till" blir plus. [[Färre än|färre än]], "bort" och "kvar" blir minus. [[Dela lika]] blir delat med, och det som delas skrivs först.'
      ],
      exempel:{ titel:'Exempel: 3 burkar med k kuber i varje och 4 lösa kuber', steg:['Vad vet vi inte? Antalet kuber i en burk. Det är k.','Flera lika grupper: 3 burkar med k i varje. Det blir 3 · k.','4 lösa kuber läggs till.','Uttrycket är 3 · k + 4.'] },
      ord:{
        'uttryck':'Tal, bokstäver och räknesätt som hör ihop, till exempel 3 · k + 4.',
        'obekant tal':'Ett tal vi inte vet. Det skrivs med en bokstav.',
        'i varje':'Lika många i varje grupp. Det blir gånger.',
        'fler än':'Lika många som den andra, och några till. Det blir plus.',
        'färre än':'Lika många som den andra, minus några. Det blir minus.',
        'dela lika':'Alla får lika många. Det blir delat med, till exempel k / 3.'
      },
      antal:8,
      spar:{
        1:[X.plusText, X.gruppGanger, X.minusText, X.vardeText],
        2:[X.kombinerat, X.flerFarre, X.delaLika, X.vardeKomb],
        3:[X.tvaObekanta, X.rattaFel, X.vilkenText, X.restDelas]
      }
    },
    'matematik-ak5-formler-i-vardagen':{
      titel:'Formler i vardagen',
      forklaring:[
        'En [[formel]] är en regel som alltid gäller. Den kan skrivas med ord eller med bokstäver.',
        'I affären gäller: pris = antal · [[styckpris]]. Med bokstäver: p = a · s. Du [[sätter in|sätta in]] de tal du vet i stället för bokstäverna och räknar ut.',
        '[[Omkrets|omkrets]] är vägen runt en figur. För en rektangel är O = 2 · l + 2 · b. Det är två [[längder|längd]] och två [[bredder|bredd]].'
      ],
      exempel:{ titel:'Exempel: en rektangel med l = 6 cm och b = 4 cm', steg:['Formeln är O = 2 · l + 2 · b.','Sätt in talen: O = 2 · 6 + 2 · 4.','2 · 6 = 12 och 2 · 4 = 8. 12 + 8 = 20.','Omkretsen är 20 cm. Svaret 6 · 4 = 24 är arean, inte vägen runt.'] },
      ord:{
        'formel':'En regel som alltid gäller, till exempel pris = antal · styckpris.',
        'styckpris':'Vad en sak kostar.',
        'sätta in':'Skriva talet i stället för bokstaven i formeln.',
        'omkrets':'Vägen runt en figur. Alla sidor tillsammans.',
        'längd':'Den långa sidan i en rektangel. Skrivs ofta l.',
        'bredd':'Den korta sidan i en rektangel. Skrivs ofta b.'
      },
      antal:8,
      spar:{
        1:[F.prisEnkel, F.omkretsRekt, F.vilketTal, F.kvadratOmkrets],
        2:[F.styckprisSaknas, F.antalSaknas, F.omkretsBokstav, F.kanot],
        3:[F.baklanges, F.langreAn, F.lika, F.formelVal]
      }
    },
    'matematik-ak5-programmering':{
      titel:'Instruktioner som upprepas',
      forklaring:[
        'Ett [[program]] är [[instruktioner|instruktion]] i exakt ordning. En robot gör precis det som står, en rad i taget. Det kallas också en [[algoritm]].',
        'Roboten kan gå fram och svänga. Den svänger alltid på stället, ett kvarts varv åt höger eller åt vänster.',
        'När samma instruktioner kommer flera gånger kan vi använda [[upprepning]]. Det som står med indrag under "Upprepa" görs så många gånger som det står. Då blir programmet kortare.'
      ],
      exempel:{ titel:'Exempel: en kvadrat med sidan 3', steg:['Utan upprepning: Gå fram 3 – Sväng höger, fyra gånger. Det blir åtta rader.','De två raderna kommer fyra gånger.','Med upprepning: Upprepa 4 gånger: Gå fram 3 – Sväng höger.','Talet 4 visar hur många gånger. Talet 3 visar hur lång sidan är.'] },
      ord:{
        'program':'Instruktioner i ordning som en robot eller dator följer.',
        'instruktion':'En rad i programmet som säger vad roboten ska göra.',
        'algoritm':'Steg i exakt ordning som löser en uppgift.',
        'upprepning':'Att göra samma instruktioner flera gånger.'
      },
      antal:8,
      spar:{
        1:[P.hall, P.upprepaRutor, P.vadRitas, P.hurMangaGanger],
        2:[P.rektangel, P.trappa, P.totalRutor, P.fyllTal],
        3:[P.nastlad, P.pekarHall, P.kortast, P.varv]
      }
    },
    'matematik-ak5-hitta-buggen':{
      titel:'Hitta buggen',
      forklaring:[
        'En [[bugg]] är ett fel i ett [[program]]. Alla som programmerar gör buggar. Det viktiga är att [[testa]].',
        'Att hitta och rätta buggar kallas att [[felsöka]]. Läs målet. Följ programmet en rad i taget och jämför med målet. Den första raden där roboten gör något annat är buggen.',
        'Rätta en sak och testa hela programmet igen. Kolla figuren, var roboten slutar och åt vilket håll den pekar. Med [[upprepning]] kan en bugg synas först i andra varvet.'
      ],
      exempel:{ titel:'Exempel: målet är en kvadrat med sidan 4', steg:['Programmet: 1 Upprepa 4 gånger: 2 Gå fram 3 – 3 Sväng höger.','Följ rad 2: roboten går 3 rutor. Målet säger 4.','Buggen finns på rad 2. Rätt rad: Gå fram 4.','Testa igen: fyra sidor på 4 rutor, och roboten slutar där den började.'] },
      ord:{
        'bugg':'Ett fel i ett program.',
        'program':'Instruktioner i ordning som en robot eller dator följer.',
        'testa':'Följa programmet och se om det blir som målet.',
        'felsöka':'Leta efter buggen och rätta den.',
        'upprepning':'Att göra samma instruktioner flera gånger.'
      },
      antal:8,
      spar:{
        1:[B.vilkenRad, B.rattTal, B.upprepaTal, B.svangFel],
        2:[B.testlogg, B.bytPlats, B.rattInstruktion, B.slutRatt],
        3:[B.andraVarvet, B.intesamma, B.testaMer, B.lasMal]
      }
    }
  }
});

})();
/* === SLUT: algebra === */

/* === OMRÅDE: geometri === */
/* ==========================================================
   ELEVGUIDEN – MATEMATIK ÅRSKURS 5 – GEOMETRI
   Sex delar som i Lektionsguiden (se innehall/struktur.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje uppgift är en funktion som ger nya tal varje gång.
   Delat skrivs / som i Lektionsguidens lektioner för åk 4–6. Skala skrivs 1:100.
   ========================================================== */
(function(){

const NAMN = ['Amira','Elias','Noah','Sara','Liam','Hiba','Omar','Maja','Yusuf','Ella','Leo','Nora'];
const UTAN_ENHET = 'Skriv svaret som ett tal, utan enhet.';
const EJ_SKALA = 'Figuren är inte ritad i rätt storlek.';

/* ---------- Ritverktyg ---------- */
const svg = (w, h, label, inner) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${inner}</svg>`;
const poly = (pts, fill=false, w=2.5) => `<polygon points="${pts.map(p => p.join(',')).join(' ')}" ${fill ? 'style="fill:var(--n-terracotta-soft)"' : 'fill="none"'} stroke="currentColor" stroke-width="${w}" stroke-linejoin="round"/>`;
const linje = (x1, y1, x2, y2, w=2.5) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="${w}"/>`;
const streck = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="1.8" stroke-dasharray="6 4"/>`;
const txt = (x, y, s, anchor='middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}">${s}</text>`;
const ratVinkel = (x, y, dx=1, dy=-1) => `<polyline points="${x+dx*10},${y} ${x+dx*10},${y+dy*10} ${x},${y+dy*10}" fill="none" stroke="currentColor" stroke-width="1.5"/>`;

/* Rutnät: cols · rows rutor, ruta 20 px, kant 10 px. inner får hjälpfunktionen P(x,y). */
function rutnat(cols, rows, label, inner){
  const S=20, W=cols*S+20, H=rows*S+20, P=(x,y) => [10+x*S, 10+y*S];
  let g='';
  for (let x=0; x<=cols; x++) g += `<line x1="${10+x*S}" y1="10" x2="${10+x*S}" y2="${10+rows*S}" stroke="currentColor" stroke-opacity="0.25" stroke-width="1"/>`;
  for (let y=0; y<=rows; y++) g += `<line x1="10" y1="${10+y*S}" x2="${10+cols*S}" y2="${10+y*S}" stroke="currentColor" stroke-opacity="0.25" stroke-width="1"/>`;
  return svg(W, H, label, g + inner(P));
}

/* Triangel med bas b, sned sida s och streckad höjd h */
const triSned = (b, h, s, u='cm') => svg(270, 150, `En triangel med basen ${b} ${u}, en sned sida på ${s} ${u} och en streckad höjd på ${h} ${u}. ${EJ_SKALA}`,
  poly([[30,115],[220,115],[100,20]]) + streck(100,20,100,115) + ratVinkel(100,115) +
  txt(125,138,`${b} ${u}`) + txt(58,62,`${s} ${u}`,'end') + txt(106,75,`${h} ${u}`,'start'));

/* Trubbig triangel där höjden hamnar utanför: bas b, förlängning e, höjd h */
const triUtanfor = (b, e, h, u='cm') => svg(290, 155, `En triangel med basen ${b} ${u}. Basen är förlängd ${e} ${u} med en streckad linje, och höjden ${h} ${u} är streckad utanför triangeln. ${EJ_SKALA}`,
  poly([[110,115],[250,115],[40,25]]) + streck(40,115,110,115) + streck(40,25,40,115) + ratVinkel(40,115) +
  txt(180,138,`${b} ${u}`) + txt(75,138,`${e} ${u}`) + txt(34,75,`${h} ${u}`,'end'));

/* Hus: rektangel a · b med en triangel (tak) som är t hög */
const husFig = (a, b, t) => svg(270, 175, `En figur som ser ut som ett hus: en rektangel som är ${a} m bred och ${b} m hög, med ett tak som är en triangel med höjden ${t} m. ${EJ_SKALA}`,
  poly([[50,160],[200,160],[200,80],[125,20],[50,80]]) + streck(50,80,200,80) + streck(125,20,125,80) +
  txt(125,174,`${a} m`) + txt(208,125,`${b} m`,'start') + txt(131,56,`${t} m`,'start'));

/* L-formad figur */
const lFig = (L, w1, h1, h2) => svg(290, 160, `En L-formad figur. Hela figuren är ${L} cm lång. Den höga delen till vänster är ${w1} cm bred och ${h1} cm hög. Den låga delen är ${h2} cm hög. ${EJ_SKALA}`,
  poly([[40,20],[110,20],[110,75],[250,75],[250,125],[40,125]]) +
  txt(145,146,`${L} cm`) + txt(75,14,`${w1} cm`) + txt(34,78,`${h1} cm`,'end') + txt(258,105,`${h2} cm`,'start'));

/* ---------- Utvikningar ---------- */
/* Utvikning av kvadrater: cells = [[kolumn, rad], …]. lbl = bokstäver, mark = index som färgas. */
function kvadratNat(cells, ox=0, oy=0, S=24, lbl=null, mark=-1){
  return cells.map(([c,r], i) => `<rect x="${ox+c*S}" y="${oy+r*S}" width="${S}" height="${S}" ${i===mark ? 'style="fill:var(--n-terracotta-soft)"' : 'fill="none"'} stroke="currentColor" stroke-width="2"/>` +
    (lbl ? txt(ox+c*S+S/2, oy+r*S+S/2+5, lbl[i]) : '')).join('');
}
const natBredd = cells => Math.max(...cells.map(c => c[0])) + 1;
const natHojd = cells => Math.max(...cells.map(c => c[1])) + 1;

const KUB_JA = [
  [[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]],
  [[0,0],[0,1],[1,1],[2,1],[3,1],[3,2]],
  [[0,0],[1,0],[1,1],[2,1],[3,1],[3,2]],
  [[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]],
  [[0,0],[1,0],[2,0],[2,1],[3,1],[4,1]],
  [[0,0],[0,1],[1,1],[2,1],[3,1],[0,2]],
  [[2,0],[0,1],[1,1],[2,1],[3,1],[1,2]]
];
const KUB_NEJ = [
  [[0,0],[1,0],[2,0],[3,0],[4,0],[5,0]],
  [[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]],
  [[0,0],[1,0],[0,1],[1,1],[2,1],[3,1]],
  [[0,0],[1,0],[2,0],[3,0],[4,0],[4,1]],
  [[0,0],[1,0],[2,0],[3,0],[1,1],[2,1]]
];
const natSVG = (cells, label) => { const S=24; return svg(natBredd(cells)*S+20, natHojd(cells)*S+20, label, kvadratNat(cells, 10, 10, S)); };

/* Utvikningar av kropparna (ungefärliga former) */
const KROPP_NAT = {
  kub: () => natSVG(KUB_JA[0], 'En utvikning med sex kvadrater som sitter ihop i ett kors'),
  ratblock: () => svg(250, 140, 'En utvikning med sex rektanglar: fyra i en rad och en ovanför och en under den andra rektangeln',
    poly([[10,45],[50,45],[50,85],[10,85]]) + poly([[50,45],[120,45],[120,85],[50,85]]) + poly([[120,45],[160,45],[160,85],[120,85]]) + poly([[160,45],[230,45],[230,85],[160,85]]) +
    poly([[50,5],[120,5],[120,45],[50,45]]) + poly([[50,85],[120,85],[120,125],[50,125]])),
  prisma: () => svg(200, 150, 'En utvikning med tre rektanglar i en rad och en triangel ovanför och en under den mittersta rektangeln',
    poly([[20,45],[70,45],[70,105],[20,105]]) + poly([[70,45],[120,45],[120,105],[70,105]]) + poly([[120,45],[170,45],[170,105],[120,105]]) +
    poly([[70,45],[120,45],[95,5]]) + poly([[70,105],[120,105],[95,145]])),
  pyramid: () => svg(180, 180, 'En utvikning med en kvadrat i mitten och en triangel på varje sida av kvadraten',
    poly([[65,65],[115,65],[115,115],[65,115]]) + poly([[65,65],[115,65],[90,15]]) + poly([[65,115],[115,115],[90,165]]) +
    poly([[65,65],[65,115],[15,90]]) + poly([[115,65],[115,115],[165,90]])),
  cylinder: () => svg(200, 150, 'En utvikning med en rektangel och en cirkel ovanför och en cirkel under rektangeln',
    poly([[30,50],[170,50],[170,100],[30,100]]) + `<circle cx="100" cy="28" r="22" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="100" cy="122" r="22" fill="none" stroke="currentColor" stroke-width="2.5"/>`)
};
const KROPPAR = [
  { id:'kub', namn:'en kub', kort:'kub', ytor:6, kanter:12, horn:8, former:'sex kvadrater' },
  { id:'ratblock', namn:'ett rätblock', kort:'rätblock', ytor:6, kanter:12, horn:8, former:'sex rektanglar' },
  { id:'prisma', namn:'ett prisma med trianglar i ändarna', kort:'prisma', ytor:5, kanter:9, horn:6, former:'två trianglar och tre rektanglar' },
  { id:'pyramid', namn:'en pyramid med en kvadrat som botten', kort:'pyramid', ytor:5, kanter:8, horn:5, former:'en kvadrat och fyra trianglar' },
  { id:'cylinder', namn:'en cylinder', kort:'cylinder', ytor:3, kanter:2, horn:0, former:'två cirklar och en rektangel' }
];
const MED_HORN = KROPPAR.filter(k => k.id !== 'cylinder');

/* ---------- Del 1: Enheter för massa och volym ---------- */
const M = {
  /* Spår 1 */
  kgTillHg(){ const a=rnd(2,9), ans=a*10;
    return numQ({ instr:UTAN_ENHET, prompt:`Hur många hg är ${a} kg?`, answer:ans,
      hints:['Är hg en större eller en mindre enhet än kg? Blir det fler eller färre?',`1 kg = 10 hg. Räkna ${a} · 10.`],
      solution:`1 kg = 10 hg. ${a} kg = ${a} · 10 = ${ans} hg.`,
      wrongs:[[a*100,'Från kg till hg är steget gånger 10. Hur många hg är 1 kg?'],[a*1000,'Det är antalet gram. Hur många hg är 1 kg?']] }); },
  hgTillG(){ const a=rnd(2,9), ans=a*100;
    return numQ({ instr:UTAN_ENHET, prompt:`Hur många g är ${a} hg?`, answer:ans,
      hints:['Hur många gram är 1 hg?',`1 hg = 100 g. Räkna ${a} · 100.`],
      solution:`1 hg = 100 g. ${a} hg = ${a} · 100 = ${ans} g.`,
      wrongs:[[a*10,'Steget från hg till g är större än de andra stegen. Hur många gram är 1 hg?'],[a*1000,'Det blev för mycket. Hur många gram är 1 hg?']] }); },
  dlCl(){ const a=rnd(2,9), t=rnd(0,1), fr=t ? 'l' : 'dl', till=t ? 'dl' : 'cl', ans=a*10;
    return numQ({ instr:UTAN_ENHET, prompt:`Hur många ${till} är ${a} ${fr}?`, answer:ans,
      hints:[`Är ${till} en större eller en mindre enhet än ${fr}? Blir det fler eller färre?`,`1 ${fr} = 10 ${till}. Räkna ${a} · 10.`],
      solution:`I volymtrappan är varje steg gånger 10. ${a} ${fr} = ${a} · 10 = ${ans} ${till}.`,
      wrongs:[[a*100,`Det är två steg ner i trappan. Hur många steg är det från ${fr} till ${till}?`]] }); },
  valjEnhet(){ const MASSA=['g','kg','ton'], VOL=['ml','dl','l'];
    const [sak, svar, opt] = pick([['ett gem','g',MASSA],['en lastbil','ton',MASSA],['en påse mjöl','kg',MASSA],['en cykel','kg',MASSA],['ett suddgummi','g',MASSA],['en båt för många passagerare','ton',MASSA],
      ['en hink vatten','l',VOL],['en tesked vatten','ml',VOL],['ett badkar','l',VOL],['en kopp te','dl',VOL],['en droppe vatten','ml',VOL]]);
    const massa = opt === MASSA;
    return choiceQ({ instr:'Välj den enhet som passar bäst.', prompt:`Vilken enhet passar bäst när du ${massa ? 'väger' : 'mäter hur mycket som ryms i'} ${sak}?`, options:opt, answer:svar,
      hints:[`Är ${sak} något litet, mellanstort eller stort?`, massa ? 'g passar för små saker, kg för mellanstora och ton för mycket tunga saker.' : 'ml passar för mycket små mängder, dl för en kopp eller ett glas och l för stora mängder.'],
      solution:`${cap(sak)} mäts bäst i ${svar}. Då blir talet lagom stort.`,
      diagnose: () => 'Tänk dig talet. Blir det mycket stort eller mycket litet med den enheten?' }); },

  /* Spår 2 */
  gTillHg(){ const n=rnd(3,15), g=n*100;
    return numQ({ instr:UTAN_ENHET, prompt:`Hur många hg är ${numSp(g)} g?`, answer:n,
      hints:['Går du uppåt eller nedåt i trappan från g till hg? Blir talet större eller mindre?',`1 hg = 100 g. Räkna ${numSp(g)} / 100.`],
      solution:`1 hg = 100 g. ${numSp(g)} g = ${numSp(g)} / 100 = ${n} hg.`,
      wrongs:[[g/10,'Från g till hg delar du med 100. Hur många gram är 1 hg?'],[g*100,'Hg är en större enhet än g. Ska talet bli större eller mindre?']] }); },
  ton(){ const a=rnd(2,9), t=rnd(0,1);
    if (t) return numQ({ instr:UTAN_ENHET, prompt:`Hur många kg är ${a} ton?`, answer:a*1000,
      hints:['Hur många kilogram är 1 ton?',`1 ton = 1 000 kg. Räkna ${a} · 1 000.`],
      solution:`1 ton = 1 000 kg. ${a} ton = ${numSp(a*1000)} kg.`,
      wrongs:[[a*10,'Steget från ton till kg är gånger 1 000. Hur många kg är 1 ton?'],[a*100,'Steget från ton till kg är gånger 1 000. Hur många kg är 1 ton?']] });
    return numQ({ instr:UTAN_ENHET, prompt:`Hur många ton är ${numSp(a*1000)} kg?`, answer:a,
      hints:['Är ton en större eller en mindre enhet än kg? Blir talet större eller mindre?',`1 ton = 1 000 kg. Räkna ${numSp(a*1000)} / 1 000.`],
      solution:`1 ton = 1 000 kg. ${numSp(a*1000)} kg = ${a} ton.`,
      wrongs:[[a*100,'Från kg till ton delar du med 1 000. Hur många kg är 1 ton?']] }); },
  volymByt(){ const t=rnd(0,2);
    if (t===0) { const a=rnd(2,5), ans=a*100;
      return numQ({ instr:UTAN_ENHET, prompt:`Hur många cl är ${a} l?`, answer:ans,
        hints:['Hur många steg är det i trappan från l till cl?',`Två steg ner: 1 l = 10 dl = 100 cl. Räkna ${a} · 100.`],
        solution:`1 l = 100 cl. ${a} l = ${ans} cl.`,
        wrongs:[[a*10,'Det är antalet dl. Hur många cl är 1 dl?']] }); }
    if (t===1) { const n=rnd(3,9), ml=n*10;
      return numQ({ instr:UTAN_ENHET, prompt:`Hur många cl är ${ml} ml?`, answer:n,
        hints:['Är cl en större eller en mindre enhet än ml? Blir talet större eller mindre?',`1 cl = 10 ml. Räkna ${ml} / 10.`],
        solution:`1 cl = 10 ml. ${ml} ml = ${ml} / 10 = ${n} cl.`,
        wrongs:[[ml*10,'Cl är en större enhet än ml. Ska talet bli större eller mindre?']] }); }
    const a=rnd(2,9), ans=a*100;
    return numQ({ instr:UTAN_ENHET, prompt:`Hur många ml är ${a} dl?`, answer:ans,
      hints:['Hur många steg är det i trappan från dl till ml?',`Två steg ner: 1 dl = 10 cl = 100 ml. Räkna ${a} · 100.`],
      solution:`1 dl = 100 ml. ${a} dl = ${ans} ml.`,
      wrongs:[[a*10,'Det är antalet cl. Hur många ml är 1 cl?']] }); },
  jamfor(){ let d, c, m;
    do { d=rnd(2,5)*100; c=rnd(15,55)*10; m=rnd(2,9)*50; } while (new Set([d,c,m]).size < 3);
    const opts=[`${d/100} dl`, `${c/10} cl`, `${m} ml`], vals=[d,c,m], ans=opts[vals.indexOf(Math.max(...vals))];
    return choiceQ({ instr:'Välj den största mängden.', prompt:`Vilken mängd är störst: ${andList(opts).replace(' och ',' eller ')}?`, options:opts, answer:ans,
      hints:['Kan du jämföra talen direkt när enheterna är olika? Vad behöver du göra först?','Byt allt till ml: 1 dl = 100 ml och 1 cl = 10 ml.'],
      solution:`${d/100} dl = ${d} ml, ${c/10} cl = ${c} ml och ${m} ml. Störst är ${ans}.`,
      diagnose: () => 'Byt till samma enhet först. Hur många ml är varje mängd?' }); },

  /* Spår 3 */
  sammansatt(){ const a=rnd(1,4), b=rnd(1,9);
    if (Math.random() < .5) { const ans=a*1000+b*100;
      return numQ({ instr:UTAN_ENHET, prompt:`Hur många g är ${a} kg ${b} hg?`, answer:ans,
        hints:['Kan du byta kilogrammen och hektogrammen till gram var för sig?',`${a} kg = ${numSp(a*1000)} g och ${b} hg = ${b*100} g. Lägg ihop.`],
        solution:`${a} kg = ${numSp(a*1000)} g. ${b} hg = ${b*100} g. Tillsammans ${numSp(ans)} g.`,
        wrongs:[[a*10+b,'Det är antalet hg. Hur många gram är 1 hg?'],[a*1000+b*10,`Hur många gram är ${b} hg? Steget från hg till g är gånger 100.`]] }); }
    const ans=a*100+b*10;
    return numQ({ instr:UTAN_ENHET, prompt:`Hur många cl är ${a} l ${b} dl?`, answer:ans,
      hints:['Kan du byta litrarna och decilitrarna till cl var för sig?',`${a} l = ${a*100} cl och ${b} dl = ${b*10} cl. Lägg ihop.`],
      solution:`${a} l = ${a*100} cl. ${b} dl = ${b*10} cl. Tillsammans ${ans} cl.`,
      wrongs:[[a*10+b,'Det är antalet dl. Hur många cl är 1 dl?']] }); },
  bron(){ const L=rnd(6,12), T=rnd(3,L-2), w=pick([200,250,500]), last=(L-T)*1000, ans=last/w;
    return numQ({ prompt:`En påhittad bro tål högst ${L} ton. En lastbil väger ${T} ton utan last. Den ska lasta lådor som väger ${w} kg var. Hur många lådor kan lastbilen högst ha med sig över bron?`, answer:ans,
      hints:[`Hur mycket får lasten väga, om lastbilen själv väger ${T} ton?`,`Lasten får väga ${L-T} ton = ${numSp(last)} kg. Hur många gånger ryms ${w} kg i det?`],
      solution:`${L} − ${T} = ${L-T} ton = ${numSp(last)} kg. ${numSp(last)} / ${w} = ${ans} lådor.`,
      wrongs:[[L*1000/w,'Då räknade du som om lastbilen inte vägde något. Hur mycket får bara lasten väga?']] }); },
  vemHarRatt(){ const n=pick(NAMN), b=rnd(2,8), ratt=Math.random()<.5, a=ratt ? 10*b+rnd(1,9) : rnd(b+1, 10*b-1);
    const R='Svaret är rätt, men skälet är fel.', RR='Svaret är rätt, och skälet är rätt.', F='Svaret är fel.';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${n} säger: ”${a} cl är mer än ${b} dl, eftersom ${a} är större än ${b}.” Vad stämmer?`, options:[R, RR, F], answer: ratt ? R : F,
      hints:[`Kan du jämföra ${a} och ${b} när enheterna är olika? Vad behöver du göra först?`,`Byt till samma enhet: ${b} dl = ${b*10} cl. Jämför sedan ${a} cl och ${b*10} cl.`],
      solution:`${b} dl = ${b*10} cl. ${ratt ? `${a} cl är mer än ${b*10} cl, så svaret är rätt. Men skälet är fel: man kan inte jämföra talen när enheterna är olika.` : `${a} cl är mindre än ${b*10} cl, så svaret är fel. Man måste byta till samma enhet innan man jämför.`}`,
      diagnose: () => `Byt till samma enhet först. Hur många cl är ${b} dl?` }); },
  glas(){ const [L, c] = pick([[1,20],[1,25],[1,50],[1.5,25],[1.5,30],[1.5,50],[2,25],[2,40],[2,50],[3,25],[3,30],[3,50]]), ans=L*100/c;
    return numQ({ prompt:`En kanna rymmer ${fmt(L)} l saft. Hur många glas på ${c} cl kan du fylla?`, answer:ans,
      hints:['Kan du räkna med liter och centiliter samtidigt? Vilken enhet ska du byta till?',`${fmt(L)} l = ${L*100} cl. Hur många gånger ryms ${c} cl i ${L*100} cl?`],
      solution:`${fmt(L)} l = ${L*100} cl. ${L*100} / ${c} = ${ans} glas.`,
      wrongs:[[L*100,`Det är hur många cl kannan rymmer. Hur många glas på ${c} cl blir det?`]] }); }
};

/* ---------- Del 2: Area med formel ---------- */
const A = {
  /* Spår 1 */
  rektRutor(){ const a=rnd(3,8), b=rnd(2,5), ans=a*b;
    return numQ({ instr:'Skriv svaret som ett tal.', prompt:`Rektangeln är ${a} rutor lång och ${b} rutor bred. Hur många rutor är arean? Räkna med formeln längd · bredd.`, answer:ans,
      figure:rutnat(a+2, b+2, `En rektangel på rutnät, ${a} rutor lång och ${b} rutor bred`, P => poly([P(1,1),P(a+1,1),P(a+1,b+1),P(1,b+1)], true)),
      hints:['Hur många rutor finns det i en rad, och hur många rader finns det?',`Arean = längd · bredd = ${a} · ${b}.`],
      solution:`${a} · ${b} = ${ans} rutor.`,
      wrongs:[[2*(a+b),'Det är omkretsen, runt om. Arean är rutorna inuti. Hur många rutor finns i varje rad?'],[a+b,'Du lade ihop längd och bredd. Vilket räknesätt finns i formeln?']] }); },
  rektCm(){ const a=rnd(4,10), b=pick([2,3,4,5,6,7,8,9].filter(x => x!==a)), ans=a*b;
    return numQ({ prompt:'Räkna ut rektangelns area i cm².', answer:ans, figure:FIG.rect(a, b),
      hints:['Vilken formel använder du för arean av en rektangel?',`Arean = längd · bredd = ${a} · ${b}.`],
      solution:`${a} · ${b} = ${ans} cm².`,
      wrongs:[[2*(a+b),'Det är omkretsen, runt om. Vilken formel ger ytan inuti?'],[a+b,'Du lade ihop längd och bredd. Vilket räknesätt finns i formeln?']] }); },
  triRutor(){ let b, h; do { b=rnd(3,8); h=rnd(2,6); } while ((b*h) % 2); const ans=b*h/2;
    return numQ({ prompt:`Triangelns bas är ${b} rutor och höjden är ${h} rutor. Hur många rutor är arean?`, answer:ans,
      figure:rutnat(b+2, h+2, `En rätvinklig triangel på rutnät med basen ${b} rutor och höjden ${h} rutor`, P => poly([P(1,h+1),P(b+1,h+1),P(1,1)], true)),
      hints:['Om du ritar en rektangel med samma bas och höjd, hur stor del av den är triangeln?',`Rektangeln är ${b} · ${h} = ${b*h} rutor. Triangeln är hälften: ${b*h} / 2.`],
      solution:`${b} · ${h} / 2 = ${b*h} / 2 = ${ans} rutor.`,
      wrongs:[[b*h,'Det är hela rektangeln. Hur stor del av rektangeln är triangeln?']] }); },
  valjFormel(){ const rekt=Math.random()<.5, a=rnd(4,9), b=rnd(2,6);
    const R='längd · bredd', T='bas · höjd / 2', O='längd + bredd + längd + bredd';
    return choiceQ({ instr:'Välj formeln.', prompt:'Vilken formel använder du för att räkna ut arean av figuren?', options:[R, T, O], answer: rekt ? R : T,
      figure: rekt ? FIG.rect(a, b) : FIG.tri(a, b),
      hints:['Är figuren en rektangel eller en triangel?','Rektangel: längd · bredd. Triangel: hälften av det, bas · höjd / 2.'],
      solution: rekt ? 'Figuren är en rektangel. Arean är längd · bredd.' : 'Figuren är en triangel. Den är hälften av en rektangel, så arean är bas · höjd / 2.',
      diagnose: raw => raw === O ? 'Den formeln ger omkretsen, runt om. Vilken formel ger ytan inuti?' : 'Titta på formen. Hur många hörn har figuren?' }); },

  /* Spår 2 */
  rum(){ const a=rnd(5,9), b=rnd(6,12), ans=a*b;
    return numQ({ prompt:`Ett rum är ${b} m långt och ${a} m brett. Hur stor är golvets area i m²?`, answer:ans, figure:FIG.rect(b, a, 'm'),
      hints:['Vilken form har golvet, och vilken formel passar då?',`Arean = längd · bredd = ${b} · ${a}.`],
      solution:`${b} · ${a} = ${ans} m².`,
      wrongs:[[2*(a+b),'Det är omkretsen, runt om. Vilken formel ger ytan inuti?']] }); },
  triCm(){ let b, h; do { b=rnd(4,14); h=rnd(3,10); } while ((b*h) % 2); const ans=b*h/2;
    return numQ({ prompt:'Räkna ut triangelns area i cm².', answer:ans, figure:FIG.tri(b, h),
      hints:['Vilken formel använder du för arean av en triangel?',`Arean = bas · höjd / 2 = ${b} · ${h} / 2.`],
      solution:`${b} · ${h} = ${b*h}. ${b*h} / 2 = ${ans} cm².`,
      wrongs:[[b*h,'Det är arean av en rektangel med samma bas och höjd. Hur stor del av den är triangeln?']] }); },
  kvadrat(){ const s=rnd(4,12), ans=s*s;
    return numQ({ prompt:'Räkna ut kvadratens area i cm².', answer:ans, figure:FIG.square(s),
      hints:['En kvadrat är en rektangel där alla sidor är lika långa. Vad är längden och bredden?',`Arean = ${s} · ${s}.`],
      solution:`${s} · ${s} = ${ans} cm².`,
      wrongs:[[4*s,'Det är omkretsen, runt om. Vilken formel ger ytan inuti?'],[2*s,'Du räknade ${s} + ${s}. Vilket räknesätt finns i formeln?'.replace(/\$\{s\}/g, s)]] }); },
  lform(){ const L=rnd(7,12), w1=rnd(2,L-4), h1=rnd(4,7), h2=rnd(2,h1-1), ans=w1*h1+(L-w1)*h2;
    return numQ({ prompt:'Räkna ut hela figurens area i cm².', answer:ans, figure:lFig(L, w1, h1, h2),
      hints:['Kan du dela figuren i två rektanglar? Vilka mått har de?',`Dra ett streck rakt ner där figuren blir lägre. Då får du en rektangel som är ${w1} · ${h1} och en som är ${L-w1} · ${h2}.`],
      solution:`${w1} · ${h1} = ${w1*h1} och ${L-w1} · ${h2} = ${(L-w1)*h2}. Tillsammans ${w1*h1} + ${(L-w1)*h2} = ${ans} cm².`,
      wrongs:[[L*h1,'Då räknade du som om hela figuren var lika hög. Är den det?'],[w1*h1+L*h2,`Hur lång är den låga rektangeln, om den höga delen tar ${w1} cm?`]] }); },

  /* Spår 3 */
  triMedArea(){ const ar=pick([6,8,10,12,15,18,20,24]);
    const par = n => { const p=[]; for (let x=2; x<=n/2; x++) if (n % x === 0 && n/x >= 2) p.push([x, n/x]); return p; };
    const [b, h] = pick(par(2*ar)), w1 = pick(par(ar)), w2 = [b+1, h];
    const s = ([x,y]) => `bas ${x} cm och höjd ${y} cm`;
    return choiceQ({ instr:'Välj den triangel som stämmer.', prompt:`Vilken triangel har arean ${ar} cm²?`, options:[s([b,h]), s(w1), s(w2)], answer:s([b,h]),
      hints:['Räkna ut bas · höjd / 2 för varje triangel. Vilken blir rätt?',`Bas · höjd ska bli dubbelt så mycket som arean, alltså ${2*ar}.`],
      solution:`${b} · ${h} / 2 = ${b*h} / 2 = ${ar} cm². De andra blir ${fmt(w1[0]*w1[1]/2)} cm² och ${fmt(w2[0]*w2[1]/2)} cm².`,
      diagnose: () => 'Glömde du att dela med 2? Räkna bas · höjd / 2 för triangeln du valde.' }); },
  saknadSida(){ const b=rnd(3,9), a=pick([4,5,6,7,8,9,10,11,12].filter(x => x!==b)), ar=a*b;
    return numQ({ prompt:`En rektangel har arean ${ar} cm². Den är ${a} cm lång. Hur bred är den?`, answer:b,
      hints:[`Vilket tal gånger ${a} blir ${ar}?`,`Längd · bredd = arean. Räkna ${ar} / ${a}.`],
      solution:`${a} · bredden = ${ar}. Bredden = ${ar} / ${a} = ${b} cm.`,
      wrongs:[[ar-a,`Arean är längd gånger bredd, inte plus. Vilket tal gånger ${a} blir ${ar}?`]] }); },
  saknadHojd(){ let b, h; do { b=rnd(4,12); h=rnd(2,10); } while ((b*h) % 2 || b===h); const ar=b*h/2;
    return numQ({ prompt:`En triangel har arean ${ar} cm² och basen ${b} cm. Hur lång är höjden?`, answer:h,
      hints:[`Hur stor är rektangeln som har samma bas och höjd som triangeln?`,`Rektangeln är dubbelt så stor: ${2*ar} cm². Räkna ${2*ar} / ${b}.`],
      solution:`Bas · höjd = 2 · ${ar} = ${2*ar}. Höjden = ${2*ar} / ${b} = ${h} cm.`,
      wrongs:[[ar/b,'Triangeln är hälften av en rektangel. Hur stor är rektangeln med samma bas och höjd?'],[2*ar,'Det är bas · höjd. Vad ska du dela med?']] }); },
  hus(){ let a, b, t; do { a=rnd(4,10); b=rnd(3,8); t=rnd(2,6); } while ((a*t) % 2); const ans=a*b+a*t/2;
    return numQ({ prompt:'Räkna ut hela figurens area i m².', answer:ans, figure:husFig(a, b, t),
      hints:['Vilka två figurer kan du dela huset i?',`Rektangeln är ${a} · ${b} = ${a*b} m². Taket är en triangel: ${a} · ${t} / 2.`],
      solution:`Rektangeln: ${a} · ${b} = ${a*b} m². Taket: ${a} · ${t} / 2 = ${a*t/2} m². Tillsammans ${ans} m².`,
      wrongs:[[a*b+a*t,'Taket är en triangel. Vad gör du med bas · höjd för en triangel?'],[a*b,'Glömde du taket? Hur stor är triangeln?']] }); }
};

/* ---------- Del 3: Triangelns area ---------- */
const VARFOR = 'Triangeln är hälften av en rektangel med samma bas och höjd.';
const T = {
  /* Spår 1 */
  halvRekt(){ let b, h; do { b=rnd(4,10); h=rnd(2,6); } while ((b*h) % 2); const x=rnd(1,b-1), ans=b*h/2;
    return numQ({ prompt:`Rektangeln runt triangeln är ${b} · ${h} rutor. Triangeln har samma bas och höjd. Hur många rutor är triangeln?`, answer:ans,
      figure:rutnat(b+2, h+2, `En triangel på rutnät med basen ${b} rutor och höjden ${h} rutor. Runt den finns en streckad rektangel med samma bas och höjd`,
        P => `<polygon points="${[P(1,1),P(b+1,1),P(b+1,h+1),P(1,h+1)].map(p=>p.join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="6 4"/>` + poly([P(1,h+1),P(b+1,h+1),P(x+1,1)], true)),
      hints:['Hur många rutor är hela rektangeln?',`Rektangeln är ${b} · ${h} = ${b*h} rutor. Triangeln är hälften.`],
      solution:`${b} · ${h} = ${b*h} rutor. Hälften är ${b*h} / 2 = ${ans} rutor.`,
      wrongs:[[b*h,'Det är hela rektangeln. Hur stor del av rektangeln är triangeln?']] }); },
  vimpel(){ let b, h; do { b=rnd(2,10); h=rnd(2,8); } while ((b*h) % 2 || b===h); const ans=b*h/2;
    return numQ({ prompt:`En vimpel har formen av en triangel. Basen är ${b} dm och höjden är ${h} dm. Hur stor är arean i dm²?`, answer:ans, figure:FIG.tri(b, h, 'dm'),
      hints:['Vad räknar du först, och vad gör du sedan med svaret?',`Räkna bas · höjd = ${b} · ${h} = ${b*h}. Dela sedan med 2.`],
      solution:`${b} · ${h} / 2 = ${b*h} / 2 = ${ans} dm².`,
      wrongs:[[b*h,'Det är rektangeln med samma bas och höjd. Hur stor del av den är triangeln?'],[b+h,'Du lade ihop basen och höjden. Vilket räknesätt finns i formeln?']] }); },
  vilkenHojd(){ const L=shuffle(['a','b','c']), sned=L[0], hojd=L[1], bas=L[2];
    return choiceQ({ instr:'Välj sträckan.', prompt:'Triangeln står på sin bas. Vilken sträcka är höjden?', options:['a','b','c'], answer:hojd,
      figure:svg(270, 150, `En triangel. Basen är märkt ${bas}. Den sneda sidan till vänster är märkt ${sned}. En streckad sträcka från toppen rakt ner till basen, med en rät vinkel, är märkt ${hojd}.`,
        poly([[30,115],[220,115],[100,20]]) + streck(100,20,100,115) + ratVinkel(100,115) + txt(160,138,bas) + txt(56,62,sned,'end') + txt(108,75,hojd,'start')),
      hints:['Vilken sträcka går rakt upp från basen till toppen?','Höjden står vinkelrätt mot basen. Den har en liten fyrkant vid basen.'],
      solution:`Sträckan ${hojd} går rakt från basen upp till toppen och står vinkelrätt mot basen. Den är höjden. Sträckan ${sned} är en sned sida.`,
      diagnose: raw => raw === sned ? 'Den sträckan lutar. Höjden går rakt upp från basen. Vilken sträcka gör det?' : 'Det är basen, sidan som triangeln står på. Vilken sträcka går rakt upp från den?' }); },
  varfor2(){ if (Math.random() < .5) return choiceQ({ instr:'Välj det som stämmer.', prompt:'Varför delar man med 2 när man räknar ut arean av en triangel?',
      options:[VARFOR, 'En triangel har två sidor som lutar.', 'Man delar alltid med 2 när man räknar ut en area.'], answer:VARFOR,
      hints:['Rita en rektangel runt en triangel. Hur stor del av rektangeln tar triangeln?','Bas · höjd är arean av rektangeln. Triangeln är hälften av den.'],
      solution:'Bas · höjd ger arean av en rektangel med samma bas och höjd. Triangeln är precis hälften av den rektangeln. Därför delar man med 2.',
      diagnose: () => 'Tänk på rektangeln med samma bas och höjd. Hur stor del av den är triangeln?' });
    const b=rnd(4,10), h=rnd(2,8), H='Triangeln är hälften så stor.';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`En rektangel är ${b} cm lång och ${h} cm bred. En triangel har samma bas och höjd. Vad stämmer?`,
      options:[H, 'Triangeln är lika stor.', 'Triangeln är dubbelt så stor.'], answer:H,
      hints:['Om du ritar triangeln inuti rektangeln, hur mycket av rektangeln fyller den?','Delarna utanför triangeln går att lägga ihop till en lika stor triangel till.'],
      solution:`Rektangeln är ${b} · ${h} = ${b*h} cm². Triangeln är hälften: ${fmt(b*h/2)} cm².`,
      diagnose: () => 'Rita triangeln inuti rektangeln. Hur stor del av rektangeln fyller den?' }); },

  /* Spår 2 */
  snedSida(){ let b, h; do { b=rnd(6,12); h=rnd(3,8); } while ((b*h) % 2); const s=h+rnd(1,3), ans=b*h/2;
    return numQ({ prompt:'Räkna ut triangelns area i cm².', answer:ans, figure:triSned(b, h, s),
      hints:['Vilken sträcka är höjden: den sneda sidan eller den streckade?',`Höjden är den streckade, ${h} cm. Räkna ${b} · ${h} / 2.`],
      solution:`Höjden står vinkelrätt mot basen: ${h} cm. ${b} · ${h} / 2 = ${ans} cm².`,
      wrongs:[[b*s/2,'Du använde den sneda sidan. Vilken sträcka står vinkelrätt mot basen?'],[b*h,'Det är rektangeln med samma bas och höjd. Vad gör du sedan?']] }); },
  rutnatSned(){ let b, h; do { b=rnd(4,10); h=rnd(3,7); } while ((b*h) % 2); const x=rnd(1,b-1), ans=b*h/2;
    return numQ({ prompt:'Räkna ut triangelns area i rutor. Räkna bas och höjd på rutnätet.', answer:ans,
      figure:rutnat(b+2, h+2, `En triangel på rutnät. Basen är ${b} rutor lång. Toppen ligger ${h} rutor ovanför basen, och höjden är streckad`,
        P => poly([P(1,h+1),P(b+1,h+1),P(x+1,1)], true) + streck(...P(x+1,1), ...P(x+1,h+1))),
      hints:['Hur många rutor är basen, och hur många rutor är det rakt upp till toppen?',`Basen är ${b} rutor och höjden ${h} rutor. Räkna ${b} · ${h} / 2.`],
      solution:`${b} · ${h} / 2 = ${b*h} / 2 = ${ans} rutor.`,
      wrongs:[[b*h,'Det är rektangeln med samma bas och höjd. Hur stor del av den är triangeln?']] }); },
  segel(){ const b=rnd(2,5), h=rnd(3,8), ans=b*h/2;
    return numQ({ prompt:`Ett segel har formen av en triangel. Basen är ${b} m och höjden är ${h} m. Hur stor är seglets area i m²?`, answer:ans, figure:FIG.tri(b, h, 'm'),
      hints:['Vilken formel använder du för arean av en triangel?',`Räkna ${b} · ${h} = ${b*h} och dela med 2. Svaret kan bli ett decimaltal.`],
      solution:`${b} · ${h} / 2 = ${b*h} / 2 = ${fmt(ans)} m².`,
      wrongs:[[b*h,'Det är rektangeln med samma bas och höjd. Hur stor del av den är triangeln?']] }); },
  jamforTva(){ let b1, h1, b2, h2; const lika=Math.random()<.35;
    if (lika) { do { b1=rnd(3,8); h1=2*rnd(2,5); } while (b1===h1); b2=2*b1; h2=h1/2; }
    else { do { b1=rnd(3,10); h1=rnd(3,10); b2=rnd(3,10); h2=rnd(3,10); } while (b1*h1===b2*h2 || (b1===b2 && h1===h2)); }
    const ans = lika ? 'De är lika stora.' : (b1*h1 > b2*h2 ? 'Triangel A' : 'Triangel B');
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Triangel A har basen ${b1} cm och höjden ${h1} cm. Triangel B har basen ${b2} cm och höjden ${h2} cm. Vilken triangel har störst area?`,
      options:['Triangel A','Triangel B','De är lika stora.'], answer:ans,
      hints:['Räkna ut arean för båda trianglarna. Vilken blir störst?','Räkna bas · höjd / 2 för A och för B.'],
      solution:`A: ${b1} · ${h1} / 2 = ${fmt(b1*h1/2)} cm². B: ${b2} · ${h2} / 2 = ${fmt(b2*h2/2)} cm². ${lika ? 'De är lika stora.' : `${ans} har störst area.`}`,
      diagnose: () => 'Den längsta basen ger inte alltid störst area. Har du räknat bas · höjd för båda?' }); },

  /* Spår 3 */
  hojdUtanfor(){ let b, h; do { b=rnd(4,10); h=rnd(3,8); } while ((b*h) % 2); const e=rnd(2,5), ans=b*h/2;
    return numQ({ prompt:'Höjden hamnar utanför triangeln. Räkna ut triangelns area i cm².', answer:ans, figure:triUtanfor(b, e, h),
      hints:['Vilken sträcka är triangelns egen bas, och vilken är bara förlängningen?',`Basen är ${b} cm och höjden ${h} cm. Förlängningen hör inte till triangeln. Räkna ${b} · ${h} / 2.`],
      solution:`Formeln gäller även när höjden hamnar utanför: ${b} · ${h} / 2 = ${ans} cm².`,
      wrongs:[[(b+e)*h/2,'Du räknade med den förlängda basen. Hur lång är triangelns egen bas?'],[b*h,'Det är rektangeln med samma bas och höjd. Vad gör du sedan?']] }); },
  annanBas(){ const k=rnd(1,3), a=3*k, b=4*k, c=5*k, ar=a*b/2, ans=a*b/c;
    return numQ({ prompt:`En rätvinklig triangel har sidorna ${a} cm och ${b} cm vid den räta vinkeln. Den längsta sidan är ${c} cm. Nu är den längsta sidan basen. Hur lång är höjden mot den basen?`, answer:ans,
      figure:svg(280, 150, `En rätvinklig triangel som står på sin längsta sida, ${c} cm. De andra sidorna är ${a} cm och ${b} cm. En streckad höjd går från den räta vinkeln ner till den längsta sidan och är märkt med ett frågetecken. ${EJ_SKALA}`,
        poly([[30,125],[250,125],[109,20]]) + streck(109,20,109,125) + ratVinkel(109,125) + txt(140,145,`${c} cm`) + txt(62,68,`${a} cm`,'end') + txt(186,68,`${b} cm`,'start') + txt(115,95,'?','start')),
      hints:['Arean är densamma vilken sida du än väljer som bas. Hur stor är arean?',`Arean är ${a} · ${b} / 2 = ${ar} cm². Nu ska ${c} · höjden / 2 också bli ${ar}. Höjden = ${2*ar} / ${c}.`],
      solution:`Arean: ${a} · ${b} / 2 = ${ar} cm². ${c} · höjden = ${2*ar}, så höjden = ${2*ar} / ${c} = ${fmt(ans)} cm.`,
      wrongs:[[ar,'Det är arean. Vilken höjd ger samma area med den längsta sidan som bas?'],[2*ar/c/2,`Har du glömt att dela med 2 i arean? Bas · höjd ska bli ${2*ar}.`]] }); },
  noahFel(){ let b, h; do { b=rnd(6,12); h=rnd(3,8); } while ((b*h) % 2); const s=h+rnd(1,3), n=pick(NAMN), fel=b*s/2, ans=b*h/2;
    return numQ({ prompt:`${n} räknar arean så här: ${b} · ${s} / 2 = ${fmt(fel)} cm². Vad är fel? Räkna ut rätt area i cm².`, answer:ans, figure:triSned(b, h, s),
      hints:[`Vilken sträcka använde ${n} som höjd? Står den vinkelrätt mot basen?`,`Höjden är den streckade sträckan, ${h} cm. Räkna ${b} · ${h} / 2.`],
      solution:`${n} använde den sneda sidan ${s} cm. Höjden ska stå vinkelrätt mot basen och är ${h} cm. ${b} · ${h} / 2 = ${ans} cm².`,
      wrongs:[[fel,`Det är svaret som ${n} fick. Vilken sträcka ska användas i stället för den sneda sidan?`]] }); },
  annanArea(){ const ar=pick([6,8,9,10,12,15,18]), n=2*ar;
    const par=[]; for (let x=2; x<=n/2; x++) if (n % x === 0) par.push([x, n/x]);
    const [p1, p2] = shuffle(par).slice(0, 2), udda=[p1[0]+1, p1[1]];
    const s = ([x,y]) => `bas ${x} cm, höjd ${y} cm`;
    return choiceQ({ instr:'Välj den triangel som har en annan area.', prompt:'Två av trianglarna har samma area. Vilken triangel har en annan area än de andra?', options:[s(p1), s(p2), s(udda)], answer:s(udda),
      hints:['Vad har två trianglar gemensamt om de har samma area?',`Räkna bas · höjd för varje triangel. Två av dem ger ${n}.`],
      solution:`${s(p1)} och ${s(p2)} ger båda bas · höjd = ${n}, alltså arean ${ar} cm². ${cap(s(udda))} ger ${udda[0]*udda[1]}, alltså ${fmt(udda[0]*udda[1]/2)} cm².`,
      diagnose: () => 'Trianglar kan ha samma area fast de ser olika ut. Räkna bas · höjd för den du valde.' }); }
};

/* ---------- Del 4: Konstruera figurer med linjal och passare ---------- */
const LIKBENT = (b, s) => `Rita basen ${b} cm. Ställ passaren på ${s} cm och rita en båge från varje ände av basen.`;
const K = {
  /* Spår 1 */
  diameter(){ const r=rnd(2,9), ans=2*r;
    return numQ({ prompt:`Du ritar en cirkel med radien ${r} cm. Hur lång är diametern?`, answer:ans,
      hints:['Diametern går tvärs över hela cirkeln, genom mittpunkten. Hur många radier är det?',`Diametern är två radier: ${r} + ${r}.`],
      solution:`Diametern = 2 · radien = 2 · ${r} = ${ans} cm.`,
      wrongs:[[r,'Det är radien, från mittpunkten ut till cirkeln. Hur många radier går tvärs över cirkeln?'],[r/2,'Diametern är längre än radien. Hur många radier går tvärs över cirkeln?']] }); },
  radie(){ const r=rnd(2,8), d=2*r;
    return numQ({ prompt:`En cirkel har diametern ${d} cm. Hur lång är radien?`, answer:r,
      hints:['Är radien längre eller kortare än diametern?',`Radien är hälften av diametern: ${d} / 2.`],
      solution:`Radien = diametern / 2 = ${d} / 2 = ${r} cm.`,
      wrongs:[[2*d,'Radien går bara från mittpunkten ut till cirkeln. Är den längre eller kortare än diametern?']] }); },
  passare(){ const r=rnd(2,7);
    return choiceQ({ instr:'Välj var pennan ska stå.', prompt:`Du ska rita en cirkel med radien ${r} cm. Spetsen på passaren står på 0 på linjalen. Var ska pennan stå?`,
      options:[`på ${r} cm`, `på ${2*r} cm`, `på ${fmt(r/2)} cm`], answer:`på ${r} cm`,
      hints:['Avståndet mellan spetsen och pennan blir cirkelns radie. Hur långt ska det vara?',`Radien ska vara ${r} cm. Spetsen står på 0.`],
      solution:`Avståndet mellan spetsen och pennan är radien. Pennan ska stå på ${r} cm.`,
      diagnose: () => 'Avståndet mellan spetsen och pennan är radien, inte diametern. Hur lång ska radien vara?' }); },
  liksidig(){ const s=rnd(3,8);
    return numQ({ prompt:`Du konstruerar en liksidig triangel. Du ritar sträckan AB, som är ${s} cm. Du ställer passaren på ${s} cm och ritar en båge från A och en från B. Bågarna möts i C. Hur lång är AC?`, answer:s,
      hints:['Bågen från A ritades med passaren. Hur långt är det från A till alla punkter på bågen?',`Alla punkter på bågen ligger ${s} cm från A, eftersom passaren stod på ${s} cm.`],
      solution:`C ligger på bågen från A. Den ritades med radien ${s} cm, så AC = ${s} cm. Alla tre sidor blir ${s} cm.`,
      wrongs:[[2*s,'Passaren stod på samma avstånd hela tiden. Hur långt är det från A till bågen?']] }); },

  /* Spår 2 */
  likbent(){ const b=rnd(4,8), s=pick([5,6,7,8,9].filter(x => x!==b && 2*x>b));
    return choiceQ({ instr:'Välj rätt sätt.', prompt:`Du ska konstruera en likbent triangel. Basen ska vara ${b} cm och de två andra sidorna ${s} cm var. Hur gör du?`,
      options:[LIKBENT(b, s), LIKBENT(b, b), `Rita basen ${b} cm. Ställ passaren på ${s} cm och rita en båge bara från ena änden.`], answer:LIKBENT(b, s),
      hints:['Vilka sidor ska vara lika långa, och vilket avstånd ska passaren då ha?',`Toppen ska ligga ${s} cm från båda ändarna av basen. Då behövs två bågar.`],
      solution:`Rita basen ${b} cm. Med passaren på ${s} cm ritar du en båge från varje ände. Där bågarna möts är toppen, ${s} cm från båda ändarna.`,
      diagnose: () => 'Toppen ska ligga lika långt från båda ändarna av basen. Hur långt, och hur många bågar behövs?' }); },
  dubbla(){ const a=rnd(2,6)+pick([0,0.5]), ans=2*a;
    return numQ({ prompt:`AB är ${fmt(a)} cm. Du ställer passaren på AB, sätter spetsen i C och ritar en båge på linjen. Där är D. Sedan sätter du spetsen i D och gör samma sak. Där är E. Hur lång är CE?`, answer:ans,
      hints:['Hur lång är CD, och hur lång är DE?',`CD och DE är båda lika långa som AB, ${fmt(a)} cm. Lägg ihop.`],
      solution:`CD = ${fmt(a)} cm och DE = ${fmt(a)} cm. CE = ${fmt(a)} + ${fmt(a)} = ${fmt(ans)} cm.`,
      wrongs:[[a,'Det är CD. Hur långt är det hela vägen från C till E?']] }); },
  omkretsLikbent(){ const b=rnd(3,8), s=rnd(Math.floor(b/2)+1, 9), ans=b+2*s;
    return numQ({ prompt:`Du konstruerar en likbent triangel. Basen är ${b} cm. Du ställer passaren på ${s} cm och ritar en båge från varje ände av basen. Hur lång blir triangelns omkrets?`, answer:ans,
      hints:['Hur många sidor blir lika långa som avståndet på passaren?',`Två sidor är ${s} cm och basen är ${b} cm. Lägg ihop alla tre.`],
      solution:`${b} + ${s} + ${s} = ${ans} cm.`,
      wrongs:[[b+s,`Triangeln har tre sidor. Hur många av dem är ${s} cm?`]] }); },
  vilkaRadier(){ let a, b, c; do { [a, b, c] = shuffle([3,4,5,6,7,8]).slice(0, 3); } while (a+b<=c || a+c<=b || b+c<=a);
    const R=`${a} cm från A och ${b} cm från B`;
    return choiceQ({ instr:'Välj de radier du ska använda.', prompt:`Du konstruerar en triangel ABC. Du har ritat AB = ${c} cm. AC ska vara ${a} cm och BC ska vara ${b} cm. Vilka radier ska du använda för att hitta C?`,
      options:[R, `${c} cm från A och ${c} cm från B`, `${b} cm från A och ${a} cm från B`], answer:R,
      hints:['Hur långt ska det vara från A till C? Det avståndet ställer du in när spetsen står i A.',`Spetsen i A: radien är AC = ${a} cm. Spetsen i B: radien är BC = ${b} cm.`],
      solution:`C ska ligga ${a} cm från A och ${b} cm från B. Rita en båge med radien ${a} cm från A och en med radien ${b} cm från B. Där bågarna möts är C.`,
      diagnose: () => 'Radien från A ska vara lika lång som AC. Vilken radie ska du då ha från B?' }); },

  /* Spår 3 */
  garDet(){ const t=rnd(0,2); let a, b, c;
    if (t===0) do { a=rnd(2,7); b=rnd(2,7); c=rnd(Math.max(a,b), a+b-1); } while (c<Math.max(a,b));
    else if (t===1) { a=rnd(2,5); b=rnd(2,5); c=a+b+rnd(1,3); }
    else { a=rnd(2,5); b=rnd(2,5); c=a+b; }
    const J='Ja, det går.', N1='Nej. De två kortare sidorna är tillsammans kortare än den längsta, så bågarna möts inte.', N2='Nej. De två kortare sidorna är tillsammans lika långa som den längsta, så det blir en rak linje.';
    const ans=[J,N1,N2][t], [x, y, z]=[a,b,c].sort((p,q) => p-q);
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Går det att konstruera en triangel med sidorna ${a} cm, ${b} cm och ${c} cm?`, options:[J,N1,N2], answer:ans,
      hints:['Lägg ihop de två kortaste sidorna. Är summan längre än den längsta sidan?',`${x} + ${y} = ${x+y}. Jämför med ${z}.`],
      solution:`${x} + ${y} = ${x+y} och den längsta sidan är ${z} cm. ${t===0 ? `${x+y} är mer än ${z}, så bågarna möts ovanför den längsta sidan. Det går.` : t===1 ? `${x+y} är mindre än ${z}, så bågarna når inte varandra.` : `${x+y} är lika med ${z}, så bågarna möts precis på linjen. Det blir ingen triangel.`}`,
      diagnose: () => 'Jämför summan av de två kortaste sidorna med den längsta. Är den större, lika stor eller mindre?' }); },
  sexhorning(){ const r=rnd(2,7), ans=6*r;
    return numQ({ prompt:`Du ritar en cirkel med radien ${r} cm. Med samma radie sätter du spetsen på cirkeln och ritar små bågar runt hela cirkeln. Det blir sex punkter. Du drar linjer mellan dem och får en sexhörning. Hur lång är sexhörningens omkrets?`, answer:ans,
      hints:['Hur lång är varje sida i sexhörningen, om passaren aldrig ändras?',`Varje sida är ${r} cm, lika lång som radien. Det finns 6 sidor.`],
      solution:`Varje sida är lika lång som radien, ${r} cm. 6 · ${r} = ${ans} cm.`,
      wrongs:[[2*r,'Det är diametern. Hur lång är en sida i sexhörningen, och hur många sidor finns det?'],[6,'Det är antalet sidor. Hur lång är varje sida?']] }); },
  langsta(){ const a=rnd(3,8), b=rnd(3,8), lang=Math.random()<.5;
    if (lang) return numQ({ prompt:`Två sidor i en triangel är ${a} cm och ${b} cm. Den tredje sidan ska vara ett helt antal cm. Hur lång kan den tredje sidan högst vara?`, answer:a+b-1,
      hints:[`Vad händer med bågarna om den tredje sidan är ${a+b} cm eller längre?`,`De två sidorna tillsammans är ${a+b} cm. Den tredje sidan måste vara kortare än det.`],
      solution:`${a} + ${b} = ${a+b}. Den tredje sidan måste vara kortare än ${a+b} cm. Det längsta hela antalet är ${a+b-1} cm.`,
      wrongs:[[a+b,'Om den tredje sidan är lika lång som de två andra tillsammans, möts bågarna då ovanför linjen?']] });
    const ans=Math.abs(a-b)+1;
    return numQ({ prompt:`Två sidor i en triangel är ${a} cm och ${b} cm. Den tredje sidan ska vara ett helt antal cm. Hur kort kan den tredje sidan som minst vara?`, answer:ans,
      hints:[`Tänk dig att den längsta sidan är ${Math.max(a,b)} cm. Hur lång måste den tredje sidan vara för att de två kortare ska nå längre än den?`,`Den tredje sidan plus ${Math.min(a,b)} cm måste bli mer än ${Math.max(a,b)} cm.`],
      solution:`${Math.min(a,b)} + den tredje sidan måste bli mer än ${Math.max(a,b)}. Det kortaste hela antalet är ${ans} cm.`,
      wrongs:[[Math.abs(a-b),`Då blir de två kortare sidorna precis lika långa som den längsta. Blir det en triangel då?`]] }); },
  elias(){ const n=pick(NAMN), s=rnd(5,9), mots=Math.random()<.5, r = mots ? s+rnd(1,3) : rnd(1, Math.ceil(s/2)-1);
    const L='Triangeln blir likbent, men inte liksidig.', I='Det blir ingen triangel, eftersom bågarna inte möts.', OK='Det blir en liksidig triangel.';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${n} ska konstruera en liksidig triangel med sidan ${s} cm. ${n} ritar AB = ${s} cm, men ställer passaren på ${r} cm och ritar en båge från A och en från B. Vad händer?`,
      options:[L, I, OK], answer: mots ? L : I,
      hints:[`Når två bågar med radien ${r} cm varandra över en sträcka som är ${s} cm?`, mots ? `${r} + ${r} = ${2*r}, som är mer än ${s}. Bågarna möts, men AC och BC blir ${r} cm.` : `${r} + ${r} = ${2*r}, som är mindre än ${s}. Räcker det?`],
      solution: mots ? `Bågarna möts, så det blir en triangel. Men AC och BC blir ${r} cm, inte ${s} cm. Två sidor är lika långa: triangeln är likbent, inte liksidig.` : `${r} + ${r} = ${2*r} cm, som är kortare än ${s} cm. Bågarna når inte varandra, så det blir ingen triangel.`,
      diagnose: () => `Vilken radie behövs för en liksidig triangel? Vad blir annorlunda med ${r} cm?` }); }
};

/* ---------- Del 5: Kroppar och utvikningar ---------- */
const BOTTEN = { 5:'femhörning', 6:'sexhörning', 8:'åttahörning' };
const U = {
  /* Spår 1 */
  antalYtor(){ const k=pick(KROPPAR);
    return numQ({ prompt:`Hur många ytor har ${k.namn}?`, answer:k.ytor,
      hints:['Tänk dig kroppen. Har du räknat ytan den står på och ytorna på baksidan?',`Ytorna är ${k.former}.${k.id==='cylinder' ? ' Den buktiga ytan räknas också.' : ''}`],
      solution:`${cap(k.namn)} har ${k.ytor} ytor: ${k.former}.`,
      wrongs:[[k.ytor-1,'Har du räknat ytan som kroppen står på?']] }); },
  vilkenKropp(){ const k=pick(KROPPAR), andra=shuffle(KROPPAR.filter(x => x!==k)).slice(0, 2);
    return choiceQ({ instr:'Välj kroppen.', prompt:'Vilken kropp blir det när du viker ihop utvikningen?', options:[k, ...andra].map(x => cap(x.namn)), answer:cap(k.namn),
      figure:KROPP_NAT[k.id](),
      hints:['Vilka former har ytorna i utvikningen, och hur många är de?',`Utvikningen har ${k.former}. Vilken kropp har de ytorna?`],
      solution:`Utvikningen har ${k.former}. Det är ytorna på ${k.namn}.`,
      diagnose: () => 'Räkna ytorna och titta på formerna. Har kroppen du valde samma ytor?' }); },
  horn(){ const k=pick(MED_HORN);
    return numQ({ prompt:`Hur många hörn har ${k.namn}?`, answer:k.horn,
      hints:['Ett hörn är en punkt där kanter möts. Har du räknat hörnen på baksidan?', k.id==='pyramid' ? 'Räkna hörnen i botten och glöm inte spetsen högst upp.' : 'Räkna hörnen i ytan längst fram och ytan längst bak.'],
      solution:`${cap(k.namn)} har ${k.horn} hörn.`,
      wrongs: k.id==='pyramid' ? [[4,'Har du räknat spetsen högst upp?']] : [[k.horn/2,'Har du räknat hörnen på baksidan också?']] }); },
  former(){ const k=pick(KROPPAR), andra=shuffle(KROPPAR.filter(x => x!==k)).slice(0, 2);
    return choiceQ({ instr:'Välj ytornas former.', prompt:`Vilka ytor har ${k.namn}?`, options:[k, ...andra].map(x => cap(x.former)), answer:cap(k.former),
      hints:['Tänk dig kroppen. Hur ser ytan ut som den står på, och hur ser sidorna ut?',`Räkna ytorna. ${cap(k.namn)} har ${k.ytor} ytor.`],
      solution:`${cap(k.namn)} har ${k.former}.`,
      diagnose: () => 'Räkna ytorna först. Stämmer antalet med kroppen?' }); },

  /* Spår 2 */
  blirKub(){ const ja=Math.random()<.5, cells=pick(ja ? KUB_JA : KUB_NEJ);
    const J='Ja, det blir en kub.', N='Nej, två ytor hamnar på varandra.', F='Nej, det behövs fler kvadrater.';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:'Blir det en kub när du viker ihop utvikningen?', options:[J, N, F], answer: ja ? J : N,
      figure:natSVG(cells, 'En utvikning med sex kvadrater som sitter ihop'),
      hints:['Välj en kvadrat som botten och vik upp de andra i tanken. Hamnar två kvadrater på samma plats?','Fem eller sex kvadrater i rad, eller fyra kvadrater i en ruta på 2 · 2, blir aldrig en kub.'],
      solution: ja ? 'Varje kvadrat hamnar på en egen sida när du viker. Det blir en kub.' : 'När du viker hamnar två kvadrater på samma plats, och en sida blir tom. Det blir ingen kub.',
      diagnose: raw => raw === F ? 'En kub har sex ytor. Hur många kvadrater har utvikningen?' : 'Vik i tanken. Hamnar varje kvadrat på en egen sida?' }); },
  kanter(){ const k=pick(MED_HORN);
    return numQ({ prompt:`Hur många kanter har ${k.namn}?`, answer:k.kanter,
      hints:['En kant är där två ytor möts. Har du räknat kanterna på baksidan och i botten?', k.id==='pyramid' ? 'Räkna kanterna i botten. Räkna sedan kanterna som går upp till spetsen.' : k.id==='prisma' ? 'Räkna kanterna i de två trianglarna. Räkna sedan kanterna som går mellan dem.' : 'Räkna kanterna i ytan längst fram, i ytan längst bak och de som går mellan dem.'],
      solution:`${cap(k.namn)} har ${k.kanter} kanter.`,
      wrongs: k.id==='pyramid' ? [[4,'Det är kanterna i botten. Hur många kanter går upp till spetsen?']] : k.id==='prisma' ? [[6,'Det är kanterna i trianglarna. Hur många kanter går mellan dem?']] : [[8,'Det är antalet hörn. Hur många kanter finns det?'],[4,'Har du räknat kanterna på baksidan och mellan ytorna?']] }); },
  saknas(){ const [kropp, har, svar] = pick([
      ['en kub','fem kvadrater','en kvadrat'], ['ett rätblock','fem rektanglar','en rektangel'],
      ['en pyramid med en kvadrat som botten','en kvadrat och tre trianglar','en triangel'], ['en cylinder','en rektangel och en cirkel','en cirkel'],
      ['ett prisma med trianglar i ändarna','tre rektanglar och en triangel','en triangel'], ['ett prisma med trianglar i ändarna','två trianglar och två rektanglar','en rektangel'],
      ['en pyramid med en kvadrat som botten','fyra trianglar','en kvadrat']]);
    return choiceQ({ instr:'Välj den yta som saknas.', prompt:`En utvikning ska bli ${kropp}. Den har ${har}. Vilken yta saknas?`, options:shuffle([svar, ...shuffle(['en kvadrat','en triangel','en rektangel','en cirkel'].filter(x => x!==svar)).slice(0, 2)]), answer:svar,
      hints:[`Vilka ytor har ${kropp}?`,`Jämför med ytorna i utvikningen: ${har}. Vad fattas?`],
      solution:`${cap(kropp)} har ${KROPPAR.find(k => kropp.startsWith(k.namn)).former}. Utvikningen har ${har}. Det saknas ${svar}.`,
      diagnose: () => `Räkna kroppens ytor och jämför med utvikningen. Vilken form fattas?` }); },
  kroppFranText(){ const k=pick(MED_HORN), andra=shuffle(MED_HORN.filter(x => x!==k)).slice(0, 2);
    return choiceQ({ instr:'Välj kroppen.', prompt:`En kropp har ${k.ytor} ytor, ${k.kanter} kanter och ${k.horn} hörn. Ytorna är ${k.former}. Vilken kropp är det?`, options:[k, ...andra].map(x => cap(x.kort)), answer:cap(k.kort),
      hints:['Vilken form har ytorna? Vilken kropp har de formerna?','Trianglar finns i prismat och pyramiden. Bara rektanglar eller kvadrater finns i rätblocket och kuben.'],
      solution:`${cap(k.namn)} har ${k.former}, ${k.kanter} kanter och ${k.horn} hörn.`,
      diagnose: () => 'Titta på formerna. Har kroppen du valde samma sorts ytor?' }); },

  /* Spår 3 */
  motsatt(){ const tf=rnd(0,3), bf=rnd(0,3), cells=[[0,1],[1,1],[2,1],[3,1],[tf,0],[bf,2]], L=shuffle(['A','B','C','D','E','F']);
    const mots = i => i<4 ? (i+2)%4 : (i===4 ? 5 : 4), fraga=rnd(0,5), ans=L[mots(fraga)];
    const andra=shuffle([0,1,2,3,4,5].filter(i => i!==fraga && i!==mots(fraga))).slice(0, 2).map(i => L[i]);
    return choiceQ({ instr:'Välj ytan.', prompt:`Utvikningen viks ihop till en kub. Vilken yta hamnar mitt emot den färgade ytan ${L[fraga]}?`, options:[ans, ...andra], answer:ans,
      figure:svg(4*28+20, 3*28+20, `En utvikning av en kub med sex kvadrater märkta med bokstäver. Fyra i en rad: ${L.slice(0,4).join(', ')}. Ovanför: ${L[4]}. Under: ${L[5]}. Ytan ${L[fraga]} är färgad.`, kvadratNat(cells, 10, 10, 28, L, fraga)),
      hints:['När raden med fyra kvadrater viks runt, vilka ytor hamnar mitt emot varandra?','I raden med fyra hamnar varannan yta mitt emot varandra. Ytan ovanför raden och ytan under raden hamnar mitt emot varandra.'],
      solution:`${ans} hamnar mitt emot ${L[fraga]}. ${fraga<4 ? 'I raden med fyra är det varannan yta som hamnar mitt emot.' : 'Ytan ovanför raden och ytan under raden blir topp och botten i kuben.'}`,
      diagnose: () => 'Två ytor som sitter ihop i utvikningen blir grannar i kuben, inte motsatta. Vilken yta ligger två steg bort?' }); },
  pyramidPrisma(){ const n=pick([5,6,8]), pyr=Math.random()<.5, vad=pick(['ytor','kanter','hörn']), b=BOTTEN[n];
    let ans, h2, sol, w;
    if (pyr) {
      if (vad==='ytor') { ans=n+1; h2=`Botten är 1 yta. Från varje sida i botten går en triangel upp till spetsen: ${n} trianglar.`; sol=`1 + ${n} = ${ans} ytor.`; w=[[n,'Har du räknat botten?']]; }
      else if (vad==='kanter') { ans=2*n; h2=`Botten har ${n} kanter. Från varje hörn i botten går en kant upp till spetsen: ${n} till.`; sol=`${n} + ${n} = ${ans} kanter.`; w=[[n,'Du räknade bara bottens kanter. Hur många kanter går upp till spetsen?']]; }
      else { ans=n+1; h2=`Botten har ${n} hörn. Spetsen är ett hörn till.`; sol=`${n} + 1 = ${ans} hörn.`; w=[[n,'Har du räknat spetsen?']]; }
    } else {
      if (vad==='ytor') { ans=n+2; h2=`Ändarna är 2 ytor. Mellan ändarna finns en rektangel för varje sida: ${n} rektanglar.`; sol=`2 + ${n} = ${ans} ytor.`; w=[[n,'Har du räknat de två ändarna?']]; }
      else if (vad==='kanter') { ans=3*n; h2=`Varje ände har ${n} kanter. Mellan ändarna går ${n} kanter till.`; sol=`${n} + ${n} + ${n} = ${ans} kanter.`; w=[[2*n,'Du räknade kanterna i ändarna. Hur många kanter går mellan dem?']]; }
      else { ans=2*n; h2=`Varje ände har ${n} hörn, och det finns två ändar.`; sol=`${n} + ${n} = ${ans} hörn.`; w=[[n,'Prismat har två ändar. Hur många hörn har varje ände?']]; }
    }
    return numQ({ prompt: pyr ? `En pyramid har en ${b} som botten. Hur många ${vad} har den?` : `Ett prisma har en ${b} i varje ände. Hur många ${vad} har det?`, answer:ans,
      hints:[pyr ? `En pyramid med en kvadrat som botten har 5 ytor, 8 kanter och 5 hörn. Hur hänger det ihop med att kvadraten har 4 sidor?` : `Ett prisma med trianglar i ändarna har 5 ytor, 9 kanter och 6 hörn. Hur hänger det ihop med att triangeln har 3 sidor?`, h2],
      solution:`En ${b} har ${n} sidor och ${n} hörn. ${h2} ${sol}`,
      wrongs:w }); },
  vilkenBlirKub(){ const ja=pick(KUB_JA), nej=shuffle(KUB_NEJ).slice(0, 2), alla=shuffle([ja, ...nej]), L=['A','B','C'], ans=L[alla.indexOf(ja)];
    const S=18, bred=alla.map(c => natBredd(c)*S), W=bred.reduce((s,x) => s+x+30, 10);
    let x=10, inner='';
    alla.forEach((c, i) => { inner += txt(x+bred[i]/2, 16, L[i]) + kvadratNat(c, x, 26, S); x += bred[i]+30; });
    return choiceQ({ instr:'Välj utvikningen.', prompt:'Vilken av utvikningarna A, B och C blir en kub när du viker ihop den?', options:L, answer:ans,
      figure:svg(W, 3*S+36, 'Tre utvikningar med sex kvadrater var, märkta A, B och C', inner),
      hints:['Vik varje utvikning i tanken. I vilken hamnar alla sex kvadrater på egna sidor?','Fem eller sex kvadrater i rad, eller fyra kvadrater i en ruta på 2 · 2, blir aldrig en kub.'],
      solution:`Utvikning ${ans} blir en kub. I de andra hamnar två kvadrater på samma plats när du viker.`,
      diagnose: () => 'Leta efter fem i rad eller en ruta med 2 · 2 kvadrater. Finns det i den du valde?' }); },
  helaYtan(){ const s=rnd(2,9), ans=6*s*s;
    return numQ({ prompt:`En kub byggs av en utvikning där varje kvadrat är ${s} cm · ${s} cm. Hur stor är utvikningens hela area i cm²?`, answer:ans,
      hints:['Hur stor är en kvadrat, och hur många kvadrater har utvikningen?',`En kvadrat är ${s} · ${s} = ${s*s} cm². Utvikningen har 6 kvadrater.`],
      solution:`En kvadrat: ${s} · ${s} = ${s*s} cm². 6 · ${s*s} = ${ans} cm².`,
      wrongs:[[s*s,'Det är en kvadrat. Hur många kvadrater har utvikningen?'],[4*s*s,'Har du räknat alla sex ytorna, även botten och locket?'],[6*s,`Hur stor är en kvadrat som är ${s} cm · ${s} cm?`]] }); }
};

/* ---------- Del 6: Förstora och förminska ---------- */
const S = {
  /* Spår 1 */
  ritning100(){ const a=rnd(3,9);
    return numQ({ instr:UTAN_ENHET, prompt:`En ritning har skala 1:100. Ett rum är ${a} cm långt på ritningen. Hur många meter är det i verkligheten?`, answer:a,
      hints:['Vad betyder 1:100? Hur långt i verkligheten är 1 cm på ritningen?',`1 cm på ritningen är 100 cm = 1 m i verkligheten. Hur många meter är ${a} cm på ritningen?`],
      solution:`1 cm är 100 cm = 1 m. ${a} cm på ritningen är ${a} · 100 = ${a*100} cm = ${a} m.`,
      wrongs:[[a*100,'Det är längden i centimeter. Hur många meter är det?']] }); },
  forstora2(){ const a=rnd(2,8), ans=2*a;
    return numQ({ prompt:`En båt är ritad på rutpapper. Masten är ${a} rutor hög. Du förstorar båten i skala 2:1. Hur många rutor hög blir masten?`, answer:ans,
      hints:['Vad betyder 2:1? Blir bilden större eller mindre?',`2:1 betyder att varje sträcka blir dubbelt så lång. Räkna ${a} · 2.`],
      solution:`I skala 2:1 blir allt dubbelt så långt. ${a} · 2 = ${ans} rutor.`,
      wrongs:[[a+2,'2:1 betyder dubbelt så lång. Ska du lägga till 2 eller räkna gånger 2?'],[a/2,'2:1 betyder att bilden blir större. Ska masten bli längre eller kortare?']] }); },
  forstoringEller(){ const [sk, svar] = pick([['1:50','Förminskning'],['1:100','Förminskning'],['1:10 000','Förminskning'],['1:1 000','Förminskning'],['2:1','Förstoring'],['5:1','Förstoring'],['10:1','Förstoring'],['3:1','Förstoring'],['1:1','Samma storlek']]);
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`En bild har skala ${sk}. Är det en förstoring eller en förminskning?`, options:['Förstoring','Förminskning','Samma storlek'], answer:svar,
      hints:['Talet till vänster gäller bilden och talet till höger verkligheten. Vilket är störst?','Är bildens tal störst, är det en förstoring. Är verklighetens tal störst, är det en förminskning.'],
      solution:`I ${sk} står bilden först och verkligheten sist. ${svar==='Förstoring' ? 'Bilden är större än verkligheten: en förstoring.' : svar==='Förminskning' ? 'Verkligheten är större än bilden: en förminskning.' : 'Båda talen är lika: bilden är lika stor som verkligheten.'}`,
      diagnose: () => 'Vilket tal står för bilden och vilket för verkligheten? Vilket är störst?' }); },
  forstora3(){ const a=rnd(2,6), k=pick([3,4]), ans=a*k;
    return numQ({ prompt:`En sträcka är ${a} cm. Du förstorar den i skala ${k}:1. Hur lång blir sträckan?`, answer:ans,
      hints:[`Vad betyder ${k}:1? Hur många gånger längre blir sträckan?`,`Sträckan blir ${k} gånger så lång. Räkna ${a} · ${k}.`],
      solution:`${a} · ${k} = ${ans} cm.`,
      wrongs:[[a+k,`${k}:1 betyder ${k} gånger så lång. Ska du lägga till eller räkna gånger?`]] }); },

  /* Spår 2 */
  karta1000(){ const a=rnd(2,9)+pick([0,0.5]), ans=a*10, plats=pick(['fotbollsplanen','skolan','lekplatsen','parkeringen']);
    return numQ({ instr:UTAN_ENHET, prompt:`En karta över en skolgård har skala 1:1 000. På kartan är ${plats} ${fmt(a)} cm lång. Hur många meter är det i verkligheten?`, answer:ans,
      hints:['Hur långt i verkligheten är 1 cm på kartan? Hur många meter är det?',`1 cm på kartan är 1 000 cm = 10 m. Räkna ${fmt(a)} · 10.`],
      solution:`1 cm är 1 000 cm = 10 m. ${fmt(a)} · 10 = ${fmt(ans)} m.`,
      wrongs:[[a*1000,'Det är längden i centimeter. Hur många meter är det?'],[a*100,'Hur många meter är 1 000 cm?']] }); },
  forminska(){ const k=pick([100,200]), L = k===100 ? rnd(4,30) : 2*rnd(3,15), ans=L*100/k;
    return numQ({ instr:UTAN_ENHET, prompt:`En korridor är ${L} m lång. Hur många cm lång blir den på en ritning i skala 1:${k}?`, answer:ans,
      hints:[`Byt först till cm. Hur många cm är ${L} m?`,`${L} m = ${numSp(L*100)} cm. Ritningen är ${k} gånger mindre: räkna ${numSp(L*100)} / ${k}.`],
      solution:`${L} m = ${numSp(L*100)} cm. ${numSp(L*100)} / ${k} = ${fmt(ans)} cm.`,
      wrongs:[[L*100,'Det är längden i verkligheten i cm. Hur många gånger mindre ska ritningen vara?']].concat(k===200 ? [[L,'Det gäller skala 1:100. Hur många gånger mindre blir det i 1:200?']] : []) }); },
  vilkenSkala(){ const a=rnd(2,9), k=pick([10,100,1000]), verk = k===10 ? `${a*10} cm` : k===100 ? `${a} m` : `${a*10} m`, ans = k===1000 ? '1:1 000' : `1:${k}`;
    return choiceQ({ instr:'Välj skalan.', prompt:`En sträcka är ${a} cm på en ritning och ${verk} i verkligheten. Vilken skala har ritningen?`, options:['1:10','1:100','1:1 000'], answer:ans,
      hints:['Byt till samma enhet först. Hur många cm är sträckan i verkligheten?',`I verkligheten är det ${numSp(a*k)} cm. Hur många gånger längre än ${a} cm är det?`],
      solution:`${verk} = ${numSp(a*k)} cm. ${numSp(a*k)} / ${a} = ${numSp(k)}. Skalan är ${ans}.`,
      diagnose: () => 'Byt till cm först. Hur många gånger längre är sträckan i verkligheten?' }); },
  rumArea(){ const a=rnd(4,9), b=rnd(3,a-1), ans=a*b;
    return numQ({ instr:UTAN_ENHET, prompt:`Ritningen av ett klassrum har skala 1:100. Hur många m² är klassrummet i verkligheten?`, answer:ans, figure:FIG.rect(a, b),
      hints:['Hur långt och brett är klassrummet i verkligheten, i meter?',`1 cm på ritningen är 1 m. Klassrummet är ${a} m · ${b} m.`],
      solution:`Klassrummet är ${a} m långt och ${b} m brett. ${a} · ${b} = ${ans} m².`,
      wrongs:[[2*(a+b),'Det är omkretsen. Hur räknar du arean?']] }); },

  /* Spår 3 */
  myran(){ const k=pick([4,5,10]), L=rnd(2,Math.min(k,9)), ans=L/k, djur=pick(['myra','nyckelpiga','skalbagge']);
    return numQ({ prompt:`En bild av en ${djur} är förstorad ${k}:1. På bilden är den ${L} cm lång. Hur många cm lång är den i verkligheten?`, answer:ans,
      hints:[`Är ${djur}n större eller mindre i verkligheten än på bilden?`,`Bilden är ${k} gånger större än verkligheten. Räkna ${L} / ${k}.`],
      solution:`${L} / ${k} = ${fmt(ans)} cm. Det är rimligt, eftersom en ${djur} är liten.`,
      wrongs:[[L*k,'Bilden är förstorad. Är djuret större eller mindre i verkligheten än på bilden?']] }); },
  areaForstoring(){ const a=rnd(2,5), b=rnd(1,4), k=pick([2,3]), ans=k*k*a*b;
    return numQ({ prompt:`En rektangel på rutpapper är ${a} rutor lång och ${b} ${b===1 ? 'ruta' : 'rutor'} bred. Du förstorar den i skala ${k}:1. Hur många rutor blir den förstorade rektangelns area?`, answer:ans,
      hints:['Vad händer med längden, och vad händer med bredden?',`Längden blir ${a*k} rutor och bredden ${b*k} rutor. Räkna arean.`],
      solution:`${a*k} · ${b*k} = ${ans} rutor. Arean blir ${k*k} gånger så stor, inte ${k} gånger.`,
      wrongs:[[k*a*b,`Både längden och bredden blir ${k} gånger så långa. Vad händer då med antalet rutor?`]] }); },
  tvaKartor(){ const a=2*rnd(1,6), halv=Math.random()<.5, ny = halv ? '1:20 000' : '1:5 000', ans = halv ? a/2 : 2*a;
    return numQ({ prompt:`Avståndet mellan skolan och badhuset är ${a} cm på en karta i skala 1:10 000. Hur många cm blir samma avstånd på en karta i skala ${ny}?`, answer:ans,
      hints:[`Blir kartan i skala ${ny} mer eller mindre förminskad än den i 1:10 000?`, halv ? '1:20 000 är förminskad dubbelt så mycket. Sträckan blir hälften så lång.' : '1:5 000 är förminskad hälften så mycket. Sträckan blir dubbelt så lång.'],
      solution: halv ? `I 1:20 000 är kartan dubbelt så förminskad. ${a} / 2 = ${ans} cm.` : `I 1:5 000 är kartan hälften så förminskad. ${a} · 2 = ${ans} cm.`,
      wrongs:[[halv ? 2*a : a/2,'Det gick åt fel håll. Blir sträckan längre eller kortare på den nya kartan?']] }); },
  liam(){ const n=pick(NAMN), a=rnd(3,9), ans=a*10;
    return numQ({ instr:UTAN_ENHET, prompt:`${n} mäter ${a} cm på en karta i skala 1:1 000 och säger att det är ${numSp(a*1000)} m i verkligheten. Hur många meter är det egentligen?`, answer:ans,
      hints:[`Är 1 000 cm samma sak som 1 000 m? Vad har ${n} glömt?`,`${a} cm på kartan är ${numSp(a*1000)} cm i verkligheten. Byt till meter: dela med 100.`],
      solution:`${a} · 1 000 = ${numSp(a*1000)} cm. ${numSp(a*1000)} cm = ${ans} m. ${n} glömde att byta från cm till m.`,
      wrongs:[[a*1000,`Det är svaret som ${n} gav. Är det centimeter eller meter?`]] }); }
};

omrade({
  arskurs:5, amne:'matematik', omrade:'geometri', namn:'Geometri',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak5-enheter-for-massa-och-volym', spar:1, uppgift:M.kgTillHg },
    { del:'matematik-ak5-area-formel', spar:1, uppgift:A.rektCm },
    { del:'matematik-ak5-triangelns-area', spar:1, uppgift:T.halvRekt },
    { del:'matematik-ak5-konstruera-figurer', spar:2, uppgift:K.omkretsLikbent },
    { del:'matematik-ak5-kroppar-och-utvikningar', spar:2, uppgift:U.saknas },
    { del:'matematik-ak5-skala', spar:3, uppgift:S.myran },
    { del:'matematik-ak5-enheter-for-massa-och-volym', spar:3, uppgift:M.vemHarRatt },
    { del:'matematik-ak5-triangelns-area', spar:3, uppgift:T.hojdUtanfor }
  ],
  delar:{
    'matematik-ak5-enheter-for-massa-och-volym':{
      titel:'Enheter för massa och volym',
      forklaring:[
        '[[massa]] är hur mycket något väger. Den mäts i g, hg, kg och ton. 1 ton = 1 000 kg, 1 kg = 10 hg och 1 hg = 100 g.',
        '[[volym]] är hur mycket något rymmer. Den mäts i ml, cl, dl och l. Här är varje steg tio gånger större: 1 l = 10 dl, 1 dl = 10 cl och 1 cl = 10 ml.',
        'Tänk dig enheterna som en [[trappa]]. Ett steg ner: gånger. Ett steg upp: dela med. Titta på hur stort varje steg är.',
        'Välj enhet efter hur stor saken är. Ett gem väger några gram. En lastbil väger flera ton.'
      ],
      exempel:{ titel:'Exempel: 3 kg = ? hg och 40 ml = ? cl', steg:['Från kg till hg är ett steg ner. Steget är gånger 10.','3 · 10 = 30. Alltså är 3 kg = 30 hg.','Från ml till cl är ett steg upp. Då delar du med 10.','40 / 10 = 4. Alltså är 40 ml = 4 cl.'] },
      ord:{
        'massa':'Hur mycket något väger. Mäts i g, hg, kg och ton.',
        'volym':'Hur mycket något rymmer. Mäts i ml, cl, dl och l.',
        'trappa':'Enheterna i ordning från störst till minst. Ett steg ner betyder gånger, ett steg upp betyder dela med.'
      },
      antal:8,
      spar:{
        1:[M.kgTillHg, M.hgTillG, M.dlCl, M.valjEnhet],
        2:[M.gTillHg, M.ton, M.volymByt, M.jamfor],
        3:[M.sammansatt, M.bron, M.vemHarRatt, M.glas]
      }
    },
    'matematik-ak5-area-formel':{
      titel:'Area med formel',
      forklaring:[
        '[[area]] är hur stor ytan inuti en figur är. Den mäts i rutor eller i till exempel cm² och m².',
        'En [[formel]] är ett kort sätt att skriva hur man räknar. Rektangelns area är längd · bredd.',
        'En triangel är hälften av en rektangel med samma bas och höjd. Därför är triangelns area bas · höjd / 2.',
        'Om en figur är sammansatt kan du dela den i rektanglar och trianglar och lägga ihop delarna.'
      ],
      exempel:{ titel:'Exempel: en rektangel och en triangel', steg:['En rektangel är 6 cm lång och 4 cm bred.','Arean är 6 · 4 = 24 cm².','En triangel har basen 6 cm och höjden 4 cm.','Den är hälften av rektangeln: 6 · 4 / 2 = 12 cm².'] },
      ord:{
        'area':'Hur stor ytan inuti en figur är.',
        'formel':'Ett kort sätt att skriva hur man räknar, till exempel längd · bredd.'
      },
      antal:8,
      spar:{
        1:[A.rektRutor, A.rektCm, A.triRutor, A.valjFormel],
        2:[A.rum, A.triCm, A.kvadrat, A.lform],
        3:[A.triMedArea, A.saknadSida, A.saknadHojd, A.hus]
      }
    },
    'matematik-ak5-triangelns-area':{
      titel:'Triangelns area',
      forklaring:[
        'Varje triangel är hälften av en rektangel med samma [[bas]] och [[höjd]]. Därför är arean bas · höjd / 2.',
        'Basen är sidan som triangeln står på. Höjden går rakt upp från basen till det motsatta hörnet. Den står [[vinkelrätt]] mot basen.',
        'Höjden är oftast inte en av sidorna. Den ritas ofta streckad. Ibland hamnar den utanför triangeln. Då förlänger man basen.'
      ],
      exempel:{ titel:'Exempel: basen 8 cm och höjden 5 cm', steg:['Rita en rektangel runt triangeln. Den är 8 · 5 = 40 cm².','Triangeln är hälften av rektangeln.','40 / 2 = 20. Triangelns area är 20 cm².'] },
      ord:{
        'bas':'Sidan som triangeln står på.',
        'höjd':'Avståndet rakt upp från basen till det motsatta hörnet.',
        'vinkelrätt':'Rakt, så att det blir en rät vinkel, som hörnet på ett papper.'
      },
      antal:8,
      spar:{
        1:[T.halvRekt, T.vimpel, T.vilkenHojd, T.varfor2],
        2:[T.snedSida, T.rutnatSned, T.segel, T.jamforTva],
        3:[T.hojdUtanfor, T.annanBas, T.noahFel, T.annanArea]
      },
      skriv:{
        uppgift:'En kompis undrar varför man delar med 2 när man räknar ut arean av en triangel. Skriv och förklara. Använd gärna ett exempel med tal.',
        checklista:['Har du skrivit att triangeln är hälften av en rektangel?','Har du skrivit att rektangeln har samma bas och höjd som triangeln?','Har du gett ett exempel med tal?','Har du skrivit hela meningar, så att kompisen förstår?'],
        exempel:'Du kan börja så här: ”Om du ritar en rektangel runt triangeln …”',
        modell:{
          1:'Rita en rektangel runt triangeln. Rektangeln har samma bas och höjd. Triangeln är hälften av rektangeln. Om basen är 6 cm och höjden 4 cm, är rektangeln 6 · 4 = 24 cm². Triangeln är 24 / 2 = 12 cm².',
          2:'Bas · höjd ger arean av en rektangel med samma bas och höjd som triangeln. Triangeln fyller precis hälften av den rektangeln. Därför delar man med 2. Till exempel: basen 8 cm och höjden 5 cm ger rektangeln 40 cm², och triangeln blir 40 / 2 = 20 cm².',
          3:'Bas · höjd är arean av en rektangel som har samma bas och höjd som triangeln. Om man klipper bort triangeln, kan bitarna som blir kvar läggas ihop till en lika stor triangel. Triangeln är alltså hälften av rektangeln, och därför delar man med 2. Det gäller alla trianglar, även när höjden hamnar utanför. Till exempel ger basen 10 cm och höjden 3 cm arean 10 · 3 / 2 = 15 cm².'
        }
      }
    },
    'matematik-ak5-konstruera-figurer':{
      titel:'Konstruera figurer med linjal och passare',
      forklaring:[
        'Att [[konstruera]] betyder att rita exakt med verktyg, inte på ögonmått.',
        'En [[passare]] ritar alla punkter som ligger lika långt från spetsen. Det avståndet är [[radien]]. [[diametern]] går tvärs över cirkeln och är två radier.',
        'Med passaren kan du kopiera en sträcka och hitta hörnet i en triangel där två [[bågar]] möts.',
        'I en [[liksidig triangel]] är alla tre sidor lika långa. I en [[likbent triangel]] är två sidor lika långa.'
      ],
      exempel:{ titel:'Exempel: en liksidig triangel med sidan 5 cm', steg:['Rita sträckan AB, 5 cm, med linjalen.','Ställ passaren på 5 cm. Sätt spetsen i A och rita en båge.','Sätt spetsen i B och rita en båge till. Där bågarna möts är C.','Dra linjer från A och B till C. Alla sidor är 5 cm.'] },
      ord:{
        'konstruera':'Rita exakt med linjal och passare.',
        'passare':'Ett verktyg med en spets och en penna. Det ritar cirklar och bågar.',
        'radien':'Avståndet från mittpunkten ut till cirkeln.',
        'diametern':'Sträckan tvärs över cirkeln, genom mittpunkten. Den är två radier lång.',
        'bågar':'Bitar av cirklar.',
        'liksidig triangel':'En triangel där alla tre sidor är lika långa.',
        'likbent triangel':'En triangel där två sidor är lika långa.'
      },
      antal:8,
      spar:{
        1:[K.diameter, K.radie, K.passare, K.liksidig],
        2:[K.likbent, K.dubbla, K.omkretsLikbent, K.vilkaRadier],
        3:[K.garDet, K.sexhorning, K.langsta, K.elias]
      }
    },
    'matematik-ak5-kroppar-och-utvikningar':{
      titel:'Kroppar och utvikningar',
      forklaring:[
        'En [[kropp]] är en figur i tre dimensioner, till exempel en kub, ett rätblock, ett prisma, en pyramid eller en cylinder.',
        'En kropp har [[ytor]], [[kanter]] och [[hörn]].',
        'En [[utvikning]] är alla kroppens ytor utlagda platt. De sitter ihop längs kanterna.',
        'Utvikningen har lika många ytor med samma former som kroppen. När du viker ska varje yta hamna på sin plats, utan att två ytor hamnar på varandra.'
      ],
      exempel:{ titel:'Exempel: en pyramid med en kvadrat som botten', steg:['Pyramiden har en kvadrat som botten och fyra trianglar som sidor.','Utvikningen har alltså en kvadrat och fyra trianglar.','Trianglarna sitter på kvadratens fyra sidor.','När du viker upp trianglarna möts de i spetsen.'] },
      ord:{
        'kropp':'En figur i tre dimensioner, som en låda eller en boll.',
        'ytor':'De platta eller buktiga sidorna på en kropp.',
        'kanter':'Linjerna där två ytor möts.',
        'hörn':'Punkterna där kanterna möts.',
        'utvikning':'Kroppens ytor utlagda platt, så att man kan vika ihop dem till kroppen.'
      },
      antal:8,
      spar:{
        1:[U.antalYtor, U.vilkenKropp, U.horn, U.former],
        2:[U.blirKub, U.kanter, U.saknas, U.kroppFranText],
        3:[U.motsatt, U.pyramidPrisma, U.vilkenBlirKub, U.helaYtan]
      }
    },
    'matematik-ak5-skala':{
      titel:'Förstora och förminska',
      forklaring:[
        '[[skala]] visar hur mycket mindre eller större en bild är än verkligheten.',
        '1:100 betyder att 1 cm på ritningen är 100 cm i verkligheten. Det är en [[förminskning]].',
        '2:1 betyder att bilden är dubbelt så stor som verkligheten. Det är en [[förstoring]].',
        'Talet till vänster gäller bilden. Talet till höger gäller verkligheten.'
      ],
      exempel:{ titel:'Exempel: en ritning i skala 1:100', steg:['Ett rum är 6 cm långt på ritningen.','1 cm på ritningen är 100 cm = 1 m i verkligheten.','6 cm på ritningen är 6 · 100 = 600 cm.','Rummet är 6 m långt i verkligheten.'] },
      ord:{
        'skala':'Hur mycket större eller mindre bilden är än verkligheten, till exempel 1:100.',
        'förminskning':'Bilden är mindre än verkligheten, till exempel en karta.',
        'förstoring':'Bilden är större än verkligheten, till exempel en bild av en myra.'
      },
      antal:8,
      spar:{
        1:[S.ritning100, S.forstora2, S.forstoringEller, S.forstora3],
        2:[S.karta1000, S.forminska, S.vilkenSkala, S.rumArea],
        3:[S.myran, S.areaForstoring, S.tvaKartor, S.liam]
      }
    }
  }
});

})();
/* === SLUT: geometri === */
/* === SLUT: geometri === */

/* === OMRÅDE: sannolikhet-och-statistik === */
/* === OMRÅDE: sannolikhet-och-statistik (matematik åk 5) === */
/* Gånger skrivs · och delat skrivs / (åk 4–6). Bråk skrivs utan mellanrum, till exempel 1/4. */
(function(){

/* ---------- Gemensamma hjälpfunktioner ---------- */
const NAMN = ['Amira','Elias','Noah','Sara','Liam','Hiba','Omar','Maja','Leo','Selma','Yusuf','Alva'];
const summa = a => a.reduce((s, v) => s + v, 0);
const sortera = a => a.slice().sort((x, y) => x - y);
const median = a => { const s = sortera(a), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n/2 - 1] + s[n/2]) / 2; };
const plusList = a => a.join(' + ');
/* Singular eller plural: pl(1, 'gång', 'gånger') -> 1 gång */
const pl = (n, en, fler) => `${n} ${n === 1 ? en : fler}`;
/* n slumptal mellan lo och hi vars summa går jämnt upp med n (medelvärdet blir ett heltal) */
function jamntMedel(n, lo, hi){ let a; do { a = Array.from({length:n}, () => rnd(lo, hi)); } while (summa(a) % n); return a; }
/* Antal gånger varje ord finns i en lista */
function rakna(lista, alt){ return alt.map(x => lista.filter(y => y === x).length); }

/* Tabell som bild. kol: rubriker. rader: listor med text eller {streck:n}. */
function streckSvg(n, x, y){
  let t = '', px = x;
  for (let g = 0; g < Math.floor(n / 5); g++) {
    for (let i = 0; i < 4; i++) t += `<line x1="${px + i*6}" y1="${y}" x2="${px + i*6}" y2="${y + 18}" stroke="currentColor" stroke-width="2"/>`;
    t += `<line x1="${px - 3}" y1="${y + 16}" x2="${px + 21}" y2="${y + 2}" stroke="currentColor" stroke-width="2"/>`;
    px += 32;
  }
  for (let i = 0; i < n % 5; i++) t += `<line x1="${px + i*6}" y1="${y}" x2="${px + i*6}" y2="${y + 18}" stroke="currentColor" stroke-width="2"/>`;
  return t;
}
function tabell(kol, rader, label){
  const H = 30, h = H * (rader.length + 1) + 4, mitt = 150;
  let t = `<rect x="2" y="2" width="296" height="${h - 4}" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
  t += `<line x1="${mitt}" y1="2" x2="${mitt}" y2="${h - 2}" stroke="currentColor" stroke-width="1.5"/>`;
  t += `<text x="10" y="22" font-weight="bold">${esc(kol[0])}</text><text x="${mitt + 10}" y="22" font-weight="bold">${esc(kol[1])}</text>`;
  rader.forEach((r, i) => {
    const y = 2 + H * (i + 1);
    t += `<line x1="2" y1="${y}" x2="298" y2="${y}" stroke="currentColor" stroke-width="1"/>`;
    t += `<text x="10" y="${y + 20}">${esc(r[0])}</text>`;
    t += typeof r[1] === 'object' ? streckSvg(r[1].streck, mitt + 14, y + 6) : `<text x="${mitt + 10}" y="${y + 20}">${esc(r[1])}</text>`;
  });
  return `<svg viewBox="0 0 300 ${h}" role="img" aria-label="${esc(label)}">${t}</svg>`;
}
const streckLabel = (rader) => 'En tabell med streck. ' + rader.map(r => `${r[0]}: ${r[1].streck} streck`).join(', ') + '.';
const frekvLabel = (rader) => 'En frekvenstabell. ' + rader.map(r => `${r[0]}: ${r[1]}`).join(', ') + '.';

/* Klosstorn som bild */
function tornSvg(v){
  const B = 16, x0 = 40, gap = 50, top = Math.max(...v);
  let t = `<line x1="20" y1="${20 + top*B}" x2="${x0 + gap*v.length}" y2="${20 + top*B}" stroke="currentColor" stroke-width="2"/>`;
  v.forEach((n, i) => { for (let k = 0; k < n; k++) t += `<rect x="${x0 + i*gap}" y="${20 + (top - k - 1)*B}" width="${B*2}" height="${B - 2}" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
    t += `<text x="${x0 + i*gap + B}" y="${20 + top*B + 18}" text-anchor="middle">${n}</text>`; });
  return `<svg viewBox="0 0 ${x0 + gap*v.length + 10} ${top*B + 46}" role="img" aria-label="Klosstorn. Tornen har ${andList(v.map(n => pl(n, 'kloss', 'klossar')))}">${t}</svg>`;
}

/* Linjediagram. xs: etiketter. serier: [{v:[...], streckad:bool}]. */
function linjeSvg({xs, ymax, ystep, etikettVar, serier, enhet, beskr}){
  const X0 = 50, X1 = 285, Y0 = 22, Y1 = 166, xp = i => X0 + 10 + i * (X1 - X0 - 20) / (xs.length - 1), yp = v => Y1 - v / ymax * (Y1 - Y0);
  let t = '';
  for (let v = 0; v <= ymax; v += ystep) {
    const lbl = v % etikettVar === 0;
    t += `<line x1="${X0}" y1="${yp(v)}" x2="${X1}" y2="${yp(v)}" stroke="currentColor" stroke-width="${lbl ? 0.8 : 0.5}" stroke-opacity="${lbl ? 0.45 : 0.25}"/>`;
    if (lbl) t += `<text x="${X0 - 6}" y="${yp(v) + 5}" text-anchor="end">${numSp(v)}</text>`;
  }
  t += `<line x1="${X0}" y1="${Y0 - 6}" x2="${X0}" y2="${Y1}" stroke="currentColor" stroke-width="2"/><line x1="${X0}" y1="${Y1}" x2="${X1}" y2="${Y1}" stroke="currentColor" stroke-width="2"/>`;
  xs.forEach((x, i) => { t += `<text x="${xp(i)}" y="${Y1 + 20}" text-anchor="middle">${esc(x)}</text>`; });
  t += `<text x="4" y="12">${esc(enhet)}</text>`;
  serier.forEach(s => {
    t += `<polyline points="${s.v.map((v, i) => `${xp(i)},${yp(v)}`).join(' ')}" fill="none" stroke="currentColor" stroke-width="2.5"${s.streckad ? ' stroke-dasharray="7 5"' : ''}/>`;
    s.v.forEach((v, i) => { t += s.streckad ? `<rect x="${xp(i) - 4}" y="${yp(v) - 4}" width="8" height="8" style="fill:var(--n-terracotta-soft)" stroke="currentColor"/>` : `<circle cx="${xp(i)}" cy="${yp(v)}" r="4.5" fill="currentColor"/>`; });
  });
  return `<svg viewBox="0 0 300 196" role="img" aria-label="${esc(beskr)}">${t}</svg>`;
}

/* Cirkeldiagram. delar: [{namn, n}] där n är antal delar av U lika stora delar. */
function cirkelSvg(delar, U, beskr, tickar=false){
  const cx = 150, cy = 100, R = 68, P = a => [cx + R*Math.cos(a), cy + R*Math.sin(a)];
  let t = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="currentColor" stroke-width="2.5"/>`, a = -Math.PI / 2;
  if (tickar) for (let k = 0; k < U; k++) { const b = -Math.PI/2 + k*2*Math.PI/U; t += `<line x1="${cx + (R-7)*Math.cos(b)}" y1="${cy + (R-7)*Math.sin(b)}" x2="${cx + R*Math.cos(b)}" y2="${cy + R*Math.sin(b)}" stroke="currentColor" stroke-width="1.5"/>`; }
  delar.forEach(d => {
    const [x, y] = P(a);
    t += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="currentColor" stroke-width="2"/>`;
    const m = a + d.n / U * Math.PI;
    const lx = cx + (R + 9) * Math.cos(m), ly = cy + (R + 9) * Math.sin(m) + 5 + (Math.sin(m) > 0.9 ? 8 : 0) - (Math.sin(m) < -0.9 ? 4 : 0);
    const anchor = Math.cos(m) > 0.15 ? 'start' : Math.cos(m) < -0.15 ? 'end' : 'middle';
    t += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${anchor}">${esc(d.namn)}</text>`;
    a += d.n / U * 2 * Math.PI;
  });
  return `<svg viewBox="0 0 300 200" role="img" aria-label="${esc(beskr)}">${t}</svg>`;
}
const BRAKORD = { '1/2':'halva cirkeln', '1/4':'en fjärdedel', '1/8':'en åttondel', '1/3':'en tredjedel', '1/6':'en sjättedel' };
const cirkelBeskr = (titel, delar, U, tickar) => `Cirkeldiagram: ${titel}. ${tickar ? `Streck runt kanten delar cirkeln i ${U} lika delar. ` : ''}` +
  delar.map(d => `${d.namn} ${tickar ? `täcker ${d.n} av de ${U} delarna` : 'är ' + (BRAKORD[fracStr(d.n, U)] || fracStr(d.n, U))}`).join(', ') + '.';

/* Träddiagram där bara första grenen är ifylld */
function tradSvg(forsta, andra){
  const n = forsta.length, h = 60 * n + 20, ys = forsta.map((_, i) => 40 + i * 60);
  let t = `<circle cx="16" cy="${h/2}" r="4" fill="currentColor"/>`;
  forsta.forEach((f, i) => {
    t += `<line x1="18" y1="${h/2}" x2="90" y2="${ys[i]}" stroke="currentColor" stroke-width="2"/><text x="96" y="${ys[i] + 5}">${esc(f)}</text>`;
  });
  andra.forEach((b, j) => {
    const y = ys[0] - 22 + j * (44 / Math.max(1, andra.length - 1));
    t += `<line x1="170" y1="${ys[0]}" x2="210" y2="${y}" stroke="currentColor" stroke-width="2"/><text x="216" y="${y + 5}">${esc(b)}</text>`;
  });
  for (let i = 1; i < n; i++) t += `<text x="180" y="${ys[i] + 5}">…</text>`;
  return `<svg viewBox="0 0 300 ${h}" role="img" aria-label="Ett träddiagram. Första grenen, ${esc(forsta[0])}, delar sig i ${esc(andList(andra))}. Grenarna för ${esc(andList(forsta.slice(1)))} är inte ritade än.">${t}</svg>`;
}

/* ---------- Del 1: Gör en enkät (matematik-ak5-gor-en-enkat) ---------- */
const TEMAN = [
  { syfte:'vilken frukt klassen vill ha till fruktstunden', fraga:'Vilken frukt tycker du bäst om?', alt:['äpple','banan','päron','apelsin'], vag:'Vad äter du?', annat:'annan frukt' },
  { syfte:'vilken plats på skolgården klassen tycker bäst om', fraga:'Vilken plats på skolgården tycker du bäst om?', alt:['gungorna','fotbollsplanen','klätterställningen','sandlådan'], vag:'Är du ute på rasten?', annat:'annan plats' },
  { syfte:'vilket spel klassen vill spela på fredag', fraga:'Vilket spel vill du spela på fredag?', alt:['schack','memory','kortspel','frågesport'], vag:'Gillar du spel?', annat:'annat spel' },
  { syfte:'vilken sorts bok klassen helst läser', fraga:'Vilken sorts bok läser du helst?', alt:['serier','faktaböcker','äventyr','dikter'], vag:'Läser du?', annat:'annan sorts bok' }
];
const rutor = a => a.map(x => `☐ ${x}`).join('  ');

const E = {
  /* Spår 1 */
  streckRakna(){ const T = pick(TEMAN), alt = T.alt.slice(0, 3), f = alt.map(() => rnd(2, 12)), i = rnd(0, 2), n = f[i];
    const rader = alt.map((a, k) => [a, {streck:f[k]}]);
    return numQ({ prompt:`Klassen har svarat på frågan ”${T.fraga}”. Hur många valde ${alt[i]}?`, answer:n,
      figure:tabell(['Svarsalternativ','Streck'], rader, streckLabel(rader)),
      hints:['Hur många streck finns det i en hel grupp med ett snett streck?', 'En hel grupp är 5 streck. Räkna grupperna först, och sedan de streck som är kvar.'],
      solution:`Vid ${alt[i]} finns ${Math.floor(n/5)} hel${Math.floor(n/5) === 1 ? '' : 'a'} grupp${Math.floor(n/5) === 1 ? '' : 'er'} och ${n % 5} streck till. ${Math.floor(n/5) ? `${Math.floor(n/5)} · 5 + ${n % 5} = ${n}.` : `Det blir ${n}.`} Frekvensen är ${n}.`,
      wrongs: n >= 5 ? [[n - Math.floor(n/5), 'Det sneda strecket räknas också. Hur många streck är en hel grupp?']] : [] }); },
  tillsammans(){ const T = pick(TEMAN), k = rnd(3, 4), alt = T.alt.slice(0, k), f = alt.map(() => rnd(1, 9)), s = summa(f);
    const rader = [...alt.map((a, j) => [a, String(f[j])]), ['Tillsammans', '?']];
    return numQ({ prompt:`Här är svaren på frågan ”${T.fraga}” i en frekvenstabell. Hur många svarade tillsammans?`, answer:s,
      figure:tabell(['Svarsalternativ','Frekvens'], rader, frekvLabel(rader)),
      hints:['Frekvensen är hur många som valde varje svar. Vad gör du med alla frekvenserna?', `Lägg ihop dem: ${plusList(f)}.`],
      solution:`${plusList(f)} = ${s}. Tillsammans svarade ${s}.`,
      wrongs:[[k, 'Det är antalet svarsalternativ. Hur många svarade, om du lägger ihop frekvenserna?']] }); },
  flest(){ const T = pick(TEMAN), alt = T.alt.slice(0, 3); let lista, c;
    do { lista = Array.from({length:10}, () => pick(alt)); c = rakna(lista, alt); } while (c.filter(x => x === Math.max(...c)).length > 1);
    const top = alt[c.indexOf(Math.max(...c))];
    return choiceQ({ instr:'Välj det svar som fick flest röster.', prompt:`Tio elever svarade på frågan ”${T.fraga}”. Svaren blev: ${lista.join(', ')}. Vilket svarsalternativ fick flest svar?`, options:alt, answer:top,
      hints:['Hur kan du hålla ordning på svaren när du räknar?', 'Gör ett streck för varje svar vid rätt svarsalternativ. Räkna sedan strecken.'],
      solution:`Räkna svaren: ${alt.map((a, j) => `${a} ${c[j]}`).join(', ')}. Flest valde ${top}.`,
      diagnose: () => 'Inte riktigt. Räkna en gång till med streck. Vilket alternativ har flest streck?' }); },
  tydligast(){ const T = pick(TEMAN);
    const vag = `${T.vag}`, saknas = `${T.fraga} ${rutor(T.alt.slice(0, 2))}`, bra = `${T.fraga} Kryssa i en ruta. ${rutor([...T.alt, T.annat])}`;
    return choiceQ({ instr:'Välj den fråga som är tydligast.', prompt:`Klassen vill ta reda på ${T.syfte}. Vilken enkätfråga är tydligast?`, options:[vag, saknas, bra], answer:bra,
      hints:['Kan alla som svarar hitta ett svar som passar dem?', 'En bra fråga är tydlig, har svarsalternativ för alla och säger hur många rutor man kryssar i.'],
      solution:`”${T.fraga}” med alla svarsalternativ och ”${T.annat}” är bäst. Alla kan svara, och svaren går att räkna. ”${T.vag}” ger svar som inte går att räkna, och frågan med bara två svarsalternativ saknar alternativ för många.`,
      diagnose: () => 'Titta på svarsalternativen. Finns det en ruta för alla, även för den som tycker något annat?' }); },

  /* Spår 2 */
  raknaLista(){ const T = pick(TEMAN), k = rnd(3, 4), alt = T.alt.slice(0, k), lista = Array.from({length:14}, () => pick(alt)), i = rnd(0, k - 1), n = rakna(lista, alt)[i];
    if (n === 0) return E.raknaLista();
    return numQ({ prompt:`14 elever svarade på frågan ”${T.fraga}”. Svaren blev: ${lista.join(', ')}. Hur många valde ${alt[i]}?`, answer:n,
      hints:[`Hur kan du se till att du inte räknar något svar två gånger?`, `Gå igenom listan från början. Gör ett streck varje gång du ser ${alt[i]}.`],
      solution:`${cap(alt[i])} står ${pl(n, 'gång', 'gånger')} i listan. Frekvensen för ${alt[i]} är ${n}.`,
      wrongs:[[14, `14 är alla svar tillsammans. Hur många av dem är ${alt[i]}?`]] }); },
  saknas(){ const T = pick(TEMAN), alt = T.alt.slice(0, 4), f = alt.map(() => rnd(2, 10)), i = rnd(0, 3), tot = summa(f), ovr = tot - f[i];
    const rader = [...alt.map((a, j) => [a, j === i ? '?' : String(f[j])]), ['Tillsammans', String(tot)]];
    return numQ({ prompt:`I tabellen saknas en frekvens. Hur många valde ${alt[i]}?`, answer:f[i],
      figure:tabell(['Svarsalternativ','Frekvens'], rader, frekvLabel(rader)),
      hints:['Hur många svarade de andra tillsammans?', `De andra är ${plusList(f.filter((_, j) => j !== i))} = ${ovr}. Hur många fattas upp till ${tot}?`],
      solution:`De andra svarade ${ovr} tillsammans. ${tot} − ${ovr} = ${f[i]}. Så många valde ${alt[i]}.`,
      wrongs:[[ovr, `Det är de andra tillsammans. Hur många fattas upp till ${tot}?`],[tot, 'Det är alla tillsammans. Hur många av dem valde det som saknas?']] }); },
  vadArFel(){ const FEL = { over:'Svarsalternativen går in i varandra.', saknas:'Ett svarsalternativ saknas, till exempel ”annat”.', tva:'Det är två frågor i en.', styr:'Frågan styr vad man ska svara.' };
    const mallar = [
      ['over', `Hur många minuter tar det att gå till skolan? ${rutor(['0–10','10–20','20–30','mer än 30'])}`],
      ['over', `Hur många timmar läser du i veckan? ${rutor(['0–2','2–4','4–6','mer än 6'])}`],
      ['saknas', `Hur kommer du till skolan? ${rutor(['går','cyklar'])}`],
      ['saknas', `Vilket husdjur skulle du vilja ha? ${rutor(['hund','katt'])}`],
      ['tva', `Tycker du om att rita och spela fotboll? ${rutor(['ja','nej'])}`],
      ['tva', `Gillar du att läsa och att sjunga? ${rutor(['ja','nej'])}`],
      ['styr', `Alla vet att brännboll är roligast. Vill du spela brännboll? ${rutor(['ja','nej'])}`],
      ['styr', `Visst är simning den bästa idrotten? ${rutor(['ja','nej'])}`]
    ];
    const [typ, fraga] = pick(mallar), HINT = { over:'Finns det något svar som passar i två rutor?', saknas:'Kan alla hitta en ruta som passar dem?', tva:'Vad ska den svara som gillar det ena men inte det andra?', styr:'Låter frågan som om ett svar är det rätta?' };
    return choiceQ({ instr:'Välj det som är fel med frågan.', prompt:`Vad är fel med den här enkätfrågan? ${fraga}`, options:Object.values(FEL), answer:FEL[typ],
      hints:['Läs frågan som om du skulle svara. Var tvekar du?', HINT[typ]],
      solution:`${FEL[typ]} ${typ === 'over' ? 'Den som svarar precis på gränsen kan kryssa i två rutor.' : typ === 'saknas' ? 'Den som gör på något annat sätt har ingen ruta att kryssa i.' : typ === 'tva' ? 'Den som gillar bara det ena vet inte vad den ska svara.' : 'Frågan säger vad som är bäst innan man har svarat. Då blir svaren inte ärliga.'}`,
      diagnose: () => 'Inte riktigt. Läs frågan igen och tänk dig att du ska svara. Vad blir krångligt?' }); },
  flerAn(){ const T = pick(TEMAN), alt = T.alt.slice(0, 3); let f; do { f = alt.map(() => rnd(2, 14)); } while (new Set(f).size < 3);
    const ix = f.indexOf(Math.max(...f)), iy = f.indexOf(Math.min(...f)), d = f[ix] - f[iy];
    const rader = alt.map((a, k) => [a, {streck:f[k]}]);
    return numQ({ prompt:`Svaren på frågan ”${T.fraga}” är sammanställda med streck. Hur många fler valde ${alt[ix]} än ${alt[iy]}?`, answer:d,
      figure:tabell(['Svarsalternativ','Streck'], rader, streckLabel(rader)),
      hints:['Vad är frekvensen för de två alternativen? Vad betyder ”fler än”?', `${cap(alt[ix])} har ${f[ix]} och ${alt[iy]} har ${f[iy]}. Räkna skillnaden.`],
      solution:`${cap(alt[ix])}: ${f[ix]}. ${cap(alt[iy])}: ${f[iy]}. ${f[ix]} − ${f[iy]} = ${d}.`,
      wrongs:[[f[ix], `Det är antalet för ${alt[ix]}. Hur många fler är det än ${alt[iy]}?`],[f[ix] + f[iy], 'Du lade ihop. ”Fler än” betyder skillnaden. Hur räknar du ut den?']] }); },

  /* Spår 3 */
  urval(){ const mallar = [
      ['vilken idrott eleverna på hela skolan tycker bäst om', 'de elever som går på fotbollsträningen', 'Fotbollsspelare väljer nog oftare fotboll'],
      ['hur ofta eleverna på hela skolan läser böcker', 'de elever som sitter i skolbiblioteket på rasten', 'De som är i biblioteket läser nog oftare än andra'],
      ['vilken mat eleverna på hela skolan tycker bäst om', 'de elever som står först i kön till tacos', 'De som står i kön till tacos tycker nog om tacos'],
      ['hur eleverna på hela skolan kommer till skolan', 'de elever som har parkerat en cykel i cykelstället', 'De som har en cykel i stället har ju cyklat']
    ];
    const [syfte, vem, varfor] = pick(mallar), ratt = 'Urvalet passar inte frågan. Svaren gäller inte hela skolan.';
    return choiceQ({ instr:'Välj det bästa svaret.', prompt:`Klass 5B vill ta reda på ${syfte}. De frågar bara ${vem}. Vad är problemet?`, options:[ratt, 'Det blir för många svarsalternativ.', 'Det är inget problem. Svaren gäller hela skolan.'], answer:ratt,
      hints:['Vilka svarar, och liknar de alla elever på skolan?', `${varfor}. Vad betyder det för resultatet?`],
      solution:`${varfor}. [Urvalet] är de som svarar. Om man vill veta något om hela skolan måste urvalet vara elever från hela skolan.`.replace(/\[|\]/g, ''),
      diagnose: () => 'Tänk på vilka som svarar. Tycker de som alla andra på skolan?' }); },
  kontroll(){ const T = pick(TEMAN), alt = T.alt.slice(0, 4), f = alt.map(() => rnd(3, 9)), s = summa(f), miss = rnd(1, 4), N = s + miss, namn = pick(NAMN);
    const rader = alt.map((a, j) => [a, String(f[j])]);
    return numQ({ prompt:`${namn} samlade in ${N} lappar med svar på frågan ”${T.fraga}”. Hen gjorde den här tabellen. Hur många lappar har ${namn} glömt att räkna?`, answer:miss,
      figure:tabell(['Svarsalternativ','Frekvens'], rader, frekvLabel(rader)),
      hints:['Hur kan du kontrollera att alla lappar finns med i tabellen?', `Lägg ihop frekvenserna: ${plusList(f)}. Jämför med ${N}.`],
      solution:`${plusList(f)} = ${s}. Det kom in ${N} lappar. ${N} − ${s} = ${miss}. ${miss === 1 ? 'En lapp saknas' : `${miss} lappar saknas`} i tabellen.`,
      wrongs:[[s, `Det är summan i tabellen. Hur många fattas upp till ${N}?`]] }); },
  gransen(){ const over = Math.random() < 0.5, namn = pick(NAMN), alt = ['0–2','2–4','4–6'];
    const k = over ? pick([2, 4]) : pick([7, 8, 9]);
    const A = 'Hen kan kryssa i två rutor.', B = 'Hen kan inte kryssa i någon ruta.', C = 'Det blir inget problem.', ratt = over ? A : B;
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`En enkät frågar: ”Hur många timmar läser du i veckan?” Svarsalternativen är ${rutor(alt)}. ${namn} läser ${k} timmar i veckan. Vad händer när ${namn} ska svara?`, options:[A, B, C], answer:ratt,
      hints:[`Leta efter ${k} i varje ruta. I hur många rutor passar det?`, over ? `${k} finns både i ${k === 2 ? '0–2 och 2–4' : '2–4 och 4–6'}.` : `Den största rutan slutar på 6. Var passar ${k}?`],
      solution: over ? `${k} timmar passar i två rutor. Svarsalternativen går in i varandra. Bättre är till exempel 0–2, 3–4, 5–6 och ”mer än 6”.` : `${k} timmar passar inte i någon ruta. Ett svarsalternativ saknas, till exempel ”mer än 6”.`,
      diagnose: () => `Titta på varje ruta en i taget. Finns ${k} med där?` }); },
  slutsats(){ const T = pick(TEMAN), t = rnd(6, 8), ov = [rnd(3, t - 1), rnd(3, t - 1), rnd(3, t - 1)], f = shuffle([t, ...ov]), alt = T.alt, N = summa(f), top = alt[f.indexOf(t)];
    const rader = [...alt.map((a, j) => [a, String(f[j])]), ['Tillsammans', String(N)]];
    const ratt = `Flest i klassen valde ${top}.`;
    return choiceQ({ instr:'Välj den mening som stämmer med enkäten.', prompt:`Klass 5A svarade på frågan ”${T.fraga}”. Vilken slutsats kan klassen dra?`, options:[ratt, `Alla elever på skolan tycker bäst om ${top}.`, `Mer än hälften av klassen valde ${top}.`], answer:ratt,
      figure:tabell(['Svarsalternativ','Frekvens'], rader, frekvLabel(rader)),
      hints:['Vilka har svarat på enkäten, och hur många är hälften av dem?', `Hälften av ${N} är ${fmt(N / 2)}. ${cap(top)} fick ${t}.`],
      solution:`${cap(top)} fick ${t} svar, flest av alla. Men ${t} är mindre än hälften av ${N}. Och bara klass 5A har svarat, så enkäten säger inget säkert om hela skolan.`,
      diagnose: () => 'Kontrollera två saker: vilka som har svarat, och om talet verkligen är mer än hälften.' }); }
};

/* ---------- Del 2: Vad är typiskt? (matematik-ak5-medelvarde-median) ---------- */
const SAMMANHANG = [
  ['mål i fem matcher', 'mål', 'matcher'], ['lånade böcker fem dagar', 'böcker', 'dagar'], ['fåglar vid fågelbordet fem morgnar', 'fåglar', 'morgnar'], ['bullar som bakades fem dagar', 'bullar', 'dagar']
];
const M = {
  /* Spår 1 */
  torn(){ const k = rnd(3, 4), v = jamntMedel(k, 1, 8), s = summa(v), m = s / k;
    if (new Set(v).size === 1) return M.torn();
    return numQ({ prompt:`Här är ${k} torn. Flytta klossar i tanken tills alla torn är lika höga. Hur många klossar blir det i varje torn? Det är medelvärdet.`, answer:m,
      figure:tornSvg(v),
      hints:['Hur många klossar finns det tillsammans?', `${plusList(v)} = ${s} klossar. Dela dem lika på ${k} torn: ${s} / ${k}.`],
      solution:`Alla klossar: ${plusList(v)} = ${s}. ${s} / ${k} = ${m}. Medelvärdet är ${m}.`,
      wrongs:[[s, `Det är alla klossar tillsammans. Hur många torn ska dela på dem?`]] }); },
  median5(){ let v; do { v = Array.from({length:5}, () => rnd(1, 12)); } while (v[2] === median(v));
    const s = sortera(v), md = median(v);
    return numQ({ prompt:`Talen är ${v.join(', ')}. Vad är medianen?`, answer:md,
      hints:['Vad måste du göra med talen innan du letar efter mitten?', `Skriv talen i ordning: ${s.join(', ')}. Vilket tal står i mitten?`],
      solution:`I ordning: ${s.join(', ')}. Talet i mitten är ${md}. Medianen är ${md}.`,
      wrongs:[[v[2], 'Det är talet i mitten av listan som den står nu. Vad gör du med talen först?']] }); },
  typvarde(){ const t = rnd(2, 9), ov = shuffle([1,2,3,4,5,6,7,8,9,10,11,12].filter(x => x !== t)).slice(0, 4), v = shuffle([t, t, t, ...ov]);
    return numQ({ prompt:`${pick(NAMN)} räknade hur många sidor hen läste sju kvällar: ${v.join(', ')}. Vad är typvärdet?`, answer:t,
      hints:['Typvärdet är det tal som finns flest gånger. Vilket tal ser du mer än en gång?', `Räkna hur många gånger varje tal finns. Ett tal finns tre gånger.`],
      solution:`${t} finns tre gånger. Inget annat tal finns mer än en gång. Typvärdet är ${t}.`,
      wrongs:[[Math.max(...v), 'Det är det största talet. Vilket tal finns flest gånger?'],[median(v), 'Det är medianen, talet i mitten. Vilket tal finns flest gånger?']] }); },
  medel(){ const [txt, enh] = pick(SAMMANHANG), k = 5, v = jamntMedel(k, 1, 10), s = summa(v), m = s / k;
    return numQ({ prompt:`Antal ${txt}: ${v.join(', ')}. Vad är medelvärdet?`, answer:m,
      hints:['Hur räknar du ut medelvärdet? Börja med att lägga ihop.', `${plusList(v)} = ${s}. Dela sedan med antalet tal, ${k}.`],
      solution:`${plusList(v)} = ${s}. ${s} / ${k} = ${m}. Medelvärdet är ${m} ${enh}.`,
      wrongs:[[s, `Det är summan. Vad ska summan delas med?`],[median(v), 'Det är medianen. Medelvärdet får du om du lägger ihop och delar.']] }); },

  /* Spår 2 */
  medelStor(){ const k = pick([5, 6]), v = jamntMedel(k, 8, 30), s = summa(v), m = s / k, dag = k === 5 ? 'fem' : 'sex';
    return numQ({ prompt:`Skolbiblioteket lånade ut så här många böcker ${dag} dagar: ${v.join(', ')}. Hur många böcker lånades i medeltal per dag?`, answer:m,
      hints:['Vad är summan av alla dagar?', `${plusList(v)} = ${s}. Dela med ${k}.`],
      solution:`${plusList(v)} = ${s}. ${s} / ${k} = ${m} böcker per dag.`,
      wrongs:[[s, 'Det är alla böcker tillsammans. Hur många dagar ska de delas på?'],[s / (k - 1), `Hur många dagar är det? Räkna talen en gång till.`]] }); },
  medianJamn(){ let v; do { v = Array.from({length:6}, () => rnd(2, 20)); } while (new Set(v).size < 6);
    const s = sortera(v), md = median(v);
    return numQ({ prompt:`${pick(NAMN)} mätte hur många minuter det tog att gå hem sex dagar: ${v.join(', ')}. Vad är medianen?`, answer:md,
      hints:['När det finns ett jämnt antal tal står två tal i mitten. Vad gör du då?', `I ordning: ${s.join(', ')}. De två i mitten är ${s[2]} och ${s[3]}. Vilket tal ligger mitt emellan dem?`],
      solution:`I ordning: ${s.join(', ')}. Mitt emellan ${s[2]} och ${s[3]} ligger (${s[2]} + ${s[3]}) / 2 = ${fmt(md)}. Medianen är ${fmt(md)}.`,
      wrongs:[[s[2], 'Det är ett av de två talen i mitten. Vilket tal ligger mitt emellan dem?'],[s[3], 'Det är ett av de två talen i mitten. Vilket tal ligger mitt emellan dem?'],[s[2] + s[3], 'Du lade ihop de två mittersta. Vad ska du dela med?']] }); },
  skillnad(){ let v; do { v = jamntMedel(5, 1, 20); } while (summa(v) / 5 === median(v));
    const m = summa(v) / 5, md = median(v), d = Math.abs(m - md);
    return numQ({ prompt:`Talen är ${v.join(', ')}. Räkna ut medelvärdet och medianen. Hur stor är skillnaden mellan dem?`, answer:d,
      hints:['Ta ett mått i taget. Vad är medelvärdet?', `Medelvärdet: ${summa(v)} / 5 = ${m}. Medianen: ordna talen, ${sortera(v).join(', ')}. Räkna sedan skillnaden.`],
      solution:`Medelvärde: ${plusList(v)} = ${summa(v)}, och ${summa(v)} / 5 = ${m}. Median: ${sortera(v).join(', ')} ger ${md}. Skillnaden är ${Math.max(m, md)} − ${Math.min(m, md)} = ${d}.`,
      wrongs:[[m, 'Det är medelvärdet. Hur stor är skillnaden till medianen?'],[md, 'Det är medianen. Hur stor är skillnaden till medelvärdet?']] }); },
  lagesmatt(){ let v, t; do { t = rnd(3, 9); v = shuffle([t, t, ...Array.from({length:5}, () => rnd(1, 15))]); } while (summa(v) % 7 || rakna(v, [...new Set(v)]).filter(c => c >= Math.max(...rakna(v, [...new Set(v)]))).length > 1 || v.filter(x => x === t).length !== Math.max(...rakna(v, [...new Set(v)])));
    const vilket = pick(['medelvärdet', 'medianen', 'typvärdet']), m = summa(v) / 7, md = median(v), ans = vilket === 'medelvärdet' ? m : vilket === 'medianen' ? md : t;
    const H = { 'medelvärdet':`Lägg ihop alla sju talen och dela med 7.`, 'medianen':`Skriv talen i ordning: ${sortera(v).join(', ')}. Ta talet i mitten.`, 'typvärdet':'Vilket tal finns flest gånger?' };
    const S = { 'medelvärdet':`${plusList(v)} = ${summa(v)}. ${summa(v)} / 7 = ${m}.`, 'medianen':`I ordning: ${sortera(v).join(', ')}. Talet i mitten är ${md}.`, 'typvärdet':`${t} finns flest gånger.` };
    const w = [[m, 'Det är medelvärdet. Vilket mått frågar uppgiften efter?'],[md, 'Det är medianen. Vilket mått frågar uppgiften efter?'],[t, 'Det är typvärdet. Vilket mått frågar uppgiften efter?']].filter(x => x[0] !== ans && x[0] !== (ans === m ? -1 : m) || true).filter(x => !near(x[0], ans));
    return numQ({ prompt:`Sju lag fick dessa poäng i en frågesport: ${v.join(', ')}. Vad är ${vilket}?`, answer:ans,
      hints:[`Vad betyder ${vilket}?`, H[vilket]],
      solution:`${S[vilket]} ${cap(vilket)} är ${ans}.`, wrongs:w }); },

  /* Spår 3 */
  tabort(){ let a, e; do { a = Array.from({length:4}, () => rnd(3, 9)); } while (summa(a) % 4);
    do { e = rnd(25, 45); } while ((summa(a) + e) % 5);
    const v = shuffle([...a, e]), m5 = (summa(a) + e) / 5, m4 = summa(a) / 4, d = m5 - m4;
    return numQ({ prompt:`Fem grupper plockade kottar: ${v.join(', ')}. Hur mycket mindre blir medelvärdet om ni tar bort gruppen som plockade ${e}?`, answer:d,
      hints:['Räkna medelvärdet två gånger: med alla fem grupper och utan den som plockade flest.', `Med alla: ${summa(a) + e} / 5 = ${m5}. Utan ${e}: ${summa(a)} / 4. Hur stor är skillnaden?`],
      solution:`Med alla fem: ${plusList(v)} = ${summa(a) + e}, och ${summa(a) + e} / 5 = ${m5}. Utan ${e}: ${plusList(a)} = ${summa(a)}, och ${summa(a)} / 4 = ${m4}. Skillnaden är ${m5} − ${m4} = ${d}. Ett enda värde som ligger långt från de andra drar upp medelvärdet mycket.`,
      wrongs:[[m4, 'Det är det nya medelvärdet. Hur mycket mindre är det än det förra?'],[m5, 'Det är medelvärdet med alla fem. Hur stort blir det utan den största gruppen?']] }); },
  saknat(){ let m, a, x; do { m = rnd(5, 12); a = [rnd(2, 15), rnd(2, 15), rnd(2, 15)]; x = 4*m - summa(a); } while (x < 1 || x > 20 || a.includes(x));
    return numQ({ prompt:`Fyra tal har medelvärdet ${m}. Tre av talen är ${andList(a.map(String))}. Vilket är det fjärde talet?`, answer:x,
      hints:['Om medelvärdet är ' + m + ' och det är fyra tal, vad blir summan av alla fyra?', `Summan är 4 · ${m} = ${4*m}. De tre talen är tillsammans ${summa(a)}. Hur mycket fattas?`],
      solution:`Summan av alla fyra är 4 · ${m} = ${4*m}. ${plusList(a)} = ${summa(a)}. ${4*m} − ${summa(a)} = ${x}. Kontroll: (${plusList([...a, x])}) / 4 = ${m}.`,
      wrongs:[[m, 'Det är medelvärdet. Vilket tal behövs för att alla fyra ska få medelvärdet ' + m + '?'],[4*m, 'Det är summan av alla fyra. Hur mycket är redan med i de tre talen?']] }); },
  skapaData(){ const t = rnd(2, 5), m = t + rnd(2, 4), a = m + rnd(1, 3), b = a + rnd(1, 3);
    const ratt = [t, t, m, a, b], fel1 = [t, m, m, a, b], c = m + rnd(1, 2), fel2 = [t, t, c, c + 1, b + 1];
    const visa = x => shuffle(x).join(', ');
    const [o1, o2, o3] = [visa(ratt), visa(fel1), visa(fel2)];
    return choiceQ({ instr:'Välj den datamängd som stämmer.', prompt:`Vilken datamängd har medianen ${m} och typvärdet ${t}?`, options:[o1, o2, o3], answer:o1,
      hints:['Kontrollera ett mått i taget. Vilket tal finns flest gånger i varje datamängd?', `Ordna talen i varje datamängd. Står ${m} i mitten, och finns ${t} flest gånger?`],
      solution:`${o1} blir i ordning ${ratt.join(', ')}. Talet i mitten är ${m}, och ${t} finns två gånger. I ${o2} är typvärdet ${m}. I ${o3} är medianen ${c + 1 === c ? c : sortera(fel2)[2]}.`,
      diagnose: () => 'Ordna talen i den datamängd du valde. Vad står i mitten, och vilket tal finns flest gånger?' }); },
  hittaFelet(){ const n = pick([5, 7]); let v; do { v = Array.from({length:n}, () => rnd(1, 20)); } while (v[(n - 1) / 2] === median(v));
    const noah = v[(n - 1) / 2], md = median(v), namn = pick(NAMN);
    return numQ({ prompt:`${namn} säger att medianen av ${v.join(', ')} är ${noah}, eftersom ${noah} står i mitten. Vad är rätt median?`, answer:md,
      hints:[`Vad har ${namn} glömt att göra innan hen tog talet i mitten?`, `Ordna talen: ${sortera(v).join(', ')}.`],
      solution:`I ordning: ${sortera(v).join(', ')}. Talet i mitten är ${md}. ${namn} tog mitten innan talen stod i ordning.`,
      wrongs:[[noah, `Det är ${namn}s svar. Vad måste man göra med talen först?`]] }); }
};

/* ---------- Del 3: Vilket lägesmått passar? (matematik-ak5-vilket-lagesmatt-passar) ---------- */
const ORDDATA = [
  ['Vilket djur ville flest rita på bildlektionen?', ['räv','uggla','häst','katt']],
  ['Vilken frukt valde flest i 5C:s enkät?', ['päron','äpple','banan','kiwi']],
  ['Vilken färg har flest cyklar i cykelstället?', ['blå','röd','svart','grön']],
  ['Vilken sport valde flest på idrottsdagen?', ['fotboll','simning','dans','innebandy']]
];
const MATT = ['typvärde', 'median', 'medelvärde'];
function extremData(){ let v; do { v = Array.from({length:4}, () => rnd(3, 9)); } while (new Set(v).size < 3); const e = rnd(30, 45); const all = shuffle([...v, e]); return { v:all, e }; }

const V = {
  /* Spår 1 */
  ordData(){ const [fraga, alt] = pick(ORDDATA), lista = shuffle([alt[0], alt[0], alt[0], alt[1], alt[1], alt[2], alt[3]]);
    return choiceQ({ instr:'Välj det lägesmått som går att använda.', prompt:`${fraga} Svaren: ${lista.join(', ')}. Vilket lägesmått kan du använda?`, options:MATT, answer:'typvärde',
      hints:['Är datan tal eller ord?', 'Ord kan du inte lägga ihop eller ställa i storleksordning. Men du kan se vilket ord som finns flest gånger.'],
      solution:`Datan är ord. Då går bara typvärdet, det som finns flest gånger. Typvärdet är ${alt[0]}.`,
      diagnose: () => 'Kan du lägga ihop ord, eller ställa dem i ordning efter storlek? Vilket mått går då?' }); },
  delaLika(){ const k = 3, v = jamntMedel(k, 6, 18), s = summa(v), m = s / k;
    if (new Set(v).size === 1) return V.delaLika();
    return numQ({ prompt:`Tre korgar med kastanjer ska få lika många. Nu finns det ${andList(v.map(String))} kastanjer i korgarna. Hur många blir det i varje korg?`, answer:m,
      hints:['Vilket lägesmått visar vad det blir om alla får lika?', `Medelvärdet. Lägg ihop: ${plusList(v)} = ${s}. Dela med 3.`],
      solution:`Vi vill dela lika, så medelvärdet passar. ${plusList(v)} = ${s}. ${s} / 3 = ${m} kastanjer i varje korg.`,
      wrongs:[[s, 'Det är alla kastanjer. Hur många korgar ska de delas på?'],[median(v), 'Det är medianen. Vilket mått visar vad det blir om alla får lika?']] }); },
  extremVal(){ const { v, e } = extremData();
    return choiceQ({ instr:'Välj det lägesmått som passar bäst.', prompt:`Antal fåglar vid fågelbordet fem morgnar: ${v.join(', ')}. En morgon kom en stor flock. Vilket lägesmått beskriver bäst en vanlig morgon?`, options:['median','medelvärde','typvärde'], answer:'median',
      hints:[`Ligger något värde långt från de andra?`, `${e} ligger långt från de andra. Det drar upp medelvärdet. Vilket mått bryr sig inte om hur stort det största talet är?`],
      solution:`${e} ligger långt från de andra och drar upp medelvärdet. Medianen, ${median(v)}, beskriver bäst en vanlig morgon.`,
      diagnose: () => `Räkna ut medelvärdet och jämför med de flesta morgnarna. Passar det en vanlig morgon?` }); },
  medianExtrem(){ const { v, e } = extremData(), md = median(v), m = summa(v) / 5;
    return numQ({ prompt:`Fem påhittade tåg var så här många minuter sena: ${v.join(', ')}. Ett tåg var mycket sent, så medianen passar bäst. Vad är medianen?`, answer:md,
      hints:['Vad gör du med talen först när du letar efter medianen?', `I ordning: ${sortera(v).join(', ')}. Vilket tal står i mitten?`],
      solution:`I ordning: ${sortera(v).join(', ')}. Medianen är ${md}. ${e} ligger långt från de andra, men det ändrar inte vilket tal som står i mitten.`,
      wrongs:[[m, 'Det är medelvärdet. Hur hittar du talet i mitten?'],[v[2], 'Det är talet i mitten innan talen står i ordning. Vad gör du först?']] }); },

  /* Spår 2 */
  situation(){ const mallar = [
      ['En bilfirma vill veta hur många personer som oftast sitter i en bil. Sex bilar: 1, 2, 1, 1, 4, 1.', 'typvärde', 'Frågan gäller vad som är vanligast. Då passar typvärdet: 1 person.'],
      ['Fyra grupper plockade blåbär och ska dela lika: 9, 5, 8 och 2 dl.', 'medelvärde', 'Vi vill dela lika. Då passar medelvärdet: 24 / 4 = 6 dl per grupp.'],
      ['Hur många minuter tog en vanlig resa till lägret? Fem bussar: 40, 45, 38, 42 och 120 minuter. En buss fick punktering.', 'median', 'Ett värde, 120, ligger långt från de andra. Då passar medianen: 42 minuter.'],
      ['Vilken skostorlek ska affären köpa flest av? Tio kunder: 37, 38, 38, 39, 38, 40, 36, 38, 39, 41.', 'typvärde', 'Affären vill veta vilken storlek som är vanligast. Då passar typvärdet: 38.'],
      ['Tre klasser ska dela alla pantburkar lika: 30, 42 och 36 burkar.', 'medelvärde', 'Vi vill dela lika. Då passar medelvärdet: 108 / 3 = 36 burkar.'],
      ['Hur många besökare har museet en vanlig dag? Fem dagar: 40, 45, 38, 42 och 300. En dag var det gratis inträde.', 'median', 'Ett värde, 300, ligger långt från de andra. Då passar medianen: 42 besökare.']
    ];
    const [txt, ratt, why] = pick(mallar);
    return choiceQ({ instr:'Välj det lägesmått som passar bäst.', prompt:`${txt} Vilket lägesmått passar bäst?`, options:MATT, answer:ratt,
      hints:['Vad vill man veta: det vanligaste, vad det blir om man delar lika, eller vad som är typiskt när ett värde sticker ut?', 'Ställ tre frågor: Är frågan om det vanligaste? Vill vi dela lika? Ligger ett värde långt från de andra?'],
      solution:why, diagnose: () => 'Läs frågan i uppgiften igen. Vad vill man ta reda på?' }); },
  allaLika(){ const m = rnd(4, 12), d = rnd(1, 3), v = shuffle([m, m, m, m - d, m + d]);
    const A = 'Alla tre blir lika.', B = 'Medelvärdet blir störst.', C = 'Typvärdet blir minst.';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Data: ${v.join(', ')}. Räkna ut medelvärdet, medianen och typvärdet. Vad märker du?`, options:[A, B, C], answer:A,
      hints:['Räkna ut ett mått i taget. Vilket tal finns flest gånger?', `I ordning: ${sortera(v).join(', ')}. Summan är ${summa(v)}.`],
      solution:`Typvärdet är ${m}. Medianen är ${m}. Medelvärdet är ${summa(v)} / 5 = ${m}. Alla tre blir lika. Då spelar valet av mått ingen roll.`,
      diagnose: () => 'Räkna ut alla tre måtten och skriv upp dem bredvid varandra.' }); },
  motbevisa(){ const [fraga, alt] = pick(ORDDATA), namn = pick(NAMN), x = rnd(9, 15) * 3;
    const ratt = `Favoritfärger: ${pick(['blå, röd, blå, gul', 'grön, blå, grön, röd', 'röd, röd, svart, blå'])}`;
    return choiceQ({ instr:'Välj det exempel som visar att påståendet inte stämmer.', prompt:`${namn} säger: ”Medelvärdet passar alltid bäst.” Vilket exempel visar att ${namn} har fel?`, options:[ratt, `Dela ${x} äpplen lika i 3 korgar.`, `Poäng i tre matcher: 5, 6, 7.`], answer:ratt,
      hints:['I vilket exempel går det inte ens att räkna ut ett medelvärde?', 'Kan man lägga ihop färger?'],
      solution:`Färger är ord. Ord kan man inte lägga ihop, så det finns inget medelvärde. Där passar bara typvärdet. När man delar äpplen lika passar medelvärdet bra, och i 5, 6, 7 blir alla mått lika.`,
      diagnose: () => 'Försök räkna ut medelvärdet i exemplet du valde. Går det? Passar det?' }); },
  fragaBestammer(){ const { v, e } = extremData(), m = summa(v) / 5, md = median(v);
    if (!Number.isInteger(m)) return V.fragaBestammer();
    const dela = Math.random() < 0.5;
    return numQ({ prompt:`Fem grupper hittade så här många kottar: ${v.join(', ')}. ${dela ? 'Hur många kottar får varje grupp om alla kottar delas lika?' : 'Hur många kottar hittade en vanlig grupp?'}`, answer: dela ? m : md,
      hints:[dela ? 'Vilket lägesmått visar vad det blir om alla får lika?' : `${e} ligger långt från de andra. Vilket mått beskriver då bäst en vanlig grupp?`, dela ? `Medelvärdet: ${plusList(v)} = ${summa(v)}. Dela med 5.` : `Medianen: ordna talen, ${sortera(v).join(', ')}.`],
      solution: dela ? `Dela lika betyder medelvärde. ${summa(v)} / 5 = ${m} kottar per grupp.` : `${e} drar upp medelvärdet, så medianen passar. I ordning: ${sortera(v).join(', ')}. Medianen är ${md}.`,
      wrongs: dela ? [[md, 'Det är medianen. Vilket mått visar vad det blir om alla delar lika?']] : [[m, `Det är medelvärdet. ${e} drar upp det. Vilket mått passar bättre för en vanlig grupp?`]] }); },

  /* Spår 3 */
  vemBeskriver(){ let v, e; do { v = Array.from({length:6}, () => rnd(34, 44)); e = rnd(140, 180); } while ((summa(v) + e) % 7 || new Set(v).size < 6);
    const all = shuffle([...v, e]), m = (summa(v) + e) / 7, md = median(all);
    return numQ({ prompt:`Sju påhittade klasser samlade pantburkar: ${all.join(', ')}. Ali säger: ”En typisk klass samlade ${m}.” Vilket tal beskriver bättre vad en typisk klass samlade?`, answer:md,
      hints:[`Hur fick Ali ${m}? Ligger det nära vad de flesta klasser samlade?`, `Ali räknade medelvärdet. ${e} drar upp det. Ordna talen och ta talet i mitten.`],
      solution:`Ali räknade medelvärdet: ${summa(all)} / 7 = ${m}. Men sex av sju klasser samlade under ${Math.max(...v) + 1}. ${e} drar upp medelvärdet. Medianen beskriver bättre: i ordning ${sortera(all).join(', ')}, och talet i mitten är ${md}.`,
      wrongs:[[m, `Det är Alis tal, medelvärdet. Samlade en typisk klass verkligen så många?`]] }); },
  ordIOrdning(){ const mallar = [
      ['Sju elever smakade en ny soppa', ['inte god','okej','god','mycket god']],
      ['Sju elever sa hur trötta de var efter loppet', ['inte trött','lite trött','trött','mycket trött']],
      ['Sju elever sa hur roligt de tyckte att utflykten var', ['tråkig','okej','rolig','jätterolig']]
    ];
    const [txt, sk] = pick(mallar), lista = shuffle([sk[0], sk[1], sk[1], sk[2], sk[2], sk[2], sk[3]]);
    const ratt = 'Typvärde och median, men inte medelvärde.';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${txt}: ${lista.join(', ')}. Vilka lägesmått går att använda?`, options:[ratt, 'Bara typvärde.', 'Alla tre lägesmåtten.'], answer:ratt,
      hints:['Svaren är ord, men går de att ställa i en ordning?', `Orden går från ”${sk[0]}” till ”${sk[3]}”. Kan du hitta mitten? Kan du lägga ihop ord?`],
      solution:`Orden har en ordning: ${sk.join(', ')}. Därför kan man hitta mitten, medianen, och det vanligaste, typvärdet. Båda blir ”${sk[2]}”. Men ord kan man inte lägga ihop, så medelvärdet går inte.`,
      diagnose: () => 'Prova att ställa svaren i ordning. Går det? Och går det att lägga ihop dem?' }); },
  andrasInte(){ let v; do { v = Array.from({length:5}, () => rnd(3, 12)); } while (new Set(v).size < 5);
    const s = sortera(v), stor = s[4], ny = stor + rnd(20, 40), byt = v.map(x => x === stor ? ny : x);
    return choiceQ({ instr:'Välj det lägesmått som inte ändras.', prompt:`Data: ${v.join(', ')}. Talet ${stor} ändras till ${ny}. Vilket lägesmått ändras inte?`, options:['median','medelvärde','typvärde finns inte här'].slice(0, 2).concat('båda ändras'), answer:'median',
      hints:['Vad händer med summan när ett tal blir mycket större?', `Ordna talen före och efter: ${s.join(', ')} och ${sortera(byt).join(', ')}. Vilket tal står i mitten?`],
      solution:`Medianen är ${s[2]} både före och efter, eftersom talet i mitten inte ändras. Medelvärdet ändras, eftersom summan blir ${ny - stor} större. Därför är medianen bra när ett värde ligger långt från de andra.`,
      diagnose: () => 'Räkna ut både medianen och medelvärdet före och efter ändringen. Vilket blev samma?' }); },
  anvandeMatt(){ let v, t; do { t = rnd(4, 9); v = shuffle([t, t, t, rnd(1, 15), rnd(1, 15), rnd(1, 15), rnd(1, 15)]); } while (summa(v) % 7 || summa(v) / 7 === t || median(v) === t || median(v) === summa(v) / 7 || rakna(v, [...new Set(v)]).filter(c => c >= 3).length > 1);
    const m = summa(v) / 7, md = median(v), namn = pick(NAMN), vilket = pick(['medelvärde', 'median', 'typvärde']), tal = { 'medelvärde':m, 'median':md, 'typvärde':t }[vilket];
    return choiceQ({ instr:'Välj det lägesmått som användes.', prompt:`Sju lag fick dessa poäng: ${v.join(', ')}. ${namn} säger: ”Ett typiskt lag fick ${tal} poäng.” Vilket lägesmått har ${namn} använt?`, options:MATT, answer:vilket,
      hints:['Räkna ut alla tre lägesmåtten. Vilket blir ' + tal + '?', `Summan är ${summa(v)}. I ordning: ${sortera(v).join(', ')}.`],
      solution:`Medelvärde: ${summa(v)} / 7 = ${m}. Median: ${md}. Typvärde: ${t}. ${namn} har använt ${vilket === 'median' ? 'medianen' : vilket === 'typvärde' ? 'typvärdet' : 'medelvärdet'}.`,
      diagnose: () => 'Räkna ut alla tre måtten och jämför med talet i uppgiften.' }); }
};

/* ---------- Del 4: Linjediagram (matematik-ak5-linjediagram) ---------- */
const VECKOR = ['v. 1','v. 2','v. 3','v. 4','v. 5','v. 6'];
const KLOCKA = ['kl. 8','kl. 10','kl. 12','kl. 14','kl. 16'];
const MANAD = ['maj','juni','juli','aug','sep'];
const kortTill = { 'v.':'vecka', 'kl.':'klockan', 'aug':'augusti', 'sep':'september' };
const xText = x => x.replace(/^v\. /, 'vecka ').replace(/^aug$/, 'augusti').replace(/^sep$/, 'september');
function vardeLista(xs, v){ return xs.map((x, i) => `${xText(x)}: ${v[i]}`).join(', '); }
/* Upp och sedan ner (vattendjup), multipler av 5 */
function uppNer(n){ let v; do { const top = rnd(1, n - 2); v = []; let cur = rnd(1, 3) * 5; for (let i = 0; i < n; i++) { v.push(cur); cur += (i < top ? 1 : -1) * rnd(1, 3) * 5; } } while (v.some(x => x < 5 || x > 40)); return v; }
function istapp(){ let v; do { v = [rnd(5, 7) * 5]; for (let i = 1; i < 5; i++) v.push(v[i - 1] - rnd(0, 2) * 5); } while (v[4] < 5 || v[0] === v[4]); return v; }

const L = {
  /* Spår 1 */
  lasAv(){ const vatten = Math.random() < 0.5, xs = vatten ? VECKOR.slice(0, 5) : KLOCKA, v = vatten ? uppNer(5) : istapp(), i = rnd(0, 4);
    const beskr = vatten ? `Linjediagram: vattendjupet i en bäck i cm, vecka 1 till 5. Den lodräta axeln går från 0 till 40 med steg om 5. Punkterna: ${vardeLista(xs, v)} cm.` : `Linjediagram: istappens längd i cm en solig dag, klockan 8 till 16. Den lodräta axeln går från 0 till 40 med steg om 5. Punkterna: ${vardeLista(xs, v)} cm.`;
    const w = [i > 0 ? [v[i - 1], `Det är värdet vid ${xText(xs[i - 1])}. Gå rakt upp från ${xText(xs[i])}.`] : null, i < 4 ? [v[i + 1], `Det är värdet vid ${xText(xs[i + 1])}. Gå rakt upp från ${xText(xs[i])}.`] : null].filter(Boolean);
    return numQ({ prompt: vatten ? `Diagrammet visar hur djupt vattnet i bäcken var. Hur djupt var det ${xText(xs[i])}? Svara i cm.` : `Diagrammet visar hur lång istappen var. Hur lång var den ${xText(xs[i])}? Svara i cm.`, answer:v[i],
      figure:linjeSvg({ xs, ymax:40, ystep:5, etikettVar:10, serier:[{v}], enhet:'cm', beskr }),
      hints:[`Var på den vågräta axeln står ${xText(xs[i])}?`, `Gå rakt upp från ${xText(xs[i])} till punkten. Gå sedan rakt åt vänster till den lodräta axeln och läs av. Varje linje är 5 cm.`],
      solution:`Punkten vid ${xText(xs[i])} ligger vid ${v[i]} cm.`, wrongs:w }); },
  hogst(){ const xs = VECKOR.slice(0, 5); let v; do { v = uppNer(5); } while (v.filter(x => x === Math.max(...v)).length > 1);
    const im = v.indexOf(Math.max(...v)), andra = shuffle([0,1,2,3,4].filter(i => i !== im)).slice(0, 2), opts = [im, ...andra].map(i => xText(xs[i]));
    return choiceQ({ instr:'Välj rätt vecka.', prompt:'Diagrammet visar vattendjupet i en bäck varje måndag. Vilken vecka var vattnet djupast?', options:opts, answer:xText(xs[im]),
      figure:linjeSvg({ xs, ymax:40, ystep:5, etikettVar:10, serier:[{v}], enhet:'cm', beskr:`Linjediagram: vattendjupet i en bäck i cm, vecka 1 till 5. Punkterna: ${vardeLista(xs, v)} cm.` }),
      hints:['Djupast betyder mest vatten. Var i diagrammet syns det?', 'Leta efter den punkt som ligger högst upp.'],
      solution:`Den högsta punkten är ${xText(xs[im])}, ${v[im]} cm. Då var vattnet djupast.`,
      diagnose: () => 'Titta efter den punkt som ligger högst. Vilken vecka står under den?' }); },
  okning(){ const xs = ['dag 0','dag 2','dag 4','dag 6','dag 8']; let v = [0]; for (let i = 1; i < 5; i++) v.push(v[i - 1] + rnd(1, 4) * 2);
    if (v[4] > 32) return L.okning();
    const i = rnd(1, 3), d = v[i + 1] - v[i];
    return numQ({ prompt:`Diagrammet visar hur hög en bönplanta var. Hur många cm växte den mellan ${xs[i]} och ${xs[i + 1]}?`, answer:d,
      figure:linjeSvg({ xs:xs.map(x => x.replace('dag ', '')), ymax:32, ystep:2, etikettVar:8, serier:[{v}], enhet:'cm', beskr:`Linjediagram: bönplantans höjd i cm. Den vågräta axeln visar dag 0, 2, 4, 6 och 8. Den lodräta axeln går från 0 till 32 med steg om 2. Punkterna: ${xs.map((x, k) => `${x}: ${v[k]}`).join(', ')} cm.` }),
      hints:[`Hur hög var plantan ${xs[i]}, och hur hög var den ${xs[i + 1]}?`, `Läs av båda punkterna. Varje linje är 2 cm. Räkna sedan skillnaden.`],
      solution:`${cap(xs[i])}: ${v[i]} cm. ${cap(xs[i + 1])}: ${v[i + 1]} cm. ${v[i + 1]} − ${v[i]} = ${d} cm.`,
      wrongs:[[v[i + 1], `Det är hur hög plantan var ${xs[i + 1]}. Hur mycket växte den sedan ${xs[i]}?`]] }); },
  okarMinskar(){ const v = uppNer(5), xs = VECKOR.slice(0, 5); let i; const par = [0,1,2,3]; i = pick(par);
    const svar = v[i + 1] > v[i] ? 'Det ökar.' : v[i + 1] < v[i] ? 'Det minskar.' : 'Det är lika.';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Diagrammet visar vattendjupet i en bäck. Vad händer med vattendjupet mellan ${xText(xs[i])} och ${xText(xs[i + 1])}?`, options:['Det ökar.','Det minskar.','Det är lika.'], answer:svar,
      figure:linjeSvg({ xs, ymax:40, ystep:5, etikettVar:10, serier:[{v}], enhet:'cm', beskr:`Linjediagram: vattendjupet i en bäck i cm, vecka 1 till 5. Punkterna: ${vardeLista(xs, v)} cm.` }),
      hints:['Går linjen uppåt, nedåt eller rakt fram mellan de två punkterna?', 'Uppåt betyder att det ökar. Nedåt betyder att det minskar.'],
      solution:`${cap(xText(xs[i]))}: ${v[i]} cm. ${cap(xText(xs[i + 1]))}: ${v[i + 1]} cm. ${svar}`,
      diagnose: () => 'Följ linjen med fingret från vänster till höger. Går den uppåt eller nedåt?' }); },

  /* Spår 2 */
  lasAvHalv(){ let v; do { v = [rnd(1, 4)]; const top = rnd(1, 3); for (let i = 1; i < 5; i++) v.push(v[i - 1] + (i <= top ? rnd(1, 6) : -rnd(1, 6))); } while (v.some(x => x < 1 || x > 14));
    v = v.map(x => x * 50); const i = rnd(0, 4);
    return numQ({ prompt:`Diagrammet visar hur många som besökte en påhittad badplats varje månad. Hur många besökare kom i ${xText(MANAD[i])}?`, answer:v[i],
      figure:linjeSvg({ xs:MANAD, ymax:700, ystep:50, etikettVar:100, serier:[{v}], enhet:'besökare', beskr:`Linjediagram: besökare på en badplats. Den lodräta axeln går från 0 till 700 med steg om 100 och tunna linjer vid varje 50. Punkterna: ${vardeLista(MANAD, v)}.` }),
      hints:['Hur mycket är det mellan två tunna linjer?', 'Talen står vid var hundrade. Linjen mitt emellan är 50.'],
      solution:`Punkten för ${xText(MANAD[i])} ligger vid ${v[i]} besökare.`,
      wrongs:[[v[i] - 50, 'Kolla skalan igen. Hur mycket är varje tunn linje värd?'],[v[i] + 50, 'Kolla skalan igen. Hur mycket är varje tunn linje värd?']] }); },
  brantast(){ let v, d; do { v = [rnd(1, 3) * 5]; for (let i = 1; i < 5; i++) v.push(v[i - 1] + rnd(1, 4) * 5); d = v.slice(1).map((x, i) => x - v[i]); } while (v[4] > 45 || d.filter(x => x === Math.max(...d)).length > 1);
    const xs = ['vecka 1','vecka 2','vecka 3','vecka 4','vecka 5'], ib = d.indexOf(Math.max(...d));
    const lbl = i => `Mellan vecka ${i + 1} och vecka ${i + 2}`, opts = [ib, ...shuffle([0,1,2,3].filter(i => i !== ib)).slice(0, 2)].map(lbl);
    return choiceQ({ instr:'Välj rätt svar.', prompt:'Diagrammet visar hur hög en solros var. När växte solrosen mest?', options:opts, answer:lbl(ib),
      figure:linjeSvg({ xs:VECKOR.slice(0, 5), ymax:50, ystep:5, etikettVar:10, serier:[{v}], enhet:'cm', beskr:`Linjediagram: en solros höjd i cm, vecka 1 till 5. Punkterna: ${xs.map((x, k) => `${x}: ${v[k]}`).join(', ')} cm.` }),
      hints:['Hur syns det i diagrammet när något växer snabbt?', 'Där linjen är brantast har den växt mest. Du kan också räkna skillnaden mellan varje par av punkter.'],
      solution:`Skillnaderna är ${d.map((x, i) => `${x} cm (vecka ${i + 1}–${i + 2})`).join(', ')}. Störst är ${d[ib]} cm, ${lbl(ib).toLowerCase()}. Där är linjen brantast.`,
      diagnose: () => 'Räkna hur mycket den växte för varje vecka. Var blev det mest?' }); },
  skillnad(){ let v; do { v = [rnd(1, 4)]; const top = rnd(1, 3); for (let i = 1; i < 5; i++) v.push(v[i - 1] + (i <= top ? rnd(2, 6) : -rnd(2, 6))); } while (v.some(x => x < 1 || x > 14));
    v = v.map(x => x * 50); const im = v.indexOf(Math.max(...v)); let j; do { j = rnd(0, 4); } while (j === im);
    const d = v[im] - v[j];
    return numQ({ prompt:`Diagrammet visar besökare på en påhittad badplats. Hur många färre besökare kom i ${xText(MANAD[j])} än i ${xText(MANAD[im])}?`, answer:d,
      figure:linjeSvg({ xs:MANAD, ymax:700, ystep:50, etikettVar:100, serier:[{v}], enhet:'besökare', beskr:`Linjediagram: besökare på en badplats. Den lodräta axeln går från 0 till 700 med steg om 100 och tunna linjer vid varje 50. Punkterna: ${vardeLista(MANAD, v)}.` }),
      hints:['Läs av båda månaderna först. Vad betyder ”färre än”?', `${cap(xText(MANAD[im]))}: ${v[im]}. Läs av ${xText(MANAD[j])} och räkna skillnaden.`],
      solution:`${cap(xText(MANAD[im]))}: ${v[im]}. ${cap(xText(MANAD[j]))}: ${v[j]}. ${v[im]} − ${v[j]} = ${d} färre besökare.`,
      wrongs:[[v[j], `Det är antalet i ${xText(MANAD[j])}. Hur många färre än i ${xText(MANAD[im])} är det?`]] }); },
  linjeEllerStapel(){ const tid = ['en kattunges längd varje vecka','vattnet i en tunna varje dag','temperaturen ute varje timme','en solros höjd varje måndag','antal besökare på badplatsen varje månad'];
    const ej = ['klassens favoritglass','antal böcker i fyra bokhyllor','vilka husdjur eleverna har','favoritfrukter i 5B','hur eleverna kommer till skolan'];
    const ratt = pick(tid), [a, b] = shuffle(ej).slice(0, 2);
    return choiceQ({ instr:'Välj det som passar bäst i ett linjediagram.', prompt:'Vilken data passar bäst att visa i ett linjediagram?', options:[cap(ratt), cap(a), cap(b)], answer:cap(ratt),
      hints:['Ett linjediagram visar hur något förändras. Över vad?', 'Leta efter data som mäts flera gånger efter varandra, över tid.'],
      solution:`${cap(ratt)} mäts flera gånger efter varandra. Då kan punkterna bindas ihop i ordning och linjen visar förändringen. ${cap(a)} och ${b} har ingen ordning över tid. Där passar ett stapeldiagram bättre.`,
      diagnose: () => 'Går det att binda ihop punkterna i en ordning över tid i det du valde?' }); },

  /* Spår 3 */
  tvaLinjer(){ let a, b, d; do { a = [2]; b = [2]; for (let i = 1; i < 6; i++) { a.push(a[i - 1] + rnd(1, 3) * 2); b.push(b[i - 1] + rnd(0, 1) * 2); } d = a.map((x, i) => x - b[i]); } while (a[5] > 24 || d.filter(x => x === Math.max(...d)).length > 1);
    const xs = ['0','1','2','3','4','5'], im = d.indexOf(Math.max(...d));
    return numQ({ prompt:'Diagrammet visar två plantor: plantan i fönstret (heldragen linje, runda punkter) och plantan i hörnet (streckad linje, fyrkantiga punkter). Den vågräta axeln visar veckor. Hur stor var skillnaden i höjd när den var som störst? Svara i cm.', answer:d[im],
      figure:linjeSvg({ xs, ymax:24, ystep:2, etikettVar:4, serier:[{v:a},{v:b, streckad:true}], enhet:'cm', beskr:`Linjediagram med två linjer, vecka 0 till 5. Plantan i fönstret, heldragen linje: ${a.join(', ')} cm. Plantan i hörnet, streckad linje: ${b.join(', ')} cm.` }),
      hints:['Var är avståndet mellan linjerna störst?', 'Läs av båda plantorna vid varje vecka och räkna skillnaden. Varje linje i rutnätet är 2 cm.'],
      solution:`Skillnaderna vecka 0–5 är ${d.join(', ')} cm. Störst är ${d[im]} cm, vecka ${im}: ${a[im]} − ${b[im]} = ${d[im]}.`,
      wrongs:[[a[im], 'Det är höjden på plantan i fönstret. Hur stor är skillnaden till den andra plantan?']] }); },
  mellan(){ let v; do { v = [0]; for (let i = 1; i < 5; i++) v.push(v[i - 1] + rnd(1, 4) * 2); } while (v[4] > 32);
    const i = rnd(1, 3), mid = (v[i] + v[i + 1]) / 2, dag = 2 * i + 1;
    return numQ({ prompt:`Plantan mättes dag 0, 2, 4, 6 och 8. Ungefär hur hög var den dag ${dag}, om den växte jämnt mellan mätningarna?`, answer:mid,
      figure:linjeSvg({ xs:['0','2','4','6','8'], ymax:32, ystep:2, etikettVar:8, serier:[{v}], enhet:'cm', beskr:`Linjediagram: en plantas höjd i cm, mätt dag 0, 2, 4, 6 och 8. Punkterna: ${v.join(', ')} cm.` }),
      hints:[`Mellan vilka två mätningar ligger dag ${dag}?`, `Dag ${dag - 1}: ${v[i]} cm. Dag ${dag + 1}: ${v[i + 1]} cm. Dag ${dag} ligger mitt emellan. Vilket tal ligger mitt emellan?`],
      solution:`Dag ${dag} ligger mitt emellan dag ${dag - 1} (${v[i]} cm) och dag ${dag + 1} (${v[i + 1]} cm). Mitt emellan är (${v[i]} + ${v[i + 1]}) / 2 = ${mid} cm. Linjen mellan punkterna visar en uppskattning, eftersom ingen mätte just då.`,
      wrongs:[[v[i], `Det är höjden dag ${dag - 1}. Hur mycket hann den växa till dag ${dag}?`],[v[i + 1], `Det är höjden dag ${dag + 1}. Var låg den dag ${dag}?`]] }); },
  medelOkning(){ const n = pick([4, 5]), per = rnd(2, 5), start = rnd(1, 3) * 2; let v = [start];
    for (let i = 1; i < n; i++) v.push(v[i - 1] + rnd(per - 2 > 0 ? per - 2 : 1, per + 2));
    v.push(start + per * n); if (v[n] <= v[n - 1] || v[n] > 32) return L.medelOkning();
    const xs = Array.from({length:n + 1}, (_, i) => String(i)), tot = v[n] - v[0];
    return numQ({ prompt:`Diagrammet visar en plantas höjd vecka 0 till ${n}. Hur många cm växte den i genomsnitt per vecka?`, answer:per,
      figure:linjeSvg({ xs, ymax:32, ystep:2, etikettVar:8, serier:[{v}], enhet:'cm', beskr:`Linjediagram: en plantas höjd i cm vecka 0 till ${n}. Punkterna: ${v.join(', ')} cm.` }),
      hints:['Hur mycket växte plantan tillsammans från första till sista mätningen?', `Från ${v[0]} cm till ${v[n]} cm är ${tot} cm. Hur många veckor tog det?`],
      solution:`Plantan växte ${v[n]} − ${v[0]} = ${tot} cm på ${n} veckor. ${tot} / ${n} = ${per} cm per vecka i genomsnitt.`,
      wrongs:[[tot, `Det är hur mycket den växte tillsammans. Hur mycket blir det per vecka?`],[v[n] / n, 'Du delade sluthöjden. Hur hög var plantan från början?']] }); },
  vilkenMening(){ let v; do { v = uppNer(6); } while (v.filter(x => x === Math.max(...v)).length > 1);
    const xs = VECKOR, im = v.indexOf(Math.max(...v)), ner = v.findIndex((x, i) => i < 5 && v[i + 1] < x);
    const ratt = `Vattnet var djupast vecka ${im + 1}.`;
    const fel2 = `Mellan vecka ${ner + 1} och vecka ${ner + 2} blev vattnet djupare.`;
    return choiceQ({ instr:'Välj den mening som stämmer med diagrammet.', prompt:'Diagrammet visar vattendjupet i en bäck vecka 1 till 6. Vilken mening stämmer?', options:[ratt, 'Vattnet blev djupare hela tiden.', fel2], answer:ratt,
      figure:linjeSvg({ xs, ymax:40, ystep:5, etikettVar:10, serier:[{v}], enhet:'cm', beskr:`Linjediagram: vattendjupet i en bäck i cm, vecka 1 till 6. Punkterna: ${vardeLista(xs, v)} cm.` }),
      hints:['Kontrollera varje mening mot diagrammet. Går linjen bara uppåt?', `Var ligger den högsta punkten? Vad händer mellan vecka ${ner + 1} och vecka ${ner + 2}?`],
      solution:`Den högsta punkten är vecka ${im + 1}, ${v[im]} cm. Mellan vecka ${ner + 1} och vecka ${ner + 2} går linjen nedåt, från ${v[ner]} till ${v[ner + 1]} cm. Då blev vattnet grundare, inte djupare.`.replace('grundare', 'mindre djupt'),
      diagnose: () => 'Följ linjen med fingret. Går den uppåt hela vägen?' }); }
};

/* ---------- Del 5: Cirkeldiagram (matematik-ak5-cirkeldiagram) ---------- */
const VAL = [
  ['Vad eleverna valde på friluftsdagen', ['orientering','brännboll','skattjakt','pyssel']],
  ['Vad eleverna vill läsa', ['serier','fakta','dikter','äventyr']],
  ['Utflyktsmål som eleverna röstade på', ['skogen','museet','slottet','djurparken']],
  ['Temadagen eleverna valde', ['rymden','havet','djungeln','robotar']]
];
const C = {
  /* Spår 1 */
  delAv(){ const [titel, alt] = pick(VAL), mall = pick([[2,1,1],[4,2,1,1],[2,2,4]]), U = summa(mall), delar = mall.map((n, i) => ({ namn:alt[i], n }));
    const i = rnd(0, delar.length - 1), ratt = fracStr(delar[i].n, U);
    return choiceQ({ instr:'Välj rätt bråk.', prompt:`Cirkeldiagrammet visar ${titel.toLowerCase()}. Hur stor del av cirkeln är ${delar[i].namn}?`, options:['1/2','1/4','1/8','1/3'], answer:ratt,
      figure:cirkelSvg(delar, U, cirkelBeskr(titel, delar, U)),
      hints:['Är delen större eller mindre än halva cirkeln?', 'Hur många sådana delar skulle få plats i hela cirkeln?'],
      solution:`${cap(delar[i].namn)} är ${BRAKORD[ratt]}. ${U / delar[i].n} sådana delar fyller hela cirkeln, så delen är ${ratt}.`,
      diagnose: () => 'Tänk dig att du lägger samma del flera gånger runt cirkeln. Hur många behövs för att fylla den?' }); },
  halften(){ const [titel, alt] = pick(VAL), N = rnd(4, 15) * 2, delar = [{ namn:alt[0], n:2 }, { namn:alt[1], n:1 }, { namn:alt[2], n:1 }];
    if (N % 4) return C.halften();
    return numQ({ prompt:`${N} elever svarade. Cirkeldiagrammet visar vad de valde. Hur många valde ${alt[0]}?`, answer:N / 2,
      figure:cirkelSvg(delar, 4, cirkelBeskr(titel, delar, 4)),
      hints:[`Hur stor del av cirkeln är ${alt[0]}?`, `${cap(alt[0])} är halva cirkeln. Hälften av ${N} är ${N} / 2.`],
      solution:`${cap(alt[0])} är halva cirkeln. ${N} / 2 = ${N / 2} elever.`,
      wrongs:[[N, 'Det är alla som svarade. Hur stor del av dem valde det här?'],[N / 4, 'Det är en fjärdedel. Hur stor del av cirkeln är det här?']] }); },
  fjardedel(){ const [titel, alt] = pick(VAL), N = rnd(2, 10) * 4, delar = [{ namn:alt[0], n:2 }, { namn:alt[1], n:1 }, { namn:alt[2], n:1 }], i = rnd(1, 2);
    return numQ({ prompt:`${N} elever svarade. Hur många valde ${alt[i]}?`, answer:N / 4,
      figure:cirkelSvg(delar, 4, cirkelBeskr(titel, delar, 4)),
      hints:[`Hur många delar som ${alt[i]} skulle få plats i hela cirkeln?`, `${cap(alt[i])} är en fjärdedel. En fjärdedel av ${N} är ${N} / 4.`],
      solution:`${cap(alt[i])} är 1/4 av cirkeln. ${N} / 4 = ${N / 4} elever.`,
      wrongs:[[N / 2, 'Det är hälften. Är delen halva cirkeln?'],[N - 4, 'Du drog bort 4. En fjärdedel betyder att du delar med 4. Vad blir det?']] }); },
  tredjedel(){ const N = rnd(3, 10) * 3, alt = pick([['fotbollar','volleybollar','basketbollar'],['röda','blå','gula']]), delar = alt.map(namn => ({ namn, n:1 })), i = rnd(0, 2);
    const sak = alt[0] === 'röda' ? 'pennor i en låda' : 'bollar i bollförrådet';
    return numQ({ prompt:`Det finns ${N} ${sak}. Cirkeldiagrammet har tre lika stora delar. Hur många är ${alt[i]}?`, answer:N / 3,
      figure:cirkelSvg(delar, 3, `Cirkeldiagram: ${sak}. Tre lika stora delar: ${andList(alt)}.`),
      hints:['Hur stor del av cirkeln är varje del när det finns tre lika stora?', `Varje del är en tredjedel. ${N} / 3 = ?`],
      solution:`Varje del är 1/3. ${N} / 3 = ${N / 3}.`,
      wrongs:[[N / 2, 'Det är hälften. Hur många lika stora delar finns det?'],[N - 3, 'En tredjedel betyder att du delar med 3. Vad blir det?']] }); },

  /* Spår 2 */
  tolftedel(){ const [titel, alt] = pick(VAL), mall = shuffle([4,3,3,2]), N = pick([24, 36, 48]), delar = mall.map((n, i) => ({ namn:alt[i], n })), i = rnd(0, 3), k = N / 12 * mall[i];
    return numQ({ prompt:`${N} elever röstade. Strecken delar cirkeln i 12 lika delar. Hur många röstade på ${alt[i]}?`, answer:k,
      figure:cirkelSvg(delar, 12, cirkelBeskr(titel, delar, 12, true), true),
      hints:[`Hur många av de 12 delarna är ${alt[i]}? Och hur många elever är en tolftedel?`, `En tolftedel är ${N} / 12 = ${N / 12} elever. ${cap(alt[i])} täcker ${mall[i]} delar.`],
      solution:`En tolftedel är ${N} / 12 = ${N / 12} elever. ${cap(alt[i])} är ${mall[i]}/12, så ${mall[i]} · ${N / 12} = ${k} elever.`,
      wrongs:[[mall[i], 'Det är antalet tolftedelar. Hur många elever är varje tolftedel?'],[N / mall[i], `Du delade med ${mall[i]}. Hur många elever är först en tolftedel?`]] }); },
  forkorta(){ const [titel, alt] = pick(VAL), mall = shuffle(pick([[4,3,3,2],[6,3,2,1],[4,4,2,2]])), delar = mall.map((n, i) => ({ namn:alt[i], n })), i = rnd(0, 3), g = gcd(mall[i], 12);
    return fracQ({ instr:'Skriv svaret som ett bråk, till exempel 1/3. Förkorta så långt det går.', prompt:`Strecken delar cirkeln i 12 lika delar. Hur stor del av cirkeln är ${alt[i]}?`, answer:{ n:mall[i] / g, d:12 / g },
      figure:cirkelSvg(delar, 12, cirkelBeskr(titel, delar, 12, true), true),
      hints:[`Hur många tolftedelar är ${alt[i]}?`, `Det är ${mall[i]}/12. Vilket tal går att dela både ${mall[i]} och 12 med?`],
      solution:`${cap(alt[i])} är ${mall[i]}/12. Dela både täljaren och nämnaren med ${g}: ${mall[i]}/12 = ${fracStr(mall[i], 12)}.` }); },
  flerAn(){ const [titel, alt] = pick(VAL), mall = shuffle([4,3,3,2]), N = pick([24, 36, 48]), delar = mall.map((n, i) => ({ namn:alt[i], n }));
    const ia = mall.indexOf(4), ib = mall.indexOf(2), en = N / 12, d = (mall[ia] - mall[ib]) * en;
    return numQ({ prompt:`${N} elever röstade. Strecken delar cirkeln i 12 lika delar. Hur många fler röstade på ${alt[ia]} än på ${alt[ib]}?`, answer:d,
      figure:cirkelSvg(delar, 12, cirkelBeskr(titel, delar, 12, true), true),
      hints:['Hur många elever är en tolftedel?', `En tolftedel är ${en} elever. ${cap(alt[ia])} har ${mall[ia]} delar och ${alt[ib]} ${mall[ib]}. Hur många delar fler är det?`],
      solution:`En tolftedel är ${N} / 12 = ${en}. ${cap(alt[ia])}: ${mall[ia]} · ${en} = ${mall[ia] * en}. ${cap(alt[ib])}: ${mall[ib]} · ${en} = ${mall[ib] * en}. ${mall[ia] * en} − ${mall[ib] * en} = ${d}.`,
      wrongs:[[mall[ia] - mall[ib], 'Det är skillnaden i antal delar. Hur många elever är varje del?'],[mall[ia] * en, `Det är antalet för ${alt[ia]}. Hur många fler än ${alt[ib]} är det?`]] }); },
  sammaBrak(){ let a, b; do { a = rnd(4, 8) * 4; b = rnd(4, 8) * 4; } while (a === b);
    const [lag, hog] = [Math.min(a, b), Math.max(a, b)], d = hog / 4 - lag / 4, fx = pick(['cyklar till skolan','vill ha pizza på festen','valde simning']);
    return numQ({ prompt:`Två klasser gjorde samma enkät. I båda cirkeldiagrammen är delen som ${fx} en fjärdedel. I klass A svarade ${a} elever och i klass B ${b}. Hur många fler elever ${fx} i klassen med flest elever?`, answer:d,
      hints:['Delen är lika stor i båda diagrammen. Är antalet också lika?', `Räkna 1/4 av båda: ${a} / 4 och ${b} / 4.`],
      solution:`Klass A: ${a} / 4 = ${a / 4}. Klass B: ${b} / 4 = ${b / 4}. ${hog / 4} − ${lag / 4} = ${d}. Samma del av cirkeln kan vara olika många elever.`,
      wrongs:[[0, 'Delen är lika stor, men är klasserna lika stora?'],[hog - lag, 'Det är skillnaden mellan hela klasserna. Hur stor är skillnaden för en fjärdedel?']] }); },

  /* Spår 3 */
  helhet(){ const [nam, d] = pick([['en åttondel', 8], ['en fjärdedel', 4], ['en tredjedel', 3], ['en sjättedel', 6]]), k = rnd(3, 9), N = k * d, sak = pick(['trumma','gitarr','piano','fiol']);
    return numQ({ prompt:`I ett cirkeldiagram över vilket instrument elever vill prova är ${sak} ${nam} av cirkeln. ${k} elever valde ${sak}. Hur många elever svarade?`, answer:N,
      hints:[`Hur många delar som ${sak} behövs för att fylla hela cirkeln?`, `${cap(nam)}: ${d} sådana delar blir hela cirkeln. Varje del är ${k} elever.`],
      solution:`${d} delar fyller cirkeln, och varje del är ${k} elever. ${d} · ${k} = ${N} elever.`,
      wrongs:[[k, 'Det är bara de som valde ' + sak + '. Hur många är alla?'],[Math.round(k / d * 100) / 100, `Ska svaret bli fler eller färre än ${k}?`]].filter(x => Number.isInteger(x[0])) }); },
  resten(){ const typ = Math.random() < 0.5, [titel, alt] = pick(VAL);
    if (typ) { const N = rnd(2, 6) * 8, h = N / 2, f = N / 4, a = N / 8, r = N - h - f - a;
      return numQ({ prompt:`${N} elever svarade. Hälften valde ${alt[0]}, 1/4 valde ${alt[1]} och 1/8 valde ${alt[2]}. Resten valde ${alt[3]}. Hur många valde ${alt[3]}?`, answer:r,
        hints:['Räkna ut hur många som valde de andra först.', `${N} / 2 = ${h}, ${N} / 4 = ${f} och ${N} / 8 = ${a}. Hur många är kvar av ${N}?`],
        solution:`${h} + ${f} + ${a} = ${h + f + a}. ${N} − ${h + f + a} = ${r} elever valde ${alt[3]}. Det är också 1/8.`,
        wrongs:[[h + f + a, `Det är de andra tillsammans. Hur många är kvar av ${N}?`]] }); }
    const N = rnd(2, 5) * 12, t = N / 3, f = N / 4, r = N - t - f;
    return numQ({ prompt:`${N} elever svarade. 1/3 valde ${alt[0]} och 1/4 valde ${alt[1]}. Resten valde ${alt[2]}. Hur många valde ${alt[2]}?`, answer:r,
      hints:['Räkna ut hur många som valde de andra först.', `${N} / 3 = ${t} och ${N} / 4 = ${f}. Hur många är kvar av ${N}?`],
      solution:`${t} + ${f} = ${t + f}. ${N} − ${t + f} = ${r} elever valde ${alt[2]}.`,
      wrongs:[[t + f, `Det är de andra tillsammans. Hur många är kvar av ${N}?`]] }); },
  andelAntal(){ let a, b, fa, fb; do { [fa, fb] = shuffle([[1,4],[1,2],[1,3]]).slice(0, 2); a = fa[1] * rnd(5, 40) * 2; b = fb[1] * rnd(5, 40) * 2; } while (a > 300 || b > 300 || a * fa[0] / fa[1] === b * fb[0] / fb[1] || (fa[1] < fb[1]) === (a / fa[1] > b / fb[1]));
    const na = a / fa[1], nb = b / fb[1], ratt = na > nb ? 'I skola A' : 'I skola B';
    return choiceQ({ instr:'Välj rätt svar.', prompt:`I skola A cyklar 1/${fa[1]} av ${a} elever till skolan. I skola B cyklar 1/${fb[1]} av ${b} elever. I vilken skola cyklar flest elever?`, options:['I skola A','I skola B','Lika många i båda'], answer:ratt,
      hints:['Betyder en större del alltid fler elever?', `Räkna ut antalet: ${a} / ${fa[1]} och ${b} / ${fb[1]}.`],
      solution:`Skola A: ${a} / ${fa[1]} = ${na}. Skola B: ${b} / ${fb[1]} = ${nb}. Flest cyklar ${ratt.charAt(0).toLowerCase() + ratt.slice(1)}, fast delen är mindre där. Antalet beror också på hur många som går i skolan.`,
      diagnose: () => 'Räkna ut antalet elever i båda skolorna. Jämför sedan antalen, inte bråken.' }); },
  samma(){ const N = pick([12, 16, 20, 24]), k = pick([2, 3]), [titel, alt] = pick(VAL);
    const ratt = 'Det ser precis likadant ut.';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Ett cirkeldiagram visar vad ${N} elever valde. Hälften valde ${alt[0]}. Om ${N * k} elever hade svarat på samma sätt, hur hade diagrammet sett ut?`, options:[ratt, `Delen för ${alt[0]} hade blivit ${k === 2 ? 'dubbelt' : 'tre gånger'} så stor.`, `Delen för ${alt[0]} hade blivit mindre.`], answer:ratt,
      hints:['Vad visar ett cirkeldiagram: antal eller delar av helheten?', `Hälften av ${N} är ${N / 2}. Hälften av ${N * k} är ${N * k / 2}. Är det fortfarande hälften?`],
      solution:`Ett cirkeldiagram visar delar av helheten. Hälften är hälften, oavsett hur många som svarade. Diagrammet ser likadant ut, men antalet blir ${N * k / 2} i stället för ${N / 2}.`,
      diagnose: () => 'Hela cirkeln är alla som svarade, hur många de än är. Vad händer då med halva cirkeln?' }); }
};

/* ---------- Del 6: På hur många sätt? (matematik-ak5-kombinatorik) ---------- */
const TROJOR = ['randig','prickig','enfärgad'], BYXOR = ['korta byxor','långa byxor','jeans'];
const K = {
  /* Spår 1 */
  trad(){ const a = rnd(2, 3), b = rnd(2, 3), fo = TROJOR.slice(0, a), by = BYXOR.slice(0, b), n = a * b;
    return numQ({ prompt:`Du har ${a} tröjor (${andList(fo)}) och ${b} sorters byxor (${andList(by)}). Första grenen i träddiagrammet är klar. På hur många olika sätt kan du klä dig?`, answer:n,
      figure:tradSvg(fo.map(x => x + ' tröja'), by),
      hints:[`Den randiga tröjan kan ha ${b} sorters byxor. Hur många sorters byxor kan de andra tröjorna ha?`, `Varje tröja får ${b} grenar. ${a} tröjor med ${b} grenar var: räkna alla grenar längst till höger.`],
      solution:`Varje tröja kan kombineras med ${b} sorters byxor. ${a} · ${b} = ${n} sätt.`,
      wrongs:[[a + b, 'Du lade ihop. Varje tröja kan ha alla sorters byxor. Hur många grenar blir det?'],[b, 'Det är bara den första tröjans grenar. Hur många grenar får de andra tröjorna?']] }); },
  glass(){ const a = rnd(2, 3), b = rnd(2, 4), ss = ['strut','bägare','våffla'].slice(0, a), sm = ['jordgubb','choklad','vanilj','päron'].slice(0, b), n = a * b;
    return numQ({ prompt:`Glasskiosken har ${a} sorters förpackningar (${andList(ss)}) och ${b} smaker (${andList(sm)}). Du väljer en förpackning och en smak. Hur många olika kombinationer finns det?`, answer:n,
      hints:['Hur många smaker kan du välja om du tar strut?', `Strut kan ha ${b} smaker. Det gäller varje förpackning. Räkna ${a} · ${b}.`],
      solution:`Varje förpackning kan ha ${b} smaker. ${a} · ${b} = ${n} kombinationer.`,
      wrongs:[[a + b, 'Du lade ihop. Hur många smaker kan varje förpackning ha?']] }); },
  saknas(){ const fo = TROJOR.slice(0, 3), by = ['kort','lång'], alla = []; fo.forEach(f => by.forEach(b => alla.push(`${f} – ${b}`)));
    const i = rnd(0, 5), lista = alla.filter((_, k) => k !== i), fel = shuffle(lista).slice(0, 2);
    return choiceQ({ instr:'Välj den kombination som saknas.', prompt:`Amira skriver alla sätt att kombinera en tröja (randig, prickig, enfärgad) med byxor (kort, lång). Amira har skrivit: ${lista.join('; ')}. Vilken kombination saknas?`, options:[alla[i], ...fel], answer:alla[i],
      hints:['Gå igenom tröjorna en i taget. Har varje tröja både kort och lång?', 'Varje tröja ska finnas två gånger: en med kort och en med lång.'],
      solution:`Det ska finnas 3 · 2 = 6 kombinationer. ${alla[i]} saknas.`,
      diagnose: () => 'Den du valde finns redan i listan. Leta efter en tröja som bara finns en gång.' }); },
  utrakning(){ const a = rnd(2, 5), b = rnd(2, 5); if (a === b) return K.utrakning();
    return choiceQ({ instr:'Välj den uträkning som ger antalet sätt.', prompt:`Du ska välja en av ${a} smörgåsar och en av ${b} drycker. Vilken uträkning ger antalet olika kombinationer?`, options:[`${a} · ${b}`, `${a} + ${b}`, `${a} · ${a}`], answer:`${a} · ${b}`,
      hints:['Hur många drycker kan den första smörgåsen kombineras med?', `Varje smörgås kan kombineras med ${b} drycker. Hur många gånger blir det ${b}?`],
      solution:`Varje smörgås kan kombineras med alla ${b} drycker. Det blir ${a} grupper med ${b} i varje: ${a} · ${b} = ${a * b}.`,
      diagnose: () => 'Rita början på ett träddiagram. Hur många grenar får varje smörgås?' }); },

  /* Spår 2 */
  treVal(){ const a = rnd(2, 3), b = rnd(2, 4), c = rnd(2, 3), n = a * b * c;
    return numQ({ prompt:`Till lunch kan du välja ${a} sorters bröd, ${b} sorters pålägg och ${c} drycker. Du väljer en av varje. Hur många olika kombinationer finns det?`, answer:n,
      hints:['Börja med bröd och pålägg. Hur många kombinationer blir det?', `Bröd och pålägg: ${a} · ${b} = ${a * b}. Varje sådan kan få ${c} drycker.`],
      solution:`${a} · ${b} · ${c} = ${n} kombinationer.`,
      wrongs:[[a + b + c, 'Du lade ihop. Hur många pålägg kan varje bröd få?'],[a * b, 'Du har inte räknat med dryckerna. Hur många drycker kan varje kombination få?']] }); },
  koder(){ const s = pick([[1,2,3],[2,5,8],[1,4,7,9]]), n = s.length * s.length;
    return numQ({ prompt:`En kod har två siffror. Du får använda siffrorna ${andList(s.map(String))}, och samma siffra får användas två gånger, till exempel ${s[0]}${s[0]}. Hur många olika koder finns det?`, answer:n,
      hints:['Hur många siffror kan stå först? Och hur många kan stå sist?', `Den första siffran kan vara ${s.length} olika. För varje sådan kan den andra också vara ${s.length} olika.`],
      solution:`${s.length} · ${s.length} = ${n} koder. Till exempel börjar ${s.length} koder med ${s[0]}: ${s.map(x => `${s[0]}${x}`).join(', ')}.`,
      wrongs:[[s.length * (s.length - 1), 'Du räknade som om samma siffra inte fick användas två gånger. Får den det här?'],[s.length * 2, 'Hur många val finns det för den andra siffran, för varje första siffra?']] }); },
  hurManga(){ const a = rnd(2, 5), b = rnd(2, 5), n = a * b, namn = pick(NAMN);
    return numQ({ prompt:`${namn} kan klä sig på ${n} olika sätt med en tröja och ett par byxor. ${namn} har ${a} tröjor. Hur många par byxor har ${namn}?`, answer:b,
      hints:['Hur räknar man ut antalet sätt när man vet antalet tröjor och byxor?', `Tröjor · byxor = sätt. ${a} · ? = ${n}.`],
      solution:`${a} · ${b} = ${n}. Alltså har ${namn} ${b} par byxor. Det räknas också som ${n} / ${a} = ${b}.`,
      wrongs:[[n - a, `Du drog bort. Vilket tal gånger ${a} blir ${n}?`]] }); },
  nyTroja(){ const a = rnd(2, 4), b = rnd(2, 4), namn = pick(NAMN);
    return numQ({ prompt:`${namn} har ${a} tröjor och ${b} par byxor. Hen får en ny tröja. Hur många fler sätt att klä sig finns det nu?`, answer:b,
      hints:['Hur många sätt fanns det före, och hur många finns det nu?', `Före: ${a} · ${b} = ${a * b}. Nu: ${a + 1} · ${b} = ${(a + 1) * b}.`],
      solution:`Före: ${a} · ${b} = ${a * b}. Nu: ${a + 1} · ${b} = ${(a + 1) * b}. ${(a + 1) * b} − ${a * b} = ${b} fler sätt. Den nya tröjan kan ha alla ${b} par byxor.`,
      wrongs:[[1, 'Den nya tröjan ger mer än ett nytt sätt. Hur många byxor kan den kombineras med?'],[(a + 1) * b, 'Det är alla sätt nu. Hur många fler är det än förut?']] }); },

  /* Spår 3 */
  handskak(){ const n = rnd(4, 7), h = n * (n - 1) / 2;
    return numQ({ prompt:`${n} elever ska skaka hand med varandra. Alla skakar hand en gång med alla andra. Hur många handskakningar blir det?`, answer:h,
      hints:['Om Amira skakar hand med Elias, behöver Elias då skaka hand med Amira igen?', `Den första skakar hand med ${n - 1}. Den andra har redan hälsat på den första och skakar med ${n - 2} nya. Fortsätt så.`],
      solution:`${Array.from({length:n - 1}, (_, i) => n - 1 - i).join(' + ')} = ${h} handskakningar. ${n} · ${n - 1} = ${n * (n - 1)} räknar varje handskakning två gånger, så ${n * (n - 1)} / 2 = ${h}.`,
      wrongs:[[n * (n - 1), 'Då har du räknat varje handskakning två gånger. Är Amira–Elias samma som Elias–Amira?'],[n * n, 'Skakar någon hand med sig själv? Och räknas varje handskakning två gånger?']] }); },
  ko(){ const n = pick([3, 4]), nam = shuffle(NAMN).slice(0, n), ans = n === 3 ? 6 : 24;
    return numQ({ prompt:`${andList(nam)} ska ställa sig i en kö. På hur många olika sätt kan de ställa sig?`, answer:ans,
      hints:['Hur många kan stå först? Och när någon står först, hur många kan stå tvåa?', `${n} kan stå först, sedan ${n - 1} kvar som kan stå tvåa${n === 4 ? ', sedan 2 och sist 1' : ', och sist 1'}.`],
      solution:`${Array.from({length:n}, (_, i) => n - i).join(' · ')} = ${ans} sätt. Här spelar ordningen roll.`,
      wrongs:[[n, 'Det är antalet personer. Hur många olika ordningar kan de stå i?'],[n * n, 'Kan samma person stå på två platser i kön?']] }); },
  ordning(){ const mallar = [
      ['Välja vem som blir etta och tvåa i en tävling', 'Välja två elever som ska vattna blommorna'],
      ['Göra en tvåsiffrig kod till ett skåp', 'Välja två frukter till mellanmålet'],
      ['Välja ordförande och sekreterare i elevrådet', 'Välja två bollar att ta med ut']
    ];
    const [roll, ej] = pick(mallar), ej2 = pick(['Välja två böcker att låna','Välja två färger till en teckning']);
    return choiceQ({ instr:'Välj den situation där ordningen spelar roll.', prompt:'I vilken situation spelar ordningen roll?', options:[roll, ej, ej2], answer:roll,
      hints:['Blir det något annat om du byter plats på de två du valt?', 'Etta–tvåa är inte samma som tvåa–etta. Men två frukter är samma två frukter, i vilken ordning du än väljer dem.'],
      solution:`${roll}: om man byter ordning blir det ett annat resultat. Därför spelar ordningen roll. I de andra blir det samma val, oavsett ordning.`,
      diagnose: () => 'Byt plats på de två sakerna i den situation du valde. Blir det något annat?' }); },
  hittaFelet(){ const a = rnd(2, 4), b = rnd(2, 4), c = rnd(2, 3), namn = pick(NAMN), fel = a + b + c, n = a * b * c;
    return numQ({ prompt:`Till en tårta kan man välja ${a} bottnar, ${b} fyllningar och ${c} sorters bär. ${namn} säger att det finns ${fel} olika tårtor. Hur många finns det egentligen?`, answer:n,
      hints:[`Hur fick ${namn} ${fel}? Är det rätt räknesätt?`, `Varje botten kan få ${b} fyllningar, och varje sådan kan få ${c} sorters bär. Räkna ${a} · ${b} · ${c}.`],
      solution:`${namn} lade ihop: ${a} + ${b} + ${c} = ${fel}. Men varje val kombineras med alla andra: ${a} · ${b} · ${c} = ${n} tårtor.`,
      wrongs:[[fel, `Det är ${namn}s svar. Ska man lägga ihop eller multiplicera?`],[a * b, 'Du har inte räknat med bären. Hur många bär kan varje kombination få?']] }); }
};

omrade({
  arskurs:5, amne:'matematik', omrade:'sannolikhet-och-statistik', namn:'Sannolikhet och statistik',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak5-gor-en-enkat', spar:1, uppgift:E.streckRakna },
    { del:'matematik-ak5-medelvarde-median', spar:1, uppgift:M.median5 },
    { del:'matematik-ak5-vilket-lagesmatt-passar', spar:1, uppgift:V.ordData },
    { del:'matematik-ak5-linjediagram', spar:2, uppgift:L.lasAvHalv },
    { del:'matematik-ak5-cirkeldiagram', spar:2, uppgift:C.tolftedel },
    { del:'matematik-ak5-kombinatorik', spar:3, uppgift:K.handskak },
    { del:'matematik-ak5-gor-en-enkat', spar:3, uppgift:E.slutsats },
    { del:'matematik-ak5-vilket-lagesmatt-passar', spar:3, uppgift:V.andrasInte }
  ],
  delar:{
    'matematik-ak5-gor-en-enkat':{
      titel:'Gör en enkät',
      forklaring:[
        'I en [[enkät]] svarar många på samma fråga. Frågan ska vara tydlig, så att alla förstår den på samma sätt.',
        'De svar man kan kryssa i kallas [[svarsalternativ]]. Alla ska kunna hitta ett svar som passar. Svarsalternativen får inte gå in i varandra. Ofta är det bra att ha med ”annat”.',
        'Bestäm vem som ska svara. De som svarar kallas [[urval]].',
        'Sedan [[sammanställer|sammanställa]] du svaren i en tabell med streck. Antalet streck för ett svar kallas [[frekvens]]. Alla frekvenser tillsammans ska bli lika många som svaren.'
      ],
      exempel:{ titel:'Exempel: 20 lappar om frukt', steg:['Frågan: ”Vilken frukt tycker du bäst om? Kryssa i en ruta.” Svarsalternativ: äpple, banan, päron, annan frukt.','Läs lapparna en i taget och gör ett streck vid rätt frukt. Var femte streck dras snett över de fyra andra.','Räkna strecken: äpple 8, banan 6, päron 4, annan frukt 2.','Kontrollera: 8 + 6 + 4 + 2 = 20. Det stämmer med antalet lappar.'] },
      ord:{
        'enkät':'Många svarar på samma fråga, ofta genom att kryssa i en ruta.',
        'svarsalternativ':'De svar man kan välja mellan i en enkät.',
        'urval':'De personer som får svara på enkäten.',
        'sammanställa':'Räkna ihop svaren och skriva dem i en tabell.',
        'frekvens':'Hur många gånger ett svar finns, till exempel 8 streck vid äpple.'
      },
      antal:8,
      spar:{
        1:[E.streckRakna, E.tillsammans, E.flest, E.tydligast],
        2:[E.raknaLista, E.saknas, E.vadArFel, E.flerAn],
        3:[E.urval, E.kontroll, E.gransen, E.slutsats]
      }
    },
    'matematik-ak5-medelvarde-median':{
      titel:'Vad är typiskt?',
      forklaring:[
        'Det finns tre sätt att beskriva vad som är typiskt i [[data]]. De kallas [[lägesmått]].',
        '[[Medelvärde|medelvärde]]: lägg ihop alla tal och dela med hur många tal det är. Det är som att jämna ut klosstorn så att alla blir lika höga.',
        '[[Median|median]]: skriv talen i ordning och ta talet i mitten. Står två tal i mitten tar du talet mitt emellan dem.',
        '[[Typvärde|typvärde]]: det tal som finns flest gånger.'
      ],
      exempel:{ titel:'Exempel: mål i fem matcher, 2, 6, 3, 6 och 8', steg:['Medelvärde: 2 + 6 + 3 + 6 + 8 = 25. 25 / 5 = 5.','Median: i ordning 2, 3, 6, 6, 8. Talet i mitten är 6.','Typvärde: 6 finns två gånger. Typvärdet är 6.'] },
      ord:{
        'data':'Uppgifter som man har samlat in, till exempel svar eller mätningar.',
        'lägesmått':'Ett tal som beskriver vad som är typiskt: medelvärde, median eller typvärde.',
        'medelvärde':'Summan av alla tal delad med antalet tal.',
        'median':'Talet i mitten när talen står i ordning.',
        'typvärde':'Det som finns flest gånger.'
      },
      antal:8,
      spar:{
        1:[M.torn, M.median5, M.typvarde, M.medel],
        2:[M.medelStor, M.medianJamn, M.skillnad, M.lagesmatt],
        3:[M.tabort, M.saknat, M.skapaData, M.hittaFelet]
      }
    },
    'matematik-ak5-vilket-lagesmatt-passar':{
      titel:'Vilket lägesmått passar?',
      forklaring:[
        'Vilket [[lägesmått]] du väljer beror på datan och på frågan du vill ha svar på. Ställ tre frågor.',
        'Är datan ord, till exempel favoritdjur? Då går bara typvärdet.',
        'Ligger ett värde långt från de andra? Det kallas ett [[extremvärde]]. Det drar iväg medelvärdet. Då beskriver medianen bäst vad som är vanligt.',
        'Vill vi dela lika, eller ska alla värden räknas? Då passar medelvärdet.'
      ],
      exempel:{ titel:'Exempel: fåglar fem morgnar, 6, 4, 5, 7 och 38', steg:['38 ligger långt från de andra. En morgon kom en flock.','Medelvärdet blir 60 / 5 = 12. Men ingen vanlig morgon hade 12 fåglar.','Medianen: i ordning 4, 5, 6, 7, 38. Talet i mitten är 6. Medianen beskriver en vanlig morgon bäst.'] },
      ord:{
        'lägesmått':'Ett tal som beskriver vad som är typiskt: medelvärde, median eller typvärde.',
        'extremvärde':'Ett värde som ligger långt från de andra, till exempel 38 när resten är mellan 4 och 7.'
      },
      antal:8,
      spar:{
        1:[V.ordData, V.delaLika, V.extremVal, V.medianExtrem],
        2:[V.situation, V.allaLika, V.motbevisa, V.fragaBestammer],
        3:[V.vemBeskriver, V.ordIOrdning, V.andrasInte, V.anvandeMatt]
      },
      skriv:{
        uppgift:'Elin säger: ”Medelvärdet passar alltid bäst, eftersom man räknar med alla tal.” Skriv till Elin och förklara om du håller med. Ge minst ett exempel.',
        checklista:['Har du skrivit om du håller med eller inte?','Har du gett ett exempel med data?','Har du skrivit vilket lägesmått som passar i ditt exempel, och varför?','Har du skrivit hela meningar?'],
        exempel:'Du kan börja så här: ”Hej Elin! Jag håller inte riktigt med, för om datan är ord …”',
        modell:{
          1:'Hej Elin! Jag håller inte med. Om datan är ord, som favoritdjur, kan man inte räkna ut ett medelvärde. Då passar typvärdet. Det är det djur som flest har valt.',
          2:'Hej Elin! Jag håller inte med. Tänk på fåglar vid fågelbordet: 6, 4, 5, 7 och 38. Medelvärdet blir 12, men ingen vanlig morgon hade 12 fåglar. 38 drar upp medelvärdet. Medianen är 6, och den beskriver en vanlig morgon bättre. Medelvärdet passar när man vill dela lika.',
          3:'Hej Elin! Det stämmer att medelvärdet räknar med alla tal, men just därför kan det bli missvisande. Om fem morgnar hade 6, 4, 5, 7 och 38 fåglar blir medelvärdet 12, fast fyra av fem morgnar hade under 8. Där passar medianen, 6, bättre. Om datan är ord, som favoritdjur, går medelvärdet inte alls, bara typvärdet. Men om tre korgar ska få lika många kastanjer är medelvärdet rätt val. Det är frågan man vill ha svar på som bestämmer måttet.'
        }
      }
    },
    'matematik-ak5-linjediagram':{
      titel:'Linjediagram',
      forklaring:[
        'Ett [[linjediagram]] visar hur något förändras över tid. Varje mätning blir en punkt. Punkterna binds ihop i ordning med en linje.',
        'Diagrammet har två [[axlar|axel]]. Den vågräta visar tiden. Den lodräta visar det man har mätt. [[Skalan|skala]] visar hur mycket varje steg är värt.',
        'När du ska [[läsa av]] går du rakt upp från tiden till punkten, och sedan rakt åt vänster till den lodräta axeln.',
        'Går linjen uppåt ökar det. Går den nedåt minskar det. Där linjen är brantast är [[förändringen|förändring]] störst.'
      ],
      exempel:{ titel:'Exempel: vattnet i bäcken', steg:['Vecka 2 ligger punkten vid 35 cm. Vattnet var 35 cm djupt.','Från vecka 1 (20 cm) till vecka 2 (35 cm) går linjen uppåt. Vattnet ökade med 15 cm.','Från vecka 3 (50 cm) till vecka 4 (45 cm) går linjen nedåt. Vattnet minskade med 5 cm.'] },
      ord:{
        'linjediagram':'Ett diagram där punkter binds ihop med en linje. Det visar hur något förändras över tid.',
        'axel':'En av de två linjerna som diagrammet byggs på: den vågräta och den lodräta.',
        'skala':'Hur mycket varje steg på axeln är värt, till exempel 5 cm per linje.',
        'läsa av':'Ta reda på ett värde i diagrammet genom att gå från punkten rakt till axeln.',
        'förändring':'Hur mycket något har ökat eller minskat.'
      },
      antal:8,
      spar:{
        1:[L.lasAv, L.hogst, L.okning, L.okarMinskar],
        2:[L.lasAvHalv, L.brantast, L.skillnad, L.linjeEllerStapel],
        3:[L.tvaLinjer, L.mellan, L.medelOkning, L.vilkenMening]
      }
    },
    'matematik-ak5-cirkeldiagram':{
      titel:'Cirkeldiagram',
      forklaring:[
        'I ett [[cirkeldiagram]] är hela cirkeln alla som svarade. Det är [[helheten|helhet]].',
        'Varje del är ett [[bråk]] av helheten, till exempel en halv, en fjärdedel eller en tredjedel. Alla delar tillsammans blir en hel.',
        'Antalet i en del räknar du ut så här: dela antalet som svarade med nämnaren. En fjärdedel av 16 är 16 / 4 = 4.',
        'Diagrammet visar hur stor [[andel]] som valde något. Antalet ser du först när du vet hur många som svarade.'
      ],
      exempel:{ titel:'Exempel: 16 elever på friluftsdagen', steg:['Orientering är halva cirkeln: 16 / 2 = 8 elever.','Brännboll är en fjärdedel: 16 / 4 = 4 elever.','Skattjakt och pyssel är en åttondel var: 16 / 8 = 2 elever var.','Kontroll: 8 + 4 + 2 + 2 = 16.'] },
      ord:{
        'cirkeldiagram':'Ett runt diagram där varje del visar hur stor del av alla som valde något.',
        'helhet':'Hela cirkeln, alltså alla som svarade.',
        'bråk':'Ett tal som visar en del av en helhet, till exempel 1/4.',
        'andel':'Hur stor del av alla, till exempel hälften eller en fjärdedel.'
      },
      antal:8,
      spar:{
        1:[C.delAv, C.halften, C.fjardedel, C.tredjedel],
        2:[C.tolftedel, C.forkorta, C.flerAn, C.sammaBrak],
        3:[C.helhet, C.resten, C.andelAntal, C.samma]
      }
    },
    'matematik-ak5-kombinatorik':{
      titel:'På hur många sätt?',
      forklaring:[
        'En [[kombination]] är ett sätt att sätta ihop saker, till exempel en tröja och ett par byxor.',
        'Arbeta [[systematiskt]], så att ingen kombination saknas. Ta en sak i taget och para ihop den med allt det andra.',
        'Ett [[träddiagram]] hjälper dig. Varje val blir en gren, och varje gren delar sig i nya grenar.',
        'Ofta kan du räkna ut antalet med gånger: 3 tröjor och 2 byxor ger 3 · 2 = 6 sätt.'
      ],
      exempel:{ titel:'Exempel: 3 tröjor och 2 byxor', steg:['Randig tröja: med korta eller med långa byxor. Det är 2 sätt.','Prickig tröja: också 2 sätt. Enfärgad tröja: också 2 sätt.','Tillsammans 2 + 2 + 2 = 6 sätt. Det är samma som 3 · 2 = 6.'] },
      ord:{
        'kombination':'Ett sätt att sätta ihop saker, till exempel en tröja och ett par byxor.',
        'systematiskt':'I en bestämd ordning, så att ingenting saknas.',
        'träddiagram':'En bild med grenar för varje val. Varje gren längst ut är en kombination.'
      },
      antal:8,
      spar:{
        1:[K.trad, K.glass, K.saknas, K.utrakning],
        2:[K.treVal, K.koder, K.hurManga, K.nyTroja],
        3:[K.handskak, K.ko, K.ordning, K.hittaFelet]
      }
    }
  }
});

})();
/* === SLUT: sannolikhet-och-statistik === */
/* === SLUT: sannolikhet-och-statistik === */

/* === OMRÅDE: samband-och-forandring === */
/* === OMRÅDE: samband-och-forandring (matematik åk 5) === */
/* Delat skrivs med / som i Lektionsguidens lektioner för åk 4–6. */
(function(){

const BARA = 'Skriv svaret som ett tal, utan enhet.';

/* ---------- Figurer ---------- */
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
      if (v === '?') t += `<circle cx="${x + cw / 2}" cy="${y + h / 2}" r="11" style="fill:var(--n-terracotta-soft)"/>`;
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
    t += `<line x1="${X(v)}" y1="${T}" x2="${X(v)}" y2="${B}" stroke="currentColor" stroke-width="1" opacity=".22"/>`;
    if (Math.round(v / xlabStep * 1000) % 1000 === 0) t += `<text x="${X(v)}" y="${B + 17}" text-anchor="middle">${v}</text>`;
  }
  for (let v = 0; v <= ymax + 1e-9; v += ystep) {
    t += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" stroke="currentColor" stroke-width="1" opacity=".22"/>`;
    if (Math.round(v / ylabStep * 1000) % 1000 === 0) t += `<text x="${L - 6}" y="${Y(v) + 5}" text-anchor="end">${v}</text>`;
  }
  t += `<line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="currentColor" stroke-width="2"/><line x1="${L}" y1="${B}" x2="${L}" y2="${T - 6}" stroke="currentColor" stroke-width="2"/>`;
  t += `<text x="${(L + R) / 2}" y="${H - 4}" text-anchor="middle">${xlab}</text><text x="4" y="16">${ylab}</text>`;
  for (const ln of linjer) {
    t += `<polyline points="${ln.pts.map(p => `${X(p[0])},${Y(p[1])}`).join(' ')}" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"${ln.streckad ? ' stroke-dasharray="7 5"' : ''}/>`;
    if (ln.namn) { const p = ln.pts[ln.pts.length - 1]; t += `<text x="${X(p[0]) - 4}" y="${Y(p[1]) - 8}" text-anchor="end">${ln.namn}</text>`; }
  }
  for (const p of punkter) t += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5.5" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${aria}">${t}</svg>`;
}
const punktStr = p => `(${p[0]}, ${p[1]})`;
const koord = (pts, xmax, ymax) => graf({ punkter:pts, xmax, ymax, xstep:1, ystep:1, ylabStep: ymax > 12 ? 2 : 1, xlab:'x', ylab:'y',
  aria:`Ett koordinatsystem med x från 0 till ${xmax} och y från 0 till ${ymax}. Punkterna ${andList(pts.map(punktStr))} är utsatta.` });
const yTak = v => Math.min(20, Math.max(8, Math.ceil((v + 1) / 2) * 2));

/* ---------- Del 1: Mer kostar mer (matematik-ak5-proportionalitet-tabell) ---------- */
const SAKER = [
  { en:'en penna', ett:'penna', fl:'pennor' }, { en:'ett suddgummi', ett:'suddgummi', fl:'suddgummin' },
  { en:'en linjal', ett:'linjal', fl:'linjaler' }, { en:'en fröpåse', ett:'fröpåse', fl:'fröpåsar' }
];
const P = {
  /* Spår 1 */
  tabellFler(){ const s=pick(SAKER), p=rnd(2,9), n=rnd(3,6), ans=n*p;
    return numQ({ prompt:`${cap(s.en)} kostar ${p} kr. Vad kostar ${n} ${s.fl}?`, answer:ans,
      figure:tabell([[`Antal ${s.fl}`,1,2,n],['Pris (kr)',p,2*p,'?']], `En tabell. 1 ${s.ett} kostar ${p} kr och 2 ${s.fl} kostar ${2*p} kr. Priset för ${n} ${s.fl} saknas.`),
      hints:['Vad kostar en? Hur många ska du köpa?',`Räkna antalet gånger priset för en: ${n} · ${p}.`],
      solution:`En kostar ${p} kr. ${n} · ${p} = ${ans} kr.`,
      wrongs:[[p+n,`Du lade till ${n}. Om en kostar ${p} kr, vad kostar då ${n} stycken?`]] }); },
  perStyck(){ const s=pick(SAKER), n=rnd(2,6), p=rnd(2,9), tot=n*p;
    return numQ({ prompt:`${n} ${s.fl} kostar ${tot} kr. Vad är priset per styck?`, answer:p,
      figure:tabell([[`Antal ${s.fl}`,1,n],['Pris (kr)','?',tot]], `En tabell. ${n} ${s.fl} kostar ${tot} kr. Priset för 1 ${s.ett} saknas.`),
      hints:['Om priset delas lika på alla, hur mycket blir det för en?',`Dela: ${tot} / ${n}.`],
      solution:`${tot} / ${n} = ${p}. ${cap(s.en)} kostar ${p} kr.`,
      wrongs:[[tot,'Det är priset för alla. Hur får du priset för en?'],[tot-n,`Du drog bort ${n}. Hur delar du priset lika på ${n} stycken?`]] }); },
  dubbelt(){ const s=pick(SAKER), a=rnd(2,6), p=rnd(2,9), A=a*p, ans=2*A;
    return numQ({ prompt:`${a} ${s.fl} kostar ${A} kr. Vad kostar ${2*a} ${s.fl}?`, answer:ans,
      figure:tabell([[`Antal ${s.fl}`,a,2*a],['Pris (kr)',A,'?']], `En tabell. ${a} ${s.fl} kostar ${A} kr. Priset för ${2*a} ${s.fl} saknas.`),
      hints:[`Hur många gånger fler är ${2*a} än ${a}?`,`${2*a} är dubbelt så många som ${a}. Då kostar det dubbelt så mycket: ${A} · 2.`],
      solution:`Dubbelt så många kostar dubbelt så mycket: ${A} · 2 = ${ans} kr.`,
      wrongs:[[A+a,`Du lade till ${a}. Om du köper dubbelt så många, hur mycket kostar det då?`]] }); },
  halften(){ const s=pick(SAKER), a=pick([4,6,8,10]), p=rnd(2,9), A=a*p, ans=A/2;
    return numQ({ prompt:`${a} ${s.fl} kostar ${A} kr. Vad kostar ${a/2} ${s.fl}?`, answer:ans,
      figure:tabell([[`Antal ${s.fl}`,a/2,a],['Pris (kr)','?',A]], `En tabell. ${a} ${s.fl} kostar ${A} kr. Priset för ${a/2} ${s.fl} saknas.`),
      hints:[`Hur stor del av ${a} är ${a/2}?`,`${a/2} är hälften av ${a}. Då kostar det hälften: ${A} / 2.`],
      solution:`Hälften så många kostar hälften så mycket: ${A} / 2 = ${ans} kr.`,
      wrongs:[[2*A,'Blir det fler eller färre? Ska priset bli större eller mindre?'],[A-a/2,`Du drog bort ${a/2}. Om du köper hälften så många, vad händer då med priset?`]] }); },

  /* Spår 2 */
  saknasITabell(){ const s=pick(SAKER), a=rnd(2,5), b=rnd(6,9), p=rnd(3,9), A=a*p, ans=b*p;
    return numQ({ prompt:`Sambandet är proportionellt. ${a} ${s.fl} kostar ${A} kr. Vad kostar ${b} ${s.fl}?`, answer:ans,
      figure:tabell([[`Antal ${s.fl}`,a,b],['Pris (kr)',A,'?']], `En tabell. ${a} ${s.fl} kostar ${A} kr. Priset för ${b} ${s.fl} saknas.`),
      hints:['Vad kostar en? Kan du räkna ut det först?',`${A} / ${a} = ${p} kr per styck. Räkna sedan ${b} · ${p}.`],
      solution:`Pris per styck: ${A} / ${a} = ${p} kr. ${b} · ${p} = ${ans} kr.`,
      wrongs:[[A+(b-a),`Du lade till ${b-a} kr. Men varje ${s.ett} kostar ${p} kr. Vad kostar ${b-a} stycken till?`]] }); },
  viaSteg(){ const s=pick(SAKER), [a,b,g]=pick([[4,6,2],[6,9,3],[8,12,4],[6,4,2],[10,15,5],[9,6,3]]), c=rnd(5,19), A=a/g*c, ans=b/g*c;
    return numQ({ prompt:`Sambandet är proportionellt. ${a} ${s.fl} kostar ${A} kr. Vad kostar ${b} ${s.fl}?`, answer:ans,
      figure:tabell([[`Antal ${s.fl}`,g,a,b],['Pris (kr)','',A,'?']], `En tabell. ${a} ${s.fl} kostar ${A} kr. Priset för ${b} ${s.fl} saknas. Det finns en tom ruta för ${g} ${s.fl}.`),
      hints:[`Finns det ett mindre antal som passar både ${a} och ${b}?`,`Räkna via ${g} ${s.fl}: ${A} / ${a/g} = ${c} kr. Ta sedan gånger ${b/g}.`],
      solution:`${g} ${s.fl} kostar ${A} / ${a/g} = ${c} kr. ${b} ${s.fl} är ${b/g} gånger så många: ${c} · ${b/g} = ${ans} kr.`,
      wrongs:[[A+(b-a),`Du ändrade priset lika mycket som antalet. Men vad kostar ${g} ${s.fl}?`]] }); },
  arProportionellt(){ const p=pick([20,25,30,40,50]), S=pick([20,30,40]), k=pick([10,15,20]), q=pick([10,15,20,25]);
    const prop=`1 st ${p} kr, 2 st ${2*p} kr, 3 st ${3*p} kr`, avg=`1 st ${S+k} kr, 2 st ${S+2*k} kr, 3 st ${S+3*k} kr`, hopp=`1 st ${q} kr, 2 st ${2*q} kr, 3 st ${4*q} kr`;
    return choiceQ({ instr:'Välj det samband som är proportionellt.', prompt:'Tre affärer säljer biljetter. Vilken prislista är proportionell?', options:[prop, avg, hopp], answer:prop,
      hints:['Vad kostar en biljett om du räknar från 2 st? Och från 3 st?','I ett proportionellt samband är priset per styck alltid lika.'],
      solution:`${prop}: priset per styck är ${p} kr hela tiden. I de andra listorna ändras priset per styck.`,
      diagnose: () => 'Dela priset med antalet för varje del av listan. Blir priset för en lika varje gång?' }); },
  hurManga(){ const s=pick(SAKER), p=rnd(3,9), a=rnd(2,5), n=rnd(6,10), A=a*p, har=n*p;
    return numQ({ prompt:`${a} ${s.fl} kostar ${A} kr. Hur många ${s.fl} får du för ${har} kr?`, answer:n,
      figure:tabell([[`Antal ${s.fl}`,a,'?'],['Pris (kr)',A,har]], `En tabell. ${a} ${s.fl} kostar ${A} kr. Hur många som kostar ${har} kr saknas.`),
      hints:['Vad kostar en?',`En kostar ${A} / ${a} = ${p} kr. Hur många gånger ${p} kr får plats i ${har} kr?`],
      solution:`En kostar ${p} kr. ${har} / ${p} = ${n}. Du får ${n} ${s.fl}.`,
      wrongs:[[har-A,`Du räknade hur många kronor mer det är. Hur många ${s.fl} får du för ${har} kr om en kostar ${p} kr?`]] }); },

  /* Spår 3 */
  tvaSatt(){ const s=pick(SAKER), [a,b]=pick([[4,6],[4,10],[6,10],[2,8],[8,6],[6,4]]), c=rnd(5,14)*2+1, A=a/2*c, ans=b/2*c;
    return numQ({ prompt:`Sambandet är proportionellt. ${a} ${s.fl} kostar ${A} kr. Vad kostar ${b} ${s.fl}?`, answer:ans,
      figure:tabell([[`Antal ${s.fl}`,a,b],['Pris (kr)',A,'?']], `En tabell. ${a} ${s.fl} kostar ${A} kr. Priset för ${b} ${s.fl} saknas.`),
      hints:['Priset för en blir inget helt tal. Vilket mindre antal kan du räkna via?',a === 2 ? `2 ${s.fl} kostar ${c} kr. Hur många gånger 2 är ${b}?` : `Räkna via 2 ${s.fl}: ${A} / ${a/2} = ${c} kr. Ta sedan gånger ${b/2}.`],
      solution:`2 ${s.fl} kostar ${c} kr, så ${b} ${s.fl} kostar ${c} · ${b/2} = ${ans} kr. Via en: ${fmt(c/2)} · ${b} = ${ans} kr.`,
      wrongs:[[A+(b-a),'Du ändrade priset lika mycket som antalet. Vad kostar 2 stycken?']] }); },
  taxi(){ const S=pick([30,40,50]), k=pick([8,10,12,15]), d=pick([4,5,6]), ans=S+2*d*k;
    return numQ({ prompt:`En taxiresa kostar ${S} kr i startavgift och ${k} kr per kilometer. Liam tror att ${2*d} km kostar dubbelt så mycket som ${d} km. Vad kostar ${2*d} km?`, answer:ans,
      hints:['Vad betalar du bara en gång, hur långt du än åker?',`${2*d} · ${k} = ${2*d*k} kr för kilometerna. Lägg sedan till startavgiften ${S} kr.`],
      solution:`${2*d} · ${k} + ${S} = ${2*d*k} + ${S} = ${ans} kr. Liam har fel. Startavgiften blir inte dubbelt så stor, så sambandet är inte proportionellt.`,
      wrongs:[[2*(S+d*k),`Det är dubbla priset för ${d} km. Hur många gånger betalar du startavgiften?`],[2*d*k,'Du har inte tagit med startavgiften. Vad kostar det när taxin startar?']] }); },
  bastaKop(){ const c=shuffle([4,5,6,8,10]).slice(0,3), q=shuffle([12,13,14,15,16,17,18]).slice(0,3), t=c.map((x,i)=>x*q[i]);
    const L=['Affär A','Affär B','Affär C'], best=q.indexOf(Math.min(...q));
    return choiceQ({ instr:'Välj den affär som har lägst pris per boll.', prompt:`Elevrådet ska köpa bollar. ${L.map((l,i)=>`${l}: ${c[i]} bollar för ${t[i]} kr.`).join(' ')} Vilken affär har lägst pris per boll?`, options:L, answer:L[best],
      hints:['Vad kostar en boll i varje affär?',`Dela priset med antalet: ${t.map((x,i)=>`${x} / ${c[i]}`).join(', ')}.`],
      solution:`${L.map((l,i)=>`${l}: ${t[i]} / ${c[i]} = ${q[i]} kr`).join('. ')}. ${L[best]} har lägst pris per boll.`,
      diagnose: () => 'Lägst totalpris betyder inte lägst pris per boll. Vad kostar en boll i affären du valde?' }); },
  hittaFelet(){ const a=pick([2,3,4]), b=a+rnd(1,4), p=rnd(8,15), A=a*p, sara=A+(b-a), ans=b*p;
    return numQ({ prompt:`Sara säger: ”${a} kg äpplen kostar ${A} kr. Då kostar ${b} kg ${sara} kr.” Sambandet är proportionellt. Vad kostar ${b} kg?`, answer:ans,
      hints:['Vad kostar 1 kg?',`1 kg kostar ${A} / ${a} = ${p} kr. Räkna sedan ${b} · ${p}.`],
      solution:`1 kg kostar ${p} kr. ${b} · ${p} = ${ans} kr. Sara lade till ${b-a} kr, men varje kilo kostar ${p} kr.`,
      wrongs:[[sara,`Det är Saras svar. Sara lade till ${b-a} kr. Vad kostar varje kilo?`]] }); }
};

/* ---------- Del 2: Recept för fler (matematik-ak5-recept-for-fler) ---------- */
const RATT = [['grönsakssoppa','dl vatten'],['pannkakor','dl mjölk'],['gröt','dl havregryn'],['risgryn','dl ris']];
/* Rimlig mängd per person i dl: soppa 2–3 dl vatten, pannkakor 1–2 dl mjölk, gröt och ris 0,5–1 dl */
const PER_PERSON = { 'dl vatten':[2,3], 'dl mjölk':[1,1.5,2], 'dl havregryn':[0.5,1], 'dl ris':[0.5,1] };
const perPerson = e => pick(PER_PERSON[e]);
const Rc = {
  /* Spår 1 */
  dubbla(){ const [r,e]=pick(RATT), p=pick([2,3]), q=perPerson(e), a=p*q, ans=2*a;
    return numQ({ instr:BARA, prompt:`Ett påhittat recept på ${r} för ${p} personer har ${fmt(a)} ${e}. Hur många deciliter behövs till ${2*p} personer?`, answer:ans,
      hints:[`Hur många gånger fler är ${2*p} personer än ${p}?`,`Det är dubbelt så många personer. Ta allt gånger 2: ${fmt(a)} · 2.`],
      solution:`${2*p} personer är dubbelt så många. ${fmt(a)} · 2 = ${fmt(ans)} dl.`,
      wrongs:[[a+p,`Du lade till ${p}. När det blir dubbelt så många personer, vad gör du då med allt i receptet?`]] }); },
  halvera(){ const p=pick([4,6,8]), q=rnd(1,3), a=p*q, ans=a/2;
    return numQ({ instr:BARA, prompt:`Ett påhittat recept på soppa för ${p} personer har ${a} morötter. Hur många morötter behövs till ${p/2} personer?`, answer:ans,
      hints:[`Hur stor del av ${p} är ${p/2}?`,`${p/2} personer är hälften. Dela allt med 2: ${a} / 2.`],
      solution:`Hälften så många personer behöver hälften så mycket. ${a} / 2 = ${ans} morötter.`,
      wrongs:[[2*a,'Blir det fler eller färre personer? Ska det bli fler eller färre morötter?'],[a-p/2,`Du drog bort ${p/2}. Vad gör du med allt när det blir hälften så många?`]] }); },
  vadGorDu(){ const p=pick([2,3,4]), k=pick([2,3,4]), n=p*k, r=`Tar gånger ${k}`;
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Ett recept är för ${p} personer. Du ska räkna för ${n} personer. Vad gör du med allt i receptet?`, options:[r, `Lägger till ${n-p}`, `Tar gånger ${n}`], answer:r,
      hints:[`Hur många gånger fler är ${n} än ${p}?`,`${p} · ${k} = ${n}. Allt i receptet ändras lika många gånger.`],
      solution:`${n} personer är ${k} gånger så många som ${p}. Därför tar du allt gånger ${k}.`,
      diagnose: () => `I ett recept lägger vi inte till. Hur många gånger fler personer blir det?` }); },
  viaEn(){ const [r,e]=pick(RATT), p=pick([2,3,4]), q=perPerson(e), a=p*q, n=pick([5,6,7].filter(x=>x!==p)), ans=n*q;
    return numQ({ instr:BARA, prompt:`Ett påhittat recept på ${r} för ${p} personer har ${fmt(a)} ${e}. Hur många deciliter behövs till ${n} personer?`, answer:ans,
      figure:tabell([['Personer',p,1,n],['Deciliter',fmt(a),'?','?']], `En tabell. ${p} personer behöver ${fmt(a)} deciliter. Deciliter för 1 person och för ${n} personer saknas.`),
      hints:['Hur mycket behöver 1 person?',`${fmt(a)} / ${p} = ${fmt(q)} dl till 1 person. Ta sedan gånger ${n}.`],
      solution:`1 person: ${fmt(a)} / ${p} = ${fmt(q)} dl. ${n} personer: ${n} · ${fmt(q)} = ${fmt(ans)} dl.`,
      wrongs:[[a+(n-p),`Du lade till ${n-p}. Hur mycket behöver 1 person?`]] }); },

  /* Spår 2 */
  sexPersoner(){ const [r,e]=pick(RATT), [p,n,g]=pick([[4,6,2],[6,4,2],[6,9,3],[2,5,1],[4,10,2]]), q=perPerson(e), a=p*q, ans=n*q;
    return numQ({ instr:BARA, prompt:`Ett påhittat recept på ${r} för ${p} personer har ${fmt(a)} ${e}. Hur många deciliter behövs till ${n} personer?`, answer:ans,
      hints:['Välj en väg: via 1 person eller via ett smidigt steg. Vilket antal personer passar?', g===1 ? `${fmt(a)} / ${p} = ${fmt(q)} dl per person. Ta sedan gånger ${n}.` : `Via ${g} personer: ${fmt(a)} / ${p/g} = ${fmt(g*q)} dl. Ta sedan gånger ${n/g}.`],
      solution:`1 person behöver ${fmt(a)} / ${p} = ${fmt(q)} dl. ${n} personer: ${n} · ${fmt(q)} = ${fmt(ans)} dl.`,
      wrongs:[[a+(n-p),'Allt i receptet ändras lika många gånger. Vi lägger inte till. Hur mycket behöver 1 person?']] }); },
  farre(){ const m=rnd(3,6), a=4*m, n=pick([2,6]), ans=n/2*m;
    return numQ({ instr:BARA, prompt:`En påhittad soppa för 8 personer har ${a} dl vatten. Hur mycket vatten behövs till ${n} personer?`, answer:ans,
      hints:['Hur mycket behövs till 2 personer? 2 är en fjärdedel av 8.',`2 personer: ${a} / 4 = ${m} dl.${n===6 ? ` 6 personer är 3 gånger så många: ${m} · 3.` : ''}`],
      solution: n===2 ? `2 personer är en fjärdedel av 8. ${a} / 4 = ${ans} dl.` : `2 personer: ${a} / 4 = ${m} dl. 6 personer: ${m} · 3 = ${ans} dl.`,
      wrongs:[[a-(8-n),`Du drog bort ${8-n}. Vi drar inte bort, vi delar. Hur mycket behövs till 2 personer?`]] }); },
  gramPerPerson(){ const g=pick([120,125,135,145,150,160]), n=rnd(3,8), ans=g*n;
    return numQ({ instr:BARA, prompt:`En påhittad gryta behöver ${g} g grönsaker per person. Hur många gram behövs till ${n} personer?`, answer:ans,
      hints:['Per person betyder för en person. Vilket räknesätt behöver du?',`Dela upp talet: ${n} · 100 = ${n*100} och ${n} · ${g-100} = ${n*(g-100)}. Lägg ihop.`],
      solution:`${n} · ${g} = ${n*100} + ${n*(g-100)} = ${numSp(ans)} g.`,
      wrongs:[[g+n,`Du lade till ${n}. Varje person behöver ${g} g. Hur mycket blir det för ${n} personer?`]] }); },
  lokar(){ const p=pick([4,6,8]), lok=p/2, n=pick([2,6,10,12,14].filter(x=>x!==p)), ans=n/2;
    return numQ({ instr:BARA, prompt:`Ett påhittat recept för ${p} personer har ${lok} lökar. Hur många lökar behövs till ${n} personer?`, answer:ans,
      hints:['Hur många personer räcker en lök till?',`${p} / ${lok} = 2. En lök räcker till 2 personer. Räkna ${n} / 2.`],
      solution:`En lök räcker till 2 personer. ${n} / 2 = ${ans} lökar.`,
      wrongs:[[lok+(n-p),'Allt ändras lika många gånger. Hur många personer räcker en lök till?']] }); },

  /* Spår 3 */
  smidigVag(){ const [p,n]=pick([[6,9],[4,6],[8,12],[10,15],[6,4],[9,6]]), g=gcd(p,n), j=rnd(1,4), a=j*(p/g), ans=j*(n/g);
    return numQ({ instr:BARA, prompt:`Ett påhittat recept för ${p} personer har ${a} lökar. Hur många lökar behövs till ${n} personer?`, answer:ans,
      hints:[`Via 1 person blir det delar av en lök. Vilket mindre antal personer passar både ${p} och ${n}?`,`Räkna via ${g} personer: ${a} / ${p/g} = ${j} ${j===1?'lök':'lökar'}. Ta sedan gånger ${n/g}.`],
      solution:`${g} personer behöver ${a} / ${p/g} = ${j} ${j===1?'lök':'lökar'}. ${n} personer är ${n/g} gånger så många: ${j} · ${n/g} = ${ans} lökar.`,
      wrongs:[[a+(n-p),`Allt ändras lika många gånger. Vad behöver ${g} personer?`]] }); },
  baklanges(){ const q=pick([2,3]), p=pick([2,4,6]), n=pick([3,5,7,8,9,10].filter(x=>x!==p)), rec=p*q, anv=n*q;
    return numQ({ instr:BARA, prompt:`Någon räknade om ett påhittat recept för ${p} personer. Hen använde ${anv} dl vatten. I receptet står det ${rec} dl vatten. För hur många personer räknade hen?`, answer:n,
      hints:['Hur mycket vatten är det per person i receptet?',`${rec} / ${p} = ${q} dl per person. Hur många gånger ${q} dl blir ${anv} dl?`],
      solution:`${rec} / ${p} = ${q} dl per person. ${anv} / ${q} = ${n} personer.`,
      wrongs:[[anv,'Det är antalet deciliter. Hur många personer räcker det till?'],[p+(anv-rec),'Du lade till skillnaden i deciliter. Hur mycket vatten behöver varje person?']] }); },
  samsSatt(){ const p=pick([2,3]), k=pick([2,3,4]), n=p*k, a=pick([2,3,4,5].filter(x=>x!==p)), sam=a+n-p, ans=a*k;
    return numQ({ instr:BARA, prompt:`Sam räknar om ett recept från ${p} till ${n} personer. Sam lägger till ${n-p} av allt, så ${a} dl vatten blir ${sam} dl. Hur många deciliter är rätt?`, answer:ans,
      hints:[`Hur många gånger fler är ${n} personer än ${p}?`,`${n} är ${k} gånger så många som ${p}. Ta ${a} · ${k}.`],
      solution:`${n} personer är ${k} gånger så många. ${a} · ${k} = ${ans} dl. Sam lade till, men allt ska ändras lika många gånger.`,
      wrongs:[[sam,`Det är Sams svar. Sam lade till ${n-p}. Hur många gånger fler personer blir det?`]] }); },
  morotter(){ const p=pick([2,4]), n=pick([3,5,6,7,9]), q=pick([2,3]), c=pick([1,2]), ans=p*c;
    return numQ({ instr:BARA, prompt:`Någon räknade om ett påhittat recept för ${p} personer och fick ${n*q} dl vatten och ${n*c} morötter. I receptet står det ${p*q} dl vatten. Hur många morötter står det i receptet?`, answer:ans,
      hints:['Ta först reda på hur många personer hen räknade för.',`${p*q} / ${p} = ${q} dl per person, så ${n*q} dl räcker till ${n} personer. Hur många morötter är det per person?`],
      solution:`Hen räknade för ${n*q} / ${q} = ${n} personer. ${n*c} / ${n} = ${c} ${c===1?'morot':'morötter'} per person. Receptet för ${p} personer: ${p} · ${c} = ${ans} morötter.`,
      wrongs:[[n*c,`Det är antalet i det omräknade receptet. Hur många behövs till ${p} personer?`]] }); }
};

/* ---------- Del 3: Jämförpris (matematik-ak5-jamforpris) ---------- */
const VARA_KG = ['ris','fågelfrö','mjöl','havregryn'], VARA_L = ['diskmedel','handtvål','saft'];
const J = {
  /* Spår 1 */
  mindrePase(){ const v=pick(VARA_KG), [g,f]=pick([[500,2],[250,4]]), Pr=rnd(6,20), ans=Pr*f;
    return numQ({ instr:BARA, prompt:`En påhittad påse ${v} med ${g} g kostar ${Pr} kr. Vad är jämförpriset i kronor per kilo?`, answer:ans,
      hints:[`1 kg är 1 000 g. Hur många påsar på ${g} g blir 1 kg?`,`${f} påsar blir 1 kg. Räkna ${f} · ${Pr}.`],
      solution:`${f} påsar på ${g} g blir 1 kg. ${f} · ${Pr} = ${ans} kr/kg.`,
      wrongs:[[Pr,'Det är priset för en påse. Hur många påsar blir 1 kg?']] }); },
  liter(){ const v=pick(VARA_L), Pr=rnd(8,25), ans=2*Pr;
    return numQ({ instr:BARA, prompt:`En påhittad flaska ${v} med 500 ml kostar ${Pr} kr. Vad är jämförpriset i kronor per liter?`, answer:ans,
      hints:['1 liter är 1 000 ml. Hur många flaskor på 500 ml blir 1 liter?',`2 flaskor blir 1 liter. Räkna 2 · ${Pr}.`],
      solution:`2 flaskor på 500 ml blir 1 liter. 2 · ${Pr} = ${ans} kr/l.`,
      wrongs:[[Pr,'Det är priset för en flaska. Hur många flaskor blir 1 liter?']] }); },
  storrePase(){ const v=pick(VARA_KG), kg=pick([2,3]), q=rnd(10,30), Pr=kg*q;
    return numQ({ instr:BARA, prompt:`En påhittad påse ${v} med ${kg} kg kostar ${Pr} kr. Vad är jämförpriset i kronor per kilo?`, answer:q,
      hints:['Är påsen större eller mindre än 1 kg?',`Påsen är ${kg} kg. Dela priset: ${Pr} / ${kg}.`],
      solution:`${Pr} / ${kg} = ${q} kr/kg.`,
      wrongs:[[Pr*kg,'Du tog gånger. Är påsen större eller mindre än 1 kg?'],[Pr,'Det är priset för hela påsen. Vad kostar 1 kg?']] }); },
  vilkenPase(){ const v=pick(VARA_KG), Pr=rnd(10,20), A=2*Pr, B=A+pick([-6,-4,-2,2,4,6]);
    const opt=['Påse A','Påse B','De kostar lika mycket per kilo'], ans=A<B?opt[0]:opt[1];
    return choiceQ({ instr:'Välj den påse som har lägst jämförpris.', prompt:`Påse A: 500 g ${v} för ${Pr} kr. Påse B: 1 kg ${v} för ${B} kr. Vilken påse har lägst jämförpris?`, options:opt, answer:ans,
      hints:['Vad skulle 1 kg av påse A kosta?',`2 påsar A blir 1 kg: 2 · ${Pr} = ${A} kr/kg. Jämför med ${B} kr/kg.`],
      solution:`Påse A: 2 · ${Pr} = ${A} kr/kg. Påse B: ${B} kr/kg. ${ans} har lägst jämförpris.`,
      diagnose: () => 'Påse A är bara ett halvt kilo. Vad kostar 1 kg av påse A?' }); },

  /* Spår 2 */
  storSack(){ const kg=pick([4,5,6]), q=rnd(12,30), Pr=kg*q;
    return numQ({ instr:BARA, prompt:`En påhittad säck hundmat med ${kg} kg kostar ${Pr} kr. Räkna ut jämförpriset i kronor per kilo.`, answer:q,
      hints:['Säcken är större än 1 kg. Ska du ta gånger eller dela?',`Dela priset med antalet kilo: ${Pr} / ${kg}.`],
      solution:`${Pr} / ${kg} = ${q} kr/kg.`,
      wrongs:[[Pr*kg,'Du tog gånger. Säcken är större än 1 kg. Hur får du priset för 1 kg?'],[Pr,'Det är priset för hela säcken. Vad kostar 1 kg?']] }); },
  tvaSackar(){ const [a,b]=shuffle([9,10,11,12,13,14]).slice(0,2), A=6*a, B=10*b;
    const opt=['Säcken med 6 kg','Säcken med 10 kg','De har samma jämförpris'], ans=a<b?opt[0]:opt[1];
    return choiceQ({ instr:'Välj den säck som har lägst jämförpris.', prompt:`Påhittad kattsand: 6 kg för ${A} kr eller 10 kg för ${B} kr. Vilken har lägst jämförpris?`, options:opt, answer:ans,
      hints:['Räkna jämförpriset för båda säckarna. Vad kostar 1 kg?',`${A} / 6 och ${B} / 10.`],
      solution:`6 kg: ${A} / 6 = ${a} kr/kg. 10 kg: ${B} / 10 = ${b} kr/kg. ${ans} har lägst jämförpris.`,
      diagnose: () => 'Den största säcken är inte alltid billigast per kilo. Vad kostar 1 kg i varje säck?' }); },
  perStyck(){ const [a,b]=shuffle([5,6,7,8,9]).slice(0,2), lo=Math.min(a,b), hi=Math.max(a,b);
    return numQ({ instr:BARA, prompt:`Påhittade batterier: 12 st för ${12*a} kr eller 4 st för ${4*b} kr. Räkna jämförpriset per styck för båda. Vilket jämförpris är lägst, i kronor per styck?`, answer:lo,
      hints:['Jämförpris per styck är priset för ett batteri. Vilket räknesätt behöver du?',`${12*a} / 12 och ${4*b} / 4.`],
      solution:`12 st: ${12*a} / 12 = ${a} kr/st. 4 st: ${4*b} / 4 = ${b} kr/st. Lägst är ${lo} kr/st.`,
      wrongs:[[hi,'Det är jämförpriset för den andra förpackningen. Vilket är lägst?']] }); },
  smaGram(){ const v=pick(VARA_KG), [g,f]=pick([[250,4],[200,5],[100,10]]), Pr=rnd(5,15), ans=Pr*f;
    return numQ({ instr:BARA, prompt:`En påhittad påse ${v} med ${g} g kostar ${Pr} kr. Vad är jämförpriset i kronor per kilo?`, answer:ans,
      hints:[`Påsen är mindre än 1 kg. Hur många påsar på ${g} g blir 1 000 g?`,`1 000 / ${g} = ${f}. Räkna ${f} · ${Pr}.`],
      solution:`${f} påsar på ${g} g blir 1 kg. ${f} · ${Pr} = ${ans} kr/kg.`,
      wrongs:[[Pr,'Det är priset för en påse. Hur många påsar blir 1 kg?']] }); },

  /* Spår 3 */
  storpack(){ const n=rnd(26,36), s=n+pick([-4,-3,-2,-1,1,2,3,4]);
    const opt=['Storpacket','Den vanliga förpackningen','De har samma jämförpris'], ans=s<n?opt[0]:opt[1];
    return choiceQ({ instr:'Välj den förpackning som har lägst jämförpris.', prompt:`En påhittad affär skriver: ”Storpack! 3 kg tvättmedel för ${3*s} kr.” Den vanliga förpackningen är 1 kg för ${n} kr. Vilken har lägst jämförpris?`, options:opt, answer:ans,
      hints:['Vad kostar 1 kg i storpacket?',`${3*s} / 3 = ${s} kr/kg. Jämför med ${n} kr/kg.`],
      solution:`Storpacket: ${3*s} / 3 = ${s} kr/kg. Den vanliga: ${n} kr/kg. ${ans} har lägst jämförpris. Storpack är inte alltid billigast.`,
      diagnose: () => 'Dela storpackets pris med 3. Är det lägre eller högre än priset för den vanliga?' }); },
  ta3(){ const Pr=pick([18,21,24,27,30]), del=2*Pr/3, ans=4*del;
    return numQ({ instr:BARA, prompt:`En påhittad flaska schampo med 250 ml kostar ${Pr} kr. Erbjudande: ta 3, betala för 2. Vad blir jämförpriset i kronor per liter med erbjudandet?`, answer:ans,
      hints:['Hur många milliliter får du, och hur mycket betalar du?',`Du får 750 ml för ${2*Pr} kr. Då kostar 250 ml ${2*Pr} / 3 = ${del} kr. 1 liter är 4 · 250 ml.`],
      solution:`750 ml för ${2*Pr} kr. 250 ml kostar ${del} kr. 1 liter: 4 · ${del} = ${ans} kr/l. Utan erbjudandet är det 4 · ${Pr} = ${4*Pr} kr/l.`,
      wrongs:[[4*Pr,'Det är jämförpriset utan erbjudandet. Hur mycket betalar du för 750 ml?'],[2*Pr,'Det är vad du betalar för 3 flaskor. Hur många milliliter är det, och hur många är 1 liter?']] }); },
  halvaKilo(){ const w=pick([1.5,2.5]), h=w*2, m=rnd(4,10), Pr=h*m, ans=2*m;
    return numQ({ instr:BARA, prompt:`En påhittad påse lök med ${fmt(w)} kg kostar ${Pr} kr. Vad är jämförpriset i kronor per kilo?`, answer:ans,
      hints:['Hur många halva kilon är påsen?',`${fmt(w)} kg är ${h} halva kilon. Ett halvt kilo kostar ${Pr} / ${h} = ${m} kr. Vad kostar då 1 kg?`],
      solution:`Ett halvt kilo kostar ${Pr} / ${h} = ${m} kr. 1 kg kostar 2 · ${m} = ${ans} kr/kg.`,
      wrongs:[[Pr,'Det är priset för hela påsen. Vad kostar 1 kg?'],[m,'Det är priset för ett halvt kilo. Vad kostar 1 kg?']] }); },
  citroner(){ const a=rnd(4,7), Pr=4*a, b=pick([3,4,5,6,7,8].filter(x=>x!==a)), Q=5*b;
    const opt=['Påse A','Påse B','De kostar lika mycket per citron'], ans=a<b?opt[0]:opt[1];
    return choiceQ({ instr:'Välj den påse som är billigast per citron.', prompt:`Påse A: 500 g citroner för ${Pr} kr. Påse B: 5 citroner för ${Q} kr. En citron väger ungefär 125 g. Vilken påse är billigast per citron?`, options:opt, answer:ans,
      hints:['Påse A har pris per kilo och påse B pris per styck. Hur många citroner finns i påse A?','500 / 125 = 4 citroner. Vad kostar en citron i varje påse?'],
      solution:`Påse A: 4 citroner för ${Pr} kr, alltså ${a} kr/st. Påse B: ${Q} / 5 = ${b} kr/st. ${ans} är billigast per citron.`,
      diagnose: () => 'Räkna samma enhet för båda påsarna: kronor per citron. Hur många citroner är 500 g?' }); }
};

/* ---------- Del 4: Grafen berättar (matematik-ak5-lasa-grafer) ---------- */
const NAMN = ['Amira','Elias','Noah','Sara','Liam','Hiba','Omar','Maja'];
const TIMMAR = [0,4,8,12,16,20,24];
function tempKurva(platt){
  const low=pick([2,4,6]), d=pick([8,10,12]), high=low+d, half=low+2*Math.round(d/4), p12=Math.random()<.5;
  const v=[low+2, low, half, p12?high:high-2, p12?high-2:high, half, platt?half:low+2];
  return { v, high, hHigh: p12?12:16 };
}
const tempGraf = (v, info=true) => graf({ linjer:[{pts:TIMMAR.map((h,i)=>[h,v[i]])}], xmax:24, ymax:20, xstep:4, ystep:2, ylabStep:4, xlab:'Klockan', ylab:'Temperatur (°C)',
  aria:`En graf över temperaturen under ett dygn, med klockan från 0 till 24 och temperaturen från 0 till 20 grader.${info ? ` Linjen går genom ${TIMMAR.map((h,i)=>`${v[i]} grader klockan ${h}`).join(', ')}.` : ''}` });
function cykelKurva(villkor){
  let t1, p, r2, d1, d2, ok=false;
  while (!ok) { t1=pick([10,20]); p=pick([10,20]); r2=pick([10,20]); d1=pick([3,4,5,6]); d2=d1+pick([3,4,5,6]);
    ok = t1+p+r2 <= 50 && d2 <= 12 && (!villkor || villkor({t1,p,r2,d1,d2})); }
  const pts=[[0,0],[t1,d1],[t1+p,d1],[t1+p+r2,d2],[60,d2]];
  return { t1, p, r2, d1, d2, pts, v1:d1/t1, v2:(d2-d1)/r2 };
}
const cykelGraf = (c, namn) => graf({ linjer:[{pts:c.pts}], xmax:60, ymax:12, xstep:10, ystep:1, ylabStep:2, xlab:'Tid (minuter)', ylab:'Sträcka (km)',
  aria:`En graf över ${namn}s cykeltur, med tid från 0 till 60 minuter och sträcka från 0 till 12 km. Linjen går genom ${c.pts.map(p=>`${p[1]} km vid ${p[0]} minuter`).join(', ')}.` });
const G = {
  /* Spår 1 */
  lasaAv(){ const { v }=tempKurva(false), i=rnd(0,6), h=TIMMAR[i];
    return numQ({ prompt:`Hur varmt var det klockan ${h}?`, answer:v[i], figure:tempGraf(v),
      hints:[`Hitta ${h} på den vågräta axeln. Vart kommer du om du går rakt upp till linjen?`,'Gå sedan rakt åt vänster till den lodräta axeln och läs av temperaturen.'],
      solution:`Klockan ${h} var det ${v[i]} grader.`,
      wrongs:[[h,'Det är klockslaget. Vilken temperatur står till vänster, i höjd med linjen?']] }); },
  varmast(){ const { v, high, hHigh }=tempKurva(false);
    return numQ({ instr:'Skriv klockslaget som ett tal, till exempel 9.', prompt:'Vilken tid på dygnet var det varmast?', answer:hHigh, figure:tempGraf(v),
      hints:['Var är linjen som högst?',`Den högsta punkten är vid ${high} grader. Gå rakt ner till den vågräta axeln.`],
      solution:`Linjen är högst klockan ${hHigh}. Då var det ${high} grader.`,
      wrongs:[[high,'Det är temperaturen. Vilket klockslag står under den högsta punkten?']] }); },
  okarMinskar(){ const platt=Math.random()<.4, { v }=tempKurva(platt), i=platt && Math.random()<.5 ? 5 : rnd(0,5), a=TIMMAR[i], b=TIMMAR[i+1];
    const opt=['Temperaturen ökade','Temperaturen minskade','Temperaturen var oförändrad'], ans=v[i+1]>v[i]?opt[0]:v[i+1]<v[i]?opt[1]:opt[2];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Vad hände med temperaturen mellan klockan ${a} och ${b}?`, options:opt, answer:ans, figure:tempGraf(v),
      hints:[`Titta på linjen mellan ${a} och ${b}. Går den uppåt, nedåt eller rakt fram?`,'Uppåt betyder att det ökar. Nedåt betyder att det minskar. Vågrätt betyder oförändrat.'],
      solution:`Klockan ${a} var det ${v[i]} grader och klockan ${b} var det ${v[i+1]} grader. ${ans}.`,
      diagnose: () => 'Läs av temperaturen vid båda klockslagen. Blev det fler eller färre grader?' }); },
  cykelLasaAv(){ const c=cykelKurva(), n=pick(NAMN), tider=[c.t1, c.t1+c.p, c.t1+c.p+c.r2, 60], t=pick(tider), ans=c.pts.find(p=>p[0]===t)[1];
    return numQ({ instr:BARA, prompt:`Grafen visar ${n}s cykeltur. Hur långt hade ${n} cyklat efter ${t} minuter?`, answer:ans, figure:cykelGraf(c, n),
      hints:[`Hitta ${t} minuter på den vågräta axeln. Gå rakt upp till linjen.`,'Gå sedan rakt åt vänster och läs av sträckan i kilometer.'],
      solution:`Efter ${t} minuter hade ${n} cyklat ${ans} km.`,
      wrongs:[[t,'Det är tiden. Hur många kilometer står till vänster, i höjd med linjen?']] }); },

  /* Spår 2 */
  paus(){ const c=cykelKurva(), n=pick(NAMN);
    return numQ({ instr:'Skriv svaret som ett tal (minuter).', prompt:`Grafen visar ${n}s cykeltur. Hur många minuter tog ${n} paus?`, answer:c.p, figure:cykelGraf(c, n),
      hints:['Hur ser linjen ut när man står still? Sträckan ökar inte.',`Linjen är vågrät från ${c.t1} till ${c.t1+c.p} minuter. Hur lång tid är det?`],
      solution:`Linjen är vågrät mellan ${c.t1} och ${c.t1+c.p} minuter. Pausen var ${c.t1+c.p} − ${c.t1} = ${c.p} minuter.`,
      wrongs:[[c.t1+c.p,'Det är när pausen slutar. När började den?'],[c.t1,'Det är när pausen börjar. Hur länge var linjen vågrät?']] }); },
  fortast(){ const c=cykelKurva(x => x.d1/x.t1 !== (x.d2-x.d1)/x.r2), n=pick(NAMN);
    const opt=['Före pausen','Efter pausen','Under pausen'], ans=c.v1>c.v2?opt[0]:opt[1];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Grafen visar ${n}s cykeltur. När cyklade ${n} fortast?`, options:opt, answer:ans, figure:cykelGraf(c, n),
      hints:['Var är linjen brantast?','Ju brantare linjen är, desto längre kommer man på samma tid.'],
      solution:`Före pausen: ${c.d1} km på ${c.t1} minuter. Efter pausen: ${c.d2-c.d1} km på ${c.r2} minuter. Linjen är brantast ${ans.toLowerCase()}.`,
      diagnose: () => 'Under pausen står man still. Räkna hur många kilometer det blir på 10 minuter före och efter pausen.' }); },
  okning(){ const { v }=tempKurva(false), par=[];
    for (let i=0;i<7;i++) for (let j=i+1;j<7;j++) if (v[j]>v[i] && j-i<=3) par.push([i,j]);
    const [i,j]=pick(par), a=TIMMAR[i], b=TIMMAR[j], ans=v[j]-v[i];
    return numQ({ prompt:`Hur många grader ökade temperaturen mellan klockan ${a} och ${b}?`, answer:ans, figure:tempGraf(v),
      hints:['Läs av temperaturen vid båda klockslagen. Hur stor är skillnaden?',`Klockan ${a}: ${v[i]} grader. Klockan ${b}: ${v[j]} grader. Räkna ${v[j]} − ${v[i]}.`],
      solution:`${v[j]} − ${v[i]} = ${ans} grader.`,
      wrongs:[[v[j],`Det är temperaturen klockan ${b}. Hur mycket högre är den än klockan ${a}?`]] }); },
  minskade(){ const { v }=tempKurva(false), ned=[], upp=[];
    for (let i=0;i<6;i++) (v[i+1]<v[i] ? ned : upp).push(i);
    const r=pick(ned), andra=shuffle(upp).slice(0,2), txt=i=>`Mellan klockan ${TIMMAR[i]} och ${TIMMAR[i+1]}`;
    return choiceQ({ instr:'Välj den tid då temperaturen minskade.', prompt:'Under vilken tid minskade temperaturen?', options:[txt(r), ...andra.map(txt)], answer:txt(r), figure:tempGraf(v),
      hints:['När temperaturen minskar, åt vilket håll går linjen?','Leta efter en del där linjen går nedåt från vänster till höger.'],
      solution:`${txt(r)} går linjen nedåt, från ${v[r]} till ${v[r+1]} grader. Då minskade temperaturen.`,
      diagnose: () => 'Läs linjen från vänster till höger. Går den uppåt eller nedåt i den del du valde?' }); },

  /* Spår 3 */
  fartEfter(){ const c=cykelKurva(x => (x.d2-x.d1) % (x.r2/10) === 0), n=pick(NAMN), ans=(c.d2-c.d1)/(c.r2/10);
    return numQ({ instr:BARA, prompt:`Grafen visar ${n}s cykeltur. Hur många kilometer cyklade ${n} per 10 minuter efter pausen?`, answer:ans, figure:cykelGraf(c, n),
      hints:['Hur långt cyklade hen efter pausen, och hur lång tid tog det?', c.r2===10 ? `Efter pausen: från ${c.d1} km till ${c.d2} km, under 10 minuter. Hur stor är skillnaden?` : `Efter pausen: från ${c.d1} km till ${c.d2} km, under ${c.r2} minuter. Hur många gånger 10 minuter är det?`],
      solution: c.r2===10 ? `Efter pausen: ${c.d2} − ${c.d1} = ${ans} km på 10 minuter.` : `${c.d2} − ${c.d1} = ${c.d2-c.d1} km på ${c.r2} minuter. ${c.r2} minuter är ${c.r2/10} gånger 10 minuter. ${c.d2-c.d1} / ${c.r2/10} = ${ans} km per 10 minuter.`,
      wrongs: c.r2===10 ? [[c.d2,'Det är hela sträckan. Hur långt cyklade hen bara efter pausen?']] : [[c.d2-c.d1,`Det är sträckan på ${c.r2} minuter. Hur långt blir det på 10 minuter?`],[c.d2,'Det är hela sträckan. Hur långt cyklade hen bara efter pausen?']] }); },
  berattelse(){ const n=pick(NAMN), k=pick([1,2]);
    const S=[
      { pts:[[0,0],[10,k],[20,k],[30,0]], txt:`${n} går till affären, handlar en stund och går hem igen.` },
      { pts:[[0,0],[10,k],[20,k],[30,2*k]], txt:`${n} går en bit, väntar på en kompis och går sedan vidare.` },
      { pts:[[0,0],[10,2*k],[30,3*k]], txt:`${n} springer först och går sedan resten av vägen.` }
    ], r=pick(S);
    return choiceQ({ instr:'Välj den berättelse som passar grafen.', prompt:`Grafen visar hur långt hemifrån ${n} är. Vilken berättelse passar?`, options:S.map(s=>s.txt), answer:r.txt,
      figure:graf({ linjer:[{pts:r.pts}], xmax:30, ymax:3*k, xstep:5, ystep:k===1?0.5:1, xlabStep:10, ylabStep:k, xlab:'Tid (minuter)', ylab:'Avstånd hemifrån (km)',
        aria:`En graf över avståndet hemifrån, med tid från 0 till 30 minuter. Linjen går genom ${r.pts.map(p=>`${p[1]} km vid ${p[0]} minuter`).join(', ')}.` }),
      hints:['Vad betyder en vågrät linje? Och en linje som går nedåt?','Vågrätt betyder att man står still. Nedåt betyder att man kommer närmare hemmet. Brantare betyder fortare.'],
      solution:`Grafen passar: ”${r.txt}”`,
      diagnose: () => 'Följ linjen bit för bit från vänster. Vad gör personen i varje del?' }); },
  tvaLinjer(){ const [A,B]=shuffle(NAMN).slice(0,2), a=pick([2,3]), b=a-1, t=pick([20,30,40]), ans=(a-b)*t/10;
    return numQ({ instr:BARA, prompt:`Grafen visar hur långt ${A} och ${B} har cyklat. Hur många kilometer längre hade ${A} cyklat än ${B} efter ${t} minuter?`, answer:ans,
      figure:graf({ linjer:[{pts:[[0,0],[40,4*a]], namn:A},{pts:[[0,0],[40,4*b]], namn:B, streckad:true}], xmax:40, ymax:12, xstep:10, ystep:1, ylabStep:2, xlab:'Tid (minuter)', ylab:'Sträcka (km)',
        aria:`En graf med två linjer, tid från 0 till 40 minuter och sträcka från 0 till 12 km. ${A}s linje går från 0 till ${4*a} km. ${B}s streckade linje går från 0 till ${4*b} km.` }),
      hints:[`Läs av båda linjerna vid ${t} minuter. Hur långt hade var och en cyklat?`,`${A}: ${a*t/10} km. ${B}: ${b*t/10} km. Räkna skillnaden.`],
      solution:`Efter ${t} minuter: ${A} ${a*t/10} km och ${B} ${b*t/10} km. ${a*t/10} − ${b*t/10} = ${ans} km.`,
      wrongs:[[a*t/10,`Det är hur långt ${A} hade cyklat. Hur långt hade ${B} cyklat?`],[b*t/10,`Det är hur långt ${B} hade cyklat. Hur mycket längre hade ${A} cyklat?`]] }); },
  branthet(){ const efter=Math.random()<.5, c=cykelKurva(x => efter ? (x.d2-x.d1)/x.r2 > x.d1/x.t1 : (x.d2-x.d1)/x.r2 < x.d1/x.t1), n=pick(NAMN), nar=efter?'efter':'före';
    const r=`${n} cyklade fortare ${nar} pausen`;
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Grafen visar ${n}s cykeltur. Linjen är brantare ${nar} pausen. Vad betyder det?`, options:[r, `${n} cyklade uppför en backe ${nar} pausen`, `${n} stod stilla ${nar} pausen`], answer:r, figure:cykelGraf(c, n),
      hints:['Grafen visar sträcka och tid. Den visar inte hur vägen ser ut. Vad betyder det att linjen är brant?','Brant linje: sträckan ökar mycket på kort tid.'],
      solution:`Före pausen: ${c.d1} km på ${c.t1} minuter. Efter pausen: ${c.d2-c.d1} km på ${c.r2} minuter. Brantare linje betyder högre fart, alltså cyklade ${n} fortare ${nar} pausen.`,
      diagnose: () => 'Grafen visar inte backar. Hur många kilometer blir det på 10 minuter när linjen är brant?' }); }
};

/* ---------- Del 5: Sträcka och tid (matematik-ak5-stracka-och-tid) ---------- */
const FORDON = ['buss','bil','tåg'];
/* Rätt genus: ett tåg … det, en buss/bil … den */
const FA = f => f==='tåg' ? { en:'Ett påhittat tåg', den:'det', Den:'Det' } : { en:`En påhittad ${f}`, den:'den', Den:'Den' };
const timText = t => t===0.5 ? 'en halvtimme' : t===1 ? '1 timme' : `${fmt(t)} timmar`;
const S = {
  /* Spår 1 */
  stracka(){ const f=pick(FORDON), v=pick([30,40,50,60,70,80]), t=rnd(2,4), ans=v*t, F=FA(f);
    return numQ({ instr:BARA, prompt:`${F.en} kör ${v} km/h i jämn fart. Hur långt kommer ${F.den} på ${t} timmar?`, answer:ans,
      hints:[`${v} km/h betyder ${v} km varje timme. Hur långt blir det på ${t} timmar?`,`Sträcka = fart · tid. Räkna ${v} · ${t}.`],
      solution:`${v} · ${t} = ${ans} km.`,
      wrongs:[[v+t,`Du lade till ${t}. ${F.Den} kör ${v} km varje timme. Hur långt blir det på ${t} timmar?`]] }); },
  fart(){ const f=pick(FORDON), v=pick([30,40,50,60,70,80]), t=rnd(2,4), d=v*t, F=FA(f);
    return numQ({ instr:BARA, prompt:`${F.en} kör ${d} km på ${t} timmar i jämn fart. Vilken fart har ${F.den}, i km/h?`, answer:v,
      hints:['Fart är hur långt man kommer på en timme. Hur delar du upp sträckan på timmarna?',`Fart = sträcka / tid. Räkna ${d} / ${t}.`],
      solution:`${d} / ${t} = ${v} km/h.`,
      wrongs:[[d*t,'Du tog gånger. Fart är hur långt på en timme. Ska svaret bli större eller mindre än sträckan?'],[d,`Det är sträckan på ${t} timmar. Hur långt på en timme?`]] }); },
  betyder(){ const f=pick(FORDON), d=pick([70,80,90,110,120]), r=`${d} km/h`;
    return choiceQ({ instr:'Välj rätt fart.', prompt:`Ett påhittat ${f==='tåg'?'tåg':f==='buss'?'buss':'bil'} kör ${d} km på en timme. Vilken fart har det?`.replace(/^Ett påhittat (buss|bil)/, 'En påhittad $1').replace(/(buss|bil) kör (.*) har det\?$/, '$1 kör $2 har den?'), options:[r, '1 km/h', '60 km/h'], answer:r,
      hints:['Fart säger hur långt man kommer på en timme.',`km/h betyder kilometer per timme. Hur många kilometer på en timme?`],
      solution:`${d} km på en timme är ${d} km/h.`,
      diagnose: () => 'h betyder timme, inte minut. Hur många kilometer på en timme?' }); },
  halvtimme(){ const n=pick(NAMN), v=pick([12,14,16,18,20,22,24]), ans=v/2;
    return numQ({ instr:BARA, prompt:`${n} cyklar ${v} km/h i jämn fart. Hur långt kommer ${n} på en halvtimme?`, answer:ans,
      hints:['Hur stor del av en timme är en halvtimme?',`En halvtimme är halva tiden. Räkna ${v} / 2.`],
      solution:`På en timme ${v} km. På en halvtimme hälften: ${v} / 2 = ${ans} km.`,
      wrongs:[[v,'Det är hur långt på en hel timme. Hur långt på en halv?'],[v*2,'Blir det längre eller kortare än på en timme?']] }); },

  /* Spår 2 */
  tid(){ const f=pick(FORDON), v=pick([40,50,60,70,80,90]), t=rnd(2,5), d=v*t, F=FA(f);
    return numQ({ instr:BARA, prompt:`${F.en} kör ${d} km i jämn fart, ${v} km/h. Hur många timmar tar resan?`, answer:t,
      hints:[`Varje timme kör ${F.den} ${v} km. Hur många gånger ${v} km får plats i ${d} km?`,`Tid = sträcka / fart. Räkna ${d} / ${v}.`],
      solution:`${d} / ${v} = ${t} timmar.`,
      wrongs:[[d-v,`Du drog bort ${v}. Hur många gånger ${v} km får plats i ${d} km?`]] }); },
  hogstFart(){ const nm=shuffle(NAMN).slice(0,3), v=shuffle([12,14,16,18,20,22,24]).slice(0,3), t=[0,1,2].map(()=>pick([0.5,1.5,2,2.5,3])), d=v.map((x,i)=>x*t[i]);
    const best=v.indexOf(Math.max(...v));
    return choiceQ({ instr:'Välj den som har högst fart.', prompt:`Påhittade cyklister i jämn fart: ${nm.map((x,i)=>`${x} cyklar ${d[i]} km på ${timText(t[i])}.`).join(' ')} Vem har högst fart?`, options:nm, answer:nm[best],
      hints:['Räkna ut allas fart: hur långt på en timme?',`Fart = sträcka / tid. En halvtimme är 0,5 timmar: då tar du sträckan gånger 2.`],
      solution:`${nm.map((x,i)=>`${x}: ${v[i]} km/h`).join(', ')}. ${nm[best]} har högst fart.`,
      diagnose: () => 'Längst sträcka betyder inte högst fart. Hur långt kommer var och en på en timme?' }); },
  langResa(){ const v=rnd(62,98), t=rnd(2,4), ans=v*t;
    return numQ({ instr:BARA, prompt:`Ett påhittat tåg kör ${v} km/h i ${t} timmar. Hur långt kör det?`, answer:ans,
      hints:['Vet du farten och tiden. Ska du ta gånger eller dela?',`Sträcka = fart · tid. Dela upp: ${Math.floor(v/10)*10} · ${t} = ${Math.floor(v/10)*10*t} och ${v%10} · ${t} = ${(v%10)*t}.`],
      solution:`${v} · ${t} = ${ans} km.`,
      wrongs:[[v+t,`Du lade till ${t}. Tåget kör ${v} km varje timme. Hur långt på ${t} timmar?`]] }); },
  vadSaknas(){ const t=rnd(2,4), v=pick([40,50,60,70]), d=v*t, typ=rnd(0,2);
    const fall=[
      { p:`Ett påhittat tåg kör ${d} km på ${t} timmar. Hur räknar du ut farten?`, r:'sträcka / tid', o:['sträcka · tid','tid / sträcka'], s:`Fart = sträcka / tid = ${d} / ${t} = ${v} km/h.` },
      { p:`Ett påhittat tåg kör ${v} km/h i ${t} timmar. Hur räknar du ut sträckan?`, r:'fart · tid', o:['fart / tid','tid / fart'], s:`Sträcka = fart · tid = ${v} · ${t} = ${d} km.` },
      { p:`Ett påhittat tåg kör ${d} km i ${v} km/h. Hur räknar du ut tiden?`, r:'sträcka / fart', o:['sträcka · fart','fart / sträcka'], s:`Tid = sträcka / fart = ${d} / ${v} = ${t} timmar.` }
    ][typ];
    return choiceQ({ instr:'Välj rätt sätt att räkna.', prompt:fall.p, options:[fall.r, ...fall.o], answer:fall.r,
      hints:['Vad vet du, och vad saknas: fart, tid eller sträcka?','Fart är hur långt på en timme. Pröva sättet med talen i uppgiften. Blir svaret rimligt?'],
      solution:fall.s,
      diagnose: () => 'Pröva ditt sätt med talen. Blir svaret rimligt?' }); },

  /* Spår 3 */
  minuter(){ const n=pick(NAMN), v=pick([6,12,18,24]), m=pick([10,20,30]), ans=v/6*m/10;
    return numQ({ instr:BARA, prompt:`${n} cyklar ${v} km/h i jämn fart. Hur många kilometer blir det på ${m} minuter?`, answer:ans,
      hints:[`En timme är 60 minuter. Hur många gånger ${m} minuter är en timme?`,`60 / ${m} = ${60/m}. Dela ${v} km med ${60/m}.`],
      solution:`${m} minuter är en ${60/m === 2 ? 'halv' : 60/m === 3 ? 'tredjedels' : 'sjättedels'} timme. ${v} / ${60/m} = ${fmt(ans)} km.`,
      wrongs:[[v*m,'Du tog gånger minuterna. Farten gäller en timme. Hur stor del av en timme är det?'],[v,'Det är sträckan på en hel timme. Hur lång del av timmen är det?']] }); },
  tidMinuter(){ const n=pick(NAMN), v=pick([6,10,12,15,20]), dl=[1,2,3,4,5].filter(d=>60*d%v===0 && 60*d/v<=60), d=pick(dl), ans=60*d/v;
    return numQ({ instr:'Skriv svaret som ett tal (minuter).', prompt:`${n} springer ${v} km/h i jämn fart. Hur många minuter tar det att springa ${d} km?`, answer:ans,
      hints:[`På 60 minuter springer ${n} ${v} km. Hur lång tid tar 1 km?`,`1 km tar 60 / ${v} = ${fmt(60/v)} minuter. Ta gånger ${d}.`],
      solution:`1 km tar 60 / ${v} = ${fmt(60/v)} minuter. ${d} km tar ${fmt(60/v)} · ${d} = ${ans} minuter.`,
      wrongs:[[d/v,'Det är svaret i timmar. Hur många minuter är det?'],[v*d,'Du tog gånger. Ska det ta mer eller mindre än en timme att springa så långt?']] }); },
  medelfart(){ let v1, v2, ok=false;
    while (!ok) { v1=pick([60,30,20]); v2=pick([30,20,15,12]); ok = v1>v2 && 120 % (60/v1+60/v2) === 0; }
    const t1=60/v1, t2=60/v2, ans=120/(t1+t2), mitt=(v1+v2)/2;
    return numQ({ instr:BARA, prompt:`En påhittad buss kör 120 km. De första 60 km kör den ${v1} km/h. De sista 60 km kör den ${v2} km/h. Vilken är medelfarten för hela resan?`, answer:ans,
      hints:['Hur lång tid tar varje del av resan?',`60 / ${v1} = ${t1} ${t1===1?'timme':'timmar'} och 60 / ${v2} = ${t2} timmar. Dela hela sträckan med hela tiden.`],
      solution:`Tiden blir ${t1} + ${t2} = ${t1+t2} timmar. 120 / ${t1+t2} = ${ans} km/h. Bussen kör längre tid med den lägre farten, så medelfarten blir inte mitt emellan.`,
      wrongs:[[mitt,'Det är mitt emellan farterna. Men bussen kör längre tid med den lägre farten. Hur lång tid tar hela resan?']] }); },
  rimligt(){ const n=pick(NAMN), hog=Math.random()<.5, d=hog?pick([8,10,12]):pick([2,3]), v=2*d, rimm=!hog;
    const r=`${v} km/h – ${rimm?'rimligt':'inte rimligt'}`;
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${n} skriver: ”Jag gick ${d} km på en halvtimme.” Vilken fart blir det, och är det rimligt?`, options:[`${v} km/h – rimligt`, `${v} km/h – inte rimligt`, `${d} km/h – ${rimm?'inte rimligt':'rimligt'}`], answer:r,
      hints:['På en halvtimme går man halva sträckan av en timme. Hur långt på en hel timme?',`Farten blir ${d} · 2 = ${v} km/h. En vuxen går ungefär 5 km/h. Är ${v} km/h rimligt för att gå?`],
      solution:`${d} km på en halvtimme är ${v} km/h. En vuxen går ungefär 5 km/h, så det är ${rimm?'rimligt':'inte rimligt att gå så fort'}.`,
      diagnose: () => 'En halvtimme är halva timmen. Hur långt hade det blivit på en hel timme?' }); }
};

/* ---------- Del 6: Punkter som bildar mönster (matematik-ak5-punkter-som-bildar-monster) ---------- */
const M = {
  /* Spår 1 */
  nastaPunkt(){ const a=rnd(1,5), d=rnd(1,3), pts=[1,2,3].map(x=>[x,a+(x-1)*d]), ans=a+3*d;
    return numQ({ prompt:'Punkterna bildar ett mönster. Vilket y har nästa punkt, när x är 4?', answer:ans, figure:koord(pts, 6, yTak(ans)),
      hints:['Hur mycket ökar y varje gång x ökar med 1?',`y ökar med ${d} varje gång. Räkna ${a+2*d} + ${d}.`],
      solution:`Punkterna är ${andList(pts.map(punktStr))}. y ökar med ${d}. Nästa punkt är (4, ${ans}).`,
      wrongs:[[a+2*d+1,'Det är 1 mer än förra punkten. Hur mycket ökar y varje gång?']] }); },
  hurMycket(){ const a=rnd(0,4), d=rnd(1,4), pts=[0,1,2].map(x=>[x,a+x*d]);
    return numQ({ prompt:'När x ökar med 1, hur mycket ökar y?', answer:d, figure:koord(pts, 5, yTak(a+3*d)),
      hints:['Läs av punkterna. Vad är y i den första och i den andra punkten?',`Punkterna är ${andList(pts.map(punktStr))}. Räkna ${a+d} − ${a}.`],
      solution:`y går från ${a} till ${a+d} till ${a+2*d}. y ökar med ${d} varje gång.`,
      wrongs: a===d ? [] : [[a,'Det är där mönstret börjar. Hur mycket ökar y från en punkt till nästa?']] }); },
  uppEllerNer(){ const typ=rnd(0,2), a=rnd(4,8), d=typ===2?0:rnd(1,2)*(typ===0?1:-1), pts=[1,2,3].map(x=>[x,a+(x-1)*d]);
    const opt=['y blir större','y blir mindre','y är lika'];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Mönstret är ${andList(pts.map(punktStr))}. Vad händer med y när x ökar?`, options:opt, answer:opt[typ], figure:koord(pts, 5, 10),
      hints:['Titta på den andra siffran i varje punkt. Det är y.',`y är ${andList(pts.map(p=>p[1]))}. Blir talen större, mindre eller lika?`],
      solution:`y är ${andList(pts.map(p=>p[1]))}. ${opt[typ]}.`,
      diagnose: () => 'Den första siffran är x och den andra är y. Hur ändras den andra siffran?' }); },
  horTill(){ const a=rnd(1,4), d=rnd(1,3), pts=[1,2,3].map(x=>[x,a+(x-1)*d]), ratt=a+5*d, ja=Math.random()<.5, Y=ja?ratt:ratt+pick([-1,1]);
    const opt=['Ja','Nej','Det går inte att veta'];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Mönstret fortsätter på samma sätt. Hör punkten (6, ${Y}) till mönstret?`, options:opt, answer:ja?'Ja':'Nej', figure:koord(pts, 6, yTak(ratt+1)),
      hints:['Fortsätt mönstret till x = 6. Vilket y blir det?',`y ökar med ${d}: ${[1,2,3,4,5,6].map(x=>a+(x-1)*d).join(', ')}.`],
      solution:`När x är 6 är y = ${ratt}. Punkten (6, ${Y}) ${ja?'hör till':'hör inte till'} mönstret.`,
      diagnose: () => 'Fortsätt mönstret steg för steg tills x är 6. Vilket y får du?' }); },

  /* Spår 2 */
  xOkarTva(){ const b=rnd(0,3), e=rnd(2,4), pts=[1,3,5].map((x,i)=>[x,b+i*e]), X=pick([7,9,11]), ans=b+e*(X-1)/2;
    return numQ({ prompt:`Mönstret är ${andList(pts.map(punktStr))}. Vad är y när x är ${X}?`, answer:ans, figure:koord(pts, 8, yTak(b+3*e)),
      hints:['Hur mycket ökar x varje gång? Hur mycket ökar y?',`x ökar med 2 och y ökar med ${e}. Från x = 5 till x = ${X} är det ${(X-5)/2} steg.`],
      solution:`När x ökar med 2 ökar y med ${e}. ${b+2*e} + ${(X-5)/2} · ${e} = ${ans}.`,
      wrongs:[[b+2*e+(X-5)*e,`Du ökade y med ${e} för varje 1 i x. Men hur mycket ökar x varje gång?`]] }); },
  langtFram(){ const a=rnd(2,6), d=rnd(2,5), X=rnd(10,15), ans=a+(X-1)*d, pts=[1,2,3].map(x=>[x,a+(x-1)*d]);
    return numQ({ prompt:`Mönstret ${andList(pts.map(punktStr))} fortsätter på samma sätt. Vad är y när x är ${X}?`, answer:ans,
      hints:[`Hur många steg är det från x = 1 till x = ${X}?`,`Det är ${X-1} steg. y ökar med ${d} varje steg: ${a} + ${X-1} · ${d}.`],
      solution:`${a} + ${X-1} · ${d} = ${a} + ${(X-1)*d} = ${ans}.`,
      wrongs:[[a+X*d,`Räkna stegen från x = 1. Hur många steg är det till x = ${X}?`],[X*d,'Var börjar mönstret? Vad är y när x är 1?']] }); },
  horInteTill(){ const b=rnd(1,4), c=rnd(1,3), pts=[2,4,6,8,10].map((x,i)=>[x,b+i*c]), j=rnd(1,4);
    pts[j]=[pts[j][0], pts[j][1]+pick([-1,1])];
    const opt=pts.map(punktStr);
    return choiceQ({ instr:'Välj punkten som inte hör till.', prompt:`Fyra av punkterna hör till samma mönster: ${opt.join('  ')}. Vilken punkt hör inte till?`, options:opt, answer:opt[j],
      hints:['Hur mycket ökar y när x ökar med 2?',`I mönstret ökar y med ${c} varje gång. Kontrollera punkt för punkt.`],
      solution:`Mönstret börjar i (2, ${b}) och y ökar med ${c}. Rätt punkt för x = ${pts[j][0]} är (${pts[j][0]}, ${b+j*c}). Därför hör ${opt[j]} inte till.`,
      diagnose: () => 'Räkna hur mycket y ändras mellan varje par av punkter. Var bryts mönstret?' }); },
  nedat(){ const d=rnd(2,4), k=rnd(3,5), pts=[0,1,2].map(x=>[x,d*k-x*d]);
    return numQ({ prompt:`Mönstret ${andList(pts.map(punktStr))} fortsätter. Vid vilket x träffar mönstret x-axeln, alltså där y är 0?`, answer:k, figure:koord(pts, 6, yTak(d*k)),
      hints:['Hur mycket minskar y varje gång?',`y minskar med ${d} varje steg. Hur många steg tar det från ${d*k} till 0?`],
      solution:`y minskar med ${d}: ${Array.from({length:k+1},(_,x)=>d*k-x*d).join(', ')}. y är 0 när x är ${k}.`,
      wrongs:[[d*k,'Det är där mönstret börjar. Hur många steg tar det innan y blir 0?']] }); },

  /* Spår 3 */
  tvaMonster(){ const d1=rnd(1,3), d2=rnd(1,3), k=rnd(2,5), a=rnd(0,4), b=a+k*(d1+d2), ans=a+d1*k;
    const A=[0,1,2].map(x=>`(${x}, ${a+x*d1})`), B=[0,1,2].map(x=>`(${x}, ${b-x*d2})`);
    return numQ({ prompt:`Mönster A: ${A.join(', ')} … Mönster B: ${B.join(', ')} … Det finns en punkt som hör till båda mönstren. Vad är y i den punkten?`, answer:ans,
      hints:[`A ökar med ${d1} och B minskar med ${d2} varje steg. Hur mycket närmare varandra kommer de för varje steg?`,`Skillnaden från början är ${b-a}. De närmar sig ${d1+d2} per steg: ${b-a} / ${d1+d2} = ${k} steg. Räkna y för A när x är ${k}.`],
      solution:`De möts när x = ${k}. A: ${a} + ${k} · ${d1} = ${ans}. B: ${b} − ${k} · ${d2} = ${ans}. Punkten är (${k}, ${ans}).`,
      wrongs:[[k,'Det är x i punkten där mönstren möts. Vad är y där?']] }); },
  franOrd(){ const s=rnd(0,5), dy=rnd(1,3), X=pick([12,14,16,18,20,24]), ans=s+dy*X/2;
    return numQ({ prompt:`Ett mönster börjar i (0, ${s}). När x ökar med 2 ökar y med ${dy}. Vad är y när x är ${X}?`, answer:ans,
      hints:[`Hur många steg på 2 är det från x = 0 till x = ${X}?`,`${X} / 2 = ${X/2} steg. y ökar med ${dy} varje steg: ${s} + ${X/2} · ${dy}.`],
      solution:`${X/2} steg. ${s} + ${X/2} · ${dy} = ${ans}. Punkten är (${X}, ${ans}).`,
      wrongs:[[s+dy*X,'Du ökade y för varje steg på 1. Men x ökar med 2 varje gång. Hur många steg blir det?'],[dy*X/2,`Var börjar mönstret? Vad är y när x är 0?`]] }); },
  horTillUtanRita(){ const a=rnd(2,5), d=rnd(2,4), X=rnd(8,12), ratt=a+(X-1)*d, ja=Math.random()<.5, Y=ja?ratt:ratt+pick([-1,1,-2,2]);
    const opt=['Ja','Nej','Det går inte att veta utan att rita'];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Mönstret börjar (1, ${a}), (2, ${a+d}) … och ändras lika mycket varje gång. Hör (${X}, ${Y}) till mönstret?`, options:opt, answer:ja?'Ja':'Nej',
      hints:[`Hur många steg är det från x = 1 till x = ${X}? Hur mycket ökar y per steg?`,`${X-1} steg på ${d}: ${a} + ${X-1} · ${d}.`],
      solution:`När x är ${X} är y = ${a} + ${X-1} · ${d} = ${ratt}. Därför ${ja?'hör':'hör inte'} (${X}, ${Y}) till mönstret.`,
      diagnose: () => 'Du behöver inte rita. Räkna antalet steg från x = 1 och hur mycket y ökar per steg.' }); },
  noahsFel(){ const d=rnd(2,4), a=rnd(1,3), X=rnd(10,20), pts=[1,2,3].map(x=>`(${x}, ${d*x+a})`), ans=d*X+a;
    return numQ({ prompt:`Mönstret är ${pts.join(', ')} … Noah säger: ”y ökar med ${d}, så när x är ${X} är y = ${X} · ${d} = ${X*d}.” Vad är rätt y när x är ${X}?`, answer:ans,
      hints:[`Pröva Noahs sätt när x är 1. Blir det ${d+a}?`,`${d} · x ger ${d} när x = 1, men y är ${d+a}. Lägg till ${a}: ${X} · ${d} + ${a}.`],
      solution:`y är alltid ${a} mer än x · ${d}. ${X} · ${d} + ${a} = ${ans}. Noah glömde var mönstret börjar.`,
      wrongs:[[X*d,`Det är Noahs svar. Vad blir ${d} · 1? Stämmer det med punkten (1, ${d+a})?`]] }); }
};

omrade({
  arskurs:5, amne:'matematik', omrade:'samband-och-forandring', namn:'Samband och förändring',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak5-proportionalitet-tabell', spar:1, uppgift:P.tabellFler },
    { del:'matematik-ak5-recept-for-fler', spar:1, uppgift:Rc.dubbla },
    { del:'matematik-ak5-jamforpris', spar:1, uppgift:J.mindrePase },
    { del:'matematik-ak5-lasa-grafer', spar:2, uppgift:G.paus },
    { del:'matematik-ak5-stracka-och-tid', spar:2, uppgift:S.tid },
    { del:'matematik-ak5-punkter-som-bildar-monster', spar:2, uppgift:M.langtFram },
    { del:'matematik-ak5-proportionalitet-tabell', spar:3, uppgift:P.taxi },
    { del:'matematik-ak5-jamforpris', spar:3, uppgift:J.storpack }
  ],
  delar:{
    'matematik-ak5-proportionalitet-tabell':{
      titel:'Mer kostar mer',
      forklaring:[
        'I en [[tabell]] kan du se hur två saker hänger ihop, till exempel antal pennor och pris.',
        'Om dubbelt så många kostar dubbelt så mycket är sambandet [[proportionellt|proportionell]]. Då är priset [[per styck]] alltid lika.',
        'Vet du priset för en kan du räkna ut priset för hur många som helst: antal gånger priset för en.',
        'Finns det en avgift som du alltid betalar, till exempel en startavgift, är sambandet inte proportionellt.'
      ],
      exempel:{ titel:'Exempel: 2 pennor kostar 8 kr', steg:['Priset per styck: 8 / 2 = 4 kr.','5 pennor: 5 · 4 = 20 kr.','10 pennor är dubbelt så många som 5. Då kostar de dubbelt så mycket: 40 kr.'] },
      ord:{
        'tabell':'Rader och kolumner med tal.',
        'proportionell':'Dubbelt så många kostar dubbelt så mycket. Priset för en är alltid lika.',
        'per styck':'För en.'
      },
      antal:8,
      spar:{
        1:[P.tabellFler, P.perStyck, P.dubbelt, P.halften],
        2:[P.saknasITabell, P.viaSteg, P.arProportionellt, P.hurManga],
        3:[P.tvaSatt, P.taxi, P.bastaKop, P.hittaFelet]
      }
    },
    'matematik-ak5-recept-for-fler':{
      titel:'Recept för fler',
      forklaring:[
        'Ett [[recept]] är skrivet för ett visst antal personer. Ska du laga till fler eller färre ändrar du allt i receptet.',
        'Allt ändras lika många gånger. Du tar gånger eller delar. Du lägger aldrig till samma tal på allt.',
        'Du kan räkna via 1 person: dela först, ta sedan gånger. Det kallas att räkna [[per person]].',
        'Ibland går det smidigare via ett annat steg, till exempel hälften av personerna.'
      ],
      exempel:{ titel:'Exempel: soppa för 4 personer har 12 dl vatten', steg:['Till 6 personer: räkna först för 2 personer. Det är hälften: 12 / 2 = 6 dl.','6 personer är 3 gånger så många som 2: 6 · 3 = 18 dl.','Via 1 person går också: 12 / 4 = 3 dl, och 3 · 6 = 18 dl.'] },
      ord:{
        'recept':'En lista på vad som behövs och hur mycket.',
        'per person':'För en person.'
      },
      antal:8,
      spar:{
        1:[Rc.dubbla, Rc.halvera, Rc.vadGorDu, Rc.viaEn],
        2:[Rc.sexPersoner, Rc.farre, Rc.gramPerPerson, Rc.lokar],
        3:[Rc.smidigVag, Rc.baklanges, Rc.samsSatt, Rc.morotter]
      }
    },
    'matematik-ak5-jamforpris':{
      titel:'Jämförpris',
      forklaring:[
        '[[Jämförpris]] är priset för 1 kilo, 1 liter eller 1 styck. Det står på prislappen, så att du kan jämföra olika storlekar.',
        'Är förpackningen mindre än 1 kg? Räkna hur många förpackningar som blir 1 kg. Ta priset gånger det antalet.',
        'Är förpackningen större än 1 kg? Dela priset med antalet kilo.',
        'Det skrivs [[kr/kg]], kr/l eller kr/st. Den största förpackningen är inte alltid billigast per kilo.'
      ],
      exempel:{ titel:'Exempel: ris 500 g för 15 kr eller 2 kg för 52 kr', steg:['500 g är ett halvt kilo. 2 påsar blir 1 kg: 2 · 15 = 30 kr/kg.','2 kg är dubbelt så mycket som 1 kg. Dela: 52 / 2 = 26 kr/kg.','Den stora påsen har lägst jämförpris: 26 kr/kg.'] },
      ord:{
        'jämförpris':'Priset för 1 kg, 1 liter eller 1 styck.',
        'kr/kg':'Kronor för ett kilo. 1 kg är 1 000 g.'
      },
      antal:8,
      spar:{
        1:[J.mindrePase, J.liter, J.storrePase, J.vilkenPase],
        2:[J.storSack, J.tvaSackar, J.perStyck, J.smaGram],
        3:[J.storpack, J.ta3, J.halvaKilo, J.citroner]
      },
      skriv:{
        uppgift:'En kompis säger: ”Den största förpackningen är alltid billigast.” Skriv till kompisen och förklara hur man kan ta reda på det med jämförpris. Använd ett eget exempel med påhittade priser.',
        checklista:['Har du förklarat vad jämförpris är?','Har du räknat jämförpriset för två förpackningar?','Har du skrivit vilken som är billigast per kilo eller liter?','Har du skrivit hela meningar?'],
        exempel:'Du kan börja så här: ”Hej! Det stämmer inte alltid. Jämförpris är …”',
        modell:{
          1:'Hej! Det stämmer inte alltid. Jämförpris är priset för 1 kilo. En påse med 1 kg kostar 20 kr. En påse med 2 kg kostar 44 kr. Det blir 22 kr per kilo. Den lilla påsen är billigast per kilo.',
          2:'Hej! Det stämmer inte alltid. Jämförpris är priset för 1 kilo eller 1 liter, och det står på prislappen. Påse A har 500 g för 12 kr. Två påsar blir 1 kg, så jämförpriset är 24 kr/kg. Påse B har 3 kg för 75 kr. 75 / 3 = 25 kr/kg. Påse A har lägst jämförpris, fast den är mindre.',
          3:'Hej! Det stämmer inte alltid. Jämförpris är priset för 1 kilo, 1 liter eller 1 styck, och det gör att man kan jämföra olika storlekar. Ett storpack med 3 kg tvättmedel för 99 kr kostar 99 / 3 = 33 kr/kg. Den vanliga förpackningen med 1 kg kostar 30 kr/kg. Storpacket är alltså dyrare per kilo. Ofta är stora förpackningar billigare, men man måste räkna för att veta. Man behöver också fundera på om man hinner använda allt.'
        }
      }
    },
    'matematik-ak5-lasa-grafer':{
      titel:'Grafen berättar',
      forklaring:[
        'En [[graf]] är en linje som visar hur något [[förändras|förändring]]. Ofta står tiden på den vågräta axeln.',
        'Att [[läsa av]] betyder att hitta ett värde. Gå rakt upp från axeln till linjen, och sedan rakt åt vänster.',
        'Går linjen uppåt [[ökar|öka]] det. Går den nedåt minskar det. Är den vågrät är det oförändrat.',
        'Ju brantare linjen är, desto snabbare går förändringen.'
      ],
      exempel:{ titel:'Exempel: en cykeltur', steg:['Linjen går uppåt de första 20 minuterna till 5 km. Då cyklar man.','Sedan är linjen vågrät i 10 minuter. Då tar man paus.','Efter pausen är linjen brantare. Då cyklar man fortare.'] },
      ord:{
        'graf':'En linje som visar hur något förändras.',
        'förändring':'När något blir mer, mindre eller ändras på annat sätt.',
        'läsa av':'Hitta ett värde i grafen.',
        'öka':'Bli mer.'
      },
      antal:8,
      spar:{
        1:[G.lasaAv, G.varmast, G.okarMinskar, G.cykelLasaAv],
        2:[G.paus, G.fortast, G.okning, G.minskade],
        3:[G.fartEfter, G.berattelse, G.tvaLinjer, G.branthet]
      }
    },
    'matematik-ak5-stracka-och-tid':{
      titel:'Sträcka och tid',
      forklaring:[
        '[[Fart]] säger hur långt man kommer på en timme. Den skrivs i [[km/h]], kilometer per timme.',
        'Vid [[jämn fart]] gäller: [[sträcka]] = fart · tid.',
        'Vet du sträckan och tiden får du farten genom att dela: fart = sträcka / tid.',
        'Vet du sträckan och farten får du tiden: tid = sträcka / fart.'
      ],
      exempel:{ titel:'Exempel: en buss kör 150 km på 2 timmar', steg:['Fart: 150 / 2 = 75 km/h.','På 3 timmar kommer bussen 75 · 3 = 225 km.','300 km tar 300 / 75 = 4 timmar.'] },
      ord:{
        'fart':'Hur långt man kommer på en timme.',
        'km/h':'Kilometer per timme. h betyder timme.',
        'jämn fart':'Samma fart hela tiden.',
        'sträcka':'Hur långt man färdas.'
      },
      antal:8,
      spar:{
        1:[S.stracka, S.fart, S.betyder, S.halvtimme],
        2:[S.tid, S.hogstFart, S.langResa, S.vadSaknas],
        3:[S.minuter, S.tidMinuter, S.medelfart, S.rimligt]
      }
    },
    'matematik-ak5-punkter-som-bildar-monster':{
      titel:'Punkter som bildar mönster',
      forklaring:[
        'En [[punkt]] i ett [[koordinatsystem]] skrivs (x, y). Först x, hur långt åt höger. Sedan y, hur långt uppåt.',
        'När punkter bildar ett [[mönster]] ändras x och y på samma sätt varje gång.',
        'Skriv punkterna i en tabell och beskriv mönstret med ord, till exempel: när x ökar med 1 ökar y med 2.',
        'Med beskrivningen kan du räkna ut y längre fram, utan att rita.'
      ],
      exempel:{ titel:'Exempel: (1, 3), (2, 5), (3, 7)', steg:['x ökar med 1 och y ökar med 2 varje gång.','Nästa punkt är (4, 9).','När x är 6: från x = 3 är det 3 steg. 7 + 3 · 2 = 13. Punkten är (6, 13).'] },
      ord:{
        'punkt':'Ett ställe i koordinatsystemet, till exempel (2, 5). Först x, sedan y.',
        'koordinatsystem':'Två axlar, x åt höger och y uppåt, där man kan sätta ut punkter.',
        'mönster':'Samma sak händer varje gång.'
      },
      antal:8,
      spar:{
        1:[M.nastaPunkt, M.hurMycket, M.uppEllerNer, M.horTill],
        2:[M.xOkarTva, M.langtFram, M.horInteTill, M.nedat],
        3:[M.tvaMonster, M.franOrd, M.horTillUtanRita, M.noahsFel]
      }
    }
  }
});

})();
/* === SLUT: samband-och-forandring === */
/* === SLUT: samband-och-forandring === */

/* === OMRÅDE: problemlosning === */
/* === OMRÅDE: problemlosning === */
/* ==========================================================
   ELEVGUIDEN – MATEMATIK ÅRSKURS 5, PROBLEMLÖSNING
   Sex delar som i Lektionsguiden (se innehall/struktur.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje uppgift är en funktion som ger nya tal varje gång.
   Gånger skrivs · och delat skrivs / som i Lektionsguidens lektioner.
   ========================================================== */
(function(){

const NAMN = ['Amira','Elias','Noah','Sara','Liam','Hiba','Omar','Maja','Leo','Nora','Adam','Ella','Yusuf','Alva','Ali','Saga'];
const namn = () => pick(NAMN);
const flera = n => shuffle(NAMN).slice(0, n);
/* Rätt böjning: st(1,'bord','bord') */
const st = (n, en, fler) => `${n} ${n === 1 ? en : fler}`;
/* Antal sätt att betala N kr med mynten i listan (störst först) */
const satt = (N, mynt) => { const [m, ...r] = mynt; if (!r.length) return N % m === 0 ? 1 : 0; let c = 0; for (let k = Math.floor(N/m); k >= 0; k--) c += satt(N - k*m, r); return c; };
/* Klockslag i minuter efter midnatt -> 7.35 */
const klocka = min => `${Math.floor(min / 60)}.${String(min % 60).padStart(2, '0')}`;
const r10 = n => Math.round(n / 10) * 10;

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
  /* Pilkedja: rutor på jämna platser, räknesätt på udda platser. Till exempel ['?', '· 3', '', '− 4', '20'] */
  kedja(delar){
    const rutor = Math.ceil(delar.length / 2), bw = 46, pw = 52, W = rutor*bw + (rutor-1)*pw + 8;
    let t = '', x = 4;
    delar.forEach((d, i) => {
      if (i % 2 === 0) { t += `<rect x="${x}" y="18" width="${bw}" height="34" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><text x="${x + bw/2}" y="41" text-anchor="middle">${d}</text>`; x += bw; }
      else { t += `<line x1="${x + 4}" y1="35" x2="${x + pw - 6}" y2="35" stroke="currentColor" stroke-width="2"/><polyline points="${x + pw - 13},29 ${x + pw - 6},35 ${x + pw - 13},41" fill="none" stroke="currentColor" stroke-width="2"/><text x="${x + pw/2}" y="13" text-anchor="middle">${d}</text>`; x += pw; }
    });
    const lasbar = delar.map((d, i) => i % 2 ? d : (d === '' ? 'tom ruta' : d === '?' ? 'frågetecken' : d)).join(', ');
    return `<svg viewBox="0 0 ${W} 60" role="img" aria-label="En pilkedja: ${lasbar}">${t}</svg>`;
  },
  /* Stapelmodell: en stapel delad i d lika delar, de första fyll delarna markerade */
  stapel(d, text, fyll=0){
    const x0 = 20, bw = 260, w = bw / d; let t = '';
    for (let i = 0; i < d; i++) t += `<rect x="${x0 + i*w}" y="30" width="${w}" height="34" ${i < fyll ? 'style="fill:var(--n-terracotta-soft)"' : 'fill="none"'} stroke="currentColor" stroke-width="2"/>`;
    return `<svg viewBox="0 0 300 74" role="img" aria-label="En stapel som visar ${text}, delad i ${d} lika delar${fyll ? `. ${st(fyll, 'del är markerad', 'delar är markerade')}` : ''}"><text x="150" y="18" text-anchor="middle">${text}</text><line x1="${x0}" y1="23" x2="${x0 + bw}" y2="23" stroke="currentColor" stroke-width="1.5"/>${t}</svg>`;
  },
  /* Rutnät med n · n rutor */
  rutnat(n){
    const s = Math.min(30, 120 / n), x0 = 150 - n*s/2; let t = '';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) t += `<rect x="${x0 + i*s}" y="${6 + j*s}" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"/>`;
    return `<svg viewBox="0 0 300 ${n*s + 12}" role="img" aria-label="Ett rutnät med ${n} gånger ${n} rutor">${t}</svg>`;
  },
  /* Bord i en rad */
  bord(n){
    const s = 40, W = Math.max(300, n*s + 40), x0 = (W - n*s) / 2; let r = '';
    for (let i = 0; i < n; i++) r += `<rect x="${x0 + i*s}" y="15" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2.5"/>`;
    return `<svg viewBox="0 0 ${W} 70" role="img" aria-label="${n} fyrkantiga bord som står ihop i en rad">${r}</svg>`;
  },
  /* Kvadratisk uteplats med n · n plattor, där kanten är markerad */
  ram(n){
    const s = 24, x0 = 150 - n*s/2; let t = '';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const kant = i === 0 || j === 0 || i === n-1 || j === n-1;
      t += `<rect x="${x0 + i*s}" y="${6 + j*s}" width="${s}" height="${s}" ${kant ? 'style="fill:var(--n-terracotta-soft)"' : 'fill="none"'} stroke="currentColor" stroke-width="1.5"/>`; }
    return `<svg viewBox="0 0 300 ${n*s + 12}" role="img" aria-label="En kvadratisk uteplats med ${n} gånger ${n} plattor. Plattorna längs kanten är markerade.">${t}</svg>`;
  }
};

/* ---------- Del 1: Gör en lista (matematik-ak5-gor-en-lista) ---------- */
const rad21 = (a, b) => `2 kr: ${a} st, 1 kr: ${b} st`;
const L = {
  /* Spår 1 */
  mynt51(){ const N = rnd(6,14), f = Math.floor(N/5), ans = f + 1;
    const lista = []; for (let k = f; k >= 0; k--) lista.push(`${k} st 5 kr och ${N - 5*k} st 1 kr`);
    return numQ({ prompt:`Du ska betala ${N} kr. Du får bara använda 5-kronor och 1-kronor. Alla mynt behöver inte vara med. På hur många sätt kan du betala?`, answer:ans,
      hints:['Hur många 5-kronor kan du använda som mest?', `Börja med ${f} st 5-kronor. Ta sedan en 5-krona färre i taget, ända ner till ingen. Fyll på med 1-kronor.`],
      solution:`En lista i ordning: ${andList(lista)}. Det blir ${ans} sätt.`,
      wrongs:[[ans-1,'Glömde du sättet med bara 1-kronor? Det räknas också. Hur många rader har din lista?']] }); },
  nastaRad(){ const N = rnd(7,12), k0 = Math.floor(N/2), r = rnd(2,3), k = k0 - r, N2 = namn();
    const visade = []; for (let i = 0; i < r; i++) visade.push([k0 - i, N - 2*(k0 - i)]);
    const ratt = rad21(k, N - 2*k), dubbel = rad21(k0 - 1, N - 2*(k0 - 1)), fel = rad21(k, N - 2*k + 2);
    return choiceQ({ instr:'Välj raden som kommer härnäst.', prompt:`${N2} gör en lista över alla sätt att betala ${N} kr med 2-kronor och 1-kronor. ${N2} börjar med flest 2-kronor och tar en 2-krona färre på varje rad. Vilken rad kommer härnäst?`,
      figure:FIGP.tabell(['2 kr','1 kr'], visade.map(([a,b]) => [`${a} st`, `${b} st`]), `En tabell med kolumnerna 2 kr och 1 kr. ${visade.map(([a,b]) => `${a} st 2 kr och ${b} st 1 kr`).join('. ')}.`),
      options:[ratt, dubbel, fel], answer:ratt,
      hints:['Vad ändras från rad till rad i listan?', `Sista raden har ${k + 1} st 2 kr. Ta en färre. Hur många 1-kronor behövs då för att det ska bli ${N} kr?`],
      solution:`Nästa rad har en 2-krona färre: ${k} st 2 kr. Det är ${2*k} kr. Då behövs ${N - 2*k} st 1 kr för att det ska bli ${N} kr.`,
      diagnose: () => `Inte riktigt. Blir det ${N} kr på den raden? Och finns raden redan i listan?` }); },
  klader(){ const a = rnd(2,4), b = rnd(2,3), N = namn(), tr = ['röd','blå','grön','gul'].slice(0, a), by = ['svarta','grå','bruna'].slice(0, b);
    const kombo = []; tr.forEach(t => by.forEach(y => kombo.push(`${t} med ${y}`)));
    return numQ({ prompt:`${N} har ${a} tröjor (${andList(tr)}) och ${b} par byxor (${andList(by)}). Hur många olika sätt finns det att välja en tröja och ett par byxor?`, answer:a*b,
      hints:['Håll en tröja fast. Hur många par byxor kan den sättas ihop med?', `Varje tröja kan väljas med ${b} par byxor. Gör en rad för varje tröja.`],
      solution:`Listan: ${andList(kombo)}. Det blir ${a} · ${b} = ${a*b} sätt.`,
      wrongs:[[a+b,'Du lade ihop. Hur många par byxor passar till varje tröja?']] }); },
  tvasiffrig(){ const s = rnd(4,9), tal = []; for (let t = 1; t <= s; t++) tal.push(t*10 + s - t);
    return numQ({ prompt:`Skriv alla tal med två siffror där siffrorna tillsammans blir ${s}. Hur många tal blir det?`, answer:s,
      hints:['Börja med tiotalssiffran 1. Vilken entalssiffra behövs då?', 'Öka tiotalssiffran med 1 i taget: 1, 2, 3 … Ett tal med två siffror börjar aldrig med 0.'],
      solution:`Listan i ordning: ${andList(tal.map(String))}. Det blir ${s} tal.`,
      wrongs:[[s+1,'Räknade du med ett tal som börjar med 0? Ett tal med två siffror börjar aldrig med 0.'],[s-1,`Har du med ${s}0? Där är entalssiffran 0.`]] }); },

  /* Spår 2 */
  mynt521(){ const N = rnd(6,12), ans = satt(N, [5,2,1]), f = Math.floor(N/5);
    const delar = []; for (let k = f; k >= 0; k--) delar.push(`med ${st(k, '5-krona', '5-kronor')}: ${satt(N - 5*k, [2,1])} sätt`);
    return numQ({ prompt:`Du ska betala ${N} kr med 1-kronor, 2-kronor och 5-kronor. Alla mynt behöver inte vara med. På hur många sätt kan du betala?`, answer:ans,
      hints:['Vilket mynt är det bra att hålla fast först?', 'Håll 5-kronorna fast. Börja med flest 5-kronor och byt sedan 2-kronor mot 1-kronor en i taget. Ta sedan en 5-krona färre.'],
      solution:`Räkna en grupp i taget: ${andList(delar)}. Totalt ${ans} sätt.`,
      wrongs:[[satt(N, [2,1]),'Det är bara sätten utan 5-krona. Hur många sätt finns det med en 5-krona?']] }); },
  rektanglar(){ const P = pick([10,12,14,16,18,20,22]), h = P/2, ans = Math.floor(h/2);
    const lista = []; for (let w = 1; w <= ans; w++) lista.push(`${h - w} cm och ${w} cm`);
    return numQ({ prompt:`En rektangel har omkretsen ${P} cm. Sidorna är hela centimeter. En kvadrat räknas också. Hur många olika rektanglar finns det?`, answer:ans,
      hints:['Långsidan och kortsidan blir tillsammans hälften av omkretsen. Hur mycket är det?', `Långsida + kortsida = ${h} cm. Håll kortsidan fast: 1 cm, 2 cm, 3 cm … Vad blir långsidan varje gång?`],
      solution:`Långsida + kortsida = ${P} / 2 = ${h} cm. Listan: ${andList(lista)}. Det blir ${ans} rektanglar.`,
      wrongs:[[h-1,'Räknade du samma rektangel två gånger, till exempel 1 cm och 5 cm och 5 cm och 1 cm? Det är samma rektangel, bara vänd.']] }); },
  siffersumma3(){ const s = rnd(3,5), ans = s*(s+1)/2, tal = [];
    for (let h = s; h >= 1; h--) for (let t = s - h; t >= 0; t--) tal.push(String(h*100 + t*10 + (s - h - t)));
    return numQ({ prompt:`Skriv alla tal med tre siffror där siffrorna tillsammans blir ${s}. Hur många tal blir det?`, answer:ans,
      hints:['Vilken siffra kan du hålla fast först?', `Håll hundratalssiffran fast. Börja med ${s}00. Ta sedan hundratalssiffran ${s-1} och skriv alla tal som passar, och så vidare.`],
      solution:`Listan ordnad efter hundratalssiffran: ${andList(tal)}. Det blir ${ans} tal.`,
      wrongs:[[(s+1)*(s+2)/2,'Räknade du med tal som börjar med 0? Ett tal med tre siffror börjar aldrig med 0.']] }); },
  storstArea(){ const P = pick([12,16,18,20,22,24,26,28]), h = P/2, w = Math.floor(h/2), ans = w*(h-w);
    return numQ({ instr:'Skriv svaret som ett tal (i cm²).', prompt:`Rektanglar har omkretsen ${P} cm och sidor i hela centimeter. Gör en lista över alla. Vilken är den största arean en sådan rektangel kan ha?`, answer:ans,
      hints:['Långsidan och kortsidan blir tillsammans hälften av omkretsen. Hur mycket är det?', `Lista alla: ${h-1} och 1, ${h-2} och 2 … Räkna ut arean, långsida · kortsida, för varje rad.`],
      solution:`Långsida + kortsida = ${h} cm. Arean blir störst när sidorna är så lika som möjligt: ${h-w} · ${w} = ${ans} cm².`,
      wrongs:[[h-1,'Det är arean för den smalaste rektangeln. Hur blir arean när sidorna blir mer lika långa?'],[P,'Det är omkretsen. Arean är långsidan gånger kortsidan.']] }); },

  /* Spår 3 */
  pilar(){ const [a, b, c] = pick([[1,3,5],[1,2,5],[2,3,5],[1,4,6],[1,2,4],[2,3,7]]);
    const kombo = [], summor = new Set(), v = [c, b, a];
    for (let i = 0; i < 3; i++) for (let j = i; j < 3; j++) for (let k = j; k < 3; k++) { kombo.push(`${v[i]} + ${v[j]} + ${v[k]}`); summor.add(v[i] + v[j] + v[k]); }
    const ans = summor.size, lista = [...summor].sort((x, y) => x - y).map(String);
    return numQ({ prompt:`En piltavla har ringar som ger ${a}, ${b} och ${c} poäng. Du kastar tre pilar och alla träffar. Hur många olika summor kan du få?`, answer:ans,
      hints:['Hur kan du ordna listan så att ingen kombination saknas?', `Börja med tre pilar på ${c}. Byt sedan en pil i taget mot en lägre ring. Skriv summan på varje rad och stryk de summor som redan finns.`],
      solution:`Det finns ${kombo.length} kombinationer: ${kombo.join(', ')}. De olika summorna är ${andList(lista)}. Det blir ${ans} olika summor.`,
      wrongs:[[kombo.length,'Det är antalet kombinationer. Blir några summor lika? Räkna varje summa bara en gång.']] }); },
  matcher(){ const n = rnd(5,8), ans = n*(n-1)/2, steg = []; for (let k = n-1; k >= 1; k--) steg.push(k);
    return numQ({ prompt:`I en turnering finns ${n} lag. Varje lag ska möta alla andra lag en gång. Hur många matcher blir det?`, answer:ans,
      hints:['Håll ett lag fast. Hur många lag möter det?', `Lag A möter ${n-1} lag. Lag B har redan mött A, så B har ${n-2} nya matcher. Fortsätt så.`],
      solution:`A möter ${n-1} lag, B ${n-2} nya, C ${n-3} nya och så vidare. ${steg.join(' + ')} = ${ans} matcher.`,
      wrongs:[[n*(n-1),'Räknade du varje match två gånger? A mot B är samma match som B mot A.']] }); },
  monster(){ const s = rnd(6,9), ans = s*(s+1)/2;
    return numQ({ prompt:`Tabellen visar hur många tal med tre siffror det finns för olika siffersummor. Fortsätt mönstret. Hur många tal med tre siffror har siffersumman ${s}?`, answer:ans,
      figure:FIGP.tabell(['Siffersumma','Antal tal'], [[1,1],[2,3],[3,6],[4,10]], 'En tabell. Siffersumma 1 ger 1 tal, 2 ger 3 tal, 3 ger 6 tal och 4 ger 10 tal.'),
      hints:['Hur mycket ökar antalet från rad till rad i tabellen?', `Ökningen blir 1 större för varje rad: +2, +3, +4, +5 … Fortsätt tabellen till siffersumman ${s}.`],
      solution:`Antalet ökar med 2, 3, 4, 5 … Siffersumman 5 ger 15, 6 ger 21, 7 ger 28, 8 ger 36 och 9 ger 45. Siffersumman ${s} ger ${ans} tal.`,
      wrongs:[[(s-1)*s/2,`Det är antalet för siffersumman ${s-1}. Hur mycket ökar det i nästa steg?`]] }); },
  harAlla(){ const N = rnd(6,10), N2 = namn(), k0 = Math.floor(N/2), t = rnd(0,2);
    const alla = []; for (let k = k0; k >= 0; k--) alla.push([k, N - 2*k]);
    let rader = alla.slice(), losning;
    if (t === 1) { const i = rnd(0, alla.length - 1), [a, b] = alla[i]; rader.splice(i, 1); losning = `Sättet med ${a} st 2 kr och ${b} st 1 kr saknas.`; }
    else if (t === 2) { const [a, b] = pick(alla); rader.push([a, b]); losning = `Raden med ${a} st 2 kr och ${b} st 1 kr finns två gånger.`; }
    else losning = `Alla ${alla.length} sätt finns med, och bara en gång var.`;
    rader = shuffle(rader);
    const opt = ['Ja, alla sätt finns med en gång', 'Nej, ett sätt saknas', 'Nej, ett sätt finns två gånger'];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${N2} har skrivit sätt att betala ${N} kr med 2-kronor och 1-kronor, men inte i ordning. Har ${N2} fått med alla sätt, och bara en gång var?`,
      figure:FIGP.tabell(['2 kr','1 kr'], rader.map(([a,b]) => [`${a} st`, `${b} st`]), `En tabell med kolumnerna 2 kr och 1 kr. ${rader.map(([a,b]) => `${a} st 2 kr och ${b} st 1 kr`).join('. ')}.`),
      options:opt, answer:opt[t],
      hints:['Hur kan du ordna raderna så att det syns om något saknas?', `Ordna raderna efter antalet 2-kronor: ${k0} st, ${k0-1} st … ner till 0 st. Saknas någon? Finns någon två gånger?`],
      solution:`Ordnad lista: ${alla.map(([a,b]) => `${a} och ${b}`).join(', ')} (2 kr och 1 kr). ${losning}`,
      diagnose: () => 'Inte riktigt. Ordna raderna efter antalet 2-kronor och kontrollera en rad i taget.' }); }
};

/* ---------- Del 2: Börja från slutet (matematik-ak5-arbeta-baklanges) ---------- */
const B = {
  /* Spår 1 */
  ettSteg(){ const a = rnd(4,15), plus = Math.random() < .5;
    if (plus) { const x = rnd(3,20), s = x + a;
      return numQ({ prompt:`Jag tänker på ett tal. Jag lägger till ${a} och får ${s}. Vilket tal tänker jag på?`, answer:x, figure:FIGP.kedja(['?', `+ ${a}`, String(s)]),
        hints:['Vad är motsatt räknesätt till plus?', `Börja med ${s} och gör tvärtom: ${s} − ${a}.`],
        solution:`Baklänges: ${s} − ${a} = ${x}. Kontroll: ${x} + ${a} = ${s}.`,
        wrongs:[[s+a,'Du gjorde samma räknesätt igen. Vad är tvärtom till plus?']] }); }
    const x = rnd(a+2, 30), s = x - a;
    return numQ({ prompt:`Jag tänker på ett tal. Jag drar bort ${a} och får ${s}. Vilket tal tänker jag på?`, answer:x, figure:FIGP.kedja(['?', `− ${a}`, String(s)]),
      hints:['Vad är motsatt räknesätt till minus?', `Börja med ${s} och gör tvärtom: ${s} + ${a}.`],
      solution:`Baklänges: ${s} + ${a} = ${x}. Kontroll: ${x} − ${a} = ${s}.`,
      wrongs:[[s-a,'Du gjorde samma räknesätt igen. Vad är tvärtom till minus?']] }); },
  motsatt(){ const n = rnd(2,9), par = [['plus','minus'],['gånger','delat med']], i = rnd(0,1), j = rnd(0,1);
    const op = par[i][j], opp = par[i][1-j], annat = pick(par[1-i]);
    return choiceQ({ instr:'Välj det du gör när du går baklänges.', prompt:`Du går baklänges i en pilkedja. Ett steg är "${op} ${n}". Vad gör du när du går baklänges förbi det steget?`,
      options:[`${opp} ${n}`, `${op} ${n}`, `${annat} ${n}`], answer:`${opp} ${n}`,
      hints:['När du går baklänges gör du tvärtom. Vad är tvärtom till ' + op + '?', 'Plus och minus är varandras motsatser. Gånger och delat med är varandras motsatser.'],
      solution:`Tvärtom till ${op} är ${opp}. Baklänges gör du alltså ${opp} ${n}.`,
      diagnose: () => `Inte riktigt. Vilket räknesätt tar bort det som "${op} ${n}" gjorde?` }); },
  gangerMinus(){ const m = rnd(2,5), x = rnd(3,10), a = rnd(1, Math.min(9, x*m - 1)), s = x*m - a, mid = s + a;
    const w = [[s + a,'Du är halvvägs. Ett steg kvar: vad är tvärtom till gånger?']];
    if ((s - a) % m === 0 && s - a > 0) w.push([(s - a)/m,'Minus blir plus när du går baklänges. Vad är tvärtom till minus?']);
    return numQ({ prompt:`Ett tal gångras med ${m}. Sedan dras ${a} bort. Svaret blir ${s}. Vilket var talet?`, answer:x, figure:FIGP.kedja(['?', `· ${m}`, '', `− ${a}`, String(s)]),
      hints:['Vilket steg ska du börja med när du går baklänges?', `Börja med ${s}. Tvärtom till minus ${a} är plus ${a}: ${s} + ${a} = ${mid}. Gör sedan tvärtom till gånger ${m}.`],
      solution:`Baklänges: ${s} + ${a} = ${mid} och ${mid} / ${m} = ${x}. Kontroll: ${x} · ${m} = ${mid} och ${mid} − ${a} = ${s}.`,
      wrongs:w }); },
  gangerPlus(){ const m = rnd(2,5), x = rnd(2,10), a = rnd(1,9), s = x*m + a, mid = s - a;
    const w = [[mid,'Du är halvvägs. Ett steg kvar: vad är tvärtom till gånger?']];
    if ((s + a) % m === 0) w.push([(s + a)/m,'Plus blir minus när du går baklänges. Vad är tvärtom till plus?']);
    return numQ({ prompt:`Jag tänker på ett tal. Jag gångrar det med ${m} och lägger till ${a}. Jag får ${s}. Vilket tal tänker jag på?`, answer:x, figure:FIGP.kedja(['?', `· ${m}`, '', `+ ${a}`, String(s)]),
      hints:['Vilket steg kom sist? Det ska du ångra först.', `Börja med ${s}. Tvärtom till plus ${a} är minus ${a}: ${s} − ${a} = ${mid}. Gör sedan tvärtom till gånger ${m}.`],
      solution:`Baklänges: ${s} − ${a} = ${mid} och ${mid} / ${m} = ${x}. Kontroll: ${x} · ${m} = ${mid} och ${mid} + ${a} = ${s}.`,
      wrongs:w }); },

  /* Spår 2 */
  delatPlus(){ const d = rnd(2,5), q = rnd(2,9), a = rnd(2,9), s = q + a, ans = q*d;
    return numQ({ prompt:`Ett tal delas med ${d}. Sedan läggs ${a} till. Svaret blir ${s}. Vilket var talet?`, answer:ans, figure:FIGP.kedja(['?', `/ ${d}`, '', `+ ${a}`, String(s)]),
      hints:['Vilket steg ska du ångra först när du börjar från slutet?', `${s} − ${a} = ${q}. Vad är tvärtom till delat med ${d}?`],
      solution:`Baklänges: ${s} − ${a} = ${q} och ${q} · ${d} = ${ans}. Kontroll: ${ans} / ${d} = ${q} och ${q} + ${a} = ${s}.`,
      wrongs:[[q,'Du är halvvägs. Vad är tvärtom till delat med?'],[s*d - a,'Börja från slutet. Vilket steg kommer sist i kedjan?'],[(s + a)*d,'Vad är tvärtom till plus?']] }); },
  klistermarken(){ const N = namn(), k = rnd(3,8), h = rnd(4,12), s = h + k, ans = 2*h;
    return numQ({ prompt:`${N} gav bort hälften av sina klistermärken. Sedan fick ${N} ${k} nya. Nu har ${N} ${s}. Hur många hade ${N} från början?`, answer:ans,
      figure:FIGP.kedja(['?', 'hälften', '', `+ ${k}`, String(s)]),
      hints:['Vad hände sist? Börja där och gör tvärtom.', `Innan ${N} fick ${k} nya fanns ${s} − ${k} = ${h}. Vad är tvärtom till att ta hälften?`],
      solution:`Baklänges: ${s} − ${k} = ${h} och ${h} · 2 = ${ans}. Kontroll: hälften av ${ans} är ${h}, och ${h} + ${k} = ${s}.`,
      wrongs:[[2*s - k,'Vilket steg hände sist? Det ska du ångra först.'],[h,`Det är hur många ${N} hade efter att ha gett bort hälften. Vad är tvärtom till att ta hälften?`]] }); },
  bussen(){ const x = rnd(3,9), y = rnd(1,5), s = rnd(6,15), ans = 2*s + x - y;
    return numQ({ prompt:`Vid första hållplatsen gick ${x} personer av bussen och ${y} på. Vid nästa hållplats gick hälften av. Nu sitter ${s} personer på bussen. Hur många satt på från början?`, answer:ans,
      hints:['Vad hände sist? Börja där och gör tvärtom.', `Hälften gick av, så innan dess satt ${2*s} på bussen. Gör sedan tvärtom vid första hållplatsen: lägg tillbaka de ${x} som gick av och ta bort de ${y} som gick på.`],
      solution:`Baklänges: ${s} · 2 = ${2*s}. ${2*s} + ${x} − ${y} = ${ans}. Kontroll: ${ans} − ${x} + ${y} = ${2*s}, och hälften av ${2*s} är ${s}.`,
      wrongs:[[2*s - x + y,'De som gick av ska tillbaka, och de som gick på ska bort. Vad är tvärtom?'],[2*s,'Ett steg kvar: vad hände vid första hållplatsen?']] }); },
  treSteg(){ const N = namn(), x = rnd(2,9), a = rnd(1,6), m = rnd(2,4), b = rnd(1, Math.min(12, (x + a)*m - 1)), s = (x + a)*m - b;
    return numQ({ prompt:`${N} tänker på ett tal. ${N} lägger till ${a}, gångrar med ${m} och drar sedan bort ${b}. Svaret blir ${s}. Vilket tal tänker ${N} på?`, answer:x,
      figure:FIGP.kedja(['?', `+ ${a}`, '', `· ${m}`, '', `− ${b}`, String(s)]),
      hints:['Börja med det sista steget. Vad är tvärtom till minus?', `${s} + ${b} = ${s + b}. Sedan ${s + b} / ${m} = ${x + a}. Ett steg kvar.`],
      solution:`Baklänges: ${s} + ${b} = ${s + b}, ${s + b} / ${m} = ${x + a} och ${x + a} − ${a} = ${x}. Kontroll: ${x} + ${a} = ${x + a}, ${x + a} · ${m} = ${s + b} och ${s + b} − ${b} = ${s}.`,
      wrongs:[[x + a,`Ett steg kvar. Vad är tvärtom till plus ${a}?`]] }); },

  /* Spår 3 */
  treLador(){ const N = namn(), k = rnd(3,9), c = rnd(2,8), ans = 4*(k + c);
    return numQ({ prompt:`${N} lade hälften av sina kulor i låda A. Av resten lade ${N} hälften i låda B. Sedan lade ${N} ${c} kulor i låda C. Nu har ${N} ${k} kulor kvar. Hur många kulor hade ${N} från början?`, answer:ans,
      hints:['Vad hände sist? Vilka kulor ska du lägga tillbaka först?', `Före låda C hade ${N} ${k} + ${c} = ${k + c} kulor. Före låda B var det dubbelt så många. Och före låda A?`],
      solution:`Baklänges: ${k} + ${c} = ${k + c}. ${k + c} · 2 = ${2*(k + c)}. ${2*(k + c)} · 2 = ${ans}. Kontroll: hälften av ${ans} är ${2*(k + c)}, hälften av det är ${k + c}, och ${k + c} − ${c} = ${k}.`,
      wrongs:[[2*(k + c),'Ett steg kvar. Hur många kulor fanns före låda A?'],[4*k + c,'I vilken ordning ska du gå baklänges? Lägg tillbaka kulorna i låda C först.']] }); },
  vilkenStrategi(){ const [N, M] = flera(2), a = rnd(3,8), b = rnd(2,6), c = rnd(8,15), n = rnd(6,10), S = rnd(15,30);
    const bak = `${N} hade några pennor. ${N} gav bort ${a} och fick sedan ${b} nya. Nu har ${N} ${c}. Hur många hade ${N} från början?`;
    const lista = `På hur många sätt kan ${M} betala ${n} kr med 2-kronor och 1-kronor?`;
    const prova = `Två tal har summan ${S}. Det ena talet är 3 större än det andra. Vilka är talen?`;
    return choiceQ({ instr:'Välj det problem som passar bäst.', prompt:'Vilket problem passar bäst att lösa genom att arbeta baklänges?', options:[bak, lista, prova], answer:bak,
      hints:['I vilket problem vet du hur det slutade och vad som hände steg för steg?', 'Baklänges fungerar när du vet slutet och alla steg. Vilket problem slutar med "nu har"?'],
      solution:`I problemet om ${N} vet du slutet (${c} pennor) och alla steg. Då kan du gå bakåt: ${c} − ${b} + ${a} = ${c - b + a}. Problemet om mynten passar för en lista, och problemet om två tal passar för att pröva.`,
      diagnose: () => 'Inte riktigt. Vet du slutet och alla steg i det problemet? Vilket problem har ett känt slut?' }); },
  hittaFelet(){ const m = rnd(2,5), j = rnd(1,2), a = m*j, x = rnd(a + 2, 15), s = x*m + a, q = s/m, nora = q - a, N = namn();
    return numQ({ prompt:`Ett tal gångras med ${m}. Sedan läggs ${a} till. Svaret blir ${s}. ${N} går baklänges: ${s} / ${m} = ${q} och ${q} − ${a} = ${nora}. ${N} har gjort ett fel. Vad är rätt svar?`, answer:x,
      figure:FIGP.kedja(['?', `· ${m}`, '', `+ ${a}`, String(s)]),
      hints:['Vilket steg kom sist i kedjan? Det ska ångras först.', `Ångra plus ${a} först: ${s} − ${a} = ${s - a}. Gör sedan tvärtom till gånger ${m}.`],
      solution:`Rätt ordning: ${s} − ${a} = ${s - a} och ${s - a} / ${m} = ${x}. Kontroll: ${x} · ${m} = ${s - a} och ${s - a} + ${a} = ${s}. ${N} ångrade stegen i fel ordning.`,
      wrongs:[[nora,`Det är svaret som ${N} fick. Kontrollera framåt: blir det ${s}?`]] }); },
  klockan(){ const N = namn(), T = 8*60 + rnd(0,4)*5, [a, c] = shuffle([10,15,20,25]).slice(0, 2), b = pick([15,20,25,30]);
    const ratt = klocka(T - a - b - c), opt = [ratt, klocka(T - a - b), klocka(T - b - c)];
    return choiceQ({ instr:'Välj den tid som stämmer.', prompt:`${N} ska vara i skolan klockan ${klocka(T)}. Det tar ${a} minuter att gå till skolan, ${b} minuter att äta frukost och ${c} minuter att klä på sig. När måste ${N} gå upp senast?`,
      options:opt, answer:ratt,
      hints:['Börja från slutet, klockan ' + klocka(T) + '. Vad ska hinnas före det?', `Gå bakåt ett steg i taget: först ${a} minuter för att gå, sedan ${b} minuter för frukost och sist ${c} minuter för att klä på sig.`],
      solution:`Allt tar ${a} + ${b} + ${c} = ${a + b + c} minuter. Baklänges från ${klocka(T)}: ${klocka(T - a)}, ${klocka(T - a - b)} och ${ratt}. ${N} måste gå upp senast ${ratt}.`,
      diagnose: () => 'Inte riktigt. Har du räknat bort alla tre sakerna som ska hinnas?' }); }
};

/* ---------- Del 3: Gör det enklare först (matematik-ak5-forenkla) ---------- */
const kvadratSumma = n => { let s = 0; for (let i = 1; i <= n; i++) s += i*i; return s; };
const E = {
  /* Spår 1 */
  bord(){ const n = rnd(3,6), ans = 2*n + 2;
    return numQ({ prompt:`Fyrkantiga bord ställs ihop i en rad. Vid varje fri sida kan en person sitta. Hur många personer får plats vid ${n} bord?`, answer:ans, figure:FIGP.bord(n),
      hints:['Börja med 1 bord och 2 bord. Hur många får plats då?', '1 bord: 4 personer. 2 bord: 6 personer. 3 bord: 8 personer. Hur mycket ökar det för varje bord?'],
      solution:`Varje nytt bord ger 2 platser till. 1 bord ger 4, 2 bord ger 6, och ${n} bord ger ${ans} personer.`,
      wrongs:[[4*n,'Kan någon sitta där två bord står ihop? Räkna bara de fria sidorna.']] }); },
  kvadrater(){ const n = pick([2,3]), ans = kvadratSumma(n);
    return numQ({ prompt:`Hur många kvadrater finns det i ett rutnät med ${n} · ${n} rutor? Räkna alla storlekar, även de stora.`, answer:ans, figure:FIGP.rutnat(n),
      hints:['Är fyra rutor tillsammans också en kvadrat?', n === 2 ? 'Räkna först de små kvadraterna. Lägg sedan till den stora som består av alla fyra rutorna.' : 'Räkna de små (1 · 1), sedan de mellanstora (2 · 2) och sist den stora (3 · 3).'],
      solution: n === 2 ? '4 små kvadrater och 1 stor. 4 + 1 = 5 kvadrater.' : '9 små, 4 mellanstora och 1 stor. 9 + 4 + 1 = 14 kvadrater.',
      wrongs:[[n*n,'Räknade du bara de små kvadraterna? Flera rutor tillsammans kan också bilda en kvadrat.']] }); },
  stickor(){ const n = rnd(4,6), ans = 3*n + 1;
    return numQ({ prompt:`Kvadrater av stickor läggs bredvid varandra i en rad. Tabellen visar hur många stickor som behövs. Hur många stickor behövs för ${n} kvadrater?`, answer:ans,
      figure:FIGP.tabell(['Kvadrater','Stickor'], [[1,4],[2,7],[3,10]], 'En tabell. 1 kvadrat behöver 4 stickor, 2 kvadrater behöver 7 stickor och 3 kvadrater behöver 10 stickor.'),
      hints:['Hur mycket ökar antalet stickor för varje ny kvadrat?', 'Det ökar med 3 varje gång. Fortsätt tabellen: 4 kvadrater ger 13 stickor.'],
      solution:`Varje ny kvadrat behöver 3 nya stickor, eftersom den delar en sticka med kvadraten bredvid. ${n} kvadrater: ${ans} stickor.`,
      wrongs:[[4*n,'Två kvadrater bredvid varandra delar på en sticka. Hur många nya stickor behövs för varje kvadrat?']] }); },
  vilketMonster(){ let a, d; do { a = rnd(2,6); d = rnd(2,5); } while (a === d);
    const rader = [1,2,3,4].map(n => [n, a + (n-1)*d]);
    const opt = [`Det ökar med ${d} varje gång`, `Det ökar med ${d+1} varje gång`, 'Det blir dubbelt så många varje gång'];
    return choiceQ({ instr:'Välj det mönster som stämmer.', prompt:'Tabellen visar hur många pärlor som behövs i figur 1, 2, 3 och 4. Vilket mönster ser du?',
      figure:FIGP.tabell(['Figur','Pärlor'], rader, `En tabell. ${rader.map(([n,v]) => `Figur ${n} har ${v} pärlor`).join(', ')}.`),
      options:opt, answer:opt[0],
      hints:['Hur många fler pärlor har figur 2 än figur 1?', `Räkna skillnaden mellan raderna: ${rader[1][1]} − ${rader[0][1]}, ${rader[2][1]} − ${rader[1][1]} och ${rader[3][1]} − ${rader[2][1]}.`],
      solution:`Skillnaden är ${d} mellan varje rad: ${rader.map(r => r[1]).join(', ')}. Det ökar med ${d} varje gång.`,
      diagnose: () => 'Inte riktigt. Räkna hur många fler det blir från en figur till nästa. Är det samma ökning varje gång?' }); },

  /* Spår 2 */
  bordManga(){ const n = rnd(10,30), ans = 2*n + 2;
    return numQ({ prompt:`Fyrkantiga bord ställs ihop i en lång rad. Vid varje fri sida kan en person sitta. Hur många personer får plats vid ${n} bord?`, answer:ans,
      figure:FIGP.tabell(['Bord','Personer'], [[1,4],[2,6],[3,8]], 'En tabell. 1 bord ger 4 personer, 2 bord ger 6 personer och 3 bord ger 8 personer.'),
      hints:['Vad händer med antalet personer för varje nytt bord?', 'Varje bord har 2 platser på långsidorna. Sedan kommer 2 platser till, en vid varje ände.'],
      solution:`Varje bord ger 2 platser, och sedan sitter en person vid varje ände. ${n} · 2 + 2 = ${ans} personer.`,
      wrongs:[[4*n,'Kan någon sitta där två bord står ihop?'],[2*n,'Glöm inte personerna vid de två ändarna.']] }); },
  kvadrater45(){ const n = pick([4,5]), ans = kvadratSumma(n);
    return numQ({ prompt:`Hur många kvadrater finns det i ett rutnät med ${n} · ${n} rutor? Räkna alla storlekar. Börja med tabellen.`, answer:ans,
      figure:FIGP.tabell(['Rutnät','Kvadrater'], [['1 · 1',1],['2 · 2',5],['3 · 3',14]], 'En tabell. Rutnätet 1 gånger 1 har 1 kvadrat, 2 gånger 2 har 5 och 3 gånger 3 har 14.'),
      hints:['Hur mycket ökar antalet från rad till rad i tabellen? Känner du igen talen?', 'Ökningen är 4, 9, 16 … det vill säga 2 · 2, 3 · 3, 4 · 4. Nästa ökning är 5 · 5 = 25.'],
      solution: n === 4 ? '14 + 16 = 30. Det finns 30 kvadrater: 16 + 9 + 4 + 1.' : '14 + 16 = 30 och 30 + 25 = 55. Det finns 55 kvadrater: 25 + 16 + 9 + 4 + 1.',
      wrongs:[[n*n,'Det är bara de minsta kvadraterna. Räkna med alla storlekar.']] }); },
  stickorManga(){ const n = rnd(10,25), ans = 3*n + 1;
    return numQ({ prompt:`Kvadrater av stickor läggs bredvid varandra i en rad. 1 kvadrat behöver 4 stickor, 2 kvadrater behöver 7 och 3 kvadrater behöver 10. Hur många stickor behövs för ${n} kvadrater?`, answer:ans,
      hints:['Hur många nya stickor behövs för varje ny kvadrat?', `Den första kvadraten behöver 4 stickor. Varje ny kvadrat behöver 3 till. Hur många nya kvadrater är det efter den första?`],
      solution:`4 stickor till den första och 3 till var och en av de andra ${n - 1}: 4 + ${n - 1} · 3 = ${ans} stickor.`,
      wrongs:[[4*n,'Kvadraterna delar på stickor. Hur många nya stickor behövs för varje kvadrat?'],[3*n,'Den första kvadraten behöver 4 stickor, inte 3.']] }); },
  ram(){ const n = rnd(8,15), ans = 4*n - 4;
    return numQ({ prompt:`En kvadratisk uteplats läggs med plattor. Plattorna längs kanten är mörka. Bilden visar en uteplats med 5 · 5 plattor. Hur många mörka plattor behövs på en uteplats med ${n} · ${n} plattor?`, answer:ans, figure:FIGP.ram(5),
      hints:['Börja med mindre uteplatser, till exempel 3 · 3 och 4 · 4. Hur många mörka plattor har de?', '3 · 3 ger 8, 4 · 4 ger 12 och 5 · 5 ger 16. Hur mycket ökar det varje gång?'],
      solution:`Antalet ökar med 4 varje gång. Varje sida har ${n} plattor, men hörnen hör till två sidor: 4 · ${n} − 4 = ${ans} plattor.`,
      wrongs:[[4*n,'Räknade du hörnen två gånger? Varje hörn hör till två sidor.'],[n*n,'Det är alla plattor. Bara kanten ska räknas.']] }); },

  /* Spår 3 */
  kvadraterStora(){ const n = rnd(6,10), ans = kvadratSumma(n), led = []; for (let i = n; i >= 1; i--) led.push(i*i);
    return numQ({ prompt:`Hur många kvadrater av alla storlekar finns det i ett rutnät med ${n} · ${n} rutor? Använd mönstret från mindre rutnät.`, answer:ans,
      hints:['Hur många kvadrater av varje storlek finns i ett 3 · 3-rutnät? Ser du ett mönster?', `I ett 3 · 3-rutnät finns 9 + 4 + 1. I ett ${n} · ${n}-rutnät finns ${n} · ${n} små kvadrater, ${n-1} · ${n-1} av nästa storlek, och så vidare.`],
      solution:`${led.join(' + ')} = ${ans} kvadrater.`,
      wrongs:[[n*n,'Det är bara de minsta kvadraterna. Hur många finns det av de andra storlekarna?']] }); },
  summa(){ const N = pick([20,30,40,50,60,80,100]), ans = N*(N + 1)/2;
    return numQ({ prompt:`Räkna ut 1 + 2 + 3 + … + ${N}. Börja med ett enklare fall, till exempel 1 + 2 + 3 + 4.`, answer:ans,
      hints:['Para ihop det första och det sista talet i 1 + 2 + 3 + 4. Vad blir varje par?', `1 + ${N} = ${N + 1}, 2 + ${N - 1} = ${N + 1} … Hur många sådana par blir det med talen 1 till ${N}?`],
      solution:`Enklare fall: 1 + 4 = 5 och 2 + 3 = 5, alltså 2 par med summan 5. Med talen 1 till ${N} blir det ${N/2} par med summan ${N + 1}: ${N/2} · ${N + 1} = ${numSp(ans)}.`,
      wrongs:[[N*(N + 1),'Hur många par blir det? Varje tal används bara en gång.'],[N/2*N,`Vad blir summan i varje par? 1 + ${N} = ?`]] }); },
  storaKvadrater(){ let n, k; do { n = rnd(5,9); k = rnd(2,4); } while (k > n - 2);
    const ans = (n - k + 1)**2;
    return numQ({ prompt:`Hur många kvadrater med storleken ${k} · ${k} finns det i ett rutnät med ${n} · ${n} rutor?`, answer:ans,
      hints:[`Pröva ett enklare fall: hur många 2 · 2-kvadrater finns i ett 3 · 3-rutnät? Och i ett 4 · 4?`, `I en rad med ${n} rutor kan en kvadrat som är ${k} rutor bred börja på ${n - k + 1} platser. Hur många rader kan den börja på?`],
      solution:`Kvadraten kan börja på ${n} − ${k} + 1 = ${n - k + 1} platser i sidled och ${n - k + 1} platser i höjdled. ${n - k + 1} · ${n - k + 1} = ${ans} kvadrater.`,
      wrongs:[[(n - k)**2,`Pröva i ett mindre rutnät. Hur många 2 · 2-kvadrater finns i ett 3 · 3-rutnät? Det är 4, inte 1.`]] }); },
  regel(){ const t = rnd(0,2);
    const fall = [
      { vad:'bord i en rad och personer som får plats', kol:['Bord','Personer'], f:n => 2*n + 2, start:1, regler:['personer = 2 · bord + 2','personer = 4 · bord','personer = bord + 3'], why:'Varje bord ger 2 platser, och ändarna ger 2 till.' },
      { vad:'kvadrater av stickor i en rad', kol:['Kvadrater','Stickor'], f:n => 3*n + 1, start:1, regler:['stickor = 3 · kvadrater + 1','stickor = 4 · kvadrater','stickor = kvadrater + 3'], why:'Varje kvadrat behöver 3 nya stickor, och den första behöver 1 till.' },
      { vad:'mörka kantplattor på en kvadratisk uteplats, där sidan har n plattor', kol:['Sidan','Kantplattor'], f:n => 4*n - 4, start:3, regler:['kantplattor = 4 · sidan − 4','kantplattor = 4 · sidan','kantplattor = sidan + 5'], why:'Fyra sidor med lika många plattor, men de fyra hörnen räknas bara en gång.' }
    ][t];
    const rader = [0,1,2,3].map(i => [fall.start + i, fall.f(fall.start + i)]);
    return choiceQ({ instr:'Välj den regel som stämmer för alla rader.', prompt:`Tabellen visar ${fall.vad}. Vilken regel stämmer för hela tabellen, så att du kan räkna ut vilket antal som helst?`,
      figure:FIGP.tabell(fall.kol, rader, `En tabell med kolumnerna ${fall.kol[0]} och ${fall.kol[1]}. ${rader.map(r => `${r[0]} ger ${r[1]}`).join(', ')}.`),
      options:fall.regler, answer:fall.regler[0],
      hints:['Pröva varje regel på alla rader i tabellen. Stämmer den varje gång?', `Hur mycket ökar ${fall.kol[1].toLowerCase()} för varje rad? Det talet står framför gångertecknet i regeln.`],
      solution:`Regeln ${fall.regler[0]} stämmer för alla rader, till exempel ${rader[2][0]} ger ${rader[2][1]}. ${fall.why}`,
      diagnose: () => 'Inte riktigt. Den regeln stämmer kanske för en rad, men inte för alla. Pröva den på den sista raden.' }); }
};

/* ---------- Del 4: Uppskatta det stora (matematik-ak5-uppskatta-det-stora) ---------- */
const U = {
  /* Spår 1 */
  glasVecka(){ const e = pick([20,25,30]), g = pick([2,3]), ans = e*g*5;
    return numQ({ prompt:`Ungefär hur många glas vatten dricker alla i en klass i skolan på en vecka? Anta: ca ${e} elever, ca ${g} glas per elev och dag och 5 skoldagar.`, answer:ans,
      hints:['Hur kan du dela upp frågan i mindre frågor?', `Först glasen på en dag för hela klassen: ${e} · ${g} = ${e*g}. Sedan gånger 5 dagar.`],
      solution:`${e} · ${g} = ${e*g} glas på en dag. ${e*g} · 5 = ${ans}. Svar: ungefär ${ans} glas.`,
      wrongs:[[e*g,'Det är glasen på en dag. Hur många dagar har en skolvecka?'],[e + g + 5,'Ska du lägga ihop eller räkna gånger?']] }); },
  rimligt(){ const t = rnd(0,4);
    const fall = [
      { q:'Ungefär hur många steg går man på 1 kilometer? Anta att två steg är ungefär 1 meter.', ans:2000, h:'1 kilometer är 1 000 meter. Hur många steg blir det per meter?', s:'1 km = 1 000 m. 1 000 · 2 = 2 000 steg.' },
      { q:'Ungefär hur många timmar är en elev i skolan på ett läsår? Anta ca 6 timmar om dagen och ca 180 skoldagar.', ans:1000, h:'Räkna med runda tal: 6 · 200 är ungefär lika mycket.', s:'6 · 180 = 1 080. Det är ungefär 1 000 timmar.' },
      { q:'Ungefär hur många bokstäver finns det på en boksida? Anta ca 50 bokstäver på en rad och ca 30 rader.', ans:1500, h:'Räkna 5 · 3 först. Lägg sedan till nollorna.', s:'50 · 30 = 1 500 bokstäver.' },
      { q:'Ungefär hur många elever går det på en skola med 20 klasser? Anta ca 25 elever i varje klass.', ans:500, h:'Hur mycket är 25 · 2? Lägg sedan till en nolla.', s:'25 · 20 = 500 elever.' },
      { q:'Ungefär hur många gånger öppnas klassrumsdörren på en vecka? Anta ca 10 gånger per lektion, 6 lektioner om dagen och 5 dagar.', ans:300, h:'Hur många gånger öppnas dörren på en dag?', s:'10 · 6 = 60 gånger på en dag. 60 · 5 = 300 gånger.' }
    ][t];
    const opt = [fall.ans/10, fall.ans, fall.ans*10].map(numSp);
    return choiceQ({ instr:'Välj det svar som är rimligt.', prompt:fall.q, options:opt, answer:numSp(fall.ans),
      hints:['Dela upp frågan och räkna med antagandena. Vilket räknesätt passar?', fall.h],
      solution:`${fall.s} Därför är ${numSp(fall.ans)} rimligt.`,
      diagnose: () => 'Inte riktigt. Räkna med antagandena i frågan. Hur många nollor får svaret?' }); },
  avrunda(){ let a; do { a = rnd(18,34); } while (a % 10 === 5 || a % 10 === 0);
    const k = rnd(4,9), r = r10(a), ans = r*k;
    return numQ({ prompt:`På en skola finns ${k} klasser. I varje klass går ${a} elever. Avrunda antalet elever i en klass till närmaste tiotal. Ungefär hur många elever går på skolan?`, answer:ans,
      hints:[`Vilket tiotal ligger ${a} närmast, ${Math.floor(a/10)*10} eller ${Math.floor(a/10)*10 + 10}?`, `${a} avrundas till ${r}. Räkna sedan ${r} · ${k}.`],
      solution:`${a} ≈ ${r}. ${r} · ${k} = ${ans}. Svar: ungefär ${ans} elever.`,
      wrongs:[[a*k,`Det är det exakta svaret. Avrunda först ${a} till närmaste tiotal.`]] }); },
  sidaBok(){ const b = pick([40,50,60]), r = pick([20,25,30]), ans = b*r;
    return numQ({ prompt:`Ungefär hur många bokstäver finns det på en sida i en kapitelbok? Anta: ca ${b} bokstäver på en rad och ca ${r} rader på en sida.`, answer:ans,
      hints:['Hur många rader finns det, och hur många bokstäver har varje rad?', `Räkna ${b} · ${r}. Tips: räkna ${b/10} · ${r} och lägg till en nolla.`],
      solution:`${b} · ${r} = ${numSp(ans)}. Svar: ungefär ${numSp(ans)} bokstäver på en sida.`,
      wrongs:[[b + r,'Varje rad har lika många bokstäver. Ska du lägga ihop eller räkna gånger?']] }); },

  /* Spår 2 */
  lasar(){ const e = pick([20,25,30]), g = pick([2,3]), ans = e*g*180;
    return numQ({ prompt:`Ungefär hur många glas vatten dricker alla i en klass i skolan på ett läsår? Anta: ca ${e} elever, ca ${g} glas per elev och dag och ca 180 skoldagar.`, answer:ans,
      hints:['Dela upp frågan. Hur många glas dricker klassen på en dag?', `${e} · ${g} = ${e*g} glas på en dag. Räkna sedan ${e*g} · 180.`],
      solution:`${e} · ${g} = ${e*g}. ${e*g} · 180 = ${numSp(ans)}. Svar: ungefär ${numSp(ans)} glas.`,
      wrongs:[[e*g*5,'Det är en vecka. Hur många skoldagar har ett läsår?'],[e*g,'Det är en dag. Hur många dagar är det?']] }); },
  bokstaverBok(){ const s = pick([100,150,200,300]), ans = 50*30*s;
    return numQ({ prompt:`Ungefär hur många bokstäver finns det i en bok med ${s} sidor? Anta: ca 50 bokstäver på en rad och ca 30 rader på en sida.`, answer:ans,
      hints:['Dela upp frågan. Hur många bokstäver finns på en sida?', `50 · 30 = 1 500 på en sida. Räkna sedan 1 500 · ${s}.`],
      solution:`50 · 30 = 1 500 bokstäver på en sida. 1 500 · ${s} = ${numSp(ans)}. Svar: ungefär ${numSp(ans)} bokstäver.`,
      wrongs:[[1500,'Det är bokstäverna på en sida. Hur många sidor har boken?']] }); },
  orimligt(){ const N = namn(), t = rnd(0,1);
    const fall = [
      { q:'ord som hela klassen skriver i skolan på ett läsår', ok:['ca 25 elever i klassen','ca 100 ord per elev och dag','ca 180 skoldagar'], fel:['ca 2 500 elever i klassen','ca 100 000 ord per elev och dag','ca 1 800 skoldagar'], why:['En klass har inte tusentals elever.','Ingen hinner skriva så många ord på en dag.','Ett år har bara 365 dagar.'] },
      { q:'glas vatten som hela klassen dricker i skolan på ett läsår', ok:['ca 25 elever i klassen','ca 2 glas per elev och dag','ca 180 skoldagar'], fel:['ca 250 elever i klassen','ca 50 glas per elev och dag','ca 1 800 skoldagar'], why:['En klass har inte hundratals elever.','Ingen dricker så många glas på en skoldag.','Ett år har bara 365 dagar.'] }
    ][t];
    const i = rnd(0,2), opt = fall.ok.slice(); opt[i] = fall.fel[i];
    return choiceQ({ instr:'Välj det antagande som inte är rimligt.', prompt:`${N} uppskattar hur många ${fall.q}. ${N} gör tre antaganden. Vilket antagande är inte rimligt?`, options:opt, answer:fall.fel[i],
      hints:['Tänk på din egen klass och din egen skoldag. Vilket tal är alldeles för stort?', 'Jämför varje antagande med något du vet: hur många går i en klass, hur många dagar har ett år?'],
      solution:`"${fall.fel[i]}" är inte rimligt. ${fall.why[i]}`,
      diagnose: () => 'Inte riktigt. Det antagandet är rimligt. Vilket tal stämmer inte med verkligheten?' }); },
  andratAntagande(){ const N = namn(), g = pick([5,10]), f = pick([2,3]), d = 180, l = 6, orig = g*l*d, ans = orig*f;
    return numQ({ prompt:`${N} uppskattar hur många gånger klassrumsdörren öppnas på ett läsår: ${g} · ${l} · ${d} = ${numSp(orig)}. Där är ${g} gånger per lektion, ${l} lektioner om dagen och ${d} dagar. Vad blir svaret om dörren öppnas ${g*f} gånger per lektion i stället?`, answer:ans,
      hints:[`Hur många gånger större är ${g*f} än ${g}? Vad händer då med hela svaret?`, `${g*f} är ${f} gånger så mycket som ${g}. Då blir svaret ${f} gånger så stort: ${numSp(orig)} · ${f}.`],
      solution:`${g*f} · ${l} · ${d} = ${numSp(ans)}. Det är ${f} gånger så mycket som ${numSp(orig)}, eftersom ett av talen blev ${f} gånger så stort.`,
      wrongs:[[orig + g*f - g,`Ett av talen i gångeruträkningen blev ${f} gånger så stort. Vad händer då med svaret?`]] }); },

  /* Spår 3 */
  jorden(){ const spd = pick([5000,8000,10000,20000]), ans = 80000000/spd;
    return numQ({ prompt:`Jorden är ungefär 40 000 km runt. Anta att två steg är ungefär 1 meter, och att någon går ${numSp(spd)} steg om dagen. Ungefär hur många dagar skulle det ta att gå runt jorden?`, answer:ans,
      hints:['Dela upp frågan. Hur många meter är 40 000 km?', `40 000 km = 40 000 000 m. Två steg per meter ger 80 000 000 steg. Dela sedan med ${numSp(spd)}.`],
      solution:`40 000 km = 40 000 000 m. 40 000 000 · 2 = 80 000 000 steg. 80 000 000 / ${numSp(spd)} = ${numSp(ans)}. Svar: ungefär ${numSp(ans)} dagar.`,
      wrongs:[[40000000/spd,'Två steg är en meter. Hur många steg blir 40 000 000 meter?'],[40000/spd,'Hur många meter är en kilometer?']] }); },
  lagHog(){ const s = pick([[100,200],[150,250],[200,300]]), hog = Math.random() < .5, v = hog ? [60,35,s[1]] : [40,25,s[0]], ans = v[0]*v[1]*v[2], annat = (hog ? 40*25*s[0] : 60*35*s[1]);
    return numQ({ prompt:`Du uppskattar antalet bokstäver i en bok. En rad har 40–60 bokstäver, en sida har 25–35 rader och boken har ${s[0]}–${s[1]} sidor. Vilken är den ${hog ? 'högsta' : 'lägsta'} uppskattningen du kan få med de talen?`, answer:ans,
      hints:[`Vilka tal ska du välja för att svaret ska bli så ${hog ? 'stort' : 'litet'} som möjligt?`, `Välj det ${hog ? 'största' : 'minsta'} talet i varje del: ${v[0]} · ${v[1]} · ${v[2]}.`],
      solution:`${v[0]} · ${v[1]} = ${numSp(v[0]*v[1])} bokstäver på en sida. ${numSp(v[0]*v[1])} · ${v[2]} = ${numSp(ans)}. Det riktiga antalet ligger troligen mellan den lägsta och den högsta uppskattningen.`,
      wrongs:[[annat,`Det är den ${hog ? 'lägsta' : 'högsta'} uppskattningen. Vilka tal ger ett ${hog ? 'större' : 'mindre'} svar?`]] }); },
  jamfor(){ const [A, Bn] = flera(2), e = pick([20,25,30]), g2 = rnd(1,2), g1 = g2 + rnd(1,2), ans = e*(g1 - g2)*180;
    return numQ({ prompt:`${A} och ${Bn} uppskattar hur många glas vatten en klass med ${e} elever dricker i skolan på ett läsår med 180 skoldagar. ${A} antar ${g1} glas per elev och dag. ${Bn} antar ${g2} ${g2 === 1 ? 'glas' : 'glas'} per elev och dag. Hur mycket större blir ${A}s uppskattning?`, answer:ans,
      hints:['Hur stor är skillnaden för en elev på en dag? Hur många elever och dagar är det?', `Skillnaden är ${g1 - g2} glas per elev och dag. Räkna ${e} · ${g1 - g2} · 180.`],
      solution:`${A}: ${e} · ${g1} · 180 = ${numSp(e*g1*180)}. ${Bn}: ${e} · ${g2} · 180 = ${numSp(e*g2*180)}. Skillnaden är ${numSp(ans)} glas. Ett litet antagande gör stor skillnad när det gångras med stora tal.`,
      wrongs:[[g1 - g2,'Det är skillnaden för en elev på en dag. Hur många elever och dagar är det?'],[e*(g1 - g2),'Det är skillnaden på en dag. Hur många dagar har läsåret?']] }); },
  tappadNolla(){ const N = namn(), a = pick([20,30,40]), b = pick([4,5,6,8]), c = pick([180,200]), ans = a*b*c;
    const opt = [ans/10, ans, ans*10].map(numSp);
    return choiceQ({ instr:'Välj det svar som är rätt.', prompt:`${N} räknar ${a} · ${b} · ${c} och får ${numSp(ans/10)}. Gör ett överslag. Vilket svar är rätt?`, options:opt, answer:numSp(ans),
      hints:[`Räkna en del i taget. Hur mycket är ${a} · ${b}?`, `${a} · ${b} = ${a*b}. Hur mycket blir ${a*b} · ${c}? Räkna ${a*b} · ${c/10} och lägg till en nolla.`],
      solution:`${a} · ${b} = ${a*b}. ${a*b} · ${c} = ${numSp(ans)}. ${N} har tappat en nolla. Ett överslag hjälper dig att se om svaret är rimligt.`,
      diagnose: () => 'Inte riktigt. Räkna antalet nollor. Hur många nollor finns det i talen tillsammans?' }); }
};

/* ---------- Del 5: Problem med bråk och procent (matematik-ak5-problem-med-brak-och-procent) ---------- */
const PROC = { 50:[2,'hälften','1/2'], 25:[4,'en fjärdedel','1/4'], 10:[10,'en tiondel','1/10'] };
const P = {
  /* Spår 1 */
  procentAv(){ const p = pick([50,25,10]), [d, ord, br] = PROC[p], q = d === 2 ? rnd(4,20) : d === 4 ? rnd(3,12) : rnd(2,9), N = d*q;
    const [sak, egen] = pick([['kaniner','är vita'],['äpplen','är röda'],['böcker','är faktaböcker'],['pennor','är blå']]);
    const w = [[N - q,`Det är resten. Hur många ${sak} ${egen}?`]]; if (p !== q) w.push([p,'Det är procenttalet. Hur mycket är en del av stapeln?']);
    return numQ({ prompt:`Det finns ${N} ${sak}. ${p} % av dem ${egen}. Hur många ${egen.replace(/^är /, 'är ')}?`, answer:q, figure:FIGP.stapel(d, `${N} ${sak}`, 1),
      hints:[`Hur många lika delar ska stapeln delas i för ${p} %?`, `${p} % är ${ord} (${br}). Dela ${N} i ${d} lika delar: ${N} / ${d}.`],
      solution:`${p} % = ${br}. ${N} / ${d} = ${q}. Svar: ${q} ${sak} ${egen}.`,
      wrongs:w }); },
  procentBrak(){ const p = pick([50,25,75,10]), ratt = {50:'1/2',25:'1/4',75:'3/4',10:'1/10'}[p];
    const andra = shuffle(['1/2','1/4','3/4','1/10'].filter(x => x !== ratt)).slice(0, 1);
    const opt = [...new Set([ratt, `1/${p}`, ...andra, ...shuffle(["1/2","1/4","3/4","1/10"])])].slice(0, 3);
    return choiceQ({ instr:'Välj bråket som är lika mycket.', prompt:`Vilket bråk är samma som ${p} %?`, options:opt, answer:ratt,
      hints:[`Procent betyder hundradelar. ${p} % är ${p} av 100. Hur stor del av 100 är det?`, p === 75 ? '25 % är en fjärdedel. Hur många fjärdedelar är 75 %?' : `Hur många gånger får ${p} plats i 100?`],
      solution:`${p} % är ${p} av 100, och det är ${ratt}. ${p === 75 ? 'Tre fjärdedelar: 3 · 25 = 75.' : `${p} får plats ${100/p} gånger i 100.`}`,
      diagnose: () => `Inte riktigt. ${p} % betyder ${p} av 100. Hur stor del av helheten är det?` }); },
  kvar(){ const N = namn(), q = rnd(5,20), T = 4*q;
    return numQ({ prompt:`Ett pussel har ${T} bitar. ${N} har lagt 3/4 av bitarna. Hur många bitar har ${N} kvar att lägga?`, answer:q, figure:FIGP.stapel(4, `${T} bitar`, 3),
      hints:['I hur många lika delar ska stapeln delas? Hur många delar är kvar?', `Dela ${T} i 4 lika delar: ${T} / 4 = ${q}. En del är kvar.`],
      solution:`${T} / 4 = ${q} bitar i varje del. 3 delar är lagda, 1 del är kvar. Svar: ${q} bitar kvar.`,
      wrongs:[[3*q,`Det är bitarna som ${N} har lagt. Hur många är kvar?`]] }); },
  brakAv(){ const d = pick([3,4,5]), k = rnd(1,2), q = rnd(3,12), T = d*q, ans = k*q;
    const [sak, egen] = pick([['pennor','blå'],['kulor','gröna'],['bollar','gula']]);
    const w = k === 2 ? [[q,'Det är en del. Hur många delar ska du ta?']] : [[T - q,`Det är resten. Hur många är ${egen}?`]];
    return numQ({ prompt:`En låda har ${T} ${sak}. ${k}/${d} av dem är ${egen}. Hur många ${sak} är ${egen}?`, answer:ans, figure:FIGP.stapel(d, `${T} ${sak}`, k),
      hints:[`I hur många lika delar ska stapeln delas för ${k}/${d}?`, `${T} / ${d} = ${q} i varje del. Ta ${k === 1 ? 'en del' : 'två delar'}.`],
      solution:`${T} / ${d} = ${q}. ${k === 1 ? '' : `2 · ${q} = ${ans}. `}Svar: ${ans} ${sak} är ${egen}.`,
      wrongs:w }); },

  /* Spår 2 */
  procentKvar(){ const q = rnd(10,25), T = 4*q;
    return numQ({ prompt:`En påhittad affär har ${T} tröjor. 75 % av tröjorna säljs på en dag. Hur många tröjor är kvar?`, answer:q, figure:FIGP.stapel(4, `${T} tröjor`),
      hints:['Hur stor del är 75 %? Hur stor del är då kvar?', `75 % är 3/4. Kvar är 1/4: ${T} / 4.`],
      solution:`75 % = 3/4, så 1/4 är kvar. ${T} / 4 = ${q}. Svar: ${q} tröjor kvar.`,
      wrongs:[[3*q,'Det är tröjorna som såldes. Hur många är kvar?']] }); },
  avResten(){ let a, b, c, m, N; do { a = pick([3,4,5]); [b, c] = pick([[1,2],[2,3],[3,4],[1,3]]); m = rnd(1,4); N = a*c*m; } while (N < 12 || N > 80);
    const forsta = N/a, rest = N - forsta, ans = rest*b/c;
    return numQ({ prompt:`I en skolträdgård finns ${N} plantor. 1/${a} av plantorna är tomater. ${b}/${c} av resten är bönor. Hur många bönplantor finns det?`, answer:ans, figure:FIGP.stapel(a, `${N} plantor`, 1),
      hints:['Hur många plantor är resten, när tomaterna är borta?', `1/${a} av ${N} är ${forsta}. Resten är ${N} − ${forsta} = ${rest}. Rita resten som en ny stapel och ta ${b}/${c} av den.`],
      solution:`Tomater: ${N} / ${a} = ${forsta}. Resten: ${N} − ${forsta} = ${rest}. ${b}/${c} av ${rest}: ${rest} / ${c} = ${rest/c}${b > 1 ? ` och ${b} · ${rest/c} = ${ans}` : ''}. Svar: ${ans} bönplantor.`,
      wrongs:[[N*b/c,`Det är ${b}/${c} av alla plantor. Läs igen: av vad ska du ta ${b}/${c}?`],[rest,`Det är resten. Hur stor del av resten är bönor?`]] }); },
  vilketMest(){ const [p, dp] = pick([[25,4],[10,10],[50,2]]), [br, db] = pick([['1/3',3],['1/5',5]]);
    const A = dp*rnd(3,15), va = A/dp; let B;
    if (Math.random() < .25) B = db*va; else { do { B = db*rnd(3,15); } while (B/db === va); }
    const vb = B/db, opt = [`${p} % av ${A}`, `${br} av ${B}`, 'De är lika mycket'], ans = va > vb ? opt[0] : vb > va ? opt[1] : opt[2];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Vilket är mest: ${p} % av ${A} eller ${br} av ${B}?`, options:opt, answer:ans,
      hints:[`Räkna ut båda. Vilket bråk är ${p} %?`, `${p} % av ${A} är ${A} / ${dp}. ${br} av ${B} är ${B} / ${db}.`],
      solution:`${p} % av ${A} = ${A} / ${dp} = ${va}. ${br} av ${B} = ${B} / ${db} = ${vb}. ${ans === opt[2] ? 'De är lika mycket.' : `${ans} är mest.`}`,
      diagnose: () => 'Inte riktigt. Räkna ut båda delarna. Vilket tal blir störst?' }); },
  kuber(){ const N = namn(), m = rnd(2,6), T = 8*m, forsta = T/4, rest = T - forsta, ans = rest/2;
    return numQ({ prompt:`${N} har ${T} kuber. ${N} lägger 25 % av kuberna i en hög. Sedan lägger ${N} hälften av resten i en annan hög. Hur många kuber är kvar?`, answer:ans, figure:FIGP.stapel(4, `${T} kuber`, 1),
      hints:['Hur många kuber är resten efter den första högen?', `25 % av ${T} är ${forsta}. Resten är ${rest}. Hälften av resten läggs undan.`],
      solution:`${T} / 4 = ${forsta}. Resten: ${T} − ${forsta} = ${rest}. Hälften av ${rest} är ${ans}. Svar: ${ans} kuber kvar.`,
      wrongs:[[T/4 === ans ? -1 : T/2 - forsta,'Hälften av resten är inte samma sak som hälften av alla. Hur många var resten?'],[rest,'Det är resten efter den första högen. Sedan läggs hälften av resten undan.']] }); }
};
P.baklanges = function(){ if (Math.random() < .5) { const k = rnd(4,20), ans = 4*k;
    return numQ({ prompt:`25 % av ett tal är ${k}. Vilket är talet?`, answer:ans, figure:FIGP.stapel(4, 'talet', 1),
      hints:['Hur stor del av talet är 25 %? Hur många sådana delar är hela talet?', `25 % är 1/4. En del är ${k}. Hela talet är 4 delar: 4 · ${k}.`],
      solution:`25 % = 1/4. En del är ${k}, så hela talet är 4 · ${k} = ${ans}. Kontroll: ${ans} / 4 = ${k}.`,
      wrongs:k % 4 === 0 ? [[k/4,`${k} är redan 25 % av talet. Ska talet vara större eller mindre än ${k}?`]] : [] }); }
  const k = 2*rnd(2,8), hel = 10*k, ans = hel*3/4;
  return numQ({ prompt:`10 % av ett tal är ${k}. Hur mycket är 75 % av talet?`, answer:ans,
    hints:['Börja baklänges: om 10 % är ' + k + ', vad är då hela talet?', `Hela talet är 10 · ${k} = ${hel}. 75 % är 3/4 av ${hel}.`],
    solution:`Hela talet: 10 · ${k} = ${hel}. ${hel} / 4 = ${hel/4}. 3 · ${hel/4} = ${ans}.`,
    wrongs:[[hel,'Det är hela talet. Hur mycket är 75 % av det?'],[75*k/10 === ans ? -1 : k*3,'Hur stort är hela talet först?']] }); };
Object.assign(P, {
  moa(){ const N = namn(), m = rnd(2,6), T = 16*m, f = T/4, s = (T - f)/4, ans = f + s;
    return numQ({ prompt:`${N} har ${T} kulor. ${N} ger först bort 25 % av kulorna. Sedan ger ${N} bort 25 % av resten. ${N} säger: "Då har jag gett bort hälften." Hur många kulor har ${N} egentligen gett bort?`, answer:ans,
      figure:FIGP.stapel(4, `${T} kulor`, 1),
      hints:['Är 25 % av resten lika mycket som 25 % av alla?', `Först ${T} / 4 = ${f}. Resten är ${T - f}. 25 % av resten är ${T - f} / 4.`],
      solution:`25 % av ${T} = ${f}. Resten: ${T - f}. 25 % av ${T - f} = ${s}. ${f} + ${s} = ${ans}. Det är mindre än hälften (${T/2}), eftersom det andra steget tar av resten.`,
      wrongs:[[T/2,`Det är hälften. Är 25 % av resten lika mycket som 25 % av alla ${T}?`]] }); },
  delKvar(){ const a = pick([2,3,4,5]), b = pick([2,3,4]), n = (a - 1)*(b - 1), d = a*b, g = gcd(n, d);
    return fracQ({ instr:'Skriv svaret som ett bråk, till exempel 2/3. Förkorta så långt det går.', prompt:`${namn()} har en påse godis. Först äter kompisarna 1/${a} av godiset. Sedan äter de 1/${b} av resten. Hur stor del av allt godis är kvar?`, answer:{ n:n/g, d:d/g },
      figure:FIGP.stapel(a*b, 'allt godis'),
      hints:[`Dela stapeln i ${d} lika delar. Hur många delar är 1/${a}?`, `1/${a} är ${b} av ${d} delar. Resten är ${d - b} delar. 1/${b} av resten är ${st((d - b)/b, 'del', 'delar')}. Hur många delar är kvar?`],
      solution:`Stapeln har ${d} delar. Först försvinner ${b} delar, och ${d - b} är kvar. Sedan försvinner ${st((d - b)/b, 'del', 'delar')} till. Kvar: ${n} av ${d} delar = ${fracStr(n, d)}.` }); },
  vemHarRatt(){ const [L, A, Bn] = flera(3), T = pick([32,48,64,80]), q = T/4, r = (T - q)/4, aRatt = Math.random() < .5;
    const [r1, r2] = aRatt ? [`${q} + ${r} = ${q + r}`, `${q} + ${q} = ${2*q}`] : [`${q} + ${q} = ${2*q}`, `${q} + ${r} = ${q + r}`];
    const opt = [`${A} har rätt`, `${Bn} har rätt`, 'Båda har rätt'], ans = aRatt ? opt[0] : opt[1];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`En bok har ${T} sidor. ${L} läser 1/4 av boken på måndagen och 1/4 av resten på tisdagen. Hur många sidor har ${L} läst? ${A} skriver: ${r1} sidor. ${Bn} skriver: ${r2} sidor. Vem har rätt?`,
      options:opt, answer:ans,
      hints:['På tisdagen tar ' + L + ' 1/4 av resten. Hur många sidor är resten?', `Efter måndagen är ${T} − ${q} = ${T - q} sidor kvar. 1/4 av ${T - q} är ${r}.`],
      solution:`Måndag: ${T} / 4 = ${q}. Resten: ${T - q}. Tisdag: ${T - q} / 4 = ${r}. ${q} + ${r} = ${q + r} sidor. ${ans}. Den som skrev ${q} + ${q} tog 1/4 av alla sidor två gånger.`,
      diagnose: () => 'Inte riktigt. Läs noga: av vad tar ' + L + ' 1/4 på tisdagen?' }); }
});

/* ---------- Del 6: Förklara och motivera din lösning (matematik-ak5-forklara-och-motivera) ---------- */
const stolar = () => { const r = rnd(4,8), c = pick([10,12,15,20]), T = r*c, f = rnd(10, T - 10); return { r, c, T, f, ans:T - f }; };
const M = {
  /* Spår 1 */
  vilketEftersom(){ const N = namn(), t = rnd(0,2), a = rnd(3,8), b = pick([12,15,20,25]);
    const fall = [
      { p:`Det står ${a} lådor med ${b} kulor i varje. Hur många kulor finns det?`, s:`${a} · ${b} = ${a*b}`, ratt:`eftersom det är ${a} lådor med ${b} kulor i varje`, fel:[`eftersom ${a*b} är ett stort tal`, `eftersom man ska lägga ihop ${a} och ${b}`] },
      { p:`${N} har ${b + 30} kr och köper en bok för ${b} kr. Hur mycket har ${N} kvar?`, s:`${b + 30} − ${b} = 30`, ratt:'eftersom pengarna för boken ska dras bort', fel:['eftersom minus alltid ger rätt svar', `eftersom ${b + 30} är större än ${b}`] },
      { p:`${a*b} elever delas i grupper med ${b} i varje. Hur många grupper blir det?`, s:`${a*b} / ${b} = ${a}`, ratt:`eftersom alla elever delas i grupper med ${b} i varje`, fel:['eftersom delat alltid ger ett mindre tal', `eftersom det är ${a} elever i varje grupp`] }
    ][t];
    return choiceQ({ instr:'Välj den motivering som säger varför steget är rätt.', prompt:`${fall.p} Någon skriver steget ${fall.s}. Vilket "eftersom" motiverar steget?`, options:[fall.ratt, ...fall.fel], answer:fall.ratt,
      hints:['Att motivera är att säga varför steget passar just det här problemet. Vilken mening handlar om problemet?', 'Läs problemet igen. Vilket "eftersom" använder det som står i problemet?'],
      solution:`${fall.s}, ${fall.ratt}. Den motiveringen säger varför steget passar problemet.`,
      diagnose: () => 'Inte riktigt. Den meningen säger inte varför steget passar problemet. Vilken motivering använder det som står i problemet?' }); },
  vadSaknas(){ const { r, c, T, f, ans } = stolar(), t = rnd(0,3);
    const opt = ['Vad som söks', 'Eftersom, alltså varför', 'Svar med enhet', 'Kontroll'];
    let rader = [`Jag söker hur många stolar som fattas.`, `Alla stolar: ${r} · ${c} = ${T}, eftersom det är ${r} rader med ${c} i varje.`, `${T} − ${f} = ${ans}, eftersom ${f} stolar redan står.`, `Svar: ${ans} stolar till.`, `Kontroll: ${ans} + ${f} = ${T}.`];
    if (t === 0) rader.shift();
    if (t === 1) { rader[1] = `Alla stolar: ${r} · ${c} = ${T}.`; rader[2] = `${T} − ${f} = ${ans}.`; }
    if (t === 2) rader[3] = `Svar: ${ans}.`;
    if (t === 3) rader.pop();
    return choiceQ({ instr:'Välj den del som saknas.', prompt:`Problemet: Klassen ska ställa upp ${r} rader med ${c} stolar. ${f} stolar står redan. Hur många stolar till behöver de ställa upp? Vilken av de fyra delarna saknas i lösningen?`,
      figure:FIG.lastext('Lösningen', rader), options:opt, answer:opt[t],
      hints:['En lösning som andra kan följa har fyra delar: vad som söks, steg med eftersom, svar med enhet och kontroll. Leta efter en i taget.', 'Finns en mening som säger vad som söks? Har stegen ett eftersom? Står det vad svaret räknar? Finns en kontroll?'],
      solution:`${opt[t]} saknas. ${['Lösningen säger inte vad som söks.', 'Stegen säger inte varför de är rätt.', `Svaret ${ans} säger inte om det är stolar eller rader.`, 'Det finns ingen uträkning som kontrollerar svaret.'][t]}`,
      diagnose: () => 'Inte riktigt. Den delen finns i lösningen. Läs raderna en gång till. Vilken del hittar du inte?' }); },
  kontroll(){ const N = namn(), d = rnd(2,5), q = rnd(3,9), a = rnd(2,9), s = q + a, x = q*d;
    const ratt = `${x} / ${d} = ${q} och ${q} + ${a} = ${s}`, opt = [ratt, `${s} − ${a} = ${q} och ${q} · ${d} = ${x}`, `${x} + ${a} = ${x + a}`];
    return choiceQ({ instr:'Välj den kontroll som visar att svaret stämmer.', prompt:`Problemet: Ett tal delas med ${d}. Sedan läggs ${a} till. Svaret blir ${s}. ${N} har räknat ut att talet är ${x}. Vilken kontroll visar att svaret stämmer?`,
      options:opt, answer:ratt,
      hints:[`En kontroll börjar med svaret och räknar framåt. Kommer du tillbaka till ${s}?`, `Börja med ${x}. Gör samma steg som i problemet: först delat med ${d}, sedan plus ${a}.`],
      solution:`Kontrollen räknar framåt från svaret: ${ratt}. Det blev ${s}, alltså stämmer svaret. Att räkna samma steg baklänges igen är ingen kontroll.`,
      diagnose: () => `Inte riktigt. Börjar den uträkningen med svaret ${x} och slutar med ${s}?` }); },
  enhet(){ const t = rnd(0,1);
    let p, steg, ratt, fel;
    if (t === 0) { const { r, c, T, f, ans } = stolar(); p = `Klassen ska ställa upp ${r} rader med ${c} stolar. ${f} stolar står redan. Hur många stolar till behöver de ställa upp?`; steg = `${r} · ${c} = ${T}. ${T} − ${f} = ${ans}.`; ratt = `Svar: ${ans} stolar till`; fel = [`Svar: ${ans} rader`, `Svar: ${T} stolar till`]; }
    else { const l = rnd(3,7), b = pick([20,25,30]), T = l*b, u = rnd(10, T - 10); p = `Biblioteket har ${l} hyllor med ${b} böcker på varje. ${u} böcker är utlånade. Hur många böcker står kvar?`; steg = `${l} · ${b} = ${T}. ${T} − ${u} = ${T - u}.`; ratt = `Svar: ${T - u} böcker står kvar`; fel = [`Svar: ${T - u} hyllor`, `Svar: ${T} böcker står kvar`]; }
    return choiceQ({ instr:'Välj det svar som ska stå sist i lösningen.', prompt:`${p} Lösningen: ${steg} Vilket svar ska stå sist?`, options:[ratt, ...fel], answer:ratt,
      hints:['Vad frågar problemet efter? Vilket tal är svaret, och vad räknar det?', 'Det sista talet i uträkningen är svaret. Enheten är det som talet räknar.'],
      solution:`${ratt}. Svaret har rätt tal och en enhet som säger vad talet räknar.`,
      diagnose: () => 'Inte riktigt. Är det rätt tal? Och räknar talet det som problemet frågar efter?' }); },

  /* Spår 2 */
  restDelat(){ const l = rnd(5,8), p = pick([24,36,48]), T = l*p; let k; do { k = pick([25,30,40]); } while (T % k === 0);
    const kl = Math.floor(T/k), over = T % k, fraga = Math.random() < .5;
    return numQ({ prompt:`En skola köper ${l} lådor med ${p} pennor i varje. Varje klass ska få ${k} pennor. ${fraga ? 'Hur många klasser kan få pennor?' : 'Hur många pennor blir över när så många klasser som möjligt har fått pennor?'}`, answer:fraga ? kl : over,
      hints:['Vad söker du? Hur många pennor finns det allt som allt?', `Alla pennor: ${l} · ${p} = ${T}, eftersom det är ${l} lådor med ${p} i varje. Hur många gånger får ${k} plats i ${T}?`],
      solution:`Alla pennor: ${l} · ${p} = ${T}. ${T} / ${k} = ${kl} och ${over} blir över, eftersom ${kl} · ${k} = ${kl*k}. Svar: ${kl} klasser får pennor och ${over} pennor blir över. Kontroll: ${kl*k} + ${over} = ${T}.`,
      wrongs:fraga ? [[kl + 1,`Räcker pennorna till en klass till? Hur många pennor behövs för ${kl + 1} klasser?`],[T,'Det är alla pennor. Hur många klasser räcker de till?']] : [[T,'Det är alla pennor. Hur många går åt till klasserna?'],[kl,'Det är antalet klasser. Hur många pennor blir över?']] }); },
  rutorEftersom(){ const [A, Bn] = flera(2), k = rnd(2,4), o = rnd(6,15), S = (k + 1)*o;
    const ratt = `eftersom ${Bn} är 1 ruta och ${A} är ${k} rutor, alltså ${k + 1} lika rutor`;
    return choiceQ({ instr:'Välj den motivering som säger varför steget är rätt.', prompt:`${A} har ${k} gånger så många klistermärken som ${Bn}. Tillsammans har de ${S}. En lösning börjar med steget ${S} / ${k + 1} = ${o}. Vilket "eftersom" motiverar steget?`,
      options:[ratt, `eftersom det är två personer, ${A} och ${Bn}`, `eftersom ${A} har ${k} gånger så många`], answer:ratt,
      hints:[`Rita rutor: ${Bn} har 1 ruta. Hur många rutor har ${A}?`, `Tillsammans är det 1 + ${k} = ${k + 1} rutor. Varför delar man med ${k + 1}?`],
      solution:`${S} / ${k + 1} = ${o}, ${ratt}. En ruta är ${o}, så ${A} har ${k} · ${o} = ${k*o}.`,
      diagnose: () => `Inte riktigt. Den meningen förklarar inte varför man delar med ${k + 1}. Hur många rutor är det tillsammans?` }); },
  foljbar(){ const { r, c, T, f, ans } = stolar();
    const bra = `Jag söker hur många stolar som fattas. ${r} · ${c} = ${T}, eftersom det är ${r} rader med ${c} i varje. ${T} − ${f} = ${ans}, eftersom ${f} redan står. Svar: ${ans} stolar till. Kontroll: ${ans} + ${f} = ${T}.`;
    const opt = [bra, `${r} · ${c} = ${T}. ${T} − ${f} = ${ans}. Svar: ${ans} stolar.`, `Jag söker hur många stolar som fattas. Svar: ${ans} stolar till, eftersom jag räknade i huvudet.`];
    return choiceQ({ instr:'Välj den lösning som en kompis kan följa.', prompt:`Problemet: Klassen ska ställa upp ${r} rader med ${c} stolar. ${f} stolar står redan. Hur många stolar till behöver de ställa upp? Vilken lösning kan en kompis följa steg för steg utan att fråga?`,
      options:opt, answer:bra,
      hints:['Vilka fyra delar har en lösning som andra kan följa?', 'Leta efter vad som söks, steg med eftersom, svar med enhet och kontroll. Vilken lösning har alla fyra?'],
      solution:'Den lösning som börjar med "Jag söker" och har uträkningar med eftersom, ett svar med enhet och en kontroll kan en kompis följa. De andra saknar steg eller motiveringar.',
      diagnose: () => 'Inte riktigt. Den lösningen saknar något. Finns det steg med eftersom och en kontroll?' }); },
  saraFel(){ const N = namn(), d = rnd(2,5), q = rnd(3,9), a = rnd(2,8), s = q + a, ans = q*d, sw = (s + a)*d;
    return numQ({ prompt:`Problemet: Ett tal delas med ${d}. Sedan läggs ${a} till. Svaret blir ${s}. ${N} svarade ${sw}. Kontroll: ${sw} / ${d} = ${s + a} och ${s + a} + ${a} = ${s + 2*a}. Det blev inte ${s}. Vad är rätt svar?`, answer:ans,
      hints:['Vad gjorde ' + N + ' med plus ' + a + ' när ' + N + ' gick baklänges?', `Tvärtom till plus ${a} är minus ${a}: ${s} − ${a} = ${q}. Sedan tvärtom till delat med ${d}.`],
      solution:`${s} − ${a} = ${q}, eftersom tvärtom till plus är minus. ${q} · ${d} = ${ans}, eftersom tvärtom till delat är gånger. Kontroll: ${ans} / ${d} = ${q} och ${q} + ${a} = ${s}.`,
      wrongs:[[sw,`Det är svaret som ${N} fick. Kontrollen visade att det inte stämmer. Vad är tvärtom till plus?`],[q,'Du är halvvägs. Vad är tvärtom till delat med?']] }); },

  /* Spår 3 */
  motivering(){ const t = rnd(0,2), u = () => 2*rnd(1,20) + 1, j = () => 2*rnd(1,20), m = rnd(3,20);
    const fall = [
      { p:'Två udda tal blir alltid ett jämnt tal när man lägger ihop dem.', ratt:'Ett udda tal är ett jämnt tal plus 1. Två udda tal blir två jämna tal plus 1 + 1 = 2. Då blir allt jämnt.', ex:(() => { const a = [u(), u(), u(), u()]; return `Två exempel visar det: ${a[0]} + ${a[1]} = ${a[0] + a[1]} och ${a[2]} + ${a[3]} = ${a[2] + a[3]}.`; })(), fel:'Det stämmer, eftersom summan av två tal oftast är jämn.' },
      { p:'Ett jämnt tal plus ett udda tal blir alltid ett udda tal.', ratt:'Ett jämnt tal kan delas i par. Ett udda tal är par plus 1. Tillsammans blir det par plus 1, alltså udda.', ex:(() => { const a = j(), b = u(), c = j(), d = u(); return `Två exempel visar det: ${a} + ${b} = ${a + b} och ${c} + ${d} = ${c + d}.`; })(), fel:'Det stämmer, eftersom det udda talet är störst.' },
      { p:'Summan av tre tal som kommer efter varandra, till exempel 4 + 5 + 6, kan alltid delas med 3.', ratt:'Det första talet är 1 mindre än talet i mitten, och det sista är 1 större. Summan blir alltså tre gånger talet i mitten.', ex:`Två exempel visar det: ${m-1} + ${m} + ${m+1} = ${3*m} och 7 + 8 + 9 = 24.`, fel:'Det stämmer, eftersom det är tre tal.' }
    ][t];
    return choiceQ({ instr:'Välj den motivering som visar att det gäller alla tal.', prompt:`Påstående: ${fall.p} Vilken motivering visar att det gäller för alla tal, inte bara några?`, options:[fall.ratt, fall.ex, fall.fel], answer:fall.ratt,
      hints:['Kan några exempel visa att något gäller för alla tal? Det finns ju oändligt många tal.', 'Leta efter motiveringen som förklarar varför det alltid blir så, inte bara att det blev så i några fall.'],
      solution:`${fall.ratt} Exempel visar bara att det stämmer för just de talen. En motivering som säger varför gäller alla tal.`,
      diagnose: () => 'Inte riktigt. Visar den motiveringen varför det gäller för alla tal, eller bara för några?' }); },
  motexempel(){ const sant = ['Två jämna tal blir ett jämnt tal när man lägger ihop dem.', 'Ett heltal gånger 10 slutar alltid med 0.', 'Ett udda tal gånger ett udda tal blir ett udda tal.', 'Ett jämnt tal gånger ett heltal blir alltid ett jämnt tal.'];
    const falskt = pick([
      ['Alla tal som slutar på 4 kan delas med 4.', '14 slutar på 4, men 14 / 4 går inte jämnt ut.'],
      ['Två udda tal blir ett udda tal när man lägger ihop dem.', '3 + 5 = 8, och 8 är jämnt.'],
      ['Alla tal som kan delas med 2 kan också delas med 4.', '6 kan delas med 2, men inte med 4.'],
      ['Alla tal som kan delas med 3 är udda.', '6 kan delas med 3, men 6 är jämnt.']
    ]);
    const opt = [falskt[0], ...shuffle(sant).slice(0, 2)];
    return choiceQ({ instr:'Välj påståendet som inte alltid stämmer.', prompt:'Vilket påstående stämmer inte alltid? Leta efter ett motexempel, alltså ett exempel där det inte stämmer.', options:opt, answer:falskt[0],
      hints:['Pröva varje påstående med några olika tal. Hittar du ett tal där det inte stämmer?', 'Pröva med tal som 6, 14 eller 3 + 5. Ett enda motexempel räcker för att visa att något inte alltid gäller.'],
      solution:`"${falskt[0]}" stämmer inte alltid. Motexempel: ${falskt[1]} Ett enda motexempel räcker.`,
      diagnose: () => 'Inte riktigt. Det påståendet stämmer för alla tal. Pröva de andra med olika tal.' }); },
  rutorStora(){ const [A, Bn] = flera(2), k = rnd(2,4), o = rnd(8,40)*5, S = (k + 1)*o, ans = k*o;
    const w = [[o,`Det är ${Bn}s klistermärken. ${A} har ${k} rutor.`]]; if (S % k === 0) w.push([S/k,`${A} och ${Bn} är ${k + 1} rutor tillsammans, inte ${k}. Hur stor är en ruta?`]);
    return numQ({ prompt:`${A} har ${k} gånger så många klistermärken som ${Bn}. Tillsammans har de ${numSp(S)}. Hur många har ${A}? Talen är stora, så det tar lång tid att pröva sig fram. Rita rutor i stället.`, answer:ans,
      hints:[`Rita rutor: ${Bn} är 1 ruta och ${A} är ${k} rutor. Hur många rutor är det tillsammans?`, `${k + 1} rutor är ${numSp(S)}. En ruta är ${numSp(S)} / ${k + 1} = ${o}.`],
      solution:`Det är ${k + 1} lika rutor, eftersom ${Bn} är 1 ruta och ${A} är ${k}. ${numSp(S)} / ${k + 1} = ${o}. ${A}: ${k} · ${o} = ${numSp(ans)}. Kontroll: ${numSp(ans)} + ${o} = ${numSp(S)}.`,
      wrongs:w }); },
  vilkenRad(){ const T = 5*rnd(4,12), q = T/5, h = T - q, fel = rnd(2,3), dq = pick([-1,1]), dh = pick([-2,2]);
    let rader;
    if (fel === 2) { const q2 = q + dq, h2 = T - q2;
      rader = ['Rad 1: Jag söker hur många pennor som är hela.', `Rad 2: ${T} / 5 = ${q2}, eftersom 1/5 är en av fem lika delar.`, `Rad 3: ${T} − ${q2} = ${h2}, eftersom de trasiga ska bort.`, `Rad 4: Svar: ${h2} hela pennor. Kontroll: ${q2} + ${h2} = ${T}.`]; }
    else { const h2 = h + dh;
      rader = ['Rad 1: Jag söker hur många pennor som är hela.', `Rad 2: ${T} / 5 = ${q}, eftersom 1/5 är en av fem lika delar.`, `Rad 3: ${T} − ${q} = ${h2}, eftersom de trasiga ska bort.`, `Rad 4: Svar: ${h2} hela pennor. Kontroll: ${q} + ${h2} = ${q + h2}.`]; }
    const opt = ['Rad 2', 'Rad 3', 'Rad 4'];
    return choiceQ({ instr:'Välj raden där felet finns.', prompt:`Problemet: En låda har ${T} pennor. 1/5 av pennorna är trasiga. Hur många pennor är hela? Lösningen har ett räknefel. På vilken rad finns felet?`,
      figure:FIG.lastext('Lösningen', rader), options:opt, answer:opt[fel - 2],
      hints:['Räkna om varje uträkning själv, en rad i taget. Stämmer den?', 'En kontroll kan visa att något är fel. Men om ett fel kommer tidigt kan kontrollen ändå stämma. Börja därför med rad 2.'],
      solution: fel === 2 ? `Felet finns på rad 2: ${T} / 5 = ${q}. Resten räknades rätt med fel tal, så kontrollen stämmer ändå. Rätt svar är ${h} hela pennor.` : `Felet finns på rad 3: ${T} − ${q} = ${h}. Kontrollen på rad 4 visar felet, eftersom summan inte blir ${T}. Rätt svar är ${h} hela pennor.`,
      diagnose: () => 'Inte riktigt. Räkna om uträkningarna en i taget, från rad 2.' }); }
};

omrade({
  arskurs:5, amne:'matematik', omrade:'problemlosning', namn:'Problemlösning',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak5-gor-en-lista', spar:1, uppgift:L.mynt51 },
    { del:'matematik-ak5-arbeta-baklanges', spar:1, uppgift:B.gangerPlus },
    { del:'matematik-ak5-forenkla', spar:1, uppgift:E.bord },
    { del:'matematik-ak5-uppskatta-det-stora', spar:2, uppgift:U.lasar },
    { del:'matematik-ak5-problem-med-brak-och-procent', spar:2, uppgift:P.avResten },
    { del:'matematik-ak5-forklara-och-motivera', spar:3, uppgift:M.motivering },
    { del:'matematik-ak5-gor-en-lista', spar:3, uppgift:L.matcher },
    { del:'matematik-ak5-forenkla', spar:3, uppgift:E.storaKvadrater }
  ],
  delar:{
    'matematik-ak5-gor-en-lista':{
      titel:'Gör en lista',
      forklaring:[
        'Vissa problem har många lösningar. Då kan du göra en [[systematisk lista]]. Det är en lista i en bestämd ordning.',
        'Håll en sak fast och ändra en sak i taget. Börja till exempel med flest stora mynt. Ta sedan ett stort mynt färre på nästa rad.',
        'Med en lista i ordning ser du att ingen lösning saknas och att ingen finns två gånger. Då vet du att du har hittat [[alla lösningar]].'
      ],
      exempel:{ titel:'Exempel: betala 8 kr med 1-, 2- och 5-kronor', steg:['Håll 5-kronan fast. Med en 5-krona: 5 + 2 + 1, 5 + 1 + 1 + 1. Det är 2 sätt.','Utan 5-krona: börja med flest 2-kronor. 4 tvåor, 3 tvåor och 2 ettor, 2 tvåor och 4 ettor, 1 tvåa och 6 ettor, 8 ettor. Det är 5 sätt.','Totalt 2 + 5 = 7 sätt. Ordningen visar att inget saknas.'] },
      ord:{
        'systematisk lista':'En lista där du skriver alla lösningar i en bestämd ordning, så att ingen saknas.',
        'alla lösningar':'Varje sätt som fungerar, och inget sätt två gånger.'
      },
      antal:8,
      spar:{
        1:[L.mynt51, L.nastaRad, L.klader, L.tvasiffrig],
        2:[L.mynt521, L.rektanglar, L.siffersumma3, L.storstArea],
        3:[L.pilar, L.matcher, L.monster, L.harAlla]
      }
    },
    'matematik-ak5-arbeta-baklanges':{
      titel:'Börja från slutet',
      forklaring:[
        'Ibland vet du hur något slutade, men inte hur det började. Då kan du [[arbeta baklänges]].',
        'Börja med talet i slutet. Gå bakåt och gör tvärtom i varje steg. Det kallas [[motsatt räknesätt]]: plus blir minus, och gånger blir delat med.',
        'Gör sist en [[kontroll]]. Räkna framåt från ditt svar. Kommer du fram till talet i slutet, så stämmer det.'
      ],
      exempel:{ titel:'Exempel: Sara tänker på ett tal. Sara dubblar det och lägger till 5. Det blir 31.', steg:['Börja med 31. Det sista steget var plus 5. Gör tvärtom: 31 − 5 = 26.','Steget innan var gånger 2. Gör tvärtom: 26 / 2 = 13.','Kontroll: 13 · 2 = 26 och 26 + 5 = 31. Talet är 13.'] },
      ord:{
        'arbeta baklänges':'Börja från slutet och gå bakåt, ett steg i taget.',
        'motsatt räknesätt':'Det räknesätt som gör tvärtom. Plus och minus är motsatser. Gånger och delat med är motsatser.',
        'kontroll':'Du räknar framåt från ditt svar och ser att det stämmer.'
      },
      antal:8,
      spar:{
        1:[B.ettSteg, B.motsatt, B.gangerMinus, B.gangerPlus],
        2:[B.delatPlus, B.klistermarken, B.bussen, B.treSteg],
        3:[B.treLador, B.vilkenStrategi, B.hittaFelet, B.klockan]
      }
    },
    'matematik-ak5-forenkla':{
      titel:'Gör det enklare först',
      forklaring:[
        'Ett stort problem kan kännas för stort att räkna. Då kan du [[förenkla]]: lös först små versioner av samma problem.',
        'Skriv svaren från de små fallen i en [[tabell]]. Titta sedan efter ett [[mönster]]. Hur mycket ökar det varje gång?',
        'När du har hittat mönstret kan du använda det för det stora problemet. Då behöver du inte räkna allt. Att hitta en regel som gäller alla fall kallas att [[generalisera]].'
      ],
      exempel:{ titel:'Exempel: hur många personer får plats vid 20 bord i en rad?', steg:['Börja enkelt. 1 bord: 4 personer. 2 bord: 6 personer. 3 bord: 8 personer.','Mönstret: varje nytt bord ger 2 platser till.','Varje bord har 2 platser och ändarna ger 2 till: 20 · 2 + 2 = 42 personer.'] },
      ord:{
        'förenkla':'Göra problemet mindre, så att det blir enklare att se vad som händer.',
        'tabell':'Rader och kolumner där du skriver tal i ordning.',
        'mönster':'Något som upprepas eller ökar på samma sätt varje gång.',
        'generalisera':'Hitta en regel som gäller för alla fall, inte bara de du har räknat.'
      },
      antal:8,
      spar:{
        1:[E.bord, E.kvadrater, E.stickor, E.vilketMonster],
        2:[E.bordManga, E.kvadrater45, E.stickorManga, E.ram],
        3:[E.kvadraterStora, E.summa, E.storaKvadrater, E.regel]
      }
    },
    'matematik-ak5-uppskatta-det-stora':{
      titel:'Uppskatta det stora',
      forklaring:[
        'Vissa frågor går inte att räkna exakt, till exempel hur många glas vatten en klass dricker på ett år. Då kan du [[uppskatta]].',
        'Dela upp den stora frågan i mindre frågor. Gör ett [[antagande]] för varje fråga, med [[runda tal]]. Skriv ner antagandena.',
        'Räkna och svara med "ungefär". Olika antaganden ger olika svar. Därför ska antagandena synas. Fråga dig också om svaret är [[rimligt]].'
      ],
      exempel:{ titel:'Exempel: ungefär hur många gånger öppnas klassrumsdörren på ett läsår?', steg:['Dela upp: hur många gånger på en lektion? Ca 10. Hur många lektioner om dagen? Ca 6. Hur många skoldagar? Ca 180.','Räkna: 10 · 6 · 180 = 10 800.','Svar: ungefär 10 000 gånger, om antagandena stämmer.'] },
      ord:{
        'uppskatta':'Räkna ut ungefär hur stort något är.',
        'antagande':'Ett rimligt tal som du bestämmer dig för, till exempel ca 25 elever.',
        'runda tal':'Tal som är enkla att räkna med, till exempel 20, 50 eller 200.',
        'rimligt':'Något som kan stämma med verkligheten.'
      },
      antal:8,
      spar:{
        1:[U.glasVecka, U.rimligt, U.avrunda, U.sidaBok],
        2:[U.lasar, U.bokstaverBok, U.orimligt, U.andratAntagande],
        3:[U.jorden, U.lagHog, U.jamfor, U.tappadNolla]
      }
    },
    'matematik-ak5-problem-med-brak-och-procent':{
      titel:'Problem med bråk och procent',
      forklaring:[
        'Rita [[helheten]] som en stapel. Dela stapeln i lika delar. Det kallas en [[stapelmodell]].',
        '[[Procent]] betyder hundradelar. 50 % är hälften, 25 % är en fjärdedel, 75 % är tre fjärdedelar och 10 % är en tiondel.',
        'I problem med två steg tar du ibland en del av [[resten]]. Rita då resten som en ny stapel. "Av resten" är inte samma sak som "av alla".'
      ],
      exempel:{ titel:'Exempel: 48 böcker. 25 % är faktaböcker. 2/3 av resten är kapitelböcker.', steg:['25 % är 1/4. Dela 48 i fyra delar: 48 / 4 = 12 faktaböcker.','Resten är 48 − 12 = 36 böcker. Rita en ny stapel för 36.','2/3 av 36: 36 / 3 = 12 och 2 · 12 = 24 kapitelböcker.'] },
      ord:{
        'helheten':'Allt som finns från början.',
        'stapelmodell':'En stapel som visar helheten, delad i lika stora delar.',
        'procent':'Hundradelar. 25 % betyder 25 av 100.',
        'resten':'Det som är kvar när en del är borta.'
      },
      antal:8,
      spar:{
        1:[P.procentAv, P.procentBrak, P.kvar, P.brakAv],
        2:[P.procentKvar, P.avResten, P.vilketMest, P.kuber],
        3:[P.baklanges, P.moa, P.delKvar, P.vemHarRatt]
      }
    },
    'matematik-ak5-forklara-och-motivera':{
      titel:'Förklara och motivera din lösning',
      forklaring:[
        'En lösning ska gå att följa för någon annan. Den har fyra delar: vad du söker, stegen, svaret och en kontroll.',
        'Att [[motivera]] är att säga varför ett steg är rätt. Använd ordet [[eftersom]]. Till exempel: 6 · 15 = 90, eftersom det är 6 rader med 15 stolar i varje.',
        'Skriv svaret med [[enhet]], till exempel 67 stolar. Avsluta med en kontroll som visar att svaret stämmer.'
      ],
      exempel:{ titel:'Exempel: 6 rader med 15 stolar. 23 stolar står redan. Hur många till behövs?', steg:['Jag söker hur många stolar som fattas.','Alla stolar: 6 · 15 = 90, eftersom det är 6 rader med 15 i varje. 90 − 23 = 67, eftersom 23 står redan.','Svar: 67 stolar till. Kontroll: 67 + 23 = 90.'] },
      ord:{
        'motivera':'Säga varför något är rätt.',
        'eftersom':'Ordet som visar varför.',
        'enhet':'Det som talet räknar, till exempel stolar, kr eller cm.'
      },
      antal:8,
      spar:{
        1:[M.vilketEftersom, M.vadSaknas, M.kontroll, M.enhet],
        2:[M.restDelat, M.rutorEftersom, M.foljbar, M.saraFel],
        3:[M.motivering, M.motexempel, M.rutorStora, M.vilkenRad]
      },
      skriv:{
        uppgift:'Lös problemet och skriv lösningen så att en kompis kan följa den: En låda har 40 pennor. 1/4 av pennorna är trasiga. Hur många pennor är hela?',
        checklista:['Har du skrivit vad du söker?','Har du skrivit stegen med uträkning?','Har du ett "eftersom" som säger varför i varje steg?','Har svaret en enhet?','Har du gjort en kontroll?'],
        exempel:'Du kan börja så här: "Jag söker hur många pennor som är hela. Först räknar jag ut hur många som är trasiga …"',
        modell:{
          1:'Jag söker hur många pennor som är hela. 40 / 4 = 10, eftersom 1/4 är en av fyra lika delar. 10 pennor är trasiga. 40 − 10 = 30, eftersom de trasiga ska bort. Svar: 30 hela pennor. Kontroll: 30 + 10 = 40.',
          2:'Jag söker hur många pennor som är hela. Först räknar jag ut hur många som är trasiga: 40 / 4 = 10, eftersom 1/4 betyder att lådan delas i fyra lika delar. Sedan tar jag bort de trasiga: 40 − 10 = 30, eftersom bara de hela ska räknas. Svar: 30 hela pennor. Kontroll: 30 + 10 = 40, och det är alla pennor i lådan.',
          3:'Jag söker hur många pennor som är hela. Om 1/4 är trasiga, så är 3/4 hela, eftersom fyra fjärdedelar är hela lådan. En fjärdedel är 40 / 4 = 10 pennor. Tre fjärdedelar är 3 · 10 = 30 pennor. Svar: 30 hela pennor. Kontroll på ett annat sätt: 10 trasiga + 30 hela = 40. Jag kunde också räkna 40 − 10 = 30. Båda sätten ger samma svar, och det gör mig säker på att det stämmer.'
        }
      }
    }
  }
});

})();
/* === SLUT: problemlosning === */
/* === SLUT: problemlosning === */
