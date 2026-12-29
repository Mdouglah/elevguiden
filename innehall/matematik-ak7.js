/* ==========================================================
   ELEVGUIDEN – MATEMATIK ÅRSKURS 7
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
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

/* === OMRÅDE: algebra === */
/* === OMRÅDE: algebra (matematik åk 7) === */
/* Delat skrivs med : som i Lektionsguidens lektioner för åk 7–9. */
(function(){

/* ---------- Hjälpfunktioner ---------- */
const NEG_INSTR = 'Skriv svaret som ett tal. Minustecken skriver du med -.';
const X_INSTR = 'Skriv vad x är, som ett tal.';
const NAMN = ['Amira','Elias','Noah','Sara','Liam','Hiba','Omar','Maja','Leo','Nora','Sami','Mira','Adam','Lea'];
const st = (n, en, fler) => `${n} ${n === 1 ? en : fler}`;
/* 1x skrivs x */
const kx = (p, v='x') => p === 1 ? v : `${p}${v}`;
/* Uttryck px + k med riktigt minustecken: ut(3, -2) -> 3x − 2 */
const ut = (p, k, v='x') => kx(p, v) + (k > 0 ? ` + ${k}` : k < 0 ? ` − ${-k}` : '');
/* Insättning: p · x, där 1 · x skrivs bara x */
const ins = (p, x) => p === 1 ? negStr(x) : `${p} · ${negPar(x)}`;
/* Rätt svar först, sedan felalternativ utan dubbletter */
const alt = (ratt, fel) => [ratt, ...[...new Set(fel)].filter(f => f !== ratt)].slice(0, 4);
const heltal = v => Number.isInteger(v);

/* Algebrabitar: långa bitar betyder x, små rutor betyder 1 */
function bitarFig(grupper){
  let x = 12, t = '';
  const beskr = grupper.map(([p, k]) => [p ? st(p, 'lång bit', 'långa bitar') : '', k ? st(k, 'liten ruta', 'små rutor') : ''].filter(Boolean).join(' och '));
  grupper.forEach(([p, k], gi) => {
    if (gi) { t += `<text x="${x + 8}" y="62" text-anchor="middle" style="font-size:22px">+</text>`; x += 26; }
    for (let i = 0; i < p; i++) { t += `<rect x="${x}" y="20" width="14" height="64" rx="2" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="2"/>`; x += 20; }
    for (let i = 0; i < k; i++) { t += `<rect x="${x}" y="70" width="14" height="14" rx="1" fill="none" stroke="currentColor" stroke-width="2"/>`; x += 20; }
    x += 4;
  });
  return `<svg viewBox="0 0 ${Math.max(200, x + 8)} 100" role="img" aria-label="Algebrabitar. Långa bitar betyder x och små rutor betyder 1. ${beskr.map((b, i) => `Grupp ${i + 1}: ${b}.`).join(' ')} Mellan grupperna står ett plustecken.">${t}</svg>`;
}

/* Rektangel med uttryck på sidorna */
function rektFig(lang, kort){
  return `<svg viewBox="0 0 280 150" role="img" aria-label="En rektangel. Den långa sidan är ${lang} och den korta sidan är ${kort}. Figuren är inte ritad i rätt storlek."><rect x="30" y="20" width="170" height="90" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="115" y="136" text-anchor="middle">${lang}</text><text x="208" y="70">${kort}</text></svg>`;
}

/* ---------- Del 1: Förenkla uttryck (matematik-ak7-forenkla-uttryck) ---------- */
const F = {
  /* Spår 1 */
  bitar(){ let a, b, c, d; do { a=rnd(1,3); b=rnd(1,3); c=rnd(1,3); d=rnd(0,3); } while (a + c === b + d);
    const X = a + c, K = b + d, ratt = ut(X, K);
    return choiceQ({ instr:'Välj det uttryck som bitarna visar.', prompt:'Långa bitar betyder x och små rutor betyder 1. Vilket förenklat uttryck visar bitarna?', figure:bitarFig([[a, b], [c, d]]),
      options:alt(ratt, [`${X + K}x`, ut(K, X), `${X + K}`]), answer:ratt,
      hints:['Vilka bitar är av samma sort?', `Räkna de långa bitarna: ${a} + ${c} = ${X}. ${d ? `Räkna de små rutorna: ${b} + ${d} = ${K}.` : `Det finns ${st(K, 'liten ruta', 'små rutor')}.`}`],
      solution:`Långa bitar: ${a} + ${c} = ${X}, alltså ${kx(X)}. Små rutor: ${K}. Uttrycket är ${ratt}.`,
      diagnose: () => 'En lång bit är x och en liten ruta är 1. Är de av samma sort?' }); },
  /* Från gamla Elevguiden (ALG7.f1) */
  samlaX(){ if (Math.random() < 0.5) { let a = rnd(2,7), b = rnd(2,7); while (a * b === a + b) b = rnd(2,7);
      return choiceQ({ instr:'Välj det förenklade uttrycket.', prompt:`Förenkla ${a}x + ${b}x.`, options:[`${a + b}x`, `${a + b}x²`, `${a * b}x`, `${a + b}`], answer:`${a + b}x`,
        hints:[`Tänk på x som en lång bit. Hur många långa bitar har du om du har ${a} och får ${b} till?`, 'Termer med x läggs ihop. x finns kvar, men det blir inte x².'],
        solution:`${a}x + ${b}x = ${a + b}x. Det är ${a + b} stycken x.`,
        diagnose: () => 'Lägg ihop antalet x. Ändras själva x när du lägger ihop?' }); }
    const a = rnd(2,7), b = rnd(1,9), c = rnd(2,7);
    return choiceQ({ instr:'Välj det förenklade uttrycket.', prompt:`Förenkla ${a}x + ${b} + ${c}x.`, options:[`${a + c}x + ${b}`, `${a + b + c}x`, `${a + b + c}`, `${a}x + ${b + c}x`], answer:`${a + c}x + ${b}`,
      hints:['Vilka termer är av samma sort? Termer med x läggs ihop för sig, och tal utan x för sig.', `${a}x + ${c}x = ${a + c}x. Talet ${b} har inget x och står kvar.`],
      solution:`${a}x + ${c}x = ${a + c}x, och ${b} står kvar: ${a + c}x + ${b}.`,
      diagnose: () => 'Ett tal utan x är inte av samma sort som en x-term. Vilka termer får läggas ihop?' }); },
  /* Från gamla Elevguiden (ALG7.f3) */
  kostnad(){ const p = pick([8,10,12,15,18,20,25]); let q = pick([10,12,15,20,25,30]); while (q === p) q = pick([10,12,15,20,25,30]);
    const it = pick([['glassar','en dricka'],['bullar','en mjölk'],['biljetter','ett program'],['pennor','ett block']]);
    return choiceQ({ instr:'Välj rätt uttryck.', prompt:`Du köper x ${it[0]} för ${p} kr styck och ${it[1]} för ${q} kr. Vilket uttryck visar vad du betalar totalt?`,
      options:[`${p}x + ${q}`, `${q}x + ${p}`, `${p + q}x`, `${p} + ${q} + x`], answer:`${p}x + ${q}`,
      hints:[`Vad kostar x stycken om en kostar ${p} kr?`, `x stycken kostar ${p} · x = ${p}x kr. Sedan lägger du till det du bara köper en av.`],
      solution:`${it[0].charAt(0).toUpperCase() + it[0].slice(1)} kostar ${p}x kr och ${it[1]} kostar ${q} kr. Totalt: ${p}x + ${q}.`,
      diagnose: () => `Vad är det du köper x stycken av?` }); },
  /* Från gamla Elevguiden (ALG7.g2 och g3) */
  varde(){ const a = rnd(2,6), x = rnd(2,9);
    if (Math.random() < 0.35) return numQ({ prompt:`Sätt in x = ${x} i uttrycket ${a}x. Vad blir värdet?`, answer:a * x,
      hints:[`Vad betyder ${a}x? Vilket räknesätt är osynligt?`, `${a}x betyder ${a} · x. Byt ut x mot ${x}: ${a} · ${x}.`],
      solution:`${a}x = ${a} · ${x} = ${a * x}`,
      wrongs:[[Number(`${a}${x}`), `${a}x betyder ${a} gånger x. Ska siffrorna skrivas bredvid varandra?`],[a + x, `${a}x betyder ${a} gånger x. Vilket räknesätt är det?`]] });
    const b = rnd(1,12);
    return numQ({ prompt:`Sätt in x = ${x} i uttrycket ${a}x + ${b}. Vad blir värdet?`, answer:a * x + b,
      hints:['Vad står x för nu? Byt ut x mot talet.', `${a} · ${x} + ${b}. Räkna gånger först: ${a} · ${x} = ${a * x}.`],
      solution:`${a} · ${x} + ${b} = ${a * x} + ${b} = ${a * x + b}`,
      wrongs:[[a * (x + b), `Du räknade ${x} + ${b} först. Vilket räknesätt räknas före plus?`],[Number(`${a}${x}`) + b, `${a}x betyder ${a} gånger x. Vad blir ${a} · ${x}?`]] }); },

  /* Spår 2 */
  medMinus(){ const a = rnd(5,9), c = rnd(2,a-1);
    if (Math.random() < 0.5) { const b = rnd(1,9), d = rnd(1,9), ratt = ut(a - c, b + d);
      return choiceQ({ instr:'Välj det förenklade uttrycket.', prompt:`Förenkla ${a}x + ${b} − ${c}x + ${d}.`, options:alt(ratt, [ut(a + c, b + d), b !== d ? ut(a - c, b - d) : ut(a - c, b + d + 1), `${a - c + b + d}x`]), answer:ratt,
        hints:[`Tecknet framför en term hör till termen. Vilket tecken står framför ${c}x?`, `x-termer: ${a}x − ${c}x = ${kx(a - c)}. Tal: ${b} + ${d} = ${b + d}.`],
        solution:`${a}x − ${c}x = ${kx(a - c)} och ${b} + ${d} = ${b + d}. Svaret är ${ratt}.`,
        diagnose: () => `Stryk under x-termerna och talen. Vilket tecken hör till ${c}x?` }); }
    const b = rnd(5,12), d = rnd(1,b-1), ratt = ut(a - c, b - d);
    return choiceQ({ instr:'Välj det förenklade uttrycket.', prompt:`Förenkla ${b} + ${a}x − ${d} − ${c}x.`, options:alt(ratt, [ut(a + c, b - d), ut(a - c, b + d), `${a - c + b - d}x`]), answer:ratt,
      hints:['Vilka termer är av samma sort? Tänk på tecknet framför varje term.', `x-termer: ${a}x − ${c}x = ${kx(a - c)}. Tal: ${b} − ${d} = ${b - d}.`],
      solution:`${a}x − ${c}x = ${kx(a - c)} och ${b} − ${d} = ${b - d}. Svaret är ${ratt}. Man brukar skriva x-termen först.`,
      diagnose: () => 'Minustecknet hör till termen efter. Vilka termer har minus framför sig?' }); },
  multIn(){ const a = rnd(2,6), c = pick([1,1,2,3]), b = rnd(1,9), plus = Math.random() < 0.5, s = plus ? 1 : -1;
    const inne = `${kx(c)} ${plus ? '+' : '−'} ${b}`, ratt = ut(a * c, s * a * b);
    return choiceQ({ instr:'Välj det uttryck du får när du multiplicerar in.', prompt:`Multiplicera in: ${a}(${inne}).`, options:alt(ratt, [ut(a * c, s * b), ut(c, s * a * b), ut(a * c, -s * a * b)]), answer:ratt,
      hints:[`Vad gångras ${a} med när det står framför en parentes?`, `${a} gångras med båda termerna: ${a} · ${kx(c)} = ${kx(a * c)} och ${a} · ${b} = ${a * b}.`],
      solution:`${a}(${inne}) = ${a} · ${kx(c)} ${plus ? '+' : '−'} ${a} · ${b} = ${ratt}`,
      diagnose: () => `Talet framför parentesen gångras med allt inuti. Har du gångrat båda termerna med ${a}?` }); },
  /* Från gamla Elevguiden (ALG7.u3), här med fler varianter */
  parentesPlus(){ const a = rnd(2,5), b = rnd(2,6);
    if (Math.random() < 0.5) { const c = rnd(1,4), ratt = ut(a + c, a * b);
      return choiceQ({ instr:'Välj det förenklade uttrycket.', prompt:`Förenkla ${a}(x + ${b}) + ${kx(c)}.`, options:alt(ratt, [ut(a + c, b), `${a + c + a * b}x`, ut(a, a * b + c)]), answer:ratt,
        hints:['Börja med parentesen. Vad gångras talet framför med?', `${a}(x + ${b}) = ${a}x + ${a * b}. Lägg sedan ihop x-termerna.`],
        solution:`${a}(x + ${b}) + ${kx(c)} = ${a}x + ${a * b} + ${kx(c)} = ${ratt}`,
        diagnose: () => 'Multiplicera in i parentesen först. Har du gångrat båda termerna, och lagt ihop bara samma sort?' }); }
    const c = rnd(2,3), k = rnd(3,12), ratt = ut(a * c, k - a * b);
    return choiceQ({ instr:'Välj det förenklade uttrycket.', prompt:`Förenkla ${k} + ${a}(${c}x − ${b}).`, options:alt(ratt, [ut(a * c, k - b), ut(a * c, k + a * b), a * c + k - a * b > 1 ? `${a * c + k - a * b}x` : ut(c, k - a * b)]), answer:ratt,
      hints:['Vad gör du först, plus eller parentesen?', `${a}(${c}x − ${b}) = ${a * c}x − ${a * b}. Räkna sedan ihop talen: ${k} − ${a * b}.`],
      solution:`${a}(${c}x − ${b}) = ${a * c}x − ${a * b}. ${k} − ${a * b} = ${negStr(k - a * b)}. Svaret är ${ratt}.`,
      diagnose: () => `Har du gångrat ${b} med ${a}? Och vilket tecken står framför ${a * b}?` }); },
  /* Från gamla Elevguiden (ALG7.u2) */
  vardeParentes(){ const a = rnd(2,6), b = rnd(1,9), x = rnd(2,9), ans = a * (x + b);
    return numQ({ prompt:`Sätt in x = ${x} i uttrycket ${a}(x + ${b}). Vad blir värdet?`, answer:ans,
      hints:['Vad räknar du först när det finns en parentes?', `${x} + ${b} = ${x + b}. Gångra sedan med ${a}.`],
      solution:`${a}(${x} + ${b}) = ${a} · ${x + b} = ${ans}. Det blir samma om du först multiplicerar in: ${a}x + ${a * b} = ${a * x} + ${a * b} = ${ans}.`,
      wrongs:[[a * x + b, `Talet framför parentesen gäller allt inuti. Har du gångrat ${b} med ${a}?`]] }); },

  /* Spår 3 */
  hittaFelet(){ const a = rnd(5,9), b = rnd(2,4), c = rnd(2,6), ratt = ut(a - b, -b * c), sara = ut(a - b, b * c), namn = pick(NAMN);
    const v1 = a * 10 - b * (10 + c);
    return choiceQ({ instr:'Välj det som är rätt svar.', prompt:`${namn} förenklade ${a}x − ${b}(x + ${c}) och fick ${sara}. Vad är rätt svar?`,
      options:alt(ratt, [sara, ut(a - b, -c), ut(a + b, -b * c)]), answer:ratt,
      hints:[`Minustecknet står framför ${b}. Vad händer med + ${c} när det gångras med −${b}?`, `−${b} · x = −${b}x och −${b} · ${c} = −${b * c}.`],
      solution:`${a}x − ${b}(x + ${c}) = ${a}x − ${b}x − ${b * c} = ${ratt}. ${namn} glömde att minustecknet gäller båda termerna i parentesen. Kontroll med x = 10: ${a} · 10 − ${b} · ${10 + c} = ${negStr(v1)}, och ${ins(a - b, 10)} − ${b * c} = ${negStr(v1)}.`,
      diagnose: () => 'Sätt in x = 10 i både uppgiften och ditt svar. Blir det samma?' }); },
  alltidIbland(){ const t = rnd(0,2), a = rnd(2,6), b = rnd(1,8);
    let u1, u2, ratt, losn;
    if (t === 0) { u1 = `${a}(x + ${b})`; u2 = `${a}x + ${b}`; ratt = 'Aldrig lika'; losn = `${a}(x + ${b}) = ${a}x + ${a * b}. Det skiljer alltid ${a * b - b} mellan uttrycken, vilket tal x än är. De är aldrig lika.`; }
    else if (t === 1) { if (Math.random() < 0.5) { u1 = `${a}(x + ${b})`; u2 = `${a}x + ${a * b}`; losn = `${a}(x + ${b}) = ${a}x + ${a * b}. Uttrycken är samma, så de är lika för alla tal.`; }
      else { u1 = `x + ${b} + ${kx(a - 1)}`; u2 = `${a}x + ${b}`; losn = `x + ${kx(a - 1)} = ${a}x, så x + ${b} + ${kx(a - 1)} = ${a}x + ${b}. Uttrycken är samma, så de är lika för alla tal.`; }
      ratt = 'Alltid lika'; }
    else { if (Math.random() < 0.5) { u1 = 'x + x'; u2 = 'x · x'; losn = 'x + x = 2x, men x · x är x gånger sig själv. Med x = 2 blir båda 4, men med x = 3 blir det 6 och 9. De är lika bara ibland.'; }
      else { u1 = '2x'; u2 = 'x + 2'; losn = 'Med x = 2 blir båda 4, men med x = 10 blir det 20 och 12. De är lika bara ibland, när x = 2.'; }
      ratt = 'Ibland lika'; }
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`Är ${u1} och ${u2} lika alltid, ibland eller aldrig?`, options:['Alltid lika','Ibland lika','Aldrig lika'], answer:ratt,
      hints:['Vad händer om du förenklar båda uttrycken?', 'Pröva också med två olika tal för x, till exempel 2 och 10. Blir uttrycken lika varje gång, någon gång eller aldrig?'],
      solution:losn,
      diagnose: () => 'Förenkla uttrycken och sätt in några olika tal för x. Vad visar det?' }); },
  omkrets(){ const a = rnd(2,4), b = rnd(1,6), d = rnd(1,8), ratt = ut(2 * a + 2, 2 * b + 2 * d), lang = ut(a, b), kort = `x + ${d}`;
    return choiceQ({ instr:'Välj det förenklade uttrycket.', prompt:`En rektangel har sidorna ${lang} och ${kort}. Vilket förenklat uttryck visar omkretsen?`, figure:rektFig(lang, kort),
      options:alt(ratt, [ut(a + 1, b + d), ut(2 * a + 1, 2 * b + d), `${2 * a + 2 + 2 * b + 2 * d}x`]), answer:ratt,
      hints:['Hur många sidor har en rektangel, och vilka är lika långa?', `Omkretsen är 2(${lang}) + 2(${kort}). Multiplicera in och lägg ihop samma sort.`],
      solution:`2(${lang}) + 2(${kort}) = ${ut(2 * a, 2 * b)} + ${ut(2, 2 * d)} = ${ratt}`,
      diagnose: () => 'En rektangel har fyra sidor, två av varje längd. Har du tagit med alla fyra?' }); },
  baklanges(){ const m = rnd(2,4), q = rnd(1,4), r = rnd(1,4), s = rnd(1,6), p = m + r, k = m * q + s, mal = ut(p, k);
    const ratt = `${m}(x + ${q}) + ${kx(r)} + ${s}`;
    return choiceQ({ instr:'Välj det uttryck som kan förenklas till målet.', prompt:`Vilket av uttrycken kan förenklas till ${mal}?`,
      options:alt(ratt, [`${m}(x + ${m * q}) + ${kx(r)} + ${s}`, `${p}(x + ${q}) + ${s}`, `${m}(x + ${k - s}) + ${kx(r + 1)}`]), answer:ratt,
      hints:['Förenkla varje uttryck. Vilket blir exakt samma som målet?', `Multiplicera in först. Till exempel blir ${m}(x + ${q}) = ${m}x + ${m * q}.`],
      solution:`${ratt} = ${m}x + ${m * q} + ${kx(r)} + ${s} = ${mal}. Kontroll med x = 10: båda blir ${p * 10 + k}.`,
      diagnose: () => 'Multiplicera in i parentesen och lägg ihop samma sort. Blev det målet?' })
  }
};

