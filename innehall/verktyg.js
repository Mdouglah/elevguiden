/* ==========================================================
   ELEVGUIDEN – VERKTYG FÖR UPPGIFTERNA
   Används av innehållsfilerna (innehall/matematik-ak7.js och de andra)
   och av appen i index.html. Läses också av scripts/kontrollera-elevguiden.mjs.
   ========================================================== */
const escRaw = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* Text som visas: mellanrummet i stora tal (1 000) blir hårt, så att talet aldrig delas mellan två rader.
   Elevens egen text (svarsfält, skrivuppgifter) skrivs ut med escRaw och ändras inte. */
const esc = s => escRaw(s).replace(/(\d) (?=\d{3}(?!\d))/g, '$1&#160;');
const rnd = (a,b) => a + Math.floor(Math.random()*(b-a+1));
const pick = a => a[Math.floor(Math.random()*a.length)];
const shuffle = a => { const b=a.slice(); for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];} return b; };
const fmt = n => String(Math.round(n*1000)/1000).replace('.', ',');
const gcd = (a,b) => b ? gcd(b, a % b) : Math.abs(a);
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const near = (a,b) => Math.abs(a-b) < 1e-6;
/* Förkortat bråk som text, till exempel 2/6 -> 1/3 */
const fracStr = (n,d) => { const g = gcd(n,d); return d/g === 1 ? `${n/g}` : `${n/g}/${d/g}`; };
/* 1x skrivs som x */
const cx = n => n === 1 ? 'x' : `${n}x`;
/* Stora tal med mellanrum: 45000 -> 45 000 */
const numSp = n => fmt(n).replace(/^(-?\d+)/, m => m.replace(/\B(?=(\d{3})+(?!\d))/g, ' '));
/* Negativa tal med riktigt minustecken: -4 -> −4 */
const negStr = n => n < 0 ? '−' + fmt(-n) : fmt(n);
/* Negativa tal inom parentes när de står efter ett räknesätt: -4 -> (−4) */
const negPar = n => n < 0 ? `(${negStr(n)})` : fmt(n);
/* Exponenter som små siffror: 10 och 4 -> 10⁴ */
const supStr = n => String(n).split('').map(c => c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');
/* Lista med "och" sist: 3, 5 och 8 */
const andList = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' och ' + a[a.length - 1];

/* Tolkar tal: 12 / 0,25 / 150 kr / 25 % / 3/4 / x = 5 / −4 / 12 cm */
function parseNum(raw){
  const s = String(raw).toLowerCase().replace(/[−–]/g,'-')
    .replace(/kr|%|procent|poäng|grader|timmar|liter|meter|gram|°c|°|st/g,'')
    .replace(/[\s ]/g,'').replace(/,/g,'.')
    .replace(/^(£|rad(?=\(?\d))/,'').replace(/^\((\d+)\)$/,'$1')
    .replace(/(cm³|cm²|dm³|m³|m²|km|cm|dm|mm|kg|hg|dl|cl|ml|kilos|kilo|pounds|£|min|m|g|l|h)$/,'')
    .replace(/^[a-z]=/,'');
  const f = s.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
  if (f) { const d = parseFloat(f[2]); return d ? parseFloat(f[1]) / d : NaN; }
  if (!/^[-+]?\d+(\.\d+)?$/.test(s)) return NaN;
  return parseFloat(s);
}
function parseFrac(raw){
  const m = String(raw).replace(/\s/g,'').match(/^(\d+)\/(\d+)$/);
  return m ? {n:+m[1], d:+m[2]} : null;
}
/* Olika apostrofer (don't och don’t) räknas som samma tecken */
const norm = s => String(s).toLowerCase().trim().replace(/[’‘´`]/g, "'").replace(/\s+/g,' ').replace(/[.!?]+$/,'');
/* Spanska, tyska och franska (svarLang på uppgiften): svaret godkänns också utan accent, tilde, ç, omljud och ¿ ¡.
   Tyska: ae, oe, ue och ss godkänns för ä, ö, ü och ß. Ger svaret utan tecken, i de former som kan godkännas. */
const utanTecken = (s, lang) => {
  const bar = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/ß/g, 'ss').trim();
  const n = norm(s).replace(/[¿¡]/g, '').trim();
  return lang === 'de' ? [bar(n), bar(n.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue'))] : [bar(n)];
};
/* Den rätta stavningen när svaret är rätt men saknar tecken (eller stor bokstav i ett tyskt substantiv), annars null */
const rattStavning = (q, raw) => {
  if (q.kind !== 'text' || !q.svarLang) return null;
  const alla = [q.answer, ...(q.accept || [])], ren = x => String(x).trim().replace(/[.!?]+$/, '').trim();
  const exakt = alla.find(x => norm(x) === norm(raw));
  if (exakt !== undefined) return q.svarLang === 'de' && ren(exakt) !== ren(raw) && /[A-ZÄÖÜ]/.test(ren(exakt)) ? exakt : null;
  const mina = utanTecken(raw, q.svarLang);
  if (!mina[0]) return null;
  const traff = alla.find(x => utanTecken(x, q.svarLang).some(u => mina.includes(u)));
  return traff === undefined ? null : traff;
};

/* Frågebyggare. Varje fråga har hints (ledtrådar, minst en) och solution (lösningen).
   diagnose(raw) ger en förklaring av ett vanligt fel, eller null. */
function numQ(o){
  const wrongs = (o.wrongs || []).filter(x => !near(x[0], o.answer));
  return { kind:'number', instr:'Skriv svaret som ett tal.', enDecimal:/Du får avrunda till en decimal/.test(o.instr || ''), ...o,
    diagnose: raw => { const v = parseNum(raw); const w = wrongs.find(x => near(x[0], v)); return w ? w[1] : null; } };
}
function fracQ(o){ return { kind:'fraction', instr:'Skriv svaret som ett bråk, till exempel 2/3.', ...o }; }
function textQ(o){ return { kind:'text', accept:[], ...o }; }
function choiceQ(o){ return { kind:'choice', ...o, options: shuffle(o.options) }; }
/* En fast uppgift (övriga ämnen): ger en ny kopia varje gång, med alternativen i ny ordning */
function fast(o){ return () => (o.kind === 'choice' || o.options) ? choiceQ({ ...o }) : { ...o }; }

/* Enkla figurer. Färgen följer temat, även i nattläge. */
const FIG = {
  /* En kort lästext (svenska, engelska): rubrik (eller null), stycken som lista. lang: till exempel 'en'. */
  lastext(rubrik, stycken, lang=null){ return `<div class="lastext"${lang ? ` lang="${lang}"` : ''}>${rubrik ? `<h3>${esc(rubrik)}</h3>` : ''}${[].concat(stycken).map(p => `<p>${esc(p)}</p>`).join('')}</div>`; },
  rect(a, b, u='cm'){ return `<svg viewBox="0 0 270 150" role="img" aria-label="En rektangel som är ${a} ${u} lång och ${b} ${u} bred"><rect x="30" y="20" width="170" height="90" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="115" y="136" text-anchor="middle">${a} ${u}</text><text x="210" y="70">${b} ${u}</text></svg>`; },
  square(s, u='cm'){ return `<svg viewBox="0 0 270 150" role="img" aria-label="En kvadrat där varje sida är ${s} ${u}"><rect x="60" y="15" width="100" height="100" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="110" y="138" text-anchor="middle">${s} ${u}</text><text x="170" y="70">${s} ${u}</text></svg>`; },
  tri(b, h, u='cm'){ return `<svg viewBox="0 0 270 150" role="img" aria-label="En triangel med basen ${b} ${u} och höjden ${h} ${u}"><polygon points="30,110 210,110 90,20" fill="none" stroke="currentColor" stroke-width="2.5"/><line x1="90" y1="20" x2="90" y2="110" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/><text x="120" y="136" text-anchor="middle">${b} ${u}</text><text x="97" y="74">${h} ${u}</text></svg>`; },
  /* Tallinje från a till b. mark: talet där en prick ritas (eller null). */
  tallinje(a, b, mark=null){
    const n = b - a, W = 300, x0 = 14, step = (W - 2*x0) / n, X = v => x0 + (v - a) * step;
    let t = '';
    for (let v = a; v <= b; v++) {
      const big = v === 0, lbl = n <= 14 || v % 2 === 0 || v === 0;
      t += `<line x1="${X(v)}" y1="${big ? 22 : 26}" x2="${X(v)}" y2="${big ? 42 : 38}" stroke="currentColor" stroke-width="${big ? 2.5 : 1.5}"/>`;
      if (lbl) t += `<text x="${X(v)}" y="60" text-anchor="middle">${negStr(v)}</text>`;
    }
    const m = mark != null ? `<circle cx="${X(mark)}" cy="32" r="6" style="fill:var(--n-terracotta-soft)"/>` : '';
    return `<svg viewBox="0 0 ${W} 70" role="img" aria-label="En tallinje från ${negStr(a)} till ${negStr(b)}${mark != null ? `, med en prick vid ${negStr(mark)}` : ''}"><line x1="${x0 - 8}" y1="32" x2="${W - x0 + 8}" y2="32" stroke="currentColor" stroke-width="2"/>${t}${m}</svg>`;
  }
};

/* ==========================================================
   REGISTRET: varje innehållsfil anropar omrade({...}) för sina områden.
   Nyckeln är årskurs|ämne|område, till exempel 7|matematik|taluppfattning-och-tals-anvandning.
   ========================================================== */
const INNEHALL = {};
function omrade(o){ INNEHALL[`${o.arskurs}|${o.amne}|${o.omrade}`] = o; }
