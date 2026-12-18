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
      text: 'The lights read 101 on the left and 101 on the right. Compare the two outer lights, then work toward the middle. All three pairs match, so the correct label is 1. Change an outer light and the label becomes 0. The training data gives the network the six inputs and that one label.\nThe network sees many cases like this. Its **hidden units**, the units between the lights and the answer, receive no separate labels. Their weights have to change in ways that make the final answer more accurate.\n\nIf the left half reads 100, its mirror on the right reads 001. Two halves can therefore look different when both are read left to right, while satisfying the mirror rule. The network gets the six individual numbers. It has to learn which positions to compare from the labels.',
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
        readout: v => v ? '101101 is symmetric. The answer key is 1.' : '101100 is asymmetric. The answer key is 0.',
        note: 'Toy inputs for the same six-light task as Figure 1. A lit bulb is 1 and an unlit bulb is 0.'
      }
    },
    {
      heading: 'Run the network forward',
      text: 'Each unit scales its incoming numbers by adjustable **weights**, adds them, then bends the result through an S-shaped function. That function gives a smooth output between 0 and 1. Let’s trace one adjustable connection from a lit input to a hidden unit. In this toy calculation, we set the other incoming weights to zero and leave them alone.\nWe also fix the hidden-to-output weight at 2 and the output’s **bias**, an additive offset, at −1. For a symmetric pattern, a guess of 0.50 leaves a gap of 0.50. The paper’s **loss**, a score for how wrong the guess is, is half the squared gap. Here that is ½ × 0.50², or 0.125. A good change to the adjustable weight should make this loss smaller.\n\nTry a weight of one. The lit input contributes one to the hidden unit, whose output is about 0.731. The output unit then receives 2 × 0.731 − 1, or about 0.462. Its S-curve returns about 0.614, already closer to the target of one.',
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
            + circle(235, 100, 33+h*10, '#e6ddff')
            + text(235, 110, h.toFixed(2), 25, '#6746ce')
            + flow(281, 100, 362, 100)
            + circle(410, 100, 33+y*10, '#c8f2e6')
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
      text: 'Should the hidden weight go up or down? **Backpropagation** starts at the loss and computes a gradient, a number that says how a tiny change to the weight would change the loss. The chain rule multiplies the effects along the path. Here a larger weight raises the hidden activation and the guess, which lowers the loss.\nAt weight 0, the loss slope at the guess is −0.5. The guess changes at 0.25 per unit of its input, its incoming weight is 2, and the hidden unit also has local slope 0.25. Multiply them to get −0.0625. The negative sign means a small increase in this weight should help.\n\nThe first factor is negative because increasing a guess below one closes the gap to the target. Each factor after that is positive in this example, so the sign survives the whole path. The last factor of one comes from a lit input. An unlit input would make that factor zero.',
      figure: {
          h:251,label:'Number of chain-rule multipliers applied',min:0,max:4,step:1,value:4,
          alt:'Starting at the loss, four local multipliers successively change the sensitivity passed back to the adjustable weight.',
          draw(v,g){
            const {text,rect,circle,flow}=g
            const terms=['Loss slope','Guess slope','Connection','Hidden slope','Lit input'],m=['−0.5','× 0.25','× 2','× 0.25','× 1'],nums=['−0.5','−0.125','−0.25','−0.0625','−0.0625']
            return terms.map((name,i)=>{
              const x=65+i*127,on=i<=v,ink=on?'#6746ce':'#777389'
              return text(x,44,name,20,ink)+rect(x-54,63,108,49,on?'#e6ddff':'#f2f0f7',8)
                +text(x,95,m[i],23,ink)
                +((i>0&&i<=v)?flow(x-70,137,x-14,137,'#6746ce',2):'')
                +circle(x,137,i===v?9:6,on?'#6746ce':'#e1dbea')
                +text(x,178,on?nums[i]:'·',21,ink)
            }).join('')+text(320,232,'Sensitivity carried back so far',23,'#6746ce')
          },
          readout(v){
            return ['At the guess, the loss slope is −0.5.','Multiply by the guess slope of 0.25 to get −0.125.','The connection to the guess has weight 2. The gradient becomes −0.25.','The hidden sigmoid slope is 0.25, so the gradient is −0.0625.','The lit input contributes the final factor 1. The weight derivative is −0.0625.'][v]
          },
          note:'The opening toy calculation at weight zero. In a branching network the path contributions are added, as in Equations 7–9.'
        },
      aside: {
        title: 'What gradient reaches the start?',
        formula: '∂E/∂w = (y − 1) y(1 − y) · 2 · h(1 − h) · 1',
        body: 'Here h is the toy hidden output, y is the guess and w is the first weight. For the logistic S-curve, a unit with output u has slope u(1 − u). The final 1 is the lit input. At w = 0, h = y = 0.5 and the gradient is −0.0625. When a unit feeds several others, add the gradient contributions from those paths.',
        ref: 'Equations 4–9'
      }
    },
    {
      heading: 'Make the update and run forward again',
      text: 'Backpropagation tells us the slope. **Gradient descent** uses it to make a change. Subtract a multiple of the slope from the old weight. With multiplier 1, our first step takes the weight from 0 to 0.0625. Run the same pattern forward again. The guess rises to about 0.508 and the loss falls from 0.125 to about 0.121.\n\nThe positive change comes from subtracting a negative number. The size of that change also depends on the **learning rate**, the multiplier on the slope. A larger multiplier takes a bigger step along the same local direction. After the step, recompute the guess and its loss because the slopes may have changed.',
      figure: {
        alt: 'A point moves downhill on a toy loss curve as successive gradient steps increase the adjustable weight.',
        label: 'Gradient updates on this example', min: 0, max: 8, step: 1, value: 1,
        h: 277,
        draw: (v, g) => {
          const {text, circle, path, line} = g
          const sigmoid = w => 1 / (1 + Math.exp(-w))
          const predict = w => sigmoid(2 * sigmoid(w) - 1)
          const loss = w => (1 - predict(w)) ** 2 / 2
          let w = 0
          for (let step = 0; step < v; step++) {
            const h = sigmoid(w), y = predict(w)
            w -= (y - 1) * y * (1 - y) * 2 * h * (1 - h)
          }
          const x = w => 90 + 898 * w
          const y = w => 61 + (0.125 - loss(w)) * 4350
          const curve = Array.from({length: 24}, (_, i) => {
            const weight = i / 46
            return (i ? 'L' : 'M') + x(weight) + ' ' + y(weight)
          }).join(' ')
          return text(90, 34, 'Loss', 23)
            + line(90, 57, 90, 214) + line(90, 214, 574, 214)
            + path(curve, '#6746ce', 4)
            + circle(x(w), y(w), 9, '#00796e', '#fff', 2)
            + text(Math.min(532, x(w) + 58), y(w) - 15, loss(w).toFixed(3), 23, '#00796e')
            + text(90, 246, '0', 22) + text(539, 246, '0.50', 22)
            + text(320, 269, 'Hidden weight', 23)
        },
        readout: v => {
          const sigmoid = w => 1 / (1 + Math.exp(-w))
          let w = 0
          for (let step = 0; step < v; step++) {
            const h = sigmoid(w), y = sigmoid(2 * h - 1)
            w -= (y - 1) * y * (1 - y) * 2 * h * (1 - h)
          }
          return 'Weight ' + w.toFixed(4) + ' · Guess ' + sigmoid(2 * sigmoid(w) - 1).toFixed(3)
        },
        note: 'Toy gradient descent with one adjustable weight. The curve shows the loss for this one pattern.'
      },
      after: 'A real network repeats this calculation for many weights and patterns. The authors added up the effects from all 64 mirror patterns before each update. What helps one pattern can hurt another, so the combined error guides the change.'
    },
    {
      heading: 'What did the hidden units learn?',
      text: 'In Figure 1, the authors trained on all 64 possible six-light patterns. After 1,425 passes through them, the two hidden units used opposite weights. Within each unit, lights at mirrored positions also had opposite weights, so matching pairs canceled. The learned weights had roughly a 1:2:4 ratio on each side, giving every three-light pattern a distinct sum. If the sums differed, one hidden unit became active and suppressed the symmetry answer.\n\nIn the figure, switch off the rightmost light. Its contribution is −4 to one weighted sum and +4 to the other when it is lit. Removing it makes the first sum +4 and the second −4. Only one of the two corresponding mismatch detectors needs to respond.',
      after: 'Their hidden layer had found a compact rule for testing three matches. They had supplied the final labels, and the gradients gave the hidden units a way to discover a useful representation. The mirror experiment measures behavior on the examples used for training. In a separate family-tree task, Figure 4 describes correct answers for four withheld relationships.',
      figure: {
        alt: 'An original schematic shows matching lights canceling under opposite signed weights in two learned hidden units.',
        h: 256,label:'Rightmost light',min:0,max:1,step:1,value:1,
        draw: (v, g) => {
          const { text, rect, circle, line } = g
          const positions = [115, 181, 247, 393, 459, 525]
          const lights = [1, 0, 1, 1, 0, v]
          return line(320, 21, 320, 185, '#dceaff', 2)
            + lights.map((b, i) => circle(positions[i], 36, 19, b ? '#e6ddff' : '#fff', '#6746ce', 2)
              + text(positions[i], 44, b, 21, '#6746ce')).join('')
            + [[4, 2, 1, -1, -2, -4], [-4, -2, -1, 1, 2, 4]].map((weights, j) =>
              weights.map((weight, i) => {
                const x = positions[i]
                const y = 96 + j * 75
                const positive = weight > 0
                const fill = lights[i]===0 ? '#f2f0f7' : positive ? '#c8f2e6' : '#ffdeeb'
                const ink = positive ? '#00796e' : '#b52e62'
                return rect(x - 25, y - 23, 50, 42, fill, 8)
                  + text(x, y + 6, (positive ? '+' : '−') + Math.abs(weight), 24, ink)
              }).join('')
              + text(570, 102 + j * 75, v?'= 0':j?'= −4':'= +4', 24, '#202238', 700, 'start')
            ).join('')
            + text(320, 229, v?'The weighted inputs cancel in both units':'The two units see opposite imbalances', 23)
        },
        readout:v=>v?'Both weighted sums before adding bias are zero.':'The weighted sums before bias are plus four and minus four.',
        note: 'Simplified weight ratios from Figure 1. The hidden units’ negative biases keep them off when these sums are zero.'
      }
    }
  ],
  takeaway: 'Backpropagation traces a prediction error through the network so even hidden weights can learn from the answer.',
  check: {
    question: 'If a hidden unit feeds two downstream units that respond in opposing ways, how does backpropagation combine their effects?',
    answer: 'It adds both gradient contributions. They can partially cancel, so changing the hidden unit might have a smaller effect on total loss than either path suggests on its own.\n\nFor example, one outgoing connection can contribute +0.4 to the derivative and another −0.3. Their sum is +0.1. That is the effect of changing the hidden unit’s output on both paths together. Continue backward by multiplying +0.1 by the hidden activation’s own slope.'
  }
}
