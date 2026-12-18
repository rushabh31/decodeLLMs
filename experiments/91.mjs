export default {
  heading: "Repair an output after rounding",
  text: "An invented layer computes 1.4 × 1 + 0.6 × 1 = 2 on a calibration example. Round the first weight to 1, then choose how many tenths to add to the remaining weight.\nTrack the two colored contributions instead of guessing from the weight labels. The first coefficient has already been fixed at one. Move the slider and watch only the remaining term grow. The vertical line marks the original total of two. Before changing it, calculate the second contribution you need in order to reach that line and read the squared error on either side of your choice.",
  figure: {
    label: "Adjustment in tenths",
    alt: "The second weight grows and the reconstructed output moves relative to the target.",
    note: "Only the first weight has been rounded during this intermediate example.",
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
  after: "Adding four tenths exactly offsets this rounded term on the displayed input. A real GPTQ update uses statistics across many inputs, so another calibration mixture can favor a different compensation.\nAt zero added tenths the output is 1.6, so it misses by 0.4 and the squared error is 0.16. At four added tenths the error becomes zero. At six, it overshoots by 0.2 and the squared error is 0.04. A larger adjustment can help or hurt depending on which input patterns the calibration set emphasizes."
}