/* ---------- Del 2: Ekvationer i flera steg (matematik-ak7-ekvationer-i-steg) ---------- */
const E = {
  /* Spår 1 */
  tvaSteg(){ const a = rnd(2,6), x = rnd(2,10), b = rnd(1,15), c = a * x + b;
    const w = [[c - b, `Nu står det ${a}x = ${c - b}. Vad gör du för att x ska stå ensamt?`]];
    if (heltal((c + b) / a)) w.push([(c + b) / a, `Du lade till ${b}. Hur tar du bort + ${b} från båda sidor?`]);
    return numQ({ instr:X_INSTR, prompt:`Lös ekvationen ${a}x + ${b} = ${c}.`, answer:x,
      hints:['Vad ska bort först för att x ska stå ensamt?', `Ta bort ${b} från båda sidor: ${a}x = ${c - b}. Dela sedan båda sidor med ${a}.`],
      solution:`${a}x + ${b} = ${c}. Ta bort ${b} från båda sidor: ${a}x = ${c - b}. Dela båda sidor med ${a}: x = ${x}. Kontroll: ${a} · ${x} + ${b} = ${c}.`,
      wrongs:w }); },
  tvaStegMinus(){ const a = rnd(2,6), x = rnd(2,10), b = rnd(1, Math.min(12, a * x - 1)), c = a * x - b;
    const w = [[c + b, `Nu står det ${a}x = ${c + b}. Vad gör du för att x ska stå ensamt?`]];
    if (heltal((c - b) / a) && c - b > 0) w.push([(c - b) / a, `Du drog bort ${b}. Hur blir du av med − ${b} på vänster sida?`]);
    return numQ({ instr:X_INSTR, prompt:`Lös ekvationen ${a}x − ${b} = ${c}.`, answer:x,
      hints:[`Hur blir du av med − ${b}? Vad gör du på båda sidor?`, `Lägg till ${b} på båda sidor: ${a}x = ${c + b}. Dela sedan med ${a}.`],
      solution:`${a}x − ${b} = ${c}. Lägg till ${b} på båda sidor: ${a}x = ${c + b}. Dela båda sidor med ${a}: x = ${x}. Kontroll: ${a} · ${x} − ${b} = ${c}.`,
      wrongs:w }); },
  xBadaSidor(){ const b = pick([1,1,2]), a = b + rnd(1,4), x = rnd(2,9), c = (a - b) * x;
    const w = []; if (a - b > 1) w.push([c, `Nu står det ${kx(a - b)} = ${c}. Är x ensamt än?`]); if (heltal(c / a)) w.push([c / a, `Du delade med ${a}. Har du tagit bort ${kx(b)} från båda sidor först?`]);
    return numQ({ instr:X_INSTR, prompt:`Lös ekvationen ${a}x = ${kx(b)} + ${c}.`, answer:x,
      hints:['Det finns x på båda sidor. Vad kan du ta bort från båda sidor?', `Ta bort ${kx(b)} från båda sidor: ${kx(a - b)} = ${c}.${a - b > 1 ? ` Dela sedan med ${a - b}.` : ''}`],
      solution:`Ta bort ${kx(b)} från båda sidor: ${kx(a - b)} = ${c}.${a - b > 1 ? ` Dela med ${a - b}: x = ${x}.` : ''} Kontroll: ${a} · ${x} = ${a * x} och ${ins(b, x)} + ${c} = ${a * x}.`,
      wrongs:w }); },
  provaLosning(){ const a = rnd(2,5), x = rnd(2,9), b = rnd(1,12), c = a * x + b;
    const fel = [...new Set([c - b, x + rnd(1,3), Math.max(1, x - rnd(1,2)), x + 4])].filter(v => v !== x).slice(0, 2), w = fel[0];
    return choiceQ({ instr:'Välj lösningen. Pröva genom att sätta in talen.', prompt:`Vilket tal är lösningen till ${a}x + ${b} = ${c}?`, options:[String(x), ...fel.map(String)], answer:String(x),
      hints:['Vad blir vänster sida om du sätter in ett av talen i stället för x?', `Pröva till exempel ${w}: ${a} · ${w} + ${b} = ${a * w + b}. Blir det ${c}? Pröva sedan de andra talen.`],
      solution:`Med x = ${x}: ${a} · ${x} + ${b} = ${c}. Båda sidor blir lika, så ${x} är lösningen.`,
      diagnose: raw => `Sätt in ${raw}: ${a} · ${raw} + ${b} = ${a * Number(raw) + b}. Blir det ${c}?` }); },

  /* Spår 2 */
  badaSidor(){ let a, c, x, b, d; do { a = rnd(3,8); c = rnd(1,a-1); x = rnd(1,9); b = rnd(1,9); d = (a - c) * x - b; } while (d === 0);
    const v = ut(a, -b), h = ut(c, d), w = [];
    if (heltal((d + b) / (a + c))) w.push([(d + b) / (a + c), `Du lade ihop ${kx(a)} och ${kx(c)}. Ska ${kx(c)} läggas till eller tas bort från båda sidor?`]);
    if (a - c > 1) w.push([d + b, `Nu står det ${kx(a - c)} = ${d + b}. Är x ensamt än?`]);
    return numQ({ instr:X_INSTR, prompt:`Lös ekvationen ${v} = ${h}.`, answer:x,
      hints:['Det finns x på båda sidor. Vilken x-term kan du ta bort från båda sidor?', `Ta bort ${kx(c)} från båda sidor: ${ut(a - c, -b)} = ${negStr(d)}. Lägg sedan till ${b} på båda sidor.`],
      solution:`Ta bort ${kx(c)}: ${ut(a - c, -b)} = ${negStr(d)}. Lägg till ${b}: ${kx(a - c)} = ${d + b}.${a - c > 1 ? ` Dela med ${a - c}: x = ${x}.` : ''} Kontroll: ${ins(a, x)} − ${b} = ${negStr(a * x - b)} och ${ins(c, x)} ${d > 0 ? '+' : '−'} ${Math.abs(d)} = ${negStr(c * x + d)}.`,
      wrongs:w }); },
  parentes(){ const a = rnd(2,6), b = rnd(1,6), plus = Math.random() < 0.5, x = plus ? rnd(1,9) : b + rnd(1,9), c = a * (plus ? x + b : x - b);
    const inne = `x ${plus ? '+' : '−'} ${b}`, w = [];
    const glomt = plus ? (c - b) / a : (c + b) / a; if (heltal(glomt) && glomt !== x) w.push([glomt, `Talet ${a} gångras med båda termerna i parentesen. Har du gångrat ${b} också?`]);
    w.push([c / a, `Nu står det ${inne} = ${c / a}. Vad gör du med ${plus ? '+' : '−'} ${b}?`]);
    return numQ({ instr:X_INSTR, prompt:`Lös ekvationen ${a}(${inne}) = ${c}.`, answer:x,
      hints:['Du kan börja på två sätt: multiplicera in, eller dela båda sidor med talet framför parentesen. Vilket väljer du?', `Dela båda sidor med ${a}: ${inne} = ${c / a}.`],
      solution:`Dela båda sidor med ${a}: ${inne} = ${c / a}. ${plus ? `Ta bort ${b}` : `Lägg till ${b}`}: x = ${x}. Kontroll: ${a}(${x} ${plus ? '+' : '−'} ${b}) = ${a} · ${plus ? x + b : x - b} = ${c}.`,
      wrongs:w }); },
  negativSvar(){ let a, c, x, b, d; do { a = rnd(3,6); c = rnd(1,a-1); x = -rnd(1,6); b = rnd(1,9); d = (a - c) * -x - b; } while (d < 1);
    const w = [[-x, 'Kolla tecknet. Sätt in ditt svar i ekvationen. Blir båda sidor lika?']];
    return numQ({ instr:NEG_INSTR, prompt:`Lös ekvationen ${ut(a, b)} = ${ut(c, -d)}.`, answer:x,
      hints:['Vilken x-term kan du ta bort från båda sidor?', `Ta bort ${kx(c)}: ${ut(a - c, b)} = −${d}. Ta sedan bort ${b} från båda sidor.`],
      solution:`Ta bort ${kx(c)}: ${ut(a - c, b)} = −${d}. Ta bort ${b}: ${kx(a - c)} = ${negStr(-d - b)}.${a - c > 1 ? ` Dela med ${a - c}: x = ${negStr(x)}.` : ''} Kontroll: ${ins(a, x)} + ${b} = ${negStr(a * x + b)} och ${ins(c, x)} − ${d} = ${negStr(c * x - d)}.`,
      wrongs:w }); },
  stallUpp(){ if (Math.random() < 0.5) { const B = rnd(5,20), d = rnd(2,9), S = 2 * B + d;
      const w = [[B + d, 'Det är lag A:s poäng. Hur många poäng har lag B?'],[S - d, `Det är poängen för två lag B tillsammans. Hur mycket är ett lag?`]];
      return numQ({ prompt:`Två lag har tillsammans ${S} poäng. Lag A har ${d} poäng mer än lag B. Hur många poäng har lag B?`, answer:B,
        hints:['Kalla lag B:s poäng för x. Hur skriver du lag A:s poäng då?', `Lag A har x + ${d}. Tillsammans: x + x + ${d} = ${S}, alltså 2x + ${d} = ${S}.`],
        solution:`2x + ${d} = ${S}. Ta bort ${d}: 2x = ${S - d}. Dela med 2: x = ${B}. Lag B har ${B} poäng och lag A har ${B + d}. Kontroll: ${B} + ${B + d} = ${S}.`,
        wrongs:w }); }
    const namn = pick(NAMN), a = rnd(3,6), t = rnd(3,12), b = rnd(1,9), r = a * t - b;
    const w = [[r + b, `Det är talet innan ${b} drogs bort. Vad har ${namn} gjort före det?`]]; if (heltal((r - b) / a) && r - b > 0) w.push([(r - b) / a, `${namn} drog bort ${b}. Ska du dra bort eller lägga till ${b} när du räknar baklänges?`]);
    return numQ({ prompt:`${namn} tänker på ett tal. ${namn} gångrar talet med ${a} och drar bort ${b}. Då blir det ${r}. Vilket tal tänkte ${namn} på?`, answer:t,
      hints:['Kalla talet för x. Hur skriver du det som en ekvation?', `${a}x − ${b} = ${r}. Lägg till ${b} på båda sidor.`],
      solution:`${a}x − ${b} = ${r}. Lägg till ${b}: ${a}x = ${r + b}. Dela med ${a}: x = ${t}. Kontroll: ${a} · ${t} − ${b} = ${r}.`,
      wrongs:w }); },

  /* Spår 3 */
  parentesBada(){ let a, b, c, d, e, x, f; do { a = rnd(2,4); b = rnd(2,3); c = rnd(1,4); d = rnd(2,4); e = rnd(1,5); x = rnd(1,8); f = a * (b * x - c) - d * (x + e); } while (a * b <= d || Math.abs(f) > 15 || b * x - c < 1);
    const fTxt = f > 0 ? ` + ${f}` : f < 0 ? ` − ${-f}` : '', k = a * b - d, w = [];
    const fel = (d * e + f + c) / k; if (heltal(fel) && fel !== x) w.push([fel, `Har du gångrat ${c} med ${a}? Talet framför parentesen gäller båda termerna.`]);
    return numQ({ instr:X_INSTR, prompt:`Lös ekvationen ${a}(${b}x − ${c}) = ${d}(x + ${e})${fTxt}.`, answer:x,
      hints:['Vad gör du först med parenteserna?', `Multiplicera in: ${ut(a * b, -a * c)} = ${ut(d, d * e + f)}. Samla sedan x-termerna på vänster sida.`],
      solution:`Multiplicera in: ${ut(a * b, -a * c)} = ${ut(d, d * e)}${fTxt}, alltså ${ut(a * b, -a * c)} = ${ut(d, d * e + f)}. Ta bort ${kx(d)}: ${ut(k, -a * c)} = ${negStr(d * e + f)}. Lägg till ${a * c}: ${kx(k)} = ${d * e + f + a * c}.${k > 1 ? ` Dela med ${k}: x = ${x}.` : ''} Kontroll: ${a}(${b} · ${x} − ${c}) = ${a * (b * x - c)} och ${d}(${x} + ${e})${fTxt} = ${d * (x + e) + f}.`,
      wrongs:w }); },
  delatMed(){ let b, c, x, a; do { b = rnd(2,4); c = rnd(1,5); x = c + rnd(1,12); a = b * (x - c) - x; } while (a < 1 || a > 30);
    const w = []; const fel = (a + c) / (b - 1); if (heltal(fel) && fel !== x) w.push([fel, `När du multiplicerar höger sida med ${b} gäller det både x och ${c}. Har du gångrat ${c} också?`]);
    return numQ({ instr:X_INSTR, prompt:`Lös ekvationen (x + ${a}) : ${b} = x − ${c}.`, answer:x,
      hints:['Hur blir du av med : ' + b + ' på vänster sida?', `Multiplicera båda sidor med ${b}: x + ${a} = ${b}(x − ${c}) = ${ut(b, -b * c)}.`],
      solution:`Multiplicera båda sidor med ${b}: x + ${a} = ${ut(b, -b * c)}. Ta bort x: ${a} = ${ut(b - 1, -b * c)}. Lägg till ${b * c}: ${a + b * c} = ${kx(b - 1)}.${b - 1 > 1 ? ` Dela med ${b - 1}: x = ${x}.` : ''} Kontroll: (${x} + ${a}) : ${b} = ${(x + a) / b} och ${x} − ${c} = ${x - c}.`,
      wrongs:w }); },
  hittaFel(){ const namn = pick(NAMN);
    if (Math.random() < 0.5) { let a, c, x, b, d; do { a = rnd(4,8); c = rnd(2,a-2); x = rnd(2,9); b = rnd(1,9); d = (a - c) * x - b; } while (d < 1);
      const ratt = `${namn} lade till ${kx(c)} på vänster sida i stället för att ta bort ${kx(c)} från båda sidor.`;
      return choiceQ({ instr:'Välj det som beskriver felet.', prompt:`${namn} löste ${ut(a, -b)} = ${ut(c, d)} och skrev som första steg: ${ut(a + c, -b)} = ${d}. Vad gjorde ${namn} fel?`,
        options:[ratt, `${namn} skulle ha lagt till ${b} på båda sidor innan x-termerna flyttades.`, `${namn} gjorde inget fel. Nästa steg är att lägga till ${b}.`], answer:ratt,
        hints:[`Vad händer med ${kx(c)} på höger sida i ${namn}s steg? Vad har hänt på vänster sida?`, `För att ta bort ${kx(c)} från höger sida måste du ta bort ${kx(c)} från vänster sida också. Då blir det ${ut(a - c, -b)}.`],
        solution:`Rätt steg är att ta bort ${kx(c)} från båda sidor: ${ut(a - c, -b)} = ${d}. Sedan ${kx(a - c)} = ${d + b}${a - c > 1 ? ` och x = ${x}` : ''}. Kontroll: ${a} · ${x} − ${b} = ${a * x - b} och ${ins(c, x)} + ${d} = ${c * x + d}. Det spelar ingen roll om man börjar med x-termerna eller talen.`,
        diagnose: () => 'Gör samma sak på båda sidor. Vad gjorde ' + namn + ' på varje sida?' }); }
    const a = rnd(2,6), b = rnd(2,6), x = rnd(1,9), c = a * (x + b);
    const ratt = `${namn} gångrade bara x med ${a}, inte talet ${b} i parentesen.`;
    return choiceQ({ instr:'Välj det som beskriver felet.', prompt:`${namn} löste ${a}(x + ${b}) = ${c} och skrev som första steg: ${a}x + ${b} = ${c}. Vad gjorde ${namn} fel?`,
      options:[ratt, `${namn} skulle ha tagit bort ${b} från båda sidor först.`, `${namn} gjorde inget fel. Nästa steg är att ta bort ${b}.`], answer:ratt,
      hints:[`Vad gångras ${a} med när det står framför en parentes?`, `${a}(x + ${b}) = ${a}x + ${a * b}, inte ${a}x + ${b}.`],
      solution:`Rätt är ${a}x + ${a * b} = ${c}. Då blir ${a}x = ${c - a * b} och x = ${x}. Kontroll: ${a}(${x} + ${b}) = ${a} · ${x + b} = ${c}.`,
      diagnose: () => `Multiplicera in ${a} i parentesen själv. Vad får du?` }); },
  ingenAlla(){ const t = rnd(0,2), a = rnd(2,5), b = rnd(1,6), v = `${a}(x + ${b})`;
    let h, ratt, losn;
    if (t === 0) { h = ut(a, a * b); ratt = 'Alla tal är lösningar'; losn = `${v} = ${ut(a, a * b)}. Båda sidor är samma uttryck. Tar du bort ${kx(a)} blir det ${a * b} = ${a * b}, vilket alltid stämmer. Alla tal är lösningar.`; }
    else if (t === 1) { const k = pick([-3,-2,-1,1,2,3]); h = ut(a, a * b + k); ratt = 'Ingen lösning'; losn = `${v} = ${ut(a, a * b)}. Tar du bort ${kx(a)} från båda sidor blir det ${a * b} = ${negStr(a * b + k)}, vilket aldrig stämmer. Ekvationen har ingen lösning.`; }
    else { const c = rnd(1,a-1), x = rnd(1,8), e = a * (x + b) - c * x; h = ut(c, e); ratt = 'Exakt en lösning'; losn = `${ut(a, a * b)} = ${ut(c, e)}. Ta bort ${kx(c)}: ${ut(a - c, a * b)} = ${e}. ${kx(a - c)} = ${e - a * b}${a - c > 1 ? `, x = ${x}` : ''}. Det finns exakt en lösning.`; }
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`Hur många lösningar har ekvationen ${v} = ${h}?`, options:['Exakt en lösning','Ingen lösning','Alla tal är lösningar'], answer:ratt,
      hints:['Multiplicera in och försök samla x-termerna på en sida. Vad blir kvar?', `${v} = ${ut(a, a * b)}. Jämför med höger sida: är x-termerna lika, och är talen lika?`],
      solution:losn,
      diagnose: () => 'Lös ekvationen steg för steg. Försvinner x? Stämmer det som blir kvar alltid, aldrig eller för ett tal?' }); }
};

omrade({
  arskurs:7, amne:'matematik', omrade:'algebra', namn:'Algebra',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak7-forenkla-uttryck', spar:1, uppgift:F.samlaX },
    { del:'matematik-ak7-ekvationer-i-steg', spar:1, uppgift:E.tvaSteg },
    { del:'matematik-ak7-forenkla-uttryck', spar:2, uppgift:F.multIn },
    { del:'matematik-ak7-ekvationer-i-steg', spar:2, uppgift:E.badaSidor },
    { del:'matematik-ak7-forenkla-uttryck', spar:3, uppgift:F.alltidIbland },
    { del:'matematik-ak7-ekvationer-i-steg', spar:3, uppgift:E.ingenAlla }
  ],
  delar:{
    'matematik-ak7-forenkla-uttryck':{
      titel:'Förenkla uttryck',
      forklaring:[
        'Ett [[uttryck]] består av tal, bokstäver och räknesätt, till exempel 3x + 2 + 4x + 1. Bokstaven x är en [[variabel]]. Den står för ett tal.',
        'Delarna mellan plus och minus kallas [[termer]]. Att [[förenkla]] betyder att skriva uttrycket kortare utan att ändra värdet. Bara termer av samma sort kan läggas ihop: x-termer med x-termer och tal med tal. Tecknet framför en term hör till termen.',
        'Ett tal framför en [[parentes]] gångras med allt i parentesen: 2(x + 3) = 2x + 6.',
        'Du kan kontrollera genom att [[sätta in]] ett tal för x, till exempel 10, i både det gamla och det nya uttrycket. Blir det samma är förenklingen rätt.'
      ],
      exempel:{ titel:'Exempel: 6x + 1 − 4x + 3', steg:['x-termer: 6x − 4x = 2x.','Tal: 1 + 3 = 4.','Svaret är 2x + 4.','Kontroll med x = 10: 60 + 1 − 40 + 3 = 24 och 20 + 4 = 24. Det stämmer.'] },
      ord:{
        'uttryck':'Tal, bokstäver och räknesätt tillsammans, till exempel 3x + 2.',
        'variabel':'En bokstav som står för ett tal, till exempel x.',
        'termer':'Delarna i ett uttryck mellan plus och minus, till exempel 3x och 2 i 3x + 2.',
        'förenkla':'Skriva uttrycket kortare utan att ändra värdet.',
        'parentes':'Tecknen ( och ). Talet framför gångras med allt inuti.',
        'sätta in':'Byta x mot ett tal och räkna ut värdet.'
      },
      antal:8,
      spar:{
        1:[F.bitar, F.samlaX, F.kostnad, F.varde],
        2:[F.medMinus, F.multIn, F.parentesPlus, F.vardeParentes],
        3:[F.hittaFelet, F.alltidIbland, F.omkrets, F.baklanges]
      }
    },
    'matematik-ak7-ekvationer-i-steg':{
      titel:'Ekvationer i flera steg',
      forklaring:[
        'En [[ekvation]] har två sidor som är lika mycket, med ett likhetstecken emellan. Den är som en våg i balans.',
        'Gör samma sak på [[båda sidor]], ett steg i taget, tills x står ensamt. Finns det x på båda sidor tar du först bort x-termen från den ena sidan. Finns det en [[parentes]] multiplicerar du in först.',
        'Talet som gör att båda sidor blir lika är ekvationens [[lösning]]. [[Kontrollera]] alltid genom att sätta in svaret i ekvationen du började med.'
      ],
      exempel:{ titel:'Exempel: 5x − 4 = 2x + 11', steg:['Ta bort 2x från båda sidor: 3x − 4 = 11.','Lägg till 4 på båda sidor: 3x = 15.','Dela båda sidor med 3: x = 5.','Kontroll: 5 · 5 − 4 = 21 och 2 · 5 + 11 = 21. Båda sidor blir lika.'] },
      ord:{
        'ekvation':'Två uttryck som är lika mycket, med = emellan.',
        'båda sidor':'Det som står till vänster och till höger om likhetstecknet.',
        'parentes':'Tecknen ( och ). Talet framför gångras med allt inuti.',
        'lösning':'Det tal som gör att båda sidor blir lika.',
        'kontrollera':'Sätta in svaret och se att båda sidor blir lika.'
      },
      antal:8,
      spar:{
        1:[E.tvaSteg, E.tvaStegMinus, E.xBadaSidor, E.provaLosning],
        2:[E.badaSidor, E.parentes, E.negativSvar, E.stallUpp],
        3:[E.parentesBada, E.delatMed, E.hittaFel, E.ingenAlla]
      },
      skriv:{
        uppgift:'En kompis har löst ekvationen 3x + 4 = 19 och fått x = 6. Skriv till kompisen och förklara hur man kontrollerar svaret, och om svaret stämmer.',
        checklista:['Har du förklarat vad det betyder att kontrollera?','Har du satt in svaret i ekvationen och räknat?','Har du skrivit om svaret stämmer eller inte?','Har du skrivit hela meningar?'],
        exempel:'Du kan börja så här: ”Hej! När man har löst en ekvation kan man kontrollera svaret genom att …”',
        modell:{
          1:'Hej! Man kontrollerar genom att sätta in svaret i ekvationen. 3 · 6 + 4 = 22. Höger sida är 19. Det blir inte lika, så x = 6 stämmer inte. Rätt svar är x = 5, för 3 · 5 + 4 = 19.',
          2:'Hej! För att kontrollera sätter man in svaret i stället för x. Med x = 6 blir vänster sida 3 · 6 + 4 = 22, men höger sida är 19. Sidorna blir inte lika, så svaret är fel. Löser man steg för steg blir det 3x = 15 och x = 5. Kontroll: 3 · 5 + 4 = 19.',
          3:'Hej! En lösning är det tal som gör båda sidor lika, så man kontrollerar genom att sätta in svaret i den ursprungliga ekvationen. Med x = 6 blir vänster sida 22, inte 19, så svaret stämmer inte. Kanske tog du bort 4 åt fel håll, för 3x = 18 ger x = 6. Rätt är 3x = 19 − 4 = 15 och x = 5. Det är bra att kontrollera, eftersom ett litet teckenfel annars syns först i slutet.'
        }
      }
    }
  }
});

})();
/* === SLUT: algebra === */

