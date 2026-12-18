export default {
  id: 'xgboost',
  title: 'XGBoost: A Scalable Tree Boosting System',
  authors: 'Tianqi Chen & Carlos Guestrin',
  source: 'https://arxiv.org/abs/1603.02754v3',
  year: 2016,
  intro: 'A delivery estimate says 20 minutes and the order takes 22. How can a small tree improve the estimate, and how can thousands of these trees be trained quickly?',
  sections: [
    {
      heading: 'Build a prediction by adding corrections',
      text: 'Start with a delivery estimate of 20 minutes. A small tree asks whether the route crosses a bridge. If so, one of its leaves adds three minutes. A second tree sees that the new estimate runs high at quiet times and subtracts one minute for this order. That is **boosting**. Each new tree trains against the predictions already made, and the final prediction adds the scores from all of the trees.\n\nWatch the estimate after each addition. The trees each ask questions about the same order, but the answer from a leaf is a number of minutes to add or subtract. The first leaf adds three, carrying the running estimate to 23. The later tree has been trained on errors left by earlier predictions, so that one can learn to take a minute back.',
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
        note: 'Illustrative leaf scores. Each tree contributes one number, the score of the leaf this order reaches.'
      }
    },
    {
      heading: 'Size the correction using the mistakes',
      text: 'Suppose two bridge deliveries took six and four minutes longer than the current estimates. With squared error, a leaf serving those two deliveries would add their average miss, five minutes, before any penalty. XGBoost can charge for large leaf scores. Increase that penalty and the correction shrinks.\nAt a penalty of 2, the leaf adds 2.50 minutes. A delivery currently predicted at 20 minutes moves to 22.50. The two bridge deliveries that took 26 and 24 minutes are now just 3.50 and 1.50 minutes above their predictions. A later tree learns from those new misses.\n\nIf the correction were five minutes, the first order would go from six minutes late to one minute late and the second would go from four minutes late to one minute early. Each change reduces the squared error. The extra cost for correction size balances those gains. Move the control up and see both estimates move less, leaving larger positive misses for later rounds.',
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
        note: 'Toy example calculated with Equation 5 and half squared error. Only the leaf penalty changes.'
      },
      aside: {
        title: 'What does a leaf add?',
        formula: 'w* = −G / (H + λ)',
        body: 'G adds the slopes of the loss for the examples in a leaf. H adds their curvatures, which describe how quickly those slopes change. For half squared error, each slope is predicted minus actual time, and each curvature is 1. Here G is −10 and H is 2. The multiplier λ adds a penalty for large scores.',
        ref: 'Equations 4–7'
      }
    },
    {
      heading: 'Decide whether a branch earns its cost',
      text: 'A new tree begins with one leaf that could adjust every delivery by the same amount. Splitting on the bridge reading lets one leaf add minutes and the other take minutes away. Does that fit improve enough to justify the extra leaf? XGBoost compares the best scores on both sides with the best single score before the split. It then subtracts a charge, γ, for adding a leaf.\n\nThe split question builds two groups with different corrections. Count the fixed charge once for the new leaf, because replacing one leaf with two increases the total by one. Slide the charge until it approaches the gain before the charge. The marker shows where the training improvement and the additional leaf cost cancel. A different question could still earn a split.',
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
        note: 'Toy split with λ = 1. The two known bridge trips and one missing reading go left here. The marker on the charge line shows where the gain reaches zero. The next figure compares the missing routes.'
      },
      after: 'These leaf scores use the same rule as above. The left branch has three deliveries whose misses add to +14 minutes, giving +14 ÷ (3 + 1) = +3.50. The right branch has two deliveries whose misses add to −6 minutes, giving −6 ÷ (2 + 1) = −2.00. With the figure’s charge of 5, the gain is about 20.17, so the split helps.'
    },
    {
      heading: 'Learn a route for missing measurements',
      text: 'A delivery might have no bridge reading. When XGBoost considers a split, it tries sending all missing readings left and then right. In our example the missing delivery took four minutes longer than predicted. Grouping it with the other late deliveries yields a larger **gain**, the improvement in the training objective.\nIt can scan only the entries that are present. Subtract their combined statistics from the total to get the statistics for the missing group. The same split stores its chosen direction for future missing readings.\n\nAt prediction time, an unread bridge sensor does not reveal whether a bridge was present. The learned branch is a useful default chosen because it helped on similar training cases with missing values. If missing readings usually came from late deliveries in the training set, they can be routed with the late group. A new reason for missing readings could change that pattern.',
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
        note: 'Toy gains from Equation 7 with λ = 1 and no extra leaf charge. The better split sends missing readings left.'
      }
    },
    {
      heading: 'Make the split search fast enough',
      text: 'XGBoost can sort feature values in advance and store them in blocks, so later trees can scan those values in order. An exact search tests each candidate gap between sorted values. An approximate search groups values into ranges and tests fewer dividing points. These choices matter because training repeats the search at many branches across many trees.\nIn Table 3, both XGBoost and scikit-learn used exact greedy split search on a one-million-example Higgs event dataset. XGBoost took 0.6841 seconds per tree versus 28.51 on that machine, with nearly identical test AUC, a measure of how well the model ranks examples across decision thresholds.\n\nSuppose a distance column is already sorted. You can move a divider along it, carrying the totals from the left side and moving one row’s contribution at a time. The system avoids rebuilding a sorted view at every tree. This is one way the implementation changes the time per tree while retaining the objective and still checking the same candidate gaps in an exact scan.',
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
        note: 'Table 3, exact greedy methods with 500 trees. Test AUC was 0.8304 for XGBoost and 0.8302 for scikit-learn.'
      },
      after: 'The near tie on AUC makes speed the main difference in this experiment. Both systems used the exact search here. The paper measured these implementations on one machine, so the timings describe that setup.'
    }
  ],
  takeaway: 'XGBoost trains each tree to correct the current predictions and uses penalties to decide how large and complex the correction should be.',
  check: {
    question: 'If the estimator already gives accurate times for bridge routes, should the next tree still add a large positive score there?',
    answer: 'The next tree learns from the remaining errors. If those routes already have accurate estimates, a large positive correction would increase the loss.\n\nSuppose two bridge deliveries are now predicted within a few seconds of their actual times. Their signed errors can nearly cancel, so a leaf serving them gets little reason to make a positive adjustment. If the same leaf also serves consistently late deliveries, any correction it learns is shared across that mixed group.'
  }
}
