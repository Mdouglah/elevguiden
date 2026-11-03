/* ==========================================================
   ELEVGUIDEN – SKRIVUPPGIFTER
   Den enda platsen för skrivuppgifterna. Filen läses både av appen (index.html)
   och av servern (api/feedback.js), så en ny uppgift här godkänns automatiskt.

   Så lägger du till en uppgift:
   - Id:t är årskurs-ämne-område-nivå, till exempel '8-matte-skoltimme-2'.
     Ämne och område står i innehållsfilen (ak7.js, sprak8.js …) som '8-matte-skoltimme'.
     Nivån räknas från 0: den första nivån är 0, den andra 1 och den tredje 2.
   - task: uppgiften som eleven ser. Den skickas också till AI:n.
   - check: checklistan som eleven ser.
   - focus: vad AI:n ska titta på när den ger feedback. Eleven ser den inte,
     men den finns i sidans kod.
   Fel id visas som en varning i webbläsarens konsol, och uppgiften syns då inte.
   ========================================================== */
const SKRIVUPPGIFTER = {
  '7-engelska-verbtider-2': {
    task: 'Skriv 5–8 meningar på engelska om vad du gjorde förra helgen. Använd preteritum (past simple).',
    check: ['Har du skrivit 5–8 meningar?', 'Står verben i preteritum, till exempel went, played och saw?', 'Har du använt tidsord som first, then och after that?', 'Börjar varje mening med stor bokstav och slutar med punkt?'],
    focus: 'Fokusera på om verben står i preteritum. Om något verb är fel, visa ett exempel ur elevens text och hur det blir rätt. Citera engelska ord på engelska.'
  },
  '7-engelska-korta-texter-2': {
    task: 'Skriv 4–6 meningar på engelska: Beskriv en gång när du var ny någonstans, eller hur du kan hjälpa en ny elev att känna sig välkommen.',
    check: ['Har du skrivit 4–6 meningar?', 'Svarar du på frågan?', 'Står verben i rätt tidsform, till exempel preteritum när du berättar om något som har hänt?', 'Börjar varje mening med stor bokstav och slutar med punkt?'],
    focus: 'Fokusera på om eleven svarar på uppgiften och skriver begripliga meningar på engelska. Kommentera en eller två saker i språket, som verbformer, och visa hur det blir rätt med exempel ur elevens text. Citera engelska ord på engelska.'
  },
  '7-engelska-fragor-2': {
    task: 'Skriv 6–8 frågor på engelska som du skulle vilja ställa till en ny klasskompis. Använd olika frågeord och både do och does.',
    check: ['Har du skrivit 6–8 frågor?', 'Använder du olika frågeord, till exempel what, where och why?', 'Står do eller does före subjektet, och verbet i grundform efter?', 'Slutar varje fråga med frågetecken?'],
    focus: 'Fokusera på om frågorna är rätt byggda: do eller does före subjektet och verbet i grundform, eller omvänd ordföljd med am, is, are och can. Om något är fel, visa ett exempel ur elevens text och hur det blir rätt. Citera engelska ord på engelska.'
  },
  '7-svenska-lasforstaelse-2': {
    task: 'Skriv 4–6 meningar: Vad tror du att Noah lärde sig den dagen? Använd minst ett exempel från texten för att visa vad du menar.',
    check: ['Svarar du på frågan om vad Noah lärde sig?', 'Har du med minst ett exempel från texten?', 'Använder du ord som eftersom, därför eller till exempel för att förklara?', 'Börjar meningarna med stor bokstav och slutar med punkt?'],
    focus: 'Fokusera på om eleven svarar på frågan och stödjer sitt svar med exempel från texten ”Sista bussen”, där Noah missar bussen, hjälper en äldre kvinna som heter Margit och till slut tycker att det var den bästa bussen han missat.'
  },
  '7-svenska-berattande-2': {
    task: 'Skriv en berättelse på 150–300 ord. Den ska ha en inledning, ett problem, en höjdpunkt och en avslutning. Välj själv: en dag då allt gick fel, eller en hemlighet som avslöjas.',
    check: ['Har berättelsen inledning, problem, höjdpunkt och avslutning?', 'Visar du känslor genom vad personerna gör, och inte bara genom att säga dem?', 'Håller du dig till samma tidsform, oftast preteritum?', 'Börjar du ett nytt stycke när något nytt händer?'],
    focus: 'Fokusera på berättelsens uppbyggnad (inledning, problem, höjdpunkt, avslutning) och på gestaltning. Ge ett konkret exempel ur elevens text på något som fungerar bra och ett på något som kan bli bättre, med förslag på hur.'
  },
  '8-engelska-fler-verbtider-2': {
    task: 'Skriv 5–8 meningar på engelska om något du har gjort i år och något du gjorde förra sommaren. Använd både present perfect (I have …) och past simple (I went …).',
    check: ['Har du skrivit 5–8 meningar?', 'Har du med både present perfect, som I have tried, och past simple, som I went?', 'Använder du past simple när du säger exakt när något hände?', 'Börjar varje mening med stor bokstav och slutar med punkt?'],
    focus: 'Fokusera på om eleven använder present perfect och past simple på rätt ställen. Om något verb är fel, visa ett exempel ur elevens text och hur det blir rätt. Citera engelska ord på engelska.'
  },
  '8-engelska-faktatext-2': {
    task: 'Skriv 5–8 meningar på engelska: Ge råd till en kompis som sover för lite. Använd minst två fakta från texten ”Why Do We Need Sleep?”.',
    check: ['Har du skrivit 5–8 meningar?', 'Har du med minst två fakta från texten?', 'Ger du tydliga råd, till exempel You should … eller Try to …?', 'Börjar varje mening med stor bokstav och slutar med punkt?'],
    focus: 'Fokusera på om eleven ger tydliga råd och använder fakta från texten, som att tonåringar behöver åtta till tio timmars sömn, att hjärnan sparar minnen under sömnen och att skärmar kan försvåra insomningen. Kommentera ett par saker i språket med exempel ur elevens text. Citera engelska ord på engelska.'
  },
  '8-engelska-beskrivande-2': {
    task: 'Skriv 80–150 ord på engelska där du beskriver en plats som är viktig för dig. Hjälp läsaren att se, höra och känna platsen.',
    check: ['Använder du minst tre sinnen?', 'Har du med exakta adjektiv och verb, till exempel huge, whispered och tiptoed?', 'Står adjektiven före substantivet, som a quiet street?', 'Har texten en tydlig början och ett tydligt slut?'],
    focus: 'Fokusera på hur levande beskrivningen är: användningen av sinnena, exakta ordval och adjektivens placering. Visa ett konkret exempel ur elevens text på något som fungerar och ett förslag på hur en mening kan bli mer levande. Citera engelska ord på engelska.'
  },
  '8-svenska-utredande-2': {
    task: 'Skriv en utredande text på 200–350 ord. Välj en frågeställning, till exempel ”Varför sover många unga för lite?” eller ”Vilka följder får det att använda mobilen mycket?”. Ha en inledning med frågeställning, minst två orsaker eller konsekvenser, och en avslutning med en slutsats.',
    check: ['Har du en inledning med en tydlig frågeställning?', 'Tar du upp minst två orsaker, konsekvenser eller perspektiv, gärna i egna stycken?', 'Skriver du sakligt, utan överdrifter?', 'Använder du sambandsord som eftersom, därför, å andra sidan och sammanfattningsvis?', 'Har du en avslutning med en slutsats?'],
    focus: 'Fokusera på textens struktur (inledning med frågeställning, stycken med orsaker eller konsekvenser, avslutning med slutsats), på saklig ton och på sambandsord. Ge ett konkret exempel ur elevens text på något som fungerar och ett på något som kan förbättras.'
  },
  '8-svenska-kallkritik-2': {
    task: 'Tänk på de tre källorna om energidrycker: reklam från ett företag (A), en uppdaterad text från en myndighet (B) och en kommentar under en video (C). Skriv 4–6 meningar: Vilken källa skulle du använda i ett skolarbete, och varför? Använd minst ett av orden äkthet, tid, beroende eller tendens.',
    check: ['Säger du tydligt vilken källa du väljer?', 'Förklarar du varför, med minst ett källkritiskt ord?', 'Förklarar du också varför du inte väljer de andra källorna?', 'Börjar meningarna med stor bokstav och slutar med punkt?'],
    focus: 'Fokusera på om eleven väljer en rimlig källa och motiverar valet med källkritiska begrepp. Källa A är reklam från ett energidrycksföretag, källa B är en uppdaterad text från en myndighet som avråder unga från energidrycker, och källa C är en kommentar från en privatperson. Ge ett konkret exempel ur elevens text på något som fungerar och något som kan bli tydligare.'
  },
  '8-svenska-sammanfatta-2': {
    task: 'Skriv en sammanfattning på 50–80 ord av texten ”Bina och maten vi äter”. Använd egna ord och ta bara med det viktigaste.',
    check: ['Är sammanfattningen 50–80 ord?', 'Har du med det viktigaste: varför bin behövs, varför de minskar och vad man kan göra?', 'Har du skrivit med egna ord, utan att kopiera hela meningar?', 'Har du låtit bli att skriva egna åsikter?'],
    focus: 'Fokusera på om sammanfattningen tar med textens viktigaste delar (bin pollinerar växter som ger ungefär en tredjedel av vår mat, antalet bin minskar på grund av färre ängar, bekämpningsmedel och klimatet, och alla kan hjälpa till genom att låta det blomma eller bygga bihotell), om den är skriven med egna ord och om den saknar egna åsikter. Ge ett konkret exempel ur elevens text.'
  },
  '8-svenska-presentera-2': {
    task: 'Skriv inledningen till en presentation om något du kan mycket om, 60–120 ord. Börja med något som väcker intresse, och berätta vad presentationen ska handla om.',
    check: ['Börjar du med något som väcker intresse, som en fråga eller ett överraskande faktum?', 'Berättar du vad presentationen ska handla om?', 'Passar orden för dem som ska lyssna?', 'Är det lätt att säga högt, med korta meningar?'],
    focus: 'Fokusera på om inledningen väcker intresse, om den talar om vad presentationen ska handla om och om den passar att säga högt. Ge ett konkret exempel ur elevens text på något som fungerar och ett förslag på hur början kan bli ännu mer fångande.'
  },
  '8-matte-skoltimme-2': {
    task: 'Räkna ut vad din egen skoltimme kan vara värd. Välj ett yrke du är intresserad av, ta reda på ungefär vad det ger i lön och visa din uträkning steg för steg. Skriv sedan 3–5 meningar där du motiverar: Är en skoltimme värd mer än pengarna? Varför?',
    check: ['Har du skrivit vilket yrke och vilken månadslön du räknar med?', 'Visar du uträkningen steg för steg: lön under arbetslivet, antal skoltimmar och division?', 'Har du räknat med antal år i arbete och antal skoltimmar?', 'Motiverar du ditt svar med minst ett skäl som inte handlar om pengar?'],
    focus: 'Det här är en matteuppgift med motivering. Fokusera på om eleven visar en tydlig uträkning (månadslön · 12 · antal år i arbete, delat med antal skoltimmar) och om räkningen stämmer, och på hur väl eleven motiverar sitt svar. Värdera aldrig elevens yrkesval eller lönenivå. Ge ett konkret exempel ur elevens text på något som fungerar och något som kan bli tydligare.'
  },
  '9-engelska-argumentera-2': {
    task: 'Skriv 120–200 ord på engelska: Should students be allowed to use their phones during breaks? Ge din åsikt, minst två argument och ett motargument som du bemöter.',
    check: ['Står din åsikt tydligt i början, till exempel In my opinion …?', 'Har du minst två argument med sambandsord som firstly och furthermore?', 'Tar du upp ett motargument och bemöter det, till exempel Some people say … but …?', 'Har du en avslutning som börjar med till exempel To sum up?'],
    focus: 'Fokusera på om eleven har en tydlig åsikt, minst två argument, ett bemött motargument och en avslutning, och på sambandsorden. Kommentera ett par saker i språket med exempel ur elevens text och visa hur de blir rätt. Citera engelska ord på engelska.'
  },
  '9-engelska-grammatik-1': {
    task: 'Skriv 5–8 meningar på engelska: Vad skulle du göra om du fick bestämma över din skola i en vecka? Använd if-satser, till exempel If I were the principal, I would …',
    check: ['Har du skrivit 5–8 meningar?', 'Använder du would i dina meningar?', 'Står if-satsen i preteritum, till exempel If I were eller If I had?', 'Börjar varje mening med stor bokstav och slutar med punkt?'],
    focus: 'Fokusera på om eleven använder andra konditionalis rätt: preteritum i if-satsen och would i den andra delen. Om något är fel, visa ett exempel ur elevens text och hur det blir rätt. Citera engelska ord på engelska.'
  },
  '9-engelska-langre-texter-2': {
    task: 'Skriv 6–10 meningar på engelska. Tänk dig att du är Omar och skriv ett kort brev till Greta om ett nytt ställe som cykeln har tagit dig till.',
    check: ['Börjar brevet med en hälsning, som Dear Greta?', 'Beskriver du platsen så att Greta kan se den framför sig?', 'Står verben i rätt tidsform, till exempel past simple när du berättar vad du gjorde?', 'Avslutar du brevet på ett vänligt sätt?'],
    focus: 'Fokusera på om eleven skriver ett begripligt brev i Omars roll till Greta, en äldre kvinna som tidigare ägde cykeln, och beskriver en plats levande. Kommentera ett par saker i språket, som verbformer, med exempel ur elevens text. Citera engelska ord på engelska.'
  },
  '9-engelska-varlden-2': {
    task: 'Skriv 6–10 meningar på engelska: Which English-speaking country would you like to visit, and why? Skriv vad du vet om landet och vad du skulle vilja se eller göra där.',
    check: ['Säger du vilket land du väljer?', 'Förklarar du varför, till exempel med because?', 'Har du med något du vet om landet?', 'Börjar varje mening med stor bokstav och slutar med punkt?'],
    focus: 'Fokusera på om eleven väljer ett land, motiverar valet och skriver begripliga meningar på engelska. Kommentera ett par saker i språket med exempel ur elevens text och visa hur de blir rätt. Citera engelska ord på engelska.'
  },
  '9-svenska-argumenterande-2': {
    task: 'Skriv en insändare på 150–300 ord. Välj en tes, till exempel ”Skolan bör ha mobilfria lektioner” eller ”Alla elever borde få en sovmorgon i veckan”. Ha med minst två argument, ett motargument som du bemöter och en avslutning.',
    check: ['Står tesen tydligt i inledningen?', 'Har du minst två argument, gärna i egna stycken?', 'Tar du upp ett motargument och bemöter det?', 'Upprepar du tesen i avslutningen?', 'Skriver du sakligt, utan personangrepp och överdrifter?'],
    focus: 'Fokusera på textens uppbyggnad (tes, argument, bemött motargument, avslutning), på hur övertygande argumenten är och på saklig ton. Ge ett konkret exempel ur elevens text på något som fungerar och ett på något som kan bli starkare.'
  },
  '9-svenska-analys-2': {
    task: 'Skriv en kort analys på 150–250 ord: Vad handlar novellen ”Ljuset i fönstret” om på djupet, och vad kan lampan betyda? Använd minst två exempel eller citat från texten.',
    check: ['Skriver du om temat, alltså vad novellen handlar om på djupet?', 'Förklarar du vad lampan kan stå för?', 'Har du med minst två exempel eller citat från texten?', 'Använder du ord som visar att du tolkar, till exempel ”det kan betyda” eller ”det visar att”?'],
    focus: 'Fokusera på om eleven tolkar novellens tema (ensamhet och gemenskap) och lampan som symbol, och stödjer tolkningen med exempel ur texten ”Ljuset i fönstret”, där Elin, som är ensam efter en flytt, hjälper den gamle grannen Arvid när hans lampa slocknar. Ge ett konkret exempel ur elevens text på något som fungerar och något som kan utvecklas.'
  },
  '9-svenska-skolord-2': {
    task: 'Välj en bok, film eller serie du kan bra. Skriv 5–8 meningar där du jämför två personer i den. Visa både likheter och skillnader, och motivera med exempel.',
    check: ['Tar du upp minst en likhet och en skillnad?', 'Ger du exempel på det du påstår?', 'Använder du ord som både, men, däremot och eftersom?', 'Börjar meningarna med stor bokstav och slutar med punkt?'],
    focus: 'Fokusera på om eleven verkligen jämför, alltså visar både likheter och skillnader, och om påståendena stöds med exempel. Ge ett konkret exempel ur elevens text på något som fungerar och ett förslag på hur ett svar kan utvecklas.'
  }
};

if (typeof module !== 'undefined' && module.exports) module.exports = SKRIVUPPGIFTER;