/* === OMRÅDE: geometri === */
/* === OMRÅDE: geometri (matematik åk 7) === */
/* Delat skrivs med : som i Lektionsguidens lektioner för åk 7–9. */
(function(){

/* ---------- Hjälpfunktioner ---------- */
const GRAD_INSTR = 'Skriv svaret i grader, bara talet.';
const PI_INSTR = 'Använd π ≈ 3,14. Du får avrunda till en decimal. Skriv svaret som ett tal.';
const NAMN = ['Amira','Elias','Noah','Sara','Liam','Hiba','Omar','Maja','Leo','Nora','Sami','Mira','Adam','Lea'];
const D2R = Math.PI / 180;
const r1 = v => Math.round(v * 10) / 10;
const avr = v => Math.round(v * 1000) / 1000;
const pi = v => avr(3.14 * v);
const g = v => `${v}°`;

/* ---------- Ritverktyg ---------- */
const svg = (w, h, label, inner) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${inner}</svg>`;
const txt = (x, y, s, size=14) => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="middle" style="font-size:${size}px">${s}</text>`;
const linje = (p, q, w=2.5, streckad=false) => `<line x1="${r1(p[0])}" y1="${r1(p[1])}" x2="${r1(q[0])}" y2="${r1(q[1])}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round"${streckad ? ' stroke-dasharray="6 4"' : ''}/>`;
const enhet = (p, q) => { const dx = q[0] - p[0], dy = q[1] - p[1], d = Math.hypot(dx, dy) || 1; return [dx / d, dy / d]; };
/* Text och båge i en vinkel med spetsen V och benen mot P och Q. vinkel: vinkelns storlek i grader. */
function vinkelText(V, P, Q, vinkel, s, bage=true){
  const e1 = enhet(V, P), e2 = enhet(V, Q), b = enhet([0, 0], [e1[0] + e2[0], e1[1] + e2[1]]);
  const d = Math.min(52, 22 / Math.sin(vinkel / 2 * D2R));
  let t = '';
  if (bage) { const R = 17, kryss = e1[0] * e2[1] - e1[1] * e2[0];
    t += `<path d="M${r1(V[0] + R * e1[0])},${r1(V[1] + R * e1[1])} A${R},${R} 0 0 ${kryss > 0 ? 1 : 0} ${r1(V[0] + R * e2[0])},${r1(V[1] + R * e2[1])}" fill="none" style="stroke:var(--n-terracotta)" stroke-width="4"/>`; }
  return t + txt(V[0] + b[0] * d, V[1] + b[1] * d + 5, s);
}
function ratMark(V, P, Q){ const e1 = enhet(V, P), e2 = enhet(V, Q), k = 12;
  return `<polyline points="${r1(V[0] + k * e1[0])},${r1(V[1] + k * e1[1])} ${r1(V[0] + k * (e1[0] + e2[0]))},${r1(V[1] + k * (e1[1] + e2[1]))} ${r1(V[0] + k * e2[0])},${r1(V[1] + k * e2[1])}" fill="none" stroke="currentColor" stroke-width="1.5"/>`; }

/* Triangel ABC med vinkeln A till vänster och B till höger vid basen.
   lbl: texter i hörnen A, B, C (tom text = ingen text). rat: rät vinkel vid B.
   par: text i vinkeln mellan en linje genom C (parallell med AB) och sidan AC. ext: text i vinkeln utanför B när AB förlängs. */
function triFig({ A, B, lbl, rat=false, par=null, ext=null, label }){
  const C = 180 - A - B, ac = Math.sin(B * D2R) / Math.sin(C * D2R);
  const pts = [[0, 0], [1, 0], [ac * Math.cos(A * D2R), ac * Math.sin(A * D2R)]];
  const extra = [];
  if (ext !== null) extra.push([1.45, 0]);
  if (par !== null) extra.push([pts[2][0] - 0.6, pts[2][1]], [pts[2][0] + 0.6, pts[2][1]]);
  const alla = pts.concat(extra), minX = Math.min(...alla.map(p => p[0])), maxX = Math.max(...alla.map(p => p[0])), maxY = Math.max(...alla.map(p => p[1]));
  const W = 300, H = 192, s = Math.min((W - 70) / (maxX - minX), (H - 72) / maxY);
  /* Smala trianglar dras ut på bredden, så att texterna får plats. Då är figuren inte ritad i rätt storlek. */
  const sx = Math.min((W - 70) / (maxX - minX), Math.max(s, 170 / (maxX - minX))), ox = 35 + ((W - 70) - (maxX - minX) * sx) / 2, utdragen = sx > s * 1.05;
  const T = ([x, y]) => [ox + (x - minX) * sx, H - 45 - y * s];
  const [P0, P1, P2] = pts.map(T), E = extra.map(T);
  let t = `<polygon points="${[P0, P1, P2].map(p => p.map(r1).join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>`;
  const V = [P0, P1, P2], vink = [A, B, C];
  V.forEach((p, i) => {
    const P = V[(i + 1) % 3], Q = V[(i + 2) % 3], e = enhet([0, 0], [enhet(p, P)[0] + enhet(p, Q)[0], enhet(p, P)[1] + enhet(p, Q)[1]]);
    t += (i === 1 && ext !== null) ? txt(p[0], p[1] + 20, 'B', 13) : (i === 2 && par !== null) ? txt(p[0], p[1] - 9, 'C', 13) : txt(p[0] - e[0] * 15, p[1] - e[1] * 15 + 5, 'ABC'[i], 13);
    if (i === 1 && rat) t += ratMark(p, P, Q);
    if (lbl[i]) t += vinkelText(p, P, Q, vink[i], lbl[i], !(i === 1 && rat));
  });
  let ei = 0;
  if (ext !== null) { const X = E[ei++]; t += linje(P1, X, 2.5, true) + vinkelText(P1, X, P2, 180 - B, ext); }
  if (par !== null) { const L = E[ei++], R = E[ei++]; t += linje(L, R, 2, true) + vinkelText(P2, L, P0, A, par); }
  if (utdragen) t += `<text x="4" y="${H - 4}" text-anchor="start" style="font-size:11px">Inte ritad i rätt storlek</text>`;
  return svg(W, H, utdragen ? `${label} Figuren är inte ritad i rätt storlek.` : label, t);
}
/* Fyrhörning (inte ritad i rätt storlek) med texter i hörnen */
function fyrFig(lbl, label){
  const V = [[45, 140], [250, 150], [225, 45], [85, 28]], vink = [80, 75, 115, 90];
  let t = `<polygon points="${V.map(p => p.join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>`;
  V.forEach((p, i) => { t += vinkelText(p, V[(i + 1) % 4], V[(i + 3) % 4], vink[i], lbl[i]); });
  t += `<text x="296" y="170" text-anchor="end" style="font-size:11px">Inte ritad i rätt storlek</text>`;
  return svg(300, 175, label, t);
}
/* Två parallella linjer och en sned linje. a: vinkeln nere till höger om den sneda linjen, i grader.
   nere, uppe: texter i de två lika stora vinklarna (Z). y: text i vinkeln bredvid, längs den övre linjen. */
function zFig({ a, nere, uppe, y=null, label }){
  const y1 = 45, y2 = 135, k = 1 / Math.tan(a * D2R), dx = 90 * k, P = [150 + dx / 2, y1], Q = [150 - dx / 2, y2], ut = 24;
  const pil = Y => `<polyline points="262,${Y - 5} 268,${Y} 262,${Y + 5}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  let t = linje([15, y1], [285, y1]) + linje([15, y2], [285, y2]) + pil(y1) + pil(y2) + linje([P[0] + ut * k, y1 - ut], [Q[0] - ut * k, y2 + ut]);
  t += vinkelText(Q, [285, y2], P, a, nere) + vinkelText(P, [15, y1], Q, a, uppe);
  if (y) { const m = (180 - a) / 2 * D2R; t += vinkelText(P, Q, [285, y1], 180 - a, '') + txt(P[0] + 34 * Math.cos(m), y1 + 34 * Math.sin(m) + 5, y); }
  return svg(300, 170, label, t);
}
/* Regelbunden månghörning med n hörn */
function mangFig(n, namn){
  const cx = 150, cy = 88, R = 75, P = Array.from({ length: n }, (_, i) => [cx + R * Math.cos(-Math.PI / 2 + 2 * Math.PI * i / n), cy + R * Math.sin(-Math.PI / 2 + 2 * Math.PI * i / n)]);
  return svg(300, 175, `En ${namn} med ${n} hörn och ${n} lika långa sidor.`, `<polygon points="${P.map(p => p.map(r1).join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>`);
}
/* Cirkel med diameter (typ 'd') eller radie (typ 'r') utritad */
function cirkelFig(typ, text){
  const cx = 150, cy = 85, R = 75;
  let t = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="${cx}" cy="${cy}" r="3.5" fill="currentColor"/>`;
  if (typ === 'd') t += linje([cx - R, cy], [cx + R, cy]) + txt(cx, cy - 10, text);
  else t += linje([cx, cy], [cx + R, cy]) + txt(cx + R / 2, cy - 10, text, 13);
  const beskr = typ === 'd' ? `En sträcka går rakt över cirkeln genom mittpunkten. Det är diametern, ${text.replace(/^d = /, '')}.` : `En sträcka går från mittpunkten till kanten. Det är radien, ${text.replace(/^r = /, '')}.`;
  return svg(300, 170, `En cirkel med mittpunkten utritad. ${beskr}`, t);
}
function kvadratCirkelFig(s){
  return svg(300, 170, `En kvadrat med sidan ${s} cm. Inuti kvadraten finns en cirkel som nuddar alla fyra sidorna.`,
    `<rect x="75" y="10" width="150" height="150" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="150" cy="85" r="75" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="2"/>${txt(258, 90, `${s} cm`)}`);
}

/* ---------- Del 1: Vinkelsumman i en triangel (matematik-ak7-vinkelsumma) ---------- */
/* Två vinklar vid basen så att den tredje blir minst 40° */
const tvaVinklar = (lo=30, hi=85) => { let a, b; do { a = rnd(lo, hi); b = rnd(lo, hi); } while (a + b > 140); return [a, b]; };
const HORN = { 5:'femhörning', 6:'sexhörning', 7:'sjuhörning', 8:'åttahörning', 9:'niohörning', 10:'tiohörning' };

const V = {
  /* Spår 1 */
  tredje(){ const [a, b] = tvaVinklar(), c = 180 - a - b, okand = rnd(0,2), v = [a, b, c], kand = v.filter((_, i) => i !== okand), ans = v[okand];
    const lbl = v.map((x, i) => i === okand ? 'x' : g(x));
    const w = [[180 - kand[0], `Du drog bara bort ${g(kand[0])}. Vilka vinklar ska dras bort från 180°?`],[180 - kand[1], `Du drog bara bort ${g(kand[1])}. Vilka vinklar ska dras bort från 180°?`],[kand[0] + kand[1], 'Det är de två vinklarna tillsammans. Hur mycket fattas till 180°?'],[360 - kand[0] - kand[1], 'Vinkelsumman i en triangel är inte 360°. Hur mycket är den?']];
    return numQ({ instr:GRAD_INSTR, prompt:`Två av vinklarna i triangeln är ${g(kand[0])} och ${g(kand[1])}. Hur stor är vinkeln x? Räkna, mät inte.`, answer:ans,
      figure:triFig({ A:a, B:b, lbl, label:`En triangel ABC. ${['A','B','C'].map((h, i) => `${i ? 'vinkel' : 'Vinkel'} ${h} är ${lbl[i]}`).join(', ')}.` }),
      hints:['Hur många grader blir de tre vinklarna i en triangel tillsammans?', `Vinkelsumman är 180°. ${g(kand[0])} + ${g(kand[1])} = ${g(kand[0] + kand[1])}. Hur mycket fattas till 180°?`],
      solution:`x = 180° − ${g(kand[0])} − ${g(kand[1])} = ${g(ans)}`,
      wrongs:w }); },
  ratvinklig(){ const a = rnd(20,70), c = 90 - a, fraga = Math.random() < 0.5, kand = fraga ? a : c;
    const lbl = fraga ? [g(a), '', 'x'] : ['x', '', g(c)];
    return numQ({ instr:GRAD_INSTR, prompt:`Triangeln har en rät vinkel vid B. En annan vinkel är ${g(kand)}. Hur stor är vinkeln x?`, answer:90 - kand,
      figure:triFig({ A:a, B:90, lbl, rat:true, label:`En rätvinklig triangel ABC. Vinkel B är rät, alltså 90°. ${fraga ? `Vinkel A är ${g(a)} och vinkel C är x` : `Vinkel C är ${g(c)} och vinkel A är x`}.` }),
      hints:['Hur många grader är en rät vinkel? Och hur många grader blir alla tre vinklarna tillsammans?', `En rät vinkel är 90°. 180° − 90° − ${g(kand)} = ?`],
      solution:`x = 180° − 90° − ${g(kand)} = ${g(90 - kand)}`,
      wrongs:[[180 - kand, 'Du har inte räknat med den räta vinkeln. Hur många grader är den?'],[90, `Det är 180° − 90°. Vilken vinkel har du inte dragit bort än?`],[90 + kand, 'Vinklarna ska bli 180° tillsammans. Ska du lägga till eller dra bort?']] }); },
  vilkaVinklar(){ let a, b, c; if (Math.random() < 0.2) { a = b = c = 60; } else { [a, b] = tvaVinklar(25, 90); c = 180 - a - b; }
    const fel = shuffle([[10, 0], [-10, 0], [0, 20], [20, 0], [0, -20], [5, 0], [0, -5]]).slice(0, 2).map(([d1, d2]) => [a + d1, b, c + d2]);
    const s = t => `${g(t[0])}, ${g(t[1])} och ${g(t[2])}`, sum = t => t[0] + t[1] + t[2], ratt = s([a, b, c]);
    return choiceQ({ instr:'Välj de vinklar som kan finnas i samma triangel.', prompt:'Vilka tre vinklar kan vara vinklarna i en triangel?', options:[ratt, ...fel.map(s)], answer:ratt,
      hints:['Hur många grader ska vinklarna i en triangel bli tillsammans?', 'Lägg ihop de tre vinklarna i varje alternativ. Vilket blir exakt 180°?'],
      solution:`${g(a)} + ${g(b)} + ${g(c)} = 180°. De andra alternativen blir ${g(sum(fel[0]))} och ${g(sum(fel[1]))}.`,
      diagnose: () => 'Lägg ihop vinklarna du valde. Blir det 180°?' }); },
  tvaLika(){ const a = rnd(30,75), ans = 180 - 2 * a;
    return numQ({ instr:GRAD_INSTR, prompt:`Två av vinklarna i triangeln är ${g(a)} var. Hur stor är den tredje vinkeln x?`, answer:ans,
      figure:triFig({ A:a, B:a, lbl:[g(a), g(a), 'x'], label:`En triangel ABC. Vinkel A och vinkel B är ${g(a)} var. Vinkel C är x.` }),
      hints:['Hur många grader är de två lika vinklarna tillsammans?', `${g(a)} + ${g(a)} = ${g(2 * a)}. Hur mycket fattas till 180°?`],
      solution:`x = 180° − ${g(a)} − ${g(a)} = ${g(ans)}`,
      wrongs:[[180 - a, `Det finns två vinklar som är ${g(a)}. Har du dragit bort båda?`],[2 * a, 'Det är de två vinklarna tillsammans. Hur mycket fattas till 180°?']] }); },
  zVinkel(){ const a = rnd(38,80), nere = Math.random() < 0.5;
    return numQ({ instr:GRAD_INSTR, prompt:`Linjerna är parallella. En av vinklarna är ${g(a)}. Hur stor är vinkeln x? Mät inte.`, answer:a,
      figure:zFig({ a, nere:nere ? g(a) : 'x', uppe:nere ? 'x' : g(a), label:`Två parallella linjer och en sned linje som korsar båda. Två vinklar ligger som i bokstaven Z. Vinkeln vid den ${nere ? 'nedre' : 'övre'} linjen är ${g(a)}. Vinkeln vid den ${nere ? 'övre' : 'nedre'} linjen är x.` }),
      hints:['Följ linjerna med fingret från den ena vinkeln till den andra. Vilken bokstav liknar det?', 'Vinklarna ligger i de två hörnen av ett Z. Vad vet du om de vinklarna när linjerna är parallella?'],
      solution:`Linjerna är parallella, så vinklarna i Z:ets två hörn är lika stora. x = ${g(a)}`,
      wrongs:[[180 - a, `Så stor är vinkeln bredvid, längs den raka linjen. Vilken vinkel ligger i Z:ets andra hörn?`],[90 - a, 'Det finns ingen rät vinkel här. Vad gäller för vinklarna i Z:ets två hörn?']] }); },

  /* Spår 2 */
  basvinkel(){ const t = 2 * rnd(10,70), ans = (180 - t) / 2;
    return numQ({ instr:GRAD_INSTR, prompt:`Triangeln är likbent. Toppvinkeln är ${g(t)}. De två basvinklarna är lika stora. Hur stor är en basvinkel x?`, answer:ans,
      figure:triFig({ A:ans, B:ans, lbl:['x', 'x', g(t)], label:`En likbent triangel ABC. Toppvinkeln C är ${g(t)}. Basvinklarna A och B är båda x.` }),
      hints:['Hur många grader blir de två basvinklarna tillsammans?', `180° − ${g(t)} = ${g(180 - t)}. Det delas lika mellan två vinklar.`],
      solution:`180° − ${g(t)} = ${g(180 - t)}. ${g(180 - t)} : 2 = ${g(ans)}`,
      wrongs:[[180 - t, 'Det är båda basvinklarna tillsammans. Hur stor är en av dem?'],[t, 'Basvinklarna är lika stora som varandra, men är de lika stora som toppvinkeln?']] }); },
  toppvinkel(){ const b = rnd(25,75), ans = 180 - 2 * b;
    return numQ({ instr:GRAD_INSTR, prompt:`Triangeln är likbent. En basvinkel är ${g(b)}. Hur stor är toppvinkeln x?`, answer:ans,
      figure:triFig({ A:b, B:b, lbl:[g(b), '', 'x'], label:`En likbent triangel ABC. Basvinkeln A är ${g(b)}. Vinkel B är inte utskriven. Toppvinkeln C är x.` }),
      hints:['I en likbent triangel är basvinklarna lika stora. Hur stor är den andra basvinkeln?', `Båda basvinklarna är ${g(b)}. 180° − ${g(b)} − ${g(b)} = ?`],
      solution:`Båda basvinklarna är ${g(b)}. x = 180° − ${g(b)} − ${g(b)} = ${g(ans)}`,
      wrongs:[[180 - b, 'I en likbent triangel finns två basvinklar som är lika stora. Har du dragit bort båda?'],[b, 'Toppvinkeln behöver inte vara lika stor som basvinklarna. Hur mycket fattas till 180°?']] }); },
  fyrhorning(){ let v; do { v = [Math.random() < 0.4 ? 90 : rnd(60,120), rnd(60,130), rnd(60,130)]; } while (360 - v[0] - v[1] - v[2] < 50 || 360 - v[0] - v[1] - v[2] > 170);
    const ans = 360 - v[0] - v[1] - v[2], sum = v[0] + v[1] + v[2], w = [[sum, 'Det är de tre vinklarna tillsammans. Hur mycket fattas till vinkelsumman?']];
    if (180 - sum > 0) w.push([180 - sum, 'En fyrhörning har inte vinkelsumman 180°. Hur många trianglar kan den delas i?']);
    return numQ({ instr:GRAD_INSTR, prompt:`En fyrhörning har vinklarna ${g(v[0])}, ${g(v[1])} och ${g(v[2])}. Hur stor är den fjärde vinkeln x?`, answer:ans,
      figure:fyrFig([g(v[0]), g(v[1]), g(v[2]), 'x'], `En fyrhörning med vinklarna ${g(v[0])}, ${g(v[1])}, ${g(v[2])} och x. Figuren är inte ritad i rätt storlek.`),
      hints:['En diagonal delar fyrhörningen i två trianglar. Vad blir vinkelsumman i en fyrhörning då?', `Vinkelsumman är 2 · 180° = 360°. ${g(v[0])} + ${g(v[1])} + ${g(v[2])} = ${g(sum)}.`],
      solution:`Vinkelsumman i en fyrhörning är 360°. x = 360° − ${g(sum)} = ${g(ans)}`,
      wrongs:w }); },
  kanFinnas(){ const fall = pick([['två räta vinklar', false, 'Två räta vinklar är redan 90° + 90° = 180°. Då blir det 0° kvar till den tredje vinkeln.'],['en rät vinkel och en trubbig vinkel', false, 'En rät och en trubbig vinkel är tillsammans mer än 180°. Då blir det inget kvar till den tredje vinkeln.'],['två trubbiga vinklar', false, 'Två trubbiga vinklar är tillsammans mer än 180°. Då blir det inget kvar till den tredje vinkeln.'],['en rät vinkel och två spetsiga vinklar', true, 'Till exempel 90°, 50° och 40°. De blir 180° tillsammans.'],['tre spetsiga vinklar', true, 'Till exempel 60°, 60° och 60°. De blir 180° tillsammans.'],['en trubbig vinkel och två spetsiga vinklar', true, 'Till exempel 120°, 35° och 25°. De blir 180° tillsammans.']]);
    const ja = 'Ja, det går.', nej = 'Nej, då blir vinklarna för stora tillsammans.', ratt = fall[1] ? ja : nej;
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`Kan en triangel ha ${fall[0]}?`, options:[ja, nej, 'Nej, en triangel måste ha tre lika stora vinklar.'], answer:ratt,
      hints:['Hur stor är en rät vinkel, och hur stor är en trubbig vinkel?', 'En rät vinkel är 90°. En trubbig vinkel är mer än 90°. Får vinklarna plats inom 180°?'],
      solution:fall[2],
      diagnose: () => 'Pröva med tal. Blir vinklarna exakt 180° tillsammans, med något kvar till varje vinkel?' }); },
  zBredvid(){ let a; do { a = rnd(38,80); } while (a === 60); const ans = 180 - a;
    return numQ({ instr:GRAD_INSTR, prompt:`Linjerna är parallella. Vinkeln vid den nedre linjen är ${g(a)}. Hur stor är vinkeln y? Mät inte.`, answer:ans,
      figure:zFig({ a, nere:g(a), uppe:'x', y:'y', label:`Två parallella linjer och en sned linje som korsar båda. Vinkeln vid den nedre linjen är ${g(a)}. Vid den övre linjen ligger vinklarna x och y bredvid varandra. x och ${g(a)} ligger som i bokstaven Z.` }),
      hints:['Vilken av vinklarna vid den övre linjen är lika stor som den du känner till?', `x = ${g(a)}, eftersom linjerna är parallella. x och y ligger bredvid varandra på en rak linje. Hur många grader blir de tillsammans?`],
      solution:`x = ${g(a)}, eftersom linjerna är parallella. x och y bildar en rak vinkel. y = 180° − ${g(a)} = ${g(ans)}`,
      wrongs:[[a, 'Det är vinkel x. Hur stor är y, som ligger bredvid x på den raka linjen?'],[90 - a, 'En rak linje är inte 90°. Hur många grader är en rak vinkel?'],[360 - a, 'Ett helt varv är 360°. Hur många grader är en rak linje?']] }); },

  /* Spår 3 */
  nHorn(){ if (Math.random() < 0.6) { const n = rnd(5,10), namn = HORN[n], ans = (n - 2) * 180;
      return numQ({ instr:GRAD_INSTR, prompt:`Hur stor är vinkelsumman i en ${namn}?`, answer:ans, figure:mangFig(n, namn),
        hints:['Hur många trianglar kan figuren delas i om du drar diagonaler från ett av hörnen?', `Från ett hörn delas en ${namn} i ${n - 2} trianglar. Varje triangel har vinkelsumman 180°.`],
        solution:`En ${namn} delas i ${n - 2} trianglar. ${n - 2} · 180° = ${g(ans)}. Regeln för n hörn är (n − 2) · 180°.`,
        wrongs:[[n * 180, 'Pröva med en fyrhörning: den delas i 2 trianglar, inte 4. Hur många trianglar blir det här?'],[(n - 1) * 180, 'Rita diagonaler från ett hörn och räkna trianglarna. Blir det verkligen så många?']] }); }
    const n = pick([5,6,8,9,10]), namn = HORN[n], sum = (n - 2) * 180, ans = sum / n;
    return numQ({ instr:GRAD_INSTR, prompt:`I en regelbunden ${namn} är alla vinklar lika stora. Hur stor är en vinkel?`, answer:ans, figure:mangFig(n, namn),
      hints:[`Vad är vinkelsumman i en ${namn}?`, `En ${namn} delas i ${n - 2} trianglar, så vinkelsumman är ${n - 2} · 180° = ${g(sum)}. Den delas lika på ${n} vinklar.`],
      solution:`${n - 2} · 180° = ${g(sum)}. ${g(sum)} : ${n} = ${g(ans)}`,
      wrongs:[[sum, 'Det är alla vinklarna tillsammans. Hur stor är en av dem?'],[180, 'Det är vinkelsumman i en triangel. Hur stor är vinkelsumman i en ' + namn + '?']] }); },
  parallell(){ const [a, b] = tvaVinklar(35, 80), ans = 180 - a - b;
    return numQ({ instr:GRAD_INSTR, prompt:`Den streckade linjen genom C är parallell med AB. Vinkeln mellan linjen och sidan AC är ${g(a)}. Vinkel B är ${g(b)}. Hur stor är vinkel C, alltså x?`, answer:ans,
      figure:triFig({ A:a, B:b, lbl:['', g(b), 'x'], par:g(a), label:`En triangel ABC. Genom C går en streckad linje som är parallell med AB. Vinkeln mellan den streckade linjen och sidan AC är ${g(a)}. Vinkel B är ${g(b)}. Vinkel C är x.` }),
      hints:['Vid C ligger tre vinklar längs den raka streckade linjen. Hur många grader blir de tillsammans?', `Vinkeln till höger om x, mellan linjen och sidan BC, är lika stor som vinkel B, alltså ${g(b)}, eftersom linjerna är parallella. 180° − ${g(a)} − ${g(b)} = ?`],
      solution:`Längs den raka linjen blir vinklarna vid C 180° tillsammans. Den högra vinkeln är lika stor som B, ${g(b)}. x = 180° − ${g(a)} − ${g(b)} = ${g(ans)}. Den vänstra vinkeln är lika stor som vinkel A. Därför blir A + B + C alltid 180°.`,
      wrongs:[[180 - a, `Det är bara vinkeln ${g(a)} som är borttagen. Vilken vinkel vid C är lika stor som B?`],[180 - b, `Vinkeln ${g(a)} ligger också längs linjen. Har du dragit bort den?`]] }); },
  /* De två varianterna räknas som två uppgifter: med x och 2x, och likbent med basvinkeln x */
  forhallande(dubbel){ if (dubbel) { let B; do { B = rnd(20,45); } while (180 - 3 * B < 40); const C = 180 - 3 * B, w = [[2 * B, 'Det är vinkel A. Vilken vinkel frågas det efter?'],[180 - C, 'Det är vinkel A och B tillsammans. Hur många x är det?']];
      if (Number.isInteger((180 - C) / 2)) w.push([(180 - C) / 2, 'Vinkel A och B är inte lika stora. A är 2x och B är x. Hur många x är det tillsammans?']);
      return numQ({ instr:GRAD_INSTR, prompt:`Vinkel A är dubbelt så stor som vinkel B. Vinkel C är ${g(C)}. Hur stor är vinkel B?`, answer:B,
        figure:triFig({ A:2 * B, B, lbl:['2x', 'x', g(C)], label:`En triangel ABC. Vinkel A är 2x, vinkel B är x och vinkel C är ${g(C)}.` }),
        hints:['Kalla vinkel B för x. Hur stora är A och B tillsammans?', `A + B = 2x + x = 3x. Då är 3x + ${g(C)} = 180°.`],
        solution:`3x + ${C} = 180. 3x = ${180 - C}. x = ${B}. Vinkel B är ${g(B)} och vinkel A är ${g(2 * B)}. Kontroll: ${2 * B} + ${B} + ${C} = 180.`,
        wrongs:w }); }
    const b = rnd(35,55), k = 180 - 3 * b;
    return numQ({ instr:GRAD_INSTR, prompt:`Triangeln är likbent. Toppvinkeln är ${g(k)} större än varje basvinkel. Hur stor är en basvinkel?`, answer:b,
      figure:triFig({ A:b, B:b, lbl:['x', 'x', `x + ${g(k)}`], label:`En likbent triangel ABC. Basvinklarna A och B är x. Toppvinkeln C är x + ${g(k)}.` }),
      hints:['Kalla basvinkeln för x. Hur skriver du alla tre vinklarna tillsammans?', `x + x + x + ${k} = 180, alltså 3x + ${k} = 180.`],
      solution:`3x + ${k} = 180. 3x = ${180 - k}. x = ${b}. Basvinklarna är ${g(b)} och toppvinkeln är ${g(b + k)}. Kontroll: ${b} + ${b} + ${b + k} = 180.`,
      wrongs:[[b + k, 'Det är toppvinkeln. Hur stor är en basvinkel?'],[(180 - k) / 2, 'Toppvinkeln är x + ' + k + '. Hur många x finns det i triangeln?']] }); },
  yttervinkel(){ const [a, b] = tvaVinklar(30, 80), y = 180 - b, ans = y - a, w = [[b, 'Det är vinkel B inne i triangeln. Vilken vinkel frågas det efter?'],[y + a, 'Vinklarna i triangeln ska bli 180°. Ska du lägga till eller dra bort?']];
    return numQ({ instr:GRAD_INSTR, prompt:`Sidan AB är förlängd förbi B. Vinkeln utanför triangeln vid B är ${g(y)}. Vinkel A är ${g(a)}. Hur stor är vinkel C, alltså x?`, answer:ans,
      figure:triFig({ A:a, B:b, lbl:[g(a), '', 'x'], ext:g(y), label:`En triangel ABC där sidan AB är förlängd förbi B med en streckad linje. Vinkeln utanför triangeln vid B är ${g(y)}. Vinkel A är ${g(a)}. Vinkel C är x.` }),
      hints:['Vinkeln utanför och vinkel B ligger längs en rak linje. Hur stor är vinkel B då?', `Vinkel B = 180° − ${g(y)} = ${g(b)}. Räkna sedan x = 180° − ${g(a)} − ${g(b)}.`],
      solution:`Vinkel B = 180° − ${g(y)} = ${g(b)}. x = 180° − ${g(a)} − ${g(b)} = ${g(ans)}. Det blir samma som ${g(y)} − ${g(a)}.`,
      wrongs:w }); }
};

/* ---------- Del 2: Cirkelns omkrets och area (matematik-ak7-cirkeln) ---------- */
const C = {
  /* Spår 1 */
  /* Delvis från gamla Elevguiden (GEO.u2 i åk 7) */
  omkretsD(){ const d = rnd(2,20), ans = pi(d);
    return numQ({ instr:PI_INSTR, prompt:`En cirkel har diametern ${d} cm. Hur lång är omkretsen, i cm?`, answer:ans, figure:cirkelFig('d', `d = ${d} cm`),
      hints:['Vilken formel använder du för omkretsen, och vilken sträcka behövs?', `Omkretsen är π · d. Räkna 3,14 · ${d}.`],
      solution:`O = π · d = 3,14 · ${d} = ${fmt(ans)} cm`,
      wrongs:[[pi(d / 2), 'Du räknade med radien. Omkretsen är π · d. Hur lång är diametern?'],[pi(d * d / 4), 'Det där är arean. Vilken formel gäller för omkretsen?'],[pi(2 * d), 'Du gångrade med 2. Diametern är redan hela sträckan rakt över. Behövs det?']] }); },
  omkretsR(){ const r = rnd(2,12), ans = pi(2 * r);
    return numQ({ instr:PI_INSTR, prompt:`En cirkel har radien ${r} cm. Hur lång är omkretsen, i cm?`, answer:ans, figure:cirkelFig('r', `r = ${r} cm`),
      hints:['Formeln för omkretsen använder diametern. Hur lång är diametern när radien är ' + r + ' cm?', `Diametern är 2 · ${r} = ${2 * r} cm. Räkna 3,14 · ${2 * r}.`],
      solution:`d = 2 · ${r} = ${2 * r} cm. O = 3,14 · ${2 * r} = ${fmt(ans)} cm`,
      wrongs:[[pi(r), 'Du räknade med radien. Formeln O = π · d använder diametern. Hur lång är den?'],[pi(r * r), 'Det där är arean. Vilken formel gäller för omkretsen?']] }); },
  /* Från gamla Elevguiden (GEO.u2 i åk 7) */
  areaR(){ const r = rnd(2,10), ans = pi(r * r);
    return numQ({ instr:PI_INSTR, prompt:`En cirkel har radien ${r} cm. Hur stor är arean, i cm²?`, answer:ans, figure:cirkelFig('r', `r = ${r} cm`),
      hints:['Vilken formel använder du för arean?', `Arean är π · r · r. Räkna 3,14 · ${r} · ${r}.`],
      solution:`A = π · r · r = 3,14 · ${r} · ${r} = 3,14 · ${r * r} = ${fmt(ans)} cm²`,
      wrongs:[[pi(2 * r), 'Det där är omkretsen. Arean är π · r · r. Hur många gånger står r i formeln?'],[pi(r), 'Du glömde gånga med radien en gång till. Hur många gånger står r i formeln?'],[pi(4 * r * r), 'Du räknade med diametern. Formeln för arean använder radien. Hur lång är den?']] }); },
  radieDiameter(){ if (Math.random() < 0.5) { const r = rnd(2,15);
      return numQ({ instr:'Skriv svaret i cm, bara talet.', prompt:`En cirkel har radien ${r} cm. Hur lång är diametern?`, answer:2 * r, figure:cirkelFig('r', `r = ${r} cm`),
        hints:['Diametern går rakt över cirkeln genom mittpunkten. Hur många radier får plats på den sträckan?', `Diametern är två radier: 2 · ${r}.`],
        solution:`d = 2 · r = 2 · ${r} = ${2 * r} cm`,
        wrongs:[[r / 2, 'Diametern är längre än radien. Ska du gångra eller dela med 2?']] }); }
    const r = rnd(2,15), d = 2 * r;
    return numQ({ instr:'Skriv svaret i cm, bara talet.', prompt:`En cirkel har diametern ${d} cm. Hur lång är radien?`, answer:r, figure:cirkelFig('d', `d = ${d} cm`),
      hints:['Radien går från mittpunkten till kanten. Hur stor del av diametern är det?', `Radien är hälften av diametern: ${d} : 2.`],
      solution:`r = d : 2 = ${d} : 2 = ${r} cm`,
      wrongs:[[2 * d, 'Radien är kortare än diametern. Ska du gångra eller dela med 2?']] }); },

  /* Spår 2 */
  areaD(){ const d = 2 * rnd(2,10), r = d / 2, ans = pi(r * r);
    return numQ({ instr:PI_INSTR, prompt:`En cirkel har diametern ${d} cm. Hur stor är arean, i cm²?`, answer:ans, figure:cirkelFig('d', `d = ${d} cm`),
      hints:['Formeln för arean använder radien. Hur lång är radien?', `Radien är ${d} : 2 = ${r} cm. Räkna 3,14 · ${r} · ${r}.`],
      solution:`r = ${d} : 2 = ${r} cm. A = 3,14 · ${r} · ${r} = ${fmt(ans)} cm²`,
      wrongs:[[pi(d * d), 'Du räknade med diametern. Vilken sträcka står i formeln för arean?'],[pi(d), 'Det där är omkretsen. Vilken formel gäller för arean?']] }); },
  cykelhjul(){ const d = pick([50,55,60,65,70]), n = pick([10,50,100]), ett = pi(d), ans = avr(ett * n / 100);
    return numQ({ instr:'Använd π ≈ 3,14. Du får avrunda till en decimal. Svara i meter, bara talet.', prompt:`Ett cykelhjul har diametern ${d} cm. Hur många meter rullar cykeln när hjulet snurrar ${n} varv?`, answer:ans,
      hints:['Hur långt rullar cykeln på ett varv? Det är hjulets omkrets.', `Ett varv: 3,14 · ${d} = ${fmt(ett)} cm. Gångra med ${n} och gör om till meter.`],
      solution:`Ett varv: 3,14 · ${d} = ${fmt(ett)} cm. ${n} varv: ${fmt(ett)} · ${n} = ${numSp(avr(ett * n))} cm = ${fmt(ans)} m.`,
      wrongs:[[avr(ett * n), 'Det är i centimeter. Hur många centimeter är en meter?'],[avr(ett / 100), `Det är ett varv. Hur långt blir ${n} varv?`],[ett, `Det är ett varv i centimeter. Hur långt blir ${n} varv, i meter?`]] }); },
  rundYta(){ const sak = pick([['En rund matta', [1, 1.5, 2]], ['En rund trampolin', [1.5, 2, 2.5]], ['En rund rabatt', [1, 1.5, 2, 3]], ['En rund uteplats', [2, 2.5, 3]]]);
    const r = pick(sak[1]), medD = Math.random() < 0.5, ans = pi(r * r);
    return numQ({ instr:'Använd π ≈ 3,14. Du får avrunda till en decimal. Svara i m², bara talet.', prompt:`${sak[0]} har ${medD ? `diametern ${fmt(2 * r)} m` : `radien ${fmt(r)} m`}. Hur stor är arean?`, answer:ans,
      hints:[medD ? 'Formeln för arean använder radien. Hur lång är radien?' : 'Vilken formel använder du för arean?', medD ? `Radien är ${fmt(2 * r)} : 2 = ${fmt(r)} m. Räkna 3,14 · ${fmt(r)} · ${fmt(r)}.` : `Räkna 3,14 · ${fmt(r)} · ${fmt(r)}.`],
      solution:`${medD ? `r = ${fmt(2 * r)} : 2 = ${fmt(r)} m. ` : ''}A = 3,14 · ${fmt(r)} · ${fmt(r)} = 3,14 · ${fmt(r * r)} = ${fmt(ans)} m²`,
      wrongs:[[pi(2 * r), 'Det där är omkretsen. Vilken formel gäller för arean?'],[pi(r), 'Du glömde gånga med radien en gång till. Hur många gånger står r i formeln?'],[pi(4 * r * r), 'Du räknade med diametern. Formeln för arean använder radien.']] }); },
  vilketMatt(){ const omk = Math.random() < 0.5;
    const ctx = omk ? pick(['sätta ett band runt kanten på en rund tårta', 'bygga ett staket runt en rund rabatt', 'veta hur långt ett hjul rullar på ett varv', 'sätta en list runt kanten på ett runt bord'])
      : pick(['så gräsfrö på en rund gräsmatta', 'måla en rund skylt', 'lägga plattor på en rund uteplats', 'köpa tyg till en rund duk som täcker en rund bordsskiva']);
    const O = 'Omkretsen, O = π · d', A = 'Arean, A = π · r · r', ratt = omk ? O : A;
    return choiceQ({ instr:'Välj det du behöver räkna ut.', prompt:`Du ska ${ctx}. Vad behöver du räkna ut?`, options:[O, A, 'Radien, r = d : 2'], answer:ratt,
      hints:['Handlar det om sträckan runt cirkeln eller om ytan inuti?', 'Omkretsen är sträckan runt kanten. Arean är hur stor ytan inuti är.'],
      solution: omk ? 'Det handlar om sträckan runt kanten. Då räknar du omkretsen, O = π · d.' : 'Det handlar om hela ytan inuti. Då räknar du arean, A = π · r · r.',
      diagnose: () => 'Tänk dig att du gör det på riktigt. Går du runt kanten, eller täcker du hela ytan?' }); },

  /* Spår 3 */
  baklanges(){ const d = 2 * rnd(2,10), r = d / 2, O = pi(d), ans = pi(r * r);
    return numQ({ instr:PI_INSTR, prompt:`En cirkel har omkretsen ${fmt(O)} cm. Hur stor är arean, i cm²?`, answer:ans,
      hints:['Vilken sträcka behöver du för att räkna arean? Hur får du fram den från omkretsen?', `O = π · d, så d = ${fmt(O)} : 3,14 = ${d} cm. Radien är hälften av diametern.`],
      solution:`d = ${fmt(O)} : 3,14 = ${d} cm. r = ${r} cm. A = 3,14 · ${r} · ${r} = ${fmt(ans)} cm²`,
      wrongs:[[d, 'Det är diametern. Hur fortsätter du till arean?'],[r, 'Det är radien. Vad blir arean med den radien?'],[pi(d * d), 'Du använde diametern i formeln för arean. Vilken sträcka ska stå där?']] }); },
  cirkelIKvadrat(){ const s = pick([4,6,8,10,20,100]), r = s / 2, Ac = pi(r * r);
    if (Math.random() < 0.5) { const yt = avr(s * s - Ac);
      return numQ({ instr:'Använd π ≈ 3,14. Du får avrunda till en decimal. Skriv svaret i cm², bara talet.', prompt:`En cirkel ligger inuti en kvadrat och nuddar alla fyra sidorna. Kvadratens sida är ${s} cm. Hur stor är ytan som ligger inuti kvadraten men utanför cirkeln, i cm²?`, answer:yt, figure:kvadratCirkelFig(s),
        hints:['Hur lång är cirkelns radie när cirkeln precis får plats i kvadraten?', `Radien är ${s} : 2 = ${fmt(r)} cm. Räkna kvadratens area och dra bort cirkelns area.`],
        solution:`Kvadraten: ${s} · ${s} = ${numSp(s * s)} cm². Cirkeln: 3,14 · ${fmt(r)} · ${fmt(r)} = ${numSp(Ac)} cm². Utanför cirkeln: ${numSp(s * s)} − ${numSp(Ac)} = ${numSp(yt)} cm².`,
        wrongs:[[Ac, 'Det är cirkelns area. Hur stor är ytan som blir kvar av kvadraten?'],[s * s, 'Det är hela kvadratens area. Vilken del ska dras bort?'],[21.5, 'Det är andelen i procent. Frågan gäller ytan i cm². Hur många cm² är det?']] }); }
    return numQ({ instr:'Använd π ≈ 3,14. Du får avrunda till en decimal. Skriv svaret i procent, bara talet.', prompt:`En cirkel ligger inuti en kvadrat och nuddar alla fyra sidorna. Kvadratens sida är ${s} cm. Hur många procent av kvadraten täcker cirkeln?`, answer:78.5, figure:kvadratCirkelFig(s),
      hints:['Hur lång är cirkelns radie när cirkeln precis får plats i kvadraten?', `Radien är ${s} : 2 = ${fmt(r)} cm. Räkna cirkelns area och kvadratens area, och sedan cirkeln : kvadraten.`],
      solution:`Cirkeln: 3,14 · ${fmt(r)} · ${fmt(r)} = ${numSp(Ac)} cm². Kvadraten: ${s} · ${s} = ${numSp(s * s)} cm². ${numSp(Ac)} : ${numSp(s * s)} = 0,785 = 78,5 %. Det blir samma för alla kvadrater, eftersom kvoten alltid blir 3,14 : 4.`,
      wrongs:[[314, 'Cirkeln kan inte täcka mer än hela kvadraten. Har du räknat med sidan som radie?'],[21.5, 'Det är delen utanför cirkeln. Hur stor del täcker cirkeln?'],[0.785, 'Det är andelen i decimalform. Hur många procent är det?']] }); },
  fordubbla(){ const area = Math.random() < 0.5, k = pick([2,3]), ord = k === 2 ? 'dubbelt' : 'tre gånger', ans = area ? k * k : k;
    const ex = area ? `Med r = 1 blir A = 3,14 · 1 · 1 = 3,14. Med r = ${k} blir A = 3,14 · ${k} · ${k} = ${fmt(pi(k * k))}. Det är ${k * k} gånger så mycket, eftersom radien står två gånger i formeln.`
      : `Med r = 1 är d = 2 och O = 3,14 · 2 = 6,28. Med r = ${k} är d = ${2 * k} och O = ${fmt(pi(2 * k))}. Det är ${k} gånger så mycket.`;
    const opt = [k, k * k, k === 2 ? 8 : 6].map(n => `${n} gånger så ${area ? 'stor' : 'lång'}`);
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`Radien i en cirkel blir ${ord} så lång. Hur förändras ${area ? 'arean' : 'omkretsen'}?`, options:opt, answer:opt[area ? 1 : 0],
      hints:[`Pröva med en cirkel som har radien 1 och en som har radien ${k}. Vad blir ${area ? 'arean' : 'omkretsen'} i båda?`, area ? 'I A = π · r · r står radien två gånger. Vad händer då när radien blir större?' : 'I O = π · d står diametern en gång. Vad händer med diametern när radien blir större?'],
      solution:ex,
      diagnose: () => 'Räkna med två olika radier och jämför svaren. Hur många gånger så stort blev det?' }); },
  okning(){ const d = rnd(10,60), k = rnd(2,10), ans = pi(k);
    return numQ({ instr:PI_INSTR, prompt:`Ett snöre ligger precis runt en cirkel med diametern ${d} cm. Diametern ökar med ${k} cm. Hur mycket längre måste snöret bli, i cm?`, answer:ans,
      hints:['Snöret är lika långt som omkretsen. Hur mycket längre blir omkretsen när diametern ökar?', `Ny omkrets: 3,14 · (${d} + ${k}) = 3,14 · ${d} + 3,14 · ${k}. Vilken del är ny?`],
      solution:`3,14 · ${d + k} − 3,14 · ${d} = 3,14 · ${k} = ${fmt(ans)} cm. Snöret blir lika mycket längre, hur stor cirkeln än är från början.`,
      wrongs:[[k, 'Omkretsen ökar mer än diametern. Hur mycket längre blir π · d?'],[pi(d + k), 'Det är hela den nya omkretsen. Hur mycket längre är den än den gamla?']] }); }
};

omrade({
  arskurs:7, amne:'matematik', omrade:'geometri', namn:'Geometri',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak7-vinkelsumma', spar:1, uppgift:V.tredje },
    { del:'matematik-ak7-cirkeln', spar:1, uppgift:C.omkretsD },
    { del:'matematik-ak7-vinkelsumma', spar:2, uppgift:V.basvinkel },
    { del:'matematik-ak7-cirkeln', spar:2, uppgift:C.areaD },
    { del:'matematik-ak7-vinkelsumma', spar:3, uppgift:V.nHorn },
    { del:'matematik-ak7-cirkeln', spar:3, uppgift:C.baklanges }
  ],
  delar:{
    'matematik-ak7-vinkelsumma':{
      titel:'Vinkelsumman i en triangel',
      forklaring:[
        'En [[vinkel]] mäts i grader (°), till exempel med en [[gradskiva]]. Alla vinklarna i en figur tillsammans kallas [[vinkelsumma]].',
        'Vinklarna i en triangel blir alltid 180° tillsammans. Om du river av de tre hörnen och lägger dem i rad bildar de en [[rak vinkel]].',
        'Vet du två vinklar kan du räkna ut den tredje: 180° minus de två andra. I en [[likbent]] triangel är de två basvinklarna lika stora.',
        'En [[fyrhörning]] kan delas i två trianglar med en [[diagonal]]. Därför är vinkelsumman i en fyrhörning 2 · 180° = 360°.',
        '[[Parallella]] linjer möts aldrig. När en sned linje korsar två parallella linjer bildas vinklar som är lika stora. Titta efter bokstaven Z: vinklarna i Z:ets två hörn är lika stora.'
      ],
      exempel:{ titel:'Exempel: vinklarna är 72° och 33°', steg:['Vinkelsumman i en triangel är 180°.','72° + 33° = 105°.','180° − 105° = 75°.','Den tredje vinkeln är 75°. Kontroll: 72° + 33° + 75° = 180°.'] },
      ord:{
        'vinkel':'Hörnet mellan två sidor. Den mäts i grader (°).',
        'gradskiva':'Verktyget du mäter vinklar med.',
        'vinkelsumma':'Alla vinklarna i en figur tillsammans.',
        'rak vinkel':'En vinkel som är en rak linje. Den är 180°.',
        'likbent':'En triangel med två lika långa sidor. Vinklarna vid basen är lika stora.',
        'fyrhörning':'En figur med fyra sidor och fyra hörn.',
        'diagonal':'En sträcka mellan två hörn som inte ligger bredvid varandra.',
        'parallella':'Linjer som aldrig möts, till exempel de två långsidorna på en linjal.'
      },
      antal:8,
      spar:{
        1:[V.tredje, V.ratvinklig, V.vilkaVinklar, V.tvaLika, V.zVinkel],
        2:[V.basvinkel, V.toppvinkel, V.fyrhorning, V.kanFinnas, V.zBredvid],
        3:[V.nHorn, V.parallell, () => V.forhallande(true), () => V.forhallande(false), V.yttervinkel]
      },
      skriv:{
        uppgift:'Förklara varför en triangel inte kan ha två räta vinklar. Använd vinkelsumman i din förklaring.',
        checklista:['Har du skrivit hur stor en rät vinkel är?','Har du skrivit vad vinkelsumman i en triangel är?','Har du räknat och visat vad som blir kvar till den tredje vinkeln?','Har du skrivit hela meningar?'],
        exempel:'Du kan börja så här: ”En rät vinkel är 90°. Om en triangel hade två räta vinklar …”',
        modell:{
          1:'En rät vinkel är 90°. Två räta vinklar blir 90° + 90° = 180°. Vinklarna i en triangel är 180° tillsammans. Då blir det 0° kvar till den tredje vinkeln, och det går inte.',
          2:'Vinkelsumman i en triangel är alltid 180°. En rät vinkel är 90°, så två räta vinklar är redan 180° tillsammans. Då finns det inget kvar till den tredje vinkeln. Därför kan en triangel ha högst en rät vinkel.',
          3:'Vinkelsumman i en triangel är 180°. Två räta vinklar tar redan upp alla 180°, så den tredje vinkeln skulle bli 0°. Då möts aldrig de två sidorna, eftersom de står rakt upp från samma sida och blir parallella. Det blir ingen triangel. Av samma skäl kan en triangel inte ha två trubbiga vinklar.'
        }
      }
    },
    'matematik-ak7-cirkeln':{
      titel:'Cirkelns omkrets och area',
      forklaring:[
        'En [[cirkel]] har en [[mittpunkt]]. [[Diametern]] (d) är sträckan rakt över cirkeln genom mittpunkten. [[Radien]] (r) går från mittpunkten till kanten. Diametern är två radier: d = 2 · r.',
        'I alla cirklar är [[omkretsen]] lite mer än tre gånger diametern. Talet heter [[pi]] och skrivs π. Det är ungefär 3,14. Omkretsen är O = π · d.',
        '[[Arean]] är A = π · r · r. Om du klipper cirkeln i smala bitar kan du lägga dem så att de bildar nästan en rektangel som är π · r lång och r hög.'
      ],
      exempel:{ titel:'Exempel: en cirkel med diametern 10 cm', steg:['Omkretsen: O = 3,14 · 10 = 31,4 cm.','Radien är hälften av diametern: 10 : 2 = 5 cm.','Arean: A = 3,14 · 5 · 5 = 3,14 · 25 = 78,5 cm².'] },
      ord:{
        'cirkel':'En rund figur där alla punkter på kanten är lika långt från mitten.',
        'mittpunkt':'Punkten i mitten av cirkeln.',
        'diametern':'Sträckan rakt över cirkeln genom mittpunkten. Den skrivs d.',
        'radien':'Sträckan från mittpunkten till kanten. Den skrivs r.',
        'omkretsen':'Sträckan runt figuren. Den skrivs O.',
        'pi':'Omkretsen delat med diametern. Det är samma tal för alla cirklar, ungefär 3,14. Det skrivs π.',
        'arean':'Hur stor ytan inuti är, till exempel i cm². Den skrivs A.'
      },
      antal:8,
      spar:{
        1:[C.omkretsD, C.omkretsR, C.areaR, C.radieDiameter],
        2:[C.areaD, C.cykelhjul, C.rundYta, C.vilketMatt],
        3:[C.baklanges, C.cirkelIKvadrat, C.fordubbla, C.okning]
      }
    }
  }
});

})();
/* === SLUT: geometri === */

/* === OMRÅDE: sannolikhet-och-statistik === */
/* === OMRÅDE: sannolikhet-och-statistik (matematik åk 7) === */
/* Delat skrivs med : som i Lektionsguidens lektioner för åk 7–9. Bråk skrivs med / (till exempel 2/3). */
(function(){

/* ---------- Hjälpfunktioner ---------- */
const BRAK_INSTR = 'Skriv sannolikheten som ett bråk, till exempel 1/4. Förkorta så långt det går.';
const NAMN = ['Amira','Elias','Noah','Sara','Liam','Hiba','Omar','Maja','Leo','Nora','Sami','Mira','Adam','Lea'];
const st = (n, en, fler) => `${n} ${n === 1 ? en : fler}`;
const sum = a => a.reduce((x, y) => x + y, 0);
const distinct = (n, lo, hi) => { let a; do { a = Array.from({ length:n }, () => rnd(lo, hi)); } while (new Set(a).size < n); return a; };
const sortera = a => a.slice().sort((x, y) => x - y);
const r1 = v => Math.round(v * 10) / 10;
/* Förkortat bråk som svar och som text */
const fr = (n, d) => { const g = gcd(n, d); return { n:n / g, d:d / g }; };
const fs = (n, d) => fracStr(n, d);
/* "= 2/8 = 1/4" bara när det går att förkorta */
const forkorta = (n, d) => gcd(n, d) > 1 ? ` = ${fs(n, d)}` : '';
const proc = (n, d) => Math.round(100 * n / d);
/* Sannolikheter för grått på en snurra: [gynnsamma, alla] */
const SNURROR = [[1,2],[1,3],[2,3],[1,4],[3,4],[1,5],[2,5],[1,6],[5,6]];
const snurraText = ([k, n]) => `En snurra har ${n} lika stora delar. ${k === 1 ? 'En' : k} av dem är ${k === 1 ? 'grå' : 'grå'}.`;
const FARG = { 'röd':['röd','röda'], 'blå':['blå','blå'] };
const kulor = (n, f) => `${n} ${n === 1 ? FARG[f][0] : FARG[f][1]} ${n === 1 ? 'kula' : 'kulor'}`;

/* Träddiagram i två steg. A och B: namnen på utfallen. p1: [P(A), P(B)]. p2: [[P(A|A), P(B|A)], [P(A|B), P(B|B)]]. Tom text = tom gren. */
function tradFig(A, B, p1, p2, label){
  const R = [20, 100], N = [[118, 50], [118, 150]], L = [[[228, 25], [228, 75]], [[228, 125], [228, 175]]];
  const ln = (p, q) => `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="currentColor" stroke-width="2"/>`;
  const tx = (x, y, s, size=13) => `<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${size}px">${s}</text>`;
  const namn = [A, B];
  let t = `<circle cx="${R[0]}" cy="${R[1]}" r="3.5" fill="currentColor"/>`;
  N.forEach((n, i) => {
    t += ln(R, [n[0] - 10, n[1]]) + tx(n[0], n[1] + 5, namn[i], 14);
    if (p1[i]) t += tx((R[0] + n[0]) / 2 - 4, (R[1] + n[1]) / 2 + (i ? 16 : -6), p1[i], 12);
    L[i].forEach((l, j) => {
      t += ln([n[0] + 10, n[1]], [l[0] - 10, l[1]]) + tx(l[0], l[1] + 5, namn[j], 14) + tx(l[0] + 42, l[1] + 5, namn[i] + namn[j], 12);
      if (p2[i][j]) t += tx((n[0] + l[0]) / 2, (n[1] + l[1]) / 2 + (j ? 15 : -5), p2[i][j], 12);
    });
  });
  return `<svg viewBox="0 0 300 200" role="img" aria-label="${label}">${t}</svg>`;
}
const nm = x => (x.match(/\((.*)\)/) || [, x])[1];
const tradBeskr = (A, B, p1, p2) => `Ett träddiagram i två steg. Från starten går en gren till ${A}${p1[0] ? ` med sannolikheten ${p1[0]}` : ''} och en gren till ${B}${p1[1] ? ` med sannolikheten ${p1[1]}` : ''}. Från varje sådan gren går nya grenar till ${A}${p2[0][0] ? ` (${p2[0][0]})` : ''} och ${B}${p2[0][1] ? ` (${p2[0][1]})` : ''}. Utfallen är ${nm(A)}–${nm(A)}, ${nm(A)}–${nm(B)}, ${nm(B)}–${nm(A)} och ${nm(B)}–${nm(B)}.`;

/* ---------- Del 1: Vilket mått passar? (matematik-ak7-lagesmatt) ---------- */
const SITUATIONER = [
  ['vilken frukt som är populärast i matsalen', 'Typvärdet', 'Frukter är inga tal, så det går inte att räkna medelvärde eller median. Typvärdet, det vanligaste värdet, går att hitta.'],
  ['vilken skostorlek en affär ska beställa flest par av', 'Typvärdet', 'Affären vill veta vilken storlek flest kunder har. Det är det vanligaste värdet, typvärdet.'],
  ['en vanlig tid för en löprunda, när en av rundorna tog 90 minuter för att löparen sprang vilse', 'Medianen', 'Rundan på 90 minuter är ett extremvärde. Det drar upp medelvärdet, men medianen påverkas nästan inte.'],
  ['ett vanligt pris för ett hus på en gata där ett av husen kostar mycket mer än alla andra', 'Medianen', 'Det dyra huset är ett extremvärde. Det drar upp medelvärdet, men medianen påverkas nästan inte.'],
  ['hur många sidor böckerna på en hylla har i genomsnitt, för att räkna ut hur många sidor hela hyllan har', 'Medelvärdet', 'Medelvärdet gånger antalet böcker blir alla sidor tillsammans. Därför passar medelvärdet.'],
  ['hur mycket regn som föll per dag under en månad, om du vill räkna ut hur mycket regn som föll under hela månaden', 'Medelvärdet', 'Medelvärdet gånger antalet dagar blir allt regn tillsammans. Därför passar medelvärdet.']
];

const L = {
  /* Spår 1 */
  /* Från gamla Elevguiden (STAT7.g1) */
  medel(){ const n = pick([3,4,5]), m = rnd(4,15); let arr;
    for (;;) { arr = []; for (let i = 0; i < n - 1; i++) arr.push(Math.max(0, m + rnd(-4,4))); const last = n * m - sum(arr); if (last >= Math.max(0, m - 6) && last <= m + 6) { arr.push(last); break; } }
    arr = shuffle(arr);
    return numQ({ prompt:`Här är ${n} elevers poäng på ett test: ${andList(arr)}. Vad är medelvärdet?`, answer:m,
      hints:['Medelvärdet räknar du ut i två steg. Vad gör du först med alla talen?', `Summan är ${n * m}. Dela den med antalet tal, ${n}.`],
      solution:`(${arr.join(' + ')}) : ${n} = ${n * m} : ${n} = ${m}`,
      wrongs:[[n * m, 'Det där är summan. Vad ska summan delas med?']] }); },
  /* Från gamla Elevguiden (STAT7.g2) */
  typ(){ const mode = rnd(2,15), others = shuffle([...Array(20).keys()].map(i => i + 1).filter(v => v !== mode)).slice(0, 4), arr = shuffle([mode, mode, ...others]);
    return numQ({ prompt:`Så här många minuter tog det för sex elever att gå till skolan: ${andList(arr)}. Vad är typvärdet?`, answer:mode,
      hints:['Vilket värde finns flest gånger?', 'Leta efter ett tal som finns mer än en gång.'],
      solution:`${mode} finns två gånger. Alla andra tal finns bara en gång. Typvärdet är ${mode}.`,
      wrongs:[[Math.max(...arr), 'Typvärdet är inte det största talet. Vilket tal finns flest gånger?']] }); },
  /* Från gamla Elevguiden (STAT7.g3) */
  median(){ const n = pick([5,7]), arr = shuffle(distinct(n, 1, 30)), s = sortera(arr), ans = s[(n - 1) / 2], mid = arr[(n - 1) / 2];
    return numQ({ prompt:`Här är resultaten från ett test: ${andList(arr)}. Vad är medianen?`, answer:ans,
      hints:['Medianen är talet i mitten. Vad måste du göra med talen innan du letar efter mitten?', `I storleksordning: ${s.join(', ')}. Vilket tal står i mitten?`],
      solution:`I storleksordning: ${s.join(', ')}. Talet i mitten är ${ans}.`,
      wrongs: mid !== ans ? [[mid, 'Du tog talet i mitten innan talen var sorterade. Hur ser listan ut från minst till störst?']] : [] }); },
  valjSituation(){ const [s, ratt, losn] = pick(SITUATIONER);
    return choiceQ({ instr:'Välj det mått som passar bäst.', prompt:`Vilket lägesmått passar bäst för att beskriva ${s}?`, options:['Medelvärdet','Medianen','Typvärdet'], answer:ratt,
      hints:['Är värdena tal? Finns det ett värde som ligger långt från de andra?', 'Typvärdet passar när man vill veta det vanligaste. Medianen passar när det finns extremvärden. Medelvärdet passar när man vill kunna räkna ut summan.'],
      solution:losn,
      diagnose: () => 'Tänk på vad måttet ska användas till. Vill man veta det vanligaste, mitten eller ett genomsnitt?' }); },

  /* Spår 2 */
  /* Från gamla Elevguiden (STAT7.f1) */
  medianJamn(){ const arr = shuffle(distinct(6, 1, 40)), s = sortera(arr), ans = (s[2] + s[3]) / 2;
    const w = [[s[2], 'Det finns två tal i mitten när antalet är jämnt. Vad ligger mitt emellan dem?'],[s[3], 'Det finns två tal i mitten när antalet är jämnt. Vad ligger mitt emellan dem?']];
    if (!near((arr[2] + arr[3]) / 2, ans)) w.push([(arr[2] + arr[3]) / 2, 'Har du sorterat talen innan du letade efter mitten?']);
    return numQ({ instr:'Skriv svaret som ett tal. Det kan bli ett decimaltal.', prompt:`Sex kompisar räknade hur många sms de skickade under en dag: ${andList(arr)}. Vad är medianen?`, answer:ans,
      hints:['Hur många tal står i mitten när antalet tal är jämnt?', `I ordning: ${s.join(', ')}. De två talen i mitten är ${s[2]} och ${s[3]}. Vad ligger mitt emellan dem?`],
      solution:`I ordning: ${s.join(', ')}. (${s[2]} + ${s[3]}) : 2 = ${fmt(ans)}`,
      wrongs:w }); },
  utanExtrem(){ let arr; do { arr = Array.from({ length:5 }, () => rnd(0,8)); } while (sum(arr) % 5 !== 0 || sum(arr) === 0);
    const E = rnd(25,40), alla = shuffle([...arr, E]), ans = sum(arr) / 5, med6 = sum(alla) / 6;
    const s6 = sortera(alla), s5 = sortera(arr), median6 = (s6[2] + s6[3]) / 2, median5 = s5[2];
    return numQ({ instr:'Skriv svaret som ett tal.', prompt:`Ett tåg var så här många minuter försenat under sex dagar: ${andList(alla)}. Vad blir medelvärdet om du tar bort extremvärdet?`, answer:ans,
      hints:['Vilket värde ligger långt från de andra?', `Extremvärdet är ${E}. Lägg ihop de fem andra värdena och dela med 5.`],
      solution:`Utan ${E}: (${arr.join(' + ')}) : 5 = ${sum(arr)} : 5 = ${fmt(ans)}. Med ${E} är medelvärdet ungefär ${fmt(r1(med6))}. ${near(median6, median5) ? `Medianen ändras inte alls (${fmt(median5)}).` : `Medianen ändras bara från ${fmt(median6)} till ${fmt(median5)}.`} Ett extremvärde påverkar medelvärdet mycket men medianen lite.`,
      wrongs:[[r1(med6), 'Det är medelvärdet med extremvärdet. Vad blir det utan det?'],[sum(arr), 'Det är summan. Vad ska den delas med?'],[sum(arr) / 6, 'Utan extremvärdet finns det fem värden kvar. Vad ska summan delas med?']] }); },
  /* Från gamla Elevguiden (STAT7.u2), med nya exempel */
  basta(){ const fall = pick(['median', 'medel', 'typ']);
    if (fall === 'medel') { let vals, med; do { vals = distinct(5, 1, 9); med = sortera(vals)[2]; } while (sum(vals) % 5 !== 0 || med === sum(vals) / 5);
      const mean = sum(vals) / 5;
      return choiceQ({ instr:'Välj det mått som passar bäst.', prompt:`Fem kompisar plockade blåbär. De fick ${andList(vals)} liter. Nu ska de dela lika på alla blåbär. Vilket mått visar hur många liter var och en får?`,
        options:['Medianen','Medelvärdet','Typvärdet'], answer:'Medelvärdet',
        hints:['Vad gör du med alla värden när något ska delas lika?', 'Medelvärdet räknar du ut genom att lägga ihop allt och dela lika på antalet. Det är just det kompisarna gör.'],
        solution:`Medelvärdet: (${vals.join(' + ')}) : 5 = ${sum(vals)} : 5 = ${mean} liter. Så mycket får var och en när allt delas lika. Medianen är ${med} liter, men den visar bara värdet i mitten. Typvärde finns inte, eftersom alla värden är olika.`,
        diagnose: raw => raw === 'Medianen' ? `Medianen är ${med} liter. Räcker blåbären till att alla får ${med} liter?` : raw === 'Typvärdet' ? 'Finns det något värde som förekommer mer än en gång?' : null }); }
    if (fall === 'typ') { const upp = Math.random() < 0.5, m = upp ? rnd(35, 39) : rnd(40, 44), andra = shuffle([1,2,3,4,5]).slice(0, 4).map(d => upp ? m + d : m - d), vals = [m, m, m, ...andra];
      const med = sortera(vals)[3], mean = sum(vals) / 7;
      return choiceQ({ instr:'Välj det mått som passar bäst.', prompt:`En skoaffär sålde sju par skor en förmiddag. Storlekarna var ${andList(shuffle(vals))}. Affären ska beställa nya skor. Vilket mått visar vilken storlek affären ska beställa flest par av?`,
        options:['Medianen','Medelvärdet','Typvärdet'], answer:'Typvärdet',
        hints:['Vill affären veta mitten, ett genomsnitt eller det vanligaste?', 'Typvärdet är det värde som finns flest gånger. Vilken storlek såldes oftast?'],
        solution:`Storlek ${m} såldes tre gånger, oftare än alla andra. Det är typvärdet, och den storleken behöver affären flest av. Medianen är ${med} och medelvärdet ${near(mean, r1(mean)) ? 'är' : 'är ungefär'} ${fmt(r1(mean))}. De visar inte vilken storlek som är vanligast.`,
        diagnose: raw => raw === 'Medianen' ? `Medianen är ${med}. Är det den storlek som såldes flest gånger?` : raw === 'Medelvärdet' ? `Medelvärdet blir ${fmt(r1(mean))}. Finns det skor i den storleken, och är den vanligast?` : null }); }
    let vals, enh, fraga, intro;
    if (Math.random() < 0.5) { const b = rnd(18,26) * 100000, X = rnd(10,16) * 1000000; vals = [b, b + 200000, b + 300000, b + 500000, X]; enh = 'kr'; intro = 'Fem hus på samma gata såldes för'; fraga = 'vad ett vanligt hus på gatan kostar'; }
    else { const t = rnd(24,35), namn = pick(NAMN); vals = [t - 2, t, t + 1, t + 3, t + rnd(40,60)]; enh = 'minuter'; intro = `${namn} sprang samma runda fem gånger. En gång sprang ${namn} vilse. Tiderna var`; fraga = `hur lång tid en vanlig runda tar för ${namn}`; }
    const s = sortera(vals), med = s[2], mean = Math.round(sum(vals) / 5 * 100) / 100;
    return choiceQ({ instr:'Välj det mått som passar bäst.', prompt:`${intro} ${andList(shuffle(vals).map(numSp))} ${enh}. Vilket mått beskriver bäst ${fraga}?`,
      options:['Medianen','Medelvärdet','Typvärdet'], answer:'Medianen',
      hints:['Ett av värdena är mycket större än de andra. Hur påverkar det medelvärdet?', 'Medelvärdet dras upp av det stora värdet. Medianen bryr sig bara om värdet i mitten.'],
      solution:`Medianen är ${numSp(med)} ${enh}. Medelvärdet blir ${numSp(mean)} ${enh}, eftersom ett värde är så stort. Det är mer än nästan alla värden och beskriver inget vanligt värde. Typvärde finns inte, eftersom alla värden är olika.`,
      diagnose: raw => raw === 'Medelvärdet' ? `Medelvärdet blir ${numSp(mean)} ${enh}. Är det vanligt, när nästan alla värden är mindre?` : raw === 'Typvärdet' ? 'Finns det något värde som förekommer mer än en gång?' : null }); },
  /* Från gamla Elevguiden (STAT7.f3) */
  medeltemp(){ const arr = Array.from({ length:4 }, () => rnd(6,22)), s = sum(arr), ans = s / 4;
    return numQ({ instr:'Skriv svaret som ett tal. Det kan bli ett decimaltal.', prompt:`Temperaturen klockan tolv under fyra dagar var ${andList(arr)} °C. Vad var medeltemperaturen?`, answer:ans,
      hints:['Vad gör du först med alla temperaturerna?', `Summan är ${s}. Dela med antalet dagar, 4.`],
      solution:`(${arr.join(' + ')}) : 4 = ${s} : 4 = ${fmt(ans)} °C`,
      wrongs:[[s, 'Det där är summan. Vad ska den delas med?'],[s / 3, 'Hur många dagar var det? Dela med det antalet.']] }); },

  /* Spår 3 */
  /* Från gamla Elevguiden (STAT7.u1) */
  saknas(){ const n = pick([4,5]), m = rnd(6,15); let arr, last;
    do { arr = Array.from({ length:n - 1 }, () => rnd(m - 5, m + 5)); last = n * m - sum(arr); } while (last < 1 || last > m + 10);
    return numQ({ prompt:`Medelvärdet av ${n} tal är ${m}. ${n === 4 ? 'Tre' : 'Fyra'} av talen är ${andList(arr)}. Vilket är det ${n === 4 ? 'fjärde' : 'femte'} talet?`, answer:last,
      hints:[`Om medelvärdet är ${m} och det finns ${n} tal, vad måste summan av alla talen vara?`, `Summan ska vara ${n} · ${m} = ${n * m}. De tal du vet är tillsammans ${sum(arr)}.`],
      solution:`Summan ska vara ${n} · ${m} = ${n * m}. De tal du vet: ${arr.join(' + ')} = ${sum(arr)}. ${n * m} − ${sum(arr)} = ${last}. Kontroll: ${arr.join(' + ')} + ${last} = ${n * m} och ${n * m} : ${n} = ${m}.`,
      wrongs:[[m, 'Det sista talet behöver inte vara lika med medelvärdet. Vad måste summan vara?'],[n * m, 'Det där är summan av alla talen. Vilka tal vet du redan?']] }); },
  /* Från gamla Elevguiden (STAT7.u3) */
  nyttProv(){ const n = rnd(3,5), m1 = rnd(10,18), m2 = m1 + rnd(1,3), ans = (n + 1) * m2 - n * m1, namn = pick(NAMN);
    return numQ({ instr:'Skriv svaret i poäng, bara talet.', prompt:`${namn} har skrivit ${n} prov och har medelvärdet ${m1} poäng. Efter ett prov till är medelvärdet ${m2} poäng. Hur många poäng fick ${namn} på det senaste provet?`, answer:ans,
      hints:[`Vad är summan av poängen på de första ${n} proven?`, `Först: ${n} · ${m1} = ${n * m1} poäng. Efter ${n + 1} prov: ${n + 1} · ${m2} = ${(n + 1) * m2} poäng.`],
      solution:`${n} · ${m1} = ${n * m1}. ${n + 1} · ${m2} = ${(n + 1) * m2}. ${(n + 1) * m2} − ${n * m1} = ${ans} poäng.`,
      wrongs:[[m2, `Om det nya provet bara gav ${m2} poäng, skulle medelvärdet då kunna öka så mycket?`],[2 * m2 - m1, 'Ett prov påverkar medelvärdet mindre när det finns flera prov. Vad blir summorna före och efter?']] }); },
  jamforSpelare(){ const [N1, N2] = shuffle(NAMN).slice(0, 2); let a, A, B;
    do { a = rnd(10,13); A = shuffle([a - 2, a - 1, a, a, a, a + 1, a + 2]); B = shuffle([...distinct(5, 2, 8), rnd(28,36), rnd(28,36)]); } while (sum(B) / 7 <= a + 1);
    const medB = sortera(B)[3], meanB = r1(sum(B) / 7);
    const ratt = `${N2} har högst medelvärde, men ${N1} har högst median.`;
    return choiceQ({ instr:'Välj det påstående som stämmer.', prompt:`Poäng i sju matcher. ${N1}: ${A.join(', ')}. ${N2}: ${B.join(', ')}. Vilket påstående stämmer?`,
      options:[ratt, `${N1} har högst medelvärde, men ${N2} har högst median.`, `${N2} har högst både medelvärde och median.`], answer:ratt,
      hints:['Räkna medelvärde och median för båda. Vem har två matcher som sticker ut?', `${N1}: summan är ${sum(A)}, och mittvärdet i ordning är ${a}. ${N2}: summan är ${sum(B)}. Sortera ${N2}s poäng och hitta det fjärde talet.`],
      solution:`${N1}: medelvärde ${sum(A)} : 7 = ${a} och median ${a}. ${N2}: medelvärde ${sum(B)} : 7 ≈ ${fmt(meanB)} och median ${medB}. ${N2} har högst medelvärde tack vare två stora matcher, men ${N1} har högst median och gör jämnare matcher.`,
      diagnose: () => 'Räkna båda måtten för båda spelarna. Säger måtten samma sak?' }); },
  medianMal(){ let d; do { d = sortera(distinct(5, 2, 30)); } while (d[3] - d[2] < 4);
    const c = d[2], k = rnd(1, Math.ceil((d[3] - c) / 2) - 1), M = c + k, ans = c + 2 * k;
    return numQ({ prompt:`Datan är ${d.join(', ')}. Vilket sjätte tal ska du lägga till för att medianen ska bli ${M}?`, answer:ans,
      hints:['Med sex tal är medianen mitt emellan de två talen i mitten. Vilket av talen du redan har kommer att stå i mitten?', `${c} och det nya talet ska stå i mitten. (${c} + det nya talet) : 2 = ${M}, så de två talen ska tillsammans bli ${2 * M}.`],
      solution:`De två talen i mitten ska bli ${c} och det nya talet. ${2 * M} − ${c} = ${ans}. Kontroll: ${sortera([...d, ans]).join(', ')}. (${c} + ${ans}) : 2 = ${M}.`,
      wrongs:[[M, `Om du lägger till ${M}, vilka två tal står då i mitten? Vad blir medianen?`]] }); }
};

/* ---------- Del 2: Sannolikhet i flera steg (matematik-ak7-tradiagram) ---------- */
const T = {
  /* Spår 1 */
  snurraTva(){ const [k, n] = pick(SNURROR), v = n - k, p1 = [`${k}/${n}`, `${v}/${n}`];
    return fracQ({ instr:BRAK_INSTR, prompt:`${snurraText([k, n])} Du snurrar två gånger. Hur stor är sannolikheten att det blir grått båda gångerna?`, answer:fr(k * k, n * n),
      figure:tradFig('G', 'V', p1, [p1, p1], tradBeskr('G (grå)', 'V (vit)', p1, [p1, p1])),
      hints:['Vilken väg i trädet ger grått båda gångerna? Vad står på grenarna längs den vägen?', `Vägen GG har ${k}/${n} på båda grenarna. Multiplicera: ${k}/${n} · ${k}/${n}.`],
      solution:`P(GG) = ${k}/${n} · ${k}/${n} = ${k * k}/${n * n}${forkorta(k * k, n * n)}` }); },
  tarningTva(){ const [ev, gg] = pick([['en sexa',1],['ett jämnt tal',3],['en etta eller en tvåa',2],['ett tal större än 4',2],['en femma',1],['ett tal mindre än 5',4]]), e = fr(gg, 6);
    return fracQ({ instr:BRAK_INSTR, prompt:`Du slår en tärning två gånger. Hur stor är sannolikheten att det blir ${ev} båda gångerna?`, answer:fr(e.n * e.n, e.d * e.d),
      hints:[`Hur stor är sannolikheten att få ${ev} på ett slag?`, `På ett slag är sannolikheten ${gg}/6${forkorta(gg, 6)}. Längs vägen i trädet multiplicerar du: ${fs(gg, 6)} · ${fs(gg, 6)}.`],
      solution:`Ett slag: ${gg}/6${forkorta(gg, 6)}. Två slag: ${fs(gg, 6)} · ${fs(gg, 6)} = ${e.n * e.n}/${e.d * e.d}.` }); },
  antalVagar(){ const steg = shuffle([['kastar', 'ett mynt', 2, 'myntet'], ['slår', 'en tärning', 6, 'tärningen'], ['snurrar', 'en snurra med 3 lika stora delar', 3, 'snurran'], ['snurrar', 'en snurra med 4 lika stora delar', 4, 'snurran']]).slice(0, 2);
    const [s1, s2] = steg.map(([v, o, n, b]) => [`${v} ${o}`, n, b, v, o]), ans = s1[1] * s2[1];
    return numQ({ prompt:`Du ${s1[0]} och ${s2[3]} sedan ${s2[4]}. Du ritar ett träddiagram. Hur många vägar, alltså utfall, får trädet?`, answer:ans,
      hints:[`Hur många grenar har det första steget, och hur många grenar går ut från var och en av dem?`, `Första steget har ${s1[1]} grenar. Från varje sådan gren går ${s2[1]} nya grenar, en för varje utfall för ${s2[2]}.`],
      solution:`${s1[1]} grenar i första steget och ${s2[1]} från varje: ${s1[1]} · ${s2[1]} = ${ans} vägar.`,
      wrongs:[[s1[1] + s2[1], `Du lade ihop. Hur många nya grenar går ut från varje gren i första steget?`]] }); },
  enAvVarje(){ const [k, n] = pick(SNURROR), v = n - k, p1 = [`${k}/${n}`, `${v}/${n}`], en = k * v, ans = fr(2 * en, n * n);
    return fracQ({ instr:BRAK_INSTR, prompt:`${snurraText([k, n])} Du snurrar två gånger. Hur stor är sannolikheten att det blir en grå och en vit, i vilken ordning som helst?`, answer:ans,
      figure:tradFig('G', 'V', p1, [p1, p1], tradBeskr('G (grå)', 'V (vit)', p1, [p1, p1])),
      hints:['Vilka vägar i trädet ger en grå och en vit? Det är fler än en.', `Vägarna GV och VG. Båda blir ${k}/${n} · ${v}/${n} = ${en}/${n * n}. Lägg ihop dem.`],
      solution:`GV: ${k}/${n} · ${v}/${n} = ${en}/${n * n}. VG: ${v}/${n} · ${k}/${n} = ${en}/${n * n}. Tillsammans: ${en}/${n * n} + ${en}/${n * n} = ${2 * en}/${n * n}${forkorta(2 * en, n * n)}.` }); },

  /* Spår 2 */
  paseMed(){ let r, b; do { r = rnd(1,5); b = rnd(1,5); } while (r + b < 3); const t = r + b, f = pick(['röd','blå']), g = f === 'röd' ? r : b;
    return fracQ({ instr:BRAK_INSTR, prompt:`En påse har ${kulor(r, 'röd')} och ${kulor(b, 'blå')}. Du drar en kula, lägger tillbaka den och drar igen. Hur stor är sannolikheten att båda blir ${FARG[f][1]}?`, answer:fr(g * g, t * t),
      hints:[`Hur stor är sannolikheten att dra en ${FARG[f][0]} kula? Ändras den när kulan läggs tillbaka?`, `Varje gång är sannolikheten ${g}/${t}, eftersom kulan läggs tillbaka. Multiplicera längs vägen: ${g}/${t} · ${g}/${t}.`],
      solution:`P(${FARG[f][0]}) = ${g}/${t} varje gång. ${g}/${t} · ${g}/${t} = ${g * g}/${t * t}${forkorta(g * g, t * t)}.` }); },
  paseOlika(){ let r, b; do { r = rnd(1,5); b = rnd(1,5); } while (r + b < 3); const t = r + b, en = r * b;
    return fracQ({ instr:BRAK_INSTR, prompt:`En påse har ${kulor(r, 'röd')} och ${kulor(b, 'blå')}. Du drar en kula, lägger tillbaka den och drar igen. Hur stor är sannolikheten att du får en röd och en blå, i vilken ordning som helst?`, answer:fr(2 * en, t * t),
      hints:['Vilka vägar i trädet ger en röd och en blå? Hur många sådana vägar finns det?', `Röd sedan blå: ${r}/${t} · ${b}/${t} = ${en}/${t * t}. Blå sedan röd blir lika mycket. Lägg ihop vägarna.`],
      solution:`RB: ${r}/${t} · ${b}/${t} = ${en}/${t * t}. BR: ${b}/${t} · ${r}/${t} = ${en}/${t * t}. ${en}/${t * t} + ${en}/${t * t} = ${2 * en}/${t * t}${forkorta(2 * en, t * t)}.` }); },
  minstEn(){ const [k, n] = pick(SNURROR), v = n - k, vv = v * v;
    return fracQ({ instr:BRAK_INSTR, prompt:`${snurraText([k, n])} Du snurrar två gånger. Hur stor är sannolikheten att det blir grått minst en gång?`, answer:fr(n * n - vv, n * n),
      hints:['Vilka vägar ger minst en grå? Finns det någon väg som inte gör det?', `Bara VV ger ingen grå. P(VV) = ${v}/${n} · ${v}/${n} = ${vv}/${n * n}. Resten av vägarna ger minst en grå.`],
      solution:`P(VV) = ${v}/${n} · ${v}/${n} = ${vv}/${n * n}. P(minst en grå) = 1 − ${vv}/${n * n} = ${n * n - vv}/${n * n}${forkorta(n * n - vv, n * n)}. Du kan också lägga ihop vägarna GG, GV och VG.` }); },
  inteTredjedel(){ const namn = pick(NAMN), mynt = Math.random() < 0.5;
    const [a, b, a2, b2, sak, verb] = mynt ? ['krona', 'klave', 'kronor', 'klavar', 'ett mynt', 'kastar'] : ['grå', 'vit', 'grå', 'vita', 'en snurra med två lika stora delar, en grå och en vit,', 'snurrar'];
    const ratt = `Det finns fyra lika troliga vägar: ${a}–${a}, ${a}–${b}, ${b}–${a} och ${b}–${b}. Bara en av dem ger ${a} två gånger.`;
    return choiceQ({ instr:'Välj den förklaring som stämmer.', prompt:`Du ${verb} ${sak} två gånger. ${namn} säger: ”Det kan bli två ${a2}, två ${b2} eller en av varje. Därför är sannolikheten för två ${a2} 1/3.” Vad är fel?`,
      options:[ratt, `Inget är fel. Det finns tre utfall, så sannolikheten är 1/3.`, `Sannolikheten är 1/2, eftersom det antingen blir ${a} eller inte.`], answer:ratt,
      hints:['Rita trädet. Hur många vägar får det, och är de lika troliga?', `”En av varje” kan hända på två sätt: först ${a} och sedan ${b}, eller tvärtom.`],
      solution:`Trädet har fyra vägar och alla har sannolikheten 1/2 · 1/2 = 1/4. Två ${a2} är en väg: 1/4. En av varje är två vägar: 1/2. De tre utfallen är alltså inte lika troliga.`,
      diagnose: () => 'Rita trädet med alla grenar. Är ”en av varje” lika troligt som två ' + a2 + '?' }); },

  /* Spår 3 */
  treSteg(){ if (Math.random() < 0.5) { const [k, n] = pick([[1,2],[1,3],[2,3],[1,4]]);
      return fracQ({ instr:BRAK_INSTR, prompt:`${snurraText([k, n])} Du snurrar tre gånger. Hur stor är sannolikheten att det blir grått alla tre gångerna?`, answer:fr(k ** 3, n ** 3),
        hints:['Hur många steg har trädet? Vad står på grenarna längs vägen GGG?', `Vägen GGG har ${k}/${n} på alla tre grenarna. Multiplicera: ${k}/${n} · ${k}/${n} · ${k}/${n}.`],
        solution:`P(GGG) = ${k}/${n} · ${k}/${n} · ${k}/${n} = ${k ** 3}/${n ** 3}${forkorta(k ** 3, n ** 3)}.` }); }
    const [k, n] = pick([[1,2],[1,3],[2,3]]), v = n - k, en = k * k * v, tot = 3 * en;
    return fracQ({ instr:BRAK_INSTR, prompt:`${snurraText([k, n])} Du snurrar tre gånger. Hur stor är sannolikheten att det blir grått exakt två gånger?`, answer:fr(tot, n ** 3),
      hints:['Vilka vägar ger exakt två grå? Skriv upp dem.', `Vägarna är GGV, GVG och VGG. Var och en blir ${k}/${n} · ${k}/${n} · ${v}/${n} = ${en}/${n ** 3}.`],
      solution:`GGV, GVG och VGG har var och en sannolikheten ${en}/${n ** 3}. 3 · ${en}/${n ** 3} = ${tot}/${n ** 3}${forkorta(tot, n ** 3)}.` }); },
  utanAter(){ let r, b; do { r = rnd(2,5); b = rnd(2,5); } while (r + b < 5); const t = r + b, f = pick(['röd','blå']), g = f === 'röd' ? r : b;
    return fracQ({ instr:BRAK_INSTR, prompt:`En påse har ${kulor(r, 'röd')} och ${kulor(b, 'blå')}. Du drar två kulor, utan att lägga tillbaka den första. Hur stor är sannolikheten att båda blir ${FARG[f][1]}?`, answer:fr(g * (g - 1), t * (t - 1)),
      hints:[`När du har dragit en ${FARG[f][0]} kula, hur många kulor finns kvar, och hur många av dem är ${FARG[f][1]}?`, `Första dragningen: ${g}/${t}. Sedan finns ${t - 1} kulor kvar, och ${g - 1} av dem är ${g - 1 === 1 ? FARG[f][0] : FARG[f][1]}: ${g - 1}/${t - 1}.`],
      solution:`${g}/${t} · ${g - 1}/${t - 1} = ${g * (g - 1)}/${t * (t - 1)}${forkorta(g * (g - 1), t * (t - 1))}.` }); },
  sammaFarg(){ let r, b; do { r = rnd(2,5); b = rnd(2,5); } while (r + b < 5); const t = r + b, rr = r * (r - 1), bb = b * (b - 1), n = t * (t - 1);
    return fracQ({ instr:BRAK_INSTR, prompt:`En påse har ${kulor(r, 'röd')} och ${kulor(b, 'blå')}. Du drar två kulor, utan att lägga tillbaka den första. Hur stor är sannolikheten att båda kulorna har samma färg?`, answer:fr(rr + bb, n),
      hints:['Vilka vägar ger samma färg? Hur ändras påsen efter första dragningen?', `Två röda: ${r}/${t} · ${r - 1}/${t - 1} = ${rr}/${n}. Räkna två blå på samma sätt och lägg ihop.`],
      solution:`Två röda: ${r}/${t} · ${r - 1}/${t - 1} = ${rr}/${n}. Två blå: ${b}/${t} · ${b - 1}/${t - 1} = ${bb}/${n}. Tillsammans: ${rr + bb}/${n}${forkorta(rr + bb, n)}.` }); },
  medUtanJamfor(){ let r, b; do { r = rnd(2,5); b = rnd(2,5); } while (r + b < 5); const t = r + b, tva = Math.random() < 0.5;
    const MED = 'Mer troligt med återläggning', UTAN = 'Mer troligt utan återläggning';
    const med = tva ? [r * r, t * t] : [2 * r * b, t * t], utan = tva ? [r * (r - 1), t * (t - 1)] : [2 * r * b, t * (t - 1)], ratt = tva ? MED : UTAN;
    return choiceQ({ instr:'Välj det svar som stämmer.', prompt:`En påse har ${kulor(r, 'röd')} och ${kulor(b, 'blå')}. Du drar två kulor. Är det mer troligt att få ${tva ? 'två röda' : 'en röd och en blå'} om du lägger tillbaka den första kulan eller om du inte gör det?`,
      options:[MED, UTAN, 'Lika troligt'], answer:ratt,
      hints:[`Vad händer med andelen röda kulor i påsen om du har dragit en röd och inte lägger tillbaka den?`, `Räkna båda: med återläggning ${tva ? `${r}/${t} · ${r}/${t}` : `2 · ${r}/${t} · ${b}/${t}`}, utan återläggning ${tva ? `${r}/${t} · ${r - 1}/${t - 1}` : `2 · ${r}/${t} · ${b}/${t - 1}`}.`],
      solution:`Med återläggning: ${med[0]}/${med[1]}, ungefär ${proc(...med)} %. Utan återläggning: ${utan[0]}/${utan[1]}, ungefär ${proc(...utan)} %. ${tva ? 'Utan återläggning finns det färre röda kvar till andra dragningen, så två röda blir mindre troligt.' : 'Utan återläggning blir det relativt fler kulor av den andra färgen kvar, så en av varje blir mer troligt.'}`,
      diagnose: () => 'Räkna sannolikheten på båda sätten och jämför bråken. Vilket är störst?' }); }
};

omrade({
  arskurs:7, amne:'matematik', omrade:'sannolikhet-och-statistik', namn:'Sannolikhet och statistik',
  /* "Vad kan du redan?": korta frågor i ordning, från det första spåret till det tredje. */
  vadKanDu:[
    { del:'matematik-ak7-lagesmatt', spar:1, uppgift:L.median },
    { del:'matematik-ak7-tradiagram', spar:1, uppgift:T.tarningTva },
    { del:'matematik-ak7-lagesmatt', spar:2, uppgift:L.medianJamn },
    { del:'matematik-ak7-tradiagram', spar:2, uppgift:T.paseMed },
    { del:'matematik-ak7-lagesmatt', spar:3, uppgift:L.saknas },
    { del:'matematik-ak7-tradiagram', spar:3, uppgift:T.utanAter }
  ],
  delar:{
    'matematik-ak7-lagesmatt':{
      titel:'Vilket mått passar?',
      forklaring:[
        'Ett [[lägesmått]] är ett tal som beskriver vad som är typiskt i en samling värden. De tre vanligaste är medelvärde, median och typvärde.',
        '[[Medelvärdet]] är summan delat med antalet värden. Det använder alla värden, men ett [[extremvärde]] kan dra iväg det mycket.',
        '[[Medianen]] är värdet i mitten när värdena står i ordning. Är antalet jämnt tar du mitt emellan de två i mitten. Medianen påverkas nästan inte av extremvärden.',
        '[[Typvärdet]] är det vanligaste värdet. Det fungerar också när värdena inte är tal, till exempel färger. Välj det mått som bäst svarar på frågan, och [[motivera]] varför.'
      ],
      exempel:{ titel:'Exempel: 3, 4, 4, 5 och 34', steg:['Typvärdet är 4, eftersom 4 finns två gånger.','Medianen är 4, talet i mitten.','Medelvärdet är (3 + 4 + 4 + 5 + 34) : 5 = 50 : 5 = 10.','34 är ett extremvärde. Medianen beskriver det typiska bättre än medelvärdet, som dras upp till 10.'] },
      ord:{
        'lägesmått':'Ett tal som beskriver vad som är typiskt i datan, till exempel medelvärde, median eller typvärde.',
        'medelvärdet':'Summan av alla värden delat med antalet värden.',
        'extremvärde':'Ett värde som ligger långt från de andra.',
        'medianen':'Värdet i mitten när värdena står i ordning från minst till störst.',
        'typvärdet':'Det värde som finns flest gånger.',
        'motivera':'Säga varför, med skäl från datan.'
      },
      antal:8,
      spar:{
        1:[L.medel, L.typ, L.median, L.valjSituation],
        2:[L.medianJamn, L.utanExtrem, L.basta, L.medeltemp],
        3:[L.saknas, L.nyttProv, L.jamforSpelare, L.medianMal]
      },
      skriv:{
        uppgift:'Ett tåg var så här många minuter försenat under tio dagar: 0, 0, 0, 1, 2, 2, 3, 4, 5 och 33. Räkna ut typvärde, median och medelvärde. Skriv vilket mått som beskriver en vanlig dag bäst, och motivera.',
        checklista:['Har du räknat ut alla tre måtten?','Har du skrivit vilket mått du väljer?','Har du motiverat med något från datan, till exempel extremvärdet?','Har du skrivit hela meningar?'],
        exempel:'Du kan börja så här: ”Typvärdet är 0, medianen är … och medelvärdet är …”',
        modell:{
          1:'Typvärdet är 0. Medianen är 2. Medelvärdet är 50 : 10 = 5. Jag tycker att medianen beskriver en vanlig dag bäst, eftersom en dag med 33 minuter drar upp medelvärdet.',
          2:'Typvärdet är 0, medianen är (2 + 2) : 2 = 2 och medelvärdet är 50 : 10 = 5. Medianen beskriver en vanlig dag bäst. Dagen med 33 minuter är ett extremvärde som drar upp medelvärdet, och typvärdet 0 gäller bara tre av tio dagar.',
          3:'Typvärdet är 0, medianen 2 och medelvärdet 5 minuter. Alla tre är sanna, men de ger olika bild. Tågbolaget kan säga att tåget oftast är i tid, och resenärerna kan säga att det i medel är fem minuter sent. Medianen är mest ärlig för en vanlig dag, eftersom hälften av dagarna var två minuter eller mindre och extremvärdet 33 inte påverkar den. Utan dagen med 33 minuter skulle medelvärdet bli under 2.'
        }
      }
    },
    'matematik-ak7-tradiagram':{
      titel:'Sannolikhet i flera steg',
      forklaring:[
        '[[Sannolikhet]] är hur stor chansen är, ofta skriven som ett bråk. När ett slumpförsök sker i flera steg kan du rita ett [[träddiagram]]. Varje [[gren]] visar ett [[utfall]] och dess sannolikhet.',
        'Längs en väg i trädet [[multiplicerar]] du sannolikheterna. Ger flera vägar det du vill ha [[adderar]] du vägarna.',
        'Om du lägger tillbaka kulan i påsen är sannolikheterna lika i varje steg. Om du inte lägger tillbaka den ändras de, eftersom det finns färre kulor kvar.'
      ],
      exempel:{ titel:'Exempel: 2 röda och 1 blå kula, dra och lägg tillbaka två gånger', steg:['P(röd) = 2/3 varje gång, eftersom kulan läggs tillbaka.','Två röda: följ vägen röd–röd och multiplicera: 2/3 · 2/3 = 4/9.','En av varje: vägarna röd–blå och blå–röd blir 2/9 var. 2/9 + 2/9 = 4/9.'] },
      ord:{
        'sannolikhet':'Hur stor chansen är, ofta skrivet som bråk. P står för sannolikhet.',
        'träddiagram':'En bild med grenar som visar alla vägar i ett försök i flera steg.',
        'gren':'Ett streck i trädet. På grenen skriver man sannolikheten.',
        'utfall':'Något som kan hända i ett försök.',
        'multiplicerar':'Räknar gånger. Det gör man längs en väg i trädet.',
        'adderar':'Räknar plus. Det gör man med olika vägar som ger samma sak.'
      },
      antal:8,
      spar:{
        1:[T.snurraTva, T.tarningTva, T.antalVagar, T.enAvVarje],
        2:[T.paseMed, T.paseOlika, T.minstEn, T.inteTredjedel],
        3:[T.treSteg, T.utanAter, T.sammaFarg, T.medUtanJamfor]
      }
    }
  }
});

})();
/* === SLUT: sannolikhet-och-statistik === */

