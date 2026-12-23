// Kontrollerar hela Elevguiden. Kör: node scripts/kontrollera-elevguiden.mjs [sökväg till Lektionsguiden]
// Stoppar (avslutar med fel) om:
// - ett nivåord finns i text som eleven ser
// - en del saknar uppgifter i något spår, eller spåren har olika antal
// - en uppgift saknar ledtråd eller lösning
// - "Vad kan du redan?" inte täcker områdets alla delar och alla spår
// - ett område eller en del inte finns i Lektionsguiden (namn, ordning, id)
// - koden gör nätverksanrop (fetch, XMLHttpRequest, externa skript) eller nämner API-nycklar
// - en skrivuppgift saknar modelltext eller checklista
// Livstemana (innehall/livsteman*.js) kontrolleras i avsnitt 6.
//
// Kontrollera en lös fil (till exempel ett område som ännu inte är ihopslaget med ämnets fil):
//   node scripts/kontrollera-elevguiden.mjs --fil <sökväg till filen> [--fil <fler>]
// Filen kontrolleras som om den stod i register.js, med samma regler.
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { lasLektionsguiden } from "./lektionsguiden.mjs";

const rot = fileURLToPath(new URL("..", import.meta.url));
const argv = process.argv.slice(2), losa = [];
for (let i = 0; i < argv.length; i++) if (argv[i] === "--fil") losa.push(resolve(argv[++i]));
const lgArg = argv.filter((a, i) => a !== "--fil" && argv[i - 1] !== "--fil")[0];
const lg = resolve(lgArg || join(rot, "..", "LektionsGuiden"));
const fel = [], varningar = [];
const stopp = (s) => fel.push(s), varna = (s) => varningar.push(s);

// Samma regel som Lektionsguidens elevblad, plus orden i uppdraget (nivå, spår, fördjupning)
const NIVAORD = /(?<!\p{L})(lätt|lätta|lättare|lättast|svår|svåra|svårare|svårast|grund|grundnivå|fördjupning|fördjupa|utmaning|utmanande|nivå|nivån|nivåer|nivåerna|spår|spåret|spåren|extra|bonus)(?!\p{L})/iu;
function nivaord(text, var_, bara_varning = false) {
  if (typeof text !== "string") return;
  const m = text.match(NIVAORD);
  if (m) (bara_varning ? varna : stopp)(`Nivåord "${m[1]}" i ${var_}: "${text.length > 90 ? text.slice(0, 90) + "…" : text}"`);
}
const lasa = (f) => readFileSync(join(rot, f), "utf8");

// ---------- 1. Ladda appens filer som i webbläsaren ----------
const ctx = { console };
vm.createContext(ctx);
for (const f of ["innehall/verktyg.js", "innehall/struktur.js", "innehall/egna-omraden.js", "innehall/register.js", "innehall/livsteman.js", "innehall/livsteman-ak4-6.js", "innehall/livsteman-ak7-9.js"]) if (f.includes("livsteman-") && !existsSync(join(rot, f))) stopp(`${f} saknas`); else vm.runInContext(lasa(f), ctx, { filename: f });
const get = (namn) => vm.runInContext(namn, ctx);
const AMNEN = get("AMNEN"), STRUKTUR = get("STRUKTUR"), INNEHALLSFILER = get("INNEHALLSFILER"), INNEHALL = get("INNEHALL");

// ---------- 2. Ramen stämmer med Lektionsguiden ----------
// Egna områden (innehall/egna-omraden.js) finns inte i Lektionsguiden och räknas bort här.
const utanEgna = Object.fromEntries(Object.entries(STRUKTUR).map(([ak, a]) => [ak, Object.fromEntries(Object.entries(a).map(([m, omr]) => [m, omr.filter((o) => !o.egen)]))]));
for (const [ak, a] of Object.entries(STRUKTUR)) for (const [m, omr] of Object.entries(a)) {
  const oIds = omr.map((o) => o.id), dIds = omr.flatMap((o) => o.delar.map((d) => d.id));
  for (const id of [...oIds, ...dIds].filter((x, i, l) => l.indexOf(x) !== i)) stopp(`åk ${ak} ${m}: id ${id} finns två gånger. Krockar innehall/egna-omraden.js med en ny lektion i Lektionsguiden?`);
  for (const o of omr.filter((o) => o.egen)) for (const t of [o.namn, ...o.delar.flatMap((d) => [d.titel, d.mal])]) nivaord(t, `åk ${ak} ${m}, eget område`);
}
if (existsSync(join(lg, "content", "lektioner"))) {
  const { amnen, struktur } = lasLektionsguiden(lg);
  if (JSON.stringify(amnen) !== JSON.stringify(AMNEN) || JSON.stringify(struktur) !== JSON.stringify(utanEgna))
    stopp("innehall/struktur.js stämmer inte med Lektionsguiden. Kör: node scripts/bygg-struktur.mjs");
} else varna(`Lektionsguiden hittades inte i ${lg}. Ramen jämfördes bara med innehall/struktur.js.`);

