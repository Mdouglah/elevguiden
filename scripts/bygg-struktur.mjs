// Skapar innehall/struktur.js från Lektionsguiden: alla årskurser 4–9, ämnen, områden och delar.
// Kör när Lektionsguiden har fått nya lektioner:
//   node scripts/bygg-struktur.mjs [sökväg till Lektionsguiden]
// Standard är mappen LektionsGuiden bredvid detta repo. Lektionsguiden läses bara, den ändras aldrig.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join, resolve } from "node:path";
import { lasLektionsguiden, strukturText } from "./lektionsguiden.mjs";

const rot = fileURLToPath(new URL("..", import.meta.url));
const lg = resolve(process.argv[2] || join(rot, "..", "LektionsGuiden"));
const { amnen, struktur } = lasLektionsguiden(lg);

const text = strukturText(amnen, struktur);
writeFileSync(join(rot, "innehall", "struktur.js"), text, "utf8");
let o = 0, d = 0;
for (const ak of Object.keys(struktur)) for (const a of Object.keys(struktur[ak])) for (const om of struktur[ak][a]) { o++; d += om.delar.length; }
console.log(`innehall/struktur.js: ${amnen.length} ämnen, ${o} områden, ${d} delar (åk 4–9).`);
