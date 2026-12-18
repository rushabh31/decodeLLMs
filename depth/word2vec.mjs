export default [
  {
    heading: 'What did the authors remove from a language model?',
    ref: '§§2.1–3.2 · Equations 2–5',
    page: 3,
    text: "The feedforward baseline looked up the preceding N words, kept their positions separate, and fed their concatenated vectors into a dense hidden layer. An older recurrent baseline carried a hidden state between positions. Both produce useful vectors, but making those networks wider also makes each practice exercise expensive.\nCBOW looks up the context vectors and averages them directly before scoring the center. Skip-gram uses one center vector to score one surrounding token at a time. Removing the dense hidden transformation is the key speed change. A one-hot input is equivalent here to selecting one row of the learned table. A vocabulary of one million words needs one million rows, but each lookup only reads the active row.\n\nImagine the older feedforward model concatenates two input rows of width four. It now has eight separate input entries, which a dense matrix can combine differently according to their positions. If you swap the words, a different set of entries reaches each part of that matrix. CBOW averages the two rows into four entries immediately. That removes both the intermediate computation and the ability to recover which word came first from the averaged input. The benchmark therefore tests what the simpler computation can learn from repeated local co-occurrences.",
    after: 'The authors count computation as epochs × training words × cost per word. If D is vector width and V vocabulary size, CBOW spends work on N lookups and an output path, roughly ND + D log₂ V. The skip-gram estimate is C(D + D log₂ V), where C is the maximum distance setting. This is an accounting estimate. Actual path lengths and the number of visited neighbors vary.'
  },
  {
    heading: 'A tree scores the word without visiting every word',
    ref: '§2.1 · Hierarchical softmax',
    page: 3,
    text: "Hierarchical softmax puts vocabulary words at the ends of a binary tree. Each internal split learns a score for going right or left given the input vector. Convert that score into a probability between zero and one. The probability of a word is the product of the probabilities on its path.\nSuppose “chase” means go right with probability 0.80, then left with probability 0.75. Its probability is 0.80 × 0.75 = 0.60. Training on “chase” only needs evaluations and updates on that path. Because the two branch probabilities at each split add to one, the probabilities over the whole tree also add to one. A Huffman tree gives common words short paths, making frequent exercises cheaper.\n\nIn the example, the top-level alternative already has probability 0.20. The other leaf under the right branch gets 0.80 × 0.25 = 0.20. The three pieces sum to 1. If learning pushes the second left decision from 0.75 to 0.90, “chase” rises to 0.72. Its sibling falls to 0.08 and the top-level left branch stays at 0.20. Thus an observed word teaches multiple decisions at once. The deeper decision can improve without redistributing probability everywhere in the tree.",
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
    text: "The illustrated window had a fixed width while you looked at it. In the proposed skip-gram algorithm, choose a maximum distance C and draw an integer R from 1 through C for each center. Use up to R words on each side. With C = 5, an immediate neighbor is always included where it exists, a neighbor three positions away is included on three of five draws, and a neighbor five positions away is included on one. This emphasizes nearby cues without a separate distance parameter for each word.\nFor each observed pair the training target is the observed neighbor. Stochastic gradient descent makes small updates that improve predictions on sampled examples. The computation repeats over the text. In the Table 2 and Table 4 experiments the learning rate started at 0.025 and fell linearly across three passes through the data.\n\nAt one position, suppose “dogs” and “red” are one step from “chase” while “balls” sits two steps away. Under C = 5, “balls” enters on four of the five draws. That pair teaches the model a little less often than the nearer pairs, even with identical scores when it is selected. This is a statement about expected visits. In one actual window the sampled radius is a shared choice, so seeing a word at distance five guarantees seeing the closer words on that side too."
  },
  {
    heading: 'Where did extra training time pay off?',
    ref: '§4.2–4.4 · Tables 2, 5 and 6',
    page: 8,
    text: "The authors varied the width of the vectors, how much Google News text they saw, and how many times they revisited it. In Table 2, analogy questions were restricted to the 30,000 most frequent words. For CBOW with 300 entries per vector, raising the training set from 24 million to 783 million tokens changed accuracy from 23.2% to 45.9%. At 783 million tokens, widening from 300 to 600 raised it to 50.4%. Wider vectors and more text are separate ways to spend computation.\nTable 5 uses the full analogy set. An epoch is one pass through the training text. The same skip-gram width gave slightly higher accuracy in two days with a larger collection than in three days revisiting the smaller collection.\n\nCompare the two changes from the same 45.9% setting. Reversing the data increase costs 22.7 percentage points, while doubling the width gains only 4.5 points. Those changes are different sizes, so this does not estimate a point gained per dollar. It does show why wider vectors alone cannot replace exposure to more examples. With the same number of entries, new text lets the existing vector confront different contexts. Another epoch mostly gives the optimizer more chances to fit contexts it already saw.",
    table: [
      ['300-entry vectors', 'Tokens', 'Epochs', 'Overall accuracy', 'Days'],
      ['CBOW', '783M', '3', '36.1%', '1'],
      ['CBOW', '1.6B', '1', '36.1%', '0.6'],
      ['Skip-gram', '783M', '3', '53.3%', '3'],
      ['Skip-gram', '1.6B', '1', '53.8%', '2']
    ],
    after: 'The distributed experiment used six billion tokens and 50–100 asynchronous replicas with AdaGrad, an optimizer that adapts the update size. Skip-gram and CBOW reached 65.6% and 63.7% overall with 1,000 entries per vector. The neural language-model baseline reached 50.8% with 100 entries. Those unequal widths reflect what was practical to train and limit a direct architectural comparison.'
  },
  {
    heading: 'Analogy and sentence completion test different skills',
    ref: '§§4.1, 4.5, 5 · Tables 1, 7 and 8',
    page: 9,
    text: "The analogy set has 8,869 semantic and 10,675 syntactic questions. The authors formed them by combining manually compiled pairs. One test uses country and capital relationships. Another tests patterns such as singular to plural. A model predicts the word whose vector has the closest direction to the computed answer. Exact word match favors the dataset’s chosen answer. Multiword names are absent, and related answers can still be marked wrong.\nThe Microsoft Research Sentence Completion Challenge instead offers five plausible candidates for a missing word in each of 1,040 sentences. The authors trained a 640-entry skip-gram model on the supplied 50 million words. They tried each candidate as the center, added its scores for the surrounding words, and chose the highest-scoring sentence. Skip-gram reached 48.0% alone, recurrent language models 55.4%, and the weighted combination 58.9%. The two models’ strengths differed enough for combining their scores to help.\n\nSentence completion keeps the candidate spelling fixed and changes its surrounding clues. If a phrase favors one candidate two words away but disfavors it next door, the summed score reflects both observations. A recurrent language model can also exploit their order. The combined score of 58.9% is 3.5 points over the stronger individual system, which is consistent with the two methods ranking some sentences differently. It does not tell us which method furnished the decisive clue in any particular example.\n\nTry the analogy under a broader set of candidate words. If an unintended nearby synonym now outranks the expected spelling, the same vector arithmetic earns zero. A benchmark score depends partly on vocabulary coverage and on which alternative words are allowed to compete with the expected answer.",
    after: 'A lookup table can support reusable similarity and analogy calculations. It still compresses all uses of a spelling into one vector. Keeping sentence order, phrases, and word senses available calls for more information than this lookup supplies.'
  }
];