// ---------- 3. Innehållsfilerna ----------
let antalOmraden = 0, antalDelar = 0, antalUppgifter = 0, antalProv = 0;
const VARV = 40; // varje uppgiftsfunktion körs så många gånger (nya tal varje gång)
function kollaUppgift(q, var_) {
  antalProv++;
  if (!q || typeof q !== "object") return stopp(`${var_}: ger ingen uppgift`);
  if (!["number", "choice", "text", "fraction"].includes(q.kind)) stopp(`${var_}: okänd sorts uppgift (${q.kind})`);
  if (!q.prompt || !String(q.prompt).trim()) stopp(`${var_}: saknar frågetext`);
  if (!Array.isArray(q.hints) || !q.hints.length || q.hints.some((h) => !h || !String(h).trim())) stopp(`${var_}: saknar ledtråd`);
  if (!q.solution || !String(q.solution).trim()) stopp(`${var_}: saknar lösning`);
  if (q.kind === "choice") {
    if (!Array.isArray(q.options) || q.options.length < 2) stopp(`${var_}: färre än två svarsalternativ`);
    else if (!q.options.includes(q.answer)) stopp(`${var_}: rätt svar finns inte bland alternativen (${q.answer})`);
    else if (new Set(q.options).size !== q.options.length) stopp(`${var_}: två svarsalternativ är likadana (${q.options.join(" | ")})`);
  }
  if (q.kind === "number" && !Number.isFinite(q.answer)) stopp(`${var_}: svaret är inget tal (${q.answer})`);
  if (q.kind === "number" && /NaN|undefined|Infinity/.test(q.prompt + q.solution + q.hints.join(" "))) stopp(`${var_}: texten innehåller NaN/undefined: ${q.prompt}`);
  const texter = [q.instr, q.prompt, q.solution, q.audio, ...(q.hints || []), ...(q.options || [])];
  for (const t of texter) nivaord(t, var_);
  if (typeof q.diagnose === "function") { try { q.diagnose("0"); } catch (e) { stopp(`${var_}: felförklaringen ger ett fel (${e.message})`); } }
}
function kortaOrd(text) { return [...String(text).matchAll(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g)].map((m) => (m[2] || m[1]).toLowerCase()); }