/* === OMRÅDE: samband-och-forandring === */
/* === OMRÅDE: samband-och-forandring (matematik åk 7) === */
/* Delat skrivs med : som i Lektionsguidens lektioner för åk 7–9. */
(function(){

/* ---------- Hjälpfunktioner ---------- */
const st = (n, en, fler) => `${fmt(n)} ${n === 1 ? en : fler}`;
const NAMN = ['Amira','Noah','Sara','Liam','Hiba','Omar','Maja','Leo','Nora','Adam','Lea','Mira','Yasmin','Ali'];
const namn = () => pick(NAMN);
const BARA = 'Skriv svaret som ett tal.';
/* Avrundade varianter av ett tal, så att ett vanligt fel känns igen även när eleven avrundar */
const ungef = (x, txt) => [...new Set([Math.round(x), Math.round(x*10)/10, Math.round(x*100)/100])].map(v => [v, txt]);
/* Multiplar av 20 i ett intervall där p % av talet blir ett heltal */
const valjGammalt = (lo, hi, p) => pick(Array.from({ length:Math.floor((hi - lo) / 20) + 1 }, (_, i) => lo + 20*i).filter(a => (a*p) % 100 === 0));

/* Två staplar: före och efter. Den del som ändrades är markerad. */
function staplar(a, b, enh){
  const max = Math.max(a, b), Y0 = 150, H = 115, h = v => H * v / max, Bw = 70, x1 = 60, x2 = 170;
  const e = enh ? ` ${enh}` : '';
  let t = `<line x1="30" y1="${Y0}" x2="280" y2="${Y0}" stroke="currentColor" stroke-width="2"/>`;
  t += `<rect x="${x1}" y="${Y0 - h(a)}" width="${Bw}" height="${h(a)}" fill="none" stroke="currentColor" stroke-width="2"/>`;
  t += `<rect x="${x2}" y="${Y0 - h(b)}" width="${Bw}" height="${h(b)}" fill="none" stroke="currentColor" stroke-width="2"/>`;
  if (b > a) t += `<rect x="${x2}" y="${Y0 - h(b)}" width="${Bw}" height="${h(b) - h(a)}" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="2"/>`;
  else t += `<rect x="${x1}" y="${Y0 - h(a)}" width="${Bw}" height="${h(a) - h(b)}" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/>`;
  t += `<text x="${x1 + Bw/2}" y="${Y0 - h(a) - 8}" text-anchor="middle">${numSp(a)}${e}</text><text x="${x2 + Bw/2}" y="${Y0 - h(b) - 8}" text-anchor="middle">${numSp(b)}${e}</text>`;
  t += `<text x="${x1 + Bw/2}" y="${Y0 + 20}" text-anchor="middle">Före</text><text x="${x2 + Bw/2}" y="${Y0 + 20}" text-anchor="middle">Efter</text>`;
  return `<svg viewBox="0 0 300 180" role="img" aria-label="Två staplar. Före: ${numSp(a)}${e}. Efter: ${numSp(b)}${e}. Skillnaden är markerad.">${t}</svg>`;
}

/* Tabell med rader: [['x', 1, 2, '?'], ['y', 4, 8, '?']] */
function tabell(rader, aria){
  const kol = rader[0].length - 1, L = 112, W = 300, cw = (W - L - 4) / kol, h = 34;
  let t = '';
  rader.forEach((r, i) => {
    const y = 4 + i * h;
    t += `<rect x="2" y="${y}" width="${L - 2}" height="${h}" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
    t += `<text x="10" y="${y + 22}">${r[0]}</text>`;
    for (let k = 1; k <= kol; k++) {
      const x = L + (k - 1) * cw, v = typeof r[k] === 'number' ? fmt(r[k]) : String(r[k]);
      t += `<rect x="${x}" y="${y}" width="${cw}" height="${h}" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
      if (v === '?') t += `<circle cx="${x + cw / 2}" cy="${y + h / 2}" r="11" style="fill:var(--n-terracotta-soft);fill-opacity:.35;stroke:currentColor;stroke-width:1.5"/>`;
      t += `<text x="${x + cw / 2}" y="${y + 22}" text-anchor="middle">${v}</text>`;
    }
  });
  return `<svg viewBox="0 0 ${W} ${rader.length * h + 8}" role="img" aria-label="${aria}">${t}</svg>`;
}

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
    if (ln.namn) { const p = ln.pts[ln.pts.length - 1]; t += `<text x="${X(p[0]) - 4}" y="${Y(p[1]) - 8}" text-anchor="end">${ln.namn}</text>`; }
  }
  for (const p of punkter) t += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5.5" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${aria}">${t}</svg>`;
}

/* ---------- Del 1: Procentuell förändring (matematik-ak7-procentuell-forandring) ---------- */
/* Sammanhang: text för ökning eller minskning, enhet i staplarna och rimligt intervall för det gamla värdet. */
const OKA = [
  { t:(a, b) => `Skolans kafé sålde ${a} smörgåsar på måndagen och ${b} på tisdagen. Med hur många procent ökade försäljningen?`, enh:'st', lo:40, hi:120 },
  { t:(a, b) => `Biblioteket hade ${numSp(a)} besökare i januari och ${numSp(b)} i februari. Med hur många procent ökade antalet besökare?`, enh:'', lo:200, hi:900 },
  { t:(a, b) => `En konsertbiljett kostade ${a} kr. Nu kostar den ${b} kr. Med hur många procent har priset ökat?`, enh:'kr', lo:160, hi:600 },
  { t:(a, b) => `Fotbollsklubben hade ${a} medlemmar förra året. I år har den ${b} medlemmar. Med hur många procent ökade antalet medlemmar?`, enh:'', lo:60, hi:400 }
];
const MINSKA = [
  { t:(a, b) => `En cykelhjälm kostade ${a} kr. Nu kostar den ${b} kr. Med hur många procent har priset minskat?`, enh:'kr', lo:300, hi:800 },
  { t:(a, b) => `Klassen samlade ${a} pantburkar i september och ${b} i oktober. Med hur många procent minskade antalet burkar?`, enh:'st', lo:100, hi:600 },
  { t:(a, b) => `Ett par skridskor kostade ${numSp(a)} kr. På rean kostar de ${b} kr. Med hur många procent har priset sänkts?`, enh:'kr', lo:400, hi:1200 },
  { t:(a, b) => `Skolbussen hade ${a} resenärer på måndagen och ${b} på fredagen. Med hur många procent minskade antalet resenärer?`, enh:'', lo:60, hi:300 }
];
const PRISER = [['En konsertbiljett', 160, 600], ['Ett par löparskor', 400, 1200], ['En ryggsäck', 200, 800], ['Ett månadskort för bussen', 300, 700]];

/* Gemensam fråga om förändring i procent */
function forandringQ(p, okning, hint1){
  const T = pick(okning ? OKA : MINSKA), a = valjGammalt(T.lo, T.hi, p), d = a * p / 100, b = okning ? a + d : a - d;
  const ord = okning ? 'ökat' : 'minskat', diff = okning ? `${numSp(b)} − ${numSp(a)}` : `${numSp(a)} − ${numSp(b)}`;
  return numQ({ instr:'Skriv svaret i procent, bara talet.', prompt:T.t(a, b), answer:p, figure:staplar(a, b, T.enh),
    hints:[hint1, `Förändringen är ${diff} = ${d}. Räkna ${d} : ${numSp(a)} och skriv svaret i procent.`],
    solution:`Förändringen: ${diff} = ${d}. Dela med det gamla värdet: ${d} : ${numSp(a)} = ${fmt(p/100)} = ${p} %. Det har ${ord} med ${p} %.`,
    wrongs:[...ungef(d / b * 100, `Du delade med det nya värdet, ${numSp(b)}. Vilket värde är 100 %, det före eller det efter förändringen?`),
      [d, `${d} är förändringen. Hur stor del är det av det gamla värdet, ${numSp(a)}?`]] });
}

const PF = {
  /* Spår 1 */
  okning(){ return forandringQ(pick([10,20,25,50]), true, 'Hur mycket har det ändrats? Och vilket värde jämför du med: det före eller det efter?'); },
  minskning(){ return forandringQ(pick([10,20,25,50]), false, 'Hur mycket har det ändrats? Och vilket värde jämför du med: det före eller det efter?'); },
  vilketVarde(){ const okning = Math.random() < .5, p = pick(okning ? [10,20,25,50] : [10,20,25]), a = valjGammalt(100, 800, p), d = a * p / 100, b = okning ? a + d : a - d;
    const ratt = `${d} : ${a}`;
    return choiceQ({ instr:'Välj den uträkning som ger förändringen i procent.', prompt:`Ett pris ändras från ${a} kr till ${numSp(b)} kr. Förändringen är ${d} kr. Vilken uträkning ger förändringen i procent?`,
      options:[ratt, `${d} : ${numSp(b)}`, `${numSp(b)} : ${a}`], answer:ratt,
      hints:['Vilket värde är 100 %: priset före eller priset efter förändringen?',`Det gamla värdet är ${a} kr. Dela förändringen med det.`],
      solution:`Du delar förändringen med det gamla värdet: ${d} : ${a} = ${fmt(p/100)} = ${p} %. Priset har ${okning ? 'ökat' : 'minskat'} med ${p} %.`,
      diagnose: () => 'Inte riktigt. Förändringen ska delas med något. Vilket värde fanns först?' }); },
  nyttVarde(){ const p = pick([10,20,25,50]), okning = Math.random() < .5;
    if (okning) { const a = valjGammalt(200, 800, p), d = a * p / 100;
      return numQ({ instr:BARA, prompt:`Biblioteket hade ${a} besökare en vecka. Veckan efter ökade antalet med ${p} %. Hur många besökare var det då?`, answer:a + d,
        hints:[`Hur många är ${p} % av ${a}?`,`${p} % av ${a} är ${d}. Lägg till det till ${a}.`],
        solution:`${p} % av ${a} = ${d}. ${a} + ${d} = ${a + d} besökare.`,
        wrongs:[[d, `${d} är ökningen. Hur många besökare blev det totalt?`],[a + p, `Du lade till ${p}. Men ökningen är ${p} procent av ${a}. Hur många är det?`]] }); }
    const [sak, lo, hi] = pick(PRISER), a = valjGammalt(lo, hi, p), d = a * p / 100;
    return numQ({ instr:'Skriv svaret i kronor, bara talet.', prompt:`${sak} kostar ${numSp(a)} kr. Priset sänks med ${p} %. Vad blir det nya priset?`, answer:a - d,
      hints:[`Hur många kronor är ${p} % av ${numSp(a)} kr?`,`${p} % av ${numSp(a)} är ${d}. Dra bort det från ${numSp(a)}.`],
      solution:`${p} % av ${numSp(a)} kr = ${d} kr. ${numSp(a)} − ${d} = ${numSp(a - d)} kr.`,
      wrongs:[[d, `${d} kr är sänkningen. Vad kostar det nu?`],[a - p, `Du drog bort ${p} kr. Men sänkningen är ${p} procent av priset. Hur många kronor är det?`]] }); },

  /* Spår 2 */
  forandring(){ return forandringQ(pick([5,15,20,30,35,40,60,75]), Math.random() < .5, 'Vilket värde är 100 % här: det före eller det efter förändringen?'); },
  hojning(){ const p = pick([5,10,15,20,30]), [sak, lo, hi] = pick(PRISER), a = valjGammalt(lo, hi, p), d = a * p / 100;
    return numQ({ instr:'Skriv svaret i kronor, bara talet.', prompt:`${sak} kostar ${numSp(a)} kr. Priset höjs med ${p} %. Vad blir det nya priset?`, answer:a + d,
      hints:[`Börja med höjningen. Hur många kronor är ${p} % av ${numSp(a)} kr?`,`${p} % = ${fmt(p/100)}. ${fmt(p/100)} · ${numSp(a)} = ${d}. Lägg sedan till det.`],
      solution:`${p} % av ${numSp(a)} kr = ${fmt(p/100)} · ${numSp(a)} = ${d} kr. ${numSp(a)} + ${d} = ${numSp(a + d)} kr.`,
      wrongs:[[d, `${d} kr är höjningen. Vad blir det nya priset?`],[a + p, `Du lade till ${p} kr. Höjningen är ${p} procent av priset. Hur många kronor är det?`],[a - d, 'Priset höjs. Ska det bli dyrare eller billigare?']] }); },
  sankning(){ const p = pick([15,20,25,30,35,40]), [sak, lo, hi] = pick(PRISER), a = valjGammalt(lo, hi, p), d = a * p / 100;
    return numQ({ instr:'Skriv svaret i kronor, bara talet.', prompt:`${sak} kostar ${numSp(a)} kr. Priset sänks med ${p} %. Vad blir det nya priset?`, answer:a - d,
      hints:[`Du kan räkna på två sätt: dra bort ${p} %, eller räkna hur många procent som är kvar. Hur många procent är kvar?`,`${100 - p} % är kvar. ${fmt((100 - p)/100)} · ${numSp(a)} = ?`],
      solution:`Sätt 1: ${p} % av ${numSp(a)} = ${d}, och ${numSp(a)} − ${d} = ${numSp(a - d)}. Sätt 2: ${100 - p} % är kvar, och ${fmt((100 - p)/100)} · ${numSp(a)} = ${numSp(a - d)}. Det nya priset är ${numSp(a - d)} kr.`,
      wrongs:[[d, `${d} kr är sänkningen. Vad kostar det nu?`],[a - p, `Du drog bort ${p} kr. Sänkningen är ${p} procent av priset. Hur många kronor är det?`],[a + d, 'Priset sänks. Ska det bli dyrare eller billigare?']] }); },
  direkt(){ const p = pick([15,20,25,30,35,40]), [sak, lo, hi] = pick(PRISER), a = valjGammalt(lo, hi, p), q = 100 - p;
    const ratt = `${fmt(q/100)} · ${numSp(a)}`;
    return choiceQ({ instr:'Välj den uträkning som ger det nya priset direkt.', prompt:`${sak} kostar ${numSp(a)} kr. Priset sänks med ${p} %. Vilken uträkning ger det nya priset på en gång?`,
      options:[ratt, `${fmt(p/100)} · ${numSp(a)}`, `${numSp(a)} − ${p}`], answer:ratt,
      hints:['Hur många procent av priset är kvar efter sänkningen?',`100 % − ${p} % = ${q} %. Hur skriver du ${q} % som decimaltal?`],
      solution:`Efter sänkningen är ${q} % av priset kvar. ${q} % = ${fmt(q/100)}. ${fmt(q/100)} · ${numSp(a)} = ${numSp(a * q / 100)} kr.`,
      diagnose: raw => raw === `${fmt(p/100)} · ${numSp(a)}` ? 'Den uträkningen ger sänkningen i kronor, inte det nya priset. Hur många procent är kvar?' : `Du drar bort ${p} kronor. Men sänkningen är ${p} procent. Hur många procent är kvar?` }); },

  /* Spår 3 */
  tillbaka(){ const fall = pick([
      { up:true, p1:25, p2:20, r:[4, 5] }, { up:true, p1:100, p2:50, r:[1, 2] },
      { up:false, p1:20, p2:25, r:[5, 4] }, { up:false, p1:50, p2:100, r:[2, 1] }]);
    const u = fall.r.includes(1) ? 50 * rnd(2, 8) : 20 * rnd(2, 8), v1 = fall.r[0] * u, v2 = fall.r[1] * u;
    const d = Math.abs(v2 - v1), ord1 = fall.up ? 'höjs' : 'sänks', ord2 = fall.up ? 'sänks' : 'höjs';
    return numQ({ instr:'Skriv svaret i procent, bara talet.', prompt:`Ett pris ${ord1} från ${numSp(v1)} kr till ${numSp(v2)} kr. Det är en ${fall.up ? 'höjning' : 'sänkning'} med ${fall.p1} %. Sedan ${ord2} priset tillbaka till ${numSp(v1)} kr. Med hur många procent ${ord2} det?`, answer:fall.p2,
      hints:['Förändringen i kronor är lika stor åt båda hållen. Men vilket är det gamla värdet nu?',`Nu är det gamla värdet ${numSp(v2)} kr. Räkna ${d} : ${numSp(v2)}.`],
      solution:`Förändringen är ${d} kr åt båda hållen. Första gången delar du med ${numSp(v1)}: ${fall.p1} %. Andra gången är det gamla värdet ${numSp(v2)}: ${d} : ${numSp(v2)} = ${fmt(fall.p2/100)} = ${fall.p2} %. Det gamla värdet är olika, därför blir procenten olika.`,
      wrongs:[[fall.p1, `Förändringen i kronor är lika stor, men det gamla värdet har ändrats. Vilket värde är 100 % nu?`]] }); },
  hojSank(){ const a = 100 * rnd(2, 9), p = pick([10,20,30,40,50]), hojForst = Math.random() < .5;
    const mitt = hojForst ? a * (100 + p) / 100 : a * (100 - p) / 100, slut = a * (100 + p) * (100 - p) / 10000;
    const [ett, tva] = hojForst ? ['höjs', 'sänks'] : ['sänks', 'höjs'];
    return numQ({ instr:'Skriv svaret i kronor, bara talet.', prompt:`En jacka kostar ${a} kr. Priset ${ett} med ${p} %. Sedan ${tva} det nya priset med ${p} %. Vad kostar jackan till slut?`, answer:slut,
      hints:['Ta ett steg i taget. Vad kostar jackan efter den första förändringen?',`Efter första steget kostar den ${numSp(mitt)} kr. Räkna nu ${p} % av ${numSp(mitt)}.`],
      solution:`Steg 1: ${a} kr ${ett} med ${p} % och blir ${numSp(mitt)} kr. Steg 2: ${p} % av ${numSp(mitt)} är ${numSp(mitt * p / 100)} kr, så priset blir ${numSp(slut)} kr. Jackan blir billigare än från början, eftersom procenten i steg 2 räknas på ett annat värde.`,
      wrongs:[[a, `Procenten är lika stora, men räknas de på samma värde? Vad är det gamla värdet i steg 2?`],[mitt, 'Det är priset efter det första steget. Räkna också det andra.']] }); },
  baklanges(){ const p = pick([10,20,25,40,50]), gammalt = 40 * rnd(5, 25), nytt = gammalt * (100 - p) / 100;
    const sak = pick([['ett par skor','skorna'],['en jacka','jackan'],['en cykelhjälm','hjälmen'],['ett par hörlurar','hörlurarna']]);
    return numQ({ instr:'Skriv svaret i kronor, bara talet.', prompt:`Efter en sänkning med ${p} % kostar ${sak[0]} ${numSp(nytt)} kr. Vad kostade ${sak[1]} före sänkningen?`, answer:gammalt,
      hints:[`Hur många procent av det gamla priset är ${numSp(nytt)} kr?`,`${numSp(nytt)} kr är ${100 - p} % av det gamla priset. Hur mycket är då 1 %? Och 100 %?`],
      solution:`${numSp(nytt)} kr är ${100 - p} % av det gamla priset. 1 % är ${numSp(nytt)} : ${100 - p} = ${fmt(gammalt/100)} kr. 100 % är ${numSp(gammalt)} kr. Kontroll: ${p} % av ${numSp(gammalt)} är ${numSp(gammalt * p / 100)}, och ${numSp(gammalt)} − ${numSp(gammalt * p / 100)} = ${numSp(nytt)}.`,
      wrongs:ungef(nytt * (100 + p) / 100, `Du lade till ${p} % av det nya priset. Men ${p} % räknas på det gamla priset. Vilket värde är 100 %?`) }); },
  hittaFelet(){ const fall = pick([[4, 5], [2, 3], [5, 4], [4, 3], [2, 1]]), m = 40 * rnd(2, 8), a = fall[0] * m, b = fall[1] * m, d = Math.abs(b - a);
    const ratt = d / a * 100, fel = d / b * 100, N = namn(), ord = b > a ? 'ökat' : 'minskat';
    const felTxt = Number.isInteger(fel) ? `${fel} %` : `ungefär ${Math.round(fel)} %`;
    return numQ({ instr:'Skriv svaret i procent, bara talet.', prompt:`Ett pris har ${ord} från ${numSp(a)} kr till ${numSp(b)} kr. ${N} räknar ${d} : ${numSp(b)} och säger att priset har ${ord} med ${felTxt}. Med hur många procent har priset ${ord}?`, answer:ratt,
      hints:[`Vilket värde har ${N} delat med? Är det värdet före eller efter förändringen?`,`Dela förändringen med det gamla värdet: ${d} : ${numSp(a)}.`],
      solution:`${N} delade med det nya värdet. Den procentuella förändringen räknas från det gamla värdet: ${d} : ${numSp(a)} = ${fmt(ratt/100)} = ${fmt(ratt)} %.`,
      wrongs:ungef(fel, `Det är ${N}s svar. ${N} delade med det nya värdet. Vilket värde ska du dela med?`) }); }
};

/* ---------- Del 2: Proportionella samband (matematik-ak7-proportionalitet) ---------- */
const SAMB = [
  { x:'Biljetter (st)', y:'Pris (kr)', sak:'antal biljetter och priset', ks:[15,20,25,30,35], xo:'antalet biljetter', yo:'priset i kronor',
    fraga:n => `Vad kostar ${st(n, 'biljett', 'biljetter')}?`, bak:Y => `Hur många biljetter får du för ${numSp(Y)} kr?`, enh:'kr' },
  { x:'Tid (h)', y:'Sträcka (km)', sak:'tid och sträcka för en cyklist', ks:[12,14,15,16,18], xo:'tiden i timmar', yo:'sträckan i km',
    fraga:null, bak:Y => `Hur många timmar tar det att cykla ${Y} km?`, enh:'km', nmax:5 },
  { x:'Vikt (kg)', y:'Pris (kr)', sak:'vikt och pris för äpplen', ks:[22,24,25,28,30], xo:'vikten i kg', yo:'priset i kronor',
    fraga:n => `Vad kostar ${n} kg?`, bak:Y => `Hur många kg äpplen får du för ${numSp(Y)} kr?`, enh:'kr' },
  { x:'Tid (min)', y:'Vatten (liter)', sak:'tid och vatten i en balja som fylls', ks:[3,4,5,6,8], xo:'tiden i minuter', yo:'vattnet i liter',
    fraga:n => `Hur många liter är det i baljan efter ${st(n, 'minut', 'minuter')}?`, bak:Y => `Hur många minuter tar det att få ${Y} liter?`, enh:'liter' }
];
/* Cyklisten är ingen bestämd person: skriv "cyklisten" i stället för pronomen. nmax: högsta x så att svaret blir rimligt. */
SAMB[1].fraga = n => `Hur långt cyklar cyklisten på ${st(n, 'timme', 'timmar')}?`;
const tabellAria = (c, xs, ys) => `En tabell som visar ${c.sak}. ${xs.map((x, i) => `${fmt(x)}: ${typeof ys[i] === 'number' ? fmt(ys[i]) : 'saknas'}`).join(', ')}.`;

const PR = {
  /* Spår 1 */
  kvot(){ const c = pick(SAMB), k = pick(c.ks), xs = pick([[2,3,5,6],[2,4,5,8],[3,4,6,7]]), ys = xs.map(x => x * k), i = rnd(0, 3);
    return numQ({ instr:BARA, prompt:`Tabellen visar ${c.sak}. Räkna kvoten y : x i en kolumn. Vilket tal blir kvoten?`, answer:k,
      figure:tabell([[c.x, ...xs], [c.y, ...ys]], tabellAria(c, xs, ys)),
      hints:['Kvoten är svaret på en division. Vilket tal i kolumnen ska du dela med vilket?',`Dela det undre talet med det övre: ${ys[i]} : ${xs[i]}.`],
      solution:`${ys[i]} : ${xs[i]} = ${k}. Kvoten är ${k} i varje kolumn, till exempel ${ys[(i + 1) % 4]} : ${xs[(i + 1) % 4]} = ${k}. Därför är sambandet proportionellt.`,
      wrongs:[[ys[i] - xs[i], 'Du räknade skillnaden. Kvoten är svaret på en division. Vad blir y : x?']] }); },
  valjFormel(){ const c = pick(SAMB), k = pick(c.ks), xs = [1, 2, 3, 4], ys = xs.map(x => x * k), ratt = `y = ${k}x`;
    return choiceQ({ instr:'Välj den formel som passar tabellen.', prompt:`Tabellen visar ${c.sak}. Vilken formel passar tabellen?`, options:[ratt, `y = x + ${k}`, `y = ${k}`], answer:ratt,
      figure:tabell([[c.x, ...xs], [c.y, ...ys]], tabellAria(c, xs, ys)),
      hints:['Pröva varje formel med en kolumn i tabellen. Vilken ger rätt y?',`Kvoten y : x är ${k} i varje kolumn. Det betyder att y = ${k} · x.`],
      solution:`y : x = ${k} i varje kolumn, så y = ${k}x. Kontroll: x = 3 ger y = ${k} · 3 = ${3 * k}. Det stämmer med tabellen.`,
      diagnose: raw => raw === `y = x + ${k}` ? `Pröva med x = 2: ${2} + ${k} = ${2 + k}. Står det ${2 + k} i tabellen?` : 'Med den formeln är y alltid samma tal. Ändras y i tabellen?' }); },
  formelRakna(){ const c = pick(SAMB), k = pick(c.ks), n = rnd(2, c.nmax || 12), ans = k * n;
    return numQ({ instr:BARA, prompt:`Sambandet mellan ${c.xo} och ${c.yo} följer formeln y = ${k}x. ${c.fraga(n)}`, answer:ans,
      hints:['Vad står x för i formeln? Byt ut x mot talet.',`y = ${k} · ${n}.`],
      solution:`x = ${n}. y = ${k} · ${n} = ${ans} ${c.enh}.`,
      wrongs:[[k + n, `${k}x betyder ${k} gånger x, inte ${k} plus x.`],[Number(`${k}${n}`), `${k}x betyder ${k} · x. Siffrorna ska inte skrivas bredvid varandra.`]] }); },
  formelBak(){ const c = pick(SAMB), k = pick(c.ks), n = rnd(2, c.nmax || 12), Y = k * n;
    return numQ({ instr:BARA, prompt:`Sambandet mellan ${c.xo} och ${c.yo} följer formeln y = ${k}x. ${c.bak(Y)}`, answer:n,
      hints:[`Nu vet du y = ${Y}. Vilket tal gånger ${k} blir ${Y}?`,`Räkna ${Y} : ${k}.`],
      solution:`${k} · x = ${Y}. x = ${Y} : ${k} = ${n}. Kontroll: ${k} · ${n} = ${Y}.`,
      wrongs:[[Y * k, `Du räknade gånger. Du vet redan y. Vilket räknesätt ger x?`],[Y - k, `Du drog bort ${k}. Men y är ${k} gånger x. Vilket räknesätt ger x?`]] }); },

  /* Spår 2 */
  vilkenTabell(){ const k = rnd(3, 9), s = rnd(2, 9), d = rnd(2, 6), m = rnd(1, 3), xs = [1, 2, 3, 4], bok = ['A', 'B', 'C'];
    const typer = shuffle(['prop', 'start', 'kvadrat']);
    const rad = t => t === 'prop' ? xs.map(x => k * x) : t === 'start' ? xs.map(x => s + d * x) : xs.map(x => m * x * x);
    const rader = typer.map((t, i) => [`Tabell ${bok[i]}`, ...rad(t)]), ratt = `Tabell ${bok[typer.indexOf('prop')]}`;
    const fig = tabell([['x', ...xs], ...rader], `Tre tabeller med samma x: 1, 2, 3 och 4. ${rader.map((r, i) => `Tabell ${bok[i]}: ${r.slice(1).join(', ')}`).join('. ')}.`);
    return choiceQ({ instr:'Välj den tabell som är proportionell.', prompt:'Tabellerna har samma x-värden. Vilken tabell visar ett proportionellt samband?', options:bok.map(b => `Tabell ${b}`), answer:ratt, figure:fig,
      hints:['Räkna kvoten y : x i varje kolumn. När är sambandet proportionellt?','I ett proportionellt samband är kvoten y : x samma i alla kolumner.'],
      solution:`I tabell ${bok[typer.indexOf('prop')]} är kvoten y : x = ${k} i alla kolumner. I de andra tabellerna ändras kvoten, till exempel ${rad('start')[0]} : 1 = ${rad('start')[0]} men ${rad('start')[1]} : 2 = ${fmt(rad('start')[1] / 2)} i tabellen som börjar på ${rad('start')[0]}.`,
      diagnose: () => 'Inte riktigt. Räkna y : x i varje kolumn i den tabellen. Blir kvoten samma hela tiden?' }); },
  lasAvK(){ const c = pick([
      { x:'Tid (h)', y:'Sträcka (km)', ks:[12,15,16,18], vad:'kilometer per timme', sak:'hur långt en cyklist kommer' },
      { x:'Vikt (kg)', y:'Pris (kr)', ks:[15,20,24,25], vad:'kronor per kg', sak:'priset för potatis i lösvikt' },
      { x:'Tid (min)', y:'Vatten (liter)', ks:[6,8,12,14], vad:'liter per minut', sak:'hur mycket vatten som rinner ner i en tunna' }]);
    const k = pick(c.ks), xp = pick([2, 3, 4, 5].filter(x => (k * x) % 10 === 0)), yp = k * xp, ymax = Math.ceil(5 * k / 20) * 20;
    return numQ({ instr:BARA, prompt:`Grafen visar ${c.sak}. Sambandet är proportionellt, y = k · x. En punkt på linjen är markerad. Vad är k, alltså hur många ${c.vad}?`, answer:k,
      figure:graf({ linjer:[{ pts:[[0, 0], [5, 5 * k]] }], punkter:[[xp, yp]], xmax:5, ymax, xstep:1, ystep:10, ylabStep:ymax <= 60 ? 10 : 20, xlab:c.x, ylab:c.y,
        aria:`En graf. x-axeln: ${c.x} från 0 till 5. y-axeln: ${c.y} från 0 till ${ymax}. En rät linje går från origo. Punkten (${xp}, ${yp}) på linjen är markerad.` }),
      hints:['Läs av den markerade punkten: vilket x och vilket y har den? Hur får du k av dem?',`Punkten är (${xp}, ${yp}). k = y : x = ${yp} : ${xp}.`],
      solution:`Punkten är (${xp}, ${yp}). k = ${yp} : ${xp} = ${k}. Formeln är y = ${k}x, alltså ${k} ${c.vad}.`,
      wrongs:[[yp, `Det är y-värdet för ${xp}. Hur mycket är det för 1?`]] }); },
  vilkenFormel(){ const k = rnd(2, 9), m = rnd(2, 9), ratt = `y = ${k}x`;
    return choiceQ({ instr:'Välj den formel som visar ett proportionellt samband.', prompt:'Vilken av formlerna visar ett proportionellt samband?', options:[ratt, `y = x + ${k}`, `y = ${k}x + ${m}`], answer:ratt,
      hints:['Pröva med x = 0. Vad blir y i varje formel?','Ett proportionellt samband har formeln y = k · x. Då blir y = 0 när x = 0, och dubbelt så stort x ger dubbelt så stort y.'],
      solution:`y = ${k}x är proportionellt: x = 0 ger y = 0, och x = 2 ger dubbelt så mycket som x = 1. y = x + ${k} och y = ${k}x + ${m} ger inte y = 0 när x = 0.`,
      diagnose: raw => `Pröva med x = 0 i ${raw}. Blir y = 0?` }); },
  hittaK(){ const c = pick([
      { x:'Varv (st)', y:'Sträcka (km)', k:0.4, xs:[5,10,15,20], sak:'antal varv och sträckan på löparbanan' },
      { x:'Tid (min)', y:'Vatten (liter)', k:pick([1.5,2.5,3.5]), xs:[2,4,6,10], sak:'tid och vatten i en balja som fylls' },
      { x:'Tyg (m)', y:'Pris (kr)', k:pick([45,55,65]), xs:[2,3,5,8], sak:'meter tyg och priset' },
      { x:'Mjöl (dl)', y:'Bullar (st)', k:pick([2.5,4.5]), xs:[2,4,6,8], sak:'mjöl och antal bullar i ett recept' }]);
    const ys = c.xs.map(x => Math.round(x * c.k * 100) / 100);
    return numQ({ instr:'Skriv svaret som ett tal. Använd komma om det behövs.', prompt:`Tabellen visar ${c.sak}. Sambandet är proportionellt. Formeln är y = k · x. Vilket tal är k?`, answer:c.k,
      figure:tabell([[c.x, ...c.xs], [c.y, ...ys]], `En tabell som visar ${c.sak}. ${c.xs.map((x, i) => `${x}: ${fmt(ys[i])}`).join(', ')}.`),
      hints:['k är kvoten y : x. Vilken kolumn är enklast att räkna med?',`Räkna ${fmt(ys[0])} : ${c.xs[0]}. Kontrollera med en kolumn till.`],
      solution:`k = ${fmt(ys[0])} : ${c.xs[0]} = ${fmt(c.k)}. Kontroll: ${fmt(ys[3])} : ${c.xs[3]} = ${fmt(c.k)}. Formeln är y = ${fmt(c.k)}x.`,
      wrongs:[[Math.round(c.xs[0] / c.k * 100) / 100, 'Du räknade x : y. Kvoten k är y : x.'],[Math.round((ys[1] - ys[0]) * 100) / 100, 'Det är hur mycket y ökar mellan två kolumner. Men x ökar också med mer än 1. Hur mycket är y när x = 1?']] }); },

  /* Spår 3 */
  gorProp(){ const s = rnd(5, 15), d = rnd(2, 6), n = pick([3, 5, 6]), xs = [0, 1, 2, 3], ys = xs.map(x => s + d * x);
    return numQ({ instr:BARA, prompt:`Tabellen visar en balja som fylls med vatten. Den ökar med ${d} liter varje minut, men är inte proportionell. Ändra y-värdena så att tabellen blir proportionell och ökar med ${d} liter varje minut. Vad ska y vara när x = ${n}?`, answer:d * n,
      figure:tabell([['Tid (min)', ...xs], ['Vatten (liter)', ...ys]], `En tabell. ${xs.map((x, i) => `${st(x, 'minut', 'minuter')}: ${ys[i]} liter`).join(', ')}.`),
      hints:['Var ska ett proportionellt samband börja när x = 0?',`Börja på 0 liter. Då blir formeln y = ${d}x. Sätt in x = ${n}.`],
      solution:`Ett proportionellt samband har y = 0 när x = 0. Med ${d} liter i minuten blir formeln y = ${d}x. x = ${n} ger y = ${d} · ${n} = ${d * n} liter. Tabellen visar y = ${d}x + ${s}, som börjar på ${s} liter.`,
      wrongs:[[s + d * n, `Det är värdet med formeln y = ${d}x + ${s}. Var ska tabellen börja för att vara proportionell?`],[s * n, `Tabellen ska öka med ${d} varje minut. Vad är y när x = 0?`]] }); },
  tvaUthyrningar(){ const a = pick([20,25,30,35]), b = pick([10,15,20].filter(x => x < a)), S = pick([40,50,60]), aProp = Math.random() < 0.5;
    const P = aProp ? 'A' : 'B', Q = aProp ? 'B' : 'A', fP = `y = ${a}x`, fQ = `y = ${b}x + ${S}`;
    const ratt = `Bara ${P} är proportionell. ${Q} går inte genom origo.`;
    return choiceQ({ instr:'Välj det påstående som stämmer.', prompt:`Två ställen hyr ut kanoter. Priset y kronor för x timmar är ${aProp ? fP : fQ} hos A och ${aProp ? fQ : fP} hos B. Vilket påstående stämmer?`,
      options:[ratt, `Båda är proportionella. Priset ökar lika mycket varje timme hos båda.`, 'Ingen av dem är proportionell. Båda blir dyrare för varje timme.'], answer:ratt,
      hints:['Vad kostar 0 timmar hos A och hos B?',`Hos ${Q} kostar 0 timmar ${S} kr. Kan grafen då gå genom origo?`],
      solution:`${P}: ${fP} har formen y = k · x, och 0 timmar kostar 0 kr. ${Q}: 0 timmar kostar ${S} kr, så grafen börjar på ${S} och går inte genom origo. Att priset ökar lika mycket varje timme räcker inte för att sambandet ska vara proportionellt.`,
      diagnose: () => 'Inte riktigt. Ett samband är proportionellt om y = 0 när x = 0 och kvoten y : x alltid är densamma. Pröva båda formlerna med x = 0 och x = 1.' }); },
  jamforButiker(){ let kA, kB; do { kA = rnd(20, 32); kB = rnd(20, 32); } while (kA === kB);
    const n = pick([3, 4, 5]), m = pick([10, 12, 15]), ans = m * Math.abs(kA - kB);
    return numQ({ instr:'Skriv svaret i kronor, bara talet.', prompt:`I butik A kostar ${n} kg äpplen ${n * kA} kr. I butik B följer priset formeln y = ${kB}x, där x är vikten i kg. Båda sambanden är proportionella. Hur många kronor billigare är ${m} kg i den billigare butiken?`, answer:ans,
      hints:['Vad kostar 1 kg i butik A? Jämför med k i formeln för butik B.',`Butik A: ${n * kA} : ${n} = ${kA} kr per kg. Butik B: ${kB} kr per kg. Hur stor är skillnaden för ${m} kg?`],
      solution:`Butik A: ${n * kA} : ${n} = ${kA} kr per kg. Butik B: ${kB} kr per kg. Skillnaden är ${Math.abs(kA - kB)} kr per kg. För ${m} kg: ${m} · ${Math.abs(kA - kB)} = ${ans} kr. Butik ${kA < kB ? 'A' : 'B'} är billigare.`,
      wrongs:[[Math.abs(kA - kB), `Det är skillnaden för 1 kg. Hur stor är den för ${m} kg?`],[Math.abs(n * kA - kB), `Priset i butik A gäller ${n} kg. Vad kostar 1 kg där?`]] }); },
  formelStart(){ const k = pick([10, 20, 30]), S = pick([20, 30, 40, 50]), ymax = Math.ceil((S + 5 * k) / 50) * 50, ratt = `y = ${k}x + ${S}`;
    return choiceQ({ instr:'Välj den formel som passar linjen.', prompt:'Grafen visar priset för att hyra en cykel. Vilken formel passar linjen?', options:[ratt, `y = ${k}x`, `y = ${k + S}x`, `y = ${k + 10}x + ${S}`], answer:ratt,
      figure:graf({ linjer:[{ pts:[[0, S], [5, S + 5 * k]], streckad:true }], xmax:5, ymax, xstep:1, ystep:10, ylabStep:50, xlab:'Tid (h)', ylab:'Pris (kr)',
        aria:`En graf. x-axeln: tid från 0 till 5 timmar. y-axeln: pris från 0 till ${ymax} kr. En rät streckad linje går från ${S} kr vid 0 timmar till ${S + 5 * k} kr vid 5 timmar.` }),
      hints:['Var börjar linjen när x = 0? Och hur mycket ökar priset för varje timme?',`Linjen börjar på ${S} kr. Från 0 till 5 timmar ökar priset med ${5 * k} kr, alltså ${k} kr per timme.`],
      solution:`Linjen börjar på ${S} kr och ökar ${5 * k} : 5 = ${k} kr per timme. Formeln är y = ${k}x + ${S}. Den är inte proportionell, eftersom 0 timmar kostar ${S} kr.`,
      diagnose: raw => raw === `y = ${k}x` ? `Den formeln ger y = 0 när x = 0. Var börjar linjen?` : raw === `y = ${k + 10}x + ${S}` ? `Pröva med x = 5. Ger formeln ${S + 5 * k} kr, som grafen visar?` : `Pröva med x = 0. Ger formeln ${S} kr?` }); }
};

omrade({
  arskurs:7, amne:'matematik', omrade:'samband-och-forandring', namn:'Samband och förändring',
  vadKanDu:[
    { del:'matematik-ak7-procentuell-forandring', spar:1, uppgift:PF.okning },
    { del:'matematik-ak7-proportionalitet', spar:1, uppgift:PR.kvot },
    { del:'matematik-ak7-procentuell-forandring', spar:2, uppgift:PF.sankning },
    { del:'matematik-ak7-proportionalitet', spar:2, uppgift:PR.vilkenTabell },
    { del:'matematik-ak7-procentuell-forandring', spar:3, uppgift:PF.baklanges },
    { del:'matematik-ak7-proportionalitet', spar:3, uppgift:PR.tvaUthyrningar }
  ],
  delar:{
    'matematik-ak7-procentuell-forandring':{
      titel:'Procentuell förändring',
      forklaring:[
        'När något blir mer är det en [[ökning]]. När något blir mindre är det en [[minskning]]. Hur stor förändringen är kan du beskriva i [[procent]].',
        'Den [[procentuella förändringen]] räknar du i tre steg. Räkna förändringen: nytt − gammalt (eller gammalt − nytt). Dela förändringen med [[det gamla värdet]]. Skriv svaret i procent.',
        'Jämför alltid med värdet före förändringen. Från 80 kr till 100 kr är en ökning med 20 av 80 = 25 %. Tillbaka från 100 kr till 80 kr är en minskning med 20 av 100 = 20 %.'
      ],
      exempel:{ titel:'Exempel: 50 smörgåsar blir 60 smörgåsar', steg:['Förändringen: 60 − 50 = 10 smörgåsar.','Dela med det gamla värdet: 10 : 50 = 0,20.','0,20 = 20 %. Försäljningen ökade med 20 %.'] },
      ord:{
        'ökning':'När något blir mer, till exempel när ett pris höjs.',
        'minskning':'När något blir mindre, till exempel när ett pris sänks på rean.',
        'procent':'Hundradelar. 25 % betyder 25 av 100.',
        'procentuella förändringen':'Hur stor förändringen är jämfört med det gamla värdet, skriven i procent.',
        'det gamla värdet':'Värdet före förändringen. Det är 100 %.'
      },
      antal:8,
      spar:{
        1:[PF.okning, PF.minskning, PF.vilketVarde, PF.nyttVarde],
        2:[PF.forandring, PF.hojning, PF.sankning, PF.direkt],
        3:[PF.tillbaka, PF.hojSank, PF.baklanges, PF.hittaFelet]
      },
      skriv:{
        uppgift:'En biljett kostade 80 kr och kostar nu 100 kr. Om priset sänks tillbaka till 80 kr är det en sänkning med 20 %, men höjningen var 25 %. Förklara varför det blir olika procent fast skillnaden är 20 kr båda gångerna.',
        checklista:['Har du räknat ut båda procenten?','Har du skrivit vilket värde du delar med varje gång?','Har du förklarat varför det gamla värdet är olika?','Har du skrivit hela meningar?'],
        exempel:'Du kan börja så här: ”När priset höjs från 80 kr till 100 kr är det gamla värdet …”',
        modell:{
          1:'När priset höjs är det gamla värdet 80 kr. 20 : 80 = 0,25 = 25 %. När priset sänks är det gamla värdet 100 kr. 20 : 100 = 0,20 = 20 %. Det blir olika procent eftersom man delar med olika tal.',
          2:'Förändringen är 20 kr båda gångerna. Men procenten räknas från det gamla värdet. Vid höjningen är det gamla värdet 80 kr, så 20 : 80 = 25 %. Vid sänkningen är det gamla värdet 100 kr, så 20 : 100 = 20 %. Samma förändring i kronor blir en mindre del av ett större tal.',
          3:'Förändringen är 20 kr åt båda hållen, men procenten jämför förändringen med det gamla värdet, och det är olika. Vid höjningen är 20 kr en fjärdedel av 80 kr, alltså 25 %. Vid sänkningen är 20 kr en femtedel av 100 kr, alltså 20 %. Därför kommer man inte tillbaka till 80 kr om man höjer med 25 % och sedan sänker med 25 %: 25 % av 100 kr är 25 kr, och då blir priset 75 kr.'
        }
      }
    },
    'matematik-ak7-proportionalitet':{
      titel:'Proportionella samband',
      forklaring:[
        'Ett samband är [[proportionellt]] när dubbelt så mycket av det ena ger dubbelt så mycket av det andra.',
        'Det syns på tre sätt. I tabellen är [[kvoten]] y : x alltid densamma. [[Grafen]] är en rät linje genom [[origo]]. [[Formeln]] är y = k · x.',
        'Talet k är kvoten y : x. Det visar hur mycket y är när x = 1, till exempel priset för en biljett.'
      ],
      exempel:{ titel:'Exempel: biljetter för 15 kr styck', steg:['Tabell: 1 biljett 15 kr, 2 biljetter 30 kr, 3 biljetter 45 kr.','Kvoten: 15 : 1 = 15, 30 : 2 = 15 och 45 : 3 = 15. Samma varje gång.','Formeln är y = 15x. Grafen är en rät linje genom origo.','7 biljetter: y = 15 · 7 = 105 kr.'] },
      ord:{
        'proportionellt':'Dubbelt så mycket x ger dubbelt så mycket y. Formeln är y = k · x.',
        'kvoten':'Svaret på en division, till exempel 12 : 3 = 4.',
        'grafen':'En bild av sambandet i ett koordinatsystem. Varje punkt visar ett x och ett y.',
        'origo':'Punkten (0, 0) där axlarna möts.',
        'formeln':'En regel som visar hur du räknar ut y från x, till exempel y = 15x.'
      },
      antal:8,
      spar:{
        1:[PR.kvot, PR.valjFormel, PR.formelRakna, PR.formelBak],
        2:[PR.vilkenTabell, PR.lasAvK, PR.vilkenFormel, PR.hittaK],
        3:[PR.gorProp, PR.tvaUthyrningar, PR.jamforButiker, PR.formelStart]
      }
    }
  }
});

})();
/* === SLUT: samband-och-forandring === */

/* === OMRÅDE: problemlosning === */
/* === OMRÅDE: problemlosning (matematik åk 7) === */
/* Delat skrivs med : som i Lektionsguidens lektioner för åk 7–9. */
(function(){

/* ---------- Hjälpfunktioner ---------- */
const st = (n, en, fler) => `${fmt(n)} ${n === 1 ? en : fler}`;
/* Namn som inte slutar på s, så att genitiv blir rätt (Hibas, Omars) */
const NAMN = ['Amira','Noah','Sara','Liam','Hiba','Omar','Maja','Leo','Nora','Adam','Lea','Mira','Yasmin','Ali'];
const namn = () => pick(NAMN);
const tvaNamn = () => { const s = shuffle(NAMN); return [s[0], s[1]]; };
const BARA = 'Skriv svaret som ett tal.';
/* Avrundade varianter av ett tal, så att ett vanligt fel känns igen även när eleven avrundar */
const ungef = (x, txt) => [...new Set([Math.round(x*10)/10, Math.round(x*100)/100])].filter(v => !Number.isInteger(v)).map(v => [v, txt]);
const r2 = x => Math.round(x*100)/100;
/* Decimalsvar i matematiken, med "ungefär" när det inte går jämnt ut */
const kvotTxt = (a, b) => near(r2(a / b), a / b) ? `${numSp(a)} : ${b} = ${fmt(a / b)}` : `${numSp(a)} : ${b} ≈ ${fmt(r2(a / b))}`;

/* Bord i en rad med en stol vid varje fri sida: 1, 2 och 3 bord */
function bordFig(){
  const s = 26, r = 5, y = 34; let t = '', x = 8;
  for (const n of [1, 2, 3]) {
    const stol = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`;
    t += stol(x + r, y + s / 2);
    const x0 = x + 2 * r + 4;
    for (let i = 0; i < n; i++) {
      t += `<rect x="${x0 + i * s}" y="${y}" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2"/>`;
      t += stol(x0 + i * s + s / 2, y - r - 4) + stol(x0 + i * s + s / 2, y + s + r + 4);
    }
    t += stol(x0 + n * s + 4 + r, y + s / 2);
    t += `<text x="${x0 + n * s / 2}" y="${y + s + 2 * r + 30}" text-anchor="middle">${n} bord</text>`;
    x = x0 + n * s + 4 + 2 * r + 20;
  }
  return `<svg viewBox="0 0 300 115" role="img" aria-label="Fyrkantiga bord i en rad med en stol vid varje fri sida. 1 bord har 4 stolar, 2 bord har 6 stolar och 3 bord har 8 stolar.">${t}</svg>`;
}

