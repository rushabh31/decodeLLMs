export default {
  heading: "Rescale a salient channel before rounding",
  text: "An invented weight of 0.64 multiplies an activation of 5. Scale the weight and divide the activation by the same factor, then round the new weight to a grid spaced by 0.5.\nUse the control to move the unrounded scaled weight along the grid. The purple marker starts from the exact rescaled value and connects to a rounded mark. Read the green box for the divided activation. Before changing from scale one to scale two, predict why the original product stays fixed and why the rounded product can jump. Then try a third scale and decide whether the error decreases again.",
  figure: {
    label: "Channel scale factor",
    alt: "The rescaled weight and rounded mark move along the quantizer grid.",
    note: "The fixed grid here isolates the scaling idea. AWQ calibrates at layer level.",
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
  after: "The same unrounded product stays at 3.20. Rounding after the rescaling changes output error in steps, so this weight alone gives no rule that more scaling always helps a layer.\nAt scale two the weight 1.28 rounds to 1.5, and the activation is 2.5. At scale three, 1.92 rounds to 2.0, while the activation is 5 divided by 3. That gives a rounded product near 3.33. The levels are discrete, so increases in scale can jump across a rounding boundary or fail to cross one at all."
}