const attKolla = Object.entries(INNEHALLSFILER).map(([nyckel, omradesIds]) => ({ nyckel, omradesIds, sokvag: null }));
for (const p of losa) attKolla.push({ nyckel: null, omradesIds: null, sokvag: p });
for (const { nyckel, omradesIds, sokvag } of attKolla) {
  let ak, amne, fil, kod;
  if (sokvag) {
    fil = sokvag;
    if (!existsSync(fil)) { stopp(`Filen ${fil} finns inte`); continue; }
    kod = readFileSync(fil, "utf8");
  } else {
    [ak, amne] = [nyckel.split("-")[0], nyckel.split("-").slice(1).join("-")];
    fil = `innehall/${amne}-ak${ak}.js`;
    if (!existsSync(join(rot, fil))) { stopp(`register.js nämner ${fil}, men filen finns inte`); continue; }
    kod = lasa(fil);
  }
  const fore = new Set(Object.keys(INNEHALL));
  try { vm.runInContext(kod, ctx, { filename: fil }); } catch (e) { stopp(`${fil} går inte att läsa: ${e.message}`); continue; }
  const nya = Object.keys(INNEHALL).filter((k) => !fore.has(k));
  if (sokvag) {
    if (!nya.length) { stopp(`${fil} lägger inte in något område med omrade({...})`); continue; }
    [ak, amne] = nya[0].split("|");
    for (const k of Object.keys(INNEHALL)) if (fore.has(k) && nya.includes(k)) stopp(`${fil}: området ${k} finns redan`);
  }
  const iFilen = nya.map((k) => k.split("|")[2]);
  for (const k of nya) { const [a2, m2] = k.split("|"); if (a2 !== ak || m2 !== amne) stopp(`${fil} lägger in ett område för fel ämne eller årskurs: ${k}`); }
  if (!sokvag && JSON.stringify([...iFilen].sort()) !== JSON.stringify([...omradesIds].sort())) stopp(`register.js (${omradesIds.join(", ")}) stämmer inte med områdena i ${fil} (${iFilen.join(", ")})`);
  const ramAmne = (STRUKTUR[ak] || {})[amne];
  if (!ramAmne) { stopp(`${fil}: ämnet ${amne} finns inte i åk ${ak} i Lektionsguiden`); continue; }
  const arMatte = amne === "matematik";

  for (const omId of iFilen) {
    antalOmraden++;
    const c = INNEHALL[`${ak}|${amne}|${omId}`], ram = ramAmne.find((o) => o.id === omId), var0 = `åk ${ak} ${amne} / ${omId}`;
    if (!ram) { stopp(`${var0}: området finns inte i Lektionsguiden`); continue; }
    if (c.namn !== ram.namn) stopp(`${var0}: namnet "${c.namn}" ska vara "${ram.namn}" som i Lektionsguiden`);
    nivaord(ram.namn, `${var0} (områdets namn från Lektionsguiden)`, true);
    const delIds = Object.keys(c.delar || {});
    const ramIds = ram.delar.map((d) => d.id);
    // Delarna ska finnas i Lektionsguiden och stå i samma ordning. En ny lektion i Lektionsguiden som ännu
    // saknar innehåll visas som "Kommer snart" i appen och ger bara en varning här.
    const okanda = delIds.filter((id) => !ramIds.includes(id));
    if (okanda.length) stopp(`${var0}: delarna ${okanda.join(", ")} finns inte i Lektionsguiden`);
    const iOrdning = ramIds.filter((id) => delIds.includes(id));
    if (!okanda.length && JSON.stringify(delIds) !== JSON.stringify(iOrdning)) stopp(`${var0}: delarna ska stå i Lektionsguidens ordning (${iOrdning.join(", ")})`);
    for (const id of ramIds) if (!delIds.includes(id)) varna(`${var0}: delen ${id} finns i Lektionsguiden men har inget innehåll än (visas som Kommer snart)`);

    // "Vad kan du redan?"
    const vk = c.vadKanDu || [];
    if (vk.length < 6 || vk.length > 8) stopp(`${var0}: "Vad kan du redan?" har ${vk.length} frågor, ska vara 6–8`);
    for (const id of delIds) if (!vk.some((x) => x.del === id)) stopp(`${var0}: "Vad kan du redan?" har ingen fråga om delen ${id}`);
    for (const s of [1, 2, 3]) if (!vk.some((x) => x.spar === s)) stopp(`${var0}: "Vad kan du redan?" har ingen fråga i spår ${s}`);
    vk.forEach((x, i) => {
      if (!delIds.includes(x.del)) stopp(`${var0}: "Vad kan du redan?" fråga ${i + 1} gäller en del som inte finns (${x.del})`);
      if (![1, 2, 3].includes(x.spar)) stopp(`${var0}: "Vad kan du redan?" fråga ${i + 1} har inget spår 1–3`);
      if (i && x.spar < vk[i - 1].spar) stopp(`${var0}: "Vad kan du redan?" ska gå från spår 1 till spår 3 (fråga ${i + 1})`);
      if (typeof x.uppgift !== "function") { stopp(`${var0}: "Vad kan du redan?" fråga ${i + 1} saknar uppgift`); return; }
      for (let v = 0; v < VARV; v++) kollaUppgift(x.uppgift(), `${var0}, "Vad kan du redan?" fråga ${i + 1}`);
    });

    for (const d of ram.delar) {
      const D = c.delar[d.id]; if (!D) continue;
      antalDelar++;
      const var1 = `${var0} / ${d.id}`;
      if (D.titel !== d.titel) stopp(`${var1}: titeln "${D.titel}" ska vara "${d.titel}" som i Lektionsguiden`);
      nivaord(d.titel, `${var1} (titel från Lektionsguiden)`, true);
      if (!Array.isArray(D.forklaring) || !D.forklaring.length) stopp(`${var1}: saknar förklaring`);
      if (!Number.isInteger(D.antal) || D.antal < 3) stopp(`${var1}: antal uppgifter per omgång saknas eller är för litet`);
      const ord = D.ord || {};
      const allaTexter = [...(D.forklaring || []), ...(D.exempel ? [D.exempel.titel, ...D.exempel.steg] : [])];
      for (const t of allaTexter) { nivaord(t, `${var1} förklaring`); for (const k of kortaOrd(t)) if (!ord[k]) stopp(`${var1}: ordet "${k}" saknar förklaring i ord`); }
      for (const [k, f] of Object.entries(ord)) { nivaord(k, `${var1} ord`); nivaord(f, `${var1} ord "${k}"`); if (k !== k.toLowerCase()) stopp(`${var1}: ordet "${k}" ska skrivas med små bokstäver i ord`); }
      // Spåren
      const sp = D.spar || {};
      const antal = [1, 2, 3].map((s) => (Array.isArray(sp[s]) ? sp[s].length : 0));
      if (antal.some((n) => !n)) stopp(`${var1}: saknar uppgifter i spår ${[1, 2, 3].filter((s, i) => !antal[i]).join(", ")}`);
      if (new Set(antal).size > 1) stopp(`${var1}: spåren har olika antal uppgifter (${antal.join(", ")})`);
      if (!arMatte && antal.some((n) => n < 9)) stopp(`${var1}: minst 9 fasta uppgifter per spår behövs (${antal.join(", ")})`);
      if (arMatte && antal.some((n) => n < 3)) stopp(`${var1}: minst 3 uppgiftsfunktioner per spår behövs i matematik (${antal.join(", ")})`);
      for (const s of [1, 2, 3]) (sp[s] || []).forEach((fn, i) => {
        antalUppgifter++;
        if (typeof fn !== "function") return stopp(`${var1} spår ${s} uppgift ${i + 1}: ingen funktion`);
        for (let v = 0; v < (arMatte ? VARV : 3); v++) kollaUppgift(fn(), `${var1} spår ${s} uppgift ${i + 1}`);
      });
      // Skrivuppgift
      if (D.skriv) {
        const w = D.skriv;
        if (!w.uppgift) stopp(`${var1}: skrivuppgiften saknar uppgift`);
        if (!Array.isArray(w.checklista) || !w.checklista.length) stopp(`${var1}: skrivuppgiften saknar checklista`);
        for (const s of [1, 2, 3]) if (!w.modell || !w.modell[s] || !String(w.modell[s]).trim()) stopp(`${var1}: skrivuppgiften saknar modelltext i spår ${s}`);
        if (!w.exempel) stopp(`${var1}: skrivuppgiften saknar exempel (knappen Visa ett exempel)`);
        for (const t of [w.uppgift, w.exempel, ...(w.checklista || []), ...Object.values(w.modell || {})]) nivaord(t, `${var1} skrivuppgift`);
      }
    }
  }
}

