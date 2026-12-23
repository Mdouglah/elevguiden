// Slår ihop områdesfiler från arbete/delar/ till en innehållsfil per ämne och årskurs
// (innehall/<ämne>-ak<årskurs>.js) och skriver om innehall/register.js.
// Kör: node scripts/sla-ihop.mjs [mapp med områdesfiler, standard arbete/delar]
// Varje område ligger i innehållsfilen mellan markeringarna
//   /* === OMRÅDE: <id> === */  …  /* === SLUT: <id> === */
// En områdesfil i arbete/delar/ med namnet <ämne>-ak<åk>-<id>.js ersätter området med samma id.
// Områdena ställs i Lektionsguidens ordning (innehall/struktur.js).
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const rot = fileURLToPath(new URL("..", import.meta.url));
const ctx = {};
vm.createContext(ctx);
vm.runInContext(readFileSync(join(rot, "innehall/struktur.js"), "utf8") + "\n" + readFileSync(join(rot, "innehall/egna-omraden.js"), "utf8") + ";this.S=STRUKTUR;this.A=AMNEN;", ctx);
const STRUKTUR = ctx.S, AMNEN = ctx.A;
const AMNESNAMN = Object.fromEntries(AMNEN.map((a) => [a.id, a.namn]));

const BLOCK = /\/\* === OMRÅDE: ([a-z0-9-]+) === \*\/\r?\n([\s\S]*?)\/\* === SLUT: \1 === \*\//g;
const lasBlock = (t) => Object.fromEntries([...t.matchAll(BLOCK)].map((m) => [m[1], m[2].trimEnd() + "\n"]));

// 1. Områdesfiler i arbete/delar
const delarMapp = process.argv[2] ? join(rot, process.argv[2]) : join(rot, "arbete", "delar");
const nya = {}; // "ak|ämne" -> { id: kod }
if (existsSync(delarMapp)) {
  for (const f of readdirSync(delarMapp).filter((f) => f.endsWith(".js"))) {
    const m = f.match(/^([a-z-]+?)-ak(\d)-(.+)\.js$/);
    if (!m) { console.log(`Hoppar över ${f} (namnet ska vara <ämne>-ak<åk>-<område>.js)`); continue; }
    const [, amne, ak, id] = m;
    const ram = (STRUKTUR[ak] || {})[amne];
    if (!ram || !ram.some((o) => o.id === id)) { console.log(`Hoppar över ${f}: området finns inte i struktur.js`); continue; }
    (nya[`${ak}|${amne}`] ||= {})[id] = readFileSync(join(delarMapp, f), "utf8").replace(/^\uFEFF/, "");
  }
}

// 2. Befintliga innehållsfiler + nya områden
const filer = new Set([...readdirSync(join(rot, "innehall")).map((f) => f.match(/^([a-z-]+)-ak(\d)\.js$/)).filter(Boolean).map((m) => `${m[2]}|${m[1]}`), ...Object.keys(nya)]);
const register = {};
for (const nyckel of [...filer].sort()) {
  const [ak, amne] = nyckel.split("|");
  const fil = join(rot, "innehall", `${amne}-ak${ak}.js`);
  const befintliga = existsSync(fil) ? lasBlock(readFileSync(fil, "utf8")) : {};
  const alla = { ...befintliga, ...(nya[nyckel] || {}) };
  const ordning = STRUKTUR[ak][amne].map((o) => o.id).filter((id) => alla[id]);
  if (!ordning.length) continue;
  const huvud = `/* ==========================================================
   ELEVGUIDEN – ${AMNESNAMN[amne].toUpperCase()} ÅRSKURS ${ak}
   Områden och delar som i Lektionsguiden (se innehall/struktur.js och innehall/egna-omraden.js).
   Varje del har uppgifter i tre spår (1, 2, 3). Eleven ser aldrig spåret.
   Varje område ligger i en egen funktion, så att namnen inte krockar.
   Skapas och uppdateras med: node scripts/sla-ihop.mjs
   ========================================================== */
`;
  const kropp = ordning.map((id) => `/* === OMRÅDE: ${id} === */\n${alla[id].trimEnd()}\n/* === SLUT: ${id} === */`).join("\n\n");
  writeFileSync(fil, huvud + "\n" + kropp + "\n");
  register[`${ak}-${amne}`] = ordning;
  const tillagda = Object.keys(nya[nyckel] || {});
  console.log(`${amne}-ak${ak}.js: ${ordning.length} områden${tillagda.length ? ` (nya eller ersatta: ${tillagda.join(", ")})` : ""}`);
}

// 3. register.js
const rader = Object.entries(register).sort(([a], [b]) => a.localeCompare(b, "sv", { numeric: true }))
  .map(([k, ids]) => `  '${k}': [${ids.map((i) => `'${i}'`).join(", ")}]`);
writeFileSync(join(rot, "innehall", "register.js"), `/* ==========================================================
   ELEVGUIDEN – VILKET INNEHÅLL SOM FINNS
   En innehållsfil per ämne och årskurs: innehall/<ämne>-ak<årskurs>.js.
   Här står vilka områden varje fil innehåller. Områden som inte står här
   visas gråa med "Kommer snart". Kontrollskriptet ser till att listan
   stämmer med filerna. Skrivs av: node scripts/sla-ihop.mjs
   ========================================================== */
const INNEHALLSFILER = {
${rader.join(",\n")}
};
`);
console.log("register.js uppdaterad.");