/* ---------- Del 1: Från verklighet till matematik (matematik-ak7-fran-verklighet) ---------- */
/* Situationer där svaret ska avrundas uppåt, nedåt eller behålla decimalen */
const SITUATION = [
  { t:'Hur många bussar behövs när alla elever ska åka med?', typ:'upp', why:'Alla ska få plats. Då räcker inte en del av en buss, utan det behövs en hel buss till.' },
  { t:'Hur många kartonger behövs för att packa alla böcker?', typ:'upp', why:'Alla böcker ska få plats. Det behövs en kartong till för de böcker som blir över.' },
  { t:'Hur många staplar med stolar måste hämtas för att alla ska få en stol?', typ:'upp', why:'Alla ska få en stol. Det behövs en stapel till för de stolar som fattas.' },
  { t:'Hur många biljetter kan du köpa för pengarna du har?', typ:'ner', why:'Du kan bara köpa hela biljetter, och pengarna räcker inte till en biljett till.' },
  { t:'Hur många hela bitar kan du klippa av ett snöre?', typ:'ner', why:'Den sista biten blir för kort. Den räknas inte som en hel bit.' },
  { t:'Hur många hela lag kan klassen dela upp sig i?', typ:'ner', why:'De som blir över räcker inte till ett helt lag.' },
  { t:'Hur lång blir varje del när ett rep delas i lika långa delar?', typ:'dec', why:'En längd kan vara ett decimaltal, till exempel 3,5 m.' },
  { t:'Hur mycket kostar ett kilo när du vet priset för flera kilo?', typ:'dec', why:'Ett pris kan vara ett decimaltal, till exempel 24,50 kr.' },
  { t:'Hur många liter blir det i varje flaska när saften delas lika?', typ:'dec', why:'En mängd kan vara ett decimaltal, till exempel 0,75 liter.' }
];
const AVR = { upp:'Avrunda uppåt', ner:'Avrunda nedåt', dec:'Behåll decimalen' };

