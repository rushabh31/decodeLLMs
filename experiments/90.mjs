export default {
  heading: "Move along two cosine rewards",
  text: "For an invented reward with a 1,000-token limit, the correct curve falls from 4 to 2 and the incorrect curve rises from −8 to −2. Move through the allowed length to compare the reward signals.\nBegin at the shortest toy generation length. Identify the markers for correct and wrong, and predict which direction each will go as the assumed answer becomes longer without changing correctness. At the midpoint, read the values halfway between their start and end levels. Then move near the length cap and ask what an optimizing model can gain by adding more text to a response it expects to get wrong.",
  figure: {
    label: "Hundreds of tokens",
    alt: "Markers follow separate curved reward tracks as length increases.",
    note: "Illustrative endpoints reproduce the directions of the paper’s cosine reward.",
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
  after: "The same increase in length has opposite effects depending on correctness. This schedule favors compact successes while encouraging ongoing work over a quick wrong answer.\nThe toy wrong curve rises from −8 to −2, so a long wrong answer still receives a penalty. The increase can buy further attempts at solving the puzzle. It can also buy repeated prose unless another signal discourages repetition. The illustrated endpoints are invented, and the paper studies how the actual schedule affects accuracy and length."
}
