export default [
  {
    heading: 'Why does a difference between vectors encode a ratio?',
    ref: '§3 · Equations 3–8 and Table 1',
    page: 3,
    text: 'Let P(solid | ice) mean the count of “solid” around “ice,” divided by all counts around “ice.” The authors want the difference between the ice and steam vectors to preserve clues such as P(solid | ice) / P(solid | steam). Taking logs turns division into subtraction. The Table 1 ratio 8.9 for “solid” becomes about +2.19, while 0.085 for “gas” becomes about −2.47. A ratio near one becomes a difference near zero.\nThe model takes the dot product of the vector difference with the context vector for “solid.” It chooses an exponential link so subtracting these scores corresponds to dividing their exponentials. Writing the log probability as log count minus log row total lets the row-total term be absorbed into a target bias. A context bias makes the form symmetric when target and context exchange places.',
    after: 'Fitting log counts is the training objective. The probability-ratio argument motivates its shape. Rounded counts, biases, limited vector width and an imperfect fit mean that a learned score should be read as an approximation.'
  },
  {
    heading: 'Why train on pairs that were actually seen?',
    ref: '§3 · Equations 7–9 and Figure 1',
    page: 4,
    text: 'The loss adds f(Xᵢⱼ) × [wᵢ · w̃ⱼ + bᵢ + b̃ⱼ − ln Xᵢⱼ]² over the observed pairs. Zero counts are skipped, which also avoids ln 0. Giving them an arbitrary target could make the enormous number of empty cells dominate. For positive counts below 100 the weight is (count / 100)^0.75. Above that it stays one.\nThere are two different reasons to compress counts. A pair seen 100 times and a pair seen 10,000 times have log targets of about 4.61 and 9.21. Both already have the maximum error weight of one. A pair seen once has log target zero and weight about 0.032. Its influence is small even if its fitted value is far from zero.',
    after: 'For a symmetric count matrix the target and context roles are interchangeable in the objective. Training begins with separate parameters, so the two resulting vector tables can still differ. The authors found a small typical advantage to adding the two vectors for each word before evaluation.'
  },
  {
    heading: 'What changes when counts are collected first?',
    ref: '§§3.1–3.2 · Equations 10–21',
    page: 5,
    text: 'A context-prediction model can process corpus windows as individual events. The paper notes that its idealized softmax loss can also be regrouped as −Σ Xᵢⱼ log Qᵢⱼ. Four identical observations of “solid” around “ice” contribute the same term four times, so they can be represented by the count four. In that softmax formulation each target still scores a normalized distribution across the vocabulary. GloVe instead fits a weighted squared error to log counts. Once the matrix is available, each iteration visits only its filled cells.\nThis differs from a simple truncated SVD baseline, which compresses a matrix by retaining its strongest mathematical directions. The paper compares applying SVD to raw counts, square-root counts, and log-transformed counts. Treating a rare cell and a very frequent cell differently remains important even after changing the count scale.',
    after: 'The efficient training loop depends on the number of observed pair types. The paper fits a power-law model of pair frequencies. With its estimated exponent of 1.25, the number of nonzero pair types scales roughly as the number of corpus tokens to the 0.8 power under those assumptions. Building the counts still requires reading the corpus, and memory depends on vocabulary, window, and how many different pairs appear.'
  },
  {
    heading: 'Corpus, window and width move different scores',
    ref: '§§4.2, 4.4–4.7 · Figures 2–4 and Table 2',
    page: 9,
    text: 'The core comparison trains on Wikipedia 2014 plus Gigaword 5, about six billion tokens, with a vocabulary of 400,000 frequent words. Experiments change vector width and how far the window reaches. Table 2 uses cosine-based analogy scoring. The table below separates semantic relationships from grammatical ones and includes the authors’ own word2vec baselines on that six-billion-token collection.',
    table: [
      ['300-entry vectors', 'Tokens', 'Semantic', 'Syntactic', 'Overall'],
      ['CBOW', '6B', '63.6%', '67.4%', '65.7%'],
      ['Skip-gram', '6B', '73.0%', '66.0%', '69.1%'],
      ['GloVe', '6B', '77.4%', '67.0%', '71.7%'],
      ['GloVe', '42B', '81.9%', '69.3%', '75.0%']
    ],
    after: 'The 42-billion-token run used Common Crawl, so the last row changes the source as well as the amount of text. Figure 3 even shows smaller Wikipedia data outperforming the larger Gigaword news collection on semantic analogies. The authors point to the test’s city and country questions, for which an encyclopedia supplies different evidence from a news archive. Figure 4 compares training time for the tested settings, including changes to GloVe iterations and word2vec negative samples.'
  },
  {
    heading: 'Similar words and useful features are separate tests',
    ref: '§§4.1–4.3 · Tables 3–4',
    page: 8,
    text: 'Analogy scoring checks whether a vector move can be reused. The similarity tests compare the model’s ranking of word pairs with judgments from people. Spearman correlation rewards agreement about their ordering. On WordSim-353, Table 3 prints 65.8 for the six-billion-token GloVe model and 62.8 for the authors’ same-corpus skip-gram. On the sentence-context SCWS test, skip-gram leads, 58.1 to 53.9. That reversal matters for a model that stores one final vector per spelling.\nFor named entity recognition, the researchers plugged 50-entry vectors into a conditional random field, a model that predicts neighboring labels jointly. The task marks names such as people, organizations and places. In Table 4, the CoNLL-2003 test F1 was 85.4 without word vectors, 88.2 with CBOW, and 88.3 with GloVe. On the MUC7 data the corresponding scores were 73.4, 81.1 and 82.2. These results measure the vectors inside that particular tagger. F1 balances missing entities and extra predictions.'
  }
];
