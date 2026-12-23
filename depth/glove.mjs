export default [
  {
    heading: 'Why does a difference between vectors encode a ratio?',
    ref: '§3 · Equations 3–8 and Table 1',
    page: 3,
    text: "Table 1 gives a conditional ratio of 8.9 for “solid” and about 0.085 for “gas,” comparing ice with steam. Their natural logs are +2.19 and −2.47. “Water” is near a ratio of one, whose log is zero. By going to logs, the authors turn division of probabilities into subtraction. Project the ice-minus-steam vector onto the “solid” context vector and the answer should roughly track the difference in log rates. A new context vector can read out another direction in the same target difference.\nConsider the invented counts 4 of 8 for ice and 1 of 8 for steam. The ratio is 4 and its log is 1.386. Add eight neighbors other than solid to the ice row, so the ratio becomes (4/16)/(1/8) = 2 and the log difference becomes 0.693. Because log P(neighbor | target) equals log count minus log row total, a target-specific bias can absorb the row-total term. An additional context bias preserves the symmetry of the fitted expression. The fitting objective uses the logs of positive counts. Finite vector width and fitting error make the relation between a learned difference and the original ratio approximate.",
    after: 'To check a fitted count, take the ice vector’s dot product with the solid context vector and add both biases. Compare that sum with ln 4 ≈ 1.386. Reading only the dot product would leave out the adjustments for each word.'
  },
  {
    heading: 'Why train on pairs that were actually seen?',
    ref: '§3 · Equations 7–9 and Figure 1',
    page: 4,
    text: "A co-occurrence cell with count 25 gives a log target of ln 25 and a training weight of (25 ÷ 100)^0.75 ≈ 0.354. The fit takes the word-vector dot product plus its two biases, subtracts the target and squares the gap before applying that weight. Consider two cells with the same fitted error of 1. A pair seen once contributes about 0.032, while a pair seen 100 times contributes 1. Opposite signs incur the same squared cost. At counts 100 and 10,000 the weights are both one, but their target values differ at about 4.61 and 9.21. One operation sets the magnitude to fit, and the other controls how much that error matters.\n\nThe loss only includes observed pairs. A zero count has no finite logarithm, and the many empty vocabulary-pair cells would dominate if all were assigned an arbitrary target. Count weights taper the influence of very rare filled cells too.",
    after: "In a symmetric co-occurrence table, exchanging the target and context roles preserves the objective. The two sets of parameters are trained separately and can end up different. The authors found a small typical benefit from adding the two resulting vectors for each word before testing."
  },
  {
    heading: 'What changes when counts are collected first?',
    ref: '§§3.1–3.2 · Equations 10–21',
    page: 5,
    text: "Scan the text once and find four occurrences of “solid” around “ice.” Those four events become one observed cell with count four. Even an idealized normalized context softmax could regroup four appearances into a term −4 log Q(“solid”|“ice”). That objective still needs the full distribution over possible contexts. GloVe fits the logarithm of each positive count with a weighted squared error. Once the counts are in hand, training iterations only visit observed cells.\n\nA single ice vector serves every pair involving ice, so a limited vector width forces a compromise among the fitted cells. Truncated SVD also compresses a matrix, by keeping its largest singular components. The authors tested SVD on raw counts, square-root counts and log-transformed counts. The weighted objective tells GloVe which errors to prioritize when it compresses the same observations into vectors.",
    after: "The paper estimates a frequency-rank exponent of 1.25, giving rough growth of the count of filled cells as tokens to the 0.8 power under that model. Reading the corpus to collect the counts still requires work, and the neighborhood width and vocabulary determine how much of the matrix becomes populated."
  },
  {
    heading: 'Corpus, window and width move different scores',
    ref: '§§4.2, 4.4–4.7 · Figures 2–4 and Table 2',
    page: 9,
    text: "Train on Wikipedia 2014 and Gigaword 5, totaling about six billion tokens, and retain the 400,000 most frequent words. Then measure whether capital-city relationships and grammatical patterns come out of the resulting vectors. Table 2 compares vector widths and includes the authors’ own same-corpus word2vec runs. Window width changes the range within which “solid” contributes to the ice count. Vector width changes the number of learned values available to represent those and other relationships. Both choices can matter differently to semantic and syntactic analogies.",
    table: [
      ['300-entry vectors', 'Tokens', 'Semantic', 'Syntactic', 'Overall'],
      ['CBOW', '6B', '63.6%', '67.4%', '65.7%'],
      ['Skip-gram', '6B', '73.0%', '66.0%', '69.1%'],
      ['GloVe', '6B', '77.4%', '67.0%', '71.7%'],
      ['GloVe', '42B', '81.9%', '69.3%', '75.0%']
    ],
    after: "The 42-billion-token row switches to Common Crawl as well as increasing size. In Figure 3, the smaller Wikipedia corpus beats the larger Gigaword corpus on semantic analogies. The authors connect that difference to the evaluation’s questions about cities and countries. Figure 4 varies training time through the numbers of GloVe iterations and word2vec negative examples."
  },
  {
    heading: 'Similar words and useful features are separate tests',
    ref: '§§4.1–4.3 · Tables 3–4',
    page: 8,
    text: "Imagine people rank ice–snow ahead of ice–water, with ice–chair last. Spearman correlation rewards a model for matching that order even if its scores use a different scale. In Table 3’s WordSim-353 test, the six-billion-token GloVe model scores 65.8 versus 62.8 for same-corpus skip-gram. On SCWS, where word pairs appear in sentence contexts, the order reverses to 53.9 versus 58.1. A fixed spelling vector can describe broad similarity and still lose distinctions among uses in sentences.\n\nIn named entity recognition, those vectors instead contribute to a tagger that predicts neighboring labels jointly through a conditional random field. The tagger’s F1 combines precision and recall for the spans it names. CoNLL-2003 test F1 goes from 85.4 with no vectors, to 88.2 with 50-entry CBOW, to 88.3 with 50-entry GloVe. The corresponding MUC7 results are 73.4, 81.1 and 82.2. These are comparisons inside the paper’s tagger, with scores that answer a different question from the ranking of word pairs."
  }
];
