export default [
  {
    heading:'Pack both sides of a task into one sequence',
    ref:'§3 · Figure 2 · Appendix A.5',
    page:5,
    text:"Write the question “Where did Mira wait?” and the passage “Mira waited on the river bank” in one row. BERT inserts [CLS] first and uses [SEP] between the question and the passage and again at the end: [CLS] A [SEP] B [SEP]. Text comes from a 30,000-piece vocabulary. A continuation such as “##ing” can occupy its own position. The encoder sees a token embedding plus position and segment embeddings at every position. Segment B marks the passage while leaving attention free to use information in A.\nAfter encoding, a sequence classification head such as sentiment or entailment reads the contextual [CLS] row. Entity tagging uses the separate token rows. Question answering also uses the token rows, this time with one scorer for possible starts and another for possible ends. Fine-tuning changes the shared encoder weights as well as whichever small task head is attached."
  },
  {
    heading:'What exactly does pre-training optimize?',
    ref:'§3.1 · Appendix A.1–A.2',
    page:13,
    text:"Take 200 ordinary input tokens. On average BERT chooses 30 as prediction targets, swaps 24 of them for [MASK], substitutes random tokens at three, and leaves three visible. All 30 share the same job at the output: predict the original token that was there before sampling. Leaving some original words and some plausible-looking substitutes means that an ordinary-looking input can still carry a prediction loss. Fine-tuning generally sees ordinary words.\n\nAt each selected position the encoder builds context from both sides. Imagine the query for “bank” gives matches 0 and ln 3 to market and river. Softmax takes the exponentials 1 and 3 and normalizes to ¼ and ¾. The values supplied by the matching positions are then mixed with those weights. Every input token receives this kind of contextual representation, including positions whose own prediction is outside the masked-word loss.\n\nA separate prediction uses [CLS] to decide whether span B follows span A in the corpus. Half the pairs take the real continuation and half take a random B. The word loss and the pair loss are both averaged and combined. BERT trained for one million updates on BooksCorpus and English Wikipedia, comprising roughly 800 million and 2.5 billion words. It used 128-token sequences for most steps and 512 tokens in the final tenth, when it could learn high-index position embeddings without paying the cost of long attention across the whole run."
  },
  {
    heading:'Test what bidirectionality and next-sentence prediction add',
    ref:'§5.1 · Table 5',
    page:8,
    text:"Start with the Base model and keep its data and fine-tuning tasks. One ablation removes the next-sentence prediction term while keeping masked words and context from both directions. Another replaces the masked objective with left-to-right prediction and also enforces left-to-right attention during fine-tuning. To test whether late right context helps, a further row adds a bidirectional LSTM trained only at fine-tuning time. This layer can read the whole input, while the pre-trained Transformer below it was trained to read one direction.",
    table:[
      ['BERT-Base variant','MNLI matched accuracy','QNLI accuracy','SQuAD 1.1 F1'],
      ['Full pre-training','84.4','88.4','88.5'],
      ['No next-sentence prediction','83.9','84.9','87.9'],
      ['Left-to-right and no next-sentence prediction','82.1','84.3','77.8'],
      ['Left-to-right with added BiLSTM','82.1','84.1','84.9']
    ],
    after:"In these reported development results, removing the pair objective costs 3.5 points on QNLI. Switching to left-to-right training and fine-tuning has a larger effect on question answering. That row changes two things together. Adding a late recurrent layer recovers some right-context benefit under a smaller supervised training budget."
  },
  {
    heading:'Teach the reader to withhold an answer',
    ref:'§4.2–4.3 · Tables 2–3',
    page:7,
    text:"Suppose the answer candidate begins at the token “river” and ends at “bank.” BERT takes a dot product between each position’s hidden output and a learned start vector, then uses a separate vector to score ends. In the invented example, the chosen start gives 1.7 and the end gives 2.0, for span score 3.7. During training, the model normalizes the start and end distributions separately across positions and learns to favor the labeled endpoints.\n\nSQuAD 1.1 has an answer in the passage, while 2.0 adds questions with no answer there. BERT treats [CLS] as both endpoints for a null answer. With null score 3.4, the example’s best nonempty span gets ahead by 0.3. A development-tuned threshold of 0.5 makes it abstain. Move the toy null score to 3.0 and the span is 0.7 ahead, enough to answer. The threshold trades fewer unsupported answers for more missed valid answers. In Table 3, the single BERT-Large system reached 83.1 test F1 and 80.0 exact match on SQuAD 2.0, versus 78.0 F1 for the highest listed prior single model."
  },
  {
    heading:'How broadly did the same encoder transfer?',
    ref:'§4.1 and §4.4 · Tables 1 and 4',
    page:6,
    text:"The claim “Mira waited on the river bank” might imply “Mira waited near the water.” A GLUE entailment head looks at the pair representation and assigns a label. The same starting encoder can be fine-tuned for a different pair task such as detecting paraphrases. The Table 1 average combines these task-specific metrics, excluding WNLI. It is 79.6 for BERT-Base, 82.1 for BERT-Large and 75.1 for OpenAI GPT in the reported comparison.\n\nOn SWAG, concatenate the same lead sentence with each of four supplied continuations. Encode all four pairs and normalize their scores with softmax. BERT-Large reached 86.3% test accuracy compared with 78.0% for OpenAI GPT. It shows how far an encoder can transfer to comparing candidate endings. Choosing among supplied endings, predicting a label and selecting a text span are the evaluated behaviors here."
  },
  {
    heading:'Choose between updating the encoder and freezing it',
    ref:'§5.2–5.3 · Tables 6–7',
    page:9,
    text:"BERT-Base encodes each token with 768 features through 12 layers and 12 heads per layer, giving 110 million parameters. BERT-Large uses 1,024 features, 24 layers and 16 heads for 340 million parameters. Table 6 varies the sizes and finds better masked-word perplexity and task scores for larger tested models. Even the MRPC paraphrase task, with roughly 3,600 training pairs, gains as the model grows in the experiments.\n\nTo reuse its features in a tagger, encode each sentence once and save e.g. the last four layer outputs. On CoNLL-2003, concatenating those fixed BERT-Base features gives 96.1 development F1, while letting the encoder update gives 96.4. Using just its last layer gives 94.9 in the feature comparison. The best choice of features mattered alongside the choice to fine-tune. Freezing lets a later output-model experiment reuse the stored representations. A fine-tuned encoder can change its representation to suit the new tagger, requiring new feature calculations."
  }
];
