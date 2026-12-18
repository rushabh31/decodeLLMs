export default [
  {
    heading: 'What actually scaled from the smallest model to 175B?',
    ref: '§§2.1, 2.3 · Table 2.1 and Figures 2.2, 3.1',
    page: 8,
    text: "GPT-3 is a decoder-only Transformer trained to predict each token from earlier tokens. Most of the architecture follows GPT-2. The paper alternates full causal attention with layers whose attention is restricted to nearby earlier positions. A distant clue can still travel through layers that use the full history. Every model was trained on 300 billion tokens and used a 2,048-token context window. This keeps token exposure and context size fixed while allowing layer count, width, attention heads and training settings to change.\n\nThe context window is the maximum number of token positions the model can read together. If a prompt uses 2,000 of 2,048 positions, it has little room left for the question or answer. Making a model wider does not automatically give it a longer prompt window in this experiment.",
    table: [
      ['Model size', 'Layers', 'Width', 'Heads per layer'],
      ['125M', '12', '768', '12'],
      ['2.7B', '32', '2,560', '32'],
      ['13B', '40', '5,140', '40'],
      ['175B', '96', '12,288', '96']
    ],
    after: 'A larger model performs more computation for each token, so the runs used different amounts of compute even with the token count held fixed. The largest models divide matrix operations and layers across GPUs. Figure 3.1 shows next-token prediction error declining smoothly as training compute grows. Improvement at recognizing patterns from a prompt varies by task and is often more pronounced at larger sizes.'
  },
  {
    heading: 'How the training mix sampled 300 billion tokens',
    ref: '§2.2 · Table 2.2 and Appendix A',
    page: 9,
    text: "The team filtered Common Crawl for similarity to selected sources and used approximate document deduplication within and across datasets. It mixed in WebText2, two book collections and English Wikipedia. Training sampled the collections at deliberately different rates. The 410 billion available filtered Crawl tokens supplied about 60% of samples, while Wikipedia’s 3 billion supplied roughly 3%.\nIn the reported training mix the Crawl component received about 0.44 equivalent passes, WebText2 about 2.9, and Wikipedia about 3.4. A smaller but upweighted collection can therefore appear much more often per document. The sampling choice trades broad exposure against repeated exposure to sources the authors judged higher quality.\n\nAn equivalent pass divides the number of times tokens from a source were drawn by the number available in that source. A value above one can reflect substantial repetition of a small source. It does not count the number of times every document appears identically.",
    after: 'Filtering and deduplication can shift whose writing and languages are represented. The translation results in the paper also reflect the strongly English-heavy training mix. The training mix can shape scores even at the same model size.'
  },
  {
    heading: 'How were prompts and answers scored?',
    ref: '§2.4 · Figure 2.1 and Appendix G',
    page: 10,
    text: "For each few-shot example at evaluation, the paper usually samples K demonstrations from the task’s training set and puts them before the test question. LAMBADA and StoryCloze use the development split as the source of demonstrations. The whole prompt has to fit the model’s window. When a separate development set was available, the authors tried several values of K there before choosing one for the test. Many tasks used about 10 to 100 examples.\nFor multiple choice, GPT-3 usually scores every proposed answer by mean log-probability per token. If one proposed answer has two tokens with probabilities 0.8 and 0.5, its whole-string probability is 0.40 and its geometric mean per token about 0.63. A one-token alternative at 0.55 has a higher product, while the two-token answer ranks higher under the length-normalized score. Some tasks instead divide by how likely each answer is after a generic answer prompt to reduce favoritism toward common strings.\nTry the last comparison below. Answer A has two tokens and answer B has one. The product for A is 0.8 times the second probability. Taking its square root gives the geometric mean. Can you find a second-token probability where the two rules disagree?\n\nTry setting A’s second conditional probability to 0.5. The 0.40 product loses to 0.55, while the square root of 0.40 beats 0.55. A longer continuation can get penalized just for multiplying in another factor below one. Length normalization avoids that particular disadvantage, at the cost of answering a different scoring question.",
    after: 'For free-form tasks the authors use beam search with four candidates and a length penalty, then score with exact match, F1 or BLEU according to the benchmark. For classification the options can be words such as “True” and “False.” The authors sometimes used development splits because their model exceeded private test servers’ capacity. Comparing values fairly requires checking both the metric and the split.'
  },
  {
    heading: 'Examples helped on several tasks and barely moved others',
    ref: '§§3.1–3.8 · Tables 3.1–3.8',
    page: 19,
    text: "Zero-shot perplexity on Penn Treebank was 20.5, versus the earlier result of 35.8. Lower perplexity means the model gives actual tokens more probability on average. Closed-book question answering asks for factual answers without a supplied passage or a search step. Few-shot GPT-3 scored 71.2 on the reported TriviaQA comparison but 29.9 on Natural Questions, where a fine-tuned RAG system with retrieval scored 44.5. Different benchmarks demand different kinds of stored knowledge or matching.\n\n“Closed book” describes what the evaluation supplies. The model can use the text patterns stored in its weights, and the prompt may contain task examples, but it gets no result from a search index. A retrieval system that can consult a relevant passage has a different source of evidence.",
    table: [
      ['Task and metric', 'Zero-shot', 'Few-shot', 'Prior or fine-tuned result'],
      ['Natural Questions exact match', '14.6', '29.9', '44.5 (RAG)'],
      ['English→French BLEU', '25.2', '32.6', '45.6'],
      ['French→English BLEU', '21.2', '39.2', '35.0'],
      ['CoQA reading F1', '81.5', '85.0', '90.7'],
      ['SQuADv2 reading F1', '59.5', '69.8', '93.0']
    ],
    after: 'Translation into English was comparatively strong, and BLEU measures overlap with references. On WinoGrande pronoun resolution, few-shot accuracy was 77.7% against an earlier 84.6%. The model scored 82.8% on the PIQA physical commonsense test, with a contamination caveat, and 51.5% on the ARC Challenge science questions. SuperGLUE’s test average with 32 examples was 71.8, compared with 69.0 for fine-tuned BERT-Large and 89.0 for the listed best systems. The word-in-context task within SuperGLUE remained at 49.4% accuracy, and adversarial sentence inference was also a weak point.'
  },
  {
    heading: 'Synthetic tasks probe what a prompt can teach on the spot',
    ref: '§§3.9.1–3.9.3 · Tables 3.9–3.10 and Figure 3.12',
    page: 23,
    text: "The authors generate arithmetic questions from randomly sampled operands. Few-shot accuracy for GPT-3 175B was 100.0% for adding two numbers below 100 and 80.4% for three-digit addition. It fell to 25.5% for four digits and 9.3% for five. Two-digit multiplication reached 29.2%.\nIn the string tests, GPT-3 175B removed randomly inserted symbols correctly 67.2% of the time in the few-shot setting. Reversed-word accuracy was only 0.44%. On 374 multiple-choice SAT analogy problems, it scored 53.7% zero-shot, 59.1% one-shot and 65.2% few-shot. Chance with five choices is 20%. These tests expose abilities beyond ordinary text completion while separating different kinds of pattern use.\n\nA generated problem such as adding two unfamiliar three-digit strings checks whether the behavior carries to fresh inputs of the same form. Adding more digits makes correct carries across columns matter more often. A drop in accuracy does not identify a particular internal rule, since several different ways of guessing can fail as strings get longer.",
    after: 'For the three-digit arithmetic checks, the authors found 17 of 2,000 addition questions and 2 of 2,000 subtraction questions in sampled written forms in the training collection. Exact repetition of those forms could explain only a small fraction of the correct answers. The audit leaves open which internal algorithm GPT-3 used.'
  },
  {
    heading: 'A convincing continuation can still change the facts',
    ref: '§§3.9.4–3.9.6 · Tables 3.11–3.12 and Figure 3.17',
    page: 27,
    text: "The authors prompted with examples of short news articles and tested whether readers could tell generated articles from real ones. For roughly 500-word pieces in the follow-up, average human classification accuracy was about 52% for 175B outputs versus 88% in a control with deliberately poor generated articles. This experiment measures how readers judged authorship. Checking the factual accuracy of each article would require a separate evaluation.\nThey also gave definitions of invented words and asked for original sentences containing those words. Grammar correction examples often yielded fluent edits. One published output dropped “cheap” while rewriting a request to rent a house. That kind of edit makes grammatical text while changing the request. The paper treats the novel-word and grammar examples as qualitative demonstrations.\n\nReaders can notice a text sounds like an article without verifying the claimed people, dates or events. The two jobs would require different instructions and labels. Likewise an edit can get every grammatical feature right while removing a requirement that the original writer cared about."
  },
  {
    heading: 'Audit what was already in the training set',
    ref: '§§4–5 · Figures 4.1–4.2 and Appendix C',
    page: 32,
    text: "When web data includes a passage from a benchmark, a model can score well by recalling it. A bug meant the original filtering removed only some detected overlaps. The audit checked for exact runs of words after ignoring punctuation and case. It picked a run length based on each dataset’s example lengths, up to 13 words, and removed flagged examples for the clean-subset analysis.\nTable C.1 gives three distinct LAMBADA scores. The full test was 86.4%, the flagged subset 86.9%, and the clean subset 86.0%. The authors also flagged PIQA and Winograd and omitted some heavily overlapping language modeling datasets. A matching span may be boilerplate or a source passage without the test question. A filtered subset can also be easier or harder than the full test, which limits what its score reveals about memorization.\n\nA flagged span can appear in a document without giving the correct answer to the test. One way to reason about the audit is to ask what kinds of examples the filter may have removed preferentially. If overlap tends to flag popular passages, the clean subset can also change how familiar its topics are.",
    after: 'The paper also flags contradictions, repetition and fading coherence in longer generations, and weak performance on tasks requiring comparison across text. A next-token model can score an answer fluently without reliably checking facts, carrying out a long calculation, or making a dependable distinction between two similar meanings.'
  },
  {
    heading: 'Scale leaves questions about bias, misuse and cost',
    ref: '§§6.1–6.3 · Figure 6.1 and Tables 6.1–6.2',
    page: 39,
    text: "The paper illustrates demographic bias by comparing continuations after prompts about occupations, race and religion. Occupation prompts often favored male identifiers, with the strength changing when the description of the worker changed. The paper also found skewed associations in generated religious descriptions. These are prompt-based probes of model behavior. They cover selected attributes and wording choices, so they cannot serve as a general fairness score.\nThe authors discuss how plausible text can lower the cost of producing misleading material, and how access, incentives and distribution affect real-world impact. The largest model also needed several thousand petaflop/s-days of training compute, a measure of total numerical work. Reusing a trained model can distribute that cost across applications, but the total impact still depends on how often and how it is used.\n\nThe bias probes compare what the model writes under different input wording. Even if a treatment changes the output of one prompt, that is a single observed effect under the supplied decoding procedure. A broader assessment would compare several settings, populations and downstream applications."
  }
];
