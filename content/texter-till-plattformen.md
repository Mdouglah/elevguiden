# Nya texter till norvayplattform inför bytet av Elevguiden

Skrivna 2026-12-20. **Ändras samma dag som nya Elevguiden ersätter den gamla (avsnitt G i
planen), inte tidigare.** Fram till dess är texterna nedan fel, eftersom appen på `main`
fortfarande är åk 7–9 och använder AI.

Texterna stämmer med appen som den ser ut vid bytet: åk 4–9 i ramen, matematik åk 4–9,
svenska och engelska åk 7–9, övriga ämnen "Kommer snart", ingen AI.

---

## 1. `lib/verktyg.ts` – hela posten för Elevguiden

Ersätt posten `{ namn: 'Elevguiden', … }` med den här:

```ts
  { namn: 'Elevguiden', slug: 'elevguiden', kategori: 'Skola', for: 'Elev, åk 4–9', text: 'Öva skolämnena i din egen takt, med ledtrådar när det tar stopp, och lär dig mer om vänskap, att be om hjälp och livet på nätet.', url: 'https://elevguiden.norvayapp.se', tone: 'terra',
    vad: 'Ett stöd för elever i åk 4–9: övningar i skolämnena som anpassar sig efter hur det går, så att eleven aldrig behöver välja svårighetsgrad, och teman om livet i skolan, som att be om hjälp, vänskap, grupptryck, livet på nätet och studieteknik. Områdena är desamma som i Lektionsguiden, så läraren kan be eleven öva vidare på just det klassen har gått igenom. Just nu finns matematik i åk 4–9 och svenska och engelska i åk 7–9. Fler ämnen kommer.',
    steg: ['Välj Skolämnen eller Livet i skolan.', 'I skolämnena väljer du årskurs, ämne och område. Först kommer några korta frågor, så att övningarna passar dig. Det är inget prov.', 'Fastnar du får du ledtrådar. I skrivuppgifterna jämför du din egen text med en checklista och ett exempel.', 'Knappen Lyssna läser upp texten med en röst som finns på enheten. Har enheten ingen egen röst syns ingen knapp.'],
    sparas: 'Bara i elevens egen webbläsare: hur långt eleven har kommit i skolämnena och i Livet i skolan, vilka dagar eleven har övat, och det eleven skriver i skrivuppgifterna. Inget av det eleven gör eller skriver skickas någonstans, och ingen AI används. Det eleven väljer i situationerna och meddelanden eleven skriver i Livet i skolan sparas inte. Skriv inga namn.',
    seoTitel: 'Elevguiden – öva skolämnena i din egen takt, åk 4–9',
    beskrivning: 'Elevguiden är för elever i åk 4–9. Under Skolämnen övar eleven i skolämnena, med ledtrådar när det tar stopp. Varje område börjar med några korta frågor utan poäng och utan tid, och sedan anpassar sig övningarna efter hur det går, så att eleven aldrig behöver välja svårighetsgrad. Områdena är desamma som i Lektionsguiden, så eleven kan öva vidare på det klassen just har arbetat med. Ingen AI används, och inget eleven skriver lämnar webbläsaren. Under Livet i skolan finns ett spel om vänskap, att be om hjälp, att säga nej, livet på nätet, studieteknik och att våga göra fel. Ingen inloggning behövs. Just nu finns matematik i åk 4–9 och svenska och engelska i åk 7–9.',
    metaBeskrivning: 'Öva skolämnen i din egen takt i åk 4–9, med ledtrådar när det tar stopp, och lär dig mer om vänskap, att be om hjälp och livet på nätet. Gratis.',
    bildAlt: 'Elevguidens startsida med valen Skolämnen och Livet i skolan.' },
```

Ändrat mot i dag: `for` (åk 7–9 → åk 4–9), `text`, `vad`, `steg` (AI-feedbacken borta,
"Vad kan du redan?" tillagd), `sparas` (ingen AI, skrivtexten sparas lokalt), `seoTitel`,
`beskrivning` och `metaBeskrivning` (144 tecken, under gränsen 155). `bildAlt` är oförändrad.

