export default {
  heading: "Can “Wait” change a multiplication answer?",
  text: "The toy model first writes 18 × 7 = 116. Extending the trace lets it try 20 × 7 − 2 × 7, giving 126. A second continuation checks 126 ÷ 7 = 18. Use the control to see where each check enters the same history.",
  figure: {
    label: "Waits inserted",
    alt: "One wait changes the answer. A second adds an inverse check while leaving the corrected result in place.",
    note: "This sum is made up. The researchers inserted “Wait” where the program would normally end its working notes.",
    min: 0, max: 2, step: 1, value: 1, h: 248,
    draw(v, PI) {
const lines = ['18 × 7 = 116?', 'Wait. 20 × 7 − 2 × 7 = 126.', 'Wait. 126 ÷ 7 = 18.']
      let svg = PI.text(66, 32, 'Reasoning trace', 24, '#202238', 650, 'start')
      for (let i = 0; i <= v; i++) {
        const y = 70 + i * 63
        svg += PI.line(89, y, 89, y + (i < v ? 63 : 25), '#ad98ef', 3)
        svg += PI.circle(89, y, 10, '#7152dc')
        svg += PI.tag(337, y, lines[i], '#f0e9ff', '#392b79', 446, 46)
      }
      svg += PI.circle(89, 95 + 63 * v, 6, '#467d6f')
      return svg
    },
    readout(v) {
return ['Ends with an incorrect guess of 116.', 'One Wait prompt opens a correction to 126.', 'Two Wait prompts leave 126 and add an inverse-operation check.'][v]
    }
  },
  after: "Twenty groups of seven make 140. Remove two groups, or 14, to get 126. Dividing 126 by seven gives 18, so the corrected answer checks out."
}
