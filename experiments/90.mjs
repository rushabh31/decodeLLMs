export default {
  heading: "At 500 pieces of text, what is a right answer worth?",
  text: "Think of the slider as the length of the working notes, measured in small pieces of text called tokens. At one length, compare the points for a right answer and a wrong one. Then move right to give the writer more room.",
  figure: {
    label: "Hundreds of tokens",
    alt: "At the midpoint the cosine factors put the correct score at 3 and the wrong score at −5.",
    note: "These point values are made up. The way the scores rise and fall follows the paper.",
    min: 0, max: 10, step: 1, value: 5, h: 248,
    draw(v, PI) {
const reward = (t, start, end) => end + (start - end) * (1 + Math.cos(Math.PI * t)) / 2
      const x = t => 77 + 495 * t
      const y = r => 80 - 12 * r
      let svg = PI.line(77, y(0), 572, y(0), '#bab5cf', 2) + PI.text(52, y(0) + 7, '0', 21)
      for (const [start, end, color] of [[4, 2, '#7152dc'], [-8, -2, '#a95776']]) {
        const points = Array.from({length: 31}, (_, i) => [x(i / 30), y(reward(i / 30, start, end))])
        svg += PI.path(points.map(([a, b], i) => `${i === 0 ? 'M' : 'L'}${a} ${b}`).join(' '), color, 4)
        svg += PI.circle(x(v / 10), y(reward(v / 10, start, end)), 9, color)
      }
      svg += PI.text(320, 218, '0 to 1,000 generated tokens', 22)
      return svg
    },
    readout(v) {
const fraction = (1 + Math.cos(Math.PI * v / 10)) / 2
      return `${v * 100} tokens → correct ${(2 + 2 * fraction).toFixed(2)}, incorrect ${(-2 - 6 * fraction).toFixed(2)}.`
    }
  },
  after: "A quick correct answer earns 4 points here. A quick mistake loses 8. At the longest setting a mistake costs only 2 points, so a writer who is unsure has a reason to keep checking."
}