**Raden om vilka ämnen som finns** står i både `vad` och `beskrivning`. Den ska uppdateras
varje gång ett nytt ämne blir klart, och tas bort när alla ämnen finns.

---

## 2. `app/page.tsx` – elevens situationer (omkring rad 120)

Ersätt:

```tsx
    { text: 'Skolan känns jobbig och jag vill bli bättre på svenska, engelska eller matte.', verktyg: 'Elevguiden', kort: 'Öva i din egen takt, åk 7–9.' },
```

med:

```tsx
    { text: 'Skolan känns jobbig och jag vill bli bättre i ett ämne.', verktyg: 'Elevguiden', kort: 'Öva i din egen takt, åk 4–9.' },
```

Raden under, om vänskap och grupptryck, är oförändrad.

---

## 3. `app/page.tsx` – "Fyra verktyg använder AI" (omkring rad 177)

Ersätt:

```tsx
        <div><h3>Fyra verktyg använder AI.</h3><p>Modersmålsguiden, Svaguiden, Specialguiden (chattläget) och Elevguiden (feedback på skrivuppgifter och meddelanden). Det som skrivs där skickas via vår server till AI-tjänsten Claude från Anthropic, som ger ett svar.</p>
```

med:

```tsx
        <div><h3>Tre verktyg använder AI.</h3><p>Modersmålsguiden, Svaguiden och Specialguiden (chattläget). Det som skrivs där skickas via vår server till AI-tjänsten Claude från Anthropic, som ger ett svar. Elevguiden, som eleverna använder, har ingen AI alls.</p>
```

Den sista meningen är med för att en skolledning som läser sidan ska se det utan att behöva
leta: det verktyg som barnen använder skickar ingenting.

---

## 4. `app/integritet/page.tsx` – "AI och dina uppgifter" (rad 22)

Ersätt:

```tsx
      <p>Vi sparar inte det du skriver. Fyra verktyg använder AI: Modersmålsguiden, Svaguiden, Specialguiden och Elevguiden. Där skickas texten via vår server till AI-tjänsten Claude från Anthropic, och svaret skickas tillbaka. Skriv aldrig namn eller annat som kan identifiera en elev.</p>
```

med:

```tsx
      <p>Vi sparar inte det du skriver. Tre verktyg använder AI: Modersmålsguiden, Svaguiden och Specialguiden. Där skickas texten via vår server till AI-tjänsten Claude från Anthropic, och svaret skickas tillbaka. Skriv aldrig namn eller annat som kan identifiera en elev. Elevguiden, som eleverna använder, har ingen AI, och inget av det eleven gör eller skriver skickas någonstans.</p>
```

---

## 5. `app/integritet/page.tsx` – "Lagring på din enhet" (rad 30)

Ersätt:

```tsx
        <li>Elevguiden: hur långt eleven har kommit och vilka dagar eleven har övat.</li>
```

med:

```tsx
        <li>Elevguiden: hur långt eleven har kommit, vilka dagar eleven har övat och det eleven skriver i skrivuppgifterna. Inget av det eleven gör eller skriver skickas någonstans.</li>
```

---

## 6. `app/integritet/page.tsx` – "Besöksstatistik" (rad 46)

Lägg till sist i stycket:

```tsx
 Besök räknas utan kakor, även i Elevguiden. Inget av det du gör eller skriver i verktygen skickas med.
```

---

## Kontrollerat

- Umami ligger kvar i Elevguiden, så "inget skickas" skrivs överallt som "Inget av det du
  gör eller skriver skickas någonstans" (Mustafas beslut 2026-12-20). Avsnittet Besöksstatistik
  på integritetssidan säger redan att Umami inte sparar några kakor. Vid bytet läggs meningen
  i avsnitt 6 till.
- Avsnittet "Teknisk information" nämner "verktygen som använder AI" utan att räkna upp
  dem, så det stämmer även efter bytet.
- Avsnittet "Feedback och mejl" nämner inte Elevguiden och behöver ingen ändring.
- Varningskommentarerna högst upp i `lib/verktyg.ts` och `app/integritet/page.tsx` säger
  att korten och integritetssidan ska ändras i samma sparande som appen. Det är precis det
  som sker vid bytet.
