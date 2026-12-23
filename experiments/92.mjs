export default {
  heading: "Which setting gets closest to 3.20?",
  text: "Keep the original result 0.64 × 5 = 3.20. Multiply the first number by the slider setting and divide the second by that setting. Now round the first number to the nearest half and check how close the product is to 3.20.",
  figure: {
    label: "Channel scale factor",
    alt: "The weight moves across grid boundaries as the input decreases. The rounded output error need not improve monotonically.",
    note: "Here we round to halves. AWQ tests how closely a whole stage of calculations reproduces its old results.",
    min: 1, max: 5, step: 1, value: 3, h: 248,
    draw(v, PI) {
const x = w => 60 + 147 * w
      const scaled = 0.64 * v
      const rounded = Math.round(scaled * 2) / 2
      let svg = PI.text(320, 33, 'Rescaled weight and rounding grid')
      svg += PI.line(x(0), 117, x(3.5), 117, '#b7afcc', 3)
      for (let q = 0; q <= 7; q++) {
        svg += PI.line(x(q / 2), 108, x(q / 2), 126, '#b7afcc', 3)
        svg += PI.text(x(q / 2), 151, q / 2, 21)
      }
      svg += PI.circle(x(scaled), 88, 11, '#7152dc')
      svg += PI.line(x(scaled), 91, x(rounded), 111, '#7152dc', 3)
      svg += PI.circle(x(rounded), 117, 9, '#438c7b')
      svg += PI.tag(320, 201, `New activation ${(5 / v).toFixed(2)}`, '#d4f1e7', '#234948', 313)
      return svg
    },
    readout(v) {
const q = Math.round(0.64 * v * 2) / 2
      const output = q * 5 / v
      return `Rounded weight ${q.toFixed(1)} × ${(5 / v).toFixed(2)} gives ${output.toFixed(2)}. Error magnitude ${Math.abs(output - 3.2).toFixed(2)}.`
    }
  },
  after: "At 2, round 1.28 to 1.5 and multiply by 2.5 to get 3.75. At 3, round 1.92 to 2 and multiply by about 1.67 to get about 3.33. That is closer to 3.20."
}
