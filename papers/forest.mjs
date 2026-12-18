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
      text: 'A **decision tree** asks a series of questions, such as whether an apple has a soft patch. Each answer sends the apple down a branch. When it reaches a leaf, the tree predicts a class such as keep or reject. Breiman’s **random forest** grows many trees and gives each one vote.\nA tree’s decision depends on which questions it was trained to ask and what examples reached its leaves. Take the apple with dry speckles, firm skin and a healthy weight. Two trees keep it and one rejects it. The forest keeps it.\n\nSet the vote control to show two trees. Firmness has voted to keep and speckles have voted to reject. Adding the weight-based tree breaks the tie. Each vote represents a complete walk through its own tree, so the forest can combine three sorts of evidence without demanding that they all ask the same first question.',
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
        note: 'Toy trees shown with one question each. The bold branch marks the route taken by this apple.'
      }
    },
    {
      heading: 'Give the trees different practice sets',
      text: 'Each tree draws a fresh set of training apples, putting the chosen apple back after every draw. This **bootstrap sample** can repeat one apple and skip another. At each split, the tree also gets a random shortlist of measurements and picks the best split from that list. A different shortlist at the next split gives other measurements a chance to help.\n\nCompare the draw lists for the first two trees. An apple drawn twice occupies two entries in that tree’s training sample, so its label can count twice in the score for a split. A skipped apple counts zero. Drawing anew for each tree changes where the training evidence accumulates, even if all trees start with access to the same original basket.',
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
      after: 'Tree 1 never saw apple D, so we can ask it to classify D and compare its vote with D’s known label. Tree 2 did see D, so its vote does not count for that check. Repeating this rule over the whole forest gives each training apple a small test committee.',
      aside: {
        title: 'Why do trees miss about a third?',
        formula: 'P(out of bag) = (1 − 1/n)ⁿ ≈ 0.368',
        body: 'With n training apples and n draws, one apple is missed on a given draw with probability 1 − 1/n. Multiply that probability across the draws. For large n, the result is about 37%. The forest can test each training apple using only the trees that missed it, then count how often those votes are wrong.',
        ref: 'Section 3.1'
      }
    },
    {
      heading: 'Follow one bootstrap sample through a split',
      text: 'Follow tree 1’s five draws, A, A, C, B and E. A and C are firm, and both have keep labels. B and E are soft, with reject labels. Firmness divides the sample into two groups with no mixed labels. Speckles divide it differently. A is clean, so the clean group has two keep votes. C, B and E have speckles, giving that group one keep and two reject votes.\n\nTrace the new apple through the firmness branch and then the speckles branch. It reaches leaves with different histories: all keep training examples in one, and a reject majority in the other. Both leaves are formed from the same bootstrap sample. It was the candidate question that changed, showing why random feature choice matters alongside random sampling.',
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
        note: 'A toy one-question tree. Green circles are known keep labels and pink circles are reject labels. Bold marks the new apple’s route.'
      },
      after: 'If both options are available, the cleaner split is firmness. If only speckles is offered, that split can win instead. Our firm, speckled apple therefore gets different votes. In a deeper tree, a leaf can keep splitting while useful choices remain.'
    },
    {
      heading: 'A majority helps when errors differ',
      text: 'If every tree mistakes speckles for bruising, a larger forest will repeat the mistake. Trees trained with different data and split options can make different errors. An ensemble improves most when individual trees are reasonably good and their errors do not line up.\nBreiman links test error to both the strength of the trees and **correlation**, a measure of how their votes tend to move together. His sonar experiment in Figure 1 shows strength leveling off while correlation keeps rising as more measurements are allowed at each split.\n\nMove from three votes to five. The two incoming votes both say reject, so a two-to-one keep lead becomes a two-to-three loss. Move again to seven and the extra keep votes restore that label. More trees stabilize voting over time under the sampling assumptions, but each finite addition can still move a close result in either direction.',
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
        note: 'Illustrative votes for one apple. The winner can switch as you add trees.'
      }
    },
    {
      heading: 'How did the forest do on real data?',
      text: 'Table 2 reports 3.4% test error for the selected forest on vowel recognition and 15.9% on sonar classification. The comparison method AdaBoost, which builds trees by emphasizing earlier mistakes, reached 4.1% on vowels and 15.6% on sonar.\nBreiman averaged results over 100 runs with fresh 10% test sets for these data. Which method did better depended on the task. The forest compared two shortlist sizes and used its out-of-bag measurements to choose between them, leaving the held-out test sets for evaluation.\n\nTranslate the vowel comparison into an expected error count for the same sample size. A reduction of 0.7 percentage points is about seven fewer errors per thousand predictions. On sonar the direction reverses, though the change is only three per thousand. Those are useful interpretations of the averages, while the datasets and repeated-split procedure still determine what counts as a comparable result.',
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
        note: 'Test error on two datasets from Table 2. The paper used 100 trees for Forest-RI and 50 for AdaBoost in these comparisons.'
      }
    }
  ],
  takeaway: 'A random forest makes one prediction from trees that see different examples and try different questions.',
  check: {
    question: 'Which trees can make a prediction for apple D without having trained on it?',
    answer: 'Use only the trees that missed D in their bootstrap draws. Their majority vote gives its out-of-bag prediction.\n\nIn the illustrated draws, trees 1 and 4 skipped D, so their votes form its test committee. A tree can skip D and still train on many other apples from the same basket. Leave out the trees that did see D when you check its answer against the known label.'
  }
}
