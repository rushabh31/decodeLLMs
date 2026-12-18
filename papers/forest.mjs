export default {
  id: 'forest',
  title: 'Random Forests',
  authors: 'Leo Breiman',
  source: 'https://www.stat.berkeley.edu/~breiman/randomforest2001.pdf',
  year: 2001,
  intro: 'One decision tree sends a speckled apple to the reject bin. Another keeps it. How can pooling many such decisions make an apple sorter more reliable?',
  sections: [
    {
      heading: 'Ask several trees about one apple',
      text: 'A **decision tree** asks a series of questions, such as whether an apple has a soft patch. Each answer sends the apple down a branch. When it reaches a leaf, the tree predicts a class such as keep or reject. Breiman’s **random forest** grows many trees and gives each one vote. Take the apple with dry speckles, firm skin and a healthy weight. Two trees keep it and one rejects it. The forest keeps it.',
      figure: {
        alt: 'Three decision trees route the same apple to keep, reject and keep. The keep majority wins.',
        h: 262,
        draw: (v, g) => {
          const { text, line, path, circle } = g
          const names = ['Firmness', 'Speckles', 'Weight']
          return path('M292 38Q295 9 320 24Q345 9 348 38Q347 67 320 63Q294 67 292 38Z', '#b52e62', 3, '#ffdeeb')
            + path('M319 24Q320 8 333 7', '#00796e', 3)
            + circle(309, 36, 3, '#b52e62') + circle(329, 43, 3, '#b52e62')
            + names.map((name, i) => {
              const x = [118, 320, 522][i]
              const goesLeft = i !== 1
              const picked = goesLeft ? '#00796e' : '#b52e62'
              return path('M320 74Q320 89 ' + x + ' 93', '#d2cce5', 2.5)
                + text(x, 124, name, 23)
                + line(x, 138, x - 41, 173, goesLeft ? picked : '#d2cce5', goesLeft ? 5 : 2.5)
                + line(x, 138, x + 41, 173, goesLeft ? '#d2cce5' : picked, goesLeft ? 2.5 : 5)
                + circle(x - 41, 183, 10, goesLeft ? '#c8f2e6' : '#eee8ff', goesLeft ? picked : 'none')
                + circle(x + 41, 183, 10, goesLeft ? '#eee8ff' : '#ffdeeb', goesLeft ? 'none' : picked)
                + text(x, 222, goesLeft ? 'Keep' : 'Reject', 23, picked)
            }).join('')
            + text(320, 253, 'Keep wins 2 to 1', 22, '#00796e')
        },
        note: 'Toy trees shown with one question each. The bold branch marks the route taken by this apple.'
      }
    },
    {
      heading: 'Give the trees different practice sets',
      text: 'Each tree draws a fresh set of training apples, putting the chosen apple back after every draw. This **bootstrap sample** can repeat one apple and skip another. At each split, the tree also gets a random shortlist of measurements and picks the best split from that list. A different shortlist at the next split gives other measurements a chance to help.',
      figure: {
        alt: 'For each toy tree, five draws are connected to the original apples by color. Apples never drawn are highlighted as out of bag.',
        label: 'Tree to inspect', min: 1, max: 4, step: 1, value: 1,
        h: 245,
        draw: (v, g) => {
          const { text, path, circle, rect } = g
          const draws = [[0, 0, 2, 1, 4], [1, 2, 1, 3, 3], [4, 3, 0, 3, 2], [1, 4, 2, 4, 0]][v - 1]
          const labels = ['A', 'B', 'C', 'D', 'E']
          const colors = ['#6746ce', '#285db5', '#00796e', '#b52e62', '#c34e0e']
          const fills = ['#e6ddff', '#dceaff', '#c8f2e6', '#ffdeeb', '#ffe1bd']
          const xs = [218, 306, 394, 482, 570]
          return text(24, 51, 'Training', 23, '#202238', 600, 'start')
            + text(24, 79, 'apples', 23, '#202238', 600, 'start')
            + text(24, 156, 'Tree’s', 23, '#202238', 600, 'start')
            + text(24, 185, 'draws', 23, '#202238', 600, 'start')
            + draws.map((j, i) => path('M' + xs[j] + ' 74 C' + xs[j] + ' 109 ' + xs[i] + ' 115 ' + xs[i] + ' 141', colors[j], 2.5)).join('')
            + labels.map((letter, j) =>
              (draws.includes(j) ? '' : rect(xs[j] - 32, 18, 64, 61, '#fff', 10, '#202238', 2))
              + circle(xs[j], 49, 22, fills[j]) + text(xs[j], 57, letter, 23, colors[j])
            ).join('')
            + draws.map((j, i) => circle(xs[i], 165, 22, fills[j]) + text(xs[i], 173, labels[j], 23, colors[j])).join('')
            + text(404, 225, 'Outlined apples are out of bag', 22)
        },
        readout: v => 'Out of bag · ' + ['D', 'A and E', 'B', 'D'][v - 1],
        note: 'Toy bootstrap samples. Change the tree to see which of the five apples it missed.'
      },
      aside: {
        title: 'Why do trees miss about a third?',
        formula: 'P(out of bag) = (1 − 1/n)ⁿ ≈ 0.368',
        body: 'With n training apples and n draws, one apple is missed on a given draw with probability 1 − 1/n. Multiply that probability across the draws. For large n, the result is about 37%. The forest can test each training apple using only the trees that missed it, then count how often those votes are wrong.',
        ref: 'Section 3.1'
      }
    },
    {
      heading: 'A majority helps when errors differ',
      text: 'If every tree mistakes speckles for bruising, a larger forest will repeat the mistake. Trees trained with different data and split options can make different errors. Breiman links test error to both the strength of the trees and **correlation**, how similarly they vote. His sonar experiment in Figure 1 shows strength leveling off while correlation keeps rising as more measurements are allowed at each split.',
      figure: {
        alt: 'As votes are added for a toy apple, the keep and reject totals change and the majority can switch.',
        label: 'Number of trees voting', min: 1, max: 7, step: 2, value: 3,
        h: 222,
        draw: (v, g) => {
          const { text, rect, circle, path } = g
          const vote = [true, false, true, false, false, true, true]
          const keeps = vote.slice(0, v).filter(Boolean).length
          return vote.map((keep, i) => {
            const x = 59 + i * 87
            const active = i < v
            const fill = !active ? '#f3f2f7' : keep ? '#c8f2e6' : '#ffdeeb'
            const ink = !active ? '#8b899b' : keep ? '#00796e' : '#b52e62'
            return text(x, 36, i + 1, 23, ink)
              + rect(x - 35, 52, 70, 69, fill, 12)
              + path('M' + (x - 14) + ' 97L' + x + ' 82L' + (x + 14) + ' 97M' + x + ' 82V67', ink, 2.5)
              + circle(x + (keep ? -14 : 14), 98, 5, active ? ink : '#d2cce5')
            }).join('')
            + text(130, 155, 'Keep', 23, '#00796e')
            + text(130, 187, keeps, 27, '#00796e')
            + text(510, 155, 'Reject', 23, '#b52e62')
            + text(510, 187, v - keeps, 27, '#b52e62')
            + rect(239, 150, 162, 51, keeps > v / 2 ? '#c8f2e6' : '#ffdeeb', 12)
            + text(320, 183, keeps > v / 2 ? 'Keep wins' : 'Reject wins', 23, keeps > v / 2 ? '#00796e' : '#b52e62')
        },
        note: 'Illustrative votes for one apple. The winner can switch as you add trees.'
      }
    },
    {
      heading: 'How did the forest do on real data?',
      text: 'Table 2 reports 3.4% test error for the selected forest on vowel recognition and 15.9% on sonar classification. The comparison method AdaBoost, which builds trees by emphasizing earlier mistakes, reached 4.1% on vowels and 15.6% on sonar. Breiman averaged results over 100 runs with fresh 10% test sets for these data. Which method did better depended on the task.',
      figure: {
        alt: 'A dot plot compares lower-is-better test errors for forests and AdaBoost on vowels and sonar.',
        h: 252,
        draw: (v, g) => {
          const { text, line, circle, rect } = g
          const x = n => 161 + n * 24
          return circle(50, 31, 8, '#00796e') + text(69, 39, 'Forest', 23, '#00796e', 650, 'start')
            + rect(180, 23, 16, 16, '#dceaff', 3, '#285db5', 2)
            + text(208, 39, 'AdaBoost', 23, '#285db5', 650, 'start')
            + [0, 4, 8, 12, 16, 18].map(n => line(x(n), 63, x(n), 207, '#e6ddff', 2)
              + text(x(n), 237, n + '%', 21)).join('')
            + [['Vowel', 3.4, 4.1], ['Sonar', 15.9, 15.6]].map(([name, forest, boost], i) => {
              const y = 83 + i * 73
              return text(24, y + 28, name, 23, '#202238', 600, 'start')
                + circle(x(forest), y, 8, '#00796e')
                + text(x(forest) - 14, y + 7, forest + '%', 22, '#00796e', 650, 'end')
                + rect(x(boost) - 8, y + 24, 16, 16, '#dceaff', 3, '#285db5', 2)
                + text(x(boost) - 14, y + 39, boost + '%', 22, '#285db5', 650, 'end')
            }).join('')
        },
        note: 'Test error on two datasets from Table 2. The paper used 100 trees for Forest-RI and 50 for AdaBoost in these comparisons.'
      }
    }
  ],
  check: {
    question: 'Which trees can make a prediction for apple D without having trained on it?',
    answer: 'Use only the trees that missed D in their bootstrap draws. Their majority vote gives its out-of-bag prediction.'
  }
}
