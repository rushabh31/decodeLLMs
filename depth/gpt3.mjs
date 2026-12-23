export default [
  {
    heading: 'What actually scaled from the smallest model to 175B?',
    ref: '§§2.1, 2.3 · Table 2.1 and Figures 2.2, 3.1',
    page: 8,
    text: "The 125-million-parameter model and the 175-billion-parameter model both read up to 2,048 token positions. A prompt that uses 2,000 leaves only 48 positions for the remaining question and continuation in that window. Scaling changes the widths, depths and heads available to process the prompt, while the paper keeps the training exposure at 300 billion tokens.\n\nThe GPT-2-style decoder learns to predict each token from earlier ones. GPT-3 alternates full causal attention with a locally banded sparse pattern. A clue far back in the sequence can still enter through a full-history layer. Bigger models process every token with more operations, so equal token count does not mean equal compute. The table retains the 13B row’s published width, 5,140, although its listed 40 heads of width 128 multiply to 5,120.",
    table: [
      ['Model size', 'Layers', 'Width', 'Heads per layer'],
      ['125M', '12', '768', '12'],
      ['2.7B', '32', '2,560', '32'],
      ['13B', '40', '5,140', '40'],
      ['175B', '96', '12,288', '96']
    ],
    after: "The largest models distribute matrix work and layers across GPUs. Figure 3.1 shows next-token prediction error falling as training compute rises. A stronger next-token model can also recognize the pattern in provided examples more often, with different gains across tasks."
  },
  {
    heading: 'How the training mix sampled 300 billion tokens',
    ref: '§2.2 · Table 2.2 and Appendix A',
    page: 9,
    text: "Filtered Common Crawl has about 410 billion available tokens and supplies about 60% of sampled training text. Wikipedia has about three billion available and supplies around 3%. A collection’s sampling rate sets its chance of contributing, while its size sets how often its particular examples can be repeated. Table 2.2 converts this into about 0.44 equivalent passes for the filtered Crawl, 2.9 for WebText2 and 3.4 for Wikipedia. The equivalent passes are averages over a collection. A value of 3.4 does not schedule 3.4 visits to each row.\n\nThe team filtered Crawl by similarity to selected sources, approximately deduplicated documents within and between collections, and mixed Wikipedia and WebText2 with two book collections. Weighting curated material helps increase its contribution at the cost of revisiting it more often.",
    after: "The selection, filtering and deduplication change which authors and languages appear in the effective mix. The paper’s translation comparisons also reflect the strongly English-heavy training set."
  },
  {
    heading: 'How were prompts and answers scored?',
    ref: '§2.4 · Figure 2.1 and Appendix G',
    page: 10,
    text: "A few-shot prompt is one more input document with K worked task examples before the question. Most demonstrations in the paper come from the task’s training split. LAMBADA and StoryCloze get them from development instead. The full prompt has to fit the context length. With a separate development split available, the authors can use it to try different K values before reporting the selected test result. Many tasks use roughly 10 to 100 examples.\nFor multiple choice, follow an invented candidate of two tokens with conditional probabilities 0.6 then 0.5. Its joint probability is 0.6 × 0.5 = 0.30. Mean log probability is equivalent for ordering candidates to a geometric mean: √0.30 ≈ 0.548. A one-token alternative at 0.40 beats the joint probability but loses to 0.548. The scoring rule can reverse the decision with the same model predictions. Some tasks add a correction for how common an option is after a generic answer prompt.\nFor free-form responses, the paper uses a beam of four with a length penalty and evaluates the produced text by the relevant metric: exact match, F1 or BLEU. Server limits also led the authors to report some development-set results. Match the benchmark, split, prompt and scoring rule before comparing two accuracy numbers.",
    after: 'Before comparing two headline scores, write down the prompt, allowed answers, split and metric for each run. A missing detail leaves the comparison open.'
  },
  {
    heading: 'Examples helped on several tasks and barely moved others',
    ref: '§§3.1–3.8 · Tables 3.1–3.8',
    page: 19,
    text: "The Penn Treebank test gives actual tokens to a zero-shot predictor and scores how probable it found them. GPT-3 scores 20.5 perplexity versus the earlier 35.8. A closed-book TriviaQA question supplies no retrieved passage, so the model has to answer from its prompt and what it learned during training. GPT-3 scores 71.2 in the reported few-shot TriviaQA comparison, but 29.9 on Natural Questions. A separately fine-tuned RAG model with retrieval scores 44.5 on Natural Questions. The evidence provided to those two systems differs.",
    table: [
      ['Task and metric', 'Zero-shot', 'Few-shot', 'Prior or fine-tuned result'],
      ['Natural Questions exact match', '14.6', '29.9', '44.5 (RAG)'],
      ['English→French BLEU', '25.2', '32.6', '45.6'],
      ['French→English BLEU', '21.2', '39.2', '35.0'],
      ['CoQA reading F1', '81.5', '85.0', '90.7'],
      ['SQuADv2 reading F1', '59.5', '69.8', '93.0']
    ],
    after: "Few-shot GPT-3 reaches 77.7% on WinoGrande compared with the prior 84.6%, 82.8% on PIQA with an overlap caveat, and 51.5% on ARC Challenge. SuperGLUE with 32 demonstrations reaches 71.8 versus 69.0 for fine-tuned BERT-Large and 89.0 for the listed best systems. The word-in-context score remains 49.4% and adversarial inference is also difficult. Translation into English is comparatively strong and scored using reference overlap."
  },
  {
    heading: 'Synthetic tasks probe what a prompt can teach on the spot',
    ref: '§§3.9.1–3.9.3 · Tables 3.9–3.10 and Figure 3.12',
    page: 23,
    text: "Add two sampled integers under 100 and then add two three-digit integers. The format can stay fixed while the second changes the number and placement of carries. Few-shot GPT-3 175B reaches 100.0% for the first task and 80.4% for the second, falling to 25.5% and 9.3% at four and five digits. Two-digit multiplication reaches 29.2%. These lengths test how reliably the behavior extends to harder fresh inputs. They do not specify which internal mechanism led to a correct answer.\n\nRemoving invented symbols from words gives 67.2% few-shot accuracy. Reversing words gives 0.44%. In a 374-question test of five-choice SAT analogies, 53.7% zero-shot improves to 59.1% one-shot and 65.2% few-shot, against 20% chance. The tasks exercise several different ways of using examples and a fixed format.",
    after: "The authors searched for sampled written forms of three-digit arithmetic in the training data. They found 17 of 2,000 addition questions and 2 of 2,000 subtraction questions, a small share of the correct responses. Other written forms or memorized patterns might still contribute."
  },
  {
    heading: 'A convincing continuation can still change the facts',
    ref: '§§3.9.4–3.9.6 · Tables 3.11–3.12 and Figure 3.17',
    page: 27,
    text: "A generated news article can sound so much like an article that readers misidentify its source. In the paper’s follow-up with roughly 500-word pieces, people identify whether the piece is generated or real at about 52% accuracy for GPT-3 175B material when they express a judgment. The analogous result is 88% for deliberately poor generated pieces. These percentages exclude neutral responses. That judgment tests perceived authorship. A fact check would need to verify each claim about people, places and events.\n\nThe authors also prompt with definitions of invented words and ask the model to use those definitions in new sentences. Other qualitative examples correct grammar. In one rental request the rewritten sentence drops the word “cheap.” It sounds grammatical and changes the price constraint. Reading both sentences is a simple test of whether a fluent transformation preserved the requested meaning."
  },
  {
    heading: 'Audit what was already in the training set',
    ref: '§§4–5 · Figures 4.1–4.2 and Appendix C',
    page: 32,
    text: "Take a benchmark passage and lowercase it, then ignore punctuation and look for runs of consecutive words that occur in the training set. GPT-3’s audit chooses a run length based on dataset example lengths, with up to 13 words. A filtering bug let some detected overlaps remain. Appendix Table C.1 separates LAMBADA into 86.4% on the full test, 86.9% on flagged items and 86.0% on the clean subset. A flagged span might be boilerplate or part of the reading without its question, and unflagged items can belong to a different difficulty mix. The clean-subset comparison therefore tests performance after filtering and gives limited evidence about which particular answers were recalled.",
    after: "The authors also flag PIQA and Winograd overlap and omit some heavily overlapping language-modeling datasets. Longer generations can repeat, contradict earlier text or lose coherence. Fluency and factual accuracy, calculation and reliable semantic comparisons all need their own tests."
  },
  {
    heading: 'Scale leaves questions about bias, misuse and cost',
    ref: '§§6.1–6.3 · Figure 6.1 and Tables 6.1–6.2',
    page: 39,
    text: "Change an occupation prompt to name a worker with a different background. The paper’s generation probes show that changing the wording can shift which gender identifiers appear. Its probes of race and religion also find skewed associations. These observations follow from specific prompts and decoding choices. A deployment fairness study would need data about the decisions or responses people actually encounter.\n\nThe authors discuss the risk that fluent generation makes misleading content cheaper to produce. They also report several thousand petaflop/s-days for training the largest model. That unit measures total numerical work. Sharing trained weights can spread training cost among applications, while serving costs and downstream effects depend on the use and volume of later requests."
  }
];
