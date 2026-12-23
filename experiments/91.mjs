export default {
  heading: "How much should we add to get back to 2?",
  text: "Keep both inputs at 1. The first weight has already dropped from 1.4 to 1. Raise the second weight from 0.6 in tenths. Watch the total and find the point where it reaches 2 again.",
  figure: {
    label: "Adjustment in tenths",
    alt: "The reconstructed sum reaches 2.0 when the remaining weight rises to 1.0.",
    note: "Here only the first number has been rounded. The paper checks many inputs before settling on a correction.",
    min: 0, max: 6, step: 1, value: 3, h: 248,
    draw(v, PI) {
const second = 0.6 + v / 10
      const x = a => 82 + 210 * a
      let svg = PI.text(320, 30, 'Layer output after rounding')
      svg += PI.rect(x(0), 72, 210, 53, '#dcd1fc', 8)
      svg += PI.rect(x(1), 72, 210 * second, 53, '#c3e9de', 8)
      svg += PI.text(x(0.5), 106, '1.0') + PI.text(x(1 + second / 2), 106, second.toFixed(1))
      svg += PI.line(x(2), 63, x(2), 145, '#7152dc', 3)
      svg += PI.text(x(2), 174, 'Original 2.0', 23)
      svg += PI.text(320, 218, 'Original calibration input = [1, 1]', 22)
      return svg
    },
    readout(v) {
const out = 1.6 + v / 10
      return `Adjusted output ${out.toFixed(1)}. Squared error ${((2 - out) ** 2).toFixed(2)}.`
    }
  },
  after: "Start 0.4 short. A way to score the mistake is to multiply the gap by itself, giving 0.16. Add four tenths to get a zero score. Add six tenths and the total is now 0.2 too high."
}
