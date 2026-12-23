export default [
  {
    heading: 'How does a tree compare two splits?',
    ref: '§§3–4 · Forest-RI',
    page: 9,
    text: "Tree 1 counts A twice and has three keep labels and two reject labels. Before making a split, its Gini impurity is 1 − (3/5)² − (2/5)² = 0.48. The criterion falls to zero for a branch with just one label. Firmness gives two such branches, so their weighted average is zero.\nThe speckles split leaves two keep cases in one branch and a group of three in the other, with one keep and two rejects. That mixed branch has impurity 1 − (1/3)² − (2/3)² = 4/9. It covers three fifths of the sample. Combining the branches gives (2/5) × 0 + (3/5) × (4/9) = 4/15 ≈ 0.267. Even if firmness is unavailable, speckles gives a smaller impurity than the unsplit basket.\nForest-RI redraws its candidate features at every node, grows a classification tree without pruning and chooses its best available split. Forest-RC uses random combinations such as a cutoff on 0.7 times standardized firmness plus 0.2 times standardized weight. That split can follow a slanted line in the two-dimensional grid of original measurements.",
  },
  {
    heading: 'What changes as the forest grows?',
    ref: '§§2.1–2.2 · Theorems 1.2 and 2.3',
    page: 6,
    text: "Keep one labeled apple on the counter while we grow the forest around it. At seven trees, four correct and three wrong votes give a margin of (4 − 3) ÷ 7 = 1/7. Four votes for a wrong label give −1/7. If the forest sorts into more than two bins, count just the largest rival against the true bin. For example, a 4–3–2 vote has margin (4 − 3) ÷ 9 even though five trees in total vote for other labels. A negative margin loses the vote. Ties depend on the prediction rule.\n\nIn the toy control, the eighth and ninth trees vote correctly and the tenth votes wrong, and the eleventh votes correctly. The next displayed margins are therefore 3/9 and 3/11. The second forest has more trees and a smaller margin on this apple. Conditioned on the training data, each tree uses an independent draw of its random settings. Over many draws, the fraction voting for each class settles for a fixed apple. Breiman’s limiting result explains how generalization error can converge even when the finite-forest error rises and falls on the way. A histogram of test margins makes the close calls visible before they become outright errors.",
    after: "Breiman calls the average limiting margin the forest’s strength s. For positive strength, his error bound is ρ(1 − s²)/s², where ρ is an average correlation of raw margins. A tree’s raw margin compares its vote for the true class with its vote for the strongest wrong rival of the limiting forest. Two trees can have acceptable accuracy and still make nearly identical costly mistakes. The bound is a way to see the effect of their agreement and can be much larger than the observed error."
  },
  {
    heading: 'Use out-of-bag votes to choose a feature budget',
    ref: '§§3.1, 4 and 6 · Figure 1 · Table 2',
    page: 10,
    text: "Take the apple D from the five-case basket and inspect the bootstrap lists before looking at any prediction. Only trees 1 and 4 skipped D. Those two produce the out-of-bag estimate for D. Apple C appears in all four lists, so we have no out-of-bag estimate for C in this toy forest. With n cases and n independent draws with replacement, a given case is skipped with probability (1 − 1/n)ⁿ. That approaches 0.368, or about 37 eligible votes per case in a 100-tree forest. A small forest can give an unreliable estimate simply because few votes qualify.\n\nTo choose a feature budget, compare out-of-bag errors from forests with different numbers of candidate features per split. For the smaller datasets in Table 2, Breiman compared either a single feature or roughly log₂ of the number of inputs plus one. He used 100 trees and repeated the experiments 100 times with fresh 10% test sets. The selected forest uses the setting chosen by out-of-bag error. The single-tree column uses each tree’s own out-of-bag cases, which is a different evaluation procedure. Saving an independent test set helps measure the selected setting after this search.",
    table: [
      ['Task', 'Selected forest test error', 'One feature per split test error', 'Single-tree out-of-bag error'],
      ['Vowel', '3.4%', '3.3%', '30.4%'],
      ['Sonar', '15.9%', '18.0%', '31.7%'],
      ['Diabetes', '24.2%', '24.3%', '33.1%'],
    ],
    after: "On Sonar the strength curve flattens beyond about four candidates, while correlation keeps climbing. Test and out-of-bag error first improve and then rise. Extra candidates can make more trees reach for the same split, so even a useful feature budget needs to be chosen on the dataset where it will be used."
  },
  {
    heading: 'What if inputs are weak or training labels are wrong?',
    ref: '§§7–9 · Table 4',
    page: 16,
    text: "Suppose a model misses 10 of every 100 clean test cases. If training-label corruption leads to a 43.2% relative increase in error, the new rate is 10% × 1.432 = 14.32%, a rise of 4.32 percentage points. That 10% starting rate is invented. It shows how to read Table 4, where each method has its own starting error. Without the starting rate we cannot turn the relative change into a count of extra mistakes.\n\nIn the measured experiment, Breiman changed 5% of the training labels to random alternative classes and kept the test labels clean. He repeated the comparison 50 times per dataset with forest settings chosen in earlier experiments. On the breast cancer data the error increase was 43.2% for AdaBoost and 1.8% for Forest-RI. On E. coli all three increases were near 8%. The robustness comparison is about this kind of random label damage on these datasets.",
    table: [
      ['Task', 'AdaBoost error increase', 'Forest-RI error increase', 'Forest-RC error increase'],
      ['Breast cancer', '43.2%', '1.8%', '11.1%'],
      ['Sonar', '15.1%', '−6.6%', '4.2%'],
      ['E. coli', '7.5%', '7.9%', '7.8%'],
    ],
    after: "Breiman also built a synthetic ten-class task with 1,000 individually weak binary inputs. Sampling 25 candidates at each split gave about 60% error for an individual tree and 2.8% for the full forest. The synthetic data let different trees pick up complementary weak clues. Section 7 makes a separate conjecture about AdaBoost, suggesting its evolving case weights may behave like draws from a limiting distribution."
  },
  {
    heading: 'What does shuffling one column tell us?',
    ref: '§10 · Figures 4–6',
    page: 19,
    text: "First score each apple with its usual out-of-bag voters. Then take one tree at a time and permute the firmness values within that tree’s out-of-bag set, leaving its trained split rules in place. A reading previously attached to a large apple can end up attached to a small one. Recompute the predictions and compare with the original out-of-bag error. If more cases are wrong, the fitted predictor relied on the original arrangement of firmness values. The experiment keeps the set of readings and changes which cases get them.\n\nTwo columns might both capture ripeness. Shuffling firmness can break a useful association for trees that split on it, even if a new forest could recover the signal from a correlated color reading. Depending on the fitted predictor and the correlation, shuffling can also give a small change because other clues suffice. In the diabetes analysis Breiman follows the permutation scores by training with selected features. The first experiment tests an existing fitted model. The second asks what another fit can do with a reduced set of inputs. A physical intervention on an apple’s firmness would require its own evidence.",
  },
  {
    heading: 'Predict a number by averaging the trees',
    ref: '§§11–12 · Theorems 11.1–11.2 · Table 6',
    page: 23,
    text: "On a scale, an apple weighs 153 grams. Three invented trees guess 140, 160 and 150 grams. Their mean is 150, with squared error (153 − 150)² = 9 grams squared. The separate squared errors are 169, 49 and 9, so the ensemble has lower error than the mean of those three errors. The low and high guesses partly cancel. If every tree weighed a certain kind of apple 15 grams too low, averaging would inherit that bias.\n\nBreiman first shows that the squared prediction error approaches the error of the limiting forest. With the additional assumption that individual tree predictions have the correct population mean, he bounds the limiting error by the average single-tree error multiplied by a weighted correlation of residuals. The residual for an apple is its actual weight minus the prediction. Finding some trees that are high when others are low is useful precisely because the average forecast combines them before squaring the error.",
    table: [
      ['Dataset', 'Bagging MSE', 'Adaptive bagging MSE', 'Forest MSE'],
      ['Boston Housing', '11.4', '9.7', '10.2'],
      ['Ozone', '17.8', '17.8', '16.3'],
      ['Abalone', '4.9', '4.9', '4.6'],
    ],
    after: "Read each row of Table 6 as a comparison on one prediction task. The forest improves two of the selected rows and adaptive bagging has the lowest error on Boston Housing. The squared units change with the forecast target, so the magnitudes from different datasets answer different questions."
  },
]
