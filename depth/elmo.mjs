export default [
  {
    heading: 'What travels through the two language models?',
    ref: '§§3.1–3.4 · Appendix A',
    page: 4,
    text: "Think of “playing” as a row of characters. A short convolution filter might fire at the “ing” ending. Pooling keeps the strongest response as the filter slides along, so the resulting features can have the same width for short and long words. Gated highway layers can keep or transform that spelling information. With a toy feature of 2 before transformation and 6 afterward, keeping three quarters of the original and one quarter of the changed feature gives 3. The final projection gives 512 spelling entries. This character pipeline handles an unfamiliar spelling even if that spelling supplies weak semantic clues.\n\nEach language-model direction has two LSTM layers with 4,096 units and a 512-entry projection per layer. The second layer receives a residual connection from the first. The forward LSTM remembers what it read on the left, and the backward LSTM remembers what it read on the right. Context changes their projected states for repeated instances of “playing.” The recurrent weights are separate across directions. The spelling encoder and output softmax weights are shared.",
    after: "Concatenating the two projected directions gives 1,024 features at each contextual layer. In the authors’ implementation the spelling vector is duplicated to make its width match. The forward language model predicts its next token without seeing the future and the backward model predicts its next token without seeing the past. Their representations come together in the feature supplied to a task."
  },
  {
    heading: 'Learn a mix, a scale and a place to insert it',
    ref: '§§3.2–3.3, 5.1–5.2 · Equation 1 and Tables 2–3',
    page: 6,
    text: "The task learns one score for each layer. Softmax turns three equal scores into weights of one third. Give the upper score a lead and some of the total moves toward the highest layer. After the weighted sum, a separate learned scalar γ sets the scale of the whole feature row. The main example mixed one coordinate to 0.76. At γ = 0.5 the downstream model receives 0.38. This change does not alter the ratios between layer weights.\nIn Table 2’s SQuAD development ablation, using only the top layer gives 84.7 F1. Mixing all layers with strong regularization toward uniform gives 85.0. Weaker regularization gives the weights more freedom and reaches 85.2. Those scores are separate from the headline test results.\nThe task can concatenate the mixed row to its input, to its own output or both, learning separate weights at each insertion. That keeps the existing row available. Input and output together gave the strongest tested results for SQuAD and SNLI. In semantic role labeling, only adding ELMo to the input worked best in this ablation.",
    table: [
      ['Development set', 'Input only', 'Input and output', 'Output only'],
      ['SQuAD F1', '85.1', '85.6', '84.8'],
      ['SNLI accuracy', '88.9', '89.5', '88.7'],
      ['Role labeling F1', '84.7', '84.3', '80.9']
    ],
    after: 'Read across the SQuAD row above. Moving from input alone to both sites gains 0.5 F1. That comparison changes where the features enter. Table 2 changed which layers supplied them.'
  },
  {
    heading: 'How do you test what a layer knows?',
    ref: '§5.3 · Tables 4–6',
    page: 7,
    text: "Give ELMo a theatrical use of “play” and compare its vector with an average of vectors for labeled theatrical uses and an average for sports uses. The probe makes those prototypes for each SemCor training sense, takes the closest one for a held-out occurrence and falls back to the first WordNet sense for an unseen word. The upper layer gives 69.0 F1, the lower layer 67.4 and the first-sense baseline 65.9.\n\nFor part of speech, a separate linear predictor learns to recover the grammatical labels from fixed features. The lower contextual layer gives 97.3% accuracy and the upper 96.8%. The reversal is one reason to give each supervised task both signals to choose from. An upper-layer feature can still carry grammar, and a lower-layer feature can carry meaning. These probes evaluate what a particular simple readout can recover.",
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
    text: "The pretrained model has already spent ten epochs on the 1 Billion Word Benchmark before any supervised labeler starts. Pretraining maximizes the summed log probabilities predicted from the left and from the right. For some target domains, the authors tried an additional language-model epoch before freezing the features. On SNLI text, mean directional perplexity fell from 72.1 to 16.8, so the true words became less surprising to the language model. Entailment accuracy uses a different target.\n\nNow train a semantic role labeler on 1% of the labeled examples. With ELMo, Figure 1 shows it reaching about the F1 of the baseline trained on 10%. With all the labeled examples, the ELMo system passed the baseline’s best development score by epoch 10. The baseline reached its own maximum at 486 epochs. Those counts start after language-model pretraining. They show the potential savings in labeled supervision and supervised training when the contextual feature model is already available."
  },
  {
    heading: 'Read the six task scores in their own units',
    ref: '§4 · Table 1',
    page: 5,
    text: "“Who removed the stage light?” points to a phrase answering from a passage in SQuAD. Marking the person doing the removing is a semantic role decision. Connecting that person to a later pronoun is coreference, and marking their name as a named entity is another labeling problem. SNLI examines whether sentences entail one another, and SST-5 scores one of five sentiment labels. The study plugs ELMo into a separately built predictor for each of these tasks.\n\nThe headline result is that several different baselines improve with the contextual features. Read the size of the improvement inside each task. Entity F1 combines exact spans predicted and recovered, while five-class sentiment accuracy asks whether the assigned class matches. A gain of two on each does not measure the same error reduction.",
    table: [
      ['Test task', 'Metric', 'Baseline', 'With ELMo'],
      ['SQuAD', 'F1', '81.1', '85.8'],
      ['SNLI', 'Accuracy', '88.0', '88.7'],
      ['Semantic roles', 'F1', '81.4', '84.6'],
      ['Coreference', 'Average F1', '67.2', '70.4'],
      ['Named entities', 'F1', '90.15', '92.22'],
      ['Sentiment', 'Accuracy', '51.4', '54.7']
    ],
    after: "The reported scores use single models, with five-run means and spread for named entities and sentiment. Every new sentence still runs through the contextual encoder. The receiving task model has its own supervised fit."
  }
];