const FV = {
  /* Spår 1 */
  bussar(){ let N, c; do { c = pick([40, 45, 50, 55]); N = rnd(60, 260); } while (N % c === 0 || N % c > c - 3);
    const q = N / c, ans = Math.ceil(q);
    return numQ({ instr:BARA, prompt:`${N} elever ska åka buss till en friluftsdag. Varje buss har ${c} platser. Hur många bussar behövs?`, answer:ans,
      hints:['Förstå och översätt: vilken räkning ger hur många bussar det blir?',`${kvotTxt(N, c)}. Kan du beställa en del av en buss? Räcker ${st(Math.floor(q), 'buss', 'bussar')}?`],
      solution:`${kvotTxt(N, c)}. ${cap(st(Math.floor(q), 'buss', 'bussar'))} räcker inte, för då får bara ${Math.floor(q) * c} elever plats. Det behövs ${ans} bussar.`,
      wrongs:[[Math.floor(q), `Med ${st(Math.floor(q), 'buss', 'bussar')} får ${Math.floor(q) * c} elever plats. Får alla ${N} plats då?`], ...ungef(q, 'Det är svaret i matematiken. Kan man beställa en del av en buss?')] }); },
  biljetter(){ let M, p; do { p = pick([45, 55, 65, 75, 85, 95]); M = 10 * rnd(15, 50); } while (M % p === 0 || M % p < 5);
    const q = M / p, ans = Math.floor(q);
    return numQ({ instr:BARA, prompt:`Du har ${M} kr. En biobiljett kostar ${p} kr. Hur många biljetter kan du köpa?`, answer:ans,
      hints:['Vilken räkning visar hur många gånger biljettpriset ryms i pengarna?',`${kvotTxt(M, p)}. Räcker pengarna till ${ans + 1} biljetter?`],
      solution:`${kvotTxt(M, p)}. ${ans + 1} biljetter skulle kosta ${(ans + 1) * p} kr, och så mycket pengar har du inte. Du kan köpa ${st(ans, 'biljett', 'biljetter')} och har ${M - ans * p} kr kvar.`,
      wrongs:[[ans + 1, `${ans + 1} biljetter kostar ${(ans + 1) * p} kr. Räcker ${M} kr till det?`], ...ungef(q, 'Det är svaret i matematiken. Kan du köpa en del av en biljett?')] }); },
  delaLika(){ let L, n; do { L = rnd(2, 6); n = pick([4, 5, 8, 10]); } while ((L * 100) % n !== 0);
    const ans = L * 100 / n;
    return numQ({ instr:'Skriv svaret i centimeter, bara talet.', prompt:`En pappersrulle är ${L} meter lång. Den delas i ${n} lika långa delar. Hur många centimeter blir varje del?`, answer:ans,
      hints:['Vilken räkning ger längden på en del? Hur många centimeter är 1 meter?',`${L} m = ${L * 100} cm. Räkna ${L * 100} : ${n}.`],
      solution:`${L} m = ${L * 100} cm. ${L * 100} : ${n} = ${ans}. Varje del blir ${ans} cm, alltså ${fmt(ans / 100)} m.`,
      wrongs:[[L / n, `Det är svaret i meter. Hur många centimeter är det?`]] }); },
  uppNer(){ const s = pick(SITUATION);
    return choiceQ({ instr:'Välj hur svaret ska tolkas.', prompt:`Du räknar och svaret i matematiken blir ett decimaltal. Frågan är: ”${s.t}” Hur ska du tolka svaret?`, options:Object.values(AVR), answer:AVR[s.typ],
      hints:['Tänk på verkligheten. Kan svaret vara en del av något? Och måste allt få plats?', 'Om allt måste få plats avrundar du uppåt. Om bara hela saker räknas avrundar du nedåt. Om svaret kan vara en del behåller du decimalen.'],
      solution:`${AVR[s.typ]}. ${s.why}`,
      diagnose: () => 'Inte riktigt. Tänk på vad svaret betyder i verkligheten. Kan det vara en del av något?' }); },

  /* Spår 2 */
  sammaRakning(){ let a, b; do { a = pick([100, 120, 150, 200, 250]); b = pick([30, 40, 45, 60, 70]); } while (a % b === 0 || a % b < 4 || b > a / 2);
    const upp = Math.ceil(a / b), ner = Math.floor(a / b), malUpp = Math.random() < .5, mal = malUpp ? upp : ner;
    const sBuss = `${a} elever ska åka minibuss. Varje minibuss har ${b} platser. Hur många minibussar behövs?`;
    const sPeng = `Du har ${a} kr. En biljett kostar ${b} kr. Hur många biljetter kan du köpa?`;
    const sRep = `Ett rep som är ${a} m delas i ${b} lika långa delar. Hur lång blir varje del?`;
    const ratt = malUpp ? sBuss : sPeng;
    return choiceQ({ instr:'Välj den situation som passar.', prompt:`Alla tre situationerna löses med räkningen ${kvotTxt(a, b)}. I vilken situation är svaret ${mal} i verkligheten?`, options:[sBuss, sPeng, sRep], answer:ratt,
      hints:['Tolka svaret i varje situation. Ska du avrunda uppåt, nedåt eller behålla decimalen?',`Där alla måste få plats avrundar du uppåt till ${upp}. Där bara hela saker räknas avrundar du nedåt till ${ner}.`],
      solution:`Minibussarna: alla ska få plats, så det blir ${upp}. Biljetterna: pengarna räcker bara till ${ner} hela. Repet: varje del blir ${near(r2(a / b), a / b) ? '' : 'ungefär '}${fmt(r2(a / b))} m. Svaret ${mal} passar därför till: ”${ratt}”`,
      diagnose: raw => raw === sRep ? 'En längd kan vara ett decimaltal. Där behåller du decimalen. Vilken situation avrundas till ett heltal?' : 'Inte riktigt. Ska svaret i den situationen avrundas uppåt eller nedåt?' }); },
  restCm(){ let L, b; do { L = rnd(3, 6); b = pick([40, 60, 70, 80, 90]); } while ((L * 100) % b === 0);
    const hela = Math.floor(L * 100 / b), rest = L * 100 - hela * b, dec = Math.round((L * 100 / b - hela) * 100);
    return numQ({ instr:'Skriv svaret i centimeter, bara talet.', prompt:`Ett snöre är ${L} meter långt. Du klipper bitar som är ${b} cm. Hur många centimeter blir över när du har klippt så många hela bitar som möjligt?`, answer:rest,
      hints:['Först: hur många hela bitar får du? Sedan: hur långt är det som är kvar?',`${L * 100} : ${b} ≈ ${fmt(r2(L * 100 / b))}, alltså ${hela} hela bitar. De är ${hela} · ${b} = ${hela * b} cm tillsammans.`],
      solution:`${L} m = ${L * 100} cm. ${L * 100} : ${b} ≈ ${fmt(r2(L * 100 / b))}, så du får ${hela} hela bitar. ${hela} · ${b} = ${hela * b} cm. ${L * 100} − ${hela * b} = ${rest} cm blir över.`,
      wrongs:[[hela, 'Det är antalet hela bitar. Hur många centimeter blir kvar av snöret?'], ...(dec !== rest ? [[dec, `Decimalerna i ${fmt(r2(L * 100 / b))} är inte centimeter. Hur många centimeter går åt till ${hela} bitar?`]] : [])] }); },
  farg(){ let l, h, c, behov; do { l = rnd(3, 7); h = pick([2.4, 2.5]); c = pick([6, 8, 10]); behov = r2(l * h * 2 / c); } while (Number.isInteger(behov));
    const ans = Math.ceil(behov), yta = r2(l * h);
    return numQ({ instr:BARA, prompt:`En vägg är ${l} m lång och ${fmt(h)} m hög. Den ska målas två gånger. En liter färg räcker till ${c} m². Färgen finns i burkar med 1 liter. Hur många burkar behövs?`, answer:ans,
      hints:['Ta det i steg. Hur stor är väggen, och hur stor yta ska målas totalt?',`Väggen är ${l} · ${fmt(h)} = ${fmt(yta)} m². Två gånger blir ${fmt(2 * yta)} m². Räkna ${fmt(2 * yta)} : ${c}.`],
      solution:`Väggen: ${l} · ${fmt(h)} = ${fmt(yta)} m². Två gånger: ${fmt(2 * yta)} m². Färg: ${fmt(2 * yta)} : ${c} ${near(behov, 2 * yta / c) ? '=' : '≈'} ${fmt(behov)} liter. Det räcker inte med ${st(Math.floor(behov), 'burk', 'burkar')}, så det behövs ${ans} burkar.`,
      wrongs:[[Math.ceil(yta / c), 'Väggen ska målas två gånger. Hur stor yta blir det då?'],[Math.floor(behov), `Räcker ${Math.floor(behov)} liter till ${fmt(behov)} liter?`], ...ungef(behov, 'Det är svaret i matematiken. Färgen finns bara i hela burkar.')] }); },
  paket(){ let n, k, p; do { n = rnd(30, 140); k = pick([6, 8, 10, 12]); p = pick([19, 24, 29, 35]); } while (n % k === 0 || n % k > k - 2);
    const ant = Math.ceil(n / k), ans = ant * p, sak = pick(['muggar', 'tallrikar', 'servetter']);
    return numQ({ instr:'Skriv svaret i kronor, bara talet.', prompt:`Till en skolfest behövs ${n} ${sak}. De säljs i paket med ${k} st för ${p} kr. Hur mycket kostar det att köpa så många paket som behövs?`, answer:ans,
      hints:['Hur många paket behövs? Ska du avrunda uppåt eller nedåt?',`${kvotTxt(n, k)}. Det behövs ${ant} paket. Vad kostar de?`],
      solution:`${kvotTxt(n, k)}. Alla ska få, så det behövs ${ant} paket. ${ant} · ${p} = ${ans} kr.`,
      wrongs:[[(ant - 1) * p, `Med ${ant - 1} paket får du ${(ant - 1) * k} ${sak}. Räcker det?`],[Math.round(n / k * p), 'Du kan inte köpa en del av ett paket. Hur många hela paket behövs?']] }); },

  /* Spår 3 */
  billigastFarg(){ let l, h, c, behov; do { l = rnd(4, 9); h = pick([2.4, 2.5]); c = pick([6, 8]); behov = r2(l * h * 2 / c); } while (Number.isInteger(behov) || Math.ceil(behov) < 4);
    const L = Math.ceil(behov), p1 = pick([110, 120, 130]), p3 = pick([270, 300, 320].filter(x => x < 3 * p1));
    let best = Infinity, bestA = 0;
    for (let a = 0; a <= Math.ceil(L / 3); a++) { const kost = a * p3 + Math.max(0, L - 3 * a) * p1; if (kost < best) { best = kost; bestA = a; } }
    const bestB = Math.max(0, L - 3 * bestA), bara1 = L * p1, bara3 = Math.ceil(L / 3) * p3;
    const kop = [bestA ? st(bestA, 'burk med 3 liter', 'burkar med 3 liter') : '', bestB ? st(bestB, 'burk med 1 liter', 'burkar med 1 liter') : ''].filter(Boolean).join(' och ');
    return numQ({ instr:'Skriv svaret i kronor, bara talet.', prompt:`En vägg är ${l} m lång och ${fmt(h)} m hög och ska målas två gånger. En liter färg räcker till ${c} m². En burk med 1 liter kostar ${p1} kr och en burk med 3 liter kostar ${p3} kr. Vad kostar färgen om du köper så billigt som möjligt?`, answer:best,
      hints:['Hur många liter behövs? Pröva sedan olika sätt att köpa dem.',`Det behövs ${near(behov, 2 * l * h / c) ? '' : 'ungefär '}${fmt(behov)} liter, alltså minst ${L} liter. Jämför till exempel bara små burkar, bara stora burkar och en blandning.`],
      solution:`Ytan: ${l} · ${fmt(h)} · 2 = ${fmt(r2(2 * l * h))} m². Färg: ${fmt(r2(2 * l * h))} : ${c} ${near(behov, 2 * l * h / c) ? '=' : '≈'} ${fmt(behov)} liter, alltså minst ${L} liter. Bara 1-litersburkar: ${numSp(bara1)} kr. Bara 3-litersburkar: ${numSp(bara3)} kr. Billigast är ${kop}: ${numSp(best)} kr.`,
      wrongs:[[bara1, 'Det är priset med bara små burkar. Kan stora burkar bli billigare?'],[bara3, 'Det är priset med bara stora burkar. Kan en blandning bli billigare?'], ...(Math.ceil(l * h / c) ? [[Math.ceil(l * h / c) * p1, 'Väggen ska målas två gånger. Hur många liter behövs då?']] : [])].filter(w => w[0] !== best) }); },
  vilkenSituation(){ let a, b; do { a = pick([50, 70, 90, 100, 130, 150]); b = pick([8, 12, 15, 20]); } while (a % b === 0 || new Set([Math.ceil(a / b), Math.floor(a / b), a % b]).size < 3);
    const typ = pick(['upp', 'ner', 'rest']), svar = { upp:Math.ceil(a / b), ner:Math.floor(a / b), rest:a % b }[typ];
    const S = {
      upp:`${a} personer ska sitta vid bord med ${b} platser. Hur många bord behövs?`,
      ner:`Du har ${a} kr och köper så många pennor som möjligt för ${b} kr styck. Hur många pennor får du?`,
      rest:`Du har ${a} kr och köper så många pennor som möjligt för ${b} kr styck. Hur många kronor får du kvar?`
    };
    return choiceQ({ instr:'Välj den situation som passar.', prompt:`Räkningen är ${kvotTxt(a, b)}. I vilken situation blir svaret ${svar} i verkligheten?`, options:Object.values(S), answer:S[typ],
      hints:['Tolka svaret i varje situation. Vad betyder decimalerna där?',`Bord: alla ska sitta, så ${Math.ceil(a / b)}. Pennor: bara hela pennor, så ${Math.floor(a / b)}. Pengar kvar: ${a} − ${Math.floor(a / b)} · ${b}.`],
      solution:`Borden: alla ska få plats, så ${Math.ceil(a / b)} bord. Pennorna: ${Math.floor(a / b)} hela pennor. Pengarna kvar: ${a} − ${Math.floor(a / b) * b} = ${a % b} kr. Svaret ${svar} passar till: ”${S[typ]}”`,
      diagnose: () => 'Inte riktigt. Räkna ut svaret i verkligheten för den situationen. Blir det samma tal?' }); },
  bowling(){ let N, p, q, A, B; do { N = rnd(20, 32); p = pick([60, 70, 80]); q = pick([300, 350, 400, 450]); A = N * p; B = Math.ceil(N / 6) * q; } while (A === B || N % 6 === 0);
    const best = Math.min(A, B), banor = Math.ceil(N / 6);
    return numQ({ instr:'Skriv svaret i kronor, bara talet.', prompt:`Klassen är ${N} personer och ska bowla. Hall A kostar ${p} kr per person. Hall B kostar ${q} kr per bana, och högst 6 personer får plats på en bana. Vad kostar det billigare alternativet?`, answer:best,
      hints:['Räkna ut båda. Hur många banor behövs i hall B?',`Hall A: ${N} · ${p}. Hall B: ${kvotTxt(N, 6)}, så ${banor} banor. ${banor} · ${q}.`],
      solution:`Hall A: ${N} · ${p} = ${numSp(A)} kr. Hall B: ${kvotTxt(N, 6)}, alla ska få plats, så ${banor} banor. ${banor} · ${q} = ${numSp(B)} kr. Billigare är hall ${A < B ? 'A' : 'B'}: ${numSp(best)} kr.`,
      wrongs:[[Math.max(A, B), 'Det är det dyrare alternativet. Vilket är billigare?'],[Math.floor(N / 6) * q, `Får alla ${N} plats på ${Math.floor(N / 6)} banor?`]].filter(w => w[0] !== best) }); },
  bakning(){ let N, pl, t; do { N = rnd(40, 140); pl = pick([20, 24, 30]); t = pick([10, 12, 15]); } while (N % pl === 0 || N % pl > pl - 3);
    const plat = Math.ceil(N / pl), ans = plat * t;
    return numQ({ instr:'Skriv svaret i minuter, bara talet.', prompt:`Klassen ska baka ${N} bullar till en loppis. På en plåt får ${pl} bullar plats. Ugnen tar en plåt i taget, och varje plåt ska vara i ugnen i ${t} minuter. Hur många minuter tar det att grädda alla bullarna?`, answer:ans,
      hints:['Hur många plåtar behövs? Tänk på de bullar som blir över.',`${kvotTxt(N, pl)}. Det blir ${plat} plåtar. Varje plåt tar ${t} minuter.`],
      solution:`${kvotTxt(N, pl)}. Alla bullar ska gräddas, så det blir ${plat} plåtar, fast den sista inte är full. ${plat} · ${t} = ${ans} minuter.`,
      wrongs:[[(plat - 1) * t, `Med ${st(plat - 1, 'plåt', 'plåtar')} blir ${st(N - (plat - 1) * pl, 'bulle', 'bullar')} kvar. Ska de också gräddas?`], ...ungef(N / pl * t, 'Ugnen tar en hel plåt i taget, även om den inte är full. Hur många plåtar blir det?'), [Math.round(N / pl * t), 'Ugnen tar en hel plåt i taget, även om den inte är full. Hur många plåtar blir det?']] }); }
};

