export default [
  {
    heading: 'Why does a wider margin mean smaller weights?',
    ref: '§2.1 · Equations 6–14 · Figure 2',
    page: 5,
    text: 'A linear score has the form f(x) = w · x + b. The direction w tells us which way the score rises, and b shifts the line. A point on the boundary has score zero.\n\nThe same boundary results if we double both w and b. Cortes and Vapnik fix that ambiguity by requiring every cleanly separated training point to have a signed score of at least 1. The two margin edges are 2/‖w‖ units apart. Making ‖w‖ smaller widens the margin.\nTake two toy grains at weights 4 and 6, one from each class. The centered rule f(x) = x − 5 gives scores −1 and +1, with a margin band of width 2. Move the boundary to 4.5. The healthy grain is now only half a unit away, so we have to double the score’s slope to give it score −1. The normalized margin band shrinks to width 1.\n\nA vector is an ordered list of coordinates. The weight vector here contains the multiplier on weight and the multiplier on color. Move the example grain in the direction of that vector and the score increases as quickly as possible for the distance moved. A movement along the line leaves the score unchanged. The geometric margin is measured along the first direction because it crosses the boundary at a right angle.\n\nThe normalization is needed because the choice of labels alone cannot determine a numerical scale. Multiplying the score by two would make every score farther from zero without moving the boundary. Fixing the target signed score at one makes the magnitude meaningful across candidate boundaries. The closest examples then determine how steep a correctly normalized score must be.',
  },
  {
    heading: 'How much does a mistake cost?',
    ref: '§3 · Equations 21–24',
    page: 8,
    text: 'For a damaged grain, the margin target is f(x) ≥ 1. A damaged grain with score 0.4 is on the correct side, but has slack 0.6 because it falls short of the margin. At −0.2 it is on the wrong side and its slack is 1.2.\n\nFor a healthy grain, reverse the score’s sign before checking the same threshold. In modern terms the slack at its smallest allowed value is the **hinge loss**, max(0, 1 − y f(x)), with labels y equal to +1 or −1.\nThe soft-margin optimizer trades the sum of these violations against the squared length of w. Increasing C makes violations more expensive. It can improve the fit to genuine hard cases, and it can pull the boundary toward mislabeled examples. The soft-margin construction is one of the paper’s main extensions to earlier work on perfectly separable classes.\n\nRead “signed” as turning the score to face the correct label’s side. For a healthy grain, a score of −0.4 becomes +0.4 after multiplying by the label −1, leaving slack 0.6. For a damaged grain the original +0.4 already has that sign. The same gap arithmetic works for both classes.\n\nThe trade-off matters because a model can move the line to relieve one sample’s slack at the expense of other grains. Raising C puts more weight on several such savings. If the disputed grain has an incorrect label in the data, paying extra to fit it can be counterproductive on later trays. A validation set can help choose the setting under the actual mix of noise and overlap.',
    figure: {
      h: 216,
      alt: 'A damaged example moves along the score axis. Slack begins at 0 when its score reaches 1.',
      label: 'Score for a damaged grain',
      min: -1, max: 2, step: 0.1, value: 0.4,
      draw: (v, g) => {
        const {text, line, circle, rect} = g
        const x = value => 79 + (value + 1) * 159
        const slack = Math.max(0, 1 - v)
        return rect(79, 52, 159, 62, '#ffdeeb', 0)
          + rect(238, 52, 159, 62, '#e6ddff', 0)
          + rect(397, 52, 159, 62, '#c8f2e6', 0)
          + text(156, 36, 'Wrong side', 22, '#b52e62')
          + text(317, 36, 'In margin', 22, '#6746ce')
          + text(478, 36, 'Past margin', 22, '#00796e')
          + line(79, 90, 556, 90)
          + circle(x(v), 90, 10, '#202238', '#fff', 2)
          + [-1, 0, 1, 2].map(n => text(x(n), 146, n, 22)).join('')
          + text(320, 190, 'Slack = ' + slack.toFixed(1), 25, '#6746ce')
      },
      readout: v => 'Slack is ' + Math.max(0, 1 - v).toFixed(1) + '. ' + (v < 0 ? 'The grain is misclassified.' : v === 0 ? 'The grain is on the decision boundary.' : v < 1 ? 'The grain is on the right side but inside the margin.' : 'The grain reaches its margin.'),
      note: 'Toy scores in the paper’s margin normalization.'
    }
  },
  {
    heading: 'How do support vectors become the prediction rule?',
    ref: '§§2.1–2.2 and 5.1 · Figures 3–4',
    page: 6,
    text: 'The optimization can be rewritten so that each training grain gets a coefficient α. The solution for w is a signed sum of training feature vectors, with sign given by each grain’s class and magnitude given by α. Grains whose coefficient is zero disappear from the sum. In the hard-margin case, nonzero coefficients belong to boundary points. With a soft margin, points inside the margin, including mistakes, can also contribute.\nThe prediction uses a dot product between the new grain and this sum. Distribute the dot product over the sum and it becomes a set of comparisons between the new grain and the support vectors. The paper’s network diagram uses this form. In the radial-kernel exercise, move the test grain toward a support point.\n\nIts contribution increases in magnitude as the distance shrinks. The opposite-signed contributions cancel exactly at the midpoint in this two-point example. The paper’s training method solves smaller optimization problems over candidate support points, then checks other examples for violated conditions. This is a way to avoid solving every intermediate step with the full training set at once.\n\nTake the two-point radial example. One support point contributes a positive amount when the new grain resembles it. The other contributes a negative amount when the new grain resembles that other point. A radial comparison depends on distance, so moving around either training point at the same distance would leave that point’s contribution unchanged. In the one-dimensional sketch you can see the signs opposing each other before they are summed.\n\nA support vector is therefore both a description of the geometry during training and part of the saved prediction rule afterward. A grain that has coefficient zero is absent from that rule. If the fit changes after new data arrive, a previously inactive example can become important and change the set that must be consulted.',
  },
  {
    heading: 'Compute an expanded dot product without expanding the points',
    ref: '§§4–5.2 · Equation 39',
    page: 13,
    text: 'A quadratic kernel illustrates what the trick saves. Take two toy grains with feature rows u = [2, 1] and v = [1, 1]. Their ordinary dot product is 3, so the polynomial kernel (u · v + 1)² returns 16.\n\nThe same answer comes from mapping each row [a, b] to [a², √2ab, b², √2a, √2b, 1] and taking the six-coordinate dot product. This identity comes from expanding the square. The kernel evaluates that expanded comparison using just the two coordinates already available.\nBecause prediction needs only comparisons with support vectors, we can substitute valid kernels throughout the training and prediction calculations. The paper discusses conditions a kernel must satisfy to correspond to a dot product, as well as polynomial, radial basis and certain neural-network forms. An arbitrary similarity score need not have that property.\n\nCompute the two mapped rows explicitly. The first begins [4, 2√2, 1] and the second begins [1, √2, 1]. Their products sum to 4 + 4 + 1 = 9, which is the squared ordinary dot product. The remaining three products contribute 4 + 2 + 1 = 7. Together they give 16, the same as squaring 3 + 1.\n\nThe √2 terms account for cross-products appearing twice when you square a sum. The shorter kernel formula carries out the same comparison without explicitly making every coordinate. At higher degrees or with more input features, the number of combination terms grows quickly, so the difference in work is larger than in this two-coordinate illustration.',
    after: 'This is why a linear rule in the expanded features can draw a curved boundary in the original measurements. The kernel saves explicit feature expansion. It still costs time to compare the test point against the support vectors.'
  },
  {
    heading: 'What did the digit studies establish?',
    ref: '§§5.3, 6.2.1 and 6.2.2 · Tables 2–3 · Figure 9',
    page: 16,
    text: 'For the USPS experiment, the paper trains one classifier per digit. Each separates that digit from all others, and the largest of the ten scores determines the final label. A larger degree increases the implied feature space rapidly, while the measured error changes little beyond degree two. The support counts in Table 2 are averages per binary classifier. They do not count the total number of coefficients in the expanded space.\n\nFor an image of the digit seven, the seven-class classifier should give it a high score against the negatives it saw in training. The other digit classifiers also score the same image. The prediction depends on the competition among all ten scores, so a change in one binary classifier can affect errors for images from several groups.\n\nA degree-two kernel admits pairwise interactions among input features. That can help when two stroke positions together identify a digit more clearly than either one alone. The original study’s measured performance also depends on image preprocessing, the train/test examples and the fitting configuration. It cannot say that degree two will capture the best interactions for every image collection.',
    table: [
      ['Polynomial degree', 'USPS test error', 'Mean support count', 'Feature dimension, as reported'],
      ['1', '12.0%', '200', '256'],
      ['2', '4.7%', '127', '≈33,000'],
      ['3', '4.4%', '148', '≈10⁶'],
      ['4', '4.3%', '165', '≈10⁹'],
      ['5', '4.3%', '175', '≈10¹²'],
      ['6', '4.2%', '185', '≈10¹⁴'],
      ['7', '4.3%', '190', '≈10¹⁶'],
    ],
    after: 'In a separate NIST benchmark of 60,000 training images and 10,000 test images, the fourth-degree classifier used no preprocessing and reached 1.1% error across ten labels. The paper’s support-vector bound in Equation 5 concerns expected binary error for the optimal separator in the separable case. It is not a promise that the USPS classifier’s error equals its support fraction or that a larger degree will always generalize well.'
  },
]
