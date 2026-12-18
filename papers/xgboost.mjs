export default {
  id: 'xgboost',
  title: 'XGBoost: A Scalable Tree Boosting System',
  authors: 'Tianqi Chen & Carlos Guestrin',
  source: 'https://arxiv.org/abs/1603.02754',
  year: 2016,
  intro: 'A delivery estimate says 20 minutes and the order takes 22. How can a small tree improve the estimate, and how can thousands of these trees be trained quickly?',
  sections: [
    {
      heading: 'Build a prediction by adding corrections',
      text: 'Start with a delivery estimate of 20 minutes. A small tree asks whether the route crosses a bridge. If so, one of its leaves adds three minutes. A second tree sees that the new estimate runs high at quiet times and subtracts one minute for this order. That is **boosting**. Each new tree trains against the predictions already made, and the final prediction adds the scores from all of the trees.',
      figure: {
        alt: 'A 20-minute delivery estimate moves up 3 minutes along one branch and back 1 minute along a second branch.',
        h: 235,
        draw: (v, g) => {
          const { text, circle, line, path, flow } = g
          return text(74, 42, 'Start', 23) + text(238, 42, 'Bridge?', 23) + text(408, 42, 'Quiet?', 23)
            + text(568, 42, 'Estimate', 23)
            + circle(74, 126, 40, '#dceaff')
            + text(74, 135, '20', 30, '#285db5')
            + flow(118, 126, 185, 126)
            + path('M215 65L234 84L215 103L196 84Z', '#6746ce', 3, '#e6ddff')
            + line(215, 103, 215, 118, '#6746ce', 4)
            + line(225, 97, 266, 133, '#d2cce5', 2.5)
            + circle(215, 147, 29, '#e6ddff') + text(215, 155, '+3', 24, '#6746ce')
            + circle(276, 142, 10, '#eee8ff')
            + flow(290, 126, 345, 126)
            + path('M390 65L409 84L390 103L371 84Z', '#b52e62', 3, '#ffdeeb')
            + line(390, 103, 390, 118, '#b52e62', 4)
            + line(400, 97, 441, 133, '#d2cce5', 2.5)
            + circle(390, 147, 29, '#ffdeeb') + text(390, 155, '−1', 24, '#b52e62')
            + circle(451, 142, 10, '#eee8ff')
            + flow(466, 126, 516, 126)
            + circle(568, 126, 42, '#c8f2e6') + text(568, 135, '22', 30, '#00796e')
            + text(320, 217, '20 + 3 − 1 = 22 minutes', 24)
        },
        note: 'Illustrative leaf scores. Each tree contributes one number, the score of the leaf this order reaches.'
      }
    },
    {
      heading: 'Size the correction using the mistakes',
      text: 'Suppose two bridge deliveries took six and four minutes longer than the current estimates. With squared error, a leaf serving those two deliveries would add five minutes if it only tried to fit the past. XGBoost can charge for large leaf scores. Increase that penalty and the correction shrinks. The paper also charges for extra leaves, so a split needs to improve the objective enough to earn its place.',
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
      heading: 'Learn a route for missing measurements',
      text: 'A delivery might have no bridge reading. When XGBoost considers a split, it tries sending all missing readings left and then right. It keeps the direction with the better **gain**, the improvement in the training objective. It can scan only the entries that are present, then obtain the missing group’s statistics from the totals. The same split stores its chosen direction for future missing readings.',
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
      text: 'XGBoost can sort feature values in advance and store them in blocks, so later trees can scan those values in order. The system can also test a smaller set of promising split points to handle larger data. In Table 3, both XGBoost and scikit-learn used exact greedy split search on a one-million-example Higgs event dataset. XGBoost took 0.6841 seconds per tree versus 28.51 on that machine, with nearly identical test AUC, a measure of how well the model ranks examples across decision thresholds.',
      figure: {
        alt: 'Two horizontal bars show 0.6841 seconds per XGBoost tree and 28.51 seconds per scikit-learn tree.',
        h: 236,
        draw: (v, g) => {
          const { text, line, rect } = g
          const x = n => 200 + n * 12.5
          return text(200, 32, 'Seconds per tree', 23, '#202238', 600, 'start')
            + [0, 10, 20, 30].map(n => line(x(n), 48, x(n), 171, '#e6ddff', 2)
              + text(x(n), 202, n, 22)).join('')
            + text(26, 88, 'XGBoost', 23, '#00796e', 650, 'start')
            + rect(x(0), 69, 0.6841 * 12.5, 24, '#00796e', 2)
            + text(x(0.6841) + 12, 88, '0.6841', 22, '#00796e', 650, 'start')
            + text(26, 140, 'scikit-learn', 23, '#285db5', 650, 'start')
            + rect(x(0), 121, 28.51 * 12.5, 24, '#dceaff', 4)
            + text(x(28.51) - 9, 140, '28.51', 22, '#285db5', 650, 'end')
        },
        note: 'Table 3, exact greedy methods with 500 trees. Test AUC was 0.8304 for XGBoost and 0.8302 for scikit-learn.'
      }
    }
  ],
  check: {
    question: 'If the estimator already gives accurate times for bridge routes, should the next tree still add a large positive score there?',
    answer: 'The next tree learns from the remaining errors. If those routes already have accurate estimates, a large positive correction would increase the loss.'
  }
}
