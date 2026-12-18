export default [
  {
    heading: 'Build the library before a query arrives',
    ref: '§§2.2–2.3, 3 · Figure 1',
    page: 4,
    text: 'The study splits December 2018 English Wikipedia into about 21 million disjoint chunks of 100 words. DPR initializes two encoders, both based on BERT-base. The passage encoder embeds every chunk once and the query encoder embeds a new question at use time. An approximate maximum-inner-product index in FAISS searches for large dot products. It uses a graph of vectors to avoid comparing the question to every passage. The approximation can miss a high-scoring item.\nBART-large, the 400-million-parameter generator, is an encoder–decoder pretrained to recover text corrupted in various ways. For a retrieved passage z it encodes the question concatenated with z. Its decoder predicts each output token with access to that encoding and the answer prefix so far. This is why adding a source to the index changes what the generator can see without changing BART’s weights.\nWalk from paper passage to vector index. Break an article into chunks, run each through the document encoder, and store the resulting vector next to the text and a link back to its source. At question time the paired query encoder produces a new vector to compare with those stored numbers. The result is a list of candidates, not the text of an answer.\nA chunk boundary can separate two useful facts. In the Titan exercise one source helps identify the name and another helps identify its orbit. Making chunks longer could carry more facts alongside unrelated material. Making them shorter can aid selection but split needed context. The paper’s measured corpus and chunk size belong to its particular evaluation.'
  },
  {
    heading: 'The correct answer gives credit to a helpful source',
    ref: '§§2.1, 2.4 · Figure 2',
    page: 3,
    text: 'The retrieval weights are probabilities before considering the answer. The probability of each passage after seeing a candidate token is proportional to its retrieval weight times its generator probability for that token. In our toy example for “Titan,” the lakes passage contributes 0.60 × 0.90 = 0.54 of total probability 0.62. Its conditional share is 0.54 / 0.62, or about 87%. At “Saturn,” the moon passage contributes 0.40 × 0.90 = 0.36 of 0.48, or 75%. These responsibilities come from the probability calculation without manual passage labels.\nTraining minimizes the negative log of the reference answer’s combined probability, using Adam to adjust both the question encoder and BART. Retrieved candidates that explain the reference can receive more credit. The document encoder and index stay fixed. Passages outside the retrieved shortlist make no contribution to that training example’s objective. RAG starts from a DPR retriever that already received retrieval supervision.\nImagine the two retrieved items as competing ways of producing one observed word. Before decoding “Saturn,” the source weights are .60 and .40. After incorporating the generator’s likelihood for that token, their contributions are .12 and .36. Divide each by the total .48 and the token gives them credit of one quarter and three quarters respectively. The less highly ranked passage explains more of this word.\nDuring learning, the loss prefers source and generator behavior that makes the reference text likely. If another passage never reaches the shortlist, this example gives it no direct credit under that approximation. A high contribution is a statement about the model’s probability calculation, apart from proof that a reader could verify the fact in the source.',
    figure: {
      alt: 'Toy posterior shares change from 87 percent lakes and 13 percent moon for Titan to 25 percent lakes and 75 percent moon for Saturn.',
      h: 214,
      note: 'Fixed initial weights of 60% and 40%. The two rows show each passage’s normalized contribution to the named token.',
      draw: (v, g) => {
        const {text, rect, circle} = g;
        let svg = circle(149, 28, 8, '#00796e') + text(166, 36, 'Lakes passage', 23, '#00796e', 650, 'start');
        svg += circle(385, 28, 8, '#285db5') + text(402, 36, 'Moon passage', 23, '#285db5', 650, 'start');
        for (const [y, name, share] of [[68, 'Titan', 87], [137, 'Saturn', 25]]) {
          const width = 4.47 * share;
          svg += text(24, y + 29, name, 26, '#202238', 650, 'start');
          svg += rect(156, y, width - 2, 43, '#c8f2e6', 7) + rect(156 + width, y, 447 - width, 43, '#dceaff', 7);
          svg += text(156 + width / 2, y + 29, `${share}%`, 22, '#00796e');
          svg += text(156 + (width + 447) / 2, y + 29, `${100 - share}%`, 22, '#285db5');
        }
        return svg;
      }
    },
    after: 'Figure 2 applies a related token-by-token posterior calculation to a generated clue about Hemingway. Different passages dominate when the model begins naming The Sun Also Rises and A Farewell to Arms. The example shows how evidence aligns with particular tokens, without establishing that retrieved text guarantees faithful claims.'
  },
  {
    heading: 'Find an answer without enumerating every sentence',
    ref: '§2.5 · Appendix A',
    page: 4,
    text: 'A decoder can use beam search, keeping a small set of promising partial answers at each position. In RAG-Token it can use the mixed next-token probabilities directly. If two prefixes are tied, then a next-token probability of 0.62 leaves the corresponding extension with a higher score than a probability of 0.48. Each surviving extension becomes a prefix for the following step.\nFor RAG-Sequence, a single independent mixture at each token would change the model. The authors generate candidates by running a beam separately for each passage. Thorough Decoding scores a complete candidate against passages whose individual beam missed it, then combines passage-weighted scores. Fast Decoding approximates those missing candidate probabilities as zero.\nA **beam** is a group of partial answers allowed to survive from one generation step to the next. If your beam holds two prefixes, expanding each creates several candidates, then the highest-scoring two remain. Search saves work but can discard a prefix that would later become a stronger complete answer.\nIn the sequence variant, a candidate may be absent from a passage’s beam because another local continuation ranked higher, despite its true probability being positive. Thorough Decoding recovers that missing contribution by explicitly scoring the complete candidate under the passage. Fast Decoding skips that extra work. The approximation can change the winner when several small omitted contributions add up.',
    after: 'The short-answer experiments use greedy decoding after finding no improvement from beam search. Their RAG-Token test numbers use 15 retrieved passages. RAG-Sequence uses 50 passages and Thorough Decoding. For the longer MS-MARCO answers and Jeopardy clues, both use 10 passages and a beam of four, with Fast Decoding for RAG-Sequence.'
  },
  {
    heading: 'Compare open questions, generated clues and verification',
    ref: '§§3.1–4.4 · Tables 1–4',
    page: 6,
    text: 'For Natural Questions, WebQuestions and CuratedTrec, the evaluation checks exact matches to reference answers. TriviaQA uses two test splits. The main paper’s DPR baseline scores 57.9 on the standard TriviaQA split and RAG-Sequence 56.8. On the Wikipedia split the RAG-Sequence result is 68.0, compared with 60.5 for closed-book T5+SSM. A result from one split should be compared only with results from that same split.\nEach benchmark rewards a different output behavior. An exact-match answer can be concise and factually correct while losing credit when it uses an unlisted equivalent. ROUGE-L measures ordered overlap, which can reward a similar phrasing even when a meaningful detail changed. A human comparison can ask whether details were sensible but still depends on what the evaluators read and how disagreement is handled.\nWhen judging a retrieval feature, inspect both the predicted result and the intended purpose. A Jeopardy clue and a categorical FEVER label do not need the same kind of evidence. Reporting their results beside one another illustrates breadth of testing, while the individual metrics tell you what actually improved.',
    table: [
      ['Open-domain QA', 'Natural Questions', 'WebQuestions', 'CuratedTrec'],
      ['DPR', '41.5', '41.1', '50.6'],
      ['RAG-Token', '44.1', '45.5', '50.0'],
      ['RAG-Sequence', '44.5', '45.2', '52.2']
    ],
    after: 'For open MS-MARCO generation, RAG-Sequence got 40.8 ROUGE-L versus 38.2 for BART. ROUGE-L compares word order overlap with a reference. For Jeopardy clue generation, people compared 452 paired outputs. In Table 4 they preferred RAG-Token for factuality in 42.7% of pairs and BART in 7.1%, with the rest including ties and cases without a majority. FEVER instead predicts a classification label, so the two RAG variants coincide for one output token. The three-label test accuracy was 72.5 versus 64.0 for BART. Whether each generated claim follows from the retrieved evidence is a separate question.'
  },
  {
    heading: 'Does learning retrieval help every kind of query?',
    ref: '§4.5 · Tables 5–6 and Figure 3',
    page: 8,
    text: 'The paper freezes the query encoder in one comparison and swaps in BM25 in another. BM25 gives more weight to chosen words and rarer matches. On the Natural Questions development set, RAG-Sequence reached 44.0 exact match with a learned query encoder, 41.2 with the initial encoder frozen, and 31.8 with BM25. On three-label FEVER, the BM25 variant reached 75.1 versus 74.5 with learned retrieval. Exact entity terms can be strong clues for verification.\nFigure 3 also varies how many passages the models get at test time. In the range tested, Natural Questions accuracy increases for RAG-Sequence and peaks at 10 retrieved passages for RAG-Token. Training used either 5 or 10. Table 5 finds more distinct three-word sequences in the RAG outputs than in BART for the two generation tasks. That measures diversity, a different property from truthfulness.\nOn a short factual query, the exact name of a person or place may be the best clue. BM25 is a word-matching retrieval method that favors informative matches. A learned vector query method can match paraphrases even when the words differ. These strengths can matter differently depending on whether the task is finding one named entity or finding text that addresses the meaning of a longer question.\nIncreasing k can recover a useful passage absent from the first result, as in the toy moon passage. It also admits lower-scored material that changes the mixture. A test of passage count should hold the evaluation task fixed and report when adding sources stops improving the target outcome.'
  },
  {
    heading: 'Can you update an answer by changing the index?',
    ref: '§4.5 · Index hot-swapping',
    page: 8,
    text: 'The authors queried the same Natural Questions RAG model about 82 leadership positions that changed between two Wikipedia snapshots. With the 2016 index the system matched 70% of the 2016 answers and 4% of the 2018 answers. With the 2018 index it matched 12% of the 2016 answers and 68% of the 2018 answers. The model parameters stayed fixed while the corpus changed.\nThis shows that updating the index can update some answers. Even with the matching snapshot, about a third were still wrong. Retrieval can miss or misrank a passage, and the generator can misinterpret it or prefer a familiar answer. The reported accuracy measures final answers. Checking that their claims follow from a source would require an additional evaluation.\nTreat the two snapshots as different libraries available to the same trained reader. When the question names an office, text about its earlier holder may rank highly in one library and disappear from the top results in the other. Swapping the index tests whether changing that external text is sufficient to move many answers toward the matching year.\nA diagnostic for a stubborn wrong answer follows three stages. Was a correct new passage present? Did the retriever return it? Did the generator use it in the generated answer? A newer database only fixes the first problem automatically. The remaining stages still need measurement if answers must be up to date.'
  }
];
