export default [
  {
    heading: 'Why does a wider margin mean smaller weights?',
    ref: '§2.1 · Equations 6–14 · Figure 2',
    page: 5,
    text: "For a linear score f(x) = w · x + b, the decision is the sign of f. Multiply w and b by 2 and the label at each point stays fixed. To compare margins, set the closest scores to reach a prescribed magnitude of 1. The two score levels −1 and +1 then lie 2/‖w‖ units apart along the normal to the boundary. A smaller ‖w‖ leaves a wider geometric band.\nTry two invented grains at weights 4 and 6. Choose f(x) = x − 5. Their scores are −1 and +1 and the margin band is 2 units across. Move the line to 4.5 and initially preserve the slope. The scores are −0.5 and +1.5. To satisfy the target on the closer grain, multiply both terms of f(x) = x − 4.5 by 2. The closest scores become −1 and +3. The ±1 band now goes from 4 to 5, just one unit across. Moving the line changed the band; scaling made the comparison consistent.",
  },
  {
    heading: 'How much does a mistake cost?',
    ref: '§3 · Equations 21–24',
    page: 8,
    text: "To measure a grain’s margin, first face its score toward the side of its true label by computing y f(x), where y is +1 for damaged and −1 for healthy. A damaged grain scored +0.4 and a healthy grain scored −0.4 both have signed score +0.4. The margin target is 1, so either falls short by 0.6. If a damaged grain gets −0.2, it falls 1.2 below the target. In the linear-slack case, the smallest slack that absorbs the shortfall is max(0, 1 − y f(x)), the hinge loss. The plotted examples use that case.\n\nUsing σ = 1 and F(u) = u in Equation 24, the soft-margin objective trades half the squared weight length against C times the sum of slack. If moving the boundary saves 0.6 slack on a mislabeled grain and costs 0.1 apiece on several correctly labeled neighbors, increasing C makes whichever movement saves more total slack more attractive. That can help genuine hard cases and hurt when training labels are wrong. Validation can show which weight on violations works for the mixture of overlap and label errors in a particular tray.",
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
      note: "Invented damaged-grain scores and the linear-slack hinge loss. Near 0 the class decision changes. Between 0 and 1 the predicted class can be correct while the grain still incurs slack."
    }
  },
  {
    heading: 'How do support vectors become the prediction rule?',
    ref: '§§2.1–2.2 and 5.1 · Figures 3–4',
    page: 6,
    text: "During fitting, the solver assigns each grain a nonnegative coefficient α. The linear solution is a sum of the grains’ feature vectors, weighted by α and signed by the class labels. Vectors with coefficient zero vanish from the fitted prediction. In a hard-margin fit, the nonzero coefficients belong to grains on the margin. A soft-margin fit can also assign weight to points inside the margin or on the wrong side.\n\nTo score a new grain, distribute its dot product through the weighted sum. You can view the classifier as one comparison with each stored support vector, followed by a signed sum plus the bias. In the invented radial example, the positive support point at 2 and the negative point at 6 have equal coefficient magnitudes and zero bias. At 4 the distances are the same and the contributions cancel. At 5 the negative point is closer, so its similarity wins. The paper’s solver can fit a smaller subset of candidate support points and then check the rest for violated conditions, an approach that avoids a full optimization over all examples at every intermediate step.",
  },
  {
    heading: 'Compute an expanded dot product without expanding the points',
    ref: '§§4–5.2 · Equation 39',
    page: 13,
    text: "With grain vectors u = [2, 1] and v = [1, 1], their ordinary dot product is 3, so the degree-two comparison (u · v + 1)² equals 16. To find its hidden coordinates, expand the square. Each input [a, b] maps to [a², √2ab, b², √2a, √2b, 1]. For our two grains the first three coordinate products give 4, 4 and 1. The last three give 4, 2 and 1. All six give 16 again. The √2 factors on both sides account for products that occur twice in the expansion.\n\nThe short kernel formula evaluates the same dot product from two coordinates per grain. It saves materializing the cross-products, which multiply in number with more features or higher degrees. SVM training and prediction can use the kernel wherever they would otherwise take a dot product. The paper gives conditions that make a similarity a valid kernel and examines polynomial, radial-basis and certain neural-network forms.",
    after: "A linear score in these expanded measurements can trace a curved boundary in the original measurements. Evaluating the compact comparison still costs work for every retained support vector."
  },
  {
    heading: 'What did the digit studies establish?',
    ref: '§§5.3, 6.2.1 and 6.2.2 · Tables 2–3 · Figure 9',
    page: 16,
    text: "Give a USPS seven to all ten digit classifiers. Each classifier was trained separately to distinguish its own digit from the rest. The predicted class is whichever score is largest, so improving the seven-versus-rest fit can also change which other digits lose to seven. Table 2’s support counts average across the ten binary classifiers. Increasing the polynomial degree rapidly expands the implied feature space, while the measured error changes little beyond degree two. Degree two already includes pairwise interactions among stroke measurements. The measured benefit depends on the image processing, examples and fitting settings of this experiment.",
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
    after: "The separate NIST benchmark used 60,000 training and 10,000 test images. The degree-four model reached 1.1% error without preprocessing. Equation 5’s support-vector bound addresses expected error for an optimal binary separator in the separable case. Its assumptions differ from this multiclass score comparison."
  },
]
