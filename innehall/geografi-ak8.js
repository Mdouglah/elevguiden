/* ==========================================================
   ELEVGUIDEN – GEOGRAFI ÅRSKURS 8
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */

/* === OMRÅDE: geografiska-forhallanden-monster-och-processer === */
/* Geografi åk 8: Geografiska förhållanden, mönster och processer. Talua, Lago, Alva, Berrik och Cano är påhittade. Simeulue, Pinatubo, Mexico City och Nepal är verkliga exempel. */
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
/* Liggande stapeldiagram: STAPLAR('Så långt gled klossen', 'cm', 40, 10, [['trägolv', 30], …]) – max och steg på axeln. Namn på högst 12 tecken. */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };


/* Tre bilder uppifrån: hur två plattor rör sig vid sin gräns. */
const PLATTOR = (() => { const pil = (x1, y1, x2, y2) => { const v = Math.atan2(y2 - y1, x2 - x1), h = a => `${(x2 + 9 * Math.cos(v + a)).toFixed(1)},${(y2 + 9 * Math.sin(v + a)).toFixed(1)}`;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="3"/><polygon points="${h(0)} ${h(2.2)} ${h(-2.2)}" fill="currentColor"/>`; };
  const ruta = (x, n, p) => `<rect x="${x + 4}" y="5" width="38" height="84" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="1.5"/><rect x="${x + 48}" y="5" width="38" height="84" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="1.5"/>${p}<text x="${x + 45}" y="110" text-anchor="middle">Bild ${n}</text>`;
  return { figure:`<svg viewBox="0 0 300 118" role="img" aria-label="Tre bilder av två plattor, sedda uppifrån. Bild A: pilarna pekar bort från varandra. Bild B: pilarna pekar mot varandra. Bild C: den ena pilen pekar uppåt och den andra nedåt.">${ruta(5, 'A', pil(37, 47, 21, 47) + pil(63, 47, 79, 47))}${ruta(105, 'B', pil(113, 47, 131, 47) + pil(187, 47, 169, 47))}${ruta(205, 'C', pil(228, 66, 228, 32) + pil(272, 28, 272, 62))}</svg>` }; })();
/* Ön Talua. 1 km = 1 enhet. Plattgränsen ligger ute i havet, 35 km från västkusten. */
const TALUA = { figure:`<svg viewBox="0 0 300 200" role="img" aria-label="Karta över ön Talua. En streckad linje visar en plattgräns i havet väster om ön. Plats A ligger på västkusten, närmast plattgränsen. Plats B ligger inne på ön, ungefär 80 kilometer från plattgränsen. Plats D ligger också inne på ön, ungefär 175 kilometer från plattgränsen. Plats C ligger på östkusten, längst från plattgränsen. Norr är uppåt."><line x1="40" y1="8" x2="40" y2="158" stroke="currentColor" stroke-width="3" stroke-dasharray="9 6"/><text x="4" y="177">plattgräns</text><ellipse cx="175" cy="84" rx="100" ry="66" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="1.5"/>${[['A', 83, 92], ['B', 120, 62], ['C', 267, 92], ['D', 215, 76]].map(([n, x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="currentColor"/><text x="${n === 'C' ? x - 9 : x + 9}" y="${y + 5}"${n === 'C' ? ' text-anchor="end"' : ''}>${n}</text>`).join('')}<text x="8" y="70">hav</text><line x1="190" y1="182" x2="240" y2="182" stroke="currentColor" stroke-width="2.5"/><line x1="190" y1="177" x2="190" y2="187" stroke="currentColor" stroke-width="2"/><line x1="240" y1="177" x2="240" y2="187" stroke="currentColor" stroke-width="2"/><text x="248" y="187">50 km</text></svg>` };
const TVASTADER = TEXT('Samma skalv, två städer (skriven för övningen)',
  'En tisdag i mars skakar marken i Norra Lago och Södra Lago. Städerna ligger lika långt från platsen där skalvet börjar. Skakningen är lika stark i båda.',
  'I Norra Lago gäller hårda byggregler sedan 40 år. Husen har stommar av stål som kan svaja. Där går några fönster sönder.',
  'I Södra Lago är många hus byggda av tegel innan det fanns regler. Kommunen har velat förstärka dem, men pengarna har inte räckt. Där får många väggar sprickor. Ingen blir skadad, för alla har övat och vet vart de ska gå.');
const SANGEN = TEXT('Sången om vågorna',
  'Simeulue är en ö i Indonesien. År 1907 kom en jordbävning, och sedan sköljde stora vågor in över ön. De som var med ville att barnen aldrig skulle glömma det. De gjorde sånger och berättelser om det som hade hänt.',
  'I sångerna finns ett eget ord för vågorna: smong. Budskapet är enkelt. Om marken skakar kraftigt och havet sedan drar sig tillbaka, vänta inte. Spring upp på höjderna. Sångerna sjöngs för barn i nästan hundra år.',
  'År 2004 skakade marken igen. Det fanns inget tekniskt larm för ön. Men folk ropade ”smong” till varandra och skyndade sig upp mot kullarna. Nästan alla hann undan, trots att ön låg nära platsen där skalvet började.',
  'I dag finns ett varningssystem i Indiska oceanen. Forskare och lärare i Indonesien berättar ändå om sångerna. De menar att teknik och gammal kunskap behövs tillsammans.');

const S1 = [
  V('Bilderna visar två plattor uppifrån. Pilarna visar hur de rör sig. I vilken bild blir det en springa där smält sten kan komma upp?', 'I bild A, för plattorna glider isär.',
    [['I bild B, för plattorna trycks ihop.','Vart pekar pilarna i bild B? Blir det mer eller mindre plats mellan plattorna?'],['I bild C, för plattorna glider i sidled.','Pilarna i bild C pekar längs gränsen. Kommer plattorna då längre från varandra?']],
    ['Vad måste hända med plattorna för att det ska bli en springa?','Följ pilarna med fingret. Var hamnar plattorna om de fortsätter?'],
    'I bild A rör sig plattorna bort från varandra. Smält sten tränger upp i springan och stelnar. Så bildas ny havsbotten mitt i Atlanten.', PLATTOR),
  N('Två plattor glider isär med 3 centimeter per år. Hur många centimeter blir det på 50 år?', 150,
    [[53,'Du har lagt ihop talen. Men plattorna rör sig 3 cm varje år. Vilket räknesätt passar då?'],[47,'Du har dragit bort. Blir avståndet större eller mindre för varje år?'],[15,'Det räcker till 5 år. Hur många år gäller frågan?']],
    ['Hur långt rör sig plattorna på ett år, och hur många år gäller det?','Börja med 10 år. Ta sedan det svaret fem gånger.'],
    '3 · 50 = 150 centimeter, alltså en och en halv meter. Plattor rör sig ungefär så fort som naglar växer. Under miljoner år blir det ändå hela hav.'),
  T('Djupt nere i jorden finns sten som är så het att den har smält. När den kommer ut ur en vulkan heter den lava. Vad heter den innan, när den är kvar nere i jorden?', 'magma', ['magman','en magma'],
    [['lava','Lava är namnet när den har kommit ut. Vilket ord gäller när den är kvar under marken?'],['sten','Den är gjord av sten, men den har smält. Vilket ord har geologer för det?']],
    ['Vilket ord för smält sten hör ihop med det som är under marken?','Ordet har fem bokstäver och börjar på m.'],
    'Den heter magma under marken och lava när den har kommit ut. Det är samma ämne men på olika plats.', 'Ordet börjar på m och slutar på a. Vad heter smält sten under marken?'),
  V('Läs texten. Varför blev det fler skador i Södra Lago än i Norra Lago?', 'Husen där var inte byggda för att tåla skalv.',
    [['Skalvet där var starkare än i Norra Lago.','Vad står det om skakningen i det första stycket?'],['Människorna där visste inte vad de skulle göra.','Läs sista meningen. Hade de övat eller inte?']],
    ['Vad är lika för städerna, och vad är olika?','Stryk allt som är lika. Vad i texten finns då kvar att förklara skillnaden med?'],
    'Skakningen och avståndet var lika. Husen var olika. Människorna i Södra Lago var förberedda, men pengarna hade inte räckt till att förstärka husen. Skador beror alltså både på naturen och på samhället.', TVASTADER),
  V('På en skola i Chile övar man inför jordbävningar. Eleverna kryper under bänkarna och håller fast i benen. Vad skyddar det mest mot?', 'Saker som faller ner från tak och hyllor',
    [['Sprickor i marken som öppnar sig under huset','Skulle en bänk hjälpa mot en spricka i marken? Vad kommer uppifrån?'],['Stora vågor som kommer in från havet efteråt','Vad behöver man göra om det kommer vågor? Räcker en bänk då?']],
    ['Var är bänkskivan: under eller över eleven?','Tänk på vad som finns högt upp i ett klassrum. Vad händer med det när golvet skakar?'],
    'De flesta skador i hus kommer av saker som faller. En stadig bänk skyddar huvudet. Övningen gör att alla vet vad de ska göra utan att behöva fundera.'),
  O('En jordbävning sker under havet. Ordna det som händer sedan.', ['Vågorna rör sig snabbt över det djupa havet.','Vattnet blir grundare, och vågorna växer på höjden.','Havsbotten lyfts plötsligt vid plattgränsen.','Vattnet ovanför trycks upp och börjar röra sig.'], 'CDAB',
    ['Vad är det som får vattnet att börja röra sig?','Var är vågorna sist: långt ute eller nära land?'],
    'Havsbotten lyfts (C) och trycker upp vattnet (D). Vågorna går mycket fort över djupt hav (A). Nära land bromsas de och blir högre (B). En sådan våg kallas tsunami.', 'Vågen kan inte börja förrän något har flyttat på vattnet. Vad är det som rör sig allra först?'),
  V('Indien ligger på en platta som rör sig norrut och trycks mot Asien. Båda plattorna har land vid gränsen. Vad har bildats där?', 'En hög bergskedja, för marken pressas ihop.',
    [['Ett djupt hav, för marken dras isär.','Åt vilket håll rör sig plattorna: mot varandra eller från varandra?'],['En platt slätt, för marken slipas ner.','Vad händer med en matta om man skjuter ihop den från två håll?']],
    ['Vad händer med land som trycks ihop från två håll?','Tänk på vad som finns norr om Indien på en världskarta.'],
    'Marken veckas och pressas uppåt. Så bildades Himalaya, världens högsta bergskedja. Plattorna trycks fortfarande ihop, och därför är det vanligt med jordbävningar där.'),
  V('Forskare räknar små skalv under en vulkan. Diagrammet visar fyra veckor. Vilken slutsats är säkrast?', 'Något förändras i vulkanen, så den måste följas noga.',
    [['Vulkanen är lugn, för skalven är fortfarande små.','Vad händer med antalet skalv från vecka 2 till vecka 4?'],['Vulkanen får ett utbrott under vecka 5.','Visar diagrammet vad som kommer att hända, eller vad som har hänt?']],
    ['Hur ändras staplarna från vecka till vecka?','Skilj på det som diagrammet visar och det som man bara kan gissa.'],
    'Antalet skalv har ökat från 10 till 40 i veckan. Det kan betyda att smält sten är på väg uppåt. Men ibland lugnar det sig igen. Därför mäter forskarna oftare och varnar dem som bestämmer.',
    STAPLAR('Små skalv under vulkanen', 'antal', 40, 10, [['vecka 1', 10], ['vecka 2', 10], ['vecka 3', 20], ['vecka 4', 40]])),
  V('I en stad vid havet finns skyltar med en våg och en pil. Pilen pekar mot en kulle. Varför går vägen dit?', 'Vågorna når inte lika högt upp på land.',
    [['Marken skakar aldrig uppe på en kulle.','Kan en kulle skaka när marken runt om skakar? Vad visar bilden på skylten?'],['Husen på en kulle är alltid bättre byggda.','Säger skylten något om husen? Vad är det en våg på bilden varnar för?']],
    ['Vilken fara visar bilden på skylten?','Tänk på hur vatten rör sig. Var stannar det?'],
    'Skylten visar vägen vid risk för tsunami. Vattnet stannar när marken blir högre. Därför ska man snabbt ta sig till en högre plats och stanna där tills det är säkert.')
];
const S2 = [
  V('Vid San Andreas i Kalifornien glider två plattor förbi varandra i sidled. Där är det ofta jordbävningar, men längs den gränsen finns ingen rad av vulkaner. Varför?', 'Ingen springa öppnas och ingen platta trycks ner, så magma bildas knappast där.',
    [['Plattorna rör sig så sakta att marken aldrig hinner skaka.','Läs frågan igen. Är det ovanligt med skalv där? Vad är det som fattas?'],['Plattorna ligger så långt från havet att magman hinner stelna.','Kalifornien ligger vid Stilla havet. Vad behöver hända med plattorna för att magma ska komma upp?']],
    ['På vilka två sätt kan plattor röra sig när det blir vulkaner?','Jämför med plattor som glider isär och plattor där den ena trycks in under den andra.'],
    'Magma kommer upp när plattor glider isär eller när en platta trycks ner under en annan. När de glider i sidled fastnar de i stället i varandra. Spänningen släpper i ryck, och marken skakar.'),
  N('Ett skalv under havet skapar en tsunami. Den rör sig 800 km i timmen över djupt hav. En stad ligger 600 km bort. Hur många minuter tar det tills vågen är framme?', 45,
    [[75,'600 / 800 = 0,75. Men är det minuter eller timmar? Hur många minuter är tre fjärdedels timme?'],[80,'Du har delat 800 med 600. Hinner vågen mer eller mindre än 600 km på en timme?'],[0.75,'Det är tiden i timmar. Hur många minuter är det?']],
    ['Tar det mer eller mindre än en timme?','Räkna ut hur långt vågen kommer på en kvart, alltså 15 minuter.'],
    'På 15 minuter går vågen 200 km. 600 km är tre gånger så långt, så det tar 45 minuter. Med ett bra varningssystem hinner många ta sig till en högre plats.'),
  V('Kartan visar ön Talua (skriven för övningen). Ön ska få ett nytt stort sjukhus. Det ska kunna fungera även efter en jordbävning och en tsunami. Vilken plats passar bäst?', 'Plats D, för den ligger inåt land och långt från gränsen.',
    [['Plats C, för den ligger allra längst från plattgränsen på ön.','Avståndet är bra. Men vad händer vid kusten om det kommer höga vågor?'],['Plats B, för den ligger inåt land och nära den västra kusten.','Där är man säkrare för vågor. Men hur långt är det till plattgränsen, jämfört med de andra platserna?']],
    ['Vilka två faror måste sjukhuset klara?','Pröva varje plats mot båda farorna. Vilken plats klarar sig bäst när du räknar in båda?'],
    'Plats D är långt från plattgränsen, så skakningen blir troligen svagare där. Den ligger också inåt land, så vågor når knappast fram. C är långt från gränsen men ligger vid kusten. B är inåt land men närmare gränsen.', TALUA),
  O('Mexico City har ett larm för jordbävningar som börjar ute vid kusten. Ordna det som händer.', ['Högtalare i staden börjar ljuda.','De kraftigaste skakningarna når staden.','Mätare vid kusten känner ett starkt skalv.','En radiosignal skickas till staden.'], 'CDAB',
    ['Var börjar skalvet, och vad är det som märker det först?','Larmet är bara till nytta om det kommer före något. Vad är det?'],
    'Mätarna känner skalvet (C) och en signal skickas (D). Högtalarna ljuder (A) innan de kraftigaste skakningarna når fram (B). Radiosignaler går mycket snabbare än skakningar genom marken.', 'Vad måste ha hänt innan någon kan skicka en signal? Och vad vill man hinna före?'),
  V('Forskare kan inte säga vilken dag en jordbävning kommer. Vad kan de ändå säga, som hjälper den som ska bygga hus?', 'Var starka skalv är troliga under många år framåt',
    [['Hur starkt nästa skalv i staden kommer att bli','Vet någon i förväg hur starkt ett visst skalv blir? Vad vet man om platsen?'],['Var skalv inte kan komma, för där har det redan skakat','Rör sig plattorna fortfarande efter ett skalv? Kan det då skaka igen?']],
    ['Vad vet man om plattgränser och om skalv som har varit?','Ett hus står i många år. Vad behöver byggaren veta: en viss dag eller risken på platsen?'],
    'Forskare jämför plattgränser, gamla skalv och hur marken rör sig. Då kan de göra riskkartor. En stad kan sedan bestämma hur hus måste byggas där. Att det har skakat förut gör ingen plats säker.'),
  V('Våren 1991 började vulkanen Pinatubo i Filippinerna ryka. Forskare från Filippinerna och USA mätte skalv och gas. De ritade också en karta över områden som kunde täckas av aska och lera. Varför behövdes kartan?', 'Den visade vilka områden som människor behövde lämna.',
    [['Den visade vilken dag det stora utbrottet skulle komma.','Vad visar en karta: tid eller plats? Vad kunde mätningarna däremot ge ledtrådar om?'],['Den visade var man kunde gräva för att stoppa utbrottet.','Kan människor stoppa ett stort utbrott? Vad kan de göra i stället?']],
    ['Vilken fråga svarar en karta på?','Mätningarna säger att något är på gång. Vad måste den som bestämmer också veta?'],
    'Mätningarna visade att vulkanen vaknade. Kartan visade var det kunde bli farligt. Tillsammans gjorde de att tiotusentals människor kunde flytta i tid. Utbrottet i juni 1991 var ett av de största under 1900-talet.'),
  T('Jordens yttersta, hårda lager är uppdelat i stora plattor. Vad kallas lagret? Skriv ett sammansatt ord som börjar på jord.', 'jordskorpan', ['jordskorpa','en jordskorpa','jord skorpan','skorpan'],
    [['jordbävning','Det är något som händer i lagret. Vad heter själva lagret?'],['jordytan','Ytan är bara det allra översta. Vilket ord liknar det hårda lagret på ett bröd?']],
    ['Vad kallas det hårda lagret utanpå ett bröd eller ett sår?','Ordet består av jord och ett ord som börjar på sk.'],
    'Det kallas jordskorpan. Den är hård och kan brytas. Under den finns manteln, som är varm och kan röra sig långsamt. Därför rör sig också plattorna.', 'Ordet börjar på jord. Vad heter det hårda lagret utanpå ett bröd?'),
  N('Två plattor borde glida förbi varandra med 5 cm per år. Men de har fastnat. Till slut släpper de, och marken flyttar sig 3 meter på en gång (skrivet för övningen). Hur många års rörelse är det?', 60,
    [[15,'Du har räknat 3 · 5. Vad är det du vill veta: hur många gånger 5 cm ryms i 3 meter?'],[0.6,'Du har räknat med 3 cm. Hur många centimeter är 3 meter?'],[6,'Du har kanske räknat med 30 cm. Hur många centimeter är 3 meter?']],
    ['Kan du skriva båda längderna i samma enhet?','Hur många gånger ryms ett års rörelse i hela rycket?'],
    '3 meter = 300 cm. 300 / 5 = 60 år. Spänningen har alltså byggts upp i 60 år och släpps på några sekunder. Därför kan det vara lugnt länge på en plats med stor risk.'),
  V('I Nepal har många skolor förstärkts mot jordbävningar. Ortens egna murare fick en kurs och gjorde arbetet. Vilken fördel ger det på lång sikt?', 'De kan fortsätta att bygga säkrare hus när skolan är klar.',
    [['De kan se på marken vilket år nästa skalv kommer.','Kan någon förutsäga ett skalv så? Vad lärde sig murarna på kursen?'],['De kan bygga som förut, för skolan skyddar hela orten.','Skyddar en stark skola husen bredvid? Vad behöver hända med dem?']],
    ['Vad kan murarna efter kursen som de inte kunde förut?','Tänk på vad som händer nästa gång någon i orten ska bygga.'],
    'Kunskapen stannar på orten. Nästa hus kan också byggas säkrare. Dessutom kostar det ofta mindre att förstärka ett hus än att bygga ett nytt. Det betyder mycket när pengarna är begränsade.')
];
const S3 = [
  V('Tre städer skakades av samma skalv. Du vill veta hur stor betydelse husen hade för skadorna. Vilka två städer ska du jämföra?', 'Alva och Berrik, för där är bara husen olika.',
    [['Alva och Cano, för där är både avstånd och hus olika.','Om både avstånd och hus är olika, vad är det då som förklarar skillnaden?'],['Berrik och Cano, för där är husen lika.','Kan du se vad husen betyder om de är av samma sort?']],
    ['Vad måste vara lika för att jämförelsen ska vara rättvis?','Det du vill undersöka ska vara olika. Allt annat ska helst vara lika.'],
    'Alva och Berrik ligger lika långt bort, men husen är olika. Skillnaden i skador beror då troligen på husen. Berrik och Cano visar i stället vad avståndet betyder.',
    TABELL('Samma skalv (skrivet för övningen)', ['Stad','Avstånd','Hus','Skador'], [['Alva','10 km','förstärkta','få'],['Berrik','10 km','gamla','många'],['Cano','90 km','gamla','få']])),
  V('Hawaii ligger mitt på en platta, tusentals kilometer från närmaste plattgräns. Ändå finns där aktiva vulkaner. Vad visar det om regeln att vulkaner finns vid plattgränser?', 'Regeln gäller för de flesta vulkaner men inte för alla.',
    [['Regeln är fel och bör inte användas för någon vulkan.','Hur många vulkaner ligger vid plattgränser? Räcker ett undantag för att kasta bort regeln?'],['Regeln stämmer, så Hawaii måste ha en okänd plattgräns.','Vad gör en forskare när ett faktum inte passar regeln: ändrar faktum eller regel?']],
    ['Kan en regel vara användbar fast den har undantag?','Byt ut ordet ”alltid” i regeln. Vilket ord passar bättre?'],
    'De flesta vulkaner ligger vid plattgränser, men inte alla. Under Hawaii finns en ovanligt het plats i jordens inre, en så kallad het fläck. Där tränger magma upp genom plattan.'),
  N('Skakningar från ett skalv går 4 km per sekund genom marken (skrivet för övningen). En stad ligger 320 km bort. Det tar 10 sekunder innan larmet ljuder. Hur många sekunder har invånarna på sig efter larmet?', 70,
    [[80,'Så lång tid tar skakningen till staden. Men när börjar larmet ljuda?'],[90,'Du har lagt till 10 sekunder. Får man mer eller mindre tid när larmet dröjer?'],[1280,'Du har räknat 320 · 4. Hur många gånger ryms 4 km i 320 km?']],
    ['Hur lång tid tar det för skakningen att nå staden?','Under de första sekunderna vet ingen i staden något. Vad ska du göra med dem?'],
    '320 / 4 = 80 sekunder. Larmet kommer efter 10 sekunder, så 80 − 10 = 70 sekunder är kvar. På den tiden kan man ställa sig säkert och stoppa tåg och hissar.'),
  V('År 2017 började ett skalv bara 12 mil från Mexico City. Då kom larmet nästan samtidigt som skakningarna. Vid skalv längre bort har larmet kommit en minut före. Vilken slutsats är rimligast?', 'Larmet behövs, men säkra hus måste skydda när tiden är kort.',
    [['Larmet är onödigt, för man kan inte lita på att det hinner före.','Vad gav larmet vid skalven längre bort? Är det värt något?'],['Larmet är viktigast, för då spelar det mindre roll hur husen är byggda.','Vad skyddar människorna om larmet kommer samtidigt som skalvet?']],
    ['När hjälper larmet mycket, och när hjälper det lite?','Leta efter ett svar som stämmer både för skalv nära och för skalv långt bort.'],
    'Ett larm ger tid när skalvet börjar långt bort. När det är nära hinner larmet knappt. Säkra hus skyddar i båda fallen. Därför behövs flera sorters skydd samtidigt.'),
  V('En kommun har råd att göra en sak i år: sätta upp sirener eller förstärka två skolor. Vilket argument talar för skolorna?', 'De skyddar även när ett skalv kommer utan förvarning.',
    [['De når ut till hela kommunen på bara några sekunder.','Vad är det som når ut snabbt: en förstärkt vägg eller ett ljud?'],['De varnar tidigt så att elever och lärare hinner ut.','Kan en förstärkt skola varna? Vilket skydd handlar det argumentet om?']],
    ['Vad kan en stark byggnad göra som ett ljud inte kan?','Pröva varje argument: handlar det egentligen om sirener eller om skolor?'],
    'Två av argumenten beskriver sirener. Bara ett handlar om vad en förstärkt skola gör. Det finns också bra skäl för sirener, till exempel att de hjälper många fler. Kommunen måste väga skälen mot varandra.'),
  V('Läs texten om Simeulue. Varför kunde sången fungera som ett varningssystem?', 'Den lärde alla ett tecken och vad de skulle göra.',
    [['Den talade om vilket år nästa vågor skulle komma.','Finns det något årtal i sångens budskap? Vad är det folk ska lägga märke till?'],['Den hördes över hela ön när skalvet började 2004.','Var det sången som ljöd, eller var det något som folk redan kunde?']],
    ['Vad i naturen skulle man lägga märke till, enligt sången?','Ett bra larm svarar på två frågor: Vad händer? Vad ska jag göra? Finns svaren i sången?'],
    'Sången gav både ett tecken, att marken skakar och havet drar sig tillbaka, och ett råd: spring upp. Alla kunde den sedan barndomen. Kunskap som lever vidare kan alltså rädda liv, även utan teknik.', SANGEN),
  O('En tsunami går 800 km i timmen på djupt vatten. Där det är grunt går den bara 100 km i timmen. Tabellen visar vägen till fyra städer. Ordna städerna efter när vågen kommer. Börja med den första.', ['Aroa','Belmar','Cresta','Dunmar'], 'DABC',
    ['Hur lång tid tar det att komma till varje stad?','Räkna i minuter. På djupt vatten går vågen 400 km på en halvtimme.'],
    'Dunmar: 20 / 100 timme = 12 minuter. Aroa: 400 / 800 timme = 30 minuter. Belmar: 100 / 100 = 60 minuter. Cresta: 1 200 / 800 = 1,5 timme, alltså 90 minuter. Aroa ligger längre bort än Belmar men nås ändå före.', 'Du har kanske ordnat efter avståndet. Hur fort går vågen på djupt och på grunt vatten?',
    { figure: FIG.lastext(null, ['A. Aroa','B. Belmar','C. Cresta','D. Dunmar']) + TABELL('Vågens väg (skrivet för övningen)', ['Stad','Avstånd','Vatten'], [['Aroa','400 km','djupt'],['Belmar','100 km','grunt'],['Cresta','1 200 km','djupt'],['Dunmar','20 km','grunt']]).figure }),
  V('Röda havet var en gång torrt land. Plattorna där gled isär, och vatten fyllde springan. Vilken plats i tabellen kan bli ett hav på samma sätt om många miljoner år?', 'Östra Afrika, för där dras land isär.',
    [['Himalaya, för där är marken i rörelse.','Rör sig plattorna där mot varandra eller från varandra?'],['Kalifornien, för där är havet redan nära.','Räcker det att havet är nära? Hur rör sig plattorna där?']],
    ['Hur rörde sig plattorna där Röda havet bildades?','Leta efter samma rörelse i tabellen.'],
    'I östra Afrika glider land långsamt isär, några millimeter per år. Där finns långa dalar och flera vulkaner. Om rörelsen fortsätter kan havet en dag rinna in. Samma process kan alltså ses i olika skeden på olika platser.',
    TABELL('Tre platser', ['Plats','Rörelse','Tecken i dag'], [['Himalaya','ihop','höga berg'],['Östra Afrika','isär','djupa dalar'],['Kalifornien','i sidled','många skalv']])),
  N('Styrkan hos en jordbävning mäts på en skala. För varje steg uppåt blir vågorna på mätarens kurva 10 gånger så höga. Hur många gånger så höga är de vid styrka 7 som vid styrka 4?', 1000,
    [[30,'Du har räknat 3 · 10. Vad händer om något blir tio gånger så stort, och sedan tio gånger så stort igen?'],[100,'Det räcker till två steg. Hur många steg är det från 4 till 7?'],[3,'Så många steg är det. Men vad händer med höjden för varje steg?']],
    ['Hur många steg är det mellan 4 och 7?','Räkna ett steg i taget. Vad är det för styrka 5, jämfört med 4?'],
    'Det är tre steg: 10 · 10 · 10 = 1 000. Skillnaden mellan 4 och 7 är alltså enorm, fast talen ser ut att ligga nära varandra. Därför behöver man veta hur skalan fungerar.')
];

/* ---------- Sårbara platser (geografi-ak8-sarbara-platser). Åby, Norrvik, Sela, Dal och Maro är påhittade. ---------- */
/* Tvärsnitt med tre hus: A på kullen, B lågt vid ån, C bakom en vall. */
const ADAL = { figure:`<svg viewBox="0 0 300 150" role="img" aria-label="En dal i genomskärning. Hus A står högt på en kulle. Hus B står lågt, precis bredvid ån. Hus C står halvvägs upp på andra sidan ån." style="font-size:14px"><path d="M4 40 L70 44 L112 104 L142 106 L156 124 L190 124 L204 106 L236 76 L296 72 V146 H4z" style="fill:var(--n-terracotta-soft);fill-opacity:.35" stroke="currentColor" stroke-width="2"/><path d="M149 115 H197" stroke="currentColor" stroke-width="3" stroke-dasharray="6 4"/>${[[36,41,'A'],[127,105,'B'],[266,73,'C']].map(([x,y,n]) => `<path d="M${x-11} ${y} v-15 h22 v15 M${x-15} ${y-15} L${x} ${y-28} L${x+15} ${y-15}" fill="none" stroke="currentColor" stroke-width="2"/><text x="${x}" y="${y+18}" text-anchor="middle">${n}</text>`).join('')}<text x="173" y="142" text-anchor="middle">å</text></svg>` };
const SP1 = [
  V('Bilden visar en dal i genomskärning. Det regnar i flera dagar och ån stiger. Vilket hus får vatten i sig först?', 'Hus B, för det står lägst.',
    [['Hus A, för det står högst upp i dalen.','Rinner vatten uppåt eller nedåt?'],['Hus C, för det ligger på andra sidan ån.','Vad betyder mest: vilken sida huset står på eller hur högt det står?']],
    ['Vart rinner vatten när det får välja?','Jämför hur långt det är från ån upp till varje hus.'],
    'Vatten samlas på den lägsta marken. Hus B står lågt och nära ån. Därför är det mest sårbart för översvämning.', ADAL),
  T('Under en hel vår regnar det nästan ingenting i Sela. Bäcken är tom och växterna vissnar. Vad kallas en sådan lång period med mycket mindre vatten än vanligt?', 'torka', ['torkan','en torka'],
    [['värme','Det kan vara torrt även när det är svalt. Vilket ord handlar om brist på vatten?'],['öken','En öken är en plats. Vilket ord gäller en tid då vattnet saknas?']],
    ['Vad är det som saknas i Sela?','Ordet liknar det man gör med blöta kläder på en tvättlina.'],
    'Det kallas torka. Torka betyder att det finns mycket mindre vatten än vad som är vanligt på platsen.', 'Tänk på brist på vatten under lång tid. Vilket ord passar?'),
  V('Vad används en vall till?', 'Att stänga ute vatten från låg mark',
    [['Att samla regnvatten för att dricka','Var samlas dricksvatten: bakom en vall eller i en damm?'],['Att visa var kommunens gräns går','Vad är det för fara på platser där man bygger vallar?']],
    ['Var brukar vallar byggas?','Tänk dig en lång, hög kant av jord mellan ån och husen.'],
    'En vall är en lång, hög kant av till exempel jord. Den hindrar vattnet i ån eller havet från att rinna in.'),
  N('I Åby brukar det regna 60 millimeter i juli. I år kom bara 15 millimeter. Hur många millimeter mindre är det än vanligt?', 45, [[75,'Du har lagt ihop talen. Vad frågas det efter när det står ”mindre än”?'],[4,'Du har räknat hur många gånger mindre det är. Hur stor är skillnaden i millimeter?']],
    ['Vilket är det vanliga, och vilket är årets regn?','Hur långt är det från 15 upp till 60?'],
    '60 − 15 = 45 millimeter mindre än vanligt.'),
  V('Regn faller på en stor parkering av asfalt. Vart tar det mesta av vattnet vägen?', 'Det rinner snabbt av mot lägre mark.',
    [['Det sjunker ner genom asfalten och når trädens rötter.','Vad händer med vattnet om du häller ut ett glas på asfalt?'],['Det stannar i luften ovanför.','Kan regn som redan har fallit bli kvar i luften?']],
    ['Kan vatten komma igenom asfalt?','Jämför med en gräsmatta. Var blir det pölar och rännilar?'],
    'Asfalt släpper inte igenom vatten. Därför rinner regnet av snabbt och samlas där marken är som lägst.'),
  O('Ordna händelserna i en översvämning vid en å.', ['Vattnet rinner in över låg mark.','Det regnar kraftigt i flera dagar.','Ån stiger tills den är full.'], 'BCA',
    ['Vad startar det hela?','Vad måste hända med ån innan vattnet kan rinna över?'],
    'Först regnar det (B). Sedan fylls ån (C). När den är full rinner vattnet ut över den låga marken (A).', 'Börja med vädret. Vad händer sedan med ån, och sist med marken?'),
  V('Många människor bor på låg mark nära stora floder. Vad är en vanlig orsak?', 'Jorden där är bra att odla i.',
    [['Där är det aldrig någon översvämning.','Vad händer med låg mark när floden stiger?'],['Folk vet inte om floden.','Kan man missa en stor flod där man bor?']],
    ['Vad behöver människor för att få mat?','Floder lämnar fin jord efter sig. Vad kan den användas till?'],
    'Floder lämnar bördig jord och ger vatten, fisk och vägar för båtar. Därför har människor länge bott där, trots risken.'),
  V('En storm är på väg mot kusten. Vad gör en varning för nytta?', 'Människor hinner till en säker plats.',
    [['Stormen byter riktning.','Kan ett meddelande flytta en storm?'],['Stormen blir svagare innan den når fram till land.','Lyssnar vinden på en varning? Vem är det som får veta något?']],
    ['Vem är det varningen är till för?','Stormen är likadan. Vad är det som ändras?'],
    'Varningen ändrar inte stormen. Den ändrar vad människor hinner göra. Därför räddar varningar liv.'),
  V('Torka och översvämning kan drabba samma land. Vad har de gemensamt?', 'Båda handlar om vatten och kan skada skördar.',
    [['Båda beror på att marken skakar när plattor rör sig.','Vad heter det när marken skakar? Har det med vatten att göra?'],['Båda är över på några minuter.','Hur lång tid kan en torka hålla på?']],
    ['Vad finns det för mycket av i det ena fallet och för lite av i det andra?','Vad händer med växterna i båda fallen?'],
    'Vid översvämning finns det för mycket vatten och vid torka för lite. Växter kan dö av båda.')
];

const SP2 = [
  V('Norrvik bygger ett köpcentrum på en våtmark intill ån. Några år senare översvämmas staden oftare, fast det regnar lika mycket som förut. Vad är den troligaste förklaringen?', 'Våtmarken kan inte längre ta emot vatten.',
    [['Köpcentret drar till sig moln.','Regnar det mer än förut enligt texten?'],['Människorna som handlar använder mycket vatten.','Skulle det ge mer eller mindre vatten i ån?']],
    ['Vad gjorde våtmarken när det regnade mycket?','Regnet är lika stort. Vad är det då som har ändrats?'],
    'En våtmark fungerar som en svamp: den tar emot vatten och släpper det långsamt. När den byggs över rinner vattnet direkt till ån.'),
  V('Diagrammet visar hur högt vattnet stod i Dal under fyra år. Husen vid ån står 3 meter över den vanliga vattenytan. Vilket år fick husen vatten i sig?', 'År 3',
    [['År 2','Hur hög är stapeln för år 2? Är den över 3 meter?'],['Alla fyra åren','Vilka staplar når förbi strecket för 3 meter?']],
    ['Vilken höjd måste vattnet nå för att komma in i husen?','Leta efter staplar som är längre än 3 meter.'],
    'Bara år 3 är stapeln längre än 3 meter. Då stod vattnet 4 meter över det vanliga.', STAPLAR('Högsta vattnet i Dal', 'meter över vanlig yta', 5, 1, [['År 1',1],['År 2',2.5],['År 3',4],['År 4',2]])),
  T('Kommuner bestämmer var man får bygga bostäder, vägar och skolor. Vad kallas arbetet med att bestämma hur marken ska användas? Samhälls…', 'planering', ['samhällsplanering','planeringen','samhällsplaneringen'],
    [['bygge','Bygget kommer senare. Vad gör man innan man börjar bygga?'],['kunskap','Samhällskunskap är ett skolämne. Vad gör man när man bestämmer något i förväg?']],
    ['Vad gör du innan du åker på en resa, så att allt ska fungera?','Ordet börjar på plan.'],
    'Det heter samhällsplanering. Genom att planera kan man undvika att bygga där risken är stor.', 'Tänk på vad man gör i förväg. Vilket ord passar efter Samhälls?'),
  V('År 1970 drabbades Bangladesh av en mycket stark storm, och minst 300 000 människor dog. År 2020 kom en annan mycket stark storm. Då dog långt färre. Vilken förklaring passar bäst?', 'Människor varnades och kunde ta sig till skyddsrum.',
    [['Ingen bodde längre kvar vid kusten när stormen kom 2020.','Har landet blivit tomt på människor, eller bor många kvar?'],['Stormar har slutat att vara farliga.','Vad står det om hur stark stormen 2020 var?']],
    ['Båda stormarna var starka. Vad var då olika?','Vad kan ett land hinna bygga upp på femtio år?'],
    'Bangladesh har byggt ut varningar, skyddsrum och vallar. Frivilliga hjälper människor att ta sig till säkra platser.'),
  V('I Niger gräver bönder halvmånar i den hårda marken. De är öppna åt det håll som vattnet kommer ifrån. Varför hjälper det mot torka?', 'Regnvattnet samlas och hinner sjunka ner.',
    [['Det börjar regna oftare där man har grävt.','Kan en grop i marken bestämma över molnen?'],['Vattnet rinner bort snabbare från åkern.','Vill bonden att vattnet stannar eller rinner bort?']],
    ['Vad händer med regn som faller på hård mark?','Vad gör en grop med vattnet som rinner förbi?'],
    'Regnet rinner annars bort på den hårda ytan. Halvmånen fångar vattnet, som sjunker ner till rötterna. Då kan gräs och träd växa.'),
  N('Staden Maro använder 800 miljoner liter vatten per dag. Dammarna håller på att bli tomma. Invånarna minskar användningen med 60 procent. Hur många miljoner liter använder de då per dag?', 320, [[480,'Så mycket sparar de. Hur mycket är kvar?'],[740,'Du har dragit bort 60 liter, men det står procent. Hur mycket är 10 procent av 800?']],
    ['Hur mycket är 10 procent av 800?','60 procent sparas. Hur många procent är kvar?'],
    '40 procent är kvar. 10 procent av 800 är 80, och 4 · 80 = 320 miljoner liter.'),
  V('Delar av Kristianstad ligger under havets yta. Där har man både vallar och pumpar. Vad behövs pumparna till?', 'Att få bort vattnet som hamnar innanför vallen.',
    [['Att fylla ån så att den blir djup nog för stora båtar.','Vill staden ha mer eller mindre vatten nära husen?'],['Att göra vallen högre när det blåser.','Kan en pump bygga på en vall av jord?']],
    ['Vallen stänger ute vattnet från ån. Men var hamnar regnet som faller över staden?','Kan vatten rinna uppför av sig självt?'],
    'Regn faller också innanför vallen. Eftersom marken ligger så lågt kan vattnet inte rinna ut av sig självt. Därför pumpas det upp och ut.'),
  O('En kommun vill skydda en ny skola mot översvämning. Ordna arbetet.', ['Bygg skolan på den valda platsen.','Ta reda på hur högt ån har stigit förut.','Välj en plats som ligger högre än så.','Öva med alla vad man gör vid en varning.'], 'BCAD',
    ['Vad måste man veta innan man väljer plats?','Vem kan öva innan skolan är byggd?'],
    'Först tar man reda på risken (B). Sedan väljer man plats (C), bygger (A) och övar (D).', 'Börja med kunskap om platsen. Vad kommer sist, när skolan används?'),
  V('Läs texten. Vilken del av problemet har människor skapat?', 'Marken har blivit hård av asfalt.',
    [['Det regnar mycket i oktober.','Är vädret i texten något som staden har bestämt?'],['Staden ligger i en dal.','Var det människor eller naturen som formade dalen?']],
    ['Gå igenom texten. Vad fanns där redan innan staden byggdes?','Vad har ändrats de senaste tio åren?'],
    'Dalen och regnet är natur. Asfalten är människors val, och den gör att vattnet rinner snabbare till ån.', TEXT('Hösten i Dal (skriven för övningen)', 'Dal ligger i en djup dal med en å i mitten. I oktober brukar det regna mycket.', 'De senaste tio åren har staden lagt asfalt på tre stora ängar för att få plats med bilar. Nu stiger ån fortare än förut.'))
];

const SP3 = [
  V('Två städer får lika mycket regn på ett dygn. Vilken slutsats kan man dra av tabellen?', 'Mer grön mark verkar ge mindre skador.',
    [['Regnet bestämmer hur stora skadorna blir.','Regnade det olika mycket i städerna?'],['Stora städer klarar sig alltid bäst mot regn.','Vilken av städerna är störst, och hur gick det där?']],
    ['Vad är lika för städerna, och vad skiljer dem åt?','Regn och antal invånare är lika. Vilken rad är kvar att förklara skillnaden med?'],
    'Regnet och antalet invånare är lika. Det som skiljer är grön mark, som släpper ner vattnet. Man skriver ”verkar”, för två städer räcker inte som bevis.', TABELL('Skyfall i två städer (skrivet för övningen)', ['Fråga','Åby','Norrvik'], [['Regn','70 mm','70 mm'],['Invånare','40 000','40 000'],['Grön mark','60 %','20 %'],['Skadade hus','30','410']])),
  V('Nederländerna har byggt höga vallar längs floderna. Vid några floder har man i stället flyttat vallarna längre från vattnet. Vad är tanken?', 'Floden får svämma över där det gör liten skada.',
    [['Floden ska försvinna så att marken kan bebyggas.','Får floden mer eller mindre plats när vallarna flyttas ut?'],['Vattnet ska rinna fortare genom städerna.','Vad händer med vattnet när det får breda ut sig?']],
    ['Vad händer med vattnets höjd när det får breda ut sig?','Tänk dig samma mängd vatten i ett smalt glas och på en bricka.'],
    'När floden får mer plats stiger vattnet inte lika högt. Översvämningen hamnar på ängar där ingen bor.'),
  N('En vall kostar 12 miljoner kronor. Utan vall räknar kommunen med översvämning en gång vart tionde år, och varje gång kostar skadorna 5 miljoner. Hur många miljoner sparar kommunen på 50 år om vallen stoppar alla?', 13, [[25,'Så mycket kostar skadorna. Vad måste kommunen betala för att slippa dem?'],[238,'Du har räknat med en översvämning varje år. Hur ofta kommer den enligt texten?']],
    ['Hur många översvämningar blir det på 50 år?','Räkna ut vad skadorna skulle kosta. Vad ska sedan dras bort?'],
    '50 : 10 = 5 översvämningar. 5 · 5 = 25 miljoner i skador. 25 − 12 = 13 miljoner sparas.'),
  V('En vall byggs runt en stad vid en flod. Staden blir torr, men byn längre ner längs floden får mer vatten än förut. Varför?', 'Vattnet som förut stannade vid staden rinner vidare.',
    [['Byn har fått mycket mer regn än vad staden har fått i år.','Står det något om att vädret har ändrats?'],['Vallen gör nytt vatten av jorden.','Var kommer vattnet i floden ifrån?']],
    ['Vart tog vattnet vägen när det fick rinna in i staden?','Samma mängd vatten kommer. Var kan det ta vägen nu?'],
    'Vallen gör inte att vattnet försvinner. Det pressas vidare. Därför måste man planera för hela floden och inte bara för en plats.'),
  V('En politiker säger: ”Folk som bor på farliga platser får skylla sig själva. De kan ju flytta.” Vad är den bästa invändningen?', 'Många har inte råd eller någon annanstans att bo.',
    [['Farliga platser finns bara i andra länder.','Finns det platser i Sverige som kan översvämmas?'],['Människor som bor där tycker om faran.','Vad kan det finnas för andra skäl till att bo kvar?']],
    ['Vad krävs för att kunna flytta?','Tänk på arbete, pengar, mark och familj.'],
    'Att flytta kräver pengar, arbete och en ny plats. De med minst resurser har ofta minst att välja på, och därför är de mest sårbara.'),
  O('Fyra länder drabbas av en lika stark storm. Ordna dem efter hur stora skadorna troligen blir. Börja med de minsta.', ['Varningar, skyddsrum och starka hus.','Varningar men inga skyddsrum och svaga hus.','Inga varningar, inga skyddsrum och svaga hus.','Varningar och skyddsrum men svaga hus.'], 'ADBC',
    ['Hur många av de tre skydden finns i varje land?','Börja med landet som har alla tre. Vilket land har inget?'],
    'A har alla tre skydden. D har två, B har ett och C har inget. Stormen är lika stark, men skadorna blir olika.', 'Räkna skydden i varje land. Flest skydd ger minst skador.'),
  T('Forskare säger att risken beror på två saker: hur stark naturhändelsen är och hur sårbart samhället är. En stark storm drar fram över en ö där ingen bor och inget är byggt. Hur stor blir risken för människor: stor eller ingen?', 'ingen', ['ingen alls','ingen risk','inga'],
    [['stor','Stormen är stark. Men vem eller vad kan skadas på ön?'],['liten','Nästan. Hur många människor finns på ön?']],
    ['Vad behövs för att någon ska kunna skadas?','Läs igen vem som bor på ön.'],
    'Ingen risk för människor. En naturhändelse blir en katastrof först när människor eller det de behöver finns i vägen.', 'Svara med ett av de två orden i frågan. Finns det någon på ön som kan skadas?'),
  V('En damm byggs så att en stad får vatten under torra år. Vem kan samtidigt bli mer sårbar?', 'Bönder längre ner som får mindre vatten',
    [['Invånarna i staden som får vatten','Får de mer eller mindre vatten än förut?'],['Människor i ett annat land på en annan kontinent, långt från floden','Påverkas de av vattnet i just den här floden?']],
    ['Vart skulle vattnet ha runnit om dammen inte fanns?','Följ floden från dammen och neråt.'],
    'Vattnet som sparas i dammen rinner inte vidare. De som bor och odlar längre ner kan få för lite. Lösningar för några kan bli problem för andra.'),
  V('En tidning skriver: ”Översvämningen i Åby beror på klimatförändringen.” En forskare vill formulera det mer exakt. Vad passar bäst?', '”Ett varmare klimat ökar risken för skyfall, men även asfalten spelade in.”',
    [['”Klimatet har ingenting med regn att göra, så orsaken är bara asfalten.”','Vad händer med mängden vatten i luften när den blir varmare?'],['”Det var otur.”','Hjälper det svaret staden att förbereda sig?']],
    ['Brukar en enskild översvämning ha en eller flera orsaker?','Leta efter ett svar som nämner risk och mer än en orsak.'],
    'Varmare luft kan innehålla mer vatten, så risken för skyfall ökar. Men en enskild översvämning har ofta flera orsaker, till exempel hur staden är byggd.')
];

omrade({ arskurs:'8', amne:'geografi', omrade:'geografiska-forhallanden-monster-och-processer', namn:'Geografiska förhållanden, mönster och processer',
  vadKanDu:[
    { del:'geografi-ak8-jordbavningar-vulkaner', spar:1, uppgift:S1[0] },
    { del:'geografi-ak8-jordbavningar-vulkaner', spar:1, uppgift:S1[3] },
    { del:'geografi-ak8-sarbara-platser', spar:1, uppgift:SP1[0] },
    { del:'geografi-ak8-jordbavningar-vulkaner', spar:2, uppgift:S2[1] },
    { del:'geografi-ak8-sarbara-platser', spar:2, uppgift:SP2[0] },
    { del:'geografi-ak8-jordbavningar-vulkaner', spar:3, uppgift:S3[0] },
    { del:'geografi-ak8-jordbavningar-vulkaner', spar:3, uppgift:S3[3] },
    { del:'geografi-ak8-sarbara-platser', spar:3, uppgift:SP3[0] }
  ],
  delar:{
    'geografi-ak8-jordbavningar-vulkaner':{
      titel:'Jordbävningar och vulkaner',
      forklaring:[
        '[[Jordskorpan]] är uppdelad i stora [[plattor|platta]]. De rör sig några centimeter per år. Där två plattor möts finns en [[plattgräns]]. De flesta [[jordbävningar|jordbävning]] och [[vulkaner|vulkan]] finns vid sådana gränser.',
        'Plattor kan glida isär, tryckas ihop eller glida förbi varandra i sidled. När de glider isär kan [[magma]] komma upp. När de trycks ihop kan berg och vulkaner bildas. När de glider i sidled skakar marken, men det blir sällan vulkaner.',
        'En jordbävning under havet kan flytta mycket vatten. Då kan det bli en [[tsunami]]. Den går snabbt över djupt hav och blir hög nära land.',
        'Ingen kan stoppa plattorna. Men samhällen kan minska skadorna med säkra hus, [[varningssystem]], övningar och kartor över risker. Hur stora skadorna blir beror alltså också på regler och pengar.',
        'I Sverige är starka jordbävningar mycket ovanliga. Har du varit med om en och tycker att ämnet känns jobbigt? Prata med en vuxen du litar på.'
      ],
      exempel:{ titel:'Exempel: varför skakar det ofta i Chile?', steg:[
        'Läge: Chile ligger längs en plattgräns. En platta under havet trycks in under Sydamerika.',
        'Vad händer: plattorna fastnar i varandra. Spänningen växer i många år och släpper sedan i ett ryck.',
        'Följd för samhället: Chile har hårda byggregler och övar ofta. Många hus kan svaja utan att falla.',
        'Slutsats: naturen förklarar varför det skakar. Regler och övning förklarar varför skadorna ofta blir mindre än de kunde ha blivit.'
      ] },
      ord:{
        'jordskorpan':'Jordens yttersta, hårda lager.',
        'platta':'En stor del av jordskorpan som rör sig långsamt.',
        'plattgräns':'Platsen där två plattor möts.',
        'jordbävning':'När marken skakar för att spänning släpper i jordskorpan. Kallas också skalv.',
        'vulkan':'En öppning i jordskorpan där magma, gas och aska kan komma ut.',
        'magma':'Smält sten under marken. När den har kommit ut heter den lava.',
        'tsunami':'Mycket långa vågor som kan bildas när havsbotten plötsligt rör sig.',
        'varningssystem':'Mätare, signaler och regler som gör att människor kan varnas i tid.',
        'skalv':'Ett kortare ord för jordbävning.',
        'förstärka':'Att göra ett hus starkare, till exempel med stål eller betong.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'I en tidning står det (skrivet för övningen): ”Jordbävningar är naturens fel. Det finns inget människor kan göra.” Skriv ett svar till tidningen. Förklara vad som är rätt i påståendet och vad som saknas. Använd ordet plattgräns och ge två exempel på vad ett samhälle kan göra. Skriv 6–8 meningar.',
        checklista:['Jag förklarar vad som är rätt, med ordet plattgräns.','Jag förklarar vad som saknas i påståendet.','Jag ger två exempel på vad ett samhälle kan göra och hur det hjälper.','Jag har skrivit 6–8 meningar.'],
        exempel:'Det är rätt att människor inte kan stoppa … Men tidningen glömmer att …',
        modell:{
          1:'Det är rätt att människor inte kan stoppa jordbävningar. De flesta börjar vid en plattgräns, där två plattor rör sig. Men tidningen glömmer att skadorna kan bli mindre. Ett samhälle kan bygga hus som svajar utan att falla. Det kan också ha övningar i skolor. Då vet alla vad de ska göra när marken skakar.',
          2:'Tidningen har rätt i en sak. Jordbävningar beror på att plattor rör sig, och ingen kan stoppa rörelsen vid en plattgräns. Men det saknas något viktigt i påståendet. Hur stora skadorna blir beror också på samhället. Med bra byggregler kan husen tåla starka skakningar. Med ett varningssystem kan människor vid kusten hinna upp på en höjd före en tsunami. Därför kan två städer få olika stora skador av samma skalv.',
          3:'Påståendet blandar ihop två saker: skalvet och skadorna. Skalvet är naturens verk. Plattor fastnar i varandra vid en plattgräns, och till slut släpper spänningen. Skadorna beror däremot också på vad människor har gjort i förväg. Säkra hus skyddar även när ingen hinner varna, så de är kanske det viktigaste skyddet. Riskkartor hjälper dessutom kommuner att placera sjukhus och skolor på säkrare platser. Allt detta kostar pengar, och därför har länder olika möjligheter. Det är alltså inte bara naturen som avgör vad som händer efter ett skalv.'
        }
      }
    },
    'geografi-ak8-sarbara-platser':{
      titel:'Sårbara platser',
      forklaring:[
        'En plats är [[sårbar]] när naturen kan ställa till skada och när människorna där inte är tillräckligt skyddade. Den här delen handlar om [[översvämning]] och [[torka]].',
        'Naturen spelar roll: låg mark nära vatten översvämmas oftare, och platser med lite regn drabbas av torka. Men människors val spelar också roll. [[Asfalt]] gör att regn rinner av snabbt. En [[våtmark]] som byggs över kan inte längre ta emot vatten.',
        'Risker kan minskas. Man kan bygga [[vallar|vall]], bygga högre upp, spara våtmarker, spara vatten och varna människor i tid. Att bestämma hur marken ska användas kallas [[samhällsplanering]].',
        'Samma storm kan ge olika skador i två länder. Det beror på hus, varningar, pengar och var människor bor. Därför räcker det inte att bara titta på vädret.',
        'Har du själv varit med om en översvämning eller torka, och känns ämnet jobbigt? Prata med en vuxen du litar på.'
      ],
      exempel:{ titel:'Exempel: varför är Nederländerna sårbart?', steg:[
        'Läge: ungefär en fjärdedel av landet ligger under havets yta, och stora floder rinner ut där.',
        'Människors val: marken har torrlagts för att få plats med åkrar och städer.',
        'Skydd: efter en stor översvämning 1953 byggdes höga vallar och barriärer mot havet. Några floder har senare fått mer plats att svämma över.',
        'Slutsats: läget gör landet sårbart, men planeringen gör att miljontals människor kan bo där.'
      ] },
      ord:{
        'sårbar':'Kan ta skada utan starkt skydd.',
        'översvämning':'När vatten täcker mark som brukar vara torr.',
        'torka':'En lång period med mycket mindre vatten än vanligt.',
        'vall':'En lång, hög kant som stänger ute vatten.',
        'våtmark':'Blöt mark som kan ta emot mycket vatten, till exempel ett kärr.',
        'asfalt':'Hårt material på vägar. Regn kan inte sjunka ner genom det.',
        'samhällsplanering':'Att bestämma var man bygger och vad marken används till.',
        'skyfall':'Mycket kraftigt regn på kort tid.',
        'bördig':'Bra att odla i.',
        'damm':'En vägg tvärs över en flod som samlar vatten.',
        'skyddsrum':'En stark byggnad där människor kan vara säkra.'
      },
      antal:8,
      spar:{ 1:SP1, 2:SP2, 3:SP3 },
      skriv:{
        uppgift:'Staden Åby (påhittad) ligger lågt vid en å och har fått vatten i husen två gånger på tio år. Skriv ett förslag till kommunen. Förklara varför staden är sårbar. Ge två förslag som minskar risken och skriv en nackdel med ett av dem. Skriv 6–8 meningar.',
        checklista:['Jag förklarar varför staden är sårbar.','Jag ger två förslag och förklarar hur de hjälper.','Jag skriver en nackdel med ett av förslagen.','Jag har skrivit 6–8 meningar.'],
        exempel:'Åby är sårbart eftersom … Jag föreslår att … En nackdel är …',
        modell:{
          1:'Åby är sårbart eftersom staden ligger lågt vid en å. När det regnar mycket stiger ån och vattnet rinner in i husen. Jag föreslår att kommunen bygger en vall. Den stänger ute vattnet från ån. Jag föreslår också att alla får en varning i mobilen när ån stiger. Då hinner människor flytta sina saker och ta sig till en säker plats. En nackdel med vallen är att den kostar mycket pengar.',
          2:'Åby är sårbart av två skäl. Staden ligger lågt vid ån, och mycket av marken är täckt av asfalt. Regnet kan inte sjunka ner utan rinner snabbt till ån. Mitt första förslag är att göra om en parkering till en våtmark som kan ta emot vatten. Mitt andra förslag är att nya hus bara får byggas högre upp. Då står färre hus i vägen om ån stiger. En nackdel med våtmarken är att det blir färre platser för bilar.',
          3:'Att Åby har översvämmats två gånger på tio år beror både på läget och på hur staden är byggd. Ån går inte att flytta, men sårbarheten går att minska. Jag föreslår att kommunen sparar ängarna längs ån, så att vattnet kan breda ut sig där ingen bor. Jag föreslår också en låg vall runt de hus som redan finns. Vallen har en nackdel, för vattnet som stängs ute rinner vidare och kan drabba byar längre ner. Därför måste kommunen planera tillsammans med dem. Varningar och övningar behövs också, för inget skydd håller mot allt. Det blir dyrt, men två översvämningar på tio år har också kostat mycket.'
        }
      }
    }
  } });
})();
/* === SLUT: geografiska-forhallanden-monster-och-processer === */

/* === OMRÅDE: hallbar-utveckling === */
/* Geografi åk 8: Hållbar utveckling. Sveriges export: SCB (varor, hela 2025 och januari–september 2026). Fartyg: UNCTAD 2025. Tilva, Mirel, Oriva, Aldia, Borea, Lunda och alla personer är påhittade. */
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
/* Liggande stapeldiagram: STAPLAR('Så långt gled klossen', 'cm', 40, 10, [['trägolv', 30], …]) – max och steg på axeln. Namn på högst 12 tecken. */
const STAPLAR = (titel, enhet, max, steg, rader) => { const x0 = 100, b = 180, X = v => x0 + v / max * b, h = 30 + rader.length * 32; let s = '';
  for (let v = 0; v <= max; v += steg) s += `<line x1="${X(v)}" y1="24" x2="${X(v)}" y2="${h}" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 3"/><text x="${X(v)}" y="${h + 17}" text-anchor="middle">${fmt(v)}</text>`;
  rader.forEach(([n, v], i) => { const y = 30 + i * 32; s += `<text x="${x0 - 6}" y="${y + 16}" text-anchor="end">${esc(n)}</text><rect x="${x0}" y="${y}" width="${X(v) - x0}" height="22" style="fill:var(--n-terracotta-soft)" stroke="currentColor" stroke-width="1.5"/>`; });
  return { figure:`<svg viewBox="0 0 300 ${h + 40}" role="img" aria-label="Stapeldiagram: ${esc(titel)}, i ${esc(enhet)}. ${rader.map(([n, v]) => `${esc(n)} ${fmt(v)}`).join(', ')}."><text x="0" y="13">${esc(titel)}</text>${s}<text x="${x0 + b / 2}" y="${h + 35}" text-anchor="middle">${esc(enhet)}</text></svg>` }; };


const HAMN = TEXT('Hamnen i Tilva växer (skriven för övningen)',
  'Tilva var länge en liten fiskehamn. För fem år sedan byggde staden ut den. Då kunde stora fartyg från andra länder lägga till. Nu kommer det ett fartyg varje dag.',
  'Reza kör en av de nya kranarna och har fast lön för första gången. Ines fiskar med en liten båt. Båten har fått flytta till en vik längre bort. Det tar en timme mer att komma ut. Zofia har ett kafé vid hamnen. Där äter många av dem som lastar fartygen lunch.');
const FABRIK = TEXT('Värmen i fabriken (skriven för övningen)',
  'Neema syr skjortor i en fabrik i Tanzania. Skjortorna säljs i Europa. ”Lönen betalar min hyra och min systers skola”, säger Neema. ”Men förra våren var det 38 grader i salen. Folk mådde dåligt.” Chefen sade att alla fabriker har det varmt och att det inte gick att göra något.',
  'Arbetarna köpte en termometer. De skrev upp temperaturen tre gånger om dagen i två månader. De valde två personer som skulle tala för alla. Sedan visade de listan för chefen och för företaget i Europa som köper skjortorna. Efter ett möte satte fabriken in fläktar, och pauserna blev längre.',
  'Chefen Baraka är nöjd med fläktarna men irriterad på köparen. ”De ställer krav på bättre villkor, och det är bra”, säger Baraka. ”Men samma vecka ber de om ett lägre pris för varje skjorta. Vem ska då betala fläktarna?”');

const S1 = [
  V('Ett sågverk i Norrland säljer plankor till ett byggföretag i Egypten. Vad är affären för de två länderna?', 'Export för Sverige och import för Egypten',
    [['Import för Sverige och export för Egypten','Åt vilket håll åker plankorna? Vilket ord betyder att varor går ut ur landet?'],['Export för både Sverige och Egypten','Säljer båda länderna plankorna? Vad gör Egypten?']],
    ['Vilket land säljer, och vilket land köper?','Tänk på exit, som betyder utgång. Vilket av orden börjar på ex?'],
    'Export är varor som lämnar landet. Import är varor som kommer in. Samma affär är alltså export för den som säljer och import för den som köper.'),
  N('År 2025 sålde Sverige varor till andra länder för 2 044 miljarder kronor. Sverige köpte varor för 1 979 miljarder. Hur många miljarder mer sålde Sverige än det köpte?', 65,
    [[4023,'Du har lagt ihop talen. Vad frågar man efter när det står ”mer än”?'],[75,'Kontrollera räkningen. Hur långt är det från 1 979 upp till 2 000?'],[165,'Kontrollera räkningen. Hur långt är det från 1 979 till 2 044?']],
    ['Vilket räknesätt visar en skillnad?','Räkna först upp från 1 979 till 2 000. Fortsätt sedan till 2 044.'],
    '2 044 − 1 979 = 65 miljarder kronor. Siffrorna kommer från SCB. Sverige sålde alltså lite mer än det köpte. Båda delarna är viktiga: många fabriker i Sverige behöver delar från andra länder.'),
  V('På ön Mirel växer te mycket bra. Att bygga cyklar där är dyrt, för allt stål måste fraktas dit. Ön säljer te och köper cyklar. Vad vinner ön på det?', 'Ön kan använda sin tid till det den gör bäst.',
    [['Ön slipper vara beroende av andra länder.','Varifrån kommer cyklarna? Vad händer om de inte kommer?'],['Ön kan sluta odla och bara köpa det den behöver.','Hur får ön pengar till cyklarna? Vad är det den säljer?']],
    ['Vad är billigt att göra på ön, och vad är dyrt?','Hur många cyklar får ön om den odlar te och byter, jämfört med om den bygger själv?'],
    'Att satsa på det man gör bäst kallas specialisering. Då får båda sidor ofta mer. Men ön blir också beroende av att någon vill köpa te och av att cyklarna kommer fram.'),
  T('Ett land vill att varor från andra länder ska bli dyrare. Därför måste den som för in varorna betala en avgift vid gränsen till staten. Vad kallas avgiften?', 'tull', ['tullen','tullar','tullavgift','en tull','tullavgiften'],
    [['skatt','Det är en sorts skatt. Men den som bara gäller varor över gränsen har ett eget namn. Vilket?'],['moms','Moms betalas på det mesta man köper i landet. Vad heter avgiften vid gränsen?']],
    ['Vad heter myndigheten som kontrollerar varor vid gränsen?','Ordet har fyra bokstäver och slutar på två likadana.'],
    'Det kallas tull. Staten får in pengar, och varor från andra länder blir dyrare. En tull kan skydda företag i landet, men den som köper får ofta betala mer.', 'Ordet börjar på t. Vad heter avgiften på varor som förs in i ett land?'),
  V('Läs texten. Vem har fått det sämre sedan hamnen byggdes ut?', 'Ines, som får längre väg till fisket',
    [['Reza, som arbetar med de stora fartygen','Vad har hänt med Rezas lön?'],['Zofia, som serverar mat till arbetarna','Får kaféet fler eller färre gäster när hamnen växer?']],
    ['Vad har ändrats för var och en av de tre?','Skriv plus eller minus bredvid varje namn.'],
    'Ines båt har fått flytta, och resan tar en timme mer. Reza har fått fast lön och Zofia fler gäster. Mer handel kan alltså ge olika följder för människor i samma stad.', HAMN),
  V('Rosor från Kenya skickas till Europa med flyg. Kaffe från Kenya skickas med fartyg. Vad är den viktigaste orsaken?', 'Rosor vissnar snabbt, men kaffebönor håller länge.',
    [['Rosor är tunga, men kaffebönor väger nästan ingenting.','Vad väger mest: en säck kaffe eller en låda blommor? Vilket fraktsätt klarar tung last?'],['Rosor odlas vid kusten, men kaffe odlas i inlandet.','Om rosorna växte vid havet, vore det då enklast med flyg eller med fartyg?']],
    ['Hur lång tid tar resan med flyg, och hur lång tid tar den med fartyg?','Vad händer med blommorna och bönorna under flera veckor till havs?'],
    'Ett fartyg behöver flera veckor. Det klarar kaffebönorna men inte rosorna. Flyg är dyrare och släpper ut mer för varje kilo. Därför används det mest för varor som måste fram snabbt eller är mycket dyra.'),
  V('Tabellen visar vad landet Oriva säljer till andra länder. Priset på kaffe sjunker kraftigt i hela världen. Varför blir det ett stort problem för just Oriva?', 'Det mesta av inkomsterna kommer från en enda vara.',
    [['Det finns för lite kaffe kvar att dricka i landet.','Handlar problemet om hur mycket kaffe det finns eller om vad man får betalt?'],['Det går inte att odla kaffe när priset är lågt.','Växer kaffet sämre för att priset sjunker? Vad är det som minskar?']],
    ['Hur stor del av pengarna kommer från kaffe?','Tänk dig ett land där varje vara ger lika mycket. Hur hade det märkts där?'],
    'Kaffet ger 70 av 100 kronor. När priset sjunker minskar nästan alla inkomster. Ett land som säljer många olika varor klarar sig bättre om en av dem blir billig.',
    TABELL('Orivas export, av 100 kronor (skrivet för övningen)', ['Vara','Kronor'], [['Kaffe','70'],['Fisk','20'],['Möbler','10']])),
  O('Det blir torka i ett land som säljer mycket vete. Ordna det som händer, från orsak till följd.', ['Bageriet i ett annat land får betala mer för mjölet.','Skörden av vete blir mycket mindre.','Det finns mindre vete att köpa, så priset stiger.','Brödet i affären blir dyrare.'], 'BCAD',
    ['Vad är det första som händer på åkern när det inte regnar?','Vem märker det höga priset först: bageriet eller den som köper bröd?'],
    'Torkan ger en mindre skörd (B). Då stiger priset på vete (C). Bageriet betalar mer för mjölet (A), och brödet blir dyrare (D). Vädret i ett land kan alltså märkas i en affär långt bort.', 'Brödet är det sista steget. Vad måste ha blivit dyrare före det?'),
  V('Globalisering betyder att länder och människor i världen knyts allt mer samman. Vilket är ett exempel på det?', 'En låt från Sydkorea spelas på en fest i Brasilien.',
    [['En bonde säljer sin ost på torget i den egna byn.','Hur många länder är med i det exemplet?'],['En familj odlar potatis som den äter upp själv.','Lämnar potatisen gården? Vad måste passera gränser för att världen ska knytas samman?']],
    ['Vilket exempel har med mer än ett land?','Måste det vara en vara i en låda, eller kan något annat också resa?'],
    'Globalisering handlar inte bara om varor. Musik, idéer, pengar och människor rör sig också över gränser. Internet har gjort att det går mycket snabbare.')
];
const S2 = [
  V('Ett land inför tull på skor från andra länder. En tull är en avgift som gör varorna dyrare. Vilken grupp har troligen mest nytta av den?', 'Skofabriker i landet, som får mindre konkurrens',
    [['Familjer i landet, som snart ska köpa nya vinterskor','Vad händer med priset på skor när avgiften kommer?'],['Skofabriker i andra länder, som säljer till landet','Blir det fler eller färre som köper deras skor när de blir dyrare?']],
    ['Vilka skor blir dyrare, och vilka blir det inte?','Följ pengarna: vem får fler kunder när utländska skor kostar mer?'],
    'Tullen gör utländska skor dyrare, så fler köper skor från landets egna fabriker. De som köper skor får ofta betala mer. En och samma regel kan alltså gynna en grupp och kosta en annan.'),
  N('En butik köper in en cykelhjälm från ett annat land för 400 kronor. Landet har 20 procent tull, alltså en avgift vid gränsen. Hur många kronor kostar hjälmen butiken när tullen är betald?', 480,
    [[420,'Du har lagt till 20 kronor. Men tullen är 20 procent. Hur mycket är 10 procent av 400?'],[80,'Det är bara tullen. Vad kostar hjälmen och tullen ihop?'],[320,'Du har dragit bort tullen. Blir varan billigare eller dyrare av en avgift?']],
    ['Hur mycket är 10 procent av 400 kronor?','Räkna ut tullen först. Lägg den sedan till priset.'],
    '10 procent av 400 är 40, så 20 procent är 80 kronor. 400 + 80 = 480 kronor. Butiken höjer troligen sitt pris. Därför är det ofta kunderna som betalar en stor del av tullen.'),
  V('Costa Rica sålde länge mest kaffe och bananer till andra länder. Nu är instrument till sjukhus den största exportvaran. År 2024 gav de drygt 40 av 100 kronor. Vad har landet troligen vunnit på det?', 'Det är mindre beroende av priset på kaffe och bananer.',
    [['Det behöver inte längre köpa något från andra länder.','Instrumenten görs av plast och metall. Kan man vara säker på att allt finns i landet?'],['Det säljer sina råvaror till ett mycket högre pris.','Är ett instrument till ett sjukhus en råvara eller en färdig vara?']],
    ['Vad hände förut när priset på kaffe sjönk?','Jämför: många olika varor eller bara två. När är risken störst?'],
    'Landet har satsat på utbildning och lockat dit fabriker. Nu kommer inkomsterna från fler håll. Färdiga varor ger dessutom ofta mer pengar än råvaror. Men landet är fortfarande beroende av att andra vill köpa.'),
  O('Ett land tar bort tullen på maskiner. Tullen har gjort utländska maskiner dyra. Ordna det som händer, från orsak till följd.', ['Landets egen maskinfabrik förlorar kunder.','Fabriken börjar göra reservdelar i stället.','Utländska maskiner blir billigare.','Många företag köper maskiner från andra länder.'], 'CDAB',
    ['Vad ändras först när avgiften försvinner?','Varför skulle fabriken byta till något nytt? Vad måste ha hänt före det?'],
    'Maskinerna blir billigare (C), så fler köper dem utifrån (D). Landets fabrik får färre kunder (A) och måste göra något annat (B). Företagen som köper maskiner tjänar på det, men de som arbetar i fabriken får en osäker tid.', 'Börja med priset. Vem handlar annorlunda när priset har ändrats?'),
  V('Läs texten. Vad gjorde arbetarna för att det skulle bli bättre?', 'De samlade egna mätningar och visade dem för köparen.',
    [['De väntade tills företaget i Europa upptäckte värmen.','Vem köpte termometern, och vem skrev listan?'],['De slutade att sy skjortor tills fläktarna var på plats.','Står det i texten att de slutade arbeta? Vad gjorde de i två månader?']],
    ['Vad gjorde arbetarna själva, innan mötet?','Leta i det andra stycket. Vad hade de med sig till chefen?'],
    'Arbetarna mätte, skrev upp och visade sina siffror. Då gick det inte att säga att värmen var en känsla. De påverkade sina villkor själva genom att använda bevis och vända sig till flera som bestämmer.', FABRIK),
  V('På Island finns stora fabriker som gör aluminium. Råvaran kommer med fartyg från andra världsdelar. Att göra aluminium kräver enormt mycket el. Varför ligger fabrikerna på Island?', 'Där finns mycket el från vattenkraft och jordvärme.',
    [['Där finns det mest råvara till aluminium i marken.','Läs igen. Varifrån kommer råvaran?'],['Där bor de flesta företag som köper aluminium.','Island har ungefär 400 000 invånare. Räcker det för att köpa allt?']],
    ['Vad behövs det mest av, förutom råvaran?','Tänk på Islands natur. Vad kan forsar och varm mark ge?'],
    'Det är billigare att frakta råvaran till elen än att frakta elen till råvaran. Island har specialiserat sig på något som landets natur passar för. Nästan allt aluminium går sedan på export.'),
  T('Flera länder kommer överens om att ta bort avgifter och andra hinder för varor mellan sig. Vad kallas handel utan sådana hinder? Skriv ett ord.', 'frihandel', ['fri handel','frihandeln','fri-handel'],
    [['export','Export är att sälja till andra länder. Vilket ord säger att det sker utan hinder?'],['globalisering','Det är ett större ord. Vilket ord handlar just om handel utan avgifter?']],
    ['Vilket ord betyder att något är utan hinder eller tvång?','Sätt ihop det ordet med handel.'],
    'Det kallas frihandel. Mellan länderna i EU finns inga tullar. Den som är för brukar peka på lägre priser. Den som är tveksam brukar peka på jobb som kan försvinna när konkurrensen ökar.', 'Ordet slutar på handel. Vad kallas handel utan hinder?'),
  V('Ett spelföretag i Malmö säljer ett datorspel till spelare i Japan. Spelet laddas ner från internet. Räknas det som export?', 'Ja, för pengar kommer in till Sverige från ett annat land.',
    [['Nej, för ingenting har lämnat Sverige med fartyg eller flyg.','Måste allt som säljs ligga i en låda? Vad är det spelarna betalar för?'],['Nej, för Japan har egna företag som också gör datorspel.','Ändrar det vem som sålde just det här spelet?']],
    ['Vem säljer, vem köper, och i vilka länder finns de?','Export handlar om att sälja till ett annat land. Måste det gå att ta på varan?'],
    'Export kan också vara tjänster, till exempel spel, musik och resor. De har blivit en allt större del av handeln. Därför räcker det inte att räkna containrar när man mäter hur länder hör ihop.'),
  V('Diagrammet visar vilka länder som köpte mest varor från Sverige i januari–september 2026. Talen är avrundade. Vilket mönster ser man?', 'Fyra av de fem länderna ligger nära Sverige.',
    [['Alla fem länderna har fler invånare än Sverige.','Bor det fler människor i Norge, Danmark och Finland än i Sverige?'],['De flesta av länderna ligger utanför Europa.','Räkna: hur många av de fem länderna ligger i en annan världsdel?']],
    ['Var på kartan ligger de fem länderna?','Ett av länderna skiljer sig från de andra. Vilket är det, och hur?'],
    'Tyskland, Norge, Danmark och Finland ligger nära. Det gör frakten kort, och länderna har handlat med varandra länge. USA ligger långt bort men är en mycket stor marknad. Både avstånd och storlek påverkar alltså handeln.',
    STAPLAR('Av 100 kr export, jan–sep 2026', 'kronor', 10, 2, [['Tyskland', 10], ['Norge', 10], ['USA', 8], ['Danmark', 7], ['Finland', 7]]))
];
const S3 = [
  V('Tre länder köper en viktig medicin från andra länder. Vilket land är mest sårbart om handeln störs?', 'Land A, för det har en enda säljare och ett litet lager.',
    [['Land B, för det köper från flest länder av alla tre.','Är det en risk eller ett skydd att kunna köpa från flera?'],['Land C, för det har också bara en enda säljare.','Det stämmer att det är en risk. Men hur länge räcker lagret, jämfört med de andra?']],
    ['Vilka två saker i tabellen påverkar risken?','Tänk dig att en fabrik stänger i tre månader. Vad händer i varje land?'],
    'Land A har bara en säljare, och lagret räcker i två veckor. Land C har också en säljare men hinner leta efter en ny. Land B kan köpa från någon annan. Man måste alltså läsa båda kolumnerna tillsammans.',
    TABELL('Köp av medicin (skrivet för övningen)', ['Land','Säljare','Lager'], [['A','1 land','2 veckor'],['B','5 länder','2 månader'],['C','1 land','8 månader']])),
  V('Läs texten. Vilket problem är det Baraka pekar på?', 'Köparen vill ha bättre villkor men betala mindre.',
    [['Köparen bryr sig inte alls om hur arbetarna har det.','Vad säger Baraka om de krav som köparen ställer?'],['Arbetarna kostar för mycket för att skjortorna ska säljas.','Klagar Baraka på arbetarna eller på någon annan?']],
    ['Vilka två saker ber köparen om samma vecka?','Går de två sakerna ihop? Vem får i så fall betala?'],
    'Baraka tycker att kraven är bra. Men lägre pris gör det dyrare för fabriken att uppfylla dem. Ansvaret för villkor finns alltså i flera led: hos fabriken, hos köparen och hos staten som gör lagar.', FABRIK),
  N('En odling säljer 300 säckar kryddor för 2 000 kronor säcken. Nästa år är priset 1 500 kronor (skrivet för övningen). Hur många fler säckar måste odlingen sälja för att få lika mycket pengar?', 100,
    [[400,'Så många säckar behövs sammanlagt. Hur många fler är det än förut?'],[75,'Du har räknat 25 procent av 300. Räcker 375 säckar? Räkna ut inkomsten.'],[500,'Det är hur mycket priset har sjunkit för varje säck. Vad är det frågan gäller?']],
    ['Hur mycket pengar fick odlingen första året?','Dela den inkomsten med det nya priset. Jämför sedan med hur många säckar det var från början.'],
    '300 · 2 000 = 600 000 kronor. 600 000 / 1 500 = 400 säckar, alltså 100 fler. Priset sjönk med en fjärdedel, men säckarna måste öka med en tredjedel. Och om alla odlingar säljer mer kan priset sjunka igen.'),
  V('I ett land diskuterar man tull på vete från andra länder. Alla tre argumenten är för tullen. Vilket handlar om att landet ska klara en kris?', 'Vi kan få mat även om handeln stannar.',
    [['Våra bönder slipper tävla mot billigt vete.','Handlar det om en kris eller om hur bönderna har det till vardags?'],['Staten får in pengar på varje säck.','Vad kan pengarna göra? Är det själva pengarna som ger mat i en kris?']],
    ['Vad kan hända med varor från andra länder i en kris?','Dela in argumenten: pengar, jobb och trygghet. Vilket hör till trygghet?'],
    'Argumentet säger att landet bör kunna odla själv om fartygen inte kommer. Det finns också argument emot, till exempel att brödet blir dyrare. Den som sorterar argumenten ser vad de egentligen är oense om.'),
  V('Malik säger: ”Handel är som en match. Om ett land vinner måste ett annat förlora.” Vad har Malik missat?', 'Båda kan tjäna på bytet om de är bra på olika saker.',
    [['Det land som säljer mest vinner alltid matchen.','Vad ska ett land göra med pengarna om det aldrig köper något?'],['Båda förlorar, för varorna måste fraktas väldigt långt.','Varför skulle två länder fortsätta handla om båda förlorade?']],
    ['Varför byter två personer saker med varandra av fri vilja?','Tänk dig ett land med mycket fisk och ett land med mycket spannmål.'],
    'Handel sker oftast för att båda sidor tror att de tjänar på den. Men vinsten kan bli ojämnt delad. Inom ett land kan också en grupp vinna och en annan förlora. Liknelsen med en match är därför för enkel.'),
  V('Tabellen visar vad en verkstad i varje land hinner på en dag. Den gör antingen stolar eller cyklar. Aldia är snabbast på båda. Varför kan det ändå löna sig att Borea gör cyklarna?', 'Borea offrar färre stolar än Aldia för varje cykel.',
    [['Borea hinner fler cyklar på en dag än Aldia.','Läs kolumnen för cyklar. Vilket tal är störst?'],['Borea hinner lika många stolar på en dag som Aldia.','Läs kolumnen för stolar. Är talen lika?']],
    ['Hur många stolar kunde ha blivit gjorda i stället för en cykel, i varje land?','I Aldia är det 20 stolar eller 10 cyklar. Dela 20 med 10. Gör samma sak för Borea.'],
    'I Aldia kostar en cykel 20 / 10 = 2 stolar. I Borea kostar den 8 / 8 = 1 stol. Tillsammans får länderna mest om Borea gör cyklar och Aldia gör stolar. Handel kan alltså löna sig även när ett land är snabbast på allt.',
    TABELL('En dags arbete (skrivet för övningen)', ['Land','Stolar','Cyklar'], [['Aldia','20','10'],['Borea','8','8']])),
  V('En regering säger: ”Exporten har ökat med 30 procent på fem år. Alltså har alla i landet fått det bättre.” Vilken uppgift behöver du mest för att pröva slutsatsen?', 'Hur löner och priser har ändrats för olika grupper',
    [['Hur många fartyg som lämnar landets största hamn','Säger antalet fartyg något om hur människor har det?'],['Hur mycket exporten har ökat i länderna bredvid','Det går att jämföra länder. Men vad visar det om alla inom landet?']],
    ['Vilka gäller slutsatsen, och vad betyder ”fått det bättre”?','Pengarna från exporten hamnar någonstans. Hur kan du se var?'],
    'Exporten kan öka utan att alla får del av pengarna. Då behövs uppgifter om löner, priser och jobb för olika grupper. Ett enda stort tal för hela landet döljer skillnader mellan människor.'),
  O('Ett land höjer tullen på stål för att hjälpa sina stålverk. Ordna hur det kan påverka en annan bransch, från orsak till följd.', ['Bilfabriken måste höja priset på sina bilar.','Stål från andra länder blir dyrare i landet.','Färre köper bilarna, och fabriken anställer färre.','Bilfabriken får högre kostnader för sitt stål.'], 'BDAC',
    ['Vad blir dyrare direkt när tullen höjs?','Bilfabriken köper stål och säljer bilar. Vad märker den först?'],
    'Stålet blir dyrare (B), och bilfabriken får högre kostnader (D). Den höjer priset (A) och säljer färre bilar (C). Stålverken kan samtidigt få fler kunder. En regel för en bransch kan alltså få följder för en annan.', 'Följ stålet: från gränsen, in i fabriken och ut som bil. Var börjar det?'),
  N('Ett land släpper ut 50 miljoner ton växthusgaser (skrivet för övningen). 10 miljoner av dem kommer från varor som säljs till andra länder. Varor som landet köper orsakar 25 miljoner ton i andra länder. Hur många miljoner ton orsakar det som invånarna själva använder?', 65,
    [[75,'Du har räknat med det landet köper. Men vem använder varorna som landet säljer?'],[40,'Du har dragit bort exporten. Vilka utsläpp i andra länder hör också till det invånarna köper?'],[85,'Du har lagt ihop alla tre talen. Vilket av dem gäller varor som andra använder?']],
    ['Vilka varor använder invånarna: de som säljs bort eller de som köps in?','Börja med 50. Ta bort det som hör till andra och lägg till det som hör till invånarna.'],
    '50 − 10 + 25 = 65 miljoner ton. Siffran blir större än utsläppen inom landet. Båda sätten att räkna är riktiga, men de svarar på olika frågor. Därför ska man alltid läsa hur ett utsläpp är räknat.')
];

omrade({ arskurs:'8', amne:'geografi', omrade:'hallbar-utveckling', namn:'Hållbar utveckling',
  vadKanDu:[
    { del:'geografi-ak8-handel-globalisering', spar:1, uppgift:S1[0] },
    { del:'geografi-ak8-handel-globalisering', spar:1, uppgift:S1[6] },
    { del:'geografi-ak8-handel-globalisering', spar:2, uppgift:S2[0] },
    { del:'geografi-ak8-handel-globalisering', spar:2, uppgift:S2[4] },
    { del:'geografi-ak8-handel-globalisering', spar:3, uppgift:S3[0] },
    { del:'geografi-ak8-handel-globalisering', spar:3, uppgift:S3[4] }
  ],
  delar:{
    'geografi-ak8-handel-globalisering':{
      titel:'Handel och globalisering',
      forklaring:[
        '[[Globalisering]] betyder att länder och människor i världen knyts allt mer samman. Varor, pengar, idéer och människor rör sig över gränser. Ungefär 80 procent av varorna i världshandeln, räknat i mängd, går med fartyg.',
        'Det ett land säljer till andra kallas [[export]]. Det som landet köper kallas [[import]]. Länder satsar ofta på det de gör bäst. Det kallas [[specialisering]]. Då kan varor bli billigare, men länderna blir också [[beroende]] av varandra.',
        'En stat kan påverka handeln med [[tull]]. Då blir varor från andra länder dyrare. Tar länder bort sådana hinder kallas det [[frihandel]]. Människor är oense om hur mycket tull som är bra.',
        'Handel kan ge jobb, lägre priser och ny teknik. Den kan också ge utsläpp, låga löner och jobb som försvinner. Därför behöver man fråga: vem vinner, vem förlorar och vem kan påverka?'
      ],
      exempel:{ titel:'Exempel: en regnjacka och två länder', steg:[
        'Ett svenskt företag ritar en regnjacka. Den sys i Portugal och säljs i Sverige.',
        'För Portugal är jackan export. För Sverige är den import.',
        'Fördelar: sömmerskor i Portugal får arbete, och företaget slipper bygga en egen fabrik.',
        'Nackdel: om fabriken i Portugal får problem har företaget inga jackor att sälja.',
        'Slutsats: båda tjänar på handeln, men de blir också beroende av varandra.'
      ] },
      ord:{
        'globalisering':'Att länder och människor i världen knyts allt mer samman.',
        'export':'Varor och tjänster som ett land säljer till andra länder.',
        'import':'Varor och tjänster som ett land köper från andra länder.',
        'specialisering':'Att satsa på det man gör bäst och köpa resten av andra.',
        'beroende':'Att behöva någon annan för att klara sig.',
        'tull':'En avgift på varor som förs in i ett land.',
        'frihandel':'Handel utan tullar och andra hinder mellan länder.',
        'konkurrens':'När flera försöker sälja till samma kunder.',
        'råvara':'Något från naturen som man tillverkar varor av.',
        'sårbar':'När något snabbt kan skadas eller störas.',
        'villkor':'Hur man har det på sitt arbete, till exempel lön, tid och säkerhet.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'Ett företag från ett annat land vill bygga en stor batterifabrik i staden Lunda (skrivet för övningen). Fabriken ger 500 jobb, och batterierna ska säljas till hela Europa. Fabriken behöver mycket el och vatten. Den betalar högre lön än stadens små verkstäder. Förklara vem som kan vinna och vem som kan förlora. Ge ett förslag på vad staden kan kräva. Skriv 6–8 meningar.',
        checklista:['Jag skriver om minst en som kan vinna och minst en som kan förlora.','Jag använder ordet export eller beroende.','Jag ger ett förslag på vad staden kan kräva och säger varför.','Jag har skrivit 6–8 meningar.'],
        exempel:'De som söker arbete kan vinna, för … Men de små verkstäderna kan …',
        modell:{
          1:'De som söker arbete kan vinna på fabriken. Den ger 500 nya jobb med bra lön. Batterierna går på export, så pengar kommer in till staden. Men de små verkstäderna kan förlora. Deras arbetare kanske byter till fabriken, för lönen är högre där. Staden kan kräva att fabriken sparar vatten, så att det räcker till alla.',
          2:'Fabriken kan ge Lunda många fördelar. 500 personer får arbete, och affärer och kaféer får fler kunder. Batterierna går på export till hela Europa. Samtidigt kan de små verkstäderna få problem. De har inte råd att betala lika hög lön och kan förlora sina arbetare. Staden blir också beroende av ett enda stort företag. Därför kan staden kräva att fabriken utbildar nya arbetare. Då behöver den inte ta så många från verkstäderna.',
          3:'Om fabriken är bra för Lunda beror på vem man frågar och hur långt fram man tänker. Den som är arbetslös vinner snabbt, för 500 jobb är mycket i en stad. En liten verkstad kan däremot förlora sin personal till fabriken. Även invånarna kan påverkas, eftersom fabriken använder mycket el och vatten. Batterierna är tänkta för export, så staden blir beroende av att andra länder fortsätter köpa. Om företaget lägger ner drabbas många på samma gång. Staden bör därför kräva ett avtal om vatten och om utbildning. Då finns kunskapen kvar i Lunda, även om fabriken en dag försvinner.'
        }
      }
    }
  } });
})();
/* === SLUT: hallbar-utveckling === */

/* === OMRÅDE: geografins-metoder-och-verktyg === */
/* Geografi åk 8: Geografins metoder och verktyg. Ekvik, Lindvik och alla kartor är påhittade. Texten om Kibera är sann (mapkibera.org). */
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

/* Rutnät med märken, högst två i bredd. nat = [[namn, [[märke, vad det visar, 'A1 B2 …'], …]], …]. Märken: hus, vatten, rand, prick, trad, bok eller tal ('A1:40'). */
const RUTNAT = (nat, kol = 5, rad = 4, c = 22) => { const bred = 18 + kol * c, per = nat.length > 1 ? 2 : 1, hojd = 20 + rad * c + 26;
  const marke = { hus:(x, y) => `<polygon points="${x},${y - 7} ${x + 7},${y} ${x + 5},${y} ${x + 5},${y + 7} ${x - 5},${y + 7} ${x - 5},${y} ${x - 7},${y}" fill="currentColor"/>`,
    vatten:(x, y) => [-3, 4].map(d => `<path d="M${x - 8} ${y + d}q4 -5 8 0t8 0" fill="none" stroke="currentColor" stroke-width="2"/>`).join(''),
    rand:(x, y) => [-6, 0, 6].map(d => `<line x1="${x + d - 4}" y1="${y + 8}" x2="${x + d + 4}" y2="${y - 8}" stroke="currentColor" stroke-width="1.6"/>`).join(''),
    prick:(x, y) => `<circle cx="${x}" cy="${y}" r="5.5" fill="currentColor"/>`,
    trad:(x, y) => `<polygon points="${x},${y - 8} ${x + 7},${y + 4} ${x - 7},${y + 4}" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="${x}" y1="${y + 4}" x2="${x}" y2="${y + 8}" stroke="currentColor" stroke-width="2"/>`,
    bok:(x, y) => `<rect x="${x - 7}" y="${y - 6}" width="14" height="12" fill="none" stroke="currentColor" stroke-width="2"/><line x1="${x}" y1="${y - 6}" x2="${x}" y2="${y + 6}" stroke="currentColor" stroke-width="2"/>` };
  let s = ''; nat.forEach(([namn, lager], i) => { const x0 = (nat.length > 1 ? 4 : (300 - bred) / 2) + (i % per) * 156 + 16 , y0 = 18 + Math.floor(i / per) * hojd;
    for (let k = 0; k < kol; k++) s += `<text x="${x0 + k * c + c / 2}" y="${y0 - 5}" text-anchor="middle">${'ABCDEFG'[k]}</text>`;
    for (let r = 0; r < rad; r++) { s += `<text x="${x0 - 5}" y="${y0 + r * c + c / 2 + 5}" text-anchor="end">${r + 1}</text>`; for (let k = 0; k < kol; k++) s += `<rect x="${x0 + k * c}" y="${y0 + r * c}" width="${c}" height="${c}" fill="none" stroke="currentColor" stroke-width="0.8"/>`; }
    for (const [m, , rutor] of lager) for (const q of rutor.split(' ')) { const x = x0 + 'ABCDEFG'.indexOf(q[0]) * c + c / 2, y = y0 + (q[1] - 1) * c + c / 2; s += m === 'tal' ? `<text x="${x}" y="${y + 5}" text-anchor="middle">${q.split(':')[1]}</text>` : marke[m](x, y); }
    s += `<text x="${x0 + kol * c / 2}" y="${y0 + rad * c + 17}" text-anchor="middle">${esc(namn)}</text>`; });
  const lagen = nat.map(([namn, lager]) => `${namn}: ${lager.map(([m, vad, r]) => m === 'tal' ? `${vad} är ${r.split(' ').map(q => q.replace(':', ' ')).join(', ')}` : `${vad} finns i ${r.split(' ').join(', ')}`).join('. ')}.`).join(' ');
  return { figure:`<svg viewBox="0 0 300 ${Math.ceil(nat.length / per) * hojd}" role="img" aria-label="Rutnät med kolumnerna A till ${'ABCDEFG'[kol - 1]} från vänster till höger och raderna 1 till ${rad} uppifrån och ner. ${esc(lagen)}">${s}</svg>` }; };
const HUSCYKEL = RUTNAT([['Lager 1: hus', [['hus', 'hus', 'A1 B2 B3 D4 E1 E2']]], ['Lager 2: cykelväg', [['rand', 'cykelväg', 'A3 B3 C3 D3 E3']]]]);
const EKVIK = RUTNAT([['Ekvik', [['hus', 'hus', 'A2 B4 C2 E3'], ['bok', 'biblioteket', 'D1'], ['vatten', 'sjön', 'A4 A3']]]], 5, 4, 26);
const LADDA = RUTNAT([['1: parkering', [['prick', 'parkering', 'A1 C2 D4 E2']]], ['2: elkabel', [['rand', 'elkabel', 'A2 B2 C2 D2 E2']]], ['3: naturskydd', [['trad', 'skyddad natur', 'E2 E3 D3']]]]);
const BUSSEN = RUTNAT([['Invånare i varje ruta', [['tal', 'antalet invånare', 'A1:60 B1:20 C1:0 A2:30 B2:40 C2:10 A3:10 B3:50 C3:20']]]], 3, 3, 34);
const SKOG = RUTNAT([['Skog år 2005', [['trad', 'skog', 'A1 B1 C1 D1 E1 A2 B2 C2 D2 E2 A3 B3']]], ['Skog år 2025', [['trad', 'skog', 'A1 B1 C1 A2 B2 C2 A3 B3']]]]);
const HJALP = RUTNAT([['Invånare i varje ruta', [['tal', 'antalet invånare', 'A1:10 B1:40 C1:20 D1:30 E1:0 A2:50 B2:30 C2:10 D2:60 E2:20 A3:0 B3:20 C3:40 D3:10 E3:50']]]], 5, 3, 34);
const TORN = RUTNAT([['1: våtmark', [['vatten', 'våtmark', 'B2 C2 C3']]], ['2: väg', [['rand', 'väg', 'A1 A2 A3 B3 B4 C4 D4 E4']]], ['3: hus', [['hus', 'hus', 'A2 D4 E4']]]]);
const KIBERA = TEXT('Den vita fläcken',
  'Kibera är ett område i Kenyas huvudstad Nairobi. Där bor det mycket tätt. Ändå såg området länge nästan tomt ut på officiella kartor. Det syntes varken skolor, kliniker eller vattenkranar.',
  'År 2009 började en grupp unga invånare ändra på det. Två kartkunniga från USA hjälpte till att starta arbetet. De unga gick runt i sitt eget område med små mottagare som visar var man är. På varje plats noterade de vad som fanns där: en skola, ett apotek, en toalett, en vattenkran. Sedan lade de in allt i en fri karta på internet.',
  'De sorterade uppgifterna efter ämne: hälsa, trygghet, utbildning och vatten. Då gick det att se var något saknades. Invånarna kunde visa kartan när de talade med myndigheter och organisationer.',
  'Arbetet har sedan spridits till fler områden i staden. Kartan måste hela tiden uppdateras, för vägar och hus ändras snabbt.');

const S1 = [
  V('Kommunen Ekvik vill sätta upp en pump för cykeldäck. Den ska stå i en ruta med både hus och cykelväg. Vilken ruta passar?', 'Ruta B3',
    [['Ruta B2','Titta på samma ruta i lager 2. Finns det någon cykelväg där?'],['Ruta D3','Titta på samma ruta i lager 1. Finns det några hus där?']],
    ['Vilka rutor har märken i lager 2?','Leta upp samma rutor i lager 1. I vilken av dem finns också ett hus?'],
    'Cykelvägen går genom rad 3. Av rutorna där finns hus bara i B3. Man måste titta på samma ruta i båda lagren. Det är så ett GIS hittar platser: det lägger lagren ovanpå varandra.', HUSCYKEL),
  T('På kartan över Ekvik visar en öppen bok var biblioteket ligger. I vilken ruta ligger det? Skriv kolumnens bokstav och radens siffra.', 'D1', ['1D','D 1','D:1','D-1','ruta D1'],
    [['A4','I den rutan finns vågor. Vad betyder vågorna, och vilket märke ska du leta efter?'],['C2','I den rutan finns ett hus. Hur ser märket för biblioteket ut?'],['D4','Bokstaven stämmer. Börjar raderna uppifrån eller nerifrån?']],
    ['Vilken bokstav står rakt ovanför boken?','Följ sedan raden åt vänster till siffran.'],
    'Boken finns i kolumn D och rad 1, alltså D1. Bokstaven skrivs först. Med rutor kan två personer tala om samma plats utan att missförstå varandra.', 'Leta upp boken. Vilken bokstav står ovanför, och vilken siffra står till vänster?', { instr:'Skriv en bokstav och en siffra.', ...EKVIK }),
  V('Alba arbetar med en digital karta på kommunen. Nu stänger Alba av lagret med hus. Vad händer?', 'Husen göms på kartan, men uppgifterna finns kvar.',
    [['Husen tas bort för alltid och måste ritas in igen.','Vad händer när lagret slås på igen? Är det som att sudda eller som att släcka?'],['Husen flyttas till det lager som ligger närmast under.','Byter uppgifterna plats bara för att man inte tittar på dem?']],
    ['Är det skillnad på att gömma något och att ta bort det?','Tänk på en genomskinlig plastfilm med hus. Vad händer om du lyfter av den?'],
    'Ett lager går att slå av och på. Uppgifterna finns kvar i systemet hela tiden. Därför kan man visa bara det man behöver just nu och slipper en rörig karta.'),
  V('Det brinner i en skog långt från närmaste stad. Räddningstjänsten öppnar en digital karta. Vilka två lager behöver de först?', 'Bilvägar och platsen för larmet',
    [['Kommungränser och namn på sjöar','Hjälper det brandbilen att komma fram? Vad måste föraren veta?'],['Antal invånare och platser för affärer','Vad ska bilen göra först? Vilken information behövs för det?']],
    ['Vad är det allra första som måste hända när det brinner?','En bil ska köra från en plats till en annan. Vad måste synas på kartan?'],
    'Först måste bilarna hitta fram. Då behövs målet och vägarna. Sedan kan andra lager bli viktiga, till exempel var det finns vatten. Vilka lager man väljer beror på frågan.'),
  V('En digital karta visar en bro över en å. Noor kommer dit och ser att bron är riven sedan två år. Vad är den troligaste förklaringen?', 'Uppgifterna i kartan är äldre än rivningen.',
    [['En digital karta visar alltid hur det ser ut just nu.','Stämmer det med det Noor ser? Vem måste ändra i kartan när en bro rivs?'],['Kartan visar en annan å med samma sorts bro.','Noor har gått dit med hjälp av kartan. Vad har hänt på platsen sedan kartan gjordes?']],
    ['När ändrades platsen, och när ändrades kartan?','Någon måste föra in nya uppgifter. Vad händer om ingen har gjort det?'],
    'En digital karta är inte riktigare än uppgifterna i den. Någon måste uppdatera den när något ändras. Därför är det bra att se efter när ett lager är gjort.'),
  V('Nova springer tre gånger i veckan. Klockan sparar rundan och visar den för alla på nätet. Rundan börjar och slutar alltid på samma plats. Vad kan en okänd person räkna ut?', 'Var Nova troligen bor',
    [['Vem Nova känner','Visar en linje på en karta vilka personer Nova känner? Vad visar den?'],['Vilket arbete Nova har','Finns det något om arbete i rundan? Vad är det som upprepas?']],
    ['Vad är det för en plats man börjar och slutar på varje gång?','Lägg tre rundor ovanpå varandra. Var möts de?'],
    'Den som ser flera rundor kan se var de börjar. Det är ofta hemma. I inställningarna går det att dölja början och slutet eller att bara visa rundan för sig själv. Har någon använt sådana uppgifter på ett obehagligt sätt ska man berätta det för en vuxen.'),
  N('På en karta är varje ruta 500 meter bred. Leo går rakt österut från mitten av ruta A3 till mitten av ruta D3. Hur många meter går Leo?', 1500,
    [[2000,'Du har räknat fyra rutor. Hur många steg är det från A till D?'],[1000,'Det räcker bara till C3. Hur många steg är det från A till D?'],[3500,'Du har kanske räknat 7 rutor. Vilka bokstäver passerar Leo?']],
    ['Hur många gånger byter Leo ruta?','Räkna stegen: A till B, B till C och så vidare.'],
    'Leo byter ruta tre gånger: A till B, B till C och C till D. 3 · 500 = 1 500 meter. Om man räknar rutorna i stället för stegen blir det en ruta för mycket.'),
  O('Amir vill veta vilka busshållplatser som saknar tak. Amir har en digital karta. Ordna arbetet.', ['Amir lägger lagret med tak ovanpå lagret med hållplatser.','Amir bestämmer vilken fråga kartan ska svara på.','Amir åker till några av platserna och kontrollerar.','Amir letar efter hållplatser där det inte finns något tak.'], 'BADC',
    ['Hur vet Amir vilka lager som behövs?','Man kan bara kontrollera svaret när man har fått ett svar. Vad ligger då sist?'],
    'Frågan kommer först (B). Den avgör vilka lager som behövs (A). Sedan letar Amir efter svaret i kartan (D) och kontrollerar på plats (C). Kartan kan ju ha fel eller vara gammal.', 'Vad behöver Amir veta innan det går att välja lager?'),
  V('I ett GIS ritas saker som punkter, linjer eller ytor. En brunn blir en punkt. Vad passar bäst att rita som en linje?', 'En järnväg mellan två städer',
    [['En fotbollsplan vid en skola','Har en plan bara längd, eller breder den ut sig åt alla håll?'],['En fyr på en ensam ö','Fyren står på en enda plats. Vad liknar den mest: en brunn eller en väg?']],
    ['Vad är långt och smalt sett uppifrån?','Tänk på vad man ser från ett flygplan. Vilken sak går från en plats till en annan?'],
    'Järnvägen är lång och smal och går mellan platser. En fyr blir en punkt och en fotbollsplan en yta. Formen gör att datorn kan räkna: antal för punkter, längd för linjer och area för ytor.')
];
const S2 = [
  V('En kommun ska sätta upp en stolpe där man laddar elcyklar. Den ska stå på en parkering, och det ska finnas en elkabel. Det får inte vara skyddad natur. Vilken ruta passar?', 'Ruta C2',
    [['Ruta E2','Där finns både parkering och elkabel. Men vad visar det tredje lagret?'],['Ruta D4','Där finns en parkering. Men vad visar lagret med elkabel?']],
    ['Vilka rutor är kvar när du har prövat det första kravet?','Stryk en ruta så fort den bryter mot ett krav. Ta ett lager i taget.'],
    'Parkeringar finns i A1, C2, D4 och E2. Av dem har bara C2 och E2 elkabel. E2 är skyddad natur, så C2 är den enda som klarar alla tre kraven. Varje lager stryker några rutor.', LADDA),
  V('En kommun valde plats för en lekplats med hjälp av lagren vägar, hus och träd. När grävmaskinen kom ringde ett företag och sade: ”Det där är vår mark.” Vilket lager hade behövts?', 'Vem som äger marken',
    [['Hur tät trafiken är','Det kan vara bra att veta. Men hade det hindrat just det här problemet?'],['Vilken sorts träd som växer där','Kommunen hade redan ett lager med träd. Vad var det företaget ringde om?']],
    ['Vad handlar företagets klagomål om?','Tänk dig ett lager som hade fått kommunen att välja en annan plats. Vad visar det?'],
    'Kartan kunde inte svara på en fråga som ingen hade ställt. Ett lager med ägare hade visat problemet direkt. När man använder GIS måste man alltid fråga: Vad saknas?'),
  N('En bokbuss ska stanna i ruta B2. De som bor i den rutan kan gå till bussen. Det kan också de som bor i rutorna rakt ovanför, under, till vänster och till höger. Hur många invånare kan gå till bussen?', 150,
    [[110,'Du har räknat rutorna runt om. Vilka bor allra närmast bussen?'],[240,'Du har räknat alla rutor. Är de som ligger snett med i regeln?'],[40,'Så många bor i själva rutan B2. Vilka fler kan gå dit?']],
    ['Vilka fem rutor gäller regeln?','Skriv upp talet i varje ruta innan du lägger ihop. Rutorna i hörnen räknas inte.'],
    '40 + 20 + 50 + 30 + 10 = 150 invånare. Ett GIS kan räkna så för alla rutor på en gång. Då kan kommunen jämföra olika platser och se var bussen når flest.', BUSSEN),
  O('Fyra platser prövas för ett utegym. Ordna dem efter hur många av kraven de klarar. Börja med den som klarar flest.', ['Plats A','Plats B','Plats C','Plats D'], 'CDAB',
    ['Hur många ja har varje plats?','Skriv ett tal bredvid varje plats, från 0 till 3.'],
    'Plats C klarar alla tre kraven, D två, A ett och B inget. En sådan lista gör det tydligt varför en plats väljs. Men om ett krav är viktigare än de andra måste man räkna på ett annat sätt.', 'Räkna alla ja på varje rad. Vilken plats har flest?',
    TABELL('Utegym (skrivet för övningen)', ['Plats','Ljus','Plan mark','Buss'], [['A','nej','ja','nej'],['B','nej','nej','nej'],['C','ja','ja','ja'],['D','ja','nej','ja']])),
  V('Kartorna visar skogen i samma område två olika år (skrivet för övningen). Norr är uppåt. Var har skog försvunnit?', 'I nordöstra delen, där det nu är tomt i fyra rutor',
    [['I sydvästra delen, där det nu är tomt i tre rutor','Titta på raderna 3 och 4 till vänster. Har något ändrats där mellan åren?'],['I hela området, där det nu är glesare i varje ruta','Jämför ruta A1 de båda åren. Har den ändrats?']],
    ['Vilka rutor har träd på den ena kartan men inte på den andra?','Jämför en rad i taget. Åt vilket väderstreck ligger de rutor som skiljer sig?'],
    'Skogen saknas i D1, E1, D2 och E2 år 2025. De ligger uppe till höger, alltså i nordost. Kartorna visar var något har ändrats. Men de visar inte varför. Det kan vara en storm, ett nytt bostadsområde eller avverkning.', SKOG),
  T('GIS är en förkortning. G står för geografiskt och I för informations-. Vad står S för? Skriv ordet.', 'system', ['systemet','ett system','systemen','informationssystem'],
    [['karta','GIS är mer än en karta. Vilket ord på s betyder att flera delar arbetar ihop?'],['satellit','Satelliter kan ge uppgifter till ett GIS. Men vad kallas helheten, där allt samlas?']],
    ['Vilket ord använder man om flera delar som hör ihop och fungerar tillsammans?','Man har ett sådant för nerver i kroppen och för planeter runt solen.'],
    'GIS betyder geografiskt informationssystem. Det är alltså inte bara en karta. Det är program, uppgifter och människor som tillsammans samlar in, ordnar och undersöker information om platser.', 'Ordet börjar på s. Vad heter flera delar som fungerar ihop?'),
  V('En kommun vill visa hur mycket vatten som används i olika områden. Den kan visa varje hus för sig eller ett genomsnitt för rutor på en kvadratkilometer. Vilken fördel har de stora rutorna?', 'Ingen enskild familj går att peka ut på kartan.',
    [['Kartan visar mer exakt vem som använder mest.','Kan man se ett visst hus i en ruta med hundratals hus?'],['Uppgifterna blir nyare än om varje hus visas.','Blir en mätning nyare av att man räknar ihop den med andra?']],
    ['Vad kan grannar få veta om varje hus visas för sig?','Jämför: vad kan man se i en ruta med 300 hus?'],
    'Uppgifter om en viss familj är privata. När många hus räknas ihop syns mönstret men inte den enskilda. Nackdelen är att skillnader inom rutan försvinner. Man måste alltså väga nytta mot integritet, alltså rätten till privatliv.'),
  V('Sami lägger till ett lager med sjöar. Då försvinner alla båtleder från skärmen. Lagret med båtleder är fortfarande påslaget. Vad har troligen hänt?', 'Lagret med sjöar ligger överst och täcker båtlederna.',
    [['Båtlederna har raderats när det nya lagret lades till.','Lagret är ju fortfarande påslaget. Kan det finnas kvar utan att synas?'],['Båtleder och sjöar kan inte visas på samma karta.','Var går båtleder? Skulle det vara konstigt att visa dem tillsammans?']],
    ['I vilken ordning ligger lagren?','Tänk på papper i en hög. Vad ser du om det översta är färgat och täckande?'],
    'Ordningen spelar roll. Ett lager med fyllda ytor täcker det som ligger under. Sami kan flytta båtlederna överst eller göra sjöarna genomskinliga. Uppgifterna är inte borta.'),
  V('Läs texten. Vad gjorde de unga invånarnas karta möjligt?', 'Att visa myndigheter var något saknades',
    [['Att flytta alla skolor till samma gata','Vad gjorde de unga: byggde de skolor eller ritade de in dem?'],['Att slippa uppdatera kartan i framtiden','Vad står det i sista meningen om kartan?']],
    ['Vad hände när de sorterade uppgifterna efter ämne?','Leta i det tredje stycket. Till vem visade de kartan?'],
    'När allt var sorterat gick det att se var det till exempel saknades vatten. Då hade invånarna något att visa upp. Kartan löste inte problemen, men den gjorde dem synliga. Invånarna själva hade kunskapen.', KIBERA)
];
const S3 = [
  N('En ny hjälpstation ska ligga i ruta B2 eller ruta D2. Den når sin egen ruta och rutorna rakt ovanför, under, till vänster och till höger. Hur många fler invånare når den bästa platsen?', 20,
    [[30,'Du har jämfört bara B2 och D2. Vilka grannrutor når stationen också?'],[150,'Så många når den bästa platsen. Hur många fler är det än den andra?'],[130,'Så många når den ena platsen. Vad är skillnaden mot den andra?']],
    ['Hur många invånare når stationen från B2, och hur många från D2?','Fem rutor för varje plats. Räkna ut de två summorna och jämför.'],
    'B2 når 30 + 40 + 20 + 50 + 10 = 150. D2 når 60 + 30 + 10 + 10 + 20 = 130. Skillnaden är 20. I D2 bor det fler än i B2, men grannrutorna avgör. Därför räcker det inte att titta på en enda ruta.', HJALP),
  V('I en kommun kan invånarna anmäla trasiga gatlampor med mobilen. Anmälningarna blir punkter på en karta. I stadsdelen Myren finns inga punkter. Vad är säkrast att säga?', 'Ingen har anmält någon lampa där, men de kan ändå vara trasiga.',
    [['Alla lampor där fungerar, för annars hade kartan visat någon punkt.','Vad måste någon göra för att det ska bli en punkt? Kan det ha uteblivit?'],['Ingen i Myren använder mobilen, för annars hade de anmält något.','Kan kartan visa varför ingen har anmält? Vad vet du säkert?']],
    ['Vad är det som blir en punkt: lampan eller anmälan?','Hitta minst två olika förklaringar till att området är tomt. Vilket svar stämmer med alla?'],
    'Kartan visar anmälningar, inte lampor. Kanske fungerar allt, kanske har ingen hört talas om tjänsten. Tomt på kartan betyder inte tomt i verkligheten. Kommunen bör kontrollera på plats innan den bestämmer var pengarna ska användas.'),
  V('Läs texten. Varför är det en styrka att invånarna själva gjorde kartan?', 'De visste vad som fanns och vad som var viktigt att visa.',
    [['De gjorde inga fel, för de bodde själva i området.','Kan den som bor på en plats också skriva fel? Vad är det de har mer av?'],['De behövde inga mätningar, för de kunde området utantill.','Vad hade de med sig när de gick runt?']],
    ['Vem bestämmer annars vad som ska vara med på en karta?','Jämför med de officiella kartorna. Vad hade den som ritade dem inte sett eller frågat om?'],
    'En karta visar det som någon har valt att ta med. De som bor på platsen vet vilka vägar, kranar och skolor som används. Därför kan en karta gjord av invånarna svara på andra frågor än en officiell karta.', KIBERA),
  V('En kommun vill planera nya busslinjer. Ett företag erbjuder uppgifter om hur tusentals mobiler rör sig under en dag. Vilken fråga är viktigast att ställa när det gäller integritet?', 'Går det att räkna ut vem någon av mobilerna tillhör?',
    [['Går det att visa mobilerna i samma karta som bussarna?','Det är en fråga om teknik. Vad kan skada en person om uppgifterna sprids?'],['Går det att få med fler mobiler så att kartan blir säkrare?','Det kan ge bättre siffror. Men skyddar det dem som blir följda?']],
    ['Vad betyder integritet?','Tänk på en mobil som ligger stilla varje natt på samma plats. Vad avslöjar den?'],
    'Även utan namn kan en rörelse avslöja var någon bor och arbetar. Därför ska uppgifterna räknas ihop till grupper, så att ingen kan pekas ut. I EU finns en lag som skyddar personuppgifter, och den gäller också platser.'),
  V('Ett lager visar kaféer och ett annat visar cykelställ. De finns ofta i samma rutor. Bruno säger: ”Kaféerna gör att folk börjar cykla.” Vad är en bättre förklaring?', 'Båda finns troligen där många människor rör sig.',
    [['Cykelställen gör att folk börjar dricka mer kaffe.','Då har du bara bytt håll. Vad kan i stället vara orsak till båda?'],['Lagren måste vara fel, för sakerna hör inte ihop.','Kan två saker finnas på samma plats utan att den ena orsakar den andra?']],
    ['Betyder samma plats att det ena orsakar det andra?','Vilka platser i en stad brukar ha både kaféer och cykelställ? Vad har platserna gemensamt?'],
    'Lagren visar ett samband, alltså att två saker finns på samma ställen. De visar inte orsaken. Här finns troligen en tredje sak bakom: många människor. Den som använder GIS måste skilja på samband och orsak.'),
  O('Ett litet fel i ett lager kan få stora följder. Ordna det som händer.', ['Kommunen bygger parken i den ruta som datorn föreslår.','Någon för in en gammal soptipp i fel ruta i lagret.','Arbetare hittar skräp i marken, och bygget stoppas.','Datorn visar att marken i rutan är ren.'], 'BDAC',
    ['Var uppstår felet: i datorn, i marken eller när uppgifterna förs in?','Datorn litar på uppgifterna. Vad svarar den då, och vad gör kommunen sedan?'],
    'Uppgiften förs in fel (B). Datorn räknar rätt men på fel uppgifter (D). Kommunen litar på svaret (A) och upptäcker felet för sent (C). En kontroll på plats före bygget hade kostat mindre.', 'Datorn kan inte svara innan den har fått uppgifter. Vad måste då komma först?'),
  V('Ett torn för att titta på fåglar ska byggas. Rutan ska ha en väg men inget hus. Den ska ligga intill en våtmark: rakt ovanför, under, till vänster eller till höger. Den får inte själv vara våtmark. Vilka två rutor klarar allt?', 'B3 och C4',
    [['A2 och B3','Den ena klarar allt. Men vad visar lager 3 i den andra?'],['B3 och D3','Den ena klarar allt. Men går det någon väg genom den andra?']],
    ['Vilka rutor har väg men inget hus?','Skriv upp dem. Pröva sedan om någon grannruta är våtmark. Snett räknas inte.'],
    'Väg utan hus finns i A1, A3, B3, B4 och C4. B3 ligger under B2 och till vänster om C3. C4 ligger under C3. De andra har ingen våtmark rakt intill. För att välja mellan B3 och C4 behövs fler uppgifter, till exempel om utsikten.', TORN),
  V('En karta med stora rutor visar i genomsnitt 100 invånare per liten ruta i ett område. En noggrannare karta visar att de fyra små rutorna har 0, 0, 0 och 400 invånare. Vad visar jämförelsen?', 'Stora rutor kan dölja att alla bor på samma ställe.',
    [['Stora rutor visar fel, för summan stämmer inte.','Räkna: vad är 4 · 100, och vad är summan i de små rutorna?'],['Stora rutor är bättre, för de visar var folk bor.','Var i området bor folk enligt den stora rutan? Kan man se det?']],
    ['Vad blir summan i de två kartorna?','Summan är lika. Vad är det då som skiljer kartorna åt?'],
    'Båda kartorna är rätt räknade: 4 · 100 = 400. Men den stora rutan ser ut som om folk bor jämnt utspridda. Rutornas storlek påverkar alltså vad man ser. Ska man placera en busshållplats behövs de små rutorna.'),
  N('En våtmark är inritad på en karta. Varje ruta är 200 meter lång och 200 meter bred. År 2010 fyllde våtmarken 6 rutor. Nu fyller den 4 rutor. Hur många kvadratmeter har den minskat?', 80000,
    [[400,'Du har räknat 2 · 200. Hur stor yta har en ruta som är 200 meter åt båda hållen?'],[160000,'Så stor är våtmarken nu. Hur mycket har den minskat?'],[40000,'Det är en ruta. Hur många rutor har försvunnit?'],[240000,'Så stor var våtmarken år 2010. Hur mycket är det som har försvunnit?']],
    ['Hur stor yta har en enda ruta?','Räkna 200 · 200. Hur många sådana rutor är borta?'],
    'En ruta är 200 · 200 = 40 000 m². Två rutor har försvunnit: 2 · 40 000 = 80 000 m². Det är ungefär elva stora fotbollsplaner. När lager från olika år jämförs går det att mäta förändring.')
];

omrade({ arskurs:'8', amne:'geografi', omrade:'geografins-metoder-och-verktyg', namn:'Geografins metoder och verktyg',
  vadKanDu:[
    { del:'geografi-ak8-digitala-kartor', spar:1, uppgift:S1[0] },
    { del:'geografi-ak8-digitala-kartor', spar:1, uppgift:S1[4] },
    { del:'geografi-ak8-digitala-kartor', spar:2, uppgift:S2[0] },
    { del:'geografi-ak8-digitala-kartor', spar:2, uppgift:S2[6] },
    { del:'geografi-ak8-digitala-kartor', spar:3, uppgift:S3[1] },
    { del:'geografi-ak8-digitala-kartor', spar:3, uppgift:S3[6] }
  ],
  delar:{
    'geografi-ak8-digitala-kartor':{
      titel:'Digitala kartor och GIS',
      forklaring:[
        'Ett [[GIS|gis]] samlar information om platser i en digital karta. Uppgifterna ligger i olika [[lager]]. Ett lager visar en sorts information, till exempel vägar, hus eller vatten.',
        'Lagren går att slå på och av och lägga ovanpå varandra. Då kan man hitta platser som klarar flera krav. Med ett [[rutnät]] går det att tala om en viss plats, till exempel ruta B3: kolumn B, rad 3.',
        'Ett GIS är aldrig bättre än uppgifterna i det. Fråga alltid: Hur gammalt är lagret? Vem har gjort det? Vad saknas?',
        'Uppgifter om platser kan också avslöja privata saker. Den som delar var någon är måste tänka på [[integritet]].'
      ],
      exempel:{ titel:'Exempel: var ska en fruktlund planteras?', steg:[
        'Fråga: vilken plats har sol, vatten i närheten och ingen väg?',
        'Lager: vi väljer solljus, vatten och vägar. Hus behövs inte för den här frågan.',
        'Vi lägger ihop lagren och stryker rutor. Tre rutor blir kvar.',
        'Kontroll: lagret med solljus är från i år, men lagret med vägar är tio år gammalt.',
        'Slutsats: vi åker dit och ser efter innan vi bestämmer oss.'
      ] },
      ord:{
        'gis':'Geografiskt informationssystem. Program och uppgifter som visar och undersöker platser.',
        'lager':'En sorts information i en digital karta, till exempel alla vägar.',
        'rutnät':'Rutor över en karta med bokstäver och siffror, så att man kan peka ut en plats.',
        'integritet':'Rätten till privatliv och att själv bestämma vad andra får veta.',
        'uppdatera':'Att föra in nya uppgifter så att något stämmer med hur det är nu.',
        'samband':'När två saker ofta finns eller händer tillsammans.',
        'våtmark':'Mark som är blöt en stor del av året, till exempel en mosse.',
        'genomsnitt':'Hur det skulle vara om allt var jämnt fördelat.'
      },
      antal:8,
      spar:{ 1:S1, 2:S2, 3:S3 },
      skriv:{
        uppgift:'Kommunen Lindvik ska sätta upp två kranar med dricksvatten utomhus (skrivet för övningen). Kranarna ska vara till nytta för många. Du ska hjälpa kommunen med ett GIS. Föreslå tre lager som kommunen behöver och förklara varför. Berätta hur lagren används tillsammans. Skriv också vad som kan bli fel. Skriv 6–8 meningar.',
        checklista:['Jag föreslår tre lager och förklarar varför de behövs.','Jag berättar hur lagren används tillsammans.','Jag skriver om något som kan bli fel.','Jag har skrivit 6–8 meningar.'],
        exempel:'Det första lagret ska visa … Det behövs eftersom … Om ett lager är gammalt …',
        modell:{
          1:'Kommunen behöver tre lager. Det första visar vattenledningar, för kranen måste få vatten. Det andra visar gångvägar, för där går många förbi. Det tredje visar vem som äger marken, för kommunen måste få bygga där. När lagren läggs ihop syns de rutor som klarar allt. Något kan bli fel om lagret med ledningar är gammalt.',
          2:'Jag föreslår lagren vattenledningar, gångvägar och ägare till marken. Ledningarna behövs eftersom det blir dyrt att gräva långt. Gångvägarna visar var många går och kan bli törstiga. Lagret med ägare visar om kommunen får bygga på platsen. När lagren läggs ovanpå varandra kan kommunen stryka alla rutor där något saknas. Ett problem är att en ledning kan ha flyttats sedan lagret gjordes. Därför bör någon åka till platsen och kontrollera innan arbetet börjar.',
          3:'Kranarna gör mest nytta där många rör sig, så ett lager ska visa hur många som går på olika vägar. Ett andra lager ska visa vattenledningar, eftersom de avgör var det går att bygga. Ett tredje lager ska visa var det redan finns kranar. De nya bör hamna på andra ställen. Tillsammans visar lagren platser där behovet är stort och bygget möjligt. Men det finns en risk. Om kommunen räknar gående med hjälp av mobiler kan enskilda personer pekas ut. Därför ska siffrorna visas för stora grupper, och kommunen ska kontrollera platserna innan den bestämmer sig.'
        }
      }
    }
  } });
})();
/* === SLUT: geografins-metoder-och-verktyg === */
