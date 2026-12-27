# Elevguiden

Ett verktyg från Norvay för elever i åk 4–9: öva i skolämnena i egen takt, och lär dig mer om vänskap, att be om hjälp, grupptryck, livet på nätet, studieteknik och att våga göra fel.

Elevguiden använder ingen AI och ingen databas. Inget av det eleven gör eller skriver skickas någonstans.

- `index.html` – appen (ingen byggprocess)
- `innehall/struktur.js` – ramen: årskurs, ämne, område och delar. Skapas från Lektionsguiden med `node scripts/bygg-struktur.mjs` (ändra inte för hand). En del = en lektion i Lektionsguiden, med samma id och titel.
- `innehall/register.js` – vilka områden som har innehåll. Alla har det sedan 2026-12-27. En ny lektion i Lektionsguiden visas som "Kommer snart" tills den har fått innehåll.
- `innehall/<ämne>-ak<årskurs>.js` – innehållet, en fil per ämne och årskurs (till exempel `innehall/matematik-ak7.js`)
- `innehall/verktyg.js` – gemensamma verktyg för uppgifterna
- `innehall/livsteman.js`, `livsteman-ak4-6.js` och `livsteman-ak7-9.js` – Livet i skolan
- `scripts/kontrollera-elevguiden.mjs` – kontrollerar allt innehåll: `node scripts/kontrollera-elevguiden.mjs`
- `content/` – planen och status för arbetet
- `gammalt/` – innehållet från förra versionen. Det används inte av appen.
- `fonts/` – typsnitten DM Sans och Newsreader, lokalt

Elevens framsteg och texten i skrivuppgifterna sparas bara i webbläsaren (localStorage, nyckeln `elevguiden-v3`). Den gamla nyckeln `elevguiden-v2` läses en gång (Livet i skolan och övade dagar) men ändras aldrig. Ljust eller mörkt läge sparas i kakan `norvay-tema`. Besöksstatistik räknas med Umami utan kakor och utan att följa personer.

Uppläsning: knappen Lyssna använder bara röster som finns på enheten, så att ingen text skickas till någon tjänst. På enheter som bara har röster via internet (till exempel en del Chromebooks och Android-telefoner) syns därför ingen knapp.
