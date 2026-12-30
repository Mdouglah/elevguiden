/* ==========================================================
   ELEVGUIDEN – RAMEN (GENERERAD FIL, ÄNDRA INTE FÖR HAND)
   Skapad av scripts/bygg-struktur.mjs från Lektionsguiden.
   Årskurs → ämne → områden → delar. En del = en lektion i Lektionsguiden,
   med samma id och titel. Ordningen är densamma som i Lektionsguiden.
   ========================================================== */
const AMNEN = [
 {
  "id": "svenska",
  "namn": "Svenska",
  "grupp": "sprak",
  "lang": "sv"
 },
 {
  "id": "engelska",
  "namn": "Engelska",
  "grupp": "sprak",
  "lang": "en"
 },
 {
  "id": "spanska",
  "namn": "Spanska",
  "grupp": "sprak",
  "lang": "es"
 },
 {
  "id": "tyska",
  "namn": "Tyska",
  "grupp": "sprak",
  "lang": "de"
 },
 {
  "id": "franska",
  "namn": "Franska",
  "grupp": "sprak",
  "lang": "fr"
 },
 {
  "id": "matematik",
  "namn": "Matematik",
  "grupp": "matte",
  "lang": "sv"
 },
 {
  "id": "biologi",
  "namn": "Biologi",
  "grupp": "no",
  "lang": "sv"
 },
 {
  "id": "fysik",
  "namn": "Fysik",
  "grupp": "no",
  "lang": "sv"
 },
 {
  "id": "kemi",
  "namn": "Kemi",
  "grupp": "no",
  "lang": "sv"
 },
 {
  "id": "geografi",
  "namn": "Geografi",
  "grupp": "so",
  "lang": "sv"
 },
 {
  "id": "historia",
  "namn": "Historia",
  "grupp": "so",
  "lang": "sv"
 },
 {
  "id": "religionskunskap",
  "namn": "Religionskunskap",
  "grupp": "so",
  "lang": "sv"
 },
 {
  "id": "samhallskunskap",
  "namn": "Samhällskunskap",
  "grupp": "so",
  "lang": "sv"
 },
 {
  "id": "teknik",
  "namn": "Teknik",
  "grupp": "teknik",
  "lang": "sv"
 }
];
const STRUKTUR = {
 "4": {
  "svenska": [
   {
    "id": "lasa-och-skriva",
    "namn": "Läsa och skriva",
    "delar": [
     {
      "id": "svenska-ak4-forutspa-fraga",
      "titel": "Läsdetektiven",
      "mal": "Förutspå och ställa frågor när vi läser en faktatext."
     },
     {
      "id": "svenska-ak4-berattelse-skrivplan",
      "titel": "Början, problem, lösning",
      "mal": "Planera och skriva en berättelse med början, problem och lösning."
     }
    ]
   },
   {
    "id": "tala-lyssna-och-samtala",
    "namn": "Tala, lyssna och samtala",
    "delar": [
     {
      "id": "svenska-ak4-lyssna-aterberatta",
      "titel": "Jag lyssnar – du berättar",
      "mal": "Lyssna aktivt och återberätta det viktigaste."
     },
     {
      "id": "svenska-ak4-samtalsregler",
      "titel": "Bygga vidare",
      "mal": "Samtala i grupp och bygga vidare på det någon annan sagt."
     }
    ]
   },
   {
    "id": "texter",
    "namn": "Texter",
    "delar": [
     {
      "id": "svenska-ak4-berattelsens-delar",
      "titel": "Miljö, personer, handling",
      "mal": "Känna igen och använda berättelsens byggstenar."
     },
     {
      "id": "svenska-ak4-faktatextens-drag",
      "titel": "Hur är en faktatext byggd?",
      "mal": "Känna igen faktatextens drag – rubriker, bildtexter och ämnesord."
     }
    ]
   },
   {
    "id": "sprakbruk",
    "namn": "Språkbruk",
    "delar": [
     {
      "id": "svenska-ak4-synonymer",
      "titel": "Säg det på ett annat sätt",
      "mal": "Välja ord som säger mer – och byta ut ord vi upprepar."
     },
     {
      "id": "svenska-ak4-ordklasser",
      "titel": "Ordens jobb",
      "mal": "Känna igen tre ordklasser: substantiv, verb och adjektiv."
     }
    ]
   },
   {
    "id": "informationssokning-och-kallkritik",
    "namn": "Informationssökning och källkritik",
    "delar": [
     {
      "id": "svenska-ak4-soka-i-faktabok",
      "titel": "Hitta snabbt",
      "mal": "Hitta fakta snabbt i en faktabok med innehållsförteckning och register."
     },
     {
      "id": "svenska-ak4-sokord",
      "titel": "Bra sökord",
      "mal": "Välja bra sökord och se skillnad på faktasidor och reklam."
     }
    ]
   }
  ],
  "engelska": [
   {
    "id": "kommunikationens-innehall",
    "namn": "Kommunikationens innehåll",
    "delar": [
     {
      "id": "engelska-ak4-my-day",
      "titel": "My day",
      "mal": "Berätta om en vanlig dag och säga vad klockan är på engelska."
     },
     {
      "id": "engelska-ak4-likes-dislikes",
      "titel": "I like, I don't like",
      "mal": "Säga vad vi tycker om och inte tycker om, och fråga andra."
     }
    ]
   },
   {
    "id": "lyssna-och-lasa-reception",
    "namn": "Lyssna och läsa – reception",
    "delar": [
     {
      "id": "engelska-ak4-key-words",
      "titel": "Listen for key words",
      "mal": "Lyssna efter nyckelord och följa instruktioner på engelska."
     },
     {
      "id": "engelska-ak4-picture-story",
      "titel": "A story with pictures",
      "mal": "Förstå vem, var och vad i en kort berättelse med hjälp av bilder."
     }
    ]
   },
   {
    "id": "tala-skriva-och-samtala-produktion-och-interaktion",
    "namn": "Tala, skriva och samtala – produktion och interaktion",
    "delar": [
     {
      "id": "engelska-ak4-interview",
      "titel": "Interview a friend",
      "mal": "Ställa och svara på enkla frågor i ett samtal på engelska."
     },
     {
      "id": "engelska-ak4-postcard",
      "titel": "A short message",
      "mal": "Skriva ett kort meddelande eller vykort på engelska."
     }
    ]
   }
  ],
  "matematik": [
   {
    "id": "taluppfattning-och-tals-anvandning",
    "namn": "Taluppfattning och tals användning",
    "delar": [
     {
      "id": "matematik-ak4-stora-tal",
      "titel": "Hur stort är en miljon?",
      "mal": "Läsa, skriva och jämföra tal upp till en miljon med hjälp av positionssystemet."
     },
     {
      "id": "matematik-ak4-avrunda-och-uppskatta",
      "titel": "Avrunda och uppskatta",
      "mal": "Avrunda tal till närmaste tiotal, hundratal och tusental och använda det för att uppskatta."
     },
     {
      "id": "matematik-ak4-skriftlig-multiplikation",
      "titel": "Skriftlig multiplikation",
      "mal": "Multiplicera ett flersiffrigt tal med ett ensiffrigt tal med en skriftlig metod."
     },
     {
      "id": "matematik-ak4-division-med-rest",
      "titel": "Division med rest",
      "mal": "Dividera och förklara vad resten betyder i ett problem."
     },
     {
      "id": "matematik-ak4-brak-del-av-helhet",
      "titel": "Vem fick mest?",
      "mal": "Visa och jämföra bråk som del av en helhet och del av ett antal."
     },
     {
      "id": "matematik-ak4-brak-av-ett-antal",
      "titel": "Bråk av ett antal",
      "mal": "Räkna ut en del av ett antal, till exempel 1/3 av 12."
     }
    ]
   },
   {
    "id": "algebra",
    "namn": "Algebra",
    "delar": [
     {
      "id": "matematik-ak4-likhetstecknet",
      "titel": "Lika mycket på båda sidor",
      "mal": "Förstå att likhetstecknet betyder ”lika mycket som”."
     },
     {
      "id": "matematik-ak4-multiplikation-och-division-hor-ihop",
      "titel": "Multiplikation och division hör ihop",
      "mal": "Använda sambandet mellan multiplikation och division för att räkna och kontrollera."
     },
     {
      "id": "matematik-ak4-hitta-det-okanda-talet",
      "titel": "Hitta det okända talet",
      "mal": "Hitta det okända talet i en likhet med multiplikation eller division."
     },
     {
      "id": "matematik-ak4-monster",
      "titel": "Hitta regeln",
      "mal": "Beskriva och fortsätta mönster av tal och figurer."
     },
     {
      "id": "matematik-ak4-figurmonster-som-vaxer",
      "titel": "Figurmönster som växer",
      "mal": "Beskriva hur ett figurmönster växer och räkna ut en figur längre fram."
     },
     {
      "id": "matematik-ak4-skriv-en-algoritm",
      "titel": "Skriv en algoritm",
      "mal": "Skriva exakta steg för en beräkning så att någon annan kan följa dem."
     }
    ]
   },
   {
    "id": "geometri",
    "namn": "Geometri",
    "delar": [
     {
      "id": "matematik-ak4-langdenheter",
      "titel": "Längdenheter",
      "mal": "Välja och byta mellan mm, cm, dm, m och km."
     },
     {
      "id": "matematik-ak4-omkrets-area",
      "titel": "Runt om eller inuti?",
      "mal": "Skilja på omkrets och area och räkna ut båda."
     },
     {
      "id": "matematik-ak4-fyrhorningar",
      "titel": "Fyrhörningar",
      "mal": "Beskriva och sortera kvadrat, rektangel, parallellogram och romb efter sidor och vinklar."
     },
     {
      "id": "matematik-ak4-vinklar",
      "titel": "Räta, spetsiga och trubbiga",
      "mal": "Känna igen och jämföra vinklar."
     },
     {
      "id": "matematik-ak4-symmetri",
      "titel": "Symmetri och spegling",
      "mal": "Hitta symmetrilinjer och spegla en figur i en linje."
     },
     {
      "id": "matematik-ak4-tid-och-tidsskillnad",
      "titel": "Tid och tidsskillnad",
      "mal": "Räkna ut hur lång tid det är mellan två klockslag."
     }
    ]
   },
   {
    "id": "sannolikhet-och-statistik",
    "namn": "Sannolikhet och statistik",
    "delar": [
     {
      "id": "matematik-ak4-frekvenstabell",
      "titel": "Frekvenstabell",
      "mal": "Sammanställa data i en frekvenstabell."
     },
     {
      "id": "matematik-ak4-stapeldiagram",
      "titel": "Klassens undersökning",
      "mal": "Samla data, göra en tabell och rita ett stapeldiagram."
     },
     {
      "id": "matematik-ak4-jamfor-tva-grupper",
      "titel": "Jämför två grupper",
      "mal": "Jämföra två grupper i ett diagram med dubbla staplar."
     },
     {
      "id": "matematik-ak4-typvardet",
      "titel": "Typvärdet",
      "mal": "Hitta typvärdet och förklara vad det säger om data."
     },
     {
      "id": "matematik-ak4-chans",
      "titel": "Säkert, möjligt eller omöjligt?",
      "mal": "Beskriva chans med ord och placera händelser på en chansskala."
     },
     {
      "id": "matematik-ak4-slumpforsok",
      "titel": "Slumpförsök",
      "mal": "Göra ett slumpförsök många gånger och jämföra resultatet med vad jag trodde."
     }
    ]
   },
   {
    "id": "samband-och-forandring",
    "namn": "Samband och förändring",
    "delar": [
     {
      "id": "matematik-ak4-dubbelt-halften",
      "titel": "Dubbelt så många",
      "mal": "Använda dubbelt och hälften i proportionella samband."
     },
     {
      "id": "matematik-ak4-pris-per-styck",
      "titel": "Pris per styck",
      "mal": "Räkna ut pris per styck och pris för flera."
     },
     {
      "id": "matematik-ak4-in-och-ut-maskinen",
      "titel": "In- och ut-maskinen",
      "mal": "Hitta regeln i en tabell med in- och ut-värden."
     },
     {
      "id": "matematik-ak4-koordinatsystem",
      "titel": "Skattkartan",
      "mal": "Hitta och placera punkter i ett koordinatsystem."
     },
     {
      "id": "matematik-ak4-forflytta-i-koordinatsystemet",
      "titel": "Förflytta i koordinatsystemet",
      "mal": "Flytta en punkt eller figur i ett koordinatsystem och beskriva förflyttningen."
     },
     {
      "id": "matematik-ak4-hur-langt-pa-en-timme",
      "titel": "Hur långt på en timme?",
      "mal": "Använda sambandet mellan sträcka och tid i en tabell."
     }
    ]
   },
   {
    "id": "problemlosning",
    "namn": "Problemlösning",
    "delar": [
     {
      "id": "matematik-ak4-forsta-problemet",
      "titel": "Förstå problemet",
      "mal": "Säga vad vi vet och vad som söks i ett problem."
     },
     {
      "id": "matematik-ak4-rita-en-bild",
      "titel": "Rita så ser du",
      "mal": "Lösa problem genom att rita en bild."
     },
     {
      "id": "matematik-ak4-prova-systematiskt",
      "titel": "Pröva och ordna",
      "mal": "Lösa problem genom att pröva systematiskt och ordna i en tabell."
     },
     {
      "id": "matematik-ak4-leta-monster",
      "titel": "Leta mönster",
      "mal": "Lösa problem genom att leta efter ett mönster."
     },
     {
      "id": "matematik-ak4-overslag-och-rimlighet",
      "titel": "Överslag och rimlighet",
      "mal": "Göra ett överslag och avgöra om ett svar är rimligt."
     },
     {
      "id": "matematik-ak4-gor-egna-problem",
      "titel": "Gör egna problem",
      "mal": "Skriva ett eget matematikproblem och lösa det."
     }
    ]
   }
  ],
  "biologi": [
   {
    "id": "natur-och-miljo",
    "namn": "Natur och miljö",
    "delar": [
     {
      "id": "biologi-ak4-livet-i-en-skogsdunge",
      "titel": "Livet i en skogsdunge",
      "mal": "Hur växter, djur och svampar i en skogsdunge hänger ihop."
     },
     {
      "id": "biologi-ak4-kann-igen-trad",
      "titel": "Känn igen träd och växter",
      "mal": "Känna igen vanliga träd och använda en enkel nyckel."
     }
    ]
   },
   {
    "id": "kropp-och-halsa",
    "namn": "Kropp och hälsa",
    "delar": [
     {
      "id": "biologi-ak4-kroppens-organ",
      "titel": "Kroppens organ",
      "mal": "Namnge viktiga organ och berätta vad de gör."
     }
    ]
   },
   {
    "id": "systematiska-undersokningar-och-granskning-av-information",
    "namn": "Systematiska undersökningar och granskning av information",
    "delar": [
     {
      "id": "biologi-ak4-vad-hander-med-lovet",
      "titel": "Vad händer med ett löv?",
      "mal": "Undersöka hur nedbrytare bryter ner löv och att dokumentera det."
     }
    ]
   }
  ],
  "fysik": [
   {
    "id": "fysiken-i-naturen-och-samhallet",
    "namn": "Fysiken i naturen och samhället",
    "delar": [
     {
      "id": "fysik-ak4-krafter",
      "titel": "Dra, skjuta, lyfta",
      "mal": "Vad en kraft är och hur vi visar den med pilar."
     },
     {
      "id": "fysik-ak4-magneter",
      "titel": "Magneter",
      "mal": "Vad magneter drar till sig och hur nordpol och sydpol fungerar."
     },
     {
      "id": "fysik-ak4-ljus-och-skugga",
      "titel": "Ljus och skugga",
      "mal": "Hur skuggor uppstår och vad som gör att de ändras."
     }
    ]
   },
   {
    "id": "systematiska-undersokningar-och-granskning-av-information",
    "namn": "Systematiska undersökningar och granskning av information",
    "delar": [
     {
      "id": "fysik-ak4-undersok-friktion",
      "titel": "Undersök friktion",
      "mal": "Undersöka hur underlaget påverkar friktionen i ett rättvist test."
     }
    ]
   }
  ],
  "kemi": [
   {
    "id": "kemin-i-naturen-i-samhallet-och-i-manniskokroppen",
    "namn": "Kemin i naturen, i samhället och i människokroppen",
    "delar": [
     {
      "id": "kemi-ak4-amnens-egenskaper",
      "titel": "Ämnens egenskaper",
      "mal": "Ämnen har olika egenskaper och att vi kan använda dem för att ta reda på vad ett ämne är."
     },
     {
      "id": "kemi-ak4-blanda-och-separera",
      "titel": "Blanda och separera",
      "mal": "Blanda ämnen och välja ett sätt att separera dem."
     },
     {
      "id": "kemi-ak4-luften",
      "titel": "Luften omkring oss",
      "mal": "Visa att luft tar plats och berätta vad luft innehåller."
     }
    ]
   },
   {
    "id": "systematiska-undersokningar-och-granskning-av-information",
    "namn": "Systematiska undersökningar och granskning av information",
    "delar": [
     {
      "id": "kemi-ak4-vad-loser-sig",
      "titel": "Vad löser sig i vatten?",
      "mal": "Undersöka vilka ämnen som löser sig i vatten och redovisa resultatet."
     }
    ]
   }
  ],
  "geografi": [
   {
    "id": "geografins-metoder-och-verktyg",
    "namn": "Geografins metoder och verktyg",
    "delar": [
     {
      "id": "geografi-ak4-kartans-sprak",
      "titel": "Kartans språk",
      "mal": "Läsa kartans språk: symboler, färger och väderstreck."
     }
    ]
   },
   {
    "id": "geografiska-forhallanden-monster-och-processer",
    "namn": "Geografiska förhållanden, mönster och processer",
    "delar": [
     {
      "id": "geografi-ak4-sveriges-landskap",
      "titel": "Sveriges naturlandskap",
      "mal": "Sveriges olika naturlandskap och hur de har formats."
     }
    ]
   },
   {
    "id": "hallbar-utveckling",
    "namn": "Hållbar utveckling",
    "delar": [
     {
      "id": "geografi-ak4-vattnet-vi-anvander",
      "titel": "Vattnet vi använder",
      "mal": "Var vårt vatten kommer ifrån och hur vi kan spara på det."
     }
    ]
   }
  ],
  "historia": [
   {
    "id": "kulturmoten-och-statsbildning-i-norden-cirka-800-1500",
    "namn": "Kulturmöten och statsbildning i Norden, cirka 800–1500",
    "delar": [
     {
      "id": "historia-ak4-vikingarna",
      "titel": "Vikingarna – handel och resor",
      "mal": "Om vikingarnas resor och handel och hur vi kan veta något om dem."
     },
     {
      "id": "historia-ak4-norden-blir-kristet",
      "titel": "När Norden blev kristet",
      "mal": "Hur kristendomen kom till Norden och vad den förändrade."
     },
     {
      "id": "historia-ak4-livet-pa-medeltiden",
      "titel": "Livet på medeltiden",
      "mal": "Jämföra hur olika grupper levde under medeltiden."
     }
    ]
   }
  ],
  "religionskunskap": [
   {
    "id": "religioner-och-andra-livsaskadningar",
    "namn": "Religioner och andra livsåskådningar",
    "delar": [
     {
      "id": "religion-ak4-kristendomen",
      "titel": "Kristendomen",
      "mal": "Om centrala tankar, berättelser och högtider i kristendomen."
     }
    ]
   },
   {
    "id": "religion-och-samhalle",
    "namn": "Religion och samhälle",
    "delar": [
     {
      "id": "religion-ak4-kyrkan-forr-och-nu",
      "titel": "Kyrkan i Sverige förr och nu",
      "mal": "Beskriva hur kyrkans roll i Sverige har förändrats."
     }
    ]
   },
   {
    "id": "etik-och-livsfragor",
    "namn": "Etik och livsfrågor",
    "delar": [
     {
      "id": "religion-ak4-ratt-och-fel",
      "titel": "Vad är rätt och fel?",
      "mal": "Resonera om vad som är rätt och fel i vardagen."
     }
    ]
   }
  ],
  "samhallskunskap": [
   {
    "id": "individer-och-gemenskaper",
    "namn": "Individer och gemenskaper",
    "delar": [
     {
      "id": "samhallskunskap-ak4-jag-och-gruppen",
      "titel": "Jag och gruppen",
      "mal": "Vilka grupper vi tillhör och hur grupper påverkar oss."
     }
    ]
   },
   {
    "id": "samhallsresurser-och-fordelning",
    "namn": "Samhällsresurser och fördelning",
    "delar": [
     {
      "id": "samhallskunskap-ak4-pengar",
      "titel": "Var kommer pengarna ifrån?",
      "mal": "Hur pengar tjänas, sparas och används."
     }
    ]
   },
   {
    "id": "granskning-av-samhallsfragor",
    "namn": "Granskning av samhällsfrågor",
    "delar": [
     {
      "id": "samhallskunskap-ak4-vad-vill-reklamen",
      "titel": "Vad vill reklamen?",
      "mal": "Granska reklam och förklara hur den försöker påverka oss."
     }
    ]
   }
  ],
  "teknik": [
   {
    "id": "tekniska-losningar",
    "namn": "Tekniska lösningar",
    "delar": [
     {
      "id": "teknik-ak4-strombrytaren",
      "titel": "Strömbrytaren",
      "mal": "Hur en strömbrytare fungerar och bygga en egen."
     },
     {
      "id": "teknik-ak4-cykeln-som-system",
      "titel": "Cykeln som system",
      "mal": "Vad cykelns delar heter och hur de samverkar."
     }
    ]
   },
   {
    "id": "arbetsmetoder-for-utveckling-av-tekniska-losningar",
    "namn": "Arbetsmetoder för utveckling av tekniska lösningar",
    "delar": [
     {
      "id": "teknik-ak4-programmera-i-steg",
      "titel": "Programmera i steg",
      "mal": "Styra en robot med ett program i steg."
     }
    ]
   },
   {
    "id": "teknik-manniska-samhalle-och-miljo",
    "namn": "Teknik, människa, samhälle och miljö",
    "delar": [
     {
      "id": "teknik-ak4-vattnets-vag",
      "titel": "Vattnets väg i huset",
      "mal": "Hur vatten och avlopp fungerar som ett system."
     }
    ]
   }
  ]
 },
 "5": {
  "svenska": [
   {
    "id": "lasa-och-skriva",
    "namn": "Läsa och skriva",
    "delar": [
     {
      "id": "svenska-ak5-sammanfatta",
      "titel": "Det viktigaste med egna ord",
      "mal": "Sammanfatta en faktatext med egna ord."
     },
     {
      "id": "svenska-ak5-bearbeta-text",
      "titel": "Gör texten bättre",
      "mal": "Göra en text bättre med sambandsord och stycken."
     }
    ]
   },
   {
    "id": "tala-lyssna-och-samtala",
    "namn": "Tala, lyssna och samtala",
    "delar": [
     {
      "id": "svenska-ak5-presentation-stodord",
      "titel": "Prata med stödord",
      "mal": "Hålla en kort presentation med stödord i stället för att läsa innantill."
     },
     {
      "id": "svenska-ak5-muntlig-respons",
      "titel": "Två stjärnor och en önskan",
      "mal": "Ge och ta emot respons på en presentation: två stjärnor och en önskan."
     }
    ]
   },
   {
    "id": "texter",
    "namn": "Texter",
    "delar": [
     {
      "id": "svenska-ak5-gestalta",
      "titel": "Visa – berätta inte",
      "mal": "Visa hur en person känner sig eller hur en plats ser ut, i stället för att bara berätta det."
     },
     {
      "id": "svenska-ak5-instruerande-text",
      "titel": "Gör så här",
      "mal": "Skriva en tydlig instruktion – och testa om den fungerar."
     }
    ]
   },
   {
    "id": "sprakbruk",
    "namn": "Språkbruk",
    "delar": [
     {
      "id": "svenska-ak5-talsprak-skriftsprak",
      "titel": "Prata eller skriva?",
      "mal": "Hur talspråk och skriftspråk skiljer sig – och att välja språk efter vem vi skriver till."
     },
     {
      "id": "svenska-ak5-sammansatta-ord",
      "titel": "Ordbygget",
      "mal": "Förstå och bygga sammansatta ord."
     }
    ]
   },
   {
    "id": "informationssokning-och-kallkritik",
    "namn": "Informationssökning och källkritik",
    "delar": [
     {
      "id": "svenska-ak5-trovardig-kalla",
      "titel": "Vem står bakom?",
      "mal": "Bedöma om en källa är trovärdig med frågorna vem, vad och varför."
     },
     {
      "id": "svenska-ak5-anteckna-kalla",
      "titel": "Med egna ord",
      "mal": "Anteckna med stödord, skriva med egna ord och skriva vilken källa vi använt."
     }
    ]
   }
  ],
  "engelska": [
   {
    "id": "kommunikationens-innehall",
    "namn": "Kommunikationens innehåll",
    "delar": [
     {
      "id": "engelska-ak5-free-time",
      "titel": "In my free time",
      "mal": "Beskriva fritidsaktiviteter och hur ofta vi gör dem."
     },
     {
      "id": "engelska-ak5-weather-seasons",
      "titel": "Weather around the world",
      "mal": "Beskriva väder och årstider och jämföra Sverige med ett engelsktalande land."
     }
    ]
   },
   {
    "id": "lyssna-och-lasa-reception",
    "namn": "Lyssna och läsa – reception",
    "delar": [
     {
      "id": "engelska-ak5-guess-from-context",
      "titel": "What does it mean?",
      "mal": "Gissa vad okända ord betyder med hjälp av sammanhanget."
     },
     {
      "id": "engelska-ak5-listen-for-details",
      "titel": "Listen for details",
      "mal": "Uppfatta detaljer som tider, platser och siffror i talad engelska."
     }
    ]
   },
   {
    "id": "tala-skriva-och-samtala-produktion-och-interaktion",
    "namn": "Tala, skriva och samtala – produktion och interaktion",
    "delar": [
     {
      "id": "engelska-ak5-describe-picture",
      "titel": "What can you see?",
      "mal": "Beskriva en bild med there is, there are och lägesord."
     },
     {
      "id": "engelska-ak5-short-story",
      "titel": "First, then, finally",
      "mal": "Skriva en kort berättelse på engelska med hjälp av en modelltext och tidsord."
     }
    ]
   }
  ],
  "matematik": [
   {
    "id": "taluppfattning-och-tals-anvandning",
    "namn": "Taluppfattning och tals användning",
    "delar": [
     {
      "id": "matematik-ak5-decimaltal",
      "titel": "Tiondelar och hundradelar",
      "mal": "Förstå decimaltal med positionssystemet och jämföra dem på tallinjen."
     },
     {
      "id": "matematik-ak5-likvardiga-brak",
      "titel": "Likvärdiga bråk",
      "mal": "Visa att olika bråk kan vara lika stora."
     },
     {
      "id": "matematik-ak5-jamfora-brak",
      "titel": "Jämföra och storleksordna bråk",
      "mal": "Jämföra och storleksordna bråk."
     },
     {
      "id": "matematik-ak5-ganger-och-delat-med-tio",
      "titel": "Gånger och delat med 10, 100 och 1000",
      "mal": "Multiplicera och dividera med 10, 100 och 1000 och förklara vad som händer med siffrorna."
     },
     {
      "id": "matematik-ak5-rakna-med-decimaltal",
      "titel": "Addition och subtraktion med decimaltal",
      "mal": "Addera och subtrahera decimaltal."
     },
     {
      "id": "matematik-ak5-brak-decimal-procent",
      "titel": "Samma tal – tre sätt",
      "mal": "Skriva samma tal som bråk, decimaltal och procent."
     }
    ]
   },
   {
    "id": "algebra",
    "namn": "Algebra",
    "delar": [
     {
      "id": "matematik-ak5-talfoljder-med-regel",
      "titel": "Talföljder med regel",
      "mal": "Beskriva regeln i en talföljd och räkna ut ett tal längre fram."
     },
     {
      "id": "matematik-ak5-uttryck",
      "titel": "Det okända talet",
      "mal": "Skriva och tolka uttryck med ett obekant tal."
     },
     {
      "id": "matematik-ak5-uttryck-fran-text",
      "titel": "Uttryck från en text",
      "mal": "Skriva ett uttryck utifrån en text."
     },
     {
      "id": "matematik-ak5-formler-i-vardagen",
      "titel": "Formler i vardagen",
      "mal": "Använda en enkel formel, till exempel pris = antal · styckpris."
     },
     {
      "id": "matematik-ak5-programmering",
      "titel": "Instruktioner som upprepas",
      "mal": "Skriva stegvisa instruktioner med upprepning."
     },
     {
      "id": "matematik-ak5-hitta-buggen",
      "titel": "Hitta buggen",
      "mal": "Hitta och rätta ett fel i ett program."
     }
    ]
   },
   {
    "id": "geometri",
    "namn": "Geometri",
    "delar": [
     {
      "id": "matematik-ak5-enheter-for-massa-och-volym",
      "titel": "Enheter för massa och volym",
      "mal": "Välja och byta mellan g, hg, kg och ton och mellan ml, cl, dl och l."
     },
     {
      "id": "matematik-ak5-area-formel",
      "titel": "Area med formel",
      "mal": "Räkna ut arean av rektanglar och trianglar med formel."
     },
     {
      "id": "matematik-ak5-triangelns-area",
      "titel": "Triangelns area",
      "mal": "Räkna ut arean av en triangel och förklara varför formeln fungerar."
     },
     {
      "id": "matematik-ak5-konstruera-figurer",
      "titel": "Konstruera figurer med linjal och passare",
      "mal": "Konstruera figurer med linjal och passare."
     },
     {
      "id": "matematik-ak5-kroppar-och-utvikningar",
      "titel": "Kroppar och utvikningar",
      "mal": "Para ihop en kropp med dess utvikning och förklara varför de hör ihop."
     },
     {
      "id": "matematik-ak5-skala",
      "titel": "Förstora och förminska",
      "mal": "Använda skala för att räkna ut verkliga mått på ritningar och kartor."
     }
    ]
   },
   {
    "id": "sannolikhet-och-statistik",
    "namn": "Sannolikhet och statistik",
    "delar": [
     {
      "id": "matematik-ak5-gor-en-enkat",
      "titel": "Gör en enkät",
      "mal": "Planera en enkät, samla in svar och sammanställa dem."
     },
     {
      "id": "matematik-ak5-medelvarde-median",
      "titel": "Vad är typiskt?",
      "mal": "Räkna ut medelvärde, median och typvärde och förklara skillnaden."
     },
     {
      "id": "matematik-ak5-vilket-lagesmatt-passar",
      "titel": "Vilket lägesmått passar?",
      "mal": "Välja mellan typvärde, median och medelvärde i enkla fall och säga varför."
     },
     {
      "id": "matematik-ak5-linjediagram",
      "titel": "Linjediagram",
      "mal": "Läsa och rita ett linjediagram."
     },
     {
      "id": "matematik-ak5-cirkeldiagram",
      "titel": "Cirkeldiagram",
      "mal": "Läsa ett cirkeldiagram och koppla delarna till bråk."
     },
     {
      "id": "matematik-ak5-kombinatorik",
      "titel": "På hur många sätt?",
      "mal": "Hitta alla kombinationer systematiskt med tabell eller träddiagram."
     }
    ]
   },
   {
    "id": "samband-och-forandring",
    "namn": "Samband och förändring",
    "delar": [
     {
      "id": "matematik-ak5-proportionalitet-tabell",
      "titel": "Mer kostar mer",
      "mal": "Se och använda proportionella samband i tabeller."
     },
     {
      "id": "matematik-ak5-recept-for-fler",
      "titel": "Recept för fler",
      "mal": "Räkna om ett recept för fler eller färre personer."
     },
     {
      "id": "matematik-ak5-jamforpris",
      "titel": "Jämförpris",
      "mal": "Räkna ut och jämföra jämförpris."
     },
     {
      "id": "matematik-ak5-lasa-grafer",
      "titel": "Grafen berättar",
      "mal": "Läsa av och beskriva förändring i en graf."
     },
     {
      "id": "matematik-ak5-stracka-och-tid",
      "titel": "Sträcka och tid",
      "mal": "Räkna med sträcka, tid och fart i enkla fall."
     },
     {
      "id": "matematik-ak5-punkter-som-bildar-monster",
      "titel": "Punkter som bildar mönster",
      "mal": "Beskriva ett mönster av punkter i ett koordinatsystem och fortsätta det."
     }
    ]
   },
   {
    "id": "problemlosning",
    "namn": "Problemlösning",
    "delar": [
     {
      "id": "matematik-ak5-gor-en-lista",
      "titel": "Gör en lista",
      "mal": "Lösa problem med en systematisk lista."
     },
     {
      "id": "matematik-ak5-arbeta-baklanges",
      "titel": "Börja från slutet",
      "mal": "Lösa problem genom att arbeta baklänges."
     },
     {
      "id": "matematik-ak5-forenkla",
      "titel": "Gör det enklare först",
      "mal": "Lösa problem genom att prova ett enklare fall och hitta ett mönster."
     },
     {
      "id": "matematik-ak5-uppskatta-det-stora",
      "titel": "Uppskatta det stora",
      "mal": "Uppskatta svaret på ett stort problem med rimliga antaganden."
     },
     {
      "id": "matematik-ak5-problem-med-brak-och-procent",
      "titel": "Problem med bråk och procent",
      "mal": "Lösa problem med bråk och procent."
     },
     {
      "id": "matematik-ak5-forklara-och-motivera",
      "titel": "Förklara och motivera din lösning",
      "mal": "Förklara och motivera min lösning så att andra kan följa den."
     }
    ]
   }
  ],
  "biologi": [
   {
    "id": "natur-och-miljo",
    "namn": "Natur och miljö",
    "delar": [
     {
      "id": "biologi-ak5-hur-vaxer-en-vaxt",
      "titel": "Hur växer en växt?",
      "mal": "Hur växter bygger sig själva av ljus, vatten och luft."
     },
     {
      "id": "biologi-ak5-djurens-anpassningar",
      "titel": "Djurens anpassningar",
      "mal": "Förklara hur djur är anpassade till sin miljö."
     }
    ]
   },
   {
    "id": "kropp-och-halsa",
    "namn": "Kropp och hälsa",
    "delar": [
     {
      "id": "biologi-ak5-matens-vag",
      "titel": "Matens väg genom kroppen",
      "mal": "Hur maten bryts ner och tas upp i kroppen."
     },
     {
      "id": "biologi-ak5-frisk-och-sjuk",
      "titel": "Frisk och sjuk",
      "mal": "Berätta om vanliga sjukdomar, hur man skyddar sig och vad som får kroppen att må bra."
     }
    ]
   },
   {
    "id": "systematiska-undersokningar-och-granskning-av-information",
    "namn": "Systematiska undersökningar och granskning av information",
    "delar": [
     {
      "id": "biologi-ak5-vad-behover-froet",
      "titel": "Vad behöver fröet?",
      "mal": "Planera ett groningsförsök där vi bara ändrar en sak i taget."
     }
    ]
   }
  ],
  "fysik": [
   {
    "id": "fysiken-i-naturen-och-samhallet",
    "namn": "Fysiken i naturen och samhället",
    "delar": [
     {
      "id": "fysik-ak5-fa-lampan-att-lysa",
      "titel": "Få lampan att lysa",
      "mal": "Hur en elektrisk krets fungerar och vilka material som leder ström."
     },
     {
      "id": "fysik-ak5-hur-fardas-ljud",
      "titel": "Hur färdas ljud?",
      "mal": "Hur ljud färdas genom luft, vatten och fasta material."
     },
     {
      "id": "fysik-ak5-varmt-och-kallt",
      "titel": "Varmt och kallt",
      "mal": "Hur värme flyttar sig och hur man håller något varmt eller kallt."
     },
     {
      "id": "fysik-ak5-dag-natt-arstider",
      "titel": "Dag, natt och årstider",
      "mal": "Varför det blir dag och natt och varför vi har årstider."
     }
    ]
   },
   {
    "id": "systematiska-undersokningar-och-granskning-av-information",
    "namn": "Systematiska undersökningar och granskning av information",
    "delar": [
     {
      "id": "fysik-ak5-pendeln",
      "titel": "Pendeln",
      "mal": "Undersöka vad som påverkar hur snabbt en pendel svänger – genom att ändra en sak i taget."
     }
    ]
   }
  ],
  "kemi": [
   {
    "id": "kemin-i-naturen-i-samhallet-och-i-manniskokroppen",
    "namn": "Kemin i naturen, i samhället och i människokroppen",
    "delar": [
     {
      "id": "kemi-ak5-vattnets-kretslopp",
      "titel": "Vattnets kretslopp",
      "mal": "Hur vattnet går runt i ett kretslopp och vilka former vatten kan ha."
     },
     {
      "id": "kemi-ak5-fast-flytande-gas",
      "titel": "Fast, flytande och gas",
      "mal": "Förklara med en enkel modell av partiklar vad som skiljer fast, flytande och gas."
     },
     {
      "id": "kemi-ak5-forbranning",
      "titel": "Vad behövs för att det ska brinna?",
      "mal": "Vad som behövs för att det ska brinna och hur man släcker en brand."
     },
     {
      "id": "kemi-ak5-farosymboler",
      "titel": "Farosymboler hemma",
      "mal": "Känna igen farosymboler och veta hur kemikalier hemma ska hanteras."
     }
    ]
   },
   {
    "id": "systematiska-undersokningar-och-granskning-av-information",
    "namn": "Systematiska undersökningar och granskning av information",
    "delar": [
     {
      "id": "kemi-ak5-rena-vatten",
      "titel": "Rena smutsigt vatten",
      "mal": "Planera och pröva ett sätt att rena vatten genom filtrering."
     }
    ]
   }
  ],
  "geografi": [
   {
    "id": "geografiska-forhallanden-monster-och-processer",
    "namn": "Geografiska förhållanden, mönster och processer",
    "delar": [
     {
      "id": "geografi-ak5-norden",
      "titel": "Norden",
      "mal": "Nordens länder och huvudstäder och hur naturen och klimatet skiljer sig åt."
     }
    ]
   },
   {
    "id": "geografins-metoder-och-verktyg",
    "namn": "Geografins metoder och verktyg",
    "delar": [
     {
      "id": "geografi-ak5-skala-och-avstand",
      "titel": "Skala och avstånd",
      "mal": "Använda kartans skala för att räkna ut avstånd."
     }
    ]
   },
   {
    "id": "hallbar-utveckling",
    "namn": "Hållbar utveckling",
    "delar": [
     {
      "id": "geografi-ak5-allemansratten",
      "titel": "Allemansrätten",
      "mal": "Vad allemansrätten är och hur vi tar hand om naturen."
     }
    ]
   }
  ],
  "historia": [
   {
    "id": "maktforhallanden-och-levnadsvillkor-i-norden-cirka-1500-1800",
    "namn": "Maktförhållanden och levnadsvillkor i Norden, cirka 1500–1800",
    "delar": [
     {
      "id": "historia-ak5-gustav-vasa",
      "titel": "Gustav Vasa och den nya staten",
      "mal": "Hur Gustav Vasa gjorde kungamakten starkare och vad det fick för följder för olika grupper."
     },
     {
      "id": "historia-ak5-reformationen",
      "titel": "Reformationen",
      "mal": "Vad reformationen förändrade för kyrkan och för människorna."
     },
     {
      "id": "historia-ak5-samerna-och-staten",
      "titel": "Samerna och staten",
      "mal": "Hur staten påverkade samernas liv under 1600- och 1700-talen."
     }
    ]
   }
  ],
  "religionskunskap": [
   {
    "id": "religioner-och-andra-livsaskadningar",
    "namn": "Religioner och andra livsåskådningar",
    "delar": [
     {
      "id": "religion-ak5-judendomen",
      "titel": "Judendomen",
      "mal": "Om centrala tankar, texter och högtider i judendomen."
     }
    ]
   },
   {
    "id": "religion-och-samhalle",
    "namn": "Religion och samhälle",
    "delar": [
     {
      "id": "religion-ak5-traditioner-i-vardagen",
      "titel": "Religion i vår vardag",
      "mal": "Hitta spår av religion i vardagen, som helgdagar, namn och uttryck."
     }
    ]
   },
   {
    "id": "etik-och-livsfragor",
    "namn": "Etik och livsfrågor",
    "delar": [
     {
      "id": "religion-ak5-vanskap-och-rattvisa",
      "titel": "Vänskap och rättvisa",
      "mal": "Resonera om vad vänskap och rättvisa betyder."
     }
    ]
   }
  ],
  "samhallskunskap": [
   {
    "id": "beslutsfattande-och-politiska-ideer",
    "namn": "Beslutsfattande och politiska idéer",
    "delar": [
     {
      "id": "samhallskunskap-ak5-kommunen",
      "titel": "Vad gör kommunen?",
      "mal": "Vad kommunen ansvarar för och hur beslut fattas där."
     }
    ]
   },
   {
    "id": "rattigheter-och-rattsskipning",
    "namn": "Rättigheter och rättsskipning",
    "delar": [
     {
      "id": "samhallskunskap-ak5-barnkonventionen",
      "titel": "Barnkonventionen",
      "mal": "Vad barnkonventionen är och ge exempel på barns rättigheter."
     },
     {
      "id": "samhallskunskap-ak5-varfor-lagar",
      "titel": "Varför har vi lagar?",
      "mal": "Förklara varför ett samhälle behöver lagar och vad som kan hända när någon bryter mot dem."
     }
    ]
   },
   {
    "id": "information-och-kommunikation",
    "namn": "Information och kommunikation",
    "delar": [
     {
      "id": "samhallskunskap-ak5-vad-ar-en-nyhet",
      "titel": "Vad är en nyhet?",
      "mal": "Vad som gör något till en nyhet och vem som bestämmer det."
     }
    ]
   }
  ],
  "teknik": [
   {
    "id": "tekniska-losningar",
    "namn": "Tekniska lösningar",
    "delar": [
     {
      "id": "teknik-ak5-kugghjul",
      "titel": "Kugghjul och utväxling",
      "mal": "Hur kugghjul ändrar fart, kraft och riktning."
     },
     {
      "id": "teknik-ak5-datorn-och-natverket",
      "titel": "Datorn inuti och nätverket",
      "mal": "Vad processor, arbetsminne och lagring gör och hur datorer kopplas ihop i nätverk."
     }
    ]
   },
   {
    "id": "arbetsmetoder-for-utveckling-av-tekniska-losningar",
    "namn": "Arbetsmetoder för utveckling av tekniska lösningar",
    "delar": [
     {
      "id": "teknik-ak5-fran-ide-till-modell",
      "titel": "Från idé till modell",
      "mal": "Följa teknikutvecklingens steg: behov, idé, skiss, modell och test."
     }
    ]
   },
   {
    "id": "teknik-manniska-samhalle-och-miljo",
    "namn": "Teknik, människa, samhälle och miljö",
    "delar": [
     {
      "id": "teknik-ak5-saker-pa-natet",
      "titel": "Säker och privat på nätet",
      "mal": "Skydda vår integritet och våra uppgifter på nätet."
     }
    ]
   }
  ]
 },
 "6": {
  "svenska": [
   {
    "id": "lasa-och-skriva",
    "namn": "Läsa och skriva",
    "delar": [
     {
      "id": "svenska-ak6-lasa-mellan-raderna",
      "titel": "Läsa mellan raderna",
      "mal": "Läsa mellan raderna – att förstå det som inte står direkt i texten."
     },
     {
      "id": "svenska-ak6-dialog-skiljetecken",
      "titel": "När personerna pratar",
      "mal": "Skriva dialog med rätt skiljetecken."
     }
    ]
   },
   {
    "id": "tala-lyssna-och-samtala",
    "namn": "Tala, lyssna och samtala",
    "delar": [
     {
      "id": "svenska-ak6-argumentera-muntligt",
      "titel": "För eller emot?",
      "mal": "Framföra argument och bemöta någon som tycker annorlunda – på ett respektfullt sätt."
     },
     {
      "id": "svenska-ak6-sammanfatta-diskussion",
      "titel": "Vad kom vi fram till?",
      "mal": "Hålla en diskussion till ämnet och sammanfatta vad gruppen kom fram till."
     }
    ]
   },
   {
    "id": "texter",
    "namn": "Texter",
    "delar": [
     {
      "id": "svenska-ak6-insandare",
      "titel": "Tyck till!",
      "mal": "Skriva en insändare med åsikt, argument och avslutning."
     },
     {
      "id": "svenska-ak6-berattarperspektiv",
      "titel": "Vem berättar?",
      "mal": "Hur berättarperspektivet ändrar en berättelse."
     }
    ]
   },
   {
    "id": "sprakbruk",
    "namn": "Språkbruk",
    "delar": [
     {
      "id": "svenska-ak6-ords-nyanser",
      "titel": "Samma sak – olika känsla",
      "mal": "Ord som betyder ungefär samma sak kan ge olika känsla – positiv, neutral eller negativ."
     },
     {
      "id": "svenska-ak6-bildsprak",
      "titel": "Som en bild",
      "mal": "Förstå och använda liknelser och metaforer."
     }
    ]
   },
   {
    "id": "informationssokning-och-kallkritik",
    "namn": "Informationssökning och källkritik",
    "delar": [
     {
      "id": "svenska-ak6-jamfora-kallor",
      "titel": "När källorna säger olika",
      "mal": "Vad vi gör när källor säger olika saker – och hur vi avgör vilken som är mest trovärdig."
     },
     {
      "id": "svenska-ak6-fakta-asikt-reklam",
      "titel": "Fakta, åsikt eller reklam?",
      "mal": "Avgöra vad en text vill – och skilja på fakta, åsikt och reklam."
     }
    ]
   }
  ],
  "engelska": [
   {
    "id": "kommunikationens-innehall",
    "namn": "Kommunikationens innehåll",
    "delar": [
     {
      "id": "engelska-ak6-celebrations",
      "titel": "Celebrations",
      "mal": "Berätta om och jämföra högtider och traditioner i engelsktalande länder."
     },
     {
      "id": "engelska-ak6-school-life",
      "titel": "School life",
      "mal": "Jämföra skolvardagen i Sverige med skolan i England."
     }
    ]
   },
   {
    "id": "lyssna-och-lasa-reception",
    "namn": "Lyssna och läsa – reception",
    "delar": [
     {
      "id": "engelska-ak6-main-idea",
      "titel": "Main idea and details",
      "mal": "Hitta huvudinnehållet och viktiga detaljer i en faktatext."
     },
     {
      "id": "engelska-ak6-characters-feelings",
      "titel": "How do they feel?",
      "mal": "Tolka hur personer i en berättelse känner och motivera med stöd i texten."
     }
    ]
   },
   {
    "id": "tala-skriva-och-samtala-produktion-och-interaktion",
    "namn": "Tala, skriva och samtala – produktion och interaktion",
    "delar": [
     {
      "id": "engelska-ak6-opinions",
      "titel": "I think … because …",
      "mal": "Uttrycka och motivera åsikter i ett samtal på engelska."
     },
     {
      "id": "engelska-ak6-email",
      "titel": "Dear … / Hi …",
      "mal": "Skriva ett mejl och anpassa språket efter mottagaren."
     }
    ]
   }
  ],
  "spanska": [
   {
    "id": "kommunikationens-innehall",
    "namn": "Kommunikationens innehåll",
    "delar": [
     {
      "id": "spanska-ak6-presentera",
      "titel": "Spanska: ¡Hola! Me llamo …",
      "mal": "Hälsa, presentera oss och fråga vad någon heter på spanska."
     }
    ]
   },
   {
    "id": "lyssna-och-lasa-reception",
    "namn": "Lyssna och läsa – reception",
    "delar": [
     {
      "id": "spanska-ak6-siffror",
      "titel": "Spanska: Los números",
      "mal": "Förstå tal och bokstäver när någon säger dem på spanska."
     }
    ]
   },
   {
    "id": "tala-skriva-och-samtala-produktion-och-interaktion",
    "namn": "Tala, skriva och samtala – produktion och interaktion",
    "delar": [
     {
      "id": "spanska-ak6-vad-jag-tycker-om",
      "titel": "Spanska: Me gusta …",
      "mal": "Säga vad vi tycker om och inte tycker om på spanska."
     }
    ]
   }
  ],
  "tyska": [
   {
    "id": "kommunikationens-innehall",
    "namn": "Kommunikationens innehåll",
    "delar": [
     {
      "id": "tyska-ak6-presentera",
      "titel": "Tyska: Hallo! Ich heiße …",
      "mal": "Hälsa, presentera oss och fråga vad någon heter på tyska."
     }
    ]
   },
   {
    "id": "lyssna-och-lasa-reception",
    "namn": "Lyssna och läsa – reception",
    "delar": [
     {
      "id": "tyska-ak6-siffror",
      "titel": "Tyska: Die Zahlen",
      "mal": "Förstå tal och bokstäver när de sägs högt på tyska."
     }
    ]
   },
   {
    "id": "tala-skriva-och-samtala-produktion-och-interaktion",
    "namn": "Tala, skriva och samtala – produktion och interaktion",
    "delar": [
     {
      "id": "tyska-ak6-vad-jag-tycker-om",
      "titel": "Tyska: Ich mag …",
      "mal": "Säga vad vi tycker om och inte tycker om på tyska."
     }
    ]
   }
  ],
  "franska": [
   {
    "id": "kommunikationens-innehall",
    "namn": "Kommunikationens innehåll",
    "delar": [
     {
      "id": "franska-ak6-presentera",
      "titel": "Franska: Salut ! Je m'appelle …",
      "mal": "Hälsa, presentera oss och fråga vad någon heter på franska."
     }
    ]
   },
   {
    "id": "lyssna-och-lasa-reception",
    "namn": "Lyssna och läsa – reception",
    "delar": [
     {
      "id": "franska-ak6-siffror",
      "titel": "Franska: Les nombres",
      "mal": "Förstå tal och bokstäver när de sägs högt på franska."
     }
    ]
   },
   {
    "id": "tala-skriva-och-samtala-produktion-och-interaktion",
    "namn": "Tala, skriva och samtala – produktion och interaktion",
    "delar": [
     {
      "id": "franska-ak6-vad-jag-tycker-om",
      "titel": "Franska: J'aime …",
      "mal": "Säga vad vi tycker om och inte tycker om på franska."
     }
    ]
   }
  ],
  "matematik": [
   {
    "id": "taluppfattning-och-tals-anvandning",
    "namn": "Taluppfattning och tals användning",
    "delar": [
     {
      "id": "matematik-ak6-brak-pa-tallinjen",
      "titel": "Bråk på tallinjen",
      "mal": "Placera bråk, även bråk som är större än 1, på tallinjen."
     },
     {
      "id": "matematik-ak6-multiplicera-decimaltal",
      "titel": "Multiplicera decimaltal",
      "mal": "Multiplicera decimaltal och avgöra var decimaltecknet ska stå."
     },
     {
      "id": "matematik-ak6-dividera-decimaltal",
      "titel": "Dividera decimaltal",
      "mal": "Dividera ett decimaltal med ett heltal och avgöra om svaret är rimligt."
     },
     {
      "id": "matematik-ak6-miniraknare-och-rimlighet",
      "titel": "Miniräknare och rimlighet",
      "mal": "Använda miniräknare och avgöra om svaret är rimligt."
     },
     {
      "id": "matematik-ak6-negativa-tal",
      "titel": "Under noll",
      "mal": "Placera, jämföra och räkna med negativa tal på tallinjen."
     },
     {
      "id": "matematik-ak6-procent-av-antal",
      "titel": "Hur mycket är 25 procent?",
      "mal": "Räkna ut procent av ett antal och välja huvudräkning, skriftlig metod eller miniräknare."
     }
    ]
   },
   {
    "id": "algebra",
    "namn": "Algebra",
    "delar": [
     {
      "id": "matematik-ak6-satt-in-varden",
      "titel": "Sätt in värden i uttryck",
      "mal": "Räkna ut värdet av ett uttryck när vi sätter in ett tal för variabeln."
     },
     {
      "id": "matematik-ak6-monster-till-formel",
      "titel": "Från mönster till formel",
      "mal": "Beskriva ett mönster med en formel och räkna ut vilken figur som helst."
     },
     {
      "id": "matematik-ak6-ekvationer",
      "titel": "Vågen i balans",
      "mal": "Lösa enkla ekvationer genom att göra samma sak på båda sidor."
     },
     {
      "id": "matematik-ak6-ekvationer-med-multiplikation",
      "titel": "Ekvationer med multiplikation",
      "mal": "Lösa enkla ekvationer som 3x = 12 och x / 2 = 5."
     },
     {
      "id": "matematik-ak6-teckna-ekvationer",
      "titel": "Teckna ekvationer",
      "mal": "Teckna en ekvation utifrån en text och lösa den."
     },
     {
      "id": "matematik-ak6-programmera-med-variabler",
      "titel": "Programmera med variabler",
      "mal": "Använda variabler i ett program."
     }
    ]
   },
   {
    "id": "geometri",
    "namn": "Geometri",
    "delar": [
     {
      "id": "matematik-ak6-gradskiva",
      "titel": "Mät och rita vinklar",
      "mal": "Mäta och rita vinklar med gradskiva och upptäcka vinkelsumman i en triangel."
     },
     {
      "id": "matematik-ak6-konstruera-trianglar",
      "titel": "Konstruera trianglar",
      "mal": "Konstruera en triangel med linjal, gradskiva och passare."
     },
     {
      "id": "matematik-ak6-parallellogrammens-area",
      "titel": "Parallellogrammens area",
      "mal": "Räkna ut arean av en parallellogram och förklara formeln."
     },
     {
      "id": "matematik-ak6-spegla-vrida-flytta",
      "titel": "Spegla, vrida och flytta",
      "mal": "Spegla, vrida och flytta en figur och beskriva hur."
     },
     {
      "id": "matematik-ak6-volym",
      "titel": "Hur mycket ryms?",
      "mal": "Räkna ut volymen av ett rätblock och koppla kubikdecimeter till liter."
     },
     {
      "id": "matematik-ak6-liter-och-kubikdecimeter",
      "titel": "Liter och kubikdecimeter",
      "mal": "Förklara att 1 liter är lika med 1 kubikdecimeter och byta mellan enheterna."
     }
    ]
   },
   {
    "id": "sannolikhet-och-statistik",
    "namn": "Sannolikhet och statistik",
    "delar": [
     {
      "id": "matematik-ak6-valj-ratt-diagram",
      "titel": "Välj rätt diagram",
      "mal": "Välja ett diagram som passar till data och motivera valet."
     },
     {
      "id": "matematik-ak6-granska-diagram",
      "titel": "Kan man lita på diagrammet?",
      "mal": "Välja diagramtyp och upptäcka diagram som ger en felaktig bild."
     },
     {
      "id": "matematik-ak6-rakna-mojligheter-med-tabell",
      "titel": "Räkna möjligheter med tabell",
      "mal": "Räkna ut alla möjliga utfall med en tabell."
     },
     {
      "id": "matematik-ak6-sannolikhet-brak",
      "titel": "Chansen som bråk",
      "mal": "Uttrycka sannolikhet som bråk och jämföra med resultat från försök."
     },
     {
      "id": "matematik-ak6-sannolikhet-i-procent",
      "titel": "Sannolikhet i procent",
      "mal": "Skriva en sannolikhet i procent."
     },
     {
      "id": "matematik-ak6-forsok-och-teori",
      "titel": "Försök och teori",
      "mal": "Jämföra resultatet av ett försök med den sannolikhet jag räknat ut."
     }
    ]
   },
   {
    "id": "samband-och-forandring",
    "namn": "Samband och förändring",
    "delar": [
     {
      "id": "matematik-ak6-samma-forhallande",
      "titel": "Lika starkt?",
      "mal": "Jämföra förhållanden med bråk och procent."
     },
     {
      "id": "matematik-ak6-proportionellt-eller-inte",
      "titel": "Proportionellt eller inte?",
      "mal": "Avgöra om ett samband är proportionellt och förklara hur jag vet."
     },
     {
      "id": "matematik-ak6-tabell-till-graf",
      "titel": "Från tabell till graf",
      "mal": "Rita en graf för ett proportionellt samband och förklara varför den blir rak."
     },
     {
      "id": "matematik-ak6-grafen-over-en-resa",
      "titel": "Grafen över en resa",
      "mal": "Läsa och beskriva en graf över en resa."
     },
     {
      "id": "matematik-ak6-procent-och-rabatt",
      "titel": "Procent och rabatt",
      "mal": "Räkna ut rabatt och nytt pris med procent."
     },
     {
      "id": "matematik-ak6-vaxelkurs",
      "titel": "Växelkurs",
      "mal": "Räkna om ett pris med en växelkurs."
     }
    ]
   },
   {
    "id": "problemlosning",
    "namn": "Problemlösning",
    "delar": [
     {
      "id": "matematik-ak6-vad-saknas",
      "titel": "Vad saknas?",
      "mal": "Upptäcka när ett problem har för lite information och säga vad som saknas."
     },
     {
      "id": "matematik-ak6-flera-steg",
      "titel": "Steg för steg",
      "mal": "Planera, lösa och kontrollera rimligheten i problem med flera steg."
     },
     {
      "id": "matematik-ak6-logiska-problem",
      "titel": "Logiska problem",
      "mal": "Lösa logiska problem genom att resonera steg för steg."
     },
     {
      "id": "matematik-ak6-vardera-strategier",
      "titel": "Vilken väg är bäst?",
      "mal": "Jämföra olika lösningar och motivera vilken strategi som är effektivast."
     },
     {
      "id": "matematik-ak6-generalisera",
      "titel": "Generalisera",
      "mal": "Gå från några exempel till en regel som gäller allmänt."
     },
     {
      "id": "matematik-ak6-planera-ett-evenemang",
      "titel": "Planera ett evenemang",
      "mal": "Använda matematik för att planera något med en påhittad budget."
     }
    ]
   }
  ],
  "biologi": [
   {
    "id": "natur-och-miljo",
    "namn": "Natur och miljö",
    "delar": [
     {
      "id": "biologi-ak6-biologisk-mangfald",
      "titel": "Biologisk mångfald",
      "mal": "Vad biologisk mångfald är och varför den är viktig."
     },
     {
      "id": "biologi-ak6-naturens-kretslopp",
      "titel": "Naturens kretslopp",
      "mal": "Hur materia går runt i naturen."
     },
     {
      "id": "biologi-ak6-livets-utveckling",
      "titel": "Livets utveckling",
      "mal": "Beskriva hur livet har förändrats och vad fossil och likheter mellan arter kan visa."
     }
    ]
   },
   {
    "id": "kropp-och-halsa",
    "namn": "Kropp och hälsa",
    "delar": [
     {
      "id": "biologi-ak6-puberteten",
      "titel": "Kroppen förändras",
      "mal": "Vad som händer i kroppen under puberteten."
     }
    ]
   },
   {
    "id": "systematiska-undersokningar-och-granskning-av-information",
    "namn": "Systematiska undersökningar och granskning av information",
    "delar": [
     {
      "id": "biologi-ak6-stammer-det",
      "titel": "Stämmer det?",
      "mal": "Granska ett påstående om hälsa och fråga efter belägg."
     }
    ]
   }
  ],
  "fysik": [
   {
    "id": "fysiken-i-naturen-och-samhallet",
    "namn": "Fysiken i naturen och samhället",
    "delar": [
     {
      "id": "fysik-ak6-energi-omvandlas",
      "titel": "Energi som omvandlas",
      "mal": "Energi finns i olika former och att den byter form men aldrig försvinner."
     },
     {
      "id": "fysik-ak6-energikallor",
      "titel": "Var kommer energin ifrån?",
      "mal": "Varifrån energin kommer och hur olika energikällor påverkar miljön."
     },
     {
      "id": "fysik-ak6-solsystemet",
      "titel": "Solsystemet",
      "mal": "Hur solsystemet är uppbyggt och hur stora planeterna är och hur långt ifrån varandra de ligger."
     },
     {
      "id": "fysik-ak6-vader",
      "titel": "Vad är väder?",
      "mal": "Förklara hur vind, moln och nederbörd uppstår."
     }
    ]
   },
   {
    "id": "systematiska-undersokningar-och-granskning-av-information",
    "namn": "Systematiska undersökningar och granskning av information",
    "delar": [
     {
      "id": "fysik-ak6-granska-energipastaende",
      "titel": "Stämmer det om energi?",
      "mal": "Granska ett påstående om energi och fråga efter belägg."
     }
    ]
   }
  ],
  "kemi": [
   {
    "id": "kemin-i-naturen-i-samhallet-och-i-manniskokroppen",
    "namn": "Kemin i naturen, i samhället och i människokroppen",
    "delar": [
     {
      "id": "kemi-ak6-kemiska-reaktioner",
      "titel": "Kemiska reaktioner i vardagen",
      "mal": "Känna igen en kemisk reaktion och skilja den från andra förändringar."
     },
     {
      "id": "kemi-ak6-kol-i-naturen",
      "titel": "Kol i naturen",
      "mal": "Beskriva hur kol finns i levande varelser, i luften och i bränslen."
     },
     {
      "id": "kemi-ak6-vad-innehaller-maten",
      "titel": "Vad innehåller maten?",
      "mal": "Beskriva några näringsämnen och vad kroppen använder dem till."
     }
    ]
   },
   {
    "id": "systematiska-undersokningar-och-granskning-av-information",
    "namn": "Systematiska undersökningar och granskning av information",
    "delar": [
     {
      "id": "kemi-ak6-rodkalsindikator",
      "titel": "Surt eller basiskt?",
      "mal": "Använda en indikator av rödkål för att undersöka om ämnen är sura eller basiska."
     }
    ]
   }
  ],
  "geografi": [
   {
    "id": "geografiska-forhallanden-monster-och-processer",
    "namn": "Geografiska förhållanden, mönster och processer",
    "delar": [
     {
      "id": "geografi-ak6-europa",
      "titel": "Europa",
      "mal": "Om Europas länder, klimat och befolkning."
     },
     {
      "id": "geografi-ak6-klimatzoner",
      "titel": "Klimatzoner i världen",
      "mal": "Beskriva jordens klimatzoner och hur klimatet påverkar växter och människors liv."
     }
    ]
   },
   {
    "id": "hallbar-utveckling",
    "namn": "Hållbar utveckling",
    "delar": [
     {
      "id": "geografi-ak6-varifran-kommer-sakerna",
      "titel": "Varifrån kommer våra saker?",
      "mal": "Följa en vara från naturresurs till affär och fundera på hur det påverkar miljö och människor."
     },
     {
      "id": "geografi-ak6-olika-villkor-fn",
      "titel": "Olika villkor i världen och FN",
      "mal": "Ge exempel på orsaker till fattigdom och ohälsa och berätta hur FN och andra arbetar för bättre villkor."
     }
    ]
   },
   {
    "id": "geografins-metoder-och-verktyg",
    "namn": "Geografins metoder och verktyg",
    "delar": [
     {
      "id": "geografi-ak6-klimatdiagram",
      "titel": "Läsa klimatdiagram",
      "mal": "Läsa och jämföra klimatdiagram."
     }
    ]
   }
  ],
  "historia": [
   {
    "id": "stormaktstiden",
    "namn": "Stormaktstiden",
    "delar": [
     {
      "id": "historia-ak6-vasa",
      "titel": "Varför sjönk Vasa?",
      "mal": "Förklara varför något hände i historien genom att hitta flera orsaker."
     },
     {
      "id": "historia-ak6-ostersjovaldet",
      "titel": "Östersjöväldet",
      "mal": "Förklara varför Sverige blev en stormakt, varför det tog slut och hur det påverkade människor runt Östersjön."
     }
    ]
   },
   {
    "id": "folkokning-andrade-maktforhallanden-och-emigration-cirka-1800-1900",
    "namn": "Folkökning, ändrade maktförhållanden och emigration, cirka 1800–1900",
    "delar": [
     {
      "id": "historia-ak6-fran-bondesamhalle",
      "titel": "Fler människor, nya villkor",
      "mal": "Varför befolkningen ökade på 1800-talet och vad det ledde till."
     },
     {
      "id": "historia-ak6-emigrationen",
      "titel": "Varför for de till Amerika?",
      "mal": "Förklara varför så många emigrerade till Amerika med hjälp av drivkrafter och dragkrafter."
     }
    ]
   }
  ],
  "religionskunskap": [
   {
    "id": "religioner-och-andra-livsaskadningar",
    "namn": "Religioner och andra livsåskådningar",
    "delar": [
     {
      "id": "religion-ak6-islam",
      "titel": "Islam",
      "mal": "Om centrala tankar, texter och högtider i islam."
     },
     {
      "id": "religion-ak6-hinduism-buddhism",
      "titel": "Hinduism och buddhism, en första bild",
      "mal": "Berätta om några huvuddrag i hinduismen och buddhismen."
     }
    ]
   },
   {
    "id": "religion-och-samhalle",
    "namn": "Religion och samhälle",
    "delar": [
     {
      "id": "religion-ak6-samernas-religion",
      "titel": "Samisk religion förr och nu",
      "mal": "Beskriva drag i samisk religion och hur den påverkades av kristnandet."
     },
     {
      "id": "religion-ak6-religion-i-medier",
      "titel": "Hur visas religion i film och nyheter?",
      "mal": "Hur religioner visas i medier och hur det påverkar vår bild av andra."
     }
    ]
   },
   {
    "id": "etik-och-livsfragor",
    "namn": "Etik och livsfrågor",
    "delar": [
     {
      "id": "religion-ak6-stora-livsfragor",
      "titel": "Stora frågor om livet",
      "mal": "Formulera livsfrågor och ge exempel på olika svar."
     }
    ]
   }
  ],
  "samhallskunskap": [
   {
    "id": "beslutsfattande-och-politiska-ideer",
    "namn": "Beslutsfattande och politiska idéer",
    "delar": [
     {
      "id": "samhallskunskap-ak6-sa-fattas-beslut",
      "titel": "Kommun, region och stat",
      "mal": "Vad kommun, region och stat ansvarar för och hur val går till."
     },
     {
      "id": "samhallskunskap-ak6-partier-och-val",
      "titel": "Partier, val och regering",
      "mal": "Beskriva vad partier gör och hur ett valresultat blir en regering."
     }
    ]
   },
   {
    "id": "samhallsresurser-och-fordelning",
    "namn": "Samhällsresurser och fördelning",
    "delar": [
     {
      "id": "samhallskunskap-ak6-skatt-och-valfard",
      "titel": "Skatt och välfärd",
      "mal": "Vad skatter används till."
     }
    ]
   },
   {
    "id": "individer-och-gemenskaper",
    "namn": "Individer och gemenskaper",
    "delar": [
     {
      "id": "samhallskunskap-ak6-nationella-minoriteter",
      "titel": "Sveriges nationella minoriteter",
      "mal": "Vilka de nationella minoriteterna är och vilka rättigheter de har."
     }
    ]
   }
  ],
  "teknik": [
   {
    "id": "tekniska-losningar",
    "namn": "Tekniska lösningar",
    "delar": [
     {
      "id": "teknik-ak6-fackverk",
      "titel": "Starka konstruktioner",
      "mal": "Varför trianglar och balkar gör konstruktioner starka."
     },
     {
      "id": "teknik-ak6-skal-och-armering",
      "titel": "Skal och armering",
      "mal": "Hur skal och armering gör en konstruktion hållfast."
     },
     {
      "id": "teknik-ak6-bygg-ett-larm",
      "titel": "Bygg ett larm",
      "mal": "Hur ett larm fungerar och bygga ett eget."
     }
    ]
   },
   {
    "id": "arbetsmetoder-for-utveckling-av-tekniska-losningar",
    "namn": "Arbetsmetoder för utveckling av tekniska lösningar",
    "delar": [
     {
      "id": "teknik-ak6-dokumentera",
      "titel": "Dokumentera med ritning",
      "mal": "Dokumentera en lösning med skiss, ritning och foto."
     }
    ]
   },
   {
    "id": "teknik-manniska-samhalle-och-miljo",
    "namn": "Teknik, människa, samhälle och miljö",
    "delar": [
     {
      "id": "teknik-ak6-prylens-livscykel",
      "titel": "En prylens livscykel",
      "mal": "Beskriva en produkts väg från råvara till återvinning."
     },
     {
      "id": "teknik-ak6-soporna-forr-och-nu",
      "titel": "Soporna förr och nu",
      "mal": "Hur systemet för sopor har förändrats och varför."
     }
    ]
   }
  ]
 },
 "7": {
  "svenska": [
   {
    "id": "lasa-och-skriva",
    "namn": "Läsa och skriva",
    "delar": [
     {
      "id": "svenska-ak7-stycken-sambandsord",
      "titel": "Stycken och sambandsord",
      "mal": "Dela in en text i stycken och binda ihop den med sambandsord."
     },
     {
      "id": "svenska-ak7-referat",
      "titel": "Referera en text",
      "mal": "Återge vad en text säger, sakligt och med egna ord."
     },
     {
      "id": "svenska-ak7-skriv-en-berattelse",
      "titel": "Skriv en berättelse",
      "mal": "Skriva en kort berättelse där vi visar känslor."
     }
    ]
   },
   {
    "id": "tala-lyssna-och-samtala",
    "namn": "Tala, lyssna och samtala",
    "delar": [
     {
      "id": "svenska-ak7-muntlig-redogorelse",
      "titel": "Redogöra med struktur",
      "mal": "Hålla en muntlig redogörelse med inledning, huvuddel och avslutning."
     },
     {
      "id": "svenska-ak7-foljdfragor",
      "titel": "Följdfrågor i samtal",
      "mal": "Lyssna aktivt och ställa följdfrågor som för samtalet framåt."
     }
    ]
   },
   {
    "id": "texter",
    "namn": "Texter",
    "delar": [
     {
      "id": "svenska-ak7-novellens-byggstenar",
      "titel": "Novellens byggstenar",
      "mal": "Hitta miljö, konflikt, vändpunkt och slut i en novell och förklara hur de hänger ihop."
     },
     {
      "id": "svenska-ak7-genrer",
      "titel": "Genrer",
      "mal": "Känna igen några genrer och förklara vad som skiljer dem åt."
     },
     {
      "id": "svenska-ak7-nyhetsartikeln",
      "titel": "Nyhetsartikeln",
      "mal": "Förklara hur en nyhetsartikel är byggd, med det viktigaste först."
     }
    ]
   },
   {
    "id": "sprakbruk",
    "namn": "Språkbruk",
    "delar": [
     {
      "id": "svenska-ak7-lanord-nya-ord",
      "titel": "Lånord och nya ord",
      "mal": "Förklara hur nya ord kommer in i svenskan och ge exempel."
     },
     {
      "id": "svenska-ak7-formellt-informellt",
      "titel": "Formellt och informellt",
      "mal": "Anpassa vårt språk efter mottagare och situation."
     }
    ]
   },
   {
    "id": "informationssokning-och-kallkritik",
    "namn": "Informationssökning och källkritik",
    "delar": [
     {
      "id": "svenska-ak7-soka-smartare",
      "titel": "Sök smartare",
      "mal": "Välja och avgränsa sökord och värdera träffarna."
     },
     {
      "id": "svenska-ak7-ange-kallor",
      "titel": "Ange källor",
      "mal": "Skriva en källförteckning och visa var vi har hämtat fakta."
     }
    ]
   }
  ],
  "engelska": [
   {
    "id": "kommunikationens-innehall",
    "namn": "Kommunikationens innehåll",
    "delar": [
     {
      "id": "engelska-ak7-life-online",
      "titel": "Life online",
      "mal": "Prata och skriva om hur vi använder nätet och sociala medier."
     },
     {
      "id": "engelska-ak7-english-in-the-world",
      "titel": "English around the world",
      "mal": "Berätta var engelska talas och varför det är ett världsspråk."
     },
     {
      "id": "engelska-ak7-friends-and-feelings",
      "titel": "Friends and feelings",
      "mal": "Prata och skriva om vänskap och känslor och ge ett vänligt råd."
     }
    ]
   },
   {
    "id": "lyssna-och-lasa-reception",
    "namn": "Lyssna och läsa – reception",
    "delar": [
     {
      "id": "engelska-ak7-gist-and-detail",
      "titel": "Listen for gist and detail",
      "mal": "Förstå både helheten och viktiga detaljer i en uppläst intervju."
     },
     {
      "id": "engelska-ak7-short-story",
      "titel": "Reading a short story",
      "mal": "Läsa en novell på engelska och förklara handling, personer och miljö."
     }
    ]
   },
   {
    "id": "tala-skriva-och-samtala-produktion-och-interaktion",
    "namn": "Tala, skriva och samtala – produktion och interaktion",
    "delar": [
     {
      "id": "engelska-ak7-tell-about-an-event",
      "titel": "Tell about an event",
      "mal": "Berätta om något som hänt, i dåtid."
     },
     {
      "id": "engelska-ak7-agree-disagree",
      "titel": "Agree, disagree, explain",
      "mal": "Delta i en diskussion på engelska och förklara våra åsikter."
     },
     {
      "id": "engelska-ak7-right-now",
      "titel": "Right now or every day?",
      "mal": "Välja mellan I read och I am reading."
     }
    ]
   }
  ],
  "spanska": [
   {
    "id": "kommunikationens-innehall",
    "namn": "Kommunikationens innehåll",
    "delar": [
     {
      "id": "spanska-ak7-min-vardag",
      "titel": "Spanska: Mi día",
      "mal": "Berätta om vardagen och säga vad klockan är på spanska."
     }
    ]
   },
   {
    "id": "lyssna-och-lasa-reception",
    "namn": "Lyssna och läsa – reception",
    "delar": [
     {
      "id": "spanska-ak7-lasa-en-meny",
      "titel": "Spanska: En el café",
      "mal": "Förstå en enkel meny och en beställning på spanska."
     }
    ]
   },
   {
    "id": "tala-skriva-och-samtala-produktion-och-interaktion",
    "namn": "Tala, skriva och samtala – produktion och interaktion",
    "delar": [
     {
      "id": "spanska-ak7-fraga-om-vagen",
      "titel": "Spanska: ¿Dónde está …?",
      "mal": "Fråga om vägen och förstå enkla vägbeskrivningar på spanska."
     }
    ]
   }
  ],
  "tyska": [
   {
    "id": "kommunikationens-innehall",
    "namn": "Kommunikationens innehåll",
    "delar": [
     {
      "id": "tyska-ak7-min-vardag",
      "titel": "Tyska: Mein Tag",
      "mal": "Berätta om vardagen och säga vad klockan är på tyska."
     }
    ]
   },
   {
    "id": "lyssna-och-lasa-reception",
    "namn": "Lyssna och läsa – reception",
    "delar": [
     {
      "id": "tyska-ak7-lasa-en-meny",
      "titel": "Tyska: Im Café",
      "mal": "Förstå en enkel meny och en beställning på tyska."
     }
    ]
   },
   {
    "id": "tala-skriva-och-samtala-produktion-och-interaktion",
    "namn": "Tala, skriva och samtala – produktion och interaktion",
    "delar": [
     {
      "id": "tyska-ak7-fraga-om-vagen",
      "titel": "Tyska: Wo ist …?",
      "mal": "Fråga om vägen och förstå enkla vägbeskrivningar på tyska."
     }
    ]
   }
  ],
  "franska": [
   {
    "id": "kommunikationens-innehall",
    "namn": "Kommunikationens innehåll",
    "delar": [
     {
      "id": "franska-ak7-min-vardag",
      "titel": "Franska: Ma journée",
      "mal": "Berätta om vardagen och säga vad klockan är på franska."
     }
    ]
   },
   {
    "id": "lyssna-och-lasa-reception",
    "namn": "Lyssna och läsa – reception",
    "delar": [
     {
      "id": "franska-ak7-lasa-en-meny",
      "titel": "Franska: Au café",
      "mal": "Förstå en enkel meny och en beställning på franska."
     }
    ]
   },
   {
    "id": "tala-skriva-och-samtala-produktion-och-interaktion",
    "namn": "Tala, skriva och samtala – produktion och interaktion",
    "delar": [
     {
      "id": "franska-ak7-fraga-om-vagen",
      "titel": "Franska: Où est … ?",
      "mal": "Fråga om vägen och förstå enkla vägbeskrivningar på franska."
     }
    ]
   }
  ],
  "matematik": [
   {
    "id": "taluppfattning-och-tals-anvandning",
    "namn": "Taluppfattning och tals användning",
    "delar": [
     {
      "id": "matematik-ak7-rakneordning",
      "titel": "I vilken ordning räknar vi?",
      "mal": "Använda prioriteringsreglerna och parenteser så att alla får samma svar."
     },
     {
      "id": "matematik-ak7-rakna-negativa-tal",
      "titel": "Räkna med negativa tal",
      "mal": "Räkna med negativa tal i alla fyra räknesätten."
     }
    ]
   },
   {
    "id": "algebra",
    "namn": "Algebra",
    "delar": [
     {
      "id": "matematik-ak7-forenkla-uttryck",
      "titel": "Förenkla uttryck",
      "mal": "Förenkla algebraiska uttryck."
     },
     {
      "id": "matematik-ak7-ekvationer-i-steg",
      "titel": "Ekvationer i flera steg",
      "mal": "Lösa ekvationer i flera steg och kontrollera svaret."
     }
    ]
   },
   {
    "id": "geometri",
    "namn": "Geometri",
    "delar": [
     {
      "id": "matematik-ak7-vinkelsumma",
      "titel": "Vinkelsumman i en triangel",
      "mal": "Visa och använda att vinkelsumman i en triangel är 180°."
     },
     {
      "id": "matematik-ak7-cirkeln",
      "titel": "Cirkelns omkrets och area",
      "mal": "Beräkna omkrets och area av en cirkel och förklara π."
     }
    ]
   },
   {
    "id": "sannolikhet-och-statistik",
    "namn": "Sannolikhet och statistik",
    "delar": [
     {
      "id": "matematik-ak7-lagesmatt",
      "titel": "Vilket mått passar?",
      "mal": "Välja och motivera medelvärde, median eller typvärde."
     },
     {
      "id": "matematik-ak7-tradiagram",
      "titel": "Sannolikhet i flera steg",
      "mal": "Beräkna sannolikhet i flera steg med träddiagram."
     }
    ]
   },
   {
    "id": "samband-och-forandring",
    "namn": "Samband och förändring",
    "delar": [
     {
      "id": "matematik-ak7-procentuell-forandring",
      "titel": "Procentuell förändring",
      "mal": "Beräkna ökning och minskning i procent."
     },
     {
      "id": "matematik-ak7-proportionalitet",
      "titel": "Proportionella samband",
      "mal": "Känna igen ett proportionellt samband i tabell, graf och formel."
     }
    ]
   },
   {
    "id": "problemlosning",
    "namn": "Problemlösning",
    "delar": [
     {
      "id": "matematik-ak7-fran-verklighet",
      "titel": "Från verklighet till matematik",
      "mal": "Översätta en vardagssituation till matematik och tolka svaret."
     },
     {
      "id": "matematik-ak7-generalisera",
      "titel": "Hitta det allmänna",
      "mal": "Se ett mönster i flera exempel och beskriva det generellt."
     }
    ]
   }
  ],
  "biologi": [
   {
    "id": "kropp-och-halsa",
    "namn": "Kropp och hälsa",
    "delar": [
     {
      "id": "biologi-ak7-cellen",
      "titel": "Cellen",
      "mal": "Vad en cell består av och hur växtceller och djurceller skiljer sig."
     }
    ]
   },
   {
    "id": "natur-och-miljo",
    "namn": "Natur och miljö",
    "delar": [
     {
      "id": "biologi-ak7-fotosyntes-cellandning",
      "titel": "Fotosyntes och cellandning",
      "mal": "Hur fotosyntes och cellandning fungerar och hur de hänger ihop."
     },
     {
      "id": "biologi-ak7-ekosystemets-balans",
      "titel": "När något försvinner",
      "mal": "Vad som händer i ett ekosystem när en art försvinner eller en ny art kommer."
     }
    ]
   },
   {
    "id": "systematiska-undersokningar-och-granskning-av-information",
    "namn": "Systematiska undersökningar och granskning av information",
    "delar": [
     {
      "id": "biologi-ak7-mikroskopet",
      "titel": "Titta i mikroskop",
      "mal": "Använda ett mikroskop och rita det vi ser."
     }
    ]
   }
  ],
  "fysik": [
   {
    "id": "fysiken-i-naturen-och-samhallet",
    "namn": "Fysiken i naturen och samhället",
    "delar": [
     {
      "id": "fysik-ak7-tryck",
      "titel": "Tryck",
      "mal": "Vad tryck är och hur vi räknar ut det med kraft och area."
     },
     {
      "id": "fysik-ak7-densitet",
      "titel": "Densitet och partiklar",
      "mal": "Räkna ut densitet och förklara med partiklar varför något flyter eller sjunker."
     },
     {
      "id": "fysik-ak7-varme-och-temperatur",
      "titel": "Värme och temperatur",
      "mal": "Skillnaden mellan värme och temperatur och hur värme sprids."
     },
     {
      "id": "fysik-ak7-fart-och-rorelse",
      "titel": "Fart och rörelse",
      "mal": "Beräkna fart och tolka diagram över rörelse."
     }
    ]
   },
   {
    "id": "systematiska-undersokningar-och-granskning-av-information",
    "namn": "Systematiska undersökningar och granskning av information",
    "delar": [
     {
      "id": "fysik-ak7-laborationsrapport",
      "titel": "Laborationsrapporten",
      "mal": "Skriva en laborationsrapport med fråga, hypotes, resultat och slutsats."
     }
    ]
   }
  ],
  "kemi": [
   {
    "id": "kemin-i-naturen-i-samhallet-och-i-manniskokroppen",
    "namn": "Kemin i naturen, i samhället och i människokroppen",
    "delar": [
     {
      "id": "kemi-ak7-atomer-och-molekyler",
      "titel": "Atomer och molekyler",
      "mal": "Vad atomer och molekyler är och skillnaden mellan ett grundämne och en kemisk förening."
     },
     {
      "id": "kemi-ak7-periodiska-systemet",
      "titel": "Periodiska systemet",
      "mal": "Hitta information om grundämnen i periodiska systemet."
     },
     {
      "id": "kemi-ak7-syror-och-baser",
      "titel": "Syror, baser och pH",
      "mal": "Förklara pH-skalan och ge exempel på syror och baser i vardagen."
     }
    ]
   },
   {
    "id": "systematiska-undersokningar-och-granskning-av-information",
    "namn": "Systematiska undersökningar och granskning av information",
    "delar": [
     {
      "id": "kemi-ak7-saker-i-labbet",
      "titel": "Säker i labbet",
      "mal": "Göra en riskbedömning före en laboration."
     }
    ]
   }
  ],
  "geografi": [
   {
    "id": "geografiska-forhallanden-monster-och-processer",
    "namn": "Geografiska förhållanden, mönster och processer",
    "delar": [
     {
      "id": "geografi-ak7-var-bor-manniskor",
      "titel": "Var bor människor?",
      "mal": "Varför befolkningen är så ojämnt fördelad på jorden."
     }
    ]
   },
   {
    "id": "geografins-metoder-och-verktyg",
    "namn": "Geografins metoder och verktyg",
    "delar": [
     {
      "id": "geografi-ak7-varlden-pa-en-karta",
      "titel": "Världen på en karta",
      "mal": "Varför alla kartor förvränger jorden och hur olika kartprojektioner skiljer sig."
     }
    ]
   },
   {
    "id": "hallbar-utveckling",
    "namn": "Hållbar utveckling",
    "delar": [
     {
      "id": "geografi-ak7-vatten-globalt",
      "titel": "Vatten – en global resurs",
      "mal": "Hur vattnet är fördelat i världen och varför vatten kan leda till konflikter – och samarbete."
     }
    ]
   }
  ],
  "historia": [
   {
    "id": "samhallsomvandlingar-framvaxten-av-civilisationer-och-industrisamhallen",
    "namn": "Samhällsomvandlingar: framväxten av civilisationer och industrisamhällen",
    "delar": [
     {
      "id": "historia-ak7-industriella-revolutionen",
      "titel": "Den industriella revolutionen",
      "mal": "Hur industrialiseringen förändrade arbete och samhälle."
     },
     {
      "id": "historia-ak7-de-forsta-civilisationerna",
      "titel": "De första civilisationerna",
      "mal": "Förklara varför de första städerna och staterna växte fram vid floder."
     },
     {
      "id": "historia-ak7-kolonisation-slavhandel",
      "titel": "Kolonisation och slavhandel",
      "mal": "Förklara hur slavhandeln över Atlanten fungerade och vilka följder den fick."
     },
     {
      "id": "historia-ak7-revolutioner",
      "titel": "Revolutioner och nya idéer",
      "mal": "Förklara orsaker till revolutionerna i Amerika och Frankrike och vilka idéer de spred."
     }
    ]
   },
   {
    "id": "imperialism-och-varldskrig-cirka-1850-1950",
    "namn": "Imperialism och världskrig, cirka 1850–1950",
    "delar": [
     {
      "id": "historia-ak7-imperialismen",
      "titel": "Imperialismen",
      "mal": "Förklara orsaker till imperialismen och vilka följder den fick för koloniserade folk."
     }
    ]
   }
  ],
  "religionskunskap": [
   {
    "id": "religioner-och-andra-livsaskadningar",
    "namn": "Religioner och andra livsåskådningar",
    "delar": [
     {
      "id": "religion-ak7-hinduismen",
      "titel": "Hinduismen",
      "mal": "Centrala tankar och praktik i hinduismen."
     }
    ]
   },
   {
    "id": "religion-och-samhalle",
    "namn": "Religion och samhälle",
    "delar": [
     {
      "id": "religion-ak7-religion-i-medier",
      "titel": "Religion i medierna",
      "mal": "Granska hur religioner skildras i nyheter och sociala medier."
     }
    ]
   },
   {
    "id": "etik-och-livsfragor",
    "namn": "Etik och livsfrågor",
    "delar": [
     {
      "id": "religion-ak7-etiska-modeller",
      "titel": "Konsekvens eller plikt?",
      "mal": "Använda konsekvensetik och pliktetik för att resonera om ett dilemma."
     }
    ]
   }
  ],
  "samhallskunskap": [
   {
    "id": "beslutsfattande-och-politiska-ideer",
    "namn": "Beslutsfattande och politiska idéer",
    "delar": [
     {
      "id": "samhallskunskap-ak7-riksdag-och-regering",
      "titel": "Riksdag och regering",
      "mal": "Skillnaden mellan riksdag och regering och hur en lag blir till."
     }
    ]
   },
   {
    "id": "samhallsresurser-och-fordelning",
    "namn": "Samhällsresurser och fördelning",
    "delar": [
     {
      "id": "samhallskunskap-ak7-budget",
      "titel": "Budget och sparande",
      "mal": "Göra en enkel budget och resonera om sparande och lån."
     }
    ]
   },
   {
    "id": "information-och-kommunikation",
    "namn": "Information och kommunikation",
    "delar": [
     {
      "id": "samhallskunskap-ak7-desinformation",
      "titel": "Desinformation och påverkan",
      "mal": "Känna igen desinformation och förklara hur den sprids."
     }
    ]
   }
  ],
  "teknik": [
   {
    "id": "tekniska-losningar",
    "namn": "Tekniska lösningar",
    "delar": [
     {
      "id": "teknik-ak7-sensorer-och-styrning",
      "titel": "Sensorer och styrning",
      "mal": "Hur sensorer och styrning fungerar i vardagens teknik."
     },
     {
      "id": "teknik-ak7-materialens-egenskaper",
      "titel": "Materialens egenskaper",
      "mal": "Vad drag- och tryckhållfasthet, hårdhet och elasticitet betyder och varför materialets egenskaper avgör var det används."
     }
    ]
   },
   {
    "id": "arbetsmetoder-for-utveckling-av-tekniska-losningar",
    "namn": "Arbetsmetoder för utveckling av tekniska lösningar",
    "delar": [
     {
      "id": "teknik-ak7-ritning-i-skala",
      "titel": "Ritning i skala",
      "mal": "Göra en ritning i skala med mått."
     },
     {
      "id": "teknik-ak7-simulera",
      "titel": "Simulera ett trafikljus",
      "mal": "Hur digitala verktyg används för att göra ritningar och simuleringar och hur en simulering kan testa en lösning innan den byggs."
     }
    ]
   },
   {
    "id": "teknik-manniska-samhalle-och-miljo",
    "namn": "Teknik, människa, samhälle och miljö",
    "delar": [
     {
      "id": "teknik-ak7-hur-fungerar-internet",
      "titel": "Hur fungerar internet?",
      "mal": "Hur internet fungerar som ett tekniskt system."
     }
    ]
   }
  ]
 },
 "8": {
  "svenska": [
   {
    "id": "lasa-och-skriva",
    "namn": "Läsa och skriva",
    "delar": [
     {
      "id": "svenska-ak8-utredande-text",
      "titel": "Utredande text",
      "mal": "Skriva en text som undersöker en fråga från flera håll och drar en slutsats."
     },
     {
      "id": "svenska-ak8-meningsbyggnad",
      "titel": "Tydliga meningar",
      "mal": "Bygga tydliga meningar och använda skiljetecken rätt."
     }
    ]
   },
   {
    "id": "tala-lyssna-och-samtala",
    "namn": "Tala, lyssna och samtala",
    "delar": [
     {
      "id": "svenska-ak8-debatt",
      "titel": "Debatten",
      "mal": "Argumentera för en ståndpunkt och bemöta motargument i en debatt."
     },
     {
      "id": "svenska-ak8-leda-samtal",
      "titel": "Leda ett samtal",
      "mal": "Leda ett gruppsamtal så att alla kommer till tals och samtalet håller sig till ämnet."
     }
    ]
   },
   {
    "id": "texter",
    "namn": "Texter",
    "delar": [
     {
      "id": "svenska-ak8-tema-i-litteraturen",
      "titel": "Vad handlar det egentligen om?",
      "mal": "Hitta och diskutera temat i en berättelse."
     },
     {
      "id": "svenska-ak8-dikter",
      "titel": "Dikter",
      "mal": "Läsa en dikt och förklara hur bilder, rytm och radbrytning skapar en känsla."
     },
     {
      "id": "svenska-ak8-filmens-sprak",
      "titel": "Filmens språk",
      "mal": "Förklara hur bild, ljud och klippning berättar tillsammans med orden."
     },
     {
      "id": "svenska-ak8-argumenterande-text",
      "titel": "Argumenterande text",
      "mal": "Skriva en argumenterande text med tes, argument, motargument och avslutning."
     }
    ]
   },
   {
    "id": "sprakbruk",
    "namn": "Språkbruk",
    "delar": [
     {
      "id": "svenska-ak8-minoritetssprak",
      "titel": "Sveriges minoritetsspråk",
      "mal": "Vilka de nationella minoritetsspråken är och vilka rättigheter som finns kring dem."
     },
     {
      "id": "svenska-ak8-spraken-i-norden",
      "titel": "Språken i Norden",
      "mal": "Jämföra språken i Norden, mest svenska, norska och danska."
     },
     {
      "id": "svenska-ak8-variera-spraket",
      "titel": "Variera språket",
      "mal": "Variera ord och meningar så att texten blir levande och passar syftet."
     }
    ]
   },
   {
    "id": "informationssokning-och-kallkritik",
    "namn": "Informationssökning och källkritik",
    "delar": [
     {
      "id": "svenska-ak8-granska-en-nyhet",
      "titel": "Granska en nyhet",
      "mal": "Granska avsändare och syfte och jämföra en nyhet med andra källor."
     },
     {
      "id": "svenska-ak8-sammanstalla-kallor",
      "titel": "Flera källor i samma text",
      "mal": "Sammanställa information från flera källor och hålla isär vad som kommer varifrån."
     }
    ]
   }
  ],
  "engelska": [
   {
    "id": "kommunikationens-innehall",
    "namn": "Kommunikationens innehåll",
    "delar": [
     {
      "id": "engelska-ak8-our-planet",
      "titel": "Our planet",
      "mal": "Diskutera miljöfrågor på engelska och föreslå vad man kan göra."
     },
     {
      "id": "engelska-ak8-jobs-and-future",
      "titel": "Jobs and the future",
      "mal": "Prata om yrken, intressen och framtidsplaner på engelska."
     }
    ]
   },
   {
    "id": "lyssna-och-lasa-reception",
    "namn": "Lyssna och läsa – reception",
    "delar": [
     {
      "id": "engelska-ak8-understanding-news",
      "titel": "Understanding the news",
      "mal": "Förstå huvudinnehållet i en nyhetstext och skilja fakta från åsikt."
     },
     {
      "id": "engelska-ak8-skim-and-scan",
      "titel": "Skim and scan",
      "mal": "Skumläsa och sökläsa för att hitta information snabbt i en text."
     },
     {
      "id": "engelska-ak8-songs-and-poems",
      "titel": "Songs and poems",
      "mal": "Förstå en sång och en dikt på engelska och berätta vad de handlar om."
     },
     {
      "id": "engelska-ak8-kinds-of-english",
      "titel": "Many kinds of English",
      "mal": "Engelska kan låta och skrivas olika i olika länder och hur man förstår ord man inte känner igen."
     }
    ]
   },
   {
    "id": "tala-skriva-och-samtala-produktion-och-interaktion",
    "namn": "Tala, skriva och samtala – produktion och interaktion",
    "delar": [
     {
      "id": "engelska-ak8-formal-writing",
      "titel": "A formal email",
      "mal": "Skriva ett formellt mejl på engelska med rätt delar och rätt ton."
     },
     {
      "id": "engelska-ak8-presentation",
      "titel": "Give a presentation",
      "mal": "Planera och hålla en kort presentation på engelska med struktur och stödord."
     },
     {
      "id": "engelska-ak8-say-it-clearly",
      "titel": "Say it clearly",
      "mal": "Uttala några engelska ljud och betona rätt så att andra förstår oss."
     }
    ]
   }
  ],
  "spanska": [
   {
    "id": "kommunikationens-innehall",
    "namn": "Kommunikationens innehåll",
    "delar": [
     {
      "id": "spanska-ak8-resa-i-staden",
      "titel": "Spanska: De viaje",
      "mal": "Prata om resor och platser i en stad på spanska."
     }
    ]
   },
   {
    "id": "lyssna-och-lasa-reception",
    "namn": "Lyssna och läsa – reception",
    "delar": [
     {
      "id": "spanska-ak8-vaderrapporten",
      "titel": "Spanska: El tiempo",
      "mal": "Förstå en uppläst väderrapport på spanska."
     }
    ]
   },
   {
    "id": "tala-skriva-och-samtala-produktion-och-interaktion",
    "namn": "Tala, skriva och samtala – produktion och interaktion",
    "delar": [
     {
      "id": "spanska-ak8-handla",
      "titel": "Spanska: De compras",
      "mal": "Handla på spanska och fråga om pris och storlek."
     }
    ]
   }
  ],
  "tyska": [
   {
    "id": "kommunikationens-innehall",
    "namn": "Kommunikationens innehåll",
    "delar": [
     {
      "id": "tyska-ak8-resa-i-staden",
      "titel": "Tyska: Auf Reisen",
      "mal": "Prata om resor och platser i en stad på tyska."
     }
    ]
   },
   {
    "id": "lyssna-och-lasa-reception",
    "namn": "Lyssna och läsa – reception",
    "delar": [
     {
      "id": "tyska-ak8-vaderrapporten",
      "titel": "Tyska: Das Wetter",
      "mal": "Förstå en uppläst väderrapport på tyska."
     }
    ]
   },
   {
    "id": "tala-skriva-och-samtala-produktion-och-interaktion",
    "namn": "Tala, skriva och samtala – produktion och interaktion",
    "delar": [
     {
      "id": "tyska-ak8-handla",
      "titel": "Tyska: Einkaufen",
      "mal": "Handla på tyska och fråga om pris och storlek."
     }
    ]
   }
  ],
  "franska": [
   {
    "id": "kommunikationens-innehall",
    "namn": "Kommunikationens innehåll",
    "delar": [
     {
      "id": "franska-ak8-resa-i-staden",
      "titel": "Franska: En voyage",
      "mal": "Prata om resor och platser i en stad på franska."
     }
    ]
   },
   {
    "id": "lyssna-och-lasa-reception",
    "namn": "Lyssna och läsa – reception",
    "delar": [
     {
      "id": "franska-ak8-vaderrapporten",
      "titel": "Franska: La météo",
      "mal": "Förstå en uppläst väderrapport på franska."
     }
    ]
   },
   {
    "id": "tala-skriva-och-samtala-produktion-och-interaktion",
    "namn": "Tala, skriva och samtala – produktion och interaktion",
    "delar": [
     {
      "id": "franska-ak8-handla",
      "titel": "Franska: Faire les courses",
      "mal": "Handla på franska och fråga om pris och storlek."
     }
    ]
   }
  ],
  "matematik": [
   {
    "id": "taluppfattning-och-tals-anvandning",
    "namn": "Taluppfattning och tals användning",
    "delar": [
     {
      "id": "matematik-ak8-potenser",
      "titel": "Potenser och tiopotenser",
      "mal": "Räkna med potenser och tiopotenser."
     },
     {
      "id": "matematik-ak8-rakna-med-brak",
      "titel": "Räkna med bråk",
      "mal": "Addera, subtrahera och multiplicera bråk."
     },
     {
      "id": "matematik-ak8-dividera-brak",
      "titel": "Dividera bråk",
      "mal": "Dividera med bråk och förklara varför svaret kan bli större."
     }
    ]
   },
   {
    "id": "algebra",
    "namn": "Algebra",
    "delar": [
     {
      "id": "matematik-ak8-formler",
      "titel": "Formler i vardagen",
      "mal": "Använda och ställa upp formler."
     },
     {
      "id": "matematik-ak8-programmera-villkor",
      "titel": "Programmera med variabler och villkor",
      "mal": "Använda variabler, villkor och upprepning i ett program."
     }
    ]
   },
   {
    "id": "geometri",
    "namn": "Geometri",
    "delar": [
     {
      "id": "matematik-ak8-pythagoras",
      "titel": "Pythagoras sats",
      "mal": "Använda Pythagoras sats för att beräkna en sida i en rätvinklig triangel."
     },
     {
      "id": "matematik-ak8-volym-prisma-cylinder",
      "titel": "Volym av prisma och cylinder",
      "mal": "Beräkna volym av prismor och cylindrar."
     },
     {
      "id": "matematik-ak8-kongruens-konstruktion",
      "titel": "Kongruens och konstruktion",
      "mal": "Konstruera en triangel med linjal, passare och gradskiva och avgöra om två figurer är kongruenta."
     }
    ]
   },
   {
    "id": "sannolikhet-och-statistik",
    "namn": "Sannolikhet och statistik",
    "delar": [
     {
      "id": "matematik-ak8-diagram-som-vilseleder",
      "titel": "Diagram som vilseleder",
      "mal": "Upptäcka och förklara hur ett diagram kan vilseleda."
     },
     {
      "id": "matematik-ak8-egen-undersokning",
      "titel": "Gör en egen undersökning",
      "mal": "Planera en undersökning, välja vilka som ska svara och visa resultatet på ett rättvist sätt."
     },
     {
      "id": "matematik-ak8-kombinationer",
      "titel": "Hur många kombinationer?",
      "mal": "Räkna ut antal kombinationer systematiskt."
     }
    ]
   },
   {
    "id": "samband-och-forandring",
    "namn": "Samband och förändring",
    "delar": [
     {
      "id": "matematik-ak8-funktioner",
      "titel": "Vad är en funktion?",
      "mal": "Beskriva ett samband med tabell, graf och formel."
     },
     {
      "id": "matematik-ak8-forandringsfaktor",
      "titel": "Förändringsfaktor",
      "mal": "Använda förändringsfaktor vid procentuell förändring."
     },
     {
      "id": "matematik-ak8-harledda-enheter",
      "titel": "Fart, kilopris och andra jämförelser",
      "mal": "Räkna med enheter som km/h och kr/kg och använda dem för att jämföra."
     }
    ]
   },
   {
    "id": "problemlosning",
    "namn": "Problemlösning",
    "delar": [
     {
      "id": "matematik-ak8-granska-losning",
      "titel": "Granska en lösning",
      "mal": "Granska en lösning, hitta fel och förbättra den."
     },
     {
      "id": "matematik-ak8-ungefar-hur-manga",
      "titel": "Ungefär hur många?",
      "mal": "Uppskatta svaret på ett stort problem med rimliga antaganden."
     }
    ]
   }
  ],
  "biologi": [
   {
    "id": "natur-och-miljo",
    "namn": "Natur och miljö",
    "delar": [
     {
      "id": "biologi-ak8-evolution",
      "titel": "Evolution och naturligt urval",
      "mal": "Hur arter förändras genom naturligt urval."
     },
     {
      "id": "biologi-ak8-energin-i-ekosystemet",
      "titel": "Energin i ekosystemet",
      "mal": "Hur energi flödar genom näringskedjor och näringsvävar."
     }
    ]
   },
   {
    "id": "kropp-och-halsa",
    "namn": "Kropp och hälsa",
    "delar": [
     {
      "id": "biologi-ak8-kroppens-forsvar",
      "titel": "Kroppens försvar",
      "mal": "Hur immunförsvaret fungerar och vad som skiljer virus från bakterier."
     },
     {
      "id": "biologi-ak8-somn-stress-beroende",
      "titel": "Sömn, stress och beroende",
      "mal": "Förklara hur sömn, stress och beroendeframkallande medel påverkar kropp och hjärna, och vad som kan hjälpa."
     }
    ]
   },
   {
    "id": "systematiska-undersokningar-och-granskning-av-information",
    "namn": "Systematiska undersökningar och granskning av information",
    "delar": [
     {
      "id": "biologi-ak8-faltstudie",
      "titel": "Fältstudie",
      "mal": "Inventera arter på en yta och dra slutsatser av resultatet."
     }
    ]
   }
  ],
  "fysik": [
   {
    "id": "fysiken-i-naturen-och-samhallet",
    "namn": "Fysiken i naturen och samhället",
    "delar": [
     {
      "id": "fysik-ak8-strom-spanning",
      "titel": "Ström, spänning och resistans",
      "mal": "Vad ström, spänning och resistans är och hur vi mäter dem."
     },
     {
      "id": "fysik-ak8-elsakerhet",
      "titel": "Elsäkerhet",
      "mal": "Varför el kan vara farlig och hur säkringar och jordning skyddar oss."
     },
     {
      "id": "fysik-ak8-ljus-och-vagor",
      "titel": "Ljus och vågor",
      "mal": "Beskriva ljus och ljud som vågor och förklara reflektion och brytning."
     }
    ]
   },
   {
    "id": "systematiska-undersokningar-och-granskning-av-information",
    "namn": "Systematiska undersökningar och granskning av information",
    "delar": [
     {
      "id": "fysik-ak8-variabler",
      "titel": "Planera med variabler",
      "mal": "Planera en undersökning med beroende och oberoende variabler."
     }
    ]
   }
  ],
  "kemi": [
   {
    "id": "kemin-i-naturen-i-samhallet-och-i-manniskokroppen",
    "namn": "Kemin i naturen, i samhället och i människokroppen",
    "delar": [
     {
      "id": "kemi-ak8-massan-forsvinner-inte",
      "titel": "Massan försvinner inte",
      "mal": "Massan inte försvinner i en kemisk reaktion, eftersom atomerna finns kvar."
     },
     {
      "id": "kemi-ak8-joner-och-salter",
      "titel": "Joner och salter",
      "mal": "Förklara vad joner är och hur salter bildas."
     },
     {
      "id": "kemi-ak8-kolforeningar",
      "titel": "Kolföreningar och bränslen",
      "mal": "Beskriva några kolföreningar och vad som händer när bränslen förbränns."
     },
     {
      "id": "kemi-ak8-kolhydrater-proteiner-fetter",
      "titel": "Kolhydrater, proteiner och fetter",
      "mal": "Hur kolhydrater, proteiner och fetter är uppbyggda och vad kroppen använder dem till."
     }
    ]
   },
   {
    "id": "systematiska-undersokningar-och-granskning-av-information",
    "namn": "Systematiska undersökningar och granskning av information",
    "delar": [
     {
      "id": "kemi-ak8-planera-separation",
      "titel": "Planera en separation",
      "mal": "Planera och utvärdera en metod för att separera en blandning."
     }
    ]
   }
  ],
  "geografi": [
   {
    "id": "geografiska-forhallanden-monster-och-processer",
    "namn": "Geografiska förhållanden, mönster och processer",
    "delar": [
     {
      "id": "geografi-ak8-jordbavningar-vulkaner",
      "titel": "Jordbävningar och vulkaner",
      "mal": "Hur jordens plattor orsakar jordbävningar och vulkanutbrott och hur samhällen skyddar sig."
     },
     {
      "id": "geografi-ak8-sarbara-platser",
      "titel": "Sårbara platser",
      "mal": "Varför vissa platser är sårbara för översvämning och torka och hur riskerna kan minskas."
     }
    ]
   },
   {
    "id": "hallbar-utveckling",
    "namn": "Hållbar utveckling",
    "delar": [
     {
      "id": "geografi-ak8-handel-globalisering",
      "titel": "Handel och globalisering",
      "mal": "Hur handel knyter ihop världen och väga för- och nackdelar med globaliseringen."
     }
    ]
   },
   {
    "id": "geografins-metoder-och-verktyg",
    "namn": "Geografins metoder och verktyg",
    "delar": [
     {
      "id": "geografi-ak8-digitala-kartor",
      "titel": "Digitala kartor och GIS",
      "mal": "Använda digitala kartor och lägga information i lager för att lösa ett problem."
     }
    ]
   }
  ],
  "historia": [
   {
    "id": "imperialism-och-varldskrig-cirka-1850-1950",
    "namn": "Imperialism och världskrig, cirka 1850–1950",
    "delar": [
     {
      "id": "historia-ak8-forsta-varldskriget",
      "titel": "Första världskriget",
      "mal": "Bakomliggande och utlösande orsaker till första världskriget."
     },
     {
      "id": "historia-ak8-diktaturer-vaxer-fram",
      "titel": "Diktaturer växer fram",
      "mal": "Förklara hur totalitära ideologier fick makt under mellankrigstiden."
     }
    ]
   },
   {
    "id": "demokratisering-och-okad-globalisering-cirka-1900-till-nutid",
    "namn": "Demokratisering och ökad globalisering, cirka 1900 till nutid",
    "delar": [
     {
      "id": "historia-ak8-rostratt-for-alla",
      "titel": "Rösträtt för alla",
      "mal": "Beskriva hur demokratin infördes i Sverige och vilka som kämpade för den."
     }
    ]
   }
  ],
  "religionskunskap": [
   {
    "id": "religioner-och-andra-livsaskadningar",
    "namn": "Religioner och andra livsåskådningar",
    "delar": [
     {
      "id": "religion-ak8-buddhismen",
      "titel": "Buddhismen",
      "mal": "Centrala tankar och praktik i buddhismen."
     },
     {
      "id": "religion-ak8-inriktningar",
      "titel": "Inriktningar i kristendom, islam och judendom",
      "mal": "Beskriva några inriktningar och ge exempel på vad som är lika och olika inom samma religion."
     }
    ]
   },
   {
    "id": "religion-och-samhalle",
    "namn": "Religion och samhälle",
    "delar": [
     {
      "id": "religion-ak8-religion-och-identitet",
      "titel": "Religion och identitet",
      "mal": "Resonera om hur religion kan vara en del av identitet och variera mellan människor."
     }
    ]
   },
   {
    "id": "etik-och-livsfragor",
    "namn": "Etik och livsfrågor",
    "delar": [
     {
      "id": "religion-ak8-etiska-dilemman",
      "titel": "Etiska dilemman",
      "mal": "Jämföra olika etiska resonemang om samma dilemma."
     }
    ]
   }
  ],
  "samhallskunskap": [
   {
    "id": "rattigheter-och-rattsskipning",
    "namn": "Rättigheter och rättsskipning",
    "delar": [
     {
      "id": "samhallskunskap-ak8-fran-brott-till-dom",
      "titel": "Från brott till dom",
      "mal": "Vad rättsväsendet gör och vad som händer från brott till dom."
     }
    ]
   },
   {
    "id": "beslutsfattande-och-politiska-ideer",
    "namn": "Beslutsfattande och politiska idéer",
    "delar": [
     {
      "id": "samhallskunskap-ak8-politiska-ideer",
      "titel": "Politiska idéer",
      "mal": "Beskriva liberalism, konservatism och socialism och hur de syns i dag."
     },
     {
      "id": "samhallskunskap-ak8-demokrati-och-diktatur",
      "titel": "Demokrati och diktatur",
      "mal": "Jämföra hur länder styrs och avgöra vad som gör ett land demokratiskt."
     },
     {
      "id": "samhallskunskap-ak8-eu",
      "titel": "Sverige och EU",
      "mal": "Förklara hur EU fattar beslut och hur besluten påverkar oss i Sverige."
     }
    ]
   },
   {
    "id": "individer-och-gemenskaper",
    "namn": "Individer och gemenskaper",
    "delar": [
     {
      "id": "samhallskunskap-ak8-identitet-och-normer",
      "titel": "Identitet och normer",
      "mal": "Resonera om hur normer påverkar identitet och livsval."
     }
    ]
   }
  ],
  "teknik": [
   {
    "id": "tekniska-losningar",
    "namn": "Tekniska lösningar",
    "delar": [
     {
      "id": "teknik-ak8-lankar-och-mekanismer",
      "titel": "Länkar och mekanismer",
      "mal": "Bygga och förklara mekanismer som omvandlar rörelse."
     },
     {
      "id": "teknik-ak8-fran-ravara-till-forpackning",
      "titel": "Från skog till mjölkpaket",
      "mal": "Hur en råvara bearbetas till en färdig produkt och hur avfallet tas om hand, med mjölkpaketet som exempel."
     }
    ]
   },
   {
    "id": "arbetsmetoder-for-utveckling-av-tekniska-losningar",
    "namn": "Arbetsmetoder för utveckling av tekniska lösningar",
    "delar": [
     {
      "id": "teknik-ak8-programmera-villkor",
      "titel": "Program med villkor",
      "mal": "Programmera med villkor och upprepning för att lösa ett problem."
     },
     {
      "id": "teknik-ak8-teknisk-rapport",
      "titel": "Skriv en teknisk rapport",
      "mal": "Skriva en rapport som visar behov, lösning, test och förbättring."
     }
    ]
   },
   {
    "id": "teknik-manniska-samhalle-och-miljo",
    "namn": "Teknik, människa, samhälle och miljö",
    "delar": [
     {
      "id": "teknik-ak8-elens-vag",
      "titel": "Elens väg till uttaget",
      "mal": "Hur elen kommer från kraftverket till uttaget och jämföra olika energikällor."
     },
     {
      "id": "teknik-ak8-teknik-och-yrkesval",
      "titel": "Vem passar för teknik?",
      "mal": "Hur föreställningar om teknik kan påverka vilka tekniska lösningar människor använder och vilka yrken de väljer."
     }
    ]
   }
  ]
 },
 "9": {
  "svenska": [
   {
    "id": "lasa-och-skriva",
    "namn": "Läsa och skriva",
    "delar": [
     {
      "id": "svenska-ak9-respons-bearbetning",
      "titel": "Respons och bearbetning",
      "mal": "Ge och ta emot respons och bearbeta en text utifrån den."
     },
     {
      "id": "svenska-ak9-lasa-kritiskt",
      "titel": "Läsa kritiskt",
      "mal": "Upptäcka budskap, värderingar och perspektiv som saknas i en sakprosatext."
     }
    ]
   },
   {
    "id": "tala-lyssna-och-samtala",
    "namn": "Tala, lyssna och samtala",
    "delar": [
     {
      "id": "svenska-ak9-retorik",
      "titel": "Retorikens grepp",
      "mal": "Känna igen och använda ethos, pathos och logos och anpassa ett tal till publiken."
     },
     {
      "id": "svenska-ak9-halla-ett-tal",
      "titel": "Hålla ett tal",
      "mal": "Planera och hålla ett kort tal för en bestämd publik."
     }
    ]
   },
   {
    "id": "texter",
    "namn": "Texter",
    "delar": [
     {
      "id": "svenska-ak9-berattartekniker",
      "titel": "Berättartekniker",
      "mal": "Förklara hur tillbakablickar, parallellhandling, perspektiv och symboler påverkar läsaren."
     },
     {
      "id": "svenska-ak9-drama-och-teater",
      "titel": "Drama och teater",
      "mal": "Läsa en scen och förklara hur repliker och scenanvisningar visar vad personerna vill och känner."
     },
     {
      "id": "svenska-ak9-litteratur-forr-och-nu",
      "titel": "Litteratur förr och nu",
      "mal": "Jämföra en äldre text med en nutida och förklara hur tiden syns i texterna."
     },
     {
      "id": "svenska-ak9-forfattare-och-tid",
      "titel": "Författare och deras tid",
      "mal": "Om några betydelsefulla författare och koppla deras verk till tiden de levde i."
     }
    ]
   },
   {
    "id": "sprakbruk",
    "namn": "Språkbruk",
    "delar": [
     {
      "id": "svenska-ak9-spraket-forandras",
      "titel": "Språket förändras",
      "mal": "Ge exempel på hur svenskan har förändrats och förklara varför."
     },
     {
      "id": "svenska-ak9-sprak-och-identitet",
      "titel": "Språk och identitet",
      "mal": "Resonera om hur dialekter, sociolekter och ordval påverkar hur vi uppfattas."
     },
     {
      "id": "svenska-ak9-yttrandefrihet-pa-natet",
      "titel": "Yttrandefrihet och integritet på nätet",
      "mal": "Var gränsen går för vad man får skriva om andra på nätet."
     }
    ]
   },
   {
    "id": "informationssokning-och-kallkritik",
    "namn": "Informationssökning och källkritik",
    "delar": [
     {
      "id": "svenska-ak9-citera-referera",
      "titel": "Citera och referera",
      "mal": "Citera och referera korrekt i en utredande text."
     },
     {
      "id": "svenska-ak9-kallkritik-digitalt",
      "titel": "Källkritik i digitala miljöer",
      "mal": "Förklara hur algoritmer, AI och bildredigering påverkar vad vi ser och hur vi granskar det."
     }
    ]
   }
  ],
  "engelska": [
   {
    "id": "kommunikationens-innehall",
    "namn": "Kommunikationens innehåll",
    "delar": [
     {
      "id": "engelska-ak9-rights-and-fairness",
      "titel": "Rights and fairness",
      "mal": "Diskutera rättvisa och mänskliga rättigheter på engelska."
     },
     {
      "id": "engelska-ak9-cultures-compared",
      "titel": "Cultures and traditions",
      "mal": "Jämföra traditioner och levnadssätt i olika engelsktalande länder."
     }
    ]
   },
   {
    "id": "lyssna-och-lasa-reception",
    "namn": "Lyssna och läsa – reception",
    "delar": [
     {
      "id": "engelska-ak9-between-the-lines",
      "titel": "Reading between the lines",
      "mal": "Förstå sådant som inte sägs rakt ut i en text."
     },
     {
      "id": "engelska-ak9-follow-an-argument",
      "titel": "Following an argument",
      "mal": "Följa och sammanfatta en argumentation."
     }
    ]
   },
   {
    "id": "tala-skriva-och-samtala-produktion-och-interaktion",
    "namn": "Tala, skriva och samtala – produktion och interaktion",
    "delar": [
     {
      "id": "engelska-ak9-argumentative-writing",
      "titel": "Argumentative writing",
      "mal": "Skriva en argumenterande text på engelska med tydlig struktur."
     },
     {
      "id": "engelska-ak9-debate",
      "titel": "Debate",
      "mal": "Argumentera och bemöta andra i en debatt."
     },
     {
      "id": "engelska-ak9-find-facts-improve-text",
      "titel": "Find facts and improve your text",
      "mal": "Välja bra källor på engelska och att göra vår egen text bättre."
     }
    ]
   }
  ],
  "spanska": [
   {
    "id": "kommunikationens-innehall",
    "namn": "Kommunikationens innehåll",
    "delar": [
     {
      "id": "spanska-ak9-lander-och-kultur",
      "titel": "Spanska: El mundo hispanohablante",
      "mal": "Berätta om länder där spanska talas och jämföra dem med Sverige."
     }
    ]
   },
   {
    "id": "lyssna-och-lasa-reception",
    "namn": "Lyssna och läsa – reception",
    "delar": [
     {
      "id": "spanska-ak9-lasa-en-berattelse",
      "titel": "Spanska: Leer una historia",
      "mal": "Förstå det viktigaste i en kort berättelse på spanska."
     }
    ]
   },
   {
    "id": "tala-skriva-och-samtala-produktion-och-interaktion",
    "namn": "Tala, skriva och samtala – produktion och interaktion",
    "delar": [
     {
      "id": "spanska-ak9-min-helg",
      "titel": "Spanska: Mi fin de semana",
      "mal": "Berätta om något vi har gjort, i dåtid på spanska."
     }
    ]
   }
  ],
  "tyska": [
   {
    "id": "kommunikationens-innehall",
    "namn": "Kommunikationens innehåll",
    "delar": [
     {
      "id": "tyska-ak9-lander-och-kultur",
      "titel": "Tyska: Die deutschsprachigen Länder",
      "mal": "Berätta om länder där man talar tyska och jämföra dem med Sverige."
     }
    ]
   },
   {
    "id": "lyssna-och-lasa-reception",
    "namn": "Lyssna och läsa – reception",
    "delar": [
     {
      "id": "tyska-ak9-lasa-en-berattelse",
      "titel": "Tyska: Eine Geschichte lesen",
      "mal": "Förstå det viktigaste i en kort berättelse på tyska."
     }
    ]
   },
   {
    "id": "tala-skriva-och-samtala-produktion-och-interaktion",
    "namn": "Tala, skriva och samtala – produktion och interaktion",
    "delar": [
     {
      "id": "tyska-ak9-min-helg",
      "titel": "Tyska: Mein Wochenende",
      "mal": "Berätta om något vi har gjort, i dåtid på tyska."
     }
    ]
   }
  ],
  "franska": [
   {
    "id": "kommunikationens-innehall",
    "namn": "Kommunikationens innehåll",
    "delar": [
     {
      "id": "franska-ak9-lander-och-kultur",
      "titel": "Franska: La francophonie",
      "mal": "Berätta om länder där man talar franska och jämföra dem med Sverige."
     }
    ]
   },
   {
    "id": "lyssna-och-lasa-reception",
    "namn": "Lyssna och läsa – reception",
    "delar": [
     {
      "id": "franska-ak9-lasa-en-berattelse",
      "titel": "Franska: Lire une histoire",
      "mal": "Förstå huvudinnehållet i en kort berättelse på franska."
     }
    ]
   },
   {
    "id": "tala-skriva-och-samtala-produktion-och-interaktion",
    "namn": "Tala, skriva och samtala – produktion och interaktion",
    "delar": [
     {
      "id": "franska-ak9-min-helg",
      "titel": "Franska: Mon week-end",
      "mal": "Berätta om något vi har gjort, i dåtid på franska."
     }
    ]
   }
  ],
  "matematik": [
   {
    "id": "taluppfattning-och-tals-anvandning",
    "namn": "Taluppfattning och tals användning",
    "delar": [
     {
      "id": "matematik-ak9-grundpotensform",
      "titel": "Grundpotensform och prefix",
      "mal": "Skriva mycket stora och mycket små tal i grundpotensform och använda prefix."
     },
     {
      "id": "matematik-ak9-kvadratrotter",
      "titel": "Kvadratrötter",
      "mal": "Räkna med kvadratrötter och förklara vad ett irrationellt tal är."
     }
    ]
   },
   {
    "id": "algebra",
    "namn": "Algebra",
    "delar": [
     {
      "id": "matematik-ak9-andragradsekvationer",
      "titel": "Enkla andragradsekvationer",
      "mal": "Lösa enkla andragradsekvationer som x² = 49."
     },
     {
      "id": "matematik-ak9-visa-att-det-galler",
      "titel": "Visa att det alltid gäller",
      "mal": "Använda algebra för att visa att något gäller för alla tal."
     }
    ]
   },
   {
    "id": "geometri",
    "namn": "Geometri",
    "delar": [
     {
      "id": "matematik-ak9-likformighet",
      "titel": "Likformighet och skala",
      "mal": "Avgöra om figurer är likformiga och räkna med skala."
     },
     {
      "id": "matematik-ak9-sammansatta-figurer",
      "titel": "Sammansatta figurer",
      "mal": "Beräkna area och omkrets av sammansatta figurer."
     },
     {
      "id": "matematik-ak9-pyramid-kon-klot",
      "titel": "Pyramid, kon och klot",
      "mal": "Beräkna volym av pyramid, kon och klot och begränsningsarea av enkla kroppar."
     }
    ]
   },
   {
    "id": "sannolikhet-och-statistik",
    "namn": "Sannolikhet och statistik",
    "delar": [
     {
      "id": "matematik-ak9-spridning",
      "titel": "Spridningsmått",
      "mal": "Beskriva spridning med variationsbredd och kvartiler."
     },
     {
      "id": "matematik-ak9-simulera-slumpen",
      "titel": "Simulera slumpen",
      "mal": "Simulera ett slumpförsök och jämföra med beräknad sannolikhet."
     },
     {
      "id": "matematik-ak9-risk-och-chans",
      "titel": "Risk och chans",
      "mal": "Bedöma en risk eller chans med hjälp av statistik och förklara vad siffrorna säger."
     }
    ]
   },
   {
    "id": "samband-och-forandring",
    "namn": "Samband och förändring",
    "delar": [
     {
      "id": "matematik-ak9-rata-linjen",
      "titel": "Räta linjens ekvation",
      "mal": "Tolka och använda räta linjens ekvation y = kx + m."
     },
     {
      "id": "matematik-ak9-ranta-och-lan",
      "titel": "Ränta och lån",
      "mal": "Räkna med ränta och förklara vad ett lån kostar över tid."
     }
    ]
   },
   {
    "id": "problemlosning",
    "namn": "Problemlösning",
    "delar": [
     {
      "id": "matematik-ak9-matematisk-modell",
      "titel": "Bygga en modell",
      "mal": "Bygga en enkel matematisk modell och värdera hur väl den stämmer."
     },
     {
      "id": "matematik-ak9-valja-strategi",
      "titel": "Välj och värdera strategi",
      "mal": "Välja strategi och jämföra olika lösningar."
     }
    ]
   }
  ],
  "biologi": [
   {
    "id": "kropp-och-halsa",
    "namn": "Kropp och hälsa",
    "delar": [
     {
      "id": "biologi-ak9-gener-och-arv",
      "titel": "Gener och arv",
      "mal": "Hur egenskaper ärvs med hjälp av gener."
     },
     {
      "id": "biologi-ak9-relationer-och-samtycke",
      "titel": "Relationer, sexualitet och samtycke",
      "mal": "Resonera om relationer, sexualitet, samtycke och sexuell hälsa."
     }
    ]
   },
   {
    "id": "natur-och-miljo",
    "namn": "Natur och miljö",
    "delar": [
     {
      "id": "biologi-ak9-manniskan-och-ekosystemen",
      "titel": "Människan och ekosystemen",
      "mal": "Resonera om hur människan påverkar ekosystem och vad som kan göras."
     },
     {
      "id": "biologi-ak9-genteknik",
      "titel": "Genteknik",
      "mal": "Förklara några gentekniska metoder och väga möjligheter mot risker."
     }
    ]
   },
   {
    "id": "systematiska-undersokningar-och-granskning-av-information",
    "namn": "Systematiska undersökningar och granskning av information",
    "delar": [
     {
      "id": "biologi-ak9-granska-forskningsnyhet",
      "titel": "Granska en forskningsnyhet",
      "mal": "Granska hur en nyhet om forskning beskriver resultat och osäkerhet."
     }
    ]
   }
  ],
  "fysik": [
   {
    "id": "fysiken-i-naturen-och-samhallet",
    "namn": "Fysiken i naturen och samhället",
    "delar": [
     {
      "id": "fysik-ak9-energikallor",
      "titel": "Energikällor och klimat",
      "mal": "Jämföra energikällor och hur de påverkar klimat och miljö."
     },
     {
      "id": "fysik-ak9-el-och-magnetism",
      "titel": "El och magnetism",
      "mal": "Hur ström ger magnetism och hur rörelse kan ge ström, i till exempel motorn och generatorn."
     },
     {
      "id": "fysik-ak9-atomer-och-stralning",
      "titel": "Atomer och strålning",
      "mal": "Beskriva atomens byggnad och olika slags strålning."
     },
     {
      "id": "fysik-ak9-universum",
      "titel": "Universum och världsbilder",
      "mal": "Beskriva universum och hur världsbilden har förändrats."
     }
    ]
   },
   {
    "id": "systematiska-undersokningar-och-granskning-av-information",
    "namn": "Systematiska undersökningar och granskning av information",
    "delar": [
     {
      "id": "fysik-ak9-modeller",
      "titel": "Modeller och deras gränser",
      "mal": "Förklara vad en modell i fysik är och var den slutar fungera."
     }
    ]
   }
  ],
  "kemi": [
   {
    "id": "kemin-i-naturen-i-samhallet-och-i-manniskokroppen",
    "namn": "Kemin i naturen, i samhället och i människokroppen",
    "delar": [
     {
      "id": "kemi-ak9-reaktionsformler",
      "titel": "Reaktionsformler",
      "mal": "Läsa, skriva och balansera enkla reaktionsformler."
     },
     {
      "id": "kemi-ak9-kolets-kretslopp-klimat",
      "titel": "Kolets kretslopp och klimatet",
      "mal": "Förklara hur förbränning påverkar kolets kretslopp och klimatet."
     },
     {
      "id": "kemi-ak9-material-atervinning",
      "titel": "Material och återvinning",
      "mal": "Jämföra material och resonera om återvinning."
     }
    ]
   },
   {
    "id": "systematiska-undersokningar-och-granskning-av-information",
    "namn": "Systematiska undersökningar och granskning av information",
    "delar": [
     {
      "id": "kemi-ak9-kemikaliefritt",
      "titel": "”Fritt från kemikalier”?",
      "mal": "Granska reklam och påståenden om kemikalier och naturligt."
     }
    ]
   }
  ],
  "geografi": [
   {
    "id": "geografiska-forhallanden-monster-och-processer",
    "namn": "Geografiska förhållanden, mönster och processer",
    "delar": [
     {
      "id": "geografi-ak9-migration-urbanisering",
      "titel": "Migration och urbanisering",
      "mal": "Förklara orsaker till och följder av migration och urbanisering."
     }
    ]
   },
   {
    "id": "hallbar-utveckling",
    "namn": "Hållbar utveckling",
    "delar": [
     {
      "id": "geografi-ak9-klimatforandringar",
      "titel": "Klimatförändringar",
      "mal": "Orsaker till och följder av klimatförändringar och värdera olika lösningar."
     },
     {
      "id": "geografi-ak9-levnadsvillkor",
      "titel": "Levnadsvillkor i världen",
      "mal": "Jämföra levnadsvillkor med hjälp av statistik och förklara samband med utbildning, jämställdhet och resurser."
     }
    ]
   },
   {
    "id": "geografins-metoder-och-verktyg",
    "namn": "Geografins metoder och verktyg",
    "delar": [
     {
      "id": "geografi-ak9-geografisk-undersokning",
      "titel": "Gör en geografisk undersökning",
      "mal": "Planera och genomföra en enkel geografisk undersökning med kartor och statistik."
     }
    ]
   }
  ],
  "historia": [
   {
    "id": "imperialism-och-varldskrig-cirka-1850-1950",
    "namn": "Imperialism och världskrig, cirka 1850–1950",
    "delar": [
     {
      "id": "historia-ak9-andra-varldskriget-forintelsen",
      "titel": "Andra världskriget och Förintelsen",
      "mal": "Hur Förintelsen kunde ske steg för steg och vilka val människor gjorde."
     }
    ]
   },
   {
    "id": "demokratisering-och-okad-globalisering-cirka-1900-till-nutid",
    "namn": "Demokratisering och ökad globalisering, cirka 1900 till nutid",
    "delar": [
     {
      "id": "historia-ak9-kalla-kriget",
      "titel": "Kalla kriget",
      "mal": "Beskriva kalla kriget och hur det påverkade världen."
     },
     {
      "id": "historia-ak9-historiebruk",
      "titel": "Hur används historia?",
      "mal": "Ge exempel på hur historia används i dag och varför."
     }
    ]
   }
  ],
  "religionskunskap": [
   {
    "id": "religioner-och-andra-livsaskadningar",
    "namn": "Religioner och andra livsåskådningar",
    "delar": [
     {
      "id": "religion-ak9-sekulara-livsaskadningar",
      "titel": "Sekulära livsåskådningar",
      "mal": "Om sekulär humanism och andra icke-religiösa livsåskådningar."
     }
    ]
   },
   {
    "id": "religion-och-samhalle",
    "namn": "Religion och samhälle",
    "delar": [
     {
      "id": "religion-ak9-religionsfrihet",
      "titel": "Religionsfrihet och religionskritik",
      "mal": "Förklara religionsfrihet och resonera om religionskritik."
     },
     {
      "id": "religion-ak9-fran-enhetskyrka",
      "titel": "Från en kyrka till många",
      "mal": "Hur Sverige gick från en enda tillåten kyrka till många religioner och livsåskådningar."
     }
    ]
   },
   {
    "id": "etik-och-livsfragor",
    "namn": "Etik och livsfrågor",
    "delar": [
     {
      "id": "religion-ak9-livet-och-doden",
      "titel": "Livet och döden",
      "mal": "Beskriva hur religioner och livsåskådningar ser på liv och död."
     }
    ]
   }
  ],
  "samhallskunskap": [
   {
    "id": "individer-och-gemenskaper",
    "namn": "Individer och gemenskaper",
    "delar": [
     {
      "id": "samhallskunskap-ak9-migration-integration",
      "titel": "Migration, integration och segregation",
      "mal": "Förklara migration, integration och segregation och resonera om orsaker, följder och olika åsikter."
     }
    ]
   },
   {
    "id": "rattigheter-och-rattsskipning",
    "namn": "Rättigheter och rättsskipning",
    "delar": [
     {
      "id": "samhallskunskap-ak9-manskliga-rattigheter",
      "titel": "Mänskliga rättigheter i världen",
      "mal": "Förklara mänskliga rättigheter och hur de kränks och skyddas."
     }
    ]
   },
   {
    "id": "samhallsresurser-och-fordelning",
    "namn": "Samhällsresurser och fördelning",
    "delar": [
     {
      "id": "samhallskunskap-ak9-samhallsekonomi",
      "titel": "Samhällsekonomins kretslopp",
      "mal": "Hur hushåll, företag, banker och staten hänger ihop i samhällsekonomin."
     },
     {
      "id": "samhallskunskap-ak9-arbetsliv",
      "titel": "Arbetsliv och rättigheter på jobbet",
      "mal": "Förklara vad som gäller på ett jobb och hur löner och villkor bestäms."
     }
    ]
   },
   {
    "id": "granskning-av-samhallsfragor",
    "namn": "Granskning av samhällsfrågor",
    "delar": [
     {
      "id": "samhallskunskap-ak9-granska-samhallsfraga",
      "titel": "Granska en samhällsfråga",
      "mal": "Undersöka en samhällsfråga ur flera perspektiv och ta ställning med argument."
     }
    ]
   }
  ],
  "teknik": [
   {
    "id": "tekniska-losningar",
    "namn": "Tekniska lösningar",
    "delar": [
     {
      "id": "teknik-ak9-transportsystem",
      "titel": "Transportsystem",
      "mal": "Analysera ett transportsystem och dess delar."
     }
    ]
   },
   {
    "id": "arbetsmetoder-for-utveckling-av-tekniska-losningar",
    "namn": "Arbetsmetoder för utveckling av tekniska lösningar",
    "delar": [
     {
      "id": "teknik-ak9-utveckla-en-produkt",
      "titel": "Utveckla en produkt",
      "mal": "Genomföra ett teknikutvecklingsarbete och värdera resultatet."
     },
     {
      "id": "teknik-ak9-planera-kollektivtrafik",
      "titel": "Planera en busslinje",
      "mal": "Teknikutvecklingsarbetets faser och hur de samverkar när man planerar kollektivtrafik."
     }
    ]
   },
   {
    "id": "teknik-manniska-samhalle-och-miljo",
    "namn": "Teknik, människa, samhälle och miljö",
    "delar": [
     {
      "id": "teknik-ak9-ai-och-overvakning",
      "titel": "AI, data och övervakning",
      "mal": "Hur AI lär sig av data och resonera om möjligheter och risker med AI och övervakning."
     },
     {
      "id": "teknik-ak9-teknik-och-vetenskap",
      "titel": "Teknik och vetenskap",
      "mal": "Hur tekniken har gjort vetenskapliga upptäckter möjliga och hur vetenskapen har gjort tekniska innovationer möjliga."
     },
     {
      "id": "teknik-ak9-satelliter-navigering",
      "titel": "Satelliter och navigering",
      "mal": "Hur satellitnavigering fungerar och vilka fördelar, risker och begränsningar den har."
     }
    ]
   }
  ]
 }
};
