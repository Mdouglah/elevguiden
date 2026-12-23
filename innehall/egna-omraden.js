/* ==========================================================
   ELEVGUIDEN – EGNA OMRÅDEN (finns inte i Lektionsguiden)
   Innehåll från den gamla Elevguiden som ingen lektion täcker.
   Laddas direkt efter struktur.js och läggs sist i ämnet.
   Den här filen ändras för hand. struktur.js skrivs om av bygg-struktur.mjs,
   men det som står här ligger kvar. Får Lektionsguiden en lektion om samma sak:
   ta bort delen här och flytta innehållet till lektionens område.
   ========================================================== */
const EGNA_OMRADEN = {
  '7': {
    svenska: { id:'ord-och-sprakregler', namn:'Ord och språkregler', delar:[
      { id:'svenska-ak7-ordklasser', titel:'Ordklasser', mal:'Känna igen ordklasser och använda dem för att beskriva språket.' },
      { id:'svenska-ak7-ord-och-uttryck', titel:'Synonymer och uttryck', mal:'Välja ord som passar och förstå vanliga uttryck.' },
      { id:'svenska-ak7-stavning', titel:'Stavning med sj, tj och j', mal:'Stava vanliga ord med sj-ljud, tj-ljud och j-ljud.' }
    ]},
    engelska: { id:'ord-och-sprakregler', namn:'Ord och språkregler', delar:[
      { id:'engelska-ak7-everyday-words', titel:'Everyday words', mal:'Använda engelska ord om skola, mat, känslor och hem.' },
      { id:'engelska-ak7-false-friends', titel:'False friends', mal:'Känna igen engelska ord som liknar svenska men betyder något annat.' }
    ]}
  },
  '8': {
    svenska: { id:'ord-och-sprakregler', namn:'Ord och språkregler', delar:[
      { id:'svenska-ak8-satsdelar', titel:'Satsdelar', mal:'Hitta predikat, subjekt, objekt och adverbial i en mening.' },
      { id:'svenska-ak8-skiljetecken', titel:'Komma, kolon och repliker', mal:'Använda skiljetecken så att texten blir tydlig att läsa.' }
    ]},
    engelska: { id:'ord-och-sprakregler', namn:'Ord och språkregler', delar:[
      { id:'engelska-ak8-everyday-phrases', titel:'Everyday phrases', mal:'Välja fraser som passar i vanliga situationer.' },
      { id:'engelska-ak8-expressions', titel:'English expressions', mal:'Förstå vanliga engelska uttryck av sammanhanget.' }
    ]}
  },
  '9': {
    svenska: { id:'ord-och-sprakregler', namn:'Ord och språkregler', delar:[
      { id:'svenska-ak9-pronomen', titel:'De, dem, sin och hans', mal:'Välja rätt form av pronomen så att det syns vem som menas.' },
      { id:'svenska-ak9-sprakfallor', titel:'Ord som ofta blandas ihop', mal:'Skilja på ord som var och vart, innan och före, än och ännu.' }
    ]},
    engelska: { id:'ord-och-sprakregler', namn:'Ord och språkregler', delar:[
      { id:'engelska-ak9-if-sentences', titel:'If sentences', mal:'Skriva if-satser om fakta och om det som kan hända.' },
      { id:'engelska-ak9-british-american', titel:'British and American English', mal:'Känna igen vanliga skillnader i ord och stavning.' }
    ]}
  }
};
for (const ak of Object.keys(EGNA_OMRADEN)) for (const amne of Object.keys(EGNA_OMRADEN[ak]))
  STRUKTUR[ak][amne].push({ ...EGNA_OMRADEN[ak][amne], egen:true });
