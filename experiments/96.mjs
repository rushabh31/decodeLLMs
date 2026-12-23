export default {
  heading: "Which pages does a score of three keep?",
  text: "FineWeb-Edu is the part of FineWeb selected for educational content. Each of five invented pages has a score for how much it teaches. Start by keeping scores of 3 and up. Count the small pieces of text, or tokens, you keep. Raise the minimum score to 4. Which page disappears?",
  figure: {
    label: "Minimum score",
    alt: "Rows show five educational labels, filtered document titles and the total retained text in tokens.",
    note: "FineWeb-Edu uses a threshold of three. These scores and page sizes are invented.",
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
      return `Score ≥ ${v} keeps ${remaining.length} ${remaining.length===1 ? 'document' : 'documents'} and ${remaining.reduce((a, b) => a + b, 0)} of 940 tokens.`
    }
  },
  after: "At 3 you keep a checklist, a repair guide and a manual. Their lengths add up to 80 + 240 + 300 = 620 pieces of text. At 4 the checklist goes, leaving 540 pieces. You lose its instructions too."
}
