export default {
  id: 'forest',
  title: 'Random Forests',
  authors: 'Leo Breiman',
  source: 'https://www.stat.berkeley.edu/~breiman/randomforest2001.pdf',
  year: 2001,
  intro: "One apple can look good by one rule and bad by another. Imagine using Breiman’s method to train several rules on different mixes of apples and combine their votes. Follow the training and vote for a firm apple with dry speckles.",
  sections: [
    {
      heading: "What sends this apple to the keep bin?",
      text: "Ask the first rule whether the apple is firm. Yes sends it to keep. A rule built from yes-or-no questions, with a decision at the end of each route, is a **decision tree**. The second tree follows a different question. Dry speckles send it to reject. The third follows a weight question and votes keep, making the count 2 to 1.\nA real tree often follows several questions before its answer. The drawing gives each tree just one question so you can see where its vote came from.",
      figure: {
        alt: 'Three decision trees route the same apple to keep, reject and keep. The keep majority wins.',
        h: 262,label:'Votes cast so far',min:1,max:3,step:1,value:3,
        draw: (v, g) => {
          const { text, line, path, circle } = g
          const names = ['Firmness', 'Speckles', 'Weight']
          return path('M292 38Q295 9 320 24Q345 9 348 38Q347 67 320 63Q294 67 292 38Z', '#b52e62', 3, '#ffdeeb')
            + path('M319 24Q320 8 333 7', '#00796e', 3)
            + circle(309, 36, 3, '#b52e62') + circle(329, 43, 3, '#b52e62')
            + names.map((name, i) => {
              const x = [118, 320, 522][i]
              const goesLeft = i !== 1
              const picked = i>=v?'#d2cce5':goesLeft?'#00796e':'#b52e62'
              return path('M320 74Q320 89 ' + x + ' 93', '#d2cce5', 2.5)
                + text(x, 124, name, 23)
                + line(x, 138, x - 41, 173, goesLeft ? picked : '#d2cce5', i<v&&goesLeft?5:2.5)
                + line(x, 138, x + 41, 173, goesLeft ? '#d2cce5' : picked, i<v&&!goesLeft?5:2.5)
                + circle(x - 41, 183, 10, i<v&&goesLeft?'#c8f2e6':'#eee8ff', goesLeft ? picked : 'none')
                + circle(x + 41, 183, 10, i<v&&!goesLeft?'#ffdeeb':'#eee8ff', goesLeft ? 'none' : picked)
                + text(x,222,i>=v?'Pending':goesLeft?'Keep':'Reject',23,i>=v?'#61667a':picked)
            }).join('')
            + text(320, 253, ['Keep leads 1 to 0','Tied 1 to 1','Keep wins 2 to 1'][v-1],22,v===2?'#6746ce':'#00796e')
        },
        readout:v=>['The firmness tree votes keep.','The speckles tree votes reject. The running vote is tied.','The weight tree votes keep. The final vote is two keep, one reject.'][v-1],
        note: "Invented apple sorter. A bold branch follows the same apple through three separate trees."
      }
    },
    {
      heading: "Why doesn’t every tree learn the same questions?",
      text: "Label five training apples A through E. To choose practice apples for the first tree, draw one and name it, then put it back before the next draw. The list A, A, C, B, E lets A count twice and leaves D out. A list made with a full round of replacement draws is a **bootstrap sample**. Change the tree in the diagram to see how the list changes.\nBreiman also limits the choice of questions at each fork. The tree gets a new short list of properties to try there, such as weight or firmness. Two trees can see different apples and have different questions available.",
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
        note: "Invented draws. A repeated letter counts toward training each time it appears. A letter missing from the list is out of bag for that tree."
      },
      after: "For D, keep the predictions of the trees that missed it and compare them with D’s recorded label. This **out-of-bag** test lets the forest assess a case using the trees that never saw it.",
      aside: {
        title: 'Why do trees miss about a third?',
        formula: 'P(out of bag) = (1 − 1/n)ⁿ ≈ 0.368',
        body: "An apple has a chance of 1 − 1/n of being skipped on one draw. Because we replace each draw, the chance it is skipped n times is (1 − 1/n)ⁿ. It approaches 36.8% as the number of apples grows.",
        ref: 'Section 3.1'
      }
    },
    {
      heading: "Why would a tree split on speckles?",
      text: "Read tree 1’s bootstrap sample as five counted labels. A appears twice, C once, B once and E once. Firmness sends A, A and C to one side, all keep, and B and E to the other, both reject. Speckles send the two copies of A to a clean, keep leaf. C, B and E land together on the speckled side with one keep and two rejects.\nOur new apple is firm and speckled. Click through both questions before you look at the votes. Firmness takes it to three keep examples. Speckles takes it to the mixed leaf where reject wins.",
      figure: {
        alt: 'The same five training draws are sorted by firmness or speckles. Each leaf’s practice labels determine its vote for the new apple.',
        label: 'Split to try', min: 1, max: 2, step: 1, value: 1,
        h: 264,
        draw: (v, g) => {
          const {text, path, tag, circle, arrow} = g
          const groups = v === 1 ? [['Firm', ['A', 'A', 'C']], ['Soft', ['B', 'E']]] : [['Clean', ['A', 'A']], ['Speckled', ['C', 'B', 'E']]]
          const chosen = v === 1 ? 0 : 1
          return tag(320, 37, v === 1 ? 'Split by firmness' : 'Split by speckles', '#e6ddff', '#4935a0', 257, 45, 23)
            + groups.map(([name, apples], i) => {
              const x = i ? 473 : 167
              const ink = i === chosen ? '#6746ce' : '#8c879e'
              return path('M320 60V75Q320 83 ' + x + ' 97', ink, i === chosen ? 4 : 2)
                + text(x, 120, name, 24, ink)
                + apples.map((name, j) => {
                  const a = x + (j - (apples.length - 1) / 2) * 58
                  const keep = name === 'A' || name === 'C'
                  return circle(a, 151, 23, keep ? '#c8f2e6' : '#ffdeeb')
                    + text(a, 159, name, 22, keep ? '#00796e' : '#b52e62')
                }).join('')
                + text(x, 203, i ? 'Leaf votes reject' : 'Leaf votes keep', 22, i ? '#b52e62' : '#00796e')
            }).join('')
            + arrow(320, 213, 320, 230, '#6746ce', 2)
            + text(320, 255, v === 1 ? 'Firm, speckled apple → keep' : 'Firm, speckled apple → reject', 23, '#6746ce')
        },
        readout: v => v === 1 ? 'By firmness, the firm leaf has three keep labels.' : 'By speckles, the speckled leaf has one keep and two reject labels.',
        note: "Toy training data. Green marks keep and pink marks reject. The heavy branch shows where the new apple lands in each split."
      },
      after: "Click firmness again and count the mixed groups. There are none. If the tree is allowed to try both questions, it can choose firmness because each group agrees on an answer. If it can try only speckles, it learns a different rule from the same apples."
    },
    {
      heading: "When does another vote help?",
      text: "At three votes keep leads 2 to 1. Count the next two trees. Both reject, flipping the decision to 2 to 3. At seven, two more keep votes put keep ahead again. As more trees vote, one more vote makes a smaller difference to the overall share. The paper builds each new tree with a fresh random draw. A particular close vote can still change with the next draw.\nIf all the trees rely on the same misleading cue, their errors move together. Figure 1 shows the trade-off on sonar: giving each node more candidate features initially builds stronger trees, then strength levels off while correlation continues rising.",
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
        readout: v => {
          const keep = [1, 0, 1, 0, 0, 1, 1].slice(0, v).reduce((total, vote) => total + vote, 0)
          return keep + ' keep and ' + (v - keep) + ' reject. ' + (keep > v / 2 ? 'Keep wins.' : 'Reject wins.')
        },
        note: "Invented votes for one apple. Follow which votes change the leader. Figure 1 reports the feature-budget trade-off separately."
      }
    },
    {
      heading: "Which errors fell on test data?",
      text: "On the vowel data in Table 2, the selected Forest-RI variant missed 3.4% of held-out cases on average, compared with AdaBoost’s 4.1%. Think of 34 versus 41 errors per thousand predictions at those rates. On sonar the corresponding rates were 15.9% and 15.6%, a three-per-thousand gap in the other direction.\nBreiman averaged 100 runs with fresh 10% test sets for these smaller datasets. The forest used out-of-bag votes on the training cases to choose between two feature shortlist sizes. The held-out test sets then gave a separate comparison.",
      figure: {
        alt: 'A dot plot compares lower-is-better test errors for forests and AdaBoost on vowels and sonar.',
        h: 252,label:'Dataset to compare',min:1,max:2,step:1,value:1,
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
              return (i+1===v?rect(16,y-19,589,69,'none',7,'#6746ce',2):'')+text(24, y + 28, name, 23, '#202238', 600, 'start')
                + circle(x(forest), y, 8, '#00796e')
                + text(x(forest) - 14, y + 7, forest + '%', 22, '#00796e', 650, 'end')
                + rect(x(boost) - 8, y + 24, 16, 16, '#dceaff', 3, '#285db5', 2)
                + text(x(boost) - 14, y + 39, boost + '%', 22, '#285db5', 650, 'end')
            }).join('')
        },
        readout:v=>v===1?'Vowel recognition: forest 3.4%, AdaBoost 4.1%. Forest is lower by 0.7 percentage points.':'Sonar: forest 15.9%, AdaBoost 15.6%. AdaBoost is lower by 0.3 percentage points.',
        note: "Reported Table 2 test error. Forest-RI uses 100 trees and AdaBoost uses 50 in these runs. Points farther left mean fewer errors."
      }
    }
  ],
  takeaway: "A forest combines the votes of many question trees. Giving them different practice samples and different choices of questions helps them make different mistakes.",
  check: {
    question: "Trees 1 and 4 skipped D, and vote keep and reject respectively. Trees 2 and 3 both trained on D and vote keep. What can the forest report about D’s out-of-bag prediction?",
    answer: "Only trees 1 and 4 qualify. Their votes tie, so an out-of-bag prediction for D needs a tie rule or more eligible votes. Counting trees 2 and 3 would break the tie using trees that saw D’s label in training. The full forest’s prediction and this internal test are two different uses of the votes."
  }
}
