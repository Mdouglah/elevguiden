/* ==========================================================
   ELEVGUIDEN – LIVET I SKOLAN (gemensamt för livstemana)
   Själva temana ligger i livsteman-ak4-6.js och livsteman-ak7-9.js.
   Ett tema: { id, title, badge, lead, facts, ord, quiz, scenarios, exercise }
     facts:     { h, p } eller { h, steps:[…] } eller { h, list:[[vem, vad], …] }
     ord:       { nyckel: förklaring } – skrivs [[nyckel]] eller [[visat ord|nyckel]] i facts
     quiz:      { p, opts:[rätt, fel, fel], fel:[[fel, ledande fråga], …], why }
     scenarios: { s, c:[[val, good, svar], …] }
       good: true  -> ”Det här brukar fungera bra”
       good: false -> ”Tänk ett varv till”
   Situationerna har inga poäng. Elevens val och texter sparas aldrig.
   Stjärnorna visar bara hur långt eleven har kommit.
   ========================================================== */
const LIVSTEMAN = {};
const STADER = [['4-6', 'Årskurs 4–6'], ['7-9', 'Årskurs 7–9']];
const HELP = {
  '4-6':[
    ['På skolan','Prata med kuratorn på din skola, din lärare eller skolsköterskan. Du kan också be en vuxen som du litar på att följa med dig.'],
    ['BRIS','Ring 116 111 eller chatta på bris.se. BRIS är till för alla under 18 år. Det är gratis, och du behöver inte säga vad du heter.'],
    ['Vid fara','Ring 112 om det är bråttom och någon är i fara.']
  ],
  '7-9':[
    ['På skolan','Kontakta kuratorn på din skola. Kuratorn finns där för att lyssna och hjälpa dig, både med det som händer i skolan och med annat. Du kan också prata med din mentor eller skolsköterskan.'],
    ['BRIS','Ring 116 111 eller chatta på bris.se. BRIS är till för alla under 18 år. Det är gratis, och du behöver inte säga vem du är.'],
    ['Vid fara','Ring 112.']
  ]
};
/* Pluggplanen: ett kort pass per dag fram till provet */
function makePlan(n){
  const days = [];
  const m = Math.max(0, n - 2), parts = Math.max(1, Math.ceil(m / 2));
  for (let j = 0; j < m; j++) {
    days.push(j % 2 === 0
      ? (parts === 1 ? 'Läs igenom området och skriv en kort sammanfattning med egna ord.' : `Läs del ${j/2 + 1} av ${parts} och skriv en kort sammanfattning med egna ord.`)
      : (parts === 1 ? 'Testa dig själv: stäng boken, skriv ner det du minns och kolla sedan vad du missade.' : `Testa dig själv på del ${(j+1)/2}: stäng boken, skriv ner det du minns och kolla sedan vad du missade.`));
  }
  if (n >= 2) days.push(n === 2 ? 'Gå igenom hela området och testa dig själv: förklara, skriv ner eller gör uppgifter.' : 'Testa dig själv på allt: förklara högt, skriv ner det du minns eller gör gamla uppgifter.');
  days.push('Repetera en kort stund det du fortfarande är osäker på. Lägg dig i tid.');
  return days;
}
