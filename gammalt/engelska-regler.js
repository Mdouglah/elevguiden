/* Flyttad från index.html i omgång 1 (används när engelskan görs om i omgång 11–13). */
/* ==========================================================
   ENGELSKA: GEMENSAMMA REGLER (används i åk 8 och 9)
   ========================================================== */
const EN_RULE = {
  cont:'Det händer just nu. Då använder du am, is eller are + verbet med -ing.',
  simple:'Det är en vana eller något som alltid gäller. Då använder du present simple. Med he, she och it får verbet -s.',
  perf:'Det har hänt fram till nu, och det sägs inte exakt när. Då använder du have eller has + verbets tredje form.',
  past:'Det sägs exakt när det hände, och det är avslutat. Då använder du past simple.',
  part:'Efter have eller has kommer verbets tredje form, till exempel seen, eaten eller written.',
  comp_short:'Korta adjektiv får -er när du jämför två saker och -est när något är mest av alla. Ibland dubbleras sista bokstaven: big, bigger.',
  comp_long:'Långa adjektiv får more och most framför sig, till exempel more interesting och most famous.',
  comp_irr:'Good och bad är oregelbundna: good, better, best och bad, worse, worst.',
  cond0:'Om något alltid gäller, som ett faktum, står båda delarna i presens.',
  cond1:'Om något är troligt: presens i if-satsen och will i den andra delen. Det står aldrig will direkt efter if.',
  cond2:'Om något är tänkt eller osannolikt: preteritum i if-satsen och would i den andra delen.',
  pass:'Passiv form bildas med en form av be + verbets tredje form. Tiden syns på be: is, was eller will be.'
};
function enQ(s, ans, w1, w2, h1, type){
  return choiceQ({ instr:'Välj rätt form.', prompt:s, lang:'en', options:[ans,w1,w2], answer:ans,
    hints:[h1, EN_RULE[type]], solution:fill(s, ans), diagnose: () => EN_RULE[type] });
}
const enSig = (sig, type) => type === 'part'
  ? `Titta på ordet ”${sig}” före luckan. Vilken form av verbet kommer efter det?`
  : `Titta på ”${sig}”. Säger det att något händer just nu, brukar hända, har hänt fram till nu eller hände vid en viss tidpunkt?`;
