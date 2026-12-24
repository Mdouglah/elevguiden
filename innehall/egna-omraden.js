/* ==========================================================
   ELEVGUIDEN – EGNA OMRÅDEN (finns inte i Lektionsguiden)
   Innehåll från den gamla Elevguiden (åk 7–9) och ur kursplanen (åk 4–6) som ingen lektion täcker.
   Laddas direkt efter struktur.js och läggs sist i ämnet.
   Den här filen ändras för hand. struktur.js skrivs om av bygg-struktur.mjs,
   men det som står här ligger kvar. Får Lektionsguiden en lektion om samma sak:
   ta bort delen här och flytta innehållet till lektionens område.
   ========================================================== */
const EGNA_OMRADEN = {
  '4': {
    engelska: { id:'ord-och-sprakregler', namn:'Ord och språkregler', delar:[
      { id:'engelska-ak4-words-numbers', titel:'Numbers, colours and family', mal:'Förstå och skriva vanliga engelska ord för siffror, färger och familj.' },
      { id:'engelska-ak4-am-is-are', titel:'Am, is, are', mal:'Välja rätt form av verbet be när du berättar om dig själv och andra.' }
    ]},
    svenska: { id:'ord-och-sprakregler', namn:'Ord och språkregler', delar:[
      { id:'svenska-ak4-dubbelteckning', titel:'Dubbelteckning', mal:'Höra skillnad på lång och kort vokal och veta när konsonanten ska skrivas dubbelt.' },
      { id:'svenska-ak4-stor-bokstav-punkt', titel:'Stor bokstav, punkt och frågetecken', mal:'Dela in en text i meningar med stor bokstav, punkt, frågetecken och utropstecken.' }
    ]}
  },
  '5': {
    engelska: { id:'ord-och-sprakregler', namn:'Ord och språkregler', delar:[
      { id:'engelska-ak5-one-many', titel:'One cat, two cats', mal:'Skriva ord i plural och välja mellan a och an.' },
      { id:'engelska-ak5-he-plays', titel:'He plays, she plays', mal:'Veta när verbet ska ha -s i presens.' }
    ]},
    svenska: { id:'ord-och-sprakregler', namn:'Ord och språkregler', delar:[
      { id:'svenska-ak5-huvudsats-bisats', titel:'Huvudsats och bisats', mal:'Känna igen huvudsatser och bisatser och binda ihop dem till tydliga meningar.' },
      { id:'svenska-ak5-ord-som-andrar-form', titel:'Ord som ändrar form', mal:'Böja substantiv, verb och adjektiv så att de passar i meningen.' }
    ]}
  },
  '6': {
    engelska: { id:'ord-och-sprakregler', namn:'Ord och språkregler', delar:[
      { id:'engelska-ak6-yesterday', titel:'Yesterday', mal:'Skriva verb i dåtid, både med -ed och med egen form.' },
      { id:'engelska-ak6-do-does-did', titel:'Do, does, did', mal:'Ställa frågor och säga att något inte är så, i nutid och dåtid.' }
    ]},
    svenska: { id:'ord-och-sprakregler', namn:'Ord och språkregler', delar:[
      { id:'svenska-ak6-sla-upp-stava-ratt', titel:'Slå upp och stava rätt', mal:'Använda en ordbok för att ta reda på hur ord stavas, böjs och används.' },
      { id:'svenska-ak6-sprak-sverige-norden', titel:'Språk i Sverige och Norden', mal:'Känna till språken i Norden, de nationella minoritetsspråken och några svenska dialekter.' }
    ]}
  },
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