/* ---------- Del 2: Hitta det allmänna (matematik-ak7-generalisera) ---------- */
const SAKER = [['sticka', 'stickor'], ['ruta', 'rutor'], ['kula', 'kulor'], ['tändsticka', 'tändstickor']];
/* Påståenden om udda och jämna tal: sant eller falskt, med exempel */
const PASTAENDE = [
  { p:'Jämnt + jämnt blir alltid jämnt.', sant:true, ex:() => { const a = 2 * rnd(2, 20), b = 2 * rnd(2, 20); return `${a} + ${b} = ${a + b}`; }, why:'Två tal som består av par blir tillsammans bara par.' },
  { p:'Udda · udda blir alltid jämnt.', sant:false, ex:() => { const a = 2 * rnd(1, 6) + 1, b = 2 * rnd(1, 6) + 1; return `${a} · ${b} = ${a * b}`; }, why:'Udda · udda blir alltid udda.' },
  { p:'Ett heltal gånger 2 blir alltid jämnt.', sant:true, ex:() => { const a = rnd(3, 40); return `${a} · 2 = ${2 * a}`; }, why:'Gånger 2 betyder att talet består av par.' },
  { p:'Udda + udda blir alltid udda.', sant:false, ex:() => { const a = 2 * rnd(1, 20) + 1, b = 2 * rnd(1, 20) + 1; return `${a} + ${b} = ${a + b}`; }, why:'De två ensamma blir ett nytt par, så summan blir jämn.' },
  { p:'Jämnt · udda blir alltid jämnt.', sant:true, ex:() => { const a = 2 * rnd(1, 6), b = 2 * rnd(1, 6) + 1; return `${a} · ${b} = ${a * b}`; }, why:'Det jämna talet består av par, och par gånger ett tal blir par.' },
  { p:'Udda + jämnt blir alltid jämnt.', sant:false, ex:() => { const a = 2 * rnd(1, 20) + 1, b = 2 * rnd(1, 20); return `${a} + ${b} = ${a + b}`; }, why:'Den ensamma i det udda talet får inget par, så summan blir udda.' }
];
/* Påståenden som är falska, med ett motexempel och två exempel där påståendet stämmer */
const MOTEX = [
  { p:'Alla tal som kan delas med 2 kan också delas med 4.', mot:() => String(pick([6, 10, 14, 18, 22])), bra:() => shuffle(['8', '12', '16', '20', '24']).slice(0, 2), why:x => `${x} kan delas med 2 men inte med 4` },
  { p:'Ett tal gånger sig självt blir alltid större än talet.', mot:() => pick(['1', '0,5']), bra:() => shuffle(['3', '5', '7', '10']).slice(0, 2), why:x => x === '1' ? '1 · 1 = 1, och det är inte större än 1' : '0,5 · 0,5 = 0,25, och det är mindre än 0,5' },
  { p:'Två tal gånger varandra blir alltid mer än de två talen lagda ihop.', mot:() => pick(['1 och 5', '2 och 2', '1 och 8']), bra:() => shuffle(['3 och 4', '4 och 5', '3 och 6', '5 och 5']).slice(0, 2),
    why:x => { const [a, b] = x.split(' och ').map(Number); return `${a} · ${b} = ${a * b} och ${a} + ${b} = ${a + b}. Produkten är inte större`; } },
  { p:'Alla tal som slutar på 6 kan delas med 6.', mot:() => String(pick([16, 26, 46, 56])), bra:() => shuffle(['36', '66', '96']).slice(0, 2), why:x => `${x} : 6 blir inte ett heltal` }
];
/* Formler för antal platser vid n bord i rad. Rätt: 2n + 2. */
const FORMEL_RATT = ['2(n + 1)', '2n + 2', '4n − 2(n − 1)', '4 + 2(n − 1)'];
const FORMEL_FEL = ['4n − 2', '2n + 1', '4(n − 1)', 'n + 4'];
const formelVarde = (f, n) => ({ '2(n + 1)':2*(n+1), '2n + 2':2*n+2, '4n − 2(n − 1)':4*n-2*(n-1), '4 + 2(n − 1)':4+2*(n-1), '4n − 2':4*n-2, '2n + 1':2*n+1, '4(n − 1)':4*(n-1), 'n + 4':n+4 })[f];

