# Status: nya Elevguiden

Läs tillsammans med `content/plan-hela-elevguiden.md` i början av varje arbetspass. Uppdateras efter varje omgång.

**Senast uppdaterad:** 2026-12-20 (omgång 1 klar på grenen `ny-elevguiden` – väntar på Mustafas synpunkter)
**Skillen:** norvay-pedagogik 1.13 (kontots version).

## Var arbetet står
- ~~**Omgång 1 – hela appen**~~ (klar 2026-12-20, grenen `ny-elevguiden`). **STANNA: vänta på Mustafas synpunkter på förhandsvisningen innan omgång 2.**
  - Ramen: alla årskurser 4–9, 14 ämnen, 244 områden och 448 delar från Lektionsguiden, i samma ordning (`innehall/struktur.js`, skapas med `node scripts/bygg-struktur.mjs`). Moderna språk visas som Spanska, Tyska och Franska (åk 6–9). Praktiska ämnen är inte med (beslut A1).
  - Motorn (avsnitt C): "Vad kan du redan?", tre tysta spår per del, byte av spår efter två fel efter ledtråd eller tre rätt i rad, stjärnor efter andel gjorda uppgifter, uppläsning bara med lokala röster, ordförklaringar, skrivmodul med modelltext i tre versioner och checklista.
  - AI borttagen: `api/feedback.js`, anropen och texten om Anthropic. Meddelandet i Livet i skolan har kvar checklistan och "Kopiera texten".
  - Kontrollskriptet `scripts/kontrollera-elevguiden.mjs` – godkänner allt.
  - Exempel: matematik åk 7, Taluppfattning och tals användning – delarna *I vilken ordning räknar vi?* (med skrivuppgift) och *Räkna med negativa tal*. 4 uppgiftsfunktioner per spår och del, 8 uppgifter per omgång, 6 frågor i "Vad kan du redan?".
  - Livstemana ligger oförändrade i `innehall/livsteman.js` (görs om i omgång 14). Kontrollskriptet varnar för nivåord där tills dess.
  - Andra blicken (en agent som inte skrivit innehållet, alla uppgiftsfunktioner körda 20 000 gånger): rättat – växeluppgiften kunde ge negativt svar, Alex svar kunde råka vara rätt, appen kraschade om Lektionsguiden får en ny del (visas nu som "Kommer snart", kontrollskriptet varnar), "Visa lösningen" efter ledtråd räknas nu som signal för spåret under, tre svarsalternativ i stället för två, felförklaringarna slutar med en ledande fråga, "Försök N blev inte heller rätt" är bytt mot "Inte än". Kvar som förut: meningen om lejonet som behöver flera försök (från temat Våga göra fel) – se fråga 10.
  - Förhandsvisning testad i mobilstorlek, ljust och mörkt läge: startsidan, åk 4 (allt Kommer snart), åk 7 matematik, "Vad kan du redan?", båda delarna, byte av spår, stjärnor, resultat och skrivuppgiften. Inga fel i konsolen, inga anrop utanför appen.
  - Det gamla innehållet ligger i `gammalt/` (ak7–9, matte7–9, sprak7–9, skrivuppgifter, engelska regler). Det laddas inte av appen men används när innehållet flyttas in i omgång 2–13. Inget är slängt.
- **Omgång 2–7:** matematik åk 4, 5, 6, 7 (resten), 8, 9. Inte påbörjad.
- **Omgång 8–10:** svenska åk 7, 8, 9. Inte påbörjad.
- **Omgång 11–13:** engelska åk 7, 8, 9. Inte påbörjad.
- **Omgång 14:** livstemana. Inte påbörjad.

