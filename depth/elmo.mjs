export default [
  {
    heading: 'What travels through the two language models?',
    ref: '§§3.1–3.4 · Appendix A',
    page: 4,
    text: "ELMo first builds a spelling representation with a character convolution. Its filters look at short runs of characters, then pooling gathers the strongest matches across the word. Two gated highway layers keep or transform the resulting features. A projection makes a 512-entry vector. This lets the input pipeline form a vector for a spelling outside the pretraining word vocabulary. It can still be a poor description if the spelling provides weak clues.\nEach direction has two LSTM layers. An LSTM uses learned gates to retain or forget parts of the state as it reads another token. The authors used 4,096 units per layer with 512-entry projections and a residual connection from the first layer to the second. The left and right recurrent weights are separate. The directions share their spelling encoder and the output softmax weights used to predict words.\n\nA character convolution takes the same little pattern detector along several overlapping strings. For “playing,” one detector can scan for an “ing”-like ending, while another detects a sound or spelling fragment in the middle. Pooling keeps strong matches so words of different lengths still yield features of the same width. Those spelling features become the starting input for both directions. The recurrent layers add evidence from successive words, which is why they can distinguish occurrences that started from identical spelling information.\n\nConsider a single spelling feature with a raw value of 2 and a transformed value of 6. If a highway layer chooses 75% of the raw feature and 25% of the transformed one, it sends on 3. A learned gate controls this blend separately from the layer weights used by a later task. Here the model is still working on the spelling, before it reads any neighboring words.",
    after: 'The two projected directions give a 1,024-entry list at each contextual layer. In the authors’ released implementation, the 512-entry spelling vector is duplicated before mixing so it fits the same shape. Future words are excluded from the forward predictor’s input, and earlier words are excluded from the backward predictor’s input. Each predicts the next word in its own reading direction. The two contexts meet when the trained model is used to form features.'
  },
  {
    heading: 'Learn a mix, a scale and a place to insert it',
    ref: '§§3.2–3.3, 5.1–5.2 · Equation 1 and Tables 2–3',
    page: 6,
    text: "A downstream model has one adjustable score for each of the three layer vectors. A softmax converts those scores into nonnegative weights that sum to one. Equal input scores make a one-third mixture. The task then multiplies the whole sum by a separately learned scale γ. If one entry in a mixture is 0.76 and γ = 0.5, the feature delivered to the task model is 0.38. Changing γ adjusts the strength of the entire feature without changing its layer proportions.\nThe task can concatenate ELMo to its input embeddings, to its own layer outputs, or in both places. In the last case it can learn a different mixture at each insertion point. For SQuAD and SNLI, the input-and-output configuration performed best among those tested. For role labeling, the best result in this ablation came from adding ELMo only at the input.\n\nA **gate** controls how much of a feature to pass forward. The learned layer mix is a different control. It chooses how much of each already computed layer vector to send to a downstream task. For example, raw layer scores of zero for each give weights of one third, and doubling gamma doubles the final feature values. Concatenation with the task’s existing representation keeps those existing coordinates available rather than overwriting them.",
    table: [
      ['Development set', 'Input only', 'Input and output', 'Output only'],
      ['SQuAD F1', '85.1', '85.6', '84.8'],
      ['SNLI accuracy', '88.9', '89.5', '88.7'],
      ['Role labeling F1', '84.7', '84.3', '80.9']
    ],
    after: 'Table 2 isolates the effect of which layers to include. On SQuAD development F1 the top layer alone gave 84.7. Including all layers with a strong penalty that keeps the mixture near uniform gave 85.0. A weaker penalty that lets learned weights vary gave 85.2. These are development experiments, separate from the headline test scores.'
  },
  {
    heading: 'How do you test what a layer knows?',
    ref: '§5.3 · Tables 4–6',
    page: 7,
    text: "To probe word senses, encode every labeled example in SemCor and average the vectors for each sense of each word. For a fresh occurrence such as “play” on Broadway, compare its vector with those sense averages and pick the closest. If the word was unseen in training, the experiment falls back to the first WordNet sense. The upper layer reached 69.0 F1. The lower layer reached 67.4 and the first-sense baseline 65.9.\nFor part-of-speech tagging, train a simple linear classifier on the fixed features. It reached 97.3% accuracy with the lower contextual layer and 96.8% with the upper one. Together the two probes support giving a task access to both layers. They establish what a simple predictor could recover in these experiments. Both layers can still carry a mix of grammatical and semantic clues.\n\nThe word-sense probe makes prototypes from training examples. Average a group of representations of theatrical “play,” then compare a held-out occurrence with that prototype and with one for sports. The tagging experiment instead fits a classifier with part-of-speech labels while holding ELMo fixed. Recovering a label with a small predictor shows that the feature makes that clue accessible under this test. It does not tell us where a particular fact is stored inside the layer.\n\nF1 combines the share of predicted labels that were correct with the share of true labels that the system recovered. In a task with one guess for each occurrence it is less informative to stare at a single word such as “play”. The reported result aggregates the labeled test examples and compares an entire decision rule.",
    table: [
      ['Features', 'Word-sense F1', 'Part-of-speech accuracy'],
      ['CoVe lower contextual layer', '59.4', '93.3%'],
      ['CoVe upper contextual layer', '64.7', '92.8%'],
      ['ELMo lower contextual layer', '67.4', '97.3%'],
      ['ELMo upper contextual layer', '69.0', '96.8%']
    ]
  },
  {
    heading: 'Pretraining changes how much labeled data you need',
    ref: '§§3.4, 5.4–5.5 · Figures 1–2 and Appendix Table 7',
    page: 8,
    text: "Pretraining on the 1 Billion Word Benchmark takes ten epochs in the reported setup. The objective rewards the sum of forward and backward log probabilities, so both directions learn from each sentence. The authors also tried one extra language-model epoch on the text of some target tasks before freezing the representation. On the SNLI domain, the mean directional perplexity fell from 72.1 to 16.8. Perplexity reflects how surprising the real next or previous tokens are to the model. It is separate from task accuracy.\nIn Figure 1, the semantic role labeler with ELMo and 1% of the labeled training set reached about the same F1 as the base labeler with 10%. In a full-data run it exceeded the unaugmented model’s best development score by epoch 10. The baseline had taken 486 epochs to reach its maximum. These comparisons count supervised training after the language model has already been pretrained.\n\nAn **epoch** is a pass through the training data. The language model already learned from a large body of text before we count the supervised epochs for the semantic role labeler. One percent of labeled examples can illustrate a useful efficiency improvement when that pretrained model is already available. It does not count the initial cost of pretraining or say how long a task encoder takes to run on each new sentence."
  },
  {
    heading: 'Read the six task scores in their own units',
    ref: '§4 · Table 1',
    page: 5,
    text: "The SQuAD span reader answers from a supplied paragraph. SNLI judges the relation between paired sentences. Semantic role labeling finds which phrases serve roles such as who did what. Coreference links mentions referring to the same entity. Named entity recognition marks names, and SST-5 assigns a movie-review sentence one of five sentiment labels. The baseline is different for each task.\n\nRead each row as a paired experiment with a baseline for that particular task. Named-entity F1 evaluates spans like the full name of an institution, while sentiment accuracy requires selecting one of five labels. An average of the gains would mix scores with different scales and failure modes. The common evidence across the rows is that the same contextual feature generator was useful when plugged into multiple existing predictors.",
    table: [
      ['Test task', 'Metric', 'Baseline', 'With ELMo'],
      ['SQuAD', 'F1', '81.1', '85.8'],
      ['SNLI', 'Accuracy', '88.0', '88.7'],
      ['Semantic roles', 'F1', '81.4', '84.6'],
      ['Coreference', 'Average F1', '67.2', '70.4'],
      ['Named entities', 'F1', '90.15', '92.22'],
      ['Sentiment', 'Accuracy', '51.4', '54.7']
    ],
    after: 'The table reports single models. For named entities and sentiment, the authors average five runs and report the scatter. These gains show transfer into specific supervised architectures. Each new sentence still needs a contextual encoder pass, and each task still needs a fitted prediction model.'
  }
];
