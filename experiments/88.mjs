export default {
  heading: "Can a short wrong answer earn extra points?",
  text: "Suppose correct replies in a group range from two to six units long. Move the slider to see how the length alone changes the score. A positive value adds points and a negative value takes points away.",
  figure: {
    label: "Candidate tokens",
    alt: "At length two the correct answer gets +0.50 and the wrong answer gets zero. By length six both terms are −0.50.",
    note: "Only the points for length are shown. The final score also takes account of whether the answer was right.",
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
  after: "At length four there’s no adjustment. A shorter correct answer can earn extra points. A wrong one gets no bonus for being brief. This change is only part of the full score."
}
