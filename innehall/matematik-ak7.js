/* ==========================================================
   ELEVGUIDEN – MATEMATIK ÅRSKURS 7
   Områden och delar som i Lektionsguiden (se innehall/struktur.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: taluppfattning-och-tals-anvandning === */
/* Delat skrivs med : som i Lektionsguidens lektioner. */
(function(){

const NEG_INSTR = 'Skriv svaret som ett tal. Minustecken skriver du med -.';

/* ---------- Del 1: I vilken ordning räknar vi? (matematik-ak7-rakneordning) ---------- */
const R = {
  /* Spår 1 */
  plusGanger(){ const a=rnd(2,9), b=rnd(2,9), c=rnd(2,9), ans=a+b*c;
    return numQ({ prompt:`Räkna ut ${a} + ${b} · ${c}.`, answer:ans,
      hints:['Vilket räknesätt räknar du först, plus eller gånger?',`Gånger räknas före plus. Börja med ${b} · ${c} = ${b*c}.`],
      solution:`Först ${b} · ${c} = ${b*c}. Sedan ${a} + ${b*c} = ${ans}.`,
      wrongs:[[(a+b)*c,`Du räknade från vänster: ${a} + ${b} först. Vilket räknesätt ska räknas före plus?`]] }); },
  parentesForst(){ const a=rnd(2,9), b=rnd(2,9), c=rnd(2,6), ans=(a+b)*c;
    return numQ({ prompt:`Räkna ut (${a} + ${b}) · ${c}.`, answer:ans,
      hints:['Vad räknar du allra först när det finns en parentes?',`Parentesen först: ${a} + ${b} = ${a+b}. Multiplicera sedan med ${c}.`],
      solution:`Parentesen först: ${a} + ${b} = ${a+b}. Sedan ${a+b} · ${c} = ${ans}.`,
      wrongs:[[a+b*c,`Vad ska räknas först när det finns en parentes?`]] }); },
  vadForst(){ const t=rnd(0,2), a=rnd(2,9), b=rnd(2,9), c=rnd(2,9);
    let expr, first, other, why;
    if (t===0) { expr=`${a} + ${b} · ${c}`; first=`${b} · ${c}`; other=`${a} + ${b}`; why='Gånger räknas före plus.'; }
    else if (t===1) { const q=b*c, s=q+rnd(1,20); expr=`${s} − ${q} : ${c}`; first=`${q} : ${c}`; other=`${s} − ${q}`; why='Delat räknas före minus.'; }
    else { expr=`(${a} + ${b}) · ${c}`; first=`${a} + ${b}`; other=`${b} · ${c}`; why='Det som står inom parentes räknas först.'; }
    return choiceQ({ instr:'Välj det du räknar först.', prompt:`Vad räknar du först i ${expr}?`, options:[first, other, 'Det spelar ingen roll'], answer:first,
      hints:['Ordningen är: först parenteser, sedan gånger och delat, sist plus och minus.', why],
      solution:`${why} Därför börjar du med ${first}.`,
      diagnose: () => 'Titta efter parenteser först. Finns det inga, letar du efter gånger eller delat.' }); },
  minusGanger(){ const b=rnd(2,6), c=rnd(2,6), a=b*c+rnd(1,15), ans=a-b*c;
    return numQ({ prompt:`Räkna ut ${a} − ${b} · ${c}.`, answer:ans,
      hints:['Vilket räknesätt är starkast här, minus eller gånger?',`Börja med ${b} · ${c} = ${b*c}. Dra sedan bort det från ${a}.`],
      solution:`Först ${b} · ${c} = ${b*c}. Sedan ${a} − ${b*c} = ${ans}.`,
      wrongs:[[(a-b)*c,`Du räknade från vänster: ${a} − ${b} först. Vilket räknesätt ska räknas före minus?`]] }); },

  /* Spår 2 */
  minusDelat(){ const b=rnd(2,9), c=rnd(2,9), q=b*c, s=q+rnd(2,20), ans=s-b;
    return numQ({ prompt:`Räkna ut ${s} − ${q} : ${c}.`, answer:ans,
      hints:['Vilket räknesätt räknar du först, minus eller delat?',`Delat räknas före minus. Börja med ${q} : ${c} = ${b}.`],
      solution:`Först ${q} : ${c} = ${b}. Sedan ${s} − ${b} = ${ans}.`,
      wrongs:[[(s-q)/c,`Du räknade från vänster: ${s} − ${q} först. Vilket räknesätt ska räknas före minus?`]] }); },
  treRaknesatt(){ const a=rnd(2,12), b=rnd(2,6), c=rnd(2,6), d=rnd(1,a+b*c-1), ans=a+b*c-d;
    return numQ({ prompt:`Räkna ut ${a} + ${b} · ${c} − ${d}.`, answer:ans,
      hints:['Leta efter gånger eller delat. Det räknar du först.',`${b} · ${c} = ${b*c}. Nu står det ${a} + ${b*c} − ${d}. Räkna från vänster.`],
      solution:`Först ${b} · ${c} = ${b*c}. Sedan ${a} + ${b*c} − ${d} = ${ans}.`,
      wrongs:[[(a+b)*c-d,`Du räknade ${a} + ${b} först. Vilket räknesätt ska räknas före plus och minus?`]] }); },
  parentesMinus(){ const b=rnd(5,12), c=rnd(1,b-2), a=rnd(2,6), d=rnd(1,9), ans=a*(b-c)+d;
    return numQ({ prompt:`Räkna ut ${a} · (${b} − ${c}) + ${d}.`, answer:ans,
      hints:['Vad gör du först när det finns en parentes?',`Parentesen först: ${b} − ${c} = ${b-c}. Sedan ${a} · ${b-c}, och sist plus ${d}.`],
      solution:`${b} − ${c} = ${b-c}. ${a} · ${b-c} = ${a*(b-c)}. ${a*(b-c)} + ${d} = ${ans}.`,
      wrongs:[[a*b-c+d,`Vad blir ${b} − ${c} inom parentesen? Det räknar du först.`]] }); },
  likaStarka(){ const c=pick([2,3,4,5,6]), k=rnd(2,9), q=c*k, d=pick([2,3,4,5].filter(x=>x!==c)), ans=k*d;
    const w = q % (c*d) === 0 ? [[q/(c*d),`Du räknade ${c} · ${d} först. Gånger och delat är lika starka. Från vilket håll räknar du då?`]] : [];
    return numQ({ prompt:`Räkna ut ${q} : ${c} · ${d}.`, answer:ans,
      hints:['Gånger och delat är lika starka. I vilken ordning räknar du då?',`Räkna från vänster: först ${q} : ${c} = ${k}. Sedan ${k} · ${d}.`],
      solution:`Gånger och delat är lika starka, så du räknar från vänster: ${q} : ${c} = ${k}, och ${k} · ${d} = ${ans}.`,
      wrongs:w }); },

  /* Spår 3 */
  delatParentes(){ const c=rnd(1,5), d=rnd(1,5), s=c+d, k=rnd(2,6), q=s*k, e=rnd(2,5), f=rnd(1,k*e-1), ans=k*e-f;
    const w = q % (s*e) === 0 ? [[q/(s*e)-f,`Du räknade (${c} + ${d}) · ${e} först. Delat och gånger är lika starka. Från vilket håll räknar du då?`]] : [];
    return numQ({ prompt:`Räkna ut ${q} : (${c} + ${d}) · ${e} − ${f}.`, answer:ans,
      hints:['Börja med parentesen. Vad blir kvar sedan?',`(${c} + ${d}) = ${s}. Nu står det ${q} : ${s} · ${e} − ${f}. Delat och gånger är lika starka: räkna från vänster.`],
      solution:`${c} + ${d} = ${s}. ${q} : ${s} = ${k}. ${k} · ${e} = ${k*e}. ${k*e} − ${f} = ${ans}.`,
      wrongs:w }); },
  vilketUttryck(){ let a, b, c, v1, v2, v3;
    do { a=rnd(2,9); b=rnd(2,9); c=rnd(2,6); v1=(a+b)*c; v2=a+b*c; v3=a*b+c; } while (v1===v2 || v1===v3 || v2===v3);
    return choiceQ({ instr:'Välj det uttryck som stämmer.', prompt:`Vilket uttryck har värdet ${v1}?`,
      options:[`(${a} + ${b}) · ${c}`, `${a} + ${b} · ${c}`, `${a} · ${b} + ${c}`], answer:`(${a} + ${b}) · ${c}`,
      hints:['Räkna ut värdet av varje uttryck. Tänk på ordningen.',`I ${a} + ${b} · ${c} räknas gånger först. Hur kan en parentes ändra det?`],
      solution:`(${a} + ${b}) · ${c} = ${a+b} · ${c} = ${v1}. De andra blir ${v2} och ${v3}.`,
      diagnose: () => 'Räkna uttrycket du valde steg för steg. Blev det rätt värde?' }); },
  hittaFelet(){ const d=pick([2,3,4]), b=rnd(2,6), c=d*rnd(2,3), bcd=b*c/d, a=bcd+rnd(5,20), ans=a-bcd, alex=(a-b)*c/d;
    const expr=`${a} − ${b} · ${c} : ${d}`;
    return numQ({ prompt:`Alex räknade ${expr} från vänster till höger och fick ${fmt(alex)}. Vad är rätt svar?`, answer:ans,
      hints:['Vilka räknesätt ska räknas före minus?',`Gånger och delat först, från vänster: ${b} · ${c} = ${b*c} och ${b*c} : ${d} = ${bcd}. Dra sedan bort det från ${a}.`],
      solution:`${b} · ${c} = ${b*c}. ${b*c} : ${d} = ${bcd}. ${a} − ${bcd} = ${ans}. Alex räknade minus först, men gånger och delat räknas före minus.`,
      wrongs:[[alex,'Det är Alex svar. Alex räknade minus först. Vilka räknesätt ska räknas före minus?']] }); },
  vaxelPengar(){ const n=rnd(2,5), p=pick([8,10,12,15,18].filter(x => n*x + 12 <= 95)), q=pick([12,15,18,20].filter(x => n*p + x <= 95)), tot=n*p+q, ans=100-tot;
    const sak=pick([['bullar','en dricka'],['pennor','ett block'],['glassar','en flaska vatten']]);
    return numQ({ prompt:`Du köper ${n} ${sak[0]} för ${p} kr styck och ${sak[1]} för ${q} kr. Du betalar med en hundralapp. Hur mycket får du tillbaka? Uttrycket är 100 − (${n} · ${p} + ${q}).`, answer:ans,
      hints:['Vad kostar allt tillsammans? Det står inom parentesen.',`Inom parentesen: ${n} · ${p} = ${n*p}, och ${n*p} + ${q} = ${tot}. Dra sedan bort ${tot} från 100.`],
      solution:`${n} · ${p} + ${q} = ${n*p} + ${q} = ${tot} kr. 100 − ${tot} = ${ans} kr.`,
      wrongs:[[100-n*p+q,`Vad står inom parentesen? Allt det ska dras bort från 100.`],[tot,'Det är vad allt kostar. Hur mycket blir kvar av hundralappen?']] }); }
};

/* ---------- Del 2: Räkna med negativa tal (matematik-ak7-rakna-negativa-tal) ---------- */
const N = {
  /* Spår 1 */
  varmare(){ const a=-rnd(2,9), b=rnd(3,12), ans=a+b;
    return numQ({ instr:NEG_INSTR, prompt:`På morgonen är det ${negStr(a)} °C. Till eftermiddagen blir det ${b} grader varmare. Vilken temperatur är det då?`, answer:ans,
      figure:FIG.tallinje(-10, 10, a),
      hints:['Tänk på tallinjen. Åt vilket håll går du när det blir varmare?',`Börja på ${negStr(a)} och gå ${b} steg åt höger.`],
      solution:`${negStr(a)} + ${b} = ${negStr(ans)} °C`,
      wrongs:[[-a+b,`Du räknade som om det var ${-a} plusgrader från början.`],[a-b,'Åt vilket håll går du på tallinjen när det blir varmare?']] }); },
  overNoll(){ const t=rnd(0,1); let a, b, expr, ans;
    if (t===0) { a=rnd(1,8); b=rnd(a+1,12); expr=`${a} − ${b}`; ans=a-b; }
    else { a=-rnd(1,7); b=rnd(1,7); expr=`${negStr(a)} − ${b}`; ans=a-b; }
    return numQ({ instr:NEG_INSTR, prompt:`Räkna ut ${expr}.`, answer:ans, figure:FIG.tallinje(-14, 10, a),
      hints:['Börja på det första talet på tallinjen. Minus betyder att du går åt vänster.',`Börja på ${negStr(a)} och gå ${b} steg åt vänster.`],
      solution:`Från ${negStr(a)} går du ${b} steg åt vänster och hamnar på ${negStr(ans)}.`,
      wrongs:[[-ans,'Rätt avstånd, men fel tecken. Hamnar du till höger eller till vänster om noll?']] }); },
  storst(){ const [a, b, c] = shuffle([1,2,3,4,5,6,7,8,9,10,11,12]).slice(0, 3);
    const big = -Math.min(a,b,c);
    return choiceQ({ instr:'Välj det tal som är störst.', prompt:`Vilket tal är störst: ${negStr(-a)}, ${negStr(-b)} eller ${negStr(-c)}?`, options:[negStr(-a), negStr(-b), negStr(-c)], answer:negStr(big),
      figure:FIG.tallinje(-12, 2),
      hints:['Titta på tallinjen. Ju längre till höger ett tal ligger, desto större är det.',`Vilket av talen ligger närmast noll?`],
      solution:`${negStr(big)} ligger längst till höger på tallinjen av de tre talen. Därför är ${negStr(big)} störst.`,
      diagnose: () => 'För negativa tal gäller: ju längre från noll, desto mindre är talet.' }); },
  kallare(){ const a=rnd(1,6), b=rnd(a+1,a+10), ans=a-b;
    return numQ({ instr:NEG_INSTR, prompt:`Klockan fem är det ${a} °C. Under kvällen sjunker temperaturen ${b} grader. Vilken temperatur är det då?`, answer:ans,
      figure:FIG.tallinje(-12, 8, a),
      hints:['Sjunker betyder att du går nedåt på termometern, åt vänster på tallinjen.',`Från ${a} ner till 0 är det ${a} grader. Hur många grader till ska du gå?`],
      solution:`${a} − ${b} = ${negStr(ans)} °C`,
      wrongs:[[-ans,'Kolla tecknet. Hamnar du över eller under noll?'],[a+b,'Sjunker betyder att det blir kallare. Ska du lägga till eller dra bort?']] }); },

  /* Spår 2 */
  plusNegativt(){ const x=rnd(-6,9), b=rnd(2,9), ans=x-b;
    return numQ({ instr:NEG_INSTR, prompt:`Räkna ut ${negStr(x)} + (${negStr(-b)}).`, answer:ans,
      hints:['Att lägga till ett negativt tal är samma sak som att dra bort.',`${negStr(x)} + (${negStr(-b)}) = ${negStr(x)} − ${b}. Gå ${b} steg åt vänster.`],
      solution:`${negStr(x)} + (${negStr(-b)}) = ${negStr(x)} − ${b} = ${negStr(ans)}`,
      wrongs:[[x+b,'Talet inom parentesen är negativt. Vad händer när du lägger till ett negativt tal?']] }); },
  minusNegativt(){ const x=rnd(-8,8), b=rnd(2,9), ans=x+b;
    return numQ({ instr:NEG_INSTR, prompt:`Räkna ut ${negStr(x)} − (${negStr(-b)}).`, answer:ans,
      hints:['Att dra bort ett negativt tal är samma sak som att lägga till det motsatta talet.',`${negStr(x)} − (${negStr(-b)}) = ${negStr(x)} + ${b}.`],
      solution:`${negStr(x)} − (${negStr(-b)}) = ${negStr(x)} + ${b} = ${negStr(ans)}`,
      wrongs:[[x-b,`Minus ett negativt tal blir plus. Vad blir ${negStr(x)} + ${b}?`]] }); },
  gangerOlika(){ const a=rnd(2,9), b=rnd(2,9), first=Math.random()<.5, ans=-a*b;
    const expr = first ? `(${negStr(-a)}) · ${b}` : `${a} · (${negStr(-b)})`;
    return numQ({ instr:NEG_INSTR, prompt:`Räkna ut ${expr}.`, answer:ans,
      hints:[`Räkna först ${a} · ${b}, utan tecken. Vilket tecken ska svaret ha?`,'Olika tecken ger ett negativt svar.'],
      solution:`${a} · ${b} = ${a*b}. Talen har olika tecken, så svaret blir negativt: ${negStr(ans)}.`,
      wrongs:[[a*b,'Talen har olika tecken. Vilket tecken får svaret då?']] }); },
  delatOlika(){ const a=rnd(2,9), k=rnd(2,9), q=a*k, first=Math.random()<.5, ans=-k;
    const expr = first ? `(${negStr(-q)}) : ${a}` : `${q} : (${negStr(-a)})`;
    return numQ({ instr:NEG_INSTR, prompt:`Räkna ut ${expr}.`, answer:ans,
      hints:[`Räkna först ${q} : ${a}, utan tecken. Vilket tecken ska svaret ha?`,'Samma regel som för gånger: olika tecken ger ett negativt svar.'],
      solution:`${q} : ${a} = ${k}. Talen har olika tecken, så svaret blir negativt: ${negStr(ans)}.`,
      wrongs:[[k,'Talen har olika tecken. Vilket tecken får svaret då?']] }); },

  /* Spår 3 */
  sammaTecken(){ const a=rnd(2,9), b=rnd(2,9), mult=Math.random()<.5;
    if (mult) return numQ({ instr:NEG_INSTR, prompt:`Räkna ut (${negStr(-a)}) · (${negStr(-b)}).`, answer:a*b,
      hints:[`Räkna först ${a} · ${b}. Vilket tecken ska svaret ha?`,'Båda talen är negativa, alltså samma tecken. Samma tecken ger ett positivt svar.'],
      solution:`${a} · ${b} = ${a*b}. Samma tecken ger ett positivt svar: ${a*b}.`,
      wrongs:[[-a*b,'Båda talen är negativa. Vilket tecken får svaret när talen har samma tecken?']] });
    const q=a*b;
    return numQ({ instr:NEG_INSTR, prompt:`Räkna ut (${negStr(-q)}) : (${negStr(-a)}).`, answer:b,
      hints:[`Räkna först ${q} : ${a}. Vilket tecken ska svaret ha?`,'Båda talen är negativa, alltså samma tecken. Samma tecken ger ett positivt svar.'],
      solution:`${q} : ${a} = ${b}. Samma tecken ger ett positivt svar: ${b}.`,
      wrongs:[[-b,'Båda talen är negativa. Vilket tecken får svaret när talen har samma tecken?']] }); },
  ordningNegativ(){ const x=rnd(1,6), b=rnd(2,5), c=rnd(2,6), ans=x-b*c;
    return numQ({ instr:NEG_INSTR, prompt:`Räkna ut ${x} + ${b} · (${negStr(-c)}).`, answer:ans,
      hints:['Vilket räknesätt räknar du först?',`Gånger först: ${b} · (${negStr(-c)}) = ${negStr(-b*c)}. Räkna sedan ${x} + (${negStr(-b*c)}).`],
      solution:`${b} · (${negStr(-c)}) = ${negStr(-b*c)}. ${x} + (${negStr(-b*c)}) = ${x} − ${b*c} = ${negStr(ans)}.`,
      wrongs:[[(x+b)*-c,`Du räknade ${x} + ${b} först. Vilket räknesätt ska räknas före plus?`],[x+b*c,`Vilket tecken får ${b} · (${negStr(-c)}) när talen har olika tecken?`]] }); },
  tvaSteg(){ const a=-rnd(1,6), up=rnd(4,10), down=rnd(5,14), ans=a+up-down;
    return numQ({ instr:NEG_INSTR, prompt:`Klockan sex på morgonen var det ${negStr(a)} °C. Till lunch steg temperaturen ${up} grader, och till kvällen sjönk den ${down} grader. Vilken temperatur var det på kvällen?`, answer:ans,
      hints:['Ta det i två steg. Vilken temperatur var det vid lunch?',`Vid lunch var det ${negStr(a+up)} °C. Gå nu ${down} grader nedåt.`],
      solution:`${negStr(a)} + ${up} = ${negStr(a+up)}. ${negStr(a+up)} − ${down} = ${negStr(ans)} °C`,
      wrongs:[[a+up+down,'Sjönk betyder att temperaturen går nedåt. Ska du lägga till eller dra bort?'],[-ans,'Kolla tecknet. Är det över eller under noll på kvällen?']] }); },
  medeltemp(){ let t;
    do { t=[rnd(-9,3), rnd(-9,3), rnd(-9,3)]; } while ((t[0]+t[1]+t[2]) % 3 !== 0 || t[0]+t[1]+t[2] >= 0);
    const sum=t[0]+t[1]+t[2], ans=sum/3, dag=['måndag','tisdag','onsdag'];
    return numQ({ instr:NEG_INSTR, prompt:`Klockan sju på morgonen var det ${t.map((v,i)=>`${negStr(v)} °C på ${dag[i]}`).join(', ').replace(/, ([^,]*)$/,' och $1')}. Vilken var medeltemperaturen?`, answer:ans,
      hints:['Medeltemperaturen får du så här: lägg ihop alla temperaturer och dela med antalet dagar.',`Summan är ${t.map(negPar).join(' + ')} = ${negStr(sum)}. Dela nu med 3.`],
      solution:`${t.map(negPar).join(' + ')} = ${negStr(sum)}. ${negStr(sum)} : 3 = ${negStr(ans)} °C.`,
      wrongs:[[sum,'Det är summan. Vad ska summan delas med?'],[-ans,'Kolla tecknet. Summan är negativ. Vilket tecken får svaret när du delar med 3?']] }); }
};

omrade({
  arskurs:7, amne:'matematik', omrade:'taluppfattning-och-tals-anvandning', namn:'Taluppfattning och tals användning',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak7-rakneordning', spar:1, uppgift:R.plusGanger },
    { del:'matematik-ak7-rakna-negativa-tal', spar:1, uppgift:N.overNoll },
    { del:'matematik-ak7-rakneordning', spar:2, uppgift:R.minusDelat },
    { del:'matematik-ak7-rakna-negativa-tal', spar:2, uppgift:N.minusNegativt },
    { del:'matematik-ak7-rakneordning', spar:3, uppgift:R.delatParentes },
    { del:'matematik-ak7-rakna-negativa-tal', spar:3, uppgift:N.sammaTecken }
  ],
  delar:{
    'matematik-ak7-rakneordning':{
      titel:'I vilken ordning räknar vi?',
      forklaring:[
        'När ett [[uttryck]] har flera räknesätt räknar alla i samma ordning. Då får alla samma svar. Ordningen kallas [[prioriteringsreglerna]].',
        'Först räknar du det som står inom [[parentes]]. Sedan gånger och delat. Sist plus och minus.',
        'Gånger och delat är lika starka. Plus och minus är också lika starka. När räknesätten är lika starka räknar du från vänster till höger.'
      ],
      exempel:{ titel:'Exempel: 3 + 4 · 5', steg:['Gånger kommer före plus. Börja med 4 · 5 = 20.','Räkna sedan 3 + 20 = 23.','Svaret är 23, inte 35. Vill man få 35 skriver man en parentes: (3 + 4) · 5 = 35.'] },
      ord:{
        'uttryck':'Tal och räknesätt som hör ihop, till exempel 3 + 4 · 5.',
        'prioriteringsreglerna':'Reglerna för i vilken ordning du räknar: parenteser först, sedan gånger och delat, sist plus och minus.',
        'parentes':'Tecknen ( och ). Det som står inuti räknas först.'
      },
      antal:8,
      spar:{
        1:[R.plusGanger, R.parentesForst, R.vadForst, R.minusGanger],
        2:[R.minusDelat, R.treRaknesatt, R.parentesMinus, R.likaStarka],
        3:[R.delatParentes, R.vilketUttryck, R.hittaFelet, R.vaxelPengar]
      },
      skriv:{
        uppgift:'En kompis har räknat 3 + 4 · 5 = 35. Skriv till kompisen och förklara varför svaret blir 23. Visa hur man räknar.',
        checklista:['Har du skrivit vilket räknesätt som ska räknas först?','Har du visat uträkningen steg för steg?','Har du skrivit rätt svar?','Har du skrivit hela meningar, så att kompisen förstår?'],
        exempel:'Du kan börja så här: ”Hej! Du har räknat 3 + 4 först. Men när det står både plus och gånger …”',
        modell:{
          1:'Hej! Du har räknat 3 + 4 först. Men gånger ska räknas före plus. Först räknar man 4 · 5 = 20. Sedan räknar man 3 + 20 = 23. Svaret är 23.',
          2:'Hej! Du räknade från vänster: 3 + 4 = 7 och 7 · 5 = 35. Men gånger räknas före plus. Därför börjar man med 4 · 5 = 20. Sedan lägger man till 3: 3 + 20 = 23. Svaret är alltså 23.',
          3:'Hej! Du räknade från vänster, men det finns regler för i vilken ordning man räknar. Gånger och delat räknas före plus och minus. Därför börjar man med 4 · 5 = 20, och sedan blir det 3 + 20 = 23. Reglerna finns för att alla ska få samma svar på samma uttryck. Om man vill att 3 + 4 ska räknas först skriver man en parentes: (3 + 4) · 5 = 35.'
        }
      }
    },
    'matematik-ak7-rakna-negativa-tal':{
      titel:'Räkna med negativa tal',
      forklaring:[
        'Ett [[negativt tal]] är mindre än noll, till exempel −3. På en [[tallinje]] ligger de negativa talen till vänster om noll.',
        'Plus betyder att du går åt höger på tallinjen. Minus betyder att du går åt vänster.',
        'Att dra bort ett negativt tal är samma sak som att lägga till det [[motsatta talet]]: 5 − (−3) = 5 + 3 = 8.',
        'Gånger och delat: samma [[tecken]] ger ett positivt svar. Olika tecken ger ett negativt svar.'
      ],
      exempel:{ titel:'Exempel: −2 − 4 och (−3) · (−5)', steg:['−2 − 4: börja på −2 och gå 4 steg åt vänster. Du hamnar på −6.','(−3) · (−5): räkna först 3 · 5 = 15.','Båda talen är negativa, alltså samma tecken. Svaret blir positivt: 15.'] },
      ord:{
        'negativt tal':'Ett tal som är mindre än noll, till exempel −3.',
        'tallinje':'En linje där talen står i ordning. Till höger blir talen större, till vänster mindre.',
        'motsatta talet':'Talet som ligger lika långt från noll på andra sidan. −3 och 3 är motsatta tal.',
        'tecken':'Plus eller minus framför ett tal. −4 har minustecken.'
      },
      antal:8,
      spar:{
        1:[N.varmare, N.overNoll, N.storst, N.kallare],
        2:[N.plusNegativt, N.minusNegativt, N.gangerOlika, N.delatOlika],
        3:[N.sammaTecken, N.ordningNegativ, N.tvaSteg, N.medeltemp]
      }
    }
  }
});

})();
/* === SLUT: taluppfattning-och-tals-anvandning === */
