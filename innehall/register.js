/* ==========================================================
   ELEVGUIDEN – VILKET INNEHÅLL SOM FINNS
   En innehållsfil per ämne och årskurs: innehall/<ämne>-ak<årskurs>.js.
   Här står vilka områden varje fil innehåller. Områden som inte står här
   visas gråa med "Kommer snart". Kontrollskriptet ser till att listan
   stämmer med filerna. Skrivs av: node scripts/sla-ihop.mjs
   ========================================================== */
const INNEHALLSFILER = {
  '4-matematik': ['taluppfattning-och-tals-anvandning', 'algebra', 'geometri', 'sannolikhet-och-statistik', 'samband-och-forandring', 'problemlosning'],
  '5-matematik': ['taluppfattning-och-tals-anvandning', 'algebra', 'geometri', 'sannolikhet-och-statistik', 'samband-och-forandring', 'problemlosning'],
  '6-matematik': ['taluppfattning-och-tals-anvandning', 'algebra', 'geometri', 'sannolikhet-och-statistik', 'samband-och-forandring', 'problemlosning'],
  '7-engelska': ['kommunikationens-innehall', 'lyssna-och-lasa-reception', 'tala-skriva-och-samtala-produktion-och-interaktion'],
  '7-matematik': ['taluppfattning-och-tals-anvandning', 'algebra', 'geometri', 'sannolikhet-och-statistik', 'samband-och-forandring', 'problemlosning'],
  '7-svenska': ['lasa-och-skriva', 'tala-lyssna-och-samtala', 'texter', 'sprakbruk', 'informationssokning-och-kallkritik'],
  '8-engelska': ['kommunikationens-innehall', 'lyssna-och-lasa-reception', 'tala-skriva-och-samtala-produktion-och-interaktion'],
  '8-matematik': ['taluppfattning-och-tals-anvandning', 'algebra', 'geometri', 'sannolikhet-och-statistik', 'samband-och-forandring', 'problemlosning'],
  '8-svenska': ['lasa-och-skriva', 'tala-lyssna-och-samtala', 'texter', 'sprakbruk', 'informationssokning-och-kallkritik'],
  '9-engelska': ['kommunikationens-innehall', 'lyssna-och-lasa-reception', 'tala-skriva-och-samtala-produktion-och-interaktion'],
  '9-matematik': ['taluppfattning-och-tals-anvandning', 'algebra', 'geometri', 'sannolikhet-och-statistik', 'samband-och-forandring', 'problemlosning'],
  '9-svenska': ['lasa-och-skriva', 'tala-lyssna-och-samtala', 'texter', 'sprakbruk', 'informationssokning-och-kallkritik']
};
