export default [
  {
    heading:'Pack both sides of a task into one sequence',
    ref:'§3 · Figure 2 · Appendix A.5',
    page:5,
    text:`BERT uses a vocabulary of 30,000 WordPieces. An unfamiliar word can be represented as a sequence of pieces, and a continuation like “##ing” is a separate token. A pair is packed as **[CLS] A [SEP] B [SEP]**. Every position receives a word-piece vector, a position vector, and an A or B segment vector. Segment vectors mark where a piece comes from. They leave attention free to connect the question and passage.

For a sentence-level label such as sentiment or entailment, the classifier reads the final [CLS] vector. For a word-level task such as named entity tagging, it reads token vectors. For question answering it compares passage positions. The authors reused the same encoder with several small task-specific outputs, rather than initializing a new deep network for every task. Fine-tuning updates the encoder along with the new output weights.`
  },
  {
    heading:'What exactly does pre-training optimize?',
    ref:'§3.1 · Appendix A.1–A.2',
    page:13,
    text:`The masked-word objective scores the probability assigned to the original token at selected positions. Out of 200 ordinary tokens, the expected counts are 30 selected, with 24 replaced by [MASK], 3 replaced by a random token, and 3 left visible. All 30 still contribute to the word-prediction loss. Because most inputs remain normal words, and some selected words are left unchanged, the encoder learns to process text resembling the unmasked text it later sees for fine-tuning.

Attention builds the contextual representation behind that prediction. The position being updated makes a **query** and each potential clue makes a **key**. Their match scores go through a softmax to become weights. Each weight multiplies a **value**, the information supplied by that position. The diagram holds two toy values fixed and changes one match score to show how the mix changes.

The other objective uses the [CLS] representation to classify whether B actually follows A. Half of the training pairs use the real continuation and half randomly sample B. A and B are spans of text, with boundaries that need not match one grammatical sentence. The two training objectives combine the mean token loss with the mean pair loss. BooksCorpus supplied 800 million words and English Wikipedia supplied 2.5 billion words. The authors trained for 1 million updates, mostly with 128-token sequences, then used 512 tokens for the last 10% of updates to learn longer position embeddings without paying that attention cost for the whole run.`
  },
  {
    heading:'Test what bidirectionality and next-sentence prediction add',
    ref:'§5.1 · Table 5',
    page:8,
    text:`The paper changes pre-training tasks while holding the base architecture, training data, and fine-tuning setup fixed. The first comparison removes next-sentence prediction and keeps bidirectional masking. The second also changes the word objective to left-to-right prediction and retains that attention constraint during fine-tuning. Another row adds a new bidirectional recurrent layer, a BiLSTM, during fine-tuning to see how much right context can be recovered there.`,
    table:[
      ['BERT-Base variant','MNLI matched accuracy','QNLI accuracy','SQuAD 1.1 F1'],
      ['Full pre-training','84.4','88.4','88.5'],
      ['No next-sentence prediction','83.9','84.9','87.9'],
      ['Left-to-right and no next-sentence prediction','82.1','84.3','77.8'],
      ['Left-to-right with added BiLSTM','82.1','84.1','84.9']
    ],
    after:'All numbers are development-set results. In this recipe, removing the pair task hurt QNLI by 3.5 points. Switching the remaining pre-training task and attention direction together hurt question answering more sharply. This measures a change in an entire setup, so it does not isolate how much of that drop comes from the objective versus the restriction at fine-tuning.'
  },
  {
    heading:'Teach the reader to withhold an answer',
    ref:'§4.2–4.3 · Tables 2–3',
    page:7,
    text:`In SQuAD 1.1, the answer appears in the passage. Each token gets a start score and end score by taking its dot product with learned start and end vectors. If the two vectors give scores 1.7 and 2.0 at the proposed boundaries, the joint span score is 3.7. Training normalizes start and end scores separately over positions and rewards the correct endpoints.

SQuAD 2.0 adds questions with no answer in the passage. BERT treats [CLS] as a candidate null answer and adds its start and end scores. It only returns text when the best nonempty span beats the null score by a threshold tuned on the development set. For a span score of 3.7, null score of 3.4, and threshold of 0.5, the difference is only 0.3, so the model abstains. In Table 3 the single BERT-Large reached 83.1 test F1, compared with 78.0 for the highest listed prior single model. Its test exact match was 80.0.`
  },
  {
    heading:'How broadly did the same encoder transfer?',
    ref:'§4.1 and §4.4 · Tables 1 and 4',
    page:6,
    text:`The GLUE suite covers several kinds of language understanding. Examples include entailment, where a sentence may follow from another, and paraphrase detection, where two sentences may express the same idea. The Table 1 average, which excludes WNLI, is 79.6 for BERT-Base and 82.1 for BERT-Large, compared with 75.1 for OpenAI GPT in that experiment. The tasks use different scores and amounts of training data, so the average is a benchmark summary.

For SWAG, BERT scores each of four candidate continuations paired with the same first sentence. A softmax converts their four scores into probabilities for one choice. BERT-Large reached 86.3% test accuracy compared with 78.0% for the OpenAI GPT baseline reported in Table 4. These tasks measure selecting labels, spans, or supplied options. They do not measure generating free-form answers.`
  },
  {
    heading:'Choose between updating the encoder and freezing it',
    ref:'§5.2–5.3 · Tables 6–7',
    page:9,
    text:`BERT-Base uses 12 layers, 768 numbers per token, 12 attention heads and 110 million parameters. BERT-Large uses 24 layers, 1,024 numbers, 16 heads and 340 million parameters. In Table 6, larger tested configurations improved both masked-word perplexity, a measure of prediction uncertainty, and downstream accuracy. Even MRPC, which had roughly 3,600 training pairs in this comparison, improved with model size.

The encoder can also be frozen and used to compute features once. On CoNLL-2003 named entity recognition, a separate tagger that concatenated features from the last four BERT-Base layers reached 96.1 development F1. Fine-tuning the whole BERT-Base reached 96.4. The frozen result shows useful transferable representations with an inexpensive way to rerun output-model experiments. The exact choice mattered. Using only the last hidden layer reached 94.9 in the same feature experiment.`
  }
];
