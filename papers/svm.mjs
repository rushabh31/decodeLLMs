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
      text: 'Plot each grain at its measured weight and color. In this first tray, the two classes sit apart and several straight lines can separate them. A **support-vector machine**, or SVM, looks for the line with the largest gap to the nearest examples. This gap is the **margin**, measured at right angles to the line. The nearest grains that hold the widest gap open are the **support vectors**.',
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
      heading: 'Let a few points cross the margin',
      text: 'Now add a damaged grain that looks a lot like healthy ones. Forcing the boundary to classify every sample perfectly can produce a tiny margin or no straight-line solution. The paper’s **soft margin** gives each point a penalty for going inside the gap or crossing to the wrong side. A tuning number C sets the cost of those violations. A larger C makes violations on the training data more expensive.',
      figure: {
        alt: 'A damaged grain on the healthy side is marked as crossing a soft margin while the other samples remain separated.',
        h: 216,
        draw: (v, g) => {
          const { text, rect, circle, line, arrow } = g
          return rect(244, 22, 152, 156, '#e6ddff', 3)
            + line(244, 22, 244, 178, '#6746ce', 2)
            + line(396, 22, 396, 178, '#6746ce', 2)
            + line(320, 22, 320, 178, '#6746ce', 4)
            + [[92, 65], [127, 140], [191, 147], [244, 102]].map(([x, y]) => circle(x, y, 9, '#00796e')).join('')
            + [[202, 70], [396, 145], [457, 118], [495, 69], [554, 147]].map(([x, y]) => rect(x - 9, y - 9, 18, 18, '#b52e62', 3)).join('')
            + circle(202, 70, 16, 'none', '#b52e62', 2.5)
            + arrow(221, 70, 391, 70, '#b52e62', 3)
            + text(300, 104, 'Violation', 21, '#b52e62')
            + text(320, 205, 'One exception can leave a wide margin', 23)
        },
        note: 'Illustrative soft margin. The arrow reaches the margin edge assigned to damaged grains.'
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
      text: 'Suppose healthy grains tend to cluster near a typical weight and color, with damaged grains scattered all around. Add a new feature that measures squared distance from that center. A single cutoff in the new feature draws a circle on the original plot. A **kernel** does something related for richer sets of features. It computes the similarity you would get in a transformed feature space without building every coordinate there.',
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
      text: 'The authors trained ten classifiers, one per digit, and chose the digit with the largest output. On 2,000 US Postal Service test images, Table 2 reports 12.0% error with a linear boundary and 4.7% with a second-degree polynomial kernel. The inputs were 16-by-16 digit images preprocessed by centering, de-slanting and smoothing. Degree six reached 4.2%, a much smaller gain over degree two.',
      figure: {
        alt: 'US Postal Service test error is 12 percent at polynomial degree one, 4.7 at degree two and 4.2 at degree six.',
        h: 231,
        draw: (v, g) => {
          const { text, rect, line } = g
          const rows = [[1, 12.0, '#dceaff', '#285db5'], [2, 4.7, '#e6ddff', '#6746ce'], [6, 4.2, '#c8f2e6', '#00796e']]
          return [0, 4, 8, 12].map(n => line(177 + n * 31, 25, 177 + n * 31, 165, '#e6ddff', 2)
            + text(177 + n * 31, 195, n + '%', 21)).join('')
            + rows.map(([degree, error, fill, ink], i) => {
              const y = 48 + 47 * i
              return text(25, y + 8, 'Degree ' + degree, 23, '#202238', 600, 'start')
                + rect(177, y - 13, error * 31, 26, fill, 4)
                + text(188 + error * 31, y + 8, error.toFixed(1) + '%', 22, ink, 700, 'start')
            }).join('')
        },
        note: 'Selected raw test errors from Table 2. The paper also reports degrees three, four, five and seven.'
      }
    }
  ],
  check: {
    question: 'If two straight boundaries classify the first tray correctly, how does the SVM choose between them?',
    answer: 'It compares their distances to the nearest grain. The boundary that keeps the closest grain farther away has a wider margin.'
  }
}
