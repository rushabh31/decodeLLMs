export default {
  heading: "Give correctness priority over brevity",
  text: "In a toy rollout group the shortest answer uses two tokens and the longest uses six. Change a candidate’s length. Compare the paper’s added length reward for a correct and an incorrect answer.\nThe two markers describe the added length term for the same candidate length. Begin at four tokens, exactly halfway between the toy shortest and longest responses. Then try a two-token correct response and predict how much extra reward it gets. Now see where the incorrect marker goes at that same length. Reading the two lines together shows why the reward does not treat all short text as equally desirable.",
  figure: {
    label: "Candidate tokens",
    alt: "Both markers move along the length reward scale as the candidate length changes.",
    note: "The figure shows the added reward before its weight and the base correctness reward.",
    min: 2, max: 6, step: 1, value: 4, h: 248,
    draw(v, PI) {
const reward = 0.5 - (v - 2) / 4
      let svg = PI.text(320, 31, 'Added length reward')
      const rows = [['Correct', reward], ['Incorrect', Math.min(0, reward)]]
      rows.forEach(([name, r], i) => {
        const y = 90 + i * 72
        svg += PI.text(18, y + 8, name, 23, '#202238', 650, 'start')
        svg += PI.line(163, y, 583, y, '#bcb2d4', 3)
        svg += PI.line(373, y, 373 + 420 * r, y, i ? '#a95776' : '#7152dc', 9)
        svg += PI.circle(373 + 420 * r, y, 11, i ? '#a95776' : '#7152dc')
      })
      svg += PI.text(163, 219, '−0.5') + PI.text(373, 219, '0') + PI.text(583, 219, '+0.5')
      return svg
    },
    readout(v) {
const r = 0.5 - (v - 2) / 4
      return `${v} tokens give a correct answer ${r.toFixed(2)} and an incorrect answer ${Math.min(0, r).toFixed(2)} as length rewards.`
    }
  },
  after: "A short correct response can earn a bonus. The same short length brings an incorrect response no bonus because its length term is capped at zero.\nAt the long end both markers can be negative. The wrong answer never receives positive length credit, even when it is the shortest. The correct answer’s original correctness score is applied separately. The relative length term compares responses within their sampled group, so moving the shortest or longest group member can change a middle response’s bonus."
}
