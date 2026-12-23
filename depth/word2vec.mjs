export default [
  {
    heading: 'What did the authors remove from a language model?',
    ref: '§§2.1–3.2 · Equations 2–5',
    page: 3,
    text: "Feed two width-four word vectors into the older neural language model. Concatenation gives eight entries, with each word in its own position. A dense hidden matrix can react differently if you swap the words. It also does that dense computation for every context. The recurrent baseline carries a hidden state between words, which likewise needs computation beyond reading the learned word row.\n\nIn CBOW the two rows are averaged into four entries, so the swap gives the same input summary. Skip-gram starts from one center vector and uses it to score context words. Both use one lookup for each active word, as though applying a one-hot vector that selects a row from a million-row vocabulary table, and avoid the dense nonlinear hidden stage of the older baselines. The loss of order in CBOW’s average is one of the simplifications that makes it cheap to repeat across more text.",
    after: "The authors count work as passes × training words × cost per word. For width D, vocabulary V and N context words, the CBOW estimate is approximately ND + D log₂ V, including the hierarchical output path. The skip-gram estimate is C(D + D log₂ V) for maximum window setting C. Actual path lengths and neighbor counts differ by example."
  },
  {
    heading: 'A tree scores the word without visiting every word',
    ref: '§2.1 · Hierarchical softmax',
    page: 3,
    text: "Write vocabulary words at the leaves of a binary tree. A branch makes a binary prediction using the center vector. Multiply the probabilities of the branch decisions that lead to a word. In the toy example, “chase” first needs a right turn with probability 0.80, then a left turn with probability 0.75. That gives 0.80 × 0.75 = 0.60. Its sibling takes the second right branch with conditional probability 0.25, for overall probability 0.20. The first left branch also has 0.20. Together all leaves have total probability one.\nThe “chase” training pair evaluates only the decisions on that target’s path. Raise the first branch probability to 0.90 while the second decision stays at 0.75. “Chase” rises to 0.675 and its sibling rises to 0.225. The other branch from the root falls to 0.10. The paper uses a Huffman tree, giving common words shorter paths and fewer decisions per training occurrence.",
    figure: {
      alt: 'A two-split probability tree reaches chase by first choosing a 0.80 branch and then a 0.75 branch, yielding a 0.60 probability.',
      h: 226,
      note: 'Toy branch values for the example. Real node probabilities depend on the center or context vector.',
      draw: (v, g) => {
        const {text, arrow, circle, tag} = g;
        return circle(71, 106, 13, '#e6ddff', '#6746ce', 3) + circle(267, 69, 13, '#e6ddff', '#6746ce', 3) + arrow(87, 103, 249, 73, '#6746ce')
          + arrow(85, 115, 247, 161, '#686982') + arrow(284, 65, 475, 37, '#6746ce') + arrow(283, 75, 474, 112, '#686982')
          + text(168, 71, '0.80', 23, '#6746ce') + text(170, 173, '0.20', 23, '#686982') + text(369, 37, '0.75', 23, '#6746ce')
          + text(370, 120, '0.25', 23, '#686982') + tag(551, 34, 'chase', '#e6ddff', '#6746ce', 139, 44, 24)
          + text(320, 215, '0.80 × 0.75 = 0.60', 25, '#6746ce', 750);
      }
    }
  },
  {
    heading: 'Distant words get fewer chances to teach',
    ref: '§3.2 · Figure 1',
    page: 4,
    text: "At “chase,” suppose “dogs” and “red” are immediate neighbors and “balls” is two positions away. For each center skip-gram draws a radius R uniformly from 1 to 5 in this example. The “balls” pair contributes whenever R is 2, 3, 4 or 5. Its expected inclusion is 4/5. A position three words away contributes on three choices, and a position five away on only one. The same draw governs both sides, so seeing a distant word means the closer words on its side are already included.\n\nEach selected neighbor becomes an observed target for a prediction from the center. The stochastic loss gives nearer pairs more chances to update the lookup table even when their prediction scores are comparable. For the Table 2 and Table 4 experiments, the learning rate started at 0.025 and dropped linearly, with three corpus passes."
  },
  {
    heading: 'Where did extra training time pay off?',
    ref: '§4.2–4.4 · Tables 2, 5 and 6',
    page: 8,
    text: "Start with 300 entries per CBOW word and measure analogies with a restricted candidate list of 30,000 frequent words. Table 2 gives 23.2% accuracy after training on 24 million words and 45.9% on 783 million. Keeping 783 million and widening to 600 entries gives 50.4%. One experiment adds opportunities to see new contexts. The other adds capacity per word. They spend different resources, with no assumption that a point of accuracy costs the same under the two changes.\n\nThe Table 5 experiments relax the vocabulary restriction for testing. One epoch means stepping through a collection once. At the same width, a two-day skip-gram run on the larger collection beat a three-day run revisiting the smaller one slightly. That comparison tells us what new co-occurrences bought under those particular data and training choices.",
    table: [
      ['300-entry vectors', 'Tokens', 'Epochs', 'Overall accuracy', 'Days'],
      ['CBOW', '783M', '3', '36.1%', '1'],
      ['CBOW', '1.6B', '1', '36.1%', '0.6'],
      ['Skip-gram', '783M', '3', '53.3%', '3'],
      ['Skip-gram', '1.6B', '1', '53.8%', '2']
    ],
    after: "With six billion words, the distributed test used 50–100 asynchronous replicas and AdaGrad. Skip-gram and CBOW reached 65.6% and 63.7% overall at width 1,000. The older neural language model reached 50.8% at width 100. Training practicality affects which widths appear in the comparison."
  },
  {
    heading: 'Analogy and sentence completion test different skills',
    ref: '§§4.1, 4.5, 5 · Tables 1, 7 and 8',
    page: 9,
    text: "An analogy computes a direction, then searches for the nearest word by cosine similarity. The paper built 8,869 semantic and 10,675 syntactic examples by combining manually collected pairs. A country-capital relation and a singular-plural relation test different regularities. Candidates are single words and the score requires an exact expected answer. If a close synonym beats that answer in a larger candidate vocabulary, the same vector calculation can lose credit.\n\nThe sentence-completion test supplies five candidate center words for each of 1,040 sentences. For each candidate, the authors’ 640-entry skip-gram model sums its compatibility with neighboring words. The model trained on the supplied 50 million words. Skip-gram alone got 48.0% and a recurrent language model got 55.4%. A weighted mixture got 58.9%, 3.5 points above the stronger individual result. The model using order and the model using nearby pairs could help different questions. The recorded accuracies do not identify the clue that decided each sentence.",
    after: "A vocabulary table stores one vector for a spelling. That is enough to reuse relationships in a cosine search, while distinguishing different uses of a spelling or preserving word order requires more context."
  }
];
