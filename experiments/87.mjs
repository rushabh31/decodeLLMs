export default {
  heading: "Force one more check of the answer",
  text: "An invented model starts solving 18 × 7. Change how many times an early ending gets replaced by “Wait.” The extra text extends the same reasoning trace.\nStart with 18 × 7 = 116 and decide how you would disprove it. Try replacing 18 by 20 − 2. The follow-up has enough room to multiply both terms by 7 and subtract. Move the slider once and check that the displayed tokens continue below the previous guess. Move it again to see a different check rather than a new independent solution.",
  figure: {
    label: "Waits inserted",
    alt: "Each additional allowed pass extends the visible trace and advances its endpoint.",
    note: "The invented arithmetic trace illustrates the operation, not a measured success rate.",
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
  after: "In this example the first continuation detects the error and the second checks the correction. The paper reports that additional budget can help, though extra text does not guarantee better reasoning.\nTwenty sevens give 140, and removing two sevens gives 126. Dividing 126 by seven recovers 18, which independently checks the corrected value. At two waits the output is still 126. The extra text proves useful only if that second check catches an error or increases trust enough to justify its cost."
}