## Så är appen byggd (för nästa arbetspass)
- `index.html` – appen. `innehall/verktyg.js` – frågebyggare (numQ, choiceQ, textQ, fracQ, fast), figurer (FIG, även `FIG.tallinje`) och registret `omrade({...})`.
- `innehall/register.js` – vilka områden som har innehåll (`'7-matematik': ['taluppfattning-och-tals-anvandning']`). Nya områden läggs till här.
- En innehållsfil per ämne och årskurs: `innehall/<ämne>-ak<årskurs>.js`. Den laddas först när eleven öppnar ämnet.
- Ett område: `omrade({ arskurs, amne, omrade, namn, vadKanDu:[{del, spar, uppgift}], delar:{ '<lektions-id>': { titel, forklaring:[…], exempel:{titel, steg}, ord:{…}, antal, spar:{1:[…],2:[…],3:[…]}, skriv:{uppgift, checklista, exempel, modell:{1,2,3}} } } })`.
  - `[[ord]]` eller `[[visat ord|nyckel]]` i förklaringen blir ett ord att trycka på. Nyckeln måste finnas i `ord` (små bokstäver).
  - Matematik: uppgiftsfunktioner som slumpar nya tal. Övriga ämnen: fasta uppgifter med `fast({...})`, minst 9 per spår.
  - "Vad kan du redan?": 6–8 frågor från spår 1 till spår 3, alla delar och alla spår med.
- Spåret efter "Vad kan du redan?": det högsta spår där eleven svarat rätt utan fel före; är första svaret fel blir det spåret under frågans spår (minst 1).
- localStorage `elevguiden-v3`: `omraden['åk|ämne|område'] = { vkd:{i, svar, klar}, delar:{ id:{ spar, i, basta, klar, skriv:{text, klar, bock, ex} } } }`, plus `last`, `daily`, `days`, `life`. Livet i skolan och övade dagar läses en gång från `elevguiden-v2` (som aldrig ändras).
- Förhandsvisning lokalt: `node scripts/forhandsvisa.mjs` (http://localhost:5180), finns i `.claude/launch.json`.

## Frågor till Mustafa
1. **Knappen "Börja om från noll"** under Mina framsteg är borttagen, eftersom beslut A7 säger att det inte ska finnas någon knapp för att börja om. Är det rätt?
2. **"Vad kan du redan?"** visar inte rätt eller fel efter varje fråga – eleven går bara vidare. Det finns en knapp "Jag vet inte än" för den som inte vill gissa. Går det bra?
3. **Klickar eleven på en del innan "Vad kan du redan?" är gjord** kommer frågorna först, och sedan kommer eleven till den del hen valde. Går det bra?
4. **Skrivuppgift i matte:** delen *I vilken ordning räknar vi?* har en skrivuppgift (förklara för en kompis varför 3 + 4 · 5 = 23) för att visa skrivmodulen. Skrivuppgifter ger inga stjärnor. Går det bra?
5. **Siffran för rätt svar** (stjärnan med poäng i frågans överkant) och meddelandet "3 rätt i rad!" är borttagna, så att inget räknar poäng eller visar nivå. Resultatsidan visar stjärnor och hur många uppgifter som är gjorda. Går det bra?
6. **Inför bytet (avsnitt G):** startsidans kort och integritetssidan i `norvayplattform` behöver ny text (åk 4–9, ingen AI, texten i skrivuppgifterna sparas i webbläsaren). Metabeskrivningen i appen säger redan åk 4–9. Ändras i samma veva som bytet – efter Mustafas ja.
7. **Umami** finns kvar (plattformsregel). Det räknar besök utan kakor, men det är ett anrop från sidan. Ska texten "Inget skickas från appen" formuleras som "Inget av det du gör eller skriver skickas någonstans"? (Sidfoten säger i dag så.)
8. **Uppläsningen** visas bara där enheten har en egen röst för språket. På en del Chromebooks och Android-telefoner finns bara röster som går via internet, och då syns ingen knapp. Ska det stå något om det för eleven?
9. **ANTHROPIC_API_KEY** i Vercel kan tas bort efter bytet (Mustafa gör det själv).
10. **Lejonet:** efter rätt svar på andra–fjärde försöket står "Ett lejon som jagar ensamt behöver ofta fler försök än så" (som i dag, kopplat till temat Våga göra fel). Granskningen tyckte att bilden kan vara svår att förstå. Ska den vara kvar?

## Förslag till skillen
- Avsnitt 8 (bemötande i digitalt material): lägg till mönstret **tyst nivåanpassning** – tre osynliga spår per moment, lika många uppgifter och samma stjärnregel i alla spår, byte av spår efter regelbaserade signaler (två fel efter ledtråd ned, tre rätt i rad upp), och en kort ingång "Vad kan du redan?" utan resultat på slutet.
- Fil 19 (digitala lektioner): skrivuppgifter utan AI – checklista som syns hela tiden, modelltext i tre versioner som visas först när eleven säger "Jag är klar", eleven bockar av mot sin egen text.
