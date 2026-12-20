# Plan: nya Elevguiden – åk 4–9, utan AI, med tyst nivåanpassning

Uppdraget från Mustafa (2026-12-15), sparat ordagrant. Läs tillsammans med `content/status.md`
i början av varje arbetspass. Använd skillen norvay-pedagogik i allt innehåll.

FÖRUTSÄTTNING
- Klona Mdouglah/lektionsguiden bredvid detta repo (bara läsning). Där finns sanningen
  om ämnen, årskurser, områden och lektioner: content/amnen.json, content/planer/*.md
  och content/lektioner/**/*.json (fälten amne, arskurs, omrade, id, titel, lärandemål).

## A. Beslut av Mustafa (2026-12-15) – gäller före allt annat
1. Elevguiden blir en hel app för åk 4–9 med samma ämnen som Lektionsguiden, utom de
   praktiska ämnena (bild, musik, slöjd, idrott och hälsa, hem- och konsumentkunskap),
   som tas senare.
2. Ingen AI. Ingen databas. Inget skickas från appen. Allt sparas bara i elevens
   webbläsare (localStorage).
3. Områdena matchar Lektionsguiden exakt: samma namn, samma ordning, per ämne och
   årskurs. Varje område delas i delar, en del per lektion i Lektionsguiden, med samma
   id och titel som lektionen. Då kan en lärare säga "gör delen X i Elevguiden" efter
   lektionen X. När Lektionsguiden får fler lektioner kan Elevguiden få fler delar.
4. Lektionerna byggs annorlunda än i Lektionsguiden: eleven börjar med
   "Vad kan du redan?" och appen bestämmer själv nivå och anpassning utan att eleven
   märker det (avsnitt C).
5. Stjärnor och framsteg behålls, men visar hur långt eleven har kommit – aldrig nivå.
6. Skrivuppgifter görs utan AI: modelltext och checklista.
7. Har eleven redan gjort "Vad kan du redan?" i ett område fortsätter appen där eleven
   slutade. Ingen knapp för att börja om.
8. De sex livstemana finns kvar (be om hjälp, vänskap och konflikter, grupptryck och
   att säga nej, livet på nätet, studieteknik, våga göra fel), men innehållet görs om
   enligt det nya upplägget, med versioner för åk 4–6 och åk 7–9. Hjälpdelar hänvisar
   till kuratorn på elevens egen skola.
9. Behåll allt plattformsgemensamt: Norvay-raden, nattläget (norvay-tema), typsnitten,
   Norvay-designen. Ta inte bort eller ändra någon annan funktion utan att fråga.

## B. Appens delar
- Startsida: välj årskurs 4–9 → ämne → område → del (som i dag, samma utseende).
- Ämnen/områden utan innehåll visas gråa med "Kommer snart" (som i Lektionsguiden).
- Livstemana nås som i dag.
- Ingen byggprocess, som i dag: index.html plus innehållsfiler, en fil per ämne och
  årskurs, t.ex. innehall/matematik-ak4.js.
- Ny nyckel i localStorage: elevguiden-v3. Den gamla nyckeln elevguiden-v2 lämnas orörd.
- Ta bort api/feedback.js, alla anrop till den och texten om Anthropic i README och appen.
  (Mustafa tar själv bort ANTHROPIC_API_KEY i Vercel efter bytet.)

## C. Så fungerar ett område (motorn)
1. "Vad kan du redan?" (en gång per område): 6–8 korta frågor från lätt till svårare,
   som täcker områdets delar. Ingen tid, inga poäng, inget "rätt/fel-resultat" på
   slutet – bara en uppmuntrande mening och vidare. Resultatet sätter i tysthet ett av
   tre spår (1, 2, 3) per del.
2. Varje del: kort förklaring → uppgifter. Alla elever ser samma titel, samma
   utseende och lika många uppgifter oavsett spår.
3. Nivån justeras hela tiden:
   - fel svar → ledtråd/ledande fråga (som i dag), försöken räknas
   - två fel i rad efter ledtråd → nästa uppgift hämtas från spåret under
   - tre rätt i rad på första försöket → nästa uppgift hämtas från spåret över
   Spåret sparas i tysthet. Inga nivåord syns någonstans: inte Grund, Fördjupning,
   Utmaning, nivå, spår, lätt, svår, lättare, svårare (samma regel som Lektionsguidens
   elevblad). Ta bort elevens val av nivå som finns i dag.
4. Stjärnor: varje del ger upp till tre stjärnor efter hur stor del av delens uppgifter
   eleven har gjort (1/3, 2/3, klart). Samma regel i alla spår, så att stjärnorna aldrig
   avslöjar spår. Området visar summan.
