export default {
  heading: "Change the educational cutoff",
  text: "Five invented bicycle pages carry educational scores and different token counts. Change the minimum passing score to see which text enters the teaching corpus.\nStart with all five bike pages in view. Before raising the cutoff from two to three, predict which title disappears and how many tokens that removes. The strips mark token counts rather than equal pieces per page. The small checklist costs less than the long repair guide. Raise the cutoff once more and compare both how many pages remain and which kinds of explanation still survive.",
  figure: {
    label: "Minimum score",
    alt: "The retained document strips disappear one by one and the corpus width shrinks.",
    note: "The paper’s chosen FineWeb-Edu threshold is three. The five documents here are invented.",
    min: 1, max: 5, step: 1, value: 3, h: 248,
    draw(v, PI) {
const docs = [
        ['Gear shop', 1, 180],
        ['Forum chat', 2, 140],
        ['Tool checklist', 3, 80],
        ['Repair guide', 4, 240],
        ['Training manual', 5, 300],
      ]
      let svg = PI.text(26, 28, 'Document', 23, '#202238', 650, 'start') + PI.text(268, 28, 'Score', 23) + PI.text(481, 28, 'Retained tokens', 23)
      docs.forEach(([name, score, tokens], i) => {
        const y = 61 + i * 38
        svg += PI.text(26, y + 8, name, 22, '#202238', 600, 'start')
        svg += PI.text(268, y + 8, score, 22)
        svg += PI.rect(344, y - 13, tokens * 0.8, 25, '#efedf4', 5)
        if (score >= v) svg += PI.rect(344, y - 13, tokens * 0.8, 25, '#987fe4', 5)
      })
      return svg
    },
    readout(v) {
const remaining = [180, 140, 80, 240, 300].slice(v - 1)
      return `Score ≥ ${v} keeps ${remaining.length} documents and ${remaining.reduce((a, b) => a + b, 0)} of 940 tokens.`
    }
  },
  after: "Thresholds remove entire documents. A stricter rule can remove many tokens at once or preferentially keep one style of writing, even when every score is internally consistent.\nAt threshold three the checklist, repair guide, and training manual stay. Their token counts sum to 80 + 240 + 300 = 620. Threshold four removes one document and 80 tokens. Earlier removing a forum transcript can change linguistic coverage much more than that token subtotal suggests. The values illustrate selection, without predicting the actual topic shares of FineWeb-Edu."
}