const G = {
  /* Spår 1 */
  bordPlatser(){ const n = rnd(5, 15), ans = 2 * n + 2;
    return numQ({ instr:BARA, prompt:`Bilden visar bord i en rad. Hur många platser blir det vid ${n} bord?`, answer:ans, figure:bordFig(),
      hints:['Hur många nya platser kommer till varje gång du lägger till ett bord?',`Varje bord har 2 platser på långsidorna, och så finns det 2 platser på kortsidorna. Räkna 2 · ${n} + 2.`],
      solution:`Varje nytt bord ger 2 nya platser. Regeln: antal platser = 2 · antal bord + 2. ${n} bord: 2 · ${n} + 2 = ${ans} platser.`,
      wrongs:[[4 * n, 'När borden står ihop försvinner platserna mellan dem. Hur många nya platser ger varje bord?'],[2 * n, 'Glöm inte stolarna på de två kortsidorna.']] }); },
  treIRad(){ const a = rnd(5, 60);
    return numQ({ instr:BARA, prompt:`Påstående: summan av tre tal i rad kan alltid delas med 3. Pröva med talen ${a}, ${a + 1} och ${a + 2}. Lägg ihop dem och dela summan med 3. Vilket tal får du?`, answer:a + 1,
      hints:['Börja med summan. Vad blir de tre talen tillsammans?',`${a} + ${a + 1} + ${a + 2} = ${3 * a + 3}. Räkna ${3 * a + 3} : 3.`],
      solution:`${a} + ${a + 1} + ${a + 2} = ${3 * a + 3}. ${3 * a + 3} : 3 = ${a + 1}. Du får talet i mitten. Det gäller alla tre tal i rad.`,
      wrongs:[[3 * a + 3, 'Det är summan. Dela den med 3.']] }); },
  santFalskt(){ const P = pick(PASTAENDE), ex = P.ex(), opt = ['Sant', 'Falskt', 'Sant bara för små tal'];
    return choiceQ({ instr:'Välj sant eller falskt.', prompt:`Påstående: ”${P.p}” Stämmer det?`, options:opt, answer:P.sant ? 'Sant' : 'Falskt',
      hints:['Pröva påståendet med några egna tal. Stämmer det varje gång?',`Till exempel ${ex}. Är svaret udda eller jämnt?`],
      solution:`${P.sant ? 'Sant' : 'Falskt'}. Till exempel ${ex}. ${P.why}${P.sant ? '' : ' Ett enda exempel som inte stämmer räcker för att påståendet ska vara falskt.'}`,
      diagnose: () => 'Inte riktigt. Pröva med två udda och två jämna tal. Stämmer påståendet varje gång?' }); },
  mallRegel(){ const d = rnd(2, 5), s = d + rnd(1, 5), m = s - d, [en, fl] = pick(SAKER);
    return numQ({ instr:BARA, prompt:`Ett mönster växer så här: figur 1 har ${s} ${fl}, figur 2 har ${s + d} och figur 3 har ${s + 2 * d}. Regeln är: antal ${fl} = ${d} · figurens nummer + ☐. Vilket tal ska stå i rutan?`, answer:m,
      hints:['Pröva regeln med figur 1. Vad blir ' + d + ' · 1, och hur många fattas?',`${d} · 1 = ${d}. Figur 1 har ${s}. ${s} − ${d} = ?`],
      solution:`${d} · 1 = ${d}, och figur 1 har ${s}. Det fattas ${s} − ${d} = ${m}. Regeln: antal = ${d} · nummer + ${m}. Kontroll med figur 3: ${d} · 3 + ${m} = ${s + 2 * d}.`,
      wrongs:[[s, `Pröva: ${d} · 1 + ${s} = ${d + s}. Stämmer det med figur 1?`],[d, `${d} är hur många som kommer till varje gång. Vad fattas när du har räknat ${d} · 1?`]] }); },

  /* Spår 2 */
  bordBak(){ const P = rnd(20, 70), ans = Math.ceil((P - 2) / 2), jamn = P % 2 === 0;
    return numQ({ instr:BARA, prompt:`Borden står i en rad som på bilden. Regeln är: antal platser = 2 · antal bord + 2. Hur många bord behövs för att ${P} personer ska få plats?`, answer:ans, figure:bordFig(),
      hints:['Använd regeln baklänges. Börja med att ta bort de 2 platserna på kortsidorna.',`${P} − 2 = ${P - 2}. Dela med 2.${jamn ? '' : ' Tolka svaret: ska alla få plats?'}`],
      solution: jamn ? `2 · bord + 2 = ${P}. 2 · bord = ${P - 2}. Bord = ${P - 2} : 2 = ${ans}. Kontroll: 2 · ${ans} + 2 = ${P}.`
        : `${P} − 2 = ${P - 2}. ${P - 2} : 2 = ${fmt((P - 2) / 2)}. ${Math.floor((P - 2) / 2)} bord ger bara ${2 * Math.floor((P - 2) / 2) + 2} platser, så det behövs ${ans} bord. Då blir en plats tom.`,
      wrongs:[[P / 2, 'Pröva ditt svar i regeln. Blir det rätt antal platser?'],[Math.floor(P / 4), 'Bord som står ihop har inte 4 platser var. Använd regeln baklänges.'], ...(jamn ? [] : [[Math.floor((P - 2) / 2), 'Får alla plats med så många bord? Räkna 2 · bord + 2.']])] }); },
  uttryckN(){ const d = rnd(2, 6), m = rnd(1, 8), s = d + m, [en, fl] = pick(SAKER), seq = [1, 2, 3, 4].map(n => d * n + m);
    return choiceQ({ instr:'Välj rätt uttryck.', prompt:`Figur 1 har ${s} ${fl}, figur 2 har ${seq[1]}, figur 3 har ${seq[2]} och figur 4 har ${seq[3]}. Vilket uttryck ger antalet ${fl} i figur n?`,
      options:[`${d}n + ${m}`, `n + ${d}`, `${s}n + ${d}`, `${d}n + ${s}`], answer:`${d}n + ${m}`,
      hints:['Hur många fler blir det för varje ny figur? Det talet står framför n.',`Det blir ${d} fler varje gång, så uttrycket börjar med ${d}n. När n = 1 blir ${d}n = ${d}. Hur många fattas för att få ${s}?`],
      solution:`Det blir ${d} fler varje gång, alltså ${d}n. När n = 1 är ${d}n = ${d}, men figur 1 har ${s}. Lägg till ${m}: ${d}n + ${m}. Kontroll med n = 3: ${d} · 3 + ${m} = ${seq[2]}.`,
      diagnose: () => 'Pröva uttrycket: sätt in n = 1 och n = 2. Får du de två första figurerna?' }); },
  treAlgebra(){ const mitt = Math.random() < .5;
    if (mitt) return choiceQ({ instr:'Välj rätt uttryck.', prompt:'Tre tal i rad. Kalla talet i mitten m. Då är talen m − 1, m och m + 1. Vad blir summan förenklad?', options:['3m', '3m + 3', 'm + 3', '3m − 1'], answer:'3m',
      hints:['Lägg ihop alla m för sig och alla tal för sig.','m + m + m = 3m. −1 och +1 tar ut varandra.'],
      solution:'(m − 1) + m + (m + 1) = 3m. Summan är 3 gånger talet i mitten. Därför kan den alltid delas med 3.',
      diagnose: () => 'Lägg ihop talen för sig: −1 + 1. Vad blir det?' });
    return choiceQ({ instr:'Välj rätt uttryck.', prompt:'Tre tal i rad. Kalla det första talet n. Då är talen n, n + 1 och n + 2. Vad blir summan förenklad?', options:['3n + 3', '3n + 2', 'n + 3', '3n'], answer:'3n + 3',
      hints:['Lägg ihop alla n för sig och alla tal för sig.','n + n + n = 3n. 1 + 2 = 3.'],
      solution:'n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1). Summan är 3 gånger talet i mitten, n + 1. Därför kan den alltid delas med 3.',
      diagnose: () => 'Räkna hur många n det finns, och lägg sedan ihop talen 1 och 2.' }); },
  motexempel(){ const M = pick(MOTEX), mot = M.mot(), bra = M.bra();
    return choiceQ({ instr:'Välj det exempel som visar att påståendet är falskt.', prompt:`Påstående: ”${M.p}” Vilket exempel är ett motexempel?`, options:[mot, ...bra], answer:mot,
      hints:['Pröva påståendet med varje exempel. Stämmer det?','Ett motexempel är ett exempel där påståendet inte stämmer. Ett enda räcker.'],
      solution:`${cap(M.why(mot))}. Det är ett motexempel. De andra exemplen stämmer med påståendet, men exempel kan aldrig visa att något alltid gäller.`,
      diagnose: () => 'Inte riktigt. Det exemplet stämmer med påståendet. Vilket exempel stämmer inte?' }); },

  /* Spår 3 */
  tvaFormler(){ /* fall: vem som har rätt (båda, bara A eller bara B) */
    const [A, B] = tvaNamn(), fall = pick(['bada', 'A', 'B']);
    const [fA, fB] = shuffle(FORMEL_RATT).slice(0, 2), felF = pick(FORMEL_FEL);
    const formA = fall === 'B' ? felF : fA, formB = fall === 'A' ? felF : fB;
    const opt = { bada:'Båda formlerna stämmer', A:`Bara ${A}s formel stämmer`, B:`Bara ${B}s formel stämmer` };
    const kontroll = f => `${f}: n = 1 ger ${formelVarde(f, 1)} och n = 2 ger ${formelVarde(f, 2)}`;
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Borden står i rad som på bilden: 1 bord ger 4 platser, 2 bord ger 6 och 3 bord ger 8. ${A} skriver antalet platser vid n bord som ${formA}. ${B} skriver ${formB}. Vem har rätt?`,
      options:Object.values(opt), answer:opt[fall], figure:bordFig(),
      hints:['Pröva båda formlerna med n = 1 och n = 2. Ger de 4 och 6?','Du kan också förenkla formlerna. Blir de 2n + 2?'],
      solution:`${kontroll(formA)}. ${kontroll(formB)}. Rätt är 4 och 6. ${fall === 'bada' ? 'Båda formlerna kan förenklas till 2n + 2. De beskriver samma mönster på olika sätt.' : `${felF} ger fel antal och kan inte förenklas till 2n + 2.`}`,
      diagnose: () => 'Inte riktigt. Sätt in n = 1 och n = 2 i båda formlerna. Vilka ger 4 och 6?' }); },
  kanDetBli(){ const P = rnd(31, 99), jamn = P % 2 === 0, ja = `Ja, med ${jamn ? (P - 2) / 2 : (P - 1) / 2} bord`;
    const nejJ = 'Nej, för 2n + 2 är alltid ett jämnt tal', nejU = 'Nej, för 2n + 2 är alltid ett udda tal';
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`Borden står i rad som på bilden, och antalet platser vid n bord är 2n + 2. Kan det bli exakt ${P} platser?`, options:[ja, nejJ, nejU], answer:jamn ? ja : nejJ, figure:bordFig(),
      hints:['Är 2n + 2 udda eller jämnt? Pröva med några n.',`Lös 2n + 2 = ${P}. Blir n ett heltal?`],
      solution: jamn ? `2n + 2 = ${P} ger 2n = ${P - 2} och n = ${(P - 2) / 2}. Kontroll: 2 · ${(P - 2) / 2} + 2 = ${P}. Det går med ${(P - 2) / 2} bord.`
        : `2n + 2 = 2(n + 1) är alltid jämnt. ${P} är udda, så det kan aldrig bli exakt ${P} platser. ${(P - 1) / 2} bord ger ${P + 1} platser.`,
      diagnose: raw => raw === nejU ? 'Pröva: 1 bord ger 4, 2 bord ger 6. Är det udda tal?' : jamn ? `Lös 2n + 2 = ${P}. Går det?` : `Pröva: 2 · ${(P - 1) / 2} + 2. Blir det ${P}?` }); },
  talIRad(){ const k = pick([4, 5, 6, 7]), ans = k * (k - 1) / 2, termer = Array.from({ length:k }, (_, i) => i ? `(n + ${i})` : 'n').join(' + ');
    const delbar = k % 2 === 1;
    return numQ({ instr:BARA, prompt:`${k} tal i rad börjar med n. Summan är ${termer}. Den kan skrivas ${k}n + ☐. Vilket tal ska stå i rutan?`, answer:ans,
      hints:['Hur många n finns det? Lägg sedan ihop talen som inte har n.',`Talen utan n är ${Array.from({ length:k - 1 }, (_, i) => i + 1).join(' + ')}.`],
      solution:`Det finns ${k} n, och ${Array.from({ length:k - 1 }, (_, i) => i + 1).join(' + ')} = ${ans}. Summan är ${k}n + ${ans}. ${delbar ? `${ans} kan delas med ${k}, så summan av ${k} tal i rad kan alltid delas med ${k}.` : `${ans} kan inte delas med ${k}, så summan av ${k} tal i rad kan aldrig delas med ${k}.`}`,
      wrongs:[[k, `${k} är antalet n. Vad blir talen utan n tillsammans?`],[k * (k + 1) / 2, `Det första talet är n, utan något tillägg. Vilket är det största tal som läggs till?`]] }); },
  exempelBevis(){ const N = namn(), P = pick(PASTAENDE.filter(x => x.sant)), fall = pick(['exempel', 'motexempel', 'algebra']);
    const opt = ['Att påståendet alltid gäller', 'Att påståendet inte alltid gäller', 'Att det stämmer i exemplen, men inte säkert alltid'];
    const F = {
      exempel:{ txt:`${N} har prövat påståendet ”${P.p}” med fem exempel, och det stämde varje gång.`, svar:opt[2], why:'Exempel kan visa att något stämmer i just de fallen, men inte för alla tal. Det kan finnas ett tal som ingen har prövat.' },
      motexempel:{ txt:`${N} har prövat påståendet ”Summan av två tal i rad är alltid jämn.” och hittat att 4 + 5 = 9.`, svar:opt[1], why:'Ett enda motexempel räcker för att visa att ett påstående inte alltid gäller. 9 är udda.' },
      algebra:{ txt:`${N} vill visa påståendet ”Udda + udda blir alltid jämnt.” ${N} kallar två udda tal 2a + 1 och 2b + 1 och visar att summan är 2a + 2b + 2 = 2(a + b + 1).`, svar:opt[0], why:'Algebran gäller för alla heltal a och b. 2(a + b + 1) är 2 gånger ett heltal, alltså alltid jämnt. Det är ett bevis.' }
    }[fall];
    return choiceQ({ instr:'Välj det som stämmer.', prompt:`${F.txt} Vad har ${N} visat?`, options:opt, answer:F.svar,
      hints:['Vad kan exempel visa, och vad kan de inte visa? Vad visar ett motexempel?','Exempel visar bara de fall du har prövat. Ett motexempel visar att något inte alltid gäller. Algebra med variabler gäller för alla tal.'],
      solution:`${F.svar}. ${F.why}`,
      diagnose: () => 'Inte riktigt. Fråga dig: gäller det som visats för alla tal, eller bara för några?' }); }
};

omrade({
  arskurs:7, amne:'matematik', omrade:'problemlosning', namn:'Problemlösning',
  vadKanDu:[
    { del:'matematik-ak7-fran-verklighet', spar:1, uppgift:FV.bussar },
    { del:'matematik-ak7-generalisera', spar:1, uppgift:G.bordPlatser },
    { del:'matematik-ak7-fran-verklighet', spar:2, uppgift:FV.restCm },
    { del:'matematik-ak7-generalisera', spar:2, uppgift:G.uttryckN },
    { del:'matematik-ak7-fran-verklighet', spar:3, uppgift:FV.billigastFarg },
    { del:'matematik-ak7-generalisera', spar:3, uppgift:G.talIRad }
  ],
  delar:{
    'matematik-ak7-fran-verklighet':{
      titel:'Från verklighet till matematik',
      forklaring:[
        'I [[problemlösning]] gör du om en situation till matematik i fyra steg: förstå, översätta, räkna och [[tolka svaret]]. Räkningen kallas en [[matematisk modell]] av situationen.',
        'Svaret i matematiken är inte alltid svaret i verkligheten. 136 personer och bussar med 50 platser ger 136 : 50 = 2,72. Men det behövs 3 bussar.',
        'Ibland ska du [[avrunda]] uppåt, ibland nedåt, och ibland behåller du decimalen. Fråga dig alltid om svaret är [[rimligt]].'
      ],
      exempel:{ titel:'Exempel: 75 stolar i staplar med 8 stolar', steg:['Förstå: det behövs 75 stolar. Varje stapel har 8 stolar.','Översätt: 75 : 8.','Räkna: 75 : 8 ≈ 9,4.','Tolka: 9 staplar ger bara 72 stolar. Det behövs 10 staplar.'] },
      ord:{
        'problemlösning':'Att lösa en uppgift där du själv måste komma på hur du ska räkna.',
        'tolka svaret':'Tänka ut vad svaret betyder i verkligheten.',
        'matematisk modell':'En räkning eller formel som beskriver en situation i verkligheten.',
        'avrunda':'Göra ett tal till ett heltal, uppåt eller nedåt.',
        'rimligt':'Ett svar som kan stämma i verkligheten.'
      },
      antal:8,
      spar:{
        1:[FV.bussar, FV.biljetter, FV.delaLika, FV.uppNer],
        2:[FV.sammaRakning, FV.restCm, FV.farg, FV.paket],
        3:[FV.billigastFarg, FV.vilkenSituation, FV.bowling, FV.bakning]
      },
      skriv:{
        uppgift:'Räkningen 100 : 30 ≈ 3,33 kan ge olika svar i verkligheten. Skriv en situation där svaret blir 4 och en situation där svaret blir 3. Förklara varför du avrundar uppåt eller nedåt.',
        checklista:['Har du skrivit två situationer som båda passar till 100 : 30?','Blir svaret 4 i den ena och 3 i den andra?','Har du förklarat varför du avrundar uppåt eller nedåt?','Har du skrivit hela meningar?'],
        exempel:'Du kan börja så här: ”100 elever ska åka minibuss, och varje minibuss har 30 platser …”',
        modell:{
          1:'100 elever ska åka minibuss med 30 platser. Det behövs 4 minibussar, för alla ska få plats. Du har 100 kr och en biljett kostar 30 kr. Du kan köpa 3 biljetter, för pengarna räcker inte till en till.',
          2:'Situation 1: 100 elever ska åka minibuss, och varje minibuss har 30 platser. 100 : 30 ≈ 3,33. 3 minibussar räcker bara till 90 elever, så det behövs 4. Situation 2: Du har 100 kr och en biljett kostar 30 kr. Du kan köpa 3 biljetter och har 10 kr kvar. Pengarna räcker inte till en fjärde biljett, så du avrundar nedåt.',
          3:'Situation 1: 100 elever ska åka minibuss med 30 platser i varje. 100 : 30 ≈ 3,33, men man kan inte beställa en tredjedel av en buss. Alla ska med, så svaret blir 4 minibussar. Situation 2: Du har 100 kr och biljetter kostar 30 kr. Du kan köpa 3 biljetter, och 10 kr blir över. Här avrundar du nedåt, eftersom pengarna inte räcker. Samma räkning ger alltså olika svar beroende på frågan. I en tredje situation, till exempel ett rep på 100 m som delas i 30 delar, skulle man behålla decimalen: 3,33 m.'
        }
      }
    },
    'matematik-ak7-generalisera':{
      titel:'Hitta det allmänna',
      forklaring:[
        'Att [[generalisera]] är att hitta något som gäller alltid, inte bara i ett exempel. Du prövar flera exempel, letar efter ett [[mönster]] och skriver en regel med ord eller med en [[variabel]], till exempel n.',
        'Exempel kan aldrig visa att något alltid gäller. Men ett enda [[motexempel]] visar att det inte gör det.',
        'För att veta att något alltid gäller behövs ett [[resonemang]], till exempel med variabler: tre tal i rad är n, n + 1 och n + 2. Summan är 3n + 3 = 3(n + 1), och det kan alltid delas med 3.'
      ],
      exempel:{ titel:'Exempel: bord i en rad', steg:['1 bord har 4 platser, 2 bord har 6 och 3 bord har 8.','Mönstret: varje nytt bord ger 2 nya platser.','Regeln: antal platser = 2 · antal bord + 2, alltså 2n + 2.','Kontroll: 3 bord ger 2 · 3 + 2 = 8. 100 bord ger 2 · 100 + 2 = 202 platser.'] },
      ord:{
        'generalisera':'Att beskriva något som gäller alltid, inte bara i ett exempel.',
        'mönster':'Något som upprepas eller ändras på samma sätt varje gång.',
        'variabel':'En bokstav, till exempel n, som kan stå för vilket tal som helst.',
        'motexempel':'Ett exempel som visar att ett påstående inte alltid stämmer.',
        'resonemang':'En förklaring i steg som visar varför något stämmer.'
      },
      antal:8,
      spar:{
        1:[G.bordPlatser, G.treIRad, G.santFalskt, G.mallRegel],
        2:[G.bordBak, G.uttryckN, G.treAlgebra, G.motexempel],
        3:[G.tvaFormler, G.kanDetBli, G.talIRad, G.exempelBevis]
      }
    }
  }
});

})();
/* === SLUT: problemlosning === */
