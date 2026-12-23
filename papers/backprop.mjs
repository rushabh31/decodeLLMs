export default {
  id: 'backprop',
  title: 'Learning Representations by Back-Propagating Errors',
  authors: 'David E. Rumelhart, Geoffrey E. Hinton & Ronald J. Williams',
  source: 'https://www.cs.toronto.edu/~hinton/absps/naturebp.pdf',
  year: 1986,
  intro: "Six lamps form a mirror image, but the model gives the pattern a score of only 0.50. We know the score should be 1. Follow one adjustable number inside the model to see which way it needs to move.",
  sections: [
    {
      heading: "Only the whole pattern is labeled",
      text: "Imagine a mirror running down the middle of the row of six lamps. Compare the two outermost lamps, then the next two and then the middle pair. In 101101, a 1 means on and a 0 means off. All three pairs match and the answer key says 1. Toggle the last light and the answer key says 0.\nA network is a set of linked calculations. Between the inputs and the final answer, some of those calculations combine signals from the lamps. They are **hidden units** because the answer key only grades the whole pattern. It gives no separate instructions about what each unit should detect.",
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
        note: "Toy six-light patterns follow the task in Figure 1. A lit bulb has value 1."
      }
    },
    {
      heading: "How does one weight change the guess?",
      text: "A weight tells a unit how strongly one input counts. Multiply each input by its weight, add the results and an offset called a bias, then pass the sum through a smooth S-shaped rule. That last rule turns any input into a number between 0 and 1.\nHere there is one lit input and one weight, w. At w = 0 the first unit gives 0.50. The final unit doubles that number and subtracts 1, giving 0 before its own S-shaped rule and 0.50 after it. Our answer should be 1, so the training cost is half the squared miss, ½ × (0.50 − 1)² = 0.125. Try w = 1. The first unit gives about 0.731, the next sum becomes about 0.462, and the guess improves to about 0.614.",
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
        note: "Invented one-weight example. The output weight stays at 2 and its bias at −1."
      }
    },
    {
      heading: "What makes the backward slope negative?",
      text: "Start with how the cost of the mistake changes when we raise the guess a tiny amount. The cost is half the squared miss, so its slope with respect to the guess is just the guess minus the answer. Here that is 0.50 − 1 = −0.50. This kind of slope is called a **derivative**. A negative slope here means a slightly higher guess would cost less. At the current point the last S-curve passes one quarter of that slope to its input. Multiply by 2 for the connection to the hidden unit, by 0.25 for the hidden S-curve and by 1 for the lit bulb. The product is −0.0625. A small increase in w should therefore lower the loss.\nThat chain of local derivatives is **backpropagation**. Switch the bulb off mentally. The final multiplier becomes zero because moving its weight has no effect on that example’s hidden input.",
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
          note:"Toy chain-rule factors at w = 0. Where paths branch in the full graph, Equations 7–9 add their derivative contributions."
        },
      aside: {
        title: 'What gradient reaches the start?',
        formula: '∂E/∂w = (y − 1) y(1 − y) · 2 · h(1 − h) · 1',
        body: "The logistic derivative is u(1 − u) when the output is u. Both S-curves give one quarter at 0.5. For a unit with several outgoing connections, the effect on loss is the sum over those paths before multiplying by the unit’s own derivative.",
        ref: 'Equations 4–9'
      }
    },
    {
      heading: "Did the next guess improve?",
      text: "The learning rate sets how far to move using the slope. Set it to 1 and subtract the slope from the old weight. Since the slope was −0.0625, the new weight is +0.0625. Run the same lamps forward. The network guesses about 0.508 and loss falls to about 0.121. Take another step and compare the new loss rather than assuming every step has the same slope.\nWorking backward tells us the slope for each adjustable number. Moving those numbers against their slopes is called **gradient descent**. The learning rate sets how much of each slope to use in one change.",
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
        note: "Invented updates for one training pattern. The curve and slider use the same half-squared-error definition."
      },
      after: "For the paper’s mirror experiment the researchers aggregate the effects of all 64 lamp patterns before updating. A change that helps one pattern could hurt another."
    },
    {
      heading: "What did the hidden units discover?",
      text: "After 1,425 passes over all 64 six-light patterns, the learned hidden units in Figure 1 looked like two opposite mismatch detectors. Within each one, reflected positions had opposite weights. The magnitudes for the three pairs were roughly in a 1:2:4 ratio, allowing distinct three-light patterns to give distinct weighted sums.\nWhen the two halves mirror, the sums cancel and the negative biases keep the units quiet. Turn off the last lamp. Removing its −4 contribution from one sum gives +4; removing its +4 from the other gives −4. One mismatch detector can now activate and suppress the symmetry response.",
      after: "The mirror task tested the rules on the 64 training patterns. A separate family-tree experiment withheld relationships during training, and Figure 4 reports four correct answers on withheld cases.",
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
        note: "Figure 1’s learned weight pattern, simplified to a 1:2:4 ratio for the exercise."
      }
    }
  ],
  takeaway: "Work backward from a wrong final guess to find how each adjustable number can reduce the mistake. Repeating that process teaches the units along the way to recognize useful clues.",
  check: {
    question: "A hidden output affects two downstream units. Their contributions to the loss derivative are +0.4 and −0.3. Its own slope is 0.25 and the input is lit. How should its incoming weight move locally?",
    answer: "The downstream contributions add to +0.1. Through the hidden S-curve and the lit input the derivative is +0.1 × 0.25 × 1 = +0.025. Gradient descent decreases the weight slightly because increasing it would raise loss. Following only the −0.3 path would push in the wrong direction."
  }
}
