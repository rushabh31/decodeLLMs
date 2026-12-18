export default {
  id: 'backprop',
  title: 'Learning Representations by Back-Propagating Errors',
  authors: 'David E. Rumelhart, Geoffrey E. Hinton & Ronald J. Williams',
  source: 'https://www.cs.toronto.edu/~hinton/absps/naturebp.pdf',
  year: 1986,
  intro: 'Show a neural network six lights and tell it whether they form a mirror image. How can a wrong guess teach an internal unit to look for matching pairs?',
  sections: [
    {
      heading: 'The answer key gives one bit',
      text: 'The lights read 101 on the left and 101 on the right. Compare the two outer lights, then work toward the middle. All three pairs match, so the correct label is 1. Change an outer light and the label becomes 0. The training data gives the network the six inputs and that one label. Its **hidden units**, the units between the lights and the answer, have to find their own way to help.',
      figure: {
        alt: 'Six lights are paired across a mirror line. A slider can break the outermost match.',
        label: 'Rightmost light', min: 0, max: 1, step: 1, value: 1,
        h: 244,
        draw: (v, g) => {
          const { text, path, line, circle, rect } = g
          const lights = [1, 0, 1, 1, 0, v]
          return line(320, 18, 320, 181, '#285db5', 2)
            + [0, 1, 2].map(i => {
              const x = 90 + i * 83
              const color = i === 0 && !v ? '#b52e62' : '#00796e'
              return path('M' + x + ' 113 Q320 ' + (-42 + i * 63) + ' ' + (640 - x) + ' 113', color, 3)
            }).join('')
            + lights.map((b, i) => {
              const x = [90, 173, 256, 384, 467, 550][i]
              const fill = b ? '#e6ddff' : '#fff'
              return circle(x, 132, 28, fill, i === 5 && !v ? '#b52e62' : '#6746ce', 3)
                + text(x, 140, b, 23, '#6746ce')
            }).join('')
            + rect(221, 185, 198, 44, v ? '#c8f2e6' : '#ffdeeb', 10)
            + text(320, 214, v ? 'Symmetric · 1' : 'Asymmetric · 0', 24, v ? '#00796e' : '#b52e62')
        },
        note: 'Toy inputs for the same six-light task as Figure 1. A lit bulb is 1 and an unlit bulb is 0.'
      }
    },
    {
      heading: 'Run the network forward',
      text: 'Each unit scales its incoming numbers by adjustable **weights**, adds them, then bends the result through an S-shaped function. That function gives a smooth output between 0 and 1. Let’s trace one adjustable connection from a lit input to a hidden unit, keeping the other inputs fixed at zero in this toy calculation. For a symmetric pattern, a guess of 0.50 leaves a gap of 0.50. The paper’s **loss**, a score for how wrong the guess is, is half the squared gap.',
      figure: {
        alt: 'A single adjustable weight on the path from a lit input changes the hidden activation, the guess, and the resulting loss.',
        label: 'Weight into hidden unit', min: -4, max: 4, step: 0.5, value: 0,
        h: 210,
        draw: (v, g) => {
          const { text, circle, rect, flow } = g
          const h = 1 / (1 + Math.exp(-v))
          const y = 1 / (1 + Math.exp(1 - 2 * h))
          const e = (1 - y) ** 2 / 2
          return text(60, 37, 'Input', 23) + text(235, 37, 'Hidden unit', 23)
            + text(410, 37, 'Guess', 23) + text(565, 37, 'Loss', 23)
            + circle(60, 100, 39, '#dceaff')
            + text(60, 110, '1', 27, '#285db5')
            + flow(103, 100, 186, 100)
            + circle(235, 100, 43, '#e6ddff')
            + text(235, 110, h.toFixed(2), 25, '#6746ce')
            + flow(281, 100, 362, 100)
            + circle(410, 100, 43, '#c8f2e6')
            + text(410, 110, y.toFixed(2), 25, '#00796e')
            + flow(457, 100, 507, 100, '#b52e62')
            + rect(512, 67, 105, 66, '#ffdeeb', 9)
            + text(565, 110, e.toFixed(3), 25, '#b52e62')
            + text(148, 149, '× ' + v, 22, '#6746ce')
            + text(324, 149, '× 2', 22, '#6746ce')
            + text(410, 187, 'Target is 1', 23, '#00796e')
        },
        readout: v => {
          const h = 1 / (1 + Math.exp(-v))
          const y = 1 / (1 + Math.exp(1 - 2 * h))
          return 'Guess ' + y.toFixed(2) + ' · Loss ' + ((1 - y) ** 2 / 2).toFixed(3)
        },
        note: 'Toy values. The guess unit multiplies by 2, subtracts 1 and then applies its S-shaped function.'
      }
    },
    {
      heading: 'Trace the loss back to a weight',
      text: 'Should the hidden weight go up or down? **Backpropagation** starts at the loss and computes a gradient, a number that says how a tiny change to the weight would change the loss. The chain rule multiplies the effects along the path. Here a larger weight raises the hidden activation and the guess, which lowers the loss. The gradient is negative, so subtracting a small multiple of it increases the weight.',
      figure: {
        alt: 'The loss sensitivity travels backward through the output, the hidden unit and the adjustable weight.',
        h: 220,
        draw: (v, g) => {
          const { text, line, path, flow } = g
          return text(89, 34, 'Weight', 23) + text(242, 34, 'Hidden', 23)
            + text(395, 34, 'Guess', 23) + text(548, 34, 'Loss', 23)
            + [89, 242, 395, 548].map((x, i) =>
              line(x - 47, 111, x + 47, 111, '#dceaff', 2)
              + line(x, 75, x, 139, '#dceaff', 2)
              + path([
                'M42 130L136 89',
                'M195 132Q220 131 242 108T289 83',
                'M348 132Q373 131 395 108T442 83',
                'M501 81Q540 133 595 133'
              ][i], i === 3 ? '#b52e62' : '#6746ce', 4)
            ).join('')
            + flow(514, 159, 426, 159, '#b52e62')
            + flow(361, 159, 273, 159, '#b52e62')
            + flow(208, 159, 120, 159, '#b52e62')
            + text(320, 202, 'Multiply the local slopes on the way back', 23, '#b52e62')
        },
        note: 'Conceptual sketches of local relationships. Along this single path only the last slope is negative.'
      },
      aside: {
        title: 'What gradient reaches the start?',
        formula: '∂E/∂w = (y − 1) y(1 − y) · 2 · h(1 − h) · 1',
        body: 'Here h is the toy hidden output, y is the guess and w is the first weight. For the logistic S-curve, a unit with output u has slope u(1 − u). The final 1 is the lit input. At w = 0, h = y = 0.5 and the gradient is −0.0625. When a unit feeds several others, add the gradient contributions from those paths.',
        ref: 'Equations 4–9'
      }
    },
    {
      heading: 'What did the hidden units learn?',
      text: 'In Figure 1, the authors trained on all 64 possible six-light patterns. After 1,425 passes through them, the two hidden units used opposite weights. Within each unit, lights at mirrored positions also had opposite weights, so matching pairs canceled. The learned weights had roughly a 1:2:4 ratio on each side, giving every three-light pattern a distinct sum. If the sums differed, one hidden unit became active and suppressed the symmetry answer.',
      after: 'This is evidence that a hidden layer can learn an internal representation from output errors. The mirror experiment measures behavior on the examples used for training. In a separate family-tree task, Figure 4 describes correct answers for four withheld relationships.',
      figure: {
        alt: 'An original schematic shows matching lights canceling under opposite signed weights in two learned hidden units.',
        h: 256,
        draw: (v, g) => {
          const { text, rect, circle, line } = g
          const positions = [115, 181, 247, 393, 459, 525]
          const lights = [1, 0, 1, 1, 0, 1]
          return line(320, 21, 320, 185, '#dceaff', 2)
            + lights.map((b, i) => circle(positions[i], 36, 19, b ? '#e6ddff' : '#fff', '#6746ce', 2)
              + text(positions[i], 44, b, 21, '#6746ce')).join('')
            + [[4, 2, 1, -1, -2, -4], [-4, -2, -1, 1, 2, 4]].map((weights, j) =>
              weights.map((weight, i) => {
                const x = positions[i]
                const y = 96 + j * 75
                const positive = weight > 0
                const fill = positive ? '#c8f2e6' : '#ffdeeb'
                const ink = positive ? '#00796e' : '#b52e62'
                return rect(x - 25, y - 23, 50, 42, fill, 8)
                  + text(x, y + 6, (positive ? '+' : '−') + Math.abs(weight), 24, ink)
              }).join('')
              + text(570, 102 + j * 75, '= 0', 24, '#202238', 700, 'start')
            ).join('')
            + text(320, 229, 'The weighted inputs cancel in both units', 23)
        },
        note: 'Simplified weight ratios from Figure 1. The hidden units’ negative biases keep them off when these sums are zero.'
      }
    }
  ],
  check: {
    question: 'If a hidden unit feeds two downstream units that respond in opposing ways, how does backpropagation combine their effects?',
    answer: 'It adds both gradient contributions. They can partially cancel, so changing the hidden unit might have a smaller effect on total loss than either path suggests on its own.'
  }
}
