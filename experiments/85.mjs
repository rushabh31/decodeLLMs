export default {
  heading: "Spend extra attempts on one problem",
  text: "A toy generator independently solves a particular problem on one quarter of its attempts. Change the number of attempts to see the chance that at least one succeeds.",
  figure: {
    label: "Independent attempts",
    alt: "More attempts fill the display and raise the cumulative success bar.",
    note: "The independent, constant success probability is a toy assumption.",
    min: 1, max: 5, step: 1, value: 3, h: 248,
    draw(v, PI) {
const success = 1 - 0.75 ** v
      let svg = PI.text(320, 29, 'Candidate answers')
      for (let i = 0; i < 5; i++) {
        svg += PI.circle(120 + 100 * i, 82, 24, i < v ? '#ded1ff' : '#eeedf4', i < v ? '#7152dc' : '#cbc8d7')
        svg += PI.text(120 + 100 * i, 90, i + 1, 22, '#4935a0')
      }
      svg += PI.text(320, 147, 'Chance of at least one correct answer')
      svg += PI.rect(60, 170, 520, 36, '#eae7f3', 10)
      svg += PI.rect(60, 170, 520 * success, 36, '#8e73ea', 10)
      svg += PI.text(60 + 260 * success, 196, Math.round(success * 100) + '%', 22, '#20174d')
      return svg
    },
    readout(v) {
return `${v} attempts give ${(100 * (1 - 0.75 ** v)).toFixed(1)}% chance of any correct answer.`
    }
  },
  after: "The biggest marginal gain comes early. A verifier must still identify the successful candidate for search to turn that opportunity into a delivered answer."
}