// ---------- 4. Nätverksanrop och API-nycklar ----------
const UMAMI = "https://cloud.umami.is/script.js";
const kodfiler = ["index.html", ...readdirSync(join(rot, "innehall")).filter((f) => f.endsWith(".js")).map((f) => "innehall/" + f)];
const NAT = [
  [/\bfetch\s*\(/, "fetch"], [/XMLHttpRequest/, "XMLHttpRequest"], [/sendBeacon/, "sendBeacon"], [/\bWebSocket\b/, "WebSocket"],
  [/\bEventSource\b/, "EventSource"], [/\bimport\s*\(/, "import()"], [/['"`]\/?api\//, "anrop till /api/"],
  [/anthropic|api[_ -]?key|api-nyckel|sk-ant|openai/i, "API-nyckel eller AI-tjänst"],
];
for (const f of [...kodfiler, ...losa]) {
  const t = losa.includes(f) ? readFileSync(f, "utf8") : lasa(f);
  for (const [re, namn] of NAT) if (re.test(t)) stopp(`${f}: ${namn}`);
  for (const m of t.matchAll(/<script[^>]*\bsrc\s*=\s*["']([^"']+)["']/gi)) if (/^(https?:)?\/\//.test(m[1]) && m[1] !== UMAMI) stopp(`${f}: externt skript ${m[1]}`);
  for (const m of t.matchAll(/\.src\s*=\s*([`'"])(.*?)\1/g)) if (!/^innehall\//.test(m[2])) stopp(`${f}: laddar ett skript som inte ligger i appen (${m[2]})`);
  for (const m of t.matchAll(/https?:\/\/[^\s"'`)<]+/g)) if (!/^https:\/\/(norvayapp\.se|cloud\.umami\.is\/script\.js|www\.w3\.org)/.test(m[0]) && !/bris\.se/.test(m[0])) varna(`${f}: adress ${m[0]}`);
}
if (existsSync(join(rot, "api")) && readdirSync(join(rot, "api")).length) stopp("Mappen api/ finns kvar. Elevguiden ska inte ha någon serverfunktion.");

// ---------- 5. Nivåord i appens egen text (index.html utan kommentarer) ----------
const utanKommentarer = (t) => t.replace(/\/\*[\s\S]*?\*\//g, "").replace(/<!--[\s\S]*?-->/g, "");
utanKommentarer(lasa("index.html")).split(/\r?\n/).forEach((rad, i) => { const m = rad.match(NIVAORD); if (m) stopp(`Nivåord "${m[1]}" i index.html rad ${i + 1}: ${rad.trim().slice(0, 100)}`); });
utanKommentarer(lasa("innehall/livsteman.js")).split(/\r?\n/).forEach((rad, i) => nivaord(rad, `innehall/livsteman.js rad ${i + 1}`));

// ---------- 6. Livstemana: sex teman i två versioner ----------
const TEMAN = ["hjalp", "vanskap", "grupptryck", "natet", "studieteknik", "vagafel"];
const LIV = get("LIVSTEMAN");
let antalTeman = 0;
for (const st of ["4-6", "7-9"]) {
  const T = LIV[st];
  if (!T) { stopp(`Livstemana för åk ${st} saknas`); continue; }
  if (T.map((t) => t.id).join() !== TEMAN.join()) stopp(`Livstemana åk ${st}: fel teman eller ordning (${T.map((t) => t.id).join()})`);
  for (const t of T) {
    antalTeman++;
    const v = `Livstema ${st} ${t.id}`, finns = (x) => typeof x === "string" && x.trim();
    for (const f of ["title", "badge", "lead"]) if (!finns(t[f])) stopp(`${v}: saknar ${f}`);
    const alla = (x, var_) => typeof x === "string" ? (nivaord(x, var_), /undefined|NaN|\bnull\b/.test(x) && stopp(`${var_}: trasig text`)) : x && typeof x === "object" && Object.values(x).forEach((y) => alla(y, var_));
    alla(t, v);
    if (!Array.isArray(t.facts) || t.facts.length < 3) stopp(`${v}: färre än 3 faktarutor`);
    const text = JSON.stringify(t.facts || []);
    for (const f of t.facts || []) if (!finns(f.h) || [f.p, f.steps, f.list].filter(Boolean).length !== 1) stopp(`${v}: faktaruta "${f.h}" ska ha en av p, steps, list`);
    for (const m of text.matchAll(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g)) if (!(t.ord || {})[(m[2] || m[1]).toLowerCase()]) stopp(`${v}: ordet "${m[2] || m[1]}" saknar förklaring`);
    if (!Array.isArray(t.quiz) || t.quiz.length < 6) stopp(`${v}: färre än 6 frågor`);
    for (const q of t.quiz || []) {
      if (!finns(q.p) || !finns(q.why) || !Array.isArray(q.opts) || q.opts.length < 3 || new Set(q.opts).size !== q.opts.length) stopp(`${v}: ofullständig fråga "${q.p}"`);
      else for (const o of q.opts.slice(1)) if (!(q.fel || []).some((x) => x[0] === o && finns(x[1]))) stopp(`${v}: "${o}" saknar ledande fråga`);
    }
    if (!Array.isArray(t.scenarios) || t.scenarios.length < 5) stopp(`${v}: färre än 5 situationer`);
    for (const s of t.scenarios || []) if (!finns(s.s) || s.c.length < 3 || s.c.some((c) => !finns(c[0]) || typeof c[1] !== "boolean" || !finns(c[2])) || !s.c.some((c) => c[1])) stopp(`${v}: ofullständig situation "${s.s}"`);
    const e = t.exercise || {};
    if (!finns(e.title) || !["reflect", "message", "plan"].includes(e.type) || (e.type === "reflect" && !(e.questions || []).length) || (e.type === "message" && !(finns(e.task) && finns(e.template) && (e.check || []).length)) || (e.type === "plan" && !finns(e.min))) stopp(`${v}: ofullständigt uppdrag`);
  }
}

// ---------- Resultat ----------
let ramO = 0, ramD = 0;
for (const ak of Object.keys(STRUKTUR)) for (const a of Object.keys(STRUKTUR[ak])) for (const o of STRUKTUR[ak][a]) { ramO++; ramD += o.delar.length; }
console.log(`Ramen: ${AMNEN.length} ämnen, ${ramO} områden, ${ramD} delar (åk 4–9).`);
console.log(`Med innehåll: ${antalOmraden} områden, ${antalDelar} delar, ${antalUppgifter} uppgiftsfunktioner, ${antalProv} prövade uppgifter. ${antalTeman} livsteman.`);
if (varningar.length) { console.log(`\nVarningar (${varningar.length}):`); for (const v of [...new Set(varningar)]) console.log("  - " + v); }
if (fel.length) { console.log(`\nSTOPP – ${fel.length} fel:`); for (const f of [...new Set(fel)].slice(0, 200)) console.log("  ✗ " + f); process.exit(1); }
console.log("\nAllt godkänt.");
