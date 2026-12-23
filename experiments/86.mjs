export default {
  heading: "How many plans must you keep to find the best seating arrangement?",
  text: "In a larger restaurant, three plans start with scores of 0.90, 0.70 and 0.40. Higher looks better. Choose how many to keep before the remaining guests arrive. Compare the early guesses with the scores after everyone sits down.",
  figure: {
    label: "First moves kept",
    alt: "With one retained move the best completes at 0.20. Keeping two reveals a stronger route at 0.95.",
    note: "The scores are made up. The most promising first move may give a poor finish.",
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
      return `Keep ${v} first ${v===1?'move':'moves'}. The best completed answer has score ${best.toFixed(2)}.`
    }
  },
  after: "Keeping only the early leader leaves you with 0.20. Keep two and the second plan finishes at 0.95. Checking the third costs time and adds no better option in this example."
}