5. Stöd för alla, inbyggt (ingen pekas ut, inga diagnoser):
   - Uppläsning på all text med webbläsarens talsyntes (sv-SE, en-GB i engelska,
     rätt språk i moderna språk). Använd BARA röster med voice.localService === true,
     så att ingen text skickas till Google eller andra. Finns ingen lokal röst döljs
     knappen.
   - Korta steg, en sak i taget, bilder/figurer där det hjälper.
   - Ordförklaringar: svåra ord går att trycka på.
   - Ingen tidspress någonstans.
6. Skrivuppgifter: eleven skriver i en ruta (sparas bara lokalt). Checklistan syns
   hela tiden. När eleven trycker "Jag är klar" visas modelltexten och eleven bockar
   av checklistan mot sin egen text. Knappen "Visa ett exempel" finns för den som
   fastnar. Modelltexten finns i tre versioner (spår) – eleven ser den som hör till
   hens spår.
7. Matematik: behåll och bygg vidare på dagens slumpade uppgifter (nya tal varje gång,
   ledtrådar, wrongs/diagnose). Varje generator märks med spår.
8. Övriga ämnen: fasta uppgifter, minst 9 per spår och del (så att det räcker även när
   eleven byter spår), alla med ledtråd och lösning.

## D. Kontrollskript (scripts/kontrollera-elevguiden.mjs)
Bygg det i omgång 1 och kör det på allt varje omgång. Det stoppar om:
- ett nivåord finns i text som eleven ser
- en del saknar uppgifter i något spår, eller spåren har olika antal
- en uppgift saknar ledtråd eller lösning
- "Vad kan du redan?" inte täcker områdets alla delar och alla spår
- ett område eller en del inte finns i Lektionsguiden (namn, ordning, id)
- koden gör nätverksanrop (fetch, XMLHttpRequest, externa skript) eller nämner API-nycklar
- en skrivuppgift saknar modelltext eller checklista

## E. Omgångar
Gren: ny-elevguiden. Main rörs inte förrän bytet (avsnitt G).
- Omgång 1 – HELA APPEN: ramen med alla årskurser, ämnen, områden och delar från
  Lektionsguiden (Kommer snart där innehåll saknas), motorn i avsnitt C, stjärnor,
  uppläsning, skrivmodulen, AI borttagen, kontrollskriptet. Som fullständigt exempel:
  matematik åk 7 Taluppfattning och tals användning (båda delarna), byggd på dagens
  matteuppgifter. Livstemana ligger kvar som i dag tills vidare.
  → STANNA. Skicka Vercel-förhandsvisningens adress till Mustafa och vänta på hans
    synpunkter innan nästa omgång.
- Omgång 2–7: matematik åk 4, 5, 6, 7 (resten), 8, 9 – ett år per omgång.
  Dagens matteinnehåll i åk 7–9 flyttas till rätt område och del, inget slängs utan
  att Mustafa tillfrågas.
- Omgång 8–10: svenska åk 7, 8, 9 (dagens innehåll och skrivuppgifter görs om).
- Omgång 11–13: engelska åk 7, 8, 9.
- Omgång 14: livstemana i nya upplägget (åk 4–6 och åk 7–9).
- Därefter: fråga Mustafa om bytet (avsnitt G) och vilken ordning resten tas i.

## F. Arbetssätt (som Lektionsguiden)
- Underagenter med högst sex delar var. Huvudsessionen sköter delade filer,
  kontrollskriptet, status.md och sparandet.
- Efter varje omgång: kontrollskriptet, en andra blick (en agent som inte skrivit
  innehållet), förhandsvisning i mobil och mörkt läge på 1–2 delar, spara och skicka
  till grenen ny-elevguiden.
- Efter omgång 1 körs omgång 2–14 i sträck utan att stanna. Stanna bara vid ett
  säkerhetsproblem eller ett beslut som syns för eleverna. Samla frågorna under
  "Frågor till Mustafa" i status.md och ställ dem samlat – fortsätt med det som går.
- Innehållsbeslut fattas enligt skillen. Fråga alltid innan något elever ser ändras
  utöver det som står här (t.ex. var en knapp placeras).
- Förslag till skillen skrivs i status.md, under "Förslag till skillen".

## G. Bytet
Ny-elevguiden ersätter main först när allt som finns i dag finns i nya formen
(matte, svenska, engelska åk 7–9 och livstemana) – och först när Mustafa säger ja.

## H. Kvalitet
- Lgr22 och skillen norvay-pedagogik, särskilt bemötande i digitalt material.
- Uppmuntrande ton, "våga göra fel": fel svar möts med en ledande fråga, aldrig med
  skam. Ingen jämförelse med andra elever.
- Korrekt svenska, korta meningar, inga nivåord.
