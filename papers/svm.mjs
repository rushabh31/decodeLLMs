export default {
  id: 'svm',
  title: 'Support-Vector Networks',
  authors: 'Corinna Cortes & Vladimir Vapnik',
  source: 'https://link.springer.com/content/pdf/10.1007/BF00994018.pdf',
  year: 1995,
  intro: 'A grain sorter measures weight and color. Where should it draw the line between healthy and damaged grains if several lines fit the samples?',
  sections: [
    {
      heading: 'Leave room on both sides',
      text: 'Plot each grain at its measured weight and color. Weight goes across the page and color goes up. In this first tray, healthy grains and damaged grains sit apart, so several vertical lines sort them correctly. A **support-vector machine**, or SVM, looks for the line with the largest gap to the nearest examples.\nThis gap is the **margin**, measured at right angles to the line. Leave one edge of the empty band on each side of the line. If the line slides closer to a grain, the band must narrow. At the widest spot, the two marked grains touch the band’s edges. In this cleanly separated example, those examples are the **support vectors**. Shifting a farther point a little need not change the answer at all.\n\nMove the separator toward the lighter group. Its near edge meets one of the healthy grains sooner, so the whole empty band contracts even when the predictions stay the same. The widest band gives the toy decision more room to withstand a small measurement change before a borderline grain crosses the line.',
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
        note: 'Toy data with a vertical line. The band extends equally far from both sides of the line and stops at the closest sample.'
      }
    },
    {
      heading: 'Read the boundary as a score rule',
      text: 'For this vertical boundary, the rule can be as simple as weight minus 5. A grain at weight 4.3 gets −0.7, placing it on the healthy side. At weight 5.7, it gets +0.7 and the sorter predicts damaged. With a slanted line, the score would multiply both weight and color by adjustable numbers before adding them. The line is wherever that score equals zero.\n\nRead the score as a signed number. Its sign selects a side of the boundary, while its absolute size tells how far the measurements push that choice on the chosen scale. A 4.9 grain only scores −0.1. The rule still gives it a healthy label, but a small measurement error could change that answer.',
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
        note: 'A toy score for the first tray’s vertical boundary. The sign gives the side and zero lies on the line.'
      },
      after: 'On this scale, the absolute score equals the horizontal distance to the line. With a general score that also uses color, divide the absolute score by the length of the weight vector to get the geometric distance.'
    },
    {
      heading: 'Let a few points cross the margin',
      text: 'Now add a damaged grain that looks a lot like healthy ones. Forcing the boundary to classify every sample perfectly can produce a tiny margin or no straight-line solution. The paper’s **soft margin** gives each point a penalty for going inside the gap or crossing to the wrong side.\nA damaged grain near the boundary can be classified correctly and still be inside the band. That earns a small penalty. The damaged grain on the healthy side in the diagram falls even farther short. A tuning number C sets how expensive it is to accept such violations. A higher C leans toward fitting the training points.\n\nMove the damaged example through the boundary and then out through the purple edge on the damaged side. At the first crossing the classification changes to correct. Only at the second does its penalty disappear. Watch the slack readout to see the distinction between making the right decision and making it with the desired margin.',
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
        note:'Toy scores with the boundary at 0 and the damaged margin edge at +1. The horizontal arrow measures the shortfall from +1.'
      },
      aside: {
        title: 'How does the model balance the two goals?',
        formula: 'minimize ½‖w‖² + C Σ ξᵢ',
        body: 'The vector w sets the direction and scale of the separating line. In this normalization a smaller length ‖w‖ gives a wider margin. The nonnegative slack ξᵢ measures how far sample i falls short of its side of the margin in score units. The second term penalizes total slack.',
        ref: 'Section 3, Equation 24'
      }
    },
    {
      heading: 'Make a curved rule from a straight one',
      text: 'Suppose healthy grains tend to cluster near a typical weight and color, with damaged grains scattered all around. Add a new feature that measures squared distance from that center. A single cutoff in the new feature draws a circle on the original plot.\nFor example, a grain two units heavier and one unit darker than the center has squared distance 2² + 1² = 5. A cutoff at squared distance 9 places it inside a circle of radius 3. A **kernel** lets the SVM use a richer version of this idea. It computes the dot product between two points as if they had extra features, without filling out all those coordinates.\n\nAt radius three, compare a grain near the center with another grain farther away in a different direction. The same squared-distance calculation applies to both. This turns a ring-shaped boundary into an ordinary threshold on one derived quantity. The richer kernel then makes many derived quantities available implicitly through similarities between grains.',
      figure: {
        alt: 'A circular boundary on the original plot matches a cutoff along a new squared-distance feature.',
        label: 'Radius of the cutoff', min: 30, max: 75, step: 1, value: 48,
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
          return misses + ' of 8 toy grains on the wrong side'
        },
        note: 'Toy feature map. Each mark on the right keeps the same class as its counterpart on the left. Marks are staggered vertically for visibility.'
      }
    },
    {
      heading: 'Try it on handwritten digits',
      text: 'The authors trained ten classifiers, one per digit, and chose the digit with the largest output. On 2,000 US Postal Service test images, Table 2 reports 12.0% error with a linear boundary and 4.7% with a second-degree polynomial kernel. The inputs were 16-by-16 digit images preprocessed by centering, de-slanting and smoothing.\nWith the second-degree kernel, about 94 of the 2,000 images were wrong, compared with about 240 for the linear case. Degree six reached 4.2%, a much smaller gain over degree two. The change in boundary family mattered in this test, and increasing the degree had diminishing returns.\n\nSwitch between percentages and counts to see how much the improvement represents. Roughly 146 extra images were classified correctly at degree two compared with the linear rule on that set. A smaller difference between degrees two and six could be more sensitive to which digits happened to appear in the test sample.',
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
        note: 'Selected raw test errors from Table 2. The paper also reports degrees three, four, five and seven.'
      }
    }
  ],
  takeaway: 'A support-vector machine looks for a wide separating margin and can use a kernel to draw that boundary in a richer space.',
  check: {
    question: 'If two straight boundaries classify the first tray correctly, how does the SVM choose between them?',
    answer: 'It compares their distances to the nearest grain. The boundary that keeps the closest grain farther away has a wider margin.\n\nCompare one line whose closest grain is one unit away and another whose closest grain is half a unit away. Their full empty bands can be two units wide and one unit wide, respectively. The first has the better margin even when both assign the same labels to the training tray.'
  }
}
