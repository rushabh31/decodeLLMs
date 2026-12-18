export default {
  heading: "Try a wider search beam",
  text: "Three invented first moves get scores of .90, .70, and .40. Their final completions are worth .20, .95, and .55. Keep one, two, or three first moves before expanding.\nBefore choosing a width, predict which move will lead to the best completed route. The left column supplies scores from before the full route is known. The right column is what you learn after you expand it. At width one you see the result for .90 alone. Move to width two and track whether the added candidate merely increases work or actually changes your best result.",
  figure: {
    label: "First moves kept",
    alt: "Each additional surviving move opens a line to its complete answer score.",
    note: "Proposal, intermediate rank, and final value are separate parts of the example.",
    min: 1, max: 3, step: 1, value: 2, h: 248,
    draw(v, PI) {
const initial = [0.9, 0.7, 0.4]
      const final = [0.2, 0.95, 0.55]
      let svg = PI.text(161, 32, 'First move') + PI.text(480, 32, 'Completion')
      for (let i = 0; i < initial.length; i++) {
        const y = 78 + i * 62
        const open = i < v
        svg += PI.tag(161, y, initial[i].toFixed(2), open ? '#ded1ff' : '#eeedf4', '#4935a0', 190)
        if (open) svg += PI.arrow(268, y, 372, y, '#7152dc', 4)
        svg += PI.tag(480, y, open ? final[i].toFixed(2) : 'Pruned', open ? '#d4f1e7' : '#eeedf4', '#284d4b', 190)
      }
      return svg
    },
    readout(v) {
const best = Math.max(...[0.2, 0.95, 0.55].slice(0, v))
      return `Keep ${v} first moves. The best completed answer has score ${best.toFixed(2)}.`
    }
  },
  after: "The strongest complete answer lives behind the second-ranked start. A search design needs to decide how much to trust partial scores and how many alternatives to keep.\nThe .70 start beats the .90 start after both have been finished. A beam is the set of candidates allowed to remain active. A larger one protects against early ranking mistakes and can also spend effort on weak candidates, as the third setting shows. In a deployed system you would compare final quality against calls or elapsed time."
}
