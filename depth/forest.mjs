export default [
  {
    heading: 'How does a tree compare two splits?',
    ref: '§§3–4 · Forest-RI',
    page: 9,
    text: 'Return to the five bootstrap draws for the apple tree. Three have keep labels and two have reject labels. The **Gini impurity** used in the CART splitting approach is one minus the sum of the squared class fractions. For that unsplit group it is 1 − (3/5)² − (2/5)² = 0.48. Firmness produces two pure groups, both with impurity 0. A speckle split leaves three mixed apples with fractions 1/3 and 2/3, and two pure apples. Its weighted impurity is (3/5) × (4/9) = 4/15, about 0.267. That improves on 0.48, and the firmness split improves more.\nForest-RI offers a fresh random subset of features at each node and evaluates splits on those features. The method builds each classification tree without pruning it back afterward. **Forest-RC**, the paper’s alternative, also makes new features from random weighted sums of inputs. For apples it might try a cutoff on 0.7 times standardized firmness plus 0.2 times standardized weight. Those combinations let splits tilt across the original feature axes.',
  },
  {
    heading: 'What changes as the forest grows?',
    ref: '§§2.1–2.2 · Theorems 1.2 and 2.3',
    page: 6,
    text: 'For one labeled apple, the **margin** is the fraction of trees voting for the true label minus the largest fraction voting for any wrong label. If 4 of 7 trees choose the correct binary label, the margin is 1/7. If 4 choose the wrong label, it is −1/7. The fraction of held-out cases with a negative margin measures misclassification, apart from how ties are handled.\nGiven the training set, each new tree uses an independent draw of the random settings. The law of large numbers makes its fractions of votes for any fixed apple settle as more trees are added. The paper’s limiting error result explains why adding trees need not drive error upward without limit. It still allows fluctuations on the way and a poor limit when the training data or tree rule is poor.',
    after: 'Breiman defines strength s as the average limiting margin. For positive strength, the paper’s upper bound on error is ρ(1 − s²)/s², where ρ measures correlation of raw margins. These margins compare the true class with its strongest wrong rival. The bound can be loose. It shows why stronger trees and less aligned mistakes can both matter.'
  },
  {
    heading: 'Use out-of-bag votes to choose a feature budget',
    ref: '§§3.1, 4 and 6 · Figure 1 · Table 2',
    page: 10,
    text: 'The out-of-bag vote uses only trees that did not train on a given case. For apple D, the earlier draws leave trees 1 and 4 eligible to vote. Every displayed tree drew C, so C has no vote in the four-tree toy example. A forest of 100 trees uses only about 37 votes per training case on average. With too few trees, its out-of-bag prediction can be noisier than the full forest. Reusing those same out-of-bag errors to pick a setting also makes an independent test valuable.\nIn the smaller datasets in Table 2, Breiman averaged 100 repeated runs with a fresh 10% test set. Forest-RI used 100 trees each time. The “selected forest” picked either one candidate input or approximately log₂ of the number of inputs plus one, by out-of-bag error. The final column below gives average single-tree errors measured on each tree’s out-of-bag cases, so it uses a different evaluation procedure from the forest columns.',
    table: [
      ['Task', 'Selected forest test error', 'One feature per split test error', 'Single-tree out-of-bag error'],
      ['Vowel', '3.4%', '3.3%', '30.4%'],
      ['Sonar', '15.9%', '18.0%', '31.7%'],
      ['Diabetes', '24.2%', '24.3%', '33.1%'],
    ],
    after: 'Figure 1 digs deeper into the sonar data. Strength stopped rising much beyond about four candidate features, while correlation continued upward. Both held-out test and out-of-bag error initially declined and then gradually increased. The best feature budget depends on the data.'
  },
  {
    heading: 'What if inputs are weak or training labels are wrong?',
    ref: '§§7–9 · Table 4',
    page: 16,
    text: 'The label-noise experiment changes 5% of training labels to randomly chosen alternative classes and checks performance on uncorrupted test sets. Table 4 reports **relative increases** in error, so 43.2% is not a change of 43.2 percentage points. Breiman repeated the comparison 50 times per dataset. Forest settings came from earlier experiments. The table supports a robustness claim on these small datasets, with a few exceptions, under this type of random corruption.',
    table: [
      ['Task', 'AdaBoost error increase', 'Forest-RI error increase', 'Forest-RC error increase'],
      ['Breast cancer', '43.2%', '1.8%', '11.1%'],
      ['Sonar', '15.1%', '−6.6%', '4.2%'],
      ['E. coli', '7.5%', '7.9%', '7.8%'],
    ],
    after: 'In a separate synthetic task, 1,000 binary inputs each carried little information about the ten classes. With 25 candidates per split, the average individual tree had about 60% test error and the full forest reached 2.8%. These complementary weak clues were generated by a specific model, so the experiment is an existence example. Section 7 separately conjectures that AdaBoost’s evolving training weights can behave like draws from a distribution in the limit. That conjecture does not equate the methods’ training procedures.'
  },
  {
    heading: 'What does shuffling one column tell us?',
    ref: '§10 · Figures 4–6',
    page: 19,
    text: 'Start with the forest’s usual out-of-bag predictions. Now, for each tree, shuffle the values of one feature among its own out-of-bag cases. This preserves the list of firmness readings but disconnects each reading from its own apple. Collect the new out-of-bag votes across trees, then compare their classification error with the original out-of-bag error. A rise suggests the predictions relied on that feature. No retraining is needed.\nThe diabetes example shows why a high shuffle score does not prove that adding the feature will help. If two columns contain similar clues, shuffling one can disrupt trees that used it even though another model could replace it with the other column. Conversely a small score can reflect redundancy or a weak fitted model. Breiman followed the shuffling analysis by refitting forests with selected inputs, because those are different questions.',
  },
  {
    heading: 'Predict a number by averaging the trees',
    ref: '§§11–12 · Theorems 11.1–11.2 · Table 6',
    page: 23,
    text: 'To estimate an apple’s weight, regression trees return numbers rather than labels. Average the numbers across trees. If three trees predict 140, 160 and 150 grams, the forest gives 150 grams. On a test apple, compute the squared gap between this number and the measured weight. The average across test apples is the mean squared error.\nBreiman shows that the error of the finite forest approaches the error of its limiting averaged predictor. Under the additional assumption that each tree’s prediction has the correct population mean, the limiting squared error is bounded by mean single-tree error times a weighted correlation of the trees’ residuals. Residuals are actual values minus predictions. The useful combination is low individual error and errors that do not line up.',
    table: [
      ['Dataset', 'Bagging MSE', 'Adaptive bagging MSE', 'Forest MSE'],
      ['Boston Housing', '11.4', '9.7', '10.2'],
      ['Ozone', '17.8', '17.8', '16.3'],
      ['Abalone', '4.9', '4.9', '4.6'],
    ],
    after: 'These selected Table 6 results are mixed. The forest improved two rows, and adaptive bagging had the lowest error on Boston Housing. Mean squared errors are meaningful within a dataset’s units and scale.'
  },
]
