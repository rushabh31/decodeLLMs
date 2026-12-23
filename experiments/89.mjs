export default {
  heading: "How many successes make a useful practice question?",
  text: "A program gets 32 tries at a problem. Change the number of correct answers and see which problems make the next round. The authors wanted problems that were hard and still produced a worked solution.",
  figure: {
    label: "Verified attempts",
    alt: "The selection gate opens at one, remains open through three, and closes at four.",
    note: "These questions have already passed earlier checks. Now a stronger program tries each one several times.",
    min: 0, max: 6, step: 1, value: 3, h: 222,
    draw(v, PI) {
let svg = PI.text(320, 30, '32 sampled attempts')
      for (let i = 0; i < 32; i++) {
        svg += PI.rect(96 + i % 16 * 28, 49 + 32 * Math.floor(i / 16), 22, 22, i < v ? '#8e73ea' : '#ece9f4', 4)
      }
      const kept = v >= 1 && v <= 3
      svg += PI.arrow(320, 116, 320, 150, kept ? '#7152dc' : '#8d899e', 4)
      svg += PI.tag(320, 184, kept ? 'Keep in difficulty pool' : v === 0 ? 'No verified solution' : 'Above difficulty band', kept ? '#d4f1e7' : '#f4e8ef', '#3f365f', 362, 51)
      return svg
    },
    readout(v) {
const decision = v === 0 ? 'no verified success' : v <= 3 ? 'retained in the difficult pool' : 'above the retained band'
      return `${v} / 32 solved (${(100 * v / 32).toFixed(1)}%). Decision: ${decision}.`
    }
  },
  after: "Two out of 32 is 6.25% and passes this filter. Zero gives no correct example to study. Four puts the question above the chosen range of one to three successes."
}
