// Enkel lokal server för att prova Elevguiden: node scripts/forhandsvisa.mjs  (öppna http://localhost:5180)
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
const rot = fileURLToPath(new URL("..", import.meta.url));
const TYP = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p.endsWith("/")) p += "index.html";
  const fil = normalize(join(rot, p));
  if (!fil.startsWith(normalize(rot))) { res.writeHead(403); return res.end(); }
  try { const data = await readFile(fil); res.writeHead(200, { "Content-Type": TYP[extname(fil)] || "application/octet-stream" }); res.end(data); }
  catch { res.writeHead(404); res.end("Finns inte"); }
}).listen(5180, () => console.log("Elevguiden: http://localhost:5180"));
