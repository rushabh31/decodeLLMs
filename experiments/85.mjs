export default {
  heading: "How often does at least one attempt succeed?",
  text: "Each try has a 1 in 4 chance of working. Imagine picking a winning ticket from four, then putting it back and shaking the bag before trying again. Change the number of tries. How often will you draw at least one winner?",
  figure: {
    label: "Independent attempts",
    alt: "After three attempts the chance of at least one success is about 57.8%.",
    note: "The calculation assumes independent attempts with the same success probability.",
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
return `${v} ${v===1?'attempt gives':'attempts give'} ${(100 * (1 - 0.75 ** v)).toFixed(1)}% chance of any correct answer.`
    }
  },
  after: "Two draws give 16 equally likely pairs. Three losing choices each time give 3 × 3 = 9 losing pairs. The other seven include a win. That’s 7 out of 16, or 43.75%. You still have to recognize the winning answer."
}
