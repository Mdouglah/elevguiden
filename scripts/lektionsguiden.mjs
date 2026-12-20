// Läser Lektionsguiden (bara läsning) och ger Elevguidens ram: årskurs → ämne → område → delar.
// Samma ordning som Lektionsguidens startsida: raderna i ämnesplanerna (content/planer/*.md och
// content/plan-fas1.md), annars titeln. Områdena kommer i den ordning deras första lektion står.
// Används av scripts/bygg-struktur.mjs och scripts/kontrollera-elevguiden.mjs.
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, relative, sep } from "node:path";

export const ARSKURSER = [4, 5, 6, 7, 8, 9];
// De praktiska ämnena tas senare (beslut Mustafa 2026-12-15, punkt A1).
export const PRAKTISKA = ["Bild", "Musik", "Slöjd", "Idrott och hälsa", "Hem- och konsumentkunskap"];
// Ämnena i samma ordning som i Lektionsguiden. Moderna språk visas som Spanska, Tyska och Franska.
export const AMNESORDNING = [
  { id: "svenska", namn: "Svenska", grupp: "sprak", lang: "sv" },
  { id: "svenska-som-andrasprak", namn: "Svenska som andraspråk", grupp: "sprak", lang: "sv" },
  { id: "engelska", namn: "Engelska", grupp: "sprak", lang: "en" },
  { id: "spanska", namn: "Spanska", grupp: "sprak", lang: "es" },
  { id: "tyska", namn: "Tyska", grupp: "sprak", lang: "de" },
  { id: "franska", namn: "Franska", grupp: "sprak", lang: "fr" },
  { id: "matematik", namn: "Matematik", grupp: "matte", lang: "sv" },
  { id: "biologi", namn: "Biologi", grupp: "no", lang: "sv" },
  { id: "fysik", namn: "Fysik", grupp: "no", lang: "sv" },
  { id: "kemi", namn: "Kemi", grupp: "no", lang: "sv" },
  { id: "geografi", namn: "Geografi", grupp: "so", lang: "sv" },
  { id: "historia", namn: "Historia", grupp: "so", lang: "sv" },
  { id: "religionskunskap", namn: "Religionskunskap", grupp: "so", lang: "sv" },
  { id: "samhallskunskap", namn: "Samhällskunskap", grupp: "so", lang: "sv" },
  { id: "teknik", namn: "Teknik", grupp: "teknik", lang: "sv" },
];
const SPRAKMAPP = { spanska: "Spanska", tyska: "Tyska", franska: "Franska" };

export function slug(s) {
  return s.toLowerCase().replace(/[åä]/g, "a").replace(/ö/g, "o").replace(/é/g, "e")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function planordning(lg) {
  const ordning = new Map();
  const planmapp = join(lg, "content", "planer");
  const filer = [...readdirSync(planmapp).filter((f) => f.endsWith(".md")).sort().map((f) => join(planmapp, f)), join(lg, "content", "plan-fas1.md")]
    .filter((f) => existsSync(f));
  for (const fil of filer) {
    const moderna = fil.endsWith("plan-moderna-sprak.md");
    for (const rad of readFileSync(fil, "utf8").split(/\r?\n/)) {
      const m = rad.match(/^\|\s*(?:✓\s*)?([a-z0-9]+(?:-[a-z0-9]+)*)\s*(?:★\s*)?\|\s*([^|]*)\|/);
      if (!m) continue;
      const ids = moderna && /^\d$/.test(m[2].trim())
        ? Object.keys(SPRAKMAPP).map((s) => `${s}-ak${m[2].trim()}-${m[1]}`)
        : m[1].includes("-ak") || m[1].startsWith("forskoleklass-") ? [m[1]] : [];
      for (const id of ids) if (!ordning.has(id)) ordning.set(id, ordning.size);
    }
  }
  return ordning;
}

function allaJson(mapp) {
  return readdirSync(mapp).flatMap((namn) => {
    const p = join(mapp, namn);
    if (statSync(p).isDirectory()) return allaJson(p);
    return namn.endsWith(".json") ? [p] : [];
  });
}

// "Idag ska vi lära oss att räkna …" -> "Räkna …"
function visatMal(mal) {
  const t = String(mal || "").replace(/^i ?dag ska vi lära oss (att )?/i, "").trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
}

// Ger { amnen, struktur } där struktur[arskurs][amnesId] = [{ id, namn, delar: [{ id, titel, mal }] }]
export function lasLektionsguiden(lg) {
  const mapp = join(lg, "content", "lektioner");
  const ordning = planordning(lg);
  const lektioner = allaJson(mapp).map((fil) => {
    const l = JSON.parse(readFileSync(fil, "utf8"));
    const undermapp = relative(mapp, fil).split(sep)[0];
    const amne = l.amne === "Moderna språk" ? SPRAKMAPP[undermapp] : l.amne;
    return { id: l.id, titel: l.titel, amne, arskurs: l.arskurs, omrade: l.omrade, mal: visatMal(l.snabbvy && l.snabbvy.mal), ordning: ordning.has(l.id) ? ordning.get(l.id) : Infinity };
  }).filter((l) => ARSKURSER.includes(l.arskurs) && l.amne && !PRAKTISKA.includes(l.amne));

  const kanda = new Set(AMNESORDNING.map((a) => a.namn));
  const amnen = [...AMNESORDNING];
  for (const l of lektioner) if (!kanda.has(l.amne)) { kanda.add(l.amne); amnen.push({ id: slug(l.amne), namn: l.amne, grupp: "ovrigt", lang: "sv" }); }

  const struktur = {};
  for (const ak of ARSKURSER) {
    struktur[ak] = {};
    for (const a of amnen) {
      const lista = lektioner.filter((l) => l.arskurs === ak && l.amne === a.namn)
        .sort((x, y) => x.ordning - y.ordning || x.titel.localeCompare(y.titel, "sv"));
      if (!lista.length) continue;
      const omraden = new Map();
      for (const l of lista) {
        if (!omraden.has(l.omrade)) omraden.set(l.omrade, { id: slug(l.omrade), namn: l.omrade, delar: [] });
        omraden.get(l.omrade).delar.push({ id: l.id, titel: l.titel, mal: l.mal });
      }
      struktur[ak][a.id] = [...omraden.values()];
    }
  }
  // Bara ämnen som har lektioner i någon av årskurserna
  const anvanda = amnen.filter((a) => ARSKURSER.some((ak) => struktur[ak][a.id]));
  return { amnen: anvanda, struktur };
}

// Texten i innehall/struktur.js
export function strukturText(amnen, struktur) {
  return `/* ==========================================================
   ELEVGUIDEN – RAMEN (GENERERAD FIL, ÄNDRA INTE FÖR HAND)
   Skapad av scripts/bygg-struktur.mjs från Lektionsguiden.
   Årskurs → ämne → områden → delar. En del = en lektion i Lektionsguiden,
   med samma id och titel. Ordningen är densamma som i Lektionsguiden.
   ========================================================== */
const AMNEN = ${JSON.stringify(amnen, null, 1)};
const STRUKTUR = ${JSON.stringify(struktur, null, 1)};
`;
}

