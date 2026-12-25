/* ==========================================================
   ELEVGUIDEN – VILKET INNEHÅLL SOM FINNS
   En innehållsfil per ämne och årskurs: innehall/<ämne>-ak<årskurs>.js.
   Här står vilka områden varje fil innehåller. Områden som inte står här
   visas gråa med "Kommer snart". Kontrollskriptet ser till att listan
   stämmer med filerna. Skrivs av: node scripts/sla-ihop.mjs
   ========================================================== */
const INNEHALLSFILER = {
  '4-biologi': ['natur-och-miljo', 'kropp-och-halsa', 'systematiska-undersokningar-och-granskning-av-information'],
  '4-engelska': ['kommunikationens-innehall', 'lyssna-och-lasa-reception', 'tala-skriva-och-samtala-produktion-och-interaktion', 'ord-och-sprakregler'],
  '4-fysik': ['fysiken-i-naturen-och-samhallet', 'systematiska-undersokningar-och-granskning-av-information'],
  '4-geografi': ['geografins-metoder-och-verktyg', 'geografiska-forhallanden-monster-och-processer', 'hallbar-utveckling'],
  '4-historia': ['kulturmoten-och-statsbildning-i-norden-cirka-800-1500'],
  '4-kemi': ['kemin-i-naturen-i-samhallet-och-i-manniskokroppen', 'systematiska-undersokningar-och-granskning-av-information'],
  '4-matematik': ['taluppfattning-och-tals-anvandning', 'algebra', 'geometri', 'sannolikhet-och-statistik', 'samband-och-forandring', 'problemlosning'],
  '4-religionskunskap': ['religioner-och-andra-livsaskadningar', 'religion-och-samhalle', 'etik-och-livsfragor'],
  '4-samhallskunskap': ['individer-och-gemenskaper', 'samhallsresurser-och-fordelning', 'granskning-av-samhallsfragor'],
  '4-svenska': ['lasa-och-skriva', 'tala-lyssna-och-samtala', 'texter', 'sprakbruk', 'informationssokning-och-kallkritik', 'ord-och-sprakregler'],
  '5-biologi': ['natur-och-miljo', 'kropp-och-halsa', 'systematiska-undersokningar-och-granskning-av-information'],
  '5-engelska': ['kommunikationens-innehall', 'lyssna-och-lasa-reception', 'tala-skriva-och-samtala-produktion-och-interaktion', 'ord-och-sprakregler'],
  '5-fysik': ['fysiken-i-naturen-och-samhallet', 'systematiska-undersokningar-och-granskning-av-information'],
  '5-geografi': ['geografiska-forhallanden-monster-och-processer', 'geografins-metoder-och-verktyg', 'hallbar-utveckling'],
  '5-historia': ['maktforhallanden-och-levnadsvillkor-i-norden-cirka-1500-1800'],
  '5-kemi': ['kemin-i-naturen-i-samhallet-och-i-manniskokroppen', 'systematiska-undersokningar-och-granskning-av-information'],
  '5-matematik': ['taluppfattning-och-tals-anvandning', 'algebra', 'geometri', 'sannolikhet-och-statistik', 'samband-och-forandring', 'problemlosning'],
  '5-religionskunskap': ['religioner-och-andra-livsaskadningar', 'religion-och-samhalle', 'etik-och-livsfragor'],
  '5-samhallskunskap': ['beslutsfattande-och-politiska-ideer', 'rattigheter-och-rattsskipning', 'information-och-kommunikation'],
  '5-svenska': ['lasa-och-skriva', 'tala-lyssna-och-samtala', 'texter', 'sprakbruk', 'informationssokning-och-kallkritik', 'ord-och-sprakregler'],
  '6-biologi': ['natur-och-miljo', 'kropp-och-halsa', 'systematiska-undersokningar-och-granskning-av-information'],
  '6-engelska': ['kommunikationens-innehall', 'lyssna-och-lasa-reception', 'tala-skriva-och-samtala-produktion-och-interaktion', 'ord-och-sprakregler'],
  '6-fysik': ['fysiken-i-naturen-och-samhallet', 'systematiska-undersokningar-och-granskning-av-information'],
  '6-kemi': ['kemin-i-naturen-i-samhallet-och-i-manniskokroppen', 'systematiska-undersokningar-och-granskning-av-information'],
  '6-matematik': ['taluppfattning-och-tals-anvandning', 'algebra', 'geometri', 'sannolikhet-och-statistik', 'samband-och-forandring', 'problemlosning'],
  '6-svenska': ['lasa-och-skriva', 'tala-lyssna-och-samtala', 'texter', 'sprakbruk', 'informationssokning-och-kallkritik', 'ord-och-sprakregler'],
  '7-biologi': ['kropp-och-halsa', 'natur-och-miljo', 'systematiska-undersokningar-och-granskning-av-information'],
  '7-engelska': ['kommunikationens-innehall', 'lyssna-och-lasa-reception', 'tala-skriva-och-samtala-produktion-och-interaktion', 'ord-och-sprakregler'],
  '7-fysik': ['fysiken-i-naturen-och-samhallet', 'systematiska-undersokningar-och-granskning-av-information'],
  '7-kemi': ['kemin-i-naturen-i-samhallet-och-i-manniskokroppen', 'systematiska-undersokningar-och-granskning-av-information'],
  '7-matematik': ['taluppfattning-och-tals-anvandning', 'algebra', 'geometri', 'sannolikhet-och-statistik', 'samband-och-forandring', 'problemlosning'],
  '7-svenska': ['lasa-och-skriva', 'tala-lyssna-och-samtala', 'texter', 'sprakbruk', 'informationssokning-och-kallkritik', 'ord-och-sprakregler'],
  '8-biologi': ['natur-och-miljo', 'kropp-och-halsa', 'systematiska-undersokningar-och-granskning-av-information'],
  '8-engelska': ['kommunikationens-innehall', 'lyssna-och-lasa-reception', 'tala-skriva-och-samtala-produktion-och-interaktion', 'ord-och-sprakregler'],
  '8-fysik': ['fysiken-i-naturen-och-samhallet', 'systematiska-undersokningar-och-granskning-av-information'],
  '8-kemi': ['kemin-i-naturen-i-samhallet-och-i-manniskokroppen', 'systematiska-undersokningar-och-granskning-av-information'],
  '8-matematik': ['taluppfattning-och-tals-anvandning', 'algebra', 'geometri', 'sannolikhet-och-statistik', 'samband-och-forandring', 'problemlosning'],
  '8-svenska': ['lasa-och-skriva', 'tala-lyssna-och-samtala', 'texter', 'sprakbruk', 'informationssokning-och-kallkritik', 'ord-och-sprakregler'],
  '9-biologi': ['kropp-och-halsa', 'natur-och-miljo', 'systematiska-undersokningar-och-granskning-av-information'],
  '9-engelska': ['kommunikationens-innehall', 'lyssna-och-lasa-reception', 'tala-skriva-och-samtala-produktion-och-interaktion', 'ord-och-sprakregler'],
  '9-fysik': ['fysiken-i-naturen-och-samhallet', 'systematiska-undersokningar-och-granskning-av-information'],
  '9-kemi': ['kemin-i-naturen-i-samhallet-och-i-manniskokroppen', 'systematiska-undersokningar-och-granskning-av-information'],
  '9-matematik': ['taluppfattning-och-tals-anvandning', 'algebra', 'geometri', 'sannolikhet-och-statistik', 'samband-och-forandring', 'problemlosning'],
  '9-svenska': ['lasa-och-skriva', 'tala-lyssna-och-samtala', 'texter', 'sprakbruk', 'informationssokning-och-kallkritik', 'ord-och-sprakregler']
};
