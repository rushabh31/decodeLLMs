export default {
  id: 'svm',
  title: 'Support-Vector Networks',
  authors: 'Corinna Cortes & Vladimir Vapnik',
  source: 'https://link.springer.com/content/pdf/10.1007/BF00994018.pdf',
  year: 1995,
  intro: "Two lines can sort every grain on this tray correctly. One passes very close to a grain. Cortes and Vapnik use those close calls to choose a rule that leaves more room.",
  sections: [
    {
      heading: "Which line leaves more room?",
      text: "Place each grain on the chart. Its weight sets how far to the right it goes, and its color reading sets how high it goes. Slide a vertical dividing line between the two groups. At 4.5 the closest points are about one unit to the left and two to the right. A strip centered on the line can reach only about one unit to either side before it touches a point. Move the line until the two distances match.\nA **support-vector machine** looks for a broad strip in this separable example. The closest training points are the **support vectors** because they hold the strip in place.",
      figure: {
        alt: 'A vertical decision line slides between two groups of grains. Its symmetric margin band reaches nearest points from both classes at the midpoint.',
        label: 'Boundary position', min: 4, max: 6, step: 0.1, value: 5,
        h: 276,
        draw: (v, g) => {
          const { text, rect, circle, line } = g
          const x = 320 + (v - 5) * 52
          const margin = Math.min(x - 244, 396 - x)
          const a = [[170, 89], [107, 114], [145, 163], [244, 134], [185, 186]]
          const b = [[396, 108], [467, 89], [438, 161], [518, 129], [491, 174]]
          return rect(x - margin, 56, margin * 2, 158, '#e6ddff', 2)
            + line(82, 213, 577, 213) + line(82, 58, 82, 213)
            + line(x - margin, 56, x - margin, 213, '#6746ce', 2)
            + line(x + margin, 56, x + margin, 213, '#6746ce', 2)
            + line(x, 51, x, 213, '#6746ce', 4)
            + a.map(([cx, cy]) => circle(cx, cy, 9, '#00796e')).join('')
            + b.map(([cx, cy]) => rect(cx - 9, cy - 9, 18, 18, '#b52e62', 3)).join('')
            + (x <= 320 ? circle(244, 134, 15, 'none', '#00796e', 2) : '')
            + (x >= 320 ? circle(396, 108, 15, 'none', '#b52e62', 2) : '')
            + text(90, 32, 'Color', 23, '#202238', 600, 'start')
            + text(162, 244, 'Healthy', 22, '#00796e')
            + text(320, 244, 'Weight →', 23)
            + text(505, 244, 'Damaged', 22, '#b52e62')
        },
        readout: v => 'Nearest distance is ' + (76 / 52 - Math.abs(v - 5)).toFixed(2) + ' toy weight units',
        note: "Toy measurements and a vertical separator. The two equal halves of the band stop at the closest point."
      }
    },
    {
      heading: "How do you predict a new grain?",
      text: "Use a vertical divider at weight 5. To decide which side a grain falls on, subtract 5 from its reading. For a grain at 4.3 the result is −0.7 and the rule says healthy. At 5.7 the result is +0.7 and the rule says damaged. A line that tilts can combine weight and color with different multipliers and an offset. It still makes a decision from the sign of the result.\nAt 4.9 the grain is on the healthy side by just 0.1 on this scale. An error of +0.2 in the reading would send it to the other side.",
      figure: {
        alt: 'A grain moves along the weight axis. Its signed score crosses zero at the decision boundary and the predicted label switches sides.',
        label: 'Weight of the new grain', min: 3, max: 7, value: 4.3, step: 0.1,
        h: 234,
        draw: (v, g) => {
          const {text, rect, circle, line} = g
          const x = 75 + (v - 3) * 122.5
          const ink = v < 5 ? '#00796e' : v > 5 ? '#b52e62' : '#6746ce'
          return rect(75, 57, 245, 87, '#c8f2e6', 0)
            + rect(320, 57, 245, 87, '#ffdeeb', 0)
            + text(181, 42, 'Healthy side', 23, '#00796e')
            + text(457, 42, 'Damaged side', 23, '#b52e62')
            + line(320, 51, 320, 155, '#6746ce', 4)
            + line(75, 110, 565, 110)
            + circle(x, 110, 13, ink, '#fff', 3)
            + [3, 4, 5, 6, 7].map(n => text(75 + (n - 3) * 122.5, 178, n, 22)).join('')
            + text(320, 218, 'Score = ' + v.toFixed(1) + ' − 5 = ' + (v - 5).toFixed(1), 23, ink)
        },
        readout: v => 'Score ' + (v - 5).toFixed(1) + '. ' + (v < 5 ? 'Predict healthy.' : v > 5 ? 'Predict damaged.' : 'The grain is on the boundary.'),
        note: "Toy rule s = weight − 5. The sign gives the predicted label. A score of zero lies on the boundary."
      },
      after: "Here the score’s distance from zero tells you how far the grain lies from the divider. In a chart using several measurements, the size of the numbers that multiply those measurements can stretch the scores. The full rule divides by the length of that row of multipliers to get the shortest distance to the divider."
    },
    {
      heading: "Can a correct label still fall short?",
      text: "Add a damaged grain near the healthy ones. The strict separation rule may squeeze the empty band or fail altogether. A **soft margin** lets training pay for points that don’t reach their class’s edge. Set the score at the damaged edge of the band to +1 as a reference. At +0.5 the prediction is correct but it incurs shortfall 1 − 0.5 = 0.5. At −0.5 it is wrong and incurs 1.5. At +1.5 the penalty is zero.\nThe setting C prices the total shortfall. A high C puts more weight on fitting training labels when the classifier chooses between width and violations.",
      figure: {
        alt: 'Moving one damaged grain changes where it sits relative to the boundary and its required margin edge. An arrow spans the shortfall.',
        h: 226,
        label:'Damaged grain score (tenths)',min:-15,max:15,step:1,value:-10,
        draw(v,g){
          const {text,rect,circle,line,arrow}=g
          const score=v/10, x=320+76*score, slack=Math.max(0,1-score)
          return rect(244,22,152,146,'#e6ddff',3)
            + [244,320,396].map(at=>line(at,22,at,168,'#6746ce',at===320?4:2)).join('')
            + [[92,65],[127,140],[191,147],[244,102]].map(([cx,y])=>circle(cx,y,9,'#00796e')).join('')
            + [[396,145],[457,118],[495,69],[554,147]].map(([cx,y])=>rect(cx-9,y-9,18,18,'#b52e62',3)).join('')
            + rect(x-8,49,16,16,'#b52e62',3)+circle(x,57,15,'none','#b52e62',2.5)
            + (x<396?arrow(x,83,396,83,'#b52e62',2.5):'')
            + text(320,205,`Score ${score.toFixed(1)} · slack ${slack.toFixed(1)}`,23,'#b52e62')
        },
        readout(v){
          const score=v/10, slack=Math.max(0,1-score)
          const state=v<0?'On the healthy side':v===0?'On the decision boundary':v<10?'On the damaged side inside the margin':'At or beyond the damaged margin'
          return `${state}. The required slack is ${slack.toFixed(1)}.`
        },
        note:"Move the damaged grain’s score. The arrow shows how far it falls short of +1, even when it stays on the correct side of zero."
      },
      aside: {
        title: 'How does the model balance the two goals?',
        formula: 'minimize ½‖w‖² + C Σ ξᵢ',
        body: "In the linear-slack case of Equation 24, with σ = 1 and F(u) = u, the objective combines half the squared length of w with C times the sum of slack variables ξᵢ. Scaling fixes the target signed score at 1. Each ξᵢ allows its case to fall short of that target, or even move across the class boundary.",
        ref: 'Section 3, Equation 24'
      }
    },
    {
      heading: "Can a straight threshold draw a circle?",
      text: "If healthy grains cluster around typical weight and color, add a measure of how far a grain falls from the center. A grain two units heavier and one color unit darker has squared distance 2² + 1² = 5. A threshold at 9 selects everything within radius 3. One cutoff in the derived feature gives a curved boundary in the original two measurements.\nA **kernel** works more generally. It gives a score for how two rows of measurements match as if we had expanded them with extra measurements. The score is an inner product, like multiplying matching entries and adding them. Training can work from those products instead of explicitly constructing every feature.",
      figure: {
        alt: 'A circular boundary on the original plot matches a cutoff along a new squared-distance feature.',
        label: 'Radius of cutoff (tenths)', min: 30, max: 75, step: 1, value: 48,
        h: 251,
        draw: (v, g) => {
          const { text, rect, circle, line, arrow } = g
          const samples = [[-22, -11, 0], [17, -20, 0], [6, 22, 0], [-35, 9, 0], [54, 5, 1], [-49, -16, 1], [-24, 61, 1], [36, -60, 1]]
          const xCut = 343 + v * v / 24
          return text(141, 30, 'Weight and color', 23)
            + text(472, 30, 'Squared distance', 23)
            + circle(141, 132, v, '#e6ddff', '#6746ce', 3)
            + line(56, 132, 226, 132, '#dceaff', 2)
            + line(141, 47, 141, 217, '#dceaff', 2)
            + arrow(237, 132, 300, 132, '#6746ce')
            + line(343, 181, 595, 181) + line(xCut, 48, xCut, 182, '#6746ce', 3)
            + samples.map(([x, y, label], i) => {
              const fx = 343 + (x * x + y * y) / 24
              const fy = 92 + (i % 4) * 22
              return label
                ? rect(134 + x, 125 + y, 14, 14, '#b52e62', 2) + rect(fx - 7, fy - 7, 14, 14, '#b52e62', 2)
                : circle(141 + x, 132 + y, 7, '#00796e') + circle(fx, fy, 7, '#00796e')
            }).join('')
            + text(343, 217, 'Near', 22, '#00796e', 600, 'start')
            + text(595, 217, 'Far', 22, '#b52e62', 600, 'end')
        },
        readout: v => {
          const distances = [605, 689, 520, 1306, 2941, 2657, 4297, 4896]
          const misses = distances.filter((d, i) => (d > v * v) !== (i >= 4)).length
          return 'Radius ' + (v / 10).toFixed(1) + ' toy units. ' + misses + ' of 8 grains on the wrong side.'
        },
        note: "Toy radial feature map. The same grain appears on both sides and keeps its label. Vertical jitter separates overlapping marks."
      }
    },
    {
      heading: "Did richer features help on new digits?",
      text: "The paper trains ten classifiers on the US Postal Service digit images, one per digit. The highest output chooses the label. The 2,000-image test uses preprocessed 16 × 16 inputs. In Table 2 a linear kernel gives 12.0% error, or 240 test errors. A second-degree polynomial gives 4.7%, or 94, and degree six gives 4.2%, or 84.\nThe move from linear to degree two removes about 146 errors on this set. More complexity removed far fewer in the degree-six comparison. Check the held-out metric rather than assuming a more flexible boundary will always generalize better.",
      figure: {
        alt: 'US Postal Service test error is 12 percent at polynomial degree one, 4.7 at degree two and 4.2 at degree six.',
        h: 231,label:'Show test errors as counts',min:0,max:1,step:1,value:0,
        draw: (v, g) => {
          const { text, rect, line } = g
          const rows = [[1, 12.0, '#dceaff', '#285db5'], [2, 4.7, '#e6ddff', '#6746ce'], [6, 4.2, '#c8f2e6', '#00796e']]
          return [0, 4, 8, 12].map(n => line(177 + n * 31, 25, 177 + n * 31, 165, '#e6ddff', 2)
            + text(177+n*31,195,v?String(n*20):n+'%',21)).join('')
            + rows.map(([degree, error, fill, ink], i) => {
              const y = 48 + 47 * i, shown=v?Math.round(error*20):error
              return text(25, y + 8, 'Degree ' + degree, 23, '#202238', 600, 'start')
                + rect(177,y-(v?8:13),error*31,v?16:26,fill,4)
                + text(188 + error * 31, y + 8, v?'≈'+shown:shown.toFixed(1)+'%',22, ink, 700, 'start')
            }).join('')
        },
        readout:v=>v?'Among 2,000 test images, degree one gave about 240 errors, degree two about 94, and degree six about 84.':'Test errors at degrees one, two and six: 12.0%, 4.7% and 4.2%.',
        note: "Reported Table 2 test errors. Counts are calculated against 2,000 test images."
      }
    }
  ],
  takeaway: "An SVM looks for a wide strip between classes while allowing some training examples to fall inside it at a cost. A new example’s score tells us which side of the divider it falls on.",
  check: {
    question: "Two lines both sort the tray correctly. One has a nearest grain 0.5 units away; the other keeps its nearest grain 1 unit away. Which wins here? Could that choice change after adding a mislabeled grain?",
    answer: "The second line wins in the separable tray because its full band can be 2 units wide rather than 1. With an added mislabeled grain, compare the soft-margin objectives including the slack penalty. A wide band can still win if the price C is small enough, while a larger C can favor moving the line toward the troublesome point."
  }
}
