export default {
  heading: "Spend extra attempts on one problem",
  text: "A toy generator independently solves a particular problem on one quarter of its attempts. Change the number of attempts to see the chance that at least one succeeds.\nImagine each attempt searches for a meeting time in a different way. At the first setting there is one independent chance. Increase to two and think about the chance both attempts fail. Each fails three quarters of the time, so multiplying gives nine sixteenths jointly. The control draws the complementary event, at least one success. Predict the bar before moving to three attempts. Watch it grow without simply adding another 25 percentage points.",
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
  after: "The biggest marginal gain comes early. A verifier must still identify the successful candidate for search to turn that opportunity into a delivered answer.\nWith three attempts the failure probability is 0.75 × 0.75 × 0.75, about 42.2%, so success is about 57.8%. Independence means the outcome of one attempt tells you nothing about the next. Near-identical attempts can repeat the same error, in which case this toy curve overstates the attainable benefit."
}
