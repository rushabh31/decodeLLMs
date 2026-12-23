export default {
  id: 'xgboost',
  title: 'XGBoost: A Scalable Tree Boosting System',
  authors: 'Tianqi Chen & Carlos Guestrin',
  source: 'https://arxiv.org/abs/1603.02754v3',
  year: 2016,
  intro: "A bridge delivery takes 22 minutes. Some of the other deliveries suggest adding time for the bridge. Later ones tell us to bring an estimate back down on quiet routes. See how XGBoost learns both adjustments.",
  sections: [
    {
      heading: "How does a tree change a prediction?",
      text: "Begin with a forecast of 20 minutes. The first rule asks whether the delivery crosses a bridge. It takes this order to an endpoint, called a **leaf**, with a correction of +3 minutes. The estimate becomes 23. A second rule learns from the mistakes still left and takes this order to a leaf worth −1. The estimate is now 22 minutes.\nEach rule is a **tree** because its questions branch. Boosting trains the trees in sequence and adds one correction from each tree for this order.",
      figure: {
        alt: 'A 20-minute delivery estimate moves up 3 minutes along one branch and back 1 minute along a second branch.',
        h: 235,label:'Trees already added',min:0,max:2,step:1,value:1,
        draw: (v, g) => {
          const { text, circle, line, path, flow } = g
          const bridge=v>=1?'#6746ce':'#a39ab6', quiet=v>=2?'#b52e62':'#a39ab6'
          return text(74, 42, 'Start', 23) + text(238, 42, 'Bridge?', 23) + text(408, 42, 'Quiet?', 23)
            + text(568, 42, 'Estimate', 23)
            + circle(74, 126, 40, '#dceaff')
            + text(74, 135, '20', 30, '#285db5')
            + flow(118, 126, 185, 126)
            + path('M215 65L234 84L215 103L196 84Z', '#6746ce', 3, '#e6ddff')
            + line(215, 103, 215, 118, bridge, v>=1?4:1.5)
            + line(225, 97, 266, 133, '#d2cce5', 2.5)
            + circle(215, 147, v>=1?29:18, v>=1?'#e6ddff':'#f2f0f7') + text(215, 155, v>=1?'+3':'·', 24, bridge)
            + circle(276, 142, 10, '#eee8ff')
            + flow(290, 126, 345, 126)
            + path('M390 65L409 84L390 103L371 84Z', '#b52e62', 3, '#ffdeeb')
            + line(390, 103, 390, 118, quiet, v>=2?4:1.5)
            + line(400, 97, 441, 133, '#d2cce5', 2.5)
            + circle(390, 147, v>=2?29:18, v>=2?'#ffdeeb':'#f2f0f7') + text(390, 155, v>=2?'−1':'·', 24, quiet)
            + circle(451, 142, 10, '#eee8ff')
            + flow(466, 126, 516, 126)
            + circle(568, 126, 42, '#c8f2e6') + text(568, 135, String([20,23,22][v]), 30, '#00796e')
            + text(320, 217, ['Start with 20 minutes','20 + 3 = 23 minutes','20 + 3 − 1 = 22 minutes'][v], 24)
        },
        readout:v=>['No trees added. The base estimate is 20 minutes.','The bridge tree adds three minutes. Estimate: 23 minutes.','The quiet-time tree subtracts one minute. Estimate: 22 minutes.'][v],
        note: "Invented order and leaves. Add the base estimate and one leaf from each tree."
      }
    },
    {
      heading: "How large should a correction be?",
      text: "Two bridge deliveries actually take 26 and 24 minutes. An estimate of 20 minutes is short by 6 and 4. If one leaf must give both deliveries the same correction, that correction can split the difference. Their average is +5 minutes, which makes the average squared miss as small as possible. Squaring means multiplying each miss by itself, so a large miss costs much more than a small one.\nThe paper can also charge for a large adjustment. In the example, we add the penalty λ = 2 to the count of 2 deliveries in the denominator. The correction is (6 + 4) ÷ (2 + 2) = 2.50 minutes. Both forecasts become 22.50, leaving misses of 3.50 and 1.50 for later trees.",
      figure: {
        alt: 'Two past delivery misses average five minutes. The learned leaf correction shrinks as the penalty increases.',
        label: 'Penalty on large leaf scores (λ)', min: 0, max: 8, step: 1, value: 2,
        h: 232,
        draw: (v, g) => {
          const { text, rect, line, arrow } = g
          const correction = 10 / (2 + v)
          return text(155, 34, 'Past misses', 23) + text(468, 34, 'Leaf correction', 23)
            + line(40, 164, 590, 164, '#686982', 2.5)
            + line(40, 75, 590, 75, '#e6ddff', 2)
            + rect(77, 58, 67, 106, '#dceaff', 4)
            + rect(168, 94, 67, 70, '#dceaff', 4)
            + text(110, 88, '+6', 24, '#285db5')
            + text(201, 124, '+4', 24, '#285db5')
            + arrow(273, 121, 357, 121, '#6746ce')
            + rect(422, 164 - correction * 17.8, 92, correction * 17.8, '#c8f2e6', 4)
            + text(468, correction >= 2.5 ? 153 : 151 - correction * 17.8, '+' + correction.toFixed(2), 25, '#00796e')
            + text(155, 204, 'Minutes late', 23, '#285db5')
            + text(468, 204, 'Minutes to add', 23, '#00796e')
        },
        readout: v => 'This leaf adds ' + (10 / (2 + v)).toFixed(2) + ' minutes to the current estimate',
        note: "Change the penalty while keeping the two delivery misses fixed. The stronger the penalty, the smaller the correction Equation 5 gives."
      },
      aside: {
        title: 'What does a leaf add?',
        formula: 'w* = −G / (H + λ)',
        body: "For half-squared error the gradient is prediction minus actual and curvature is 1. Here the two gradients sum to G = −10 and the curvatures sum to H = 2. The best leaf is −G/(H + λ), giving 2.50 when λ = 2.",
        ref: 'Equations 4–7'
      }
    },
    {
      heading: "Does the bridge split justify a leaf?",
      text: "Start with one leaf for all five orders. The split in the drawing puts three late orders on the left and two early orders on the right. Opposing misses would partly cancel if they shared a leaf. Splitting gives each side its own correction and therefore a better fit.\nEquation 7 compares the two optimal leaf objectives with the single parent objective, then charges γ for the one extra leaf. Move the charge from 25 to 26. The break-even marker at about 25.17 lies between them, where the split’s training benefit equals its additional complexity cost.",
      figure: {
        alt: 'A parent leaf becomes two leaves with separate predictions, and increasing the charge for an extra leaf makes the split gain fall.',
        label: 'Charge for adding a leaf (γ)', min: 0, max: 30, step: 1, value: 5,
        h: 259,
        draw: (v, g) => {
          const {text, path, tag, circle, line} = g
          const gain = 151 / 6 - v
          const point = 111 + (418 * v) / 30
          const ink = gain > 0 ? '#00796e' : '#b52e62'
          return tag(320, 37, 'One leaf · +1.33 min', '#e6ddff', '#4935a0', 290, 46, 23)
            + path('M320 64V85Q320 91 147 104M320 85Q320 91 493 104', '#6746ce', 3)
            + tag(147, 132, 'Bridge · +3.50 min', '#c8f2e6', '#00796e', 249, 47, 23)
            + tag(493, 132, 'No bridge · −2.00 min', '#dceaff', '#285db5', 271, 47, 22)
            + line(111, 179, 529, 179, '#e6ddff', 2)
            + line(111, 179, point, 179, ink, 3)
            + circle(point, 179, 6, ink)
            + line(111 + (418 * (151/6)) / 30, 173, 111 + (418 * (151/6)) / 30, 185, '#6746ce', 2)
            + text(320, 213, '25.17 − ' + v + ' = ' + gain.toFixed(2), 26, ink)
            + text(320, 247, gain > 0 ? 'Split improves the objective' : 'Leave the node unsplit', 23, ink)
        },
        readout: v => {
          const gain = 151 / 6 - v
          return 'Gain ' + gain.toFixed(2) + '. ' + (gain > 0 ? 'Split the leaf.' : 'Keep one leaf.')
        },
        note: "Invented split using λ = 1. The missing bridge reading goes left in this comparison. Move γ to see where the net gain crosses zero."
      },
      after: "The late group has total miss +14 across three orders, so its score is +14/(3 + 1) = 3.50. The early group has −6 across two, giving −6/(2 + 1) = −2.00. At charge 5, net gain is about 20.17 by Equation 7."
    },
    {
      heading: "What if the bridge sensor missed this order?",
      text: "Keep the proposed bridge split and route all missing readings left once, then right once. The invented order with no reading ran four minutes late. Putting it with the known late routes makes the left group’s correction more useful and gives the greater gain. XGBoost records that direction as part of the learned split.\nThe sorted scan only needs known entries. Subtract their totals from the parent totals to recover the missing group. On a new order an absent signal follows the saved branch. If the causes of missing information change, the learned default may become less useful.",
      figure: {
        alt: 'Several known bridge readings take their normal branches. One missing reading follows the selectable default branch which changes the split gain.',
        label: 'Default branch for missing readings', min: 0, max: 1, step: 1, value: 0,
        h: 247,
        draw: (v, g) => {
          const { text, circle, rect, path, flow, line } = g
          const routes = [151, 489]
          const x = routes[v]
          const gain = v ? 11.83 : 25.17
          return text(240, 36, 'Bridge reading', 23)
            + circle(510, 28, 17, '#ffe1bd')
            + text(510, 36, '?', 23, '#c34e0e')
            + text(534, 36, 'Missing', 22, '#c34e0e', 600, 'start')
            + path('M318 59L346 81L318 103L290 81Z', '#6746ce', 3, '#e6ddff')
            + path('M301 97Q254 133 151 145M335 97Q383 133 489 145', '#6746ce', 3)
            + path('M510 47Q510 74 355 81', '#c34e0e', 2.5)
            + flow(318, 102, x, 143, '#c34e0e', 3)
            + rect(46, 146, 210, 53, '#c8f2e6', 11)
            + rect(384, 146, 210, 53, '#dceaff', 11)
            + text(151, 181, 'Bridge', 24, '#00796e')
            + text(489, 181, 'No bridge', 24, '#285db5')
            + line(267, 172, 373, 172, '#e6ddff', 2)
            + text(320, 228, 'Split gain ' + gain.toFixed(2), 23, '#c34e0e')
        },
        readout: v => v ? 'Missing goes right · Gain 11.83' : 'Missing goes left · Gain 25.17',
        note: "Invented gains from Equation 7 with λ = 1 and no per-leaf charge. Both possible defaults are evaluated."
      }
    },
    {
      heading: "How does it avoid repeatedly sorting the same column?",
      text: "During exact split search, keep running totals of the numbers that describe how the loss changes, while reading a sorted column as the dividing point crosses each row. The old right-side row now contributes to the left. Pre-sorted blocks let another tree reuse that ordering. Approximate search goes further by testing selected dividing points rather than all candidate gaps.\nTable 3 times exact greedy training on one million Higgs events. XGBoost takes 0.6841 seconds per tree and the scikit-learn implementation takes 28.51, while test AUC is 0.8304 versus 0.8302. AUC summarizes how well the models rank signal above background over thresholds.",
      figure: {
        alt: 'Two horizontal bars show 0.6841 seconds per XGBoost tree and 28.51 seconds per scikit-learn tree.',
        h: 236,label:'Benchmark measure',min:1,max:2,step:1,value:1,
        draw: (v, g) => {
          const { text, line, rect } = g
          const time=v===1, scale=time?12.5:375, a=time?.6841:.8304,b=time?28.51:.8302
          const x=n=>200+n*scale
          return text(200, 32, time?'Seconds per tree':'Test AUC',23, '#202238', 600, 'start')
            + (time?[0,10,20,30]:[0,.25,.5,.75,1]).map(n => line(x(n), 48, x(n), 171, '#e6ddff', 2)
              + text(x(n), 202, n, 22)).join('')
            + text(26, 88, 'XGBoost', 23, '#00796e', 650, 'start')
            + rect(x(0), 69, a*scale, 24, '#00796e', 2)
            + text(x(a)+12,88,a.toFixed(4), 22, '#00796e', 650, 'start')
            + text(26, 140, 'scikit-learn', 23, '#285db5', 650, 'start')
            + rect(x(0), 121, b*scale, 24, '#dceaff', 4)
            + text(x(b)-9,140,b.toFixed(time?2:4), 22, '#285db5', 650, 'end')
        },
        readout:v=>v===1?'XGBoost required 0.6841 seconds per tree versus 28.51 for scikit-learn.':'The test AUCs were 0.8304 for XGBoost and 0.8302 for scikit-learn.',
        note: "Reported exact-greedy comparison, 500 trees, on the Table 3 machine. The timing and test AUC tabs measure different aspects of the same comparison."
      },
      after: "The two programs nearly tie on how well they rank test cases. They take very different amounts of time to build each tree on the machine the authors tested."
    }
  ],
  takeaway: "Every new tree corrects the forecast left by the previous trees. Putting readings in order lets XGBoost check new questions without repeatedly sorting the same column.",
  check: {
    question: "A leaf serves two bridge trips. One was two minutes late and the other two minutes early. With half-squared error and λ = 2, what correction does the leaf learn?",
    answer: "The misses sum to zero, so the optimal shared correction is 0/(2 + 2) = 0. The two routes could still benefit from separate corrections if some candidate feature divides them into groups with opposite misses and pays for the extra leaf."
  }
}
