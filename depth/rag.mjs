export default [
  {
    heading: 'Build the library before a query arrives',
    ref: '§§2.2–2.3, 3 · Figure 1',
    page: 4,
    text: "Before anyone asks about Titan, the library has already been built. Lewis et al. split December 2018 English Wikipedia into about 21 million disjoint 100-word chunks. DPR initializes a pair of BERT-base encoders. The passage encoder stores one vector per chunk with the source text. At question time the query encoder turns the Titan question into a vector. FAISS uses an approximate maximum-inner-product search over the indexed vectors. The system can skip a truly high-scoring chunk because it searches a graph of candidates instead of comparing all 21 million.\n\nFor each retrieved passage z, the 400-million-parameter BART-large encodes the question and z together. The decoder uses that encoding and its current answer prefix to predict a distribution over the next token. BART begins with pretraining on corrupted-text recovery. The retriever passes text that BART can condition on, so a change in the index can change the model’s evidence even with BART’s weights fixed. In the Titan example one chunk can say which planet it orbits while another identifies it as the world with methane lakes. Longer chunks might keep clues together or bury them alongside unrelated details. The reported 100-word choice describes this study’s index."
  },
  {
    heading: 'The correct answer gives credit to a helpful source',
    ref: '§§2.1, 2.4 · Figure 2',
    page: 3,
    text: "The lakes passage receives 60% of retrieval weight and the moon passage receives 40%. What fraction of the model’s probability for a particular token comes from each? For “Titan,” the lakes passage contributes 0.60 × 0.90 = 0.54 and the total is 0.62. Divide to obtain about 87%. For “Saturn,” the moon passage contributes 0.40 × 0.90 = 0.36 and the total is 0.48. Its fraction rises to 75%. These fractions are posterior responsibilities: the calculation conditions on which token was observed.\nIn fine-tuning, Adam adjusts BART and the query encoder to lower the negative log probability of the known answer. A passage that explains a reference token well can receive more credit even if it started with a lower search weight. The document encoder and index stay fixed, and passages outside the shortlist receive no direct credit from this example. The initial DPR retriever comes from supervised training.",
    figure: {
      alt: 'Toy posterior shares change from 87 percent lakes and 13 percent moon for Titan to 25 percent lakes and 75 percent moon for Saturn.',
      h: 214,
      note: "Invented token posteriors with fixed prior retrieval weights. Compare 87% lakes credit on “Titan” with 75% moon credit on “Saturn.”",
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
    after: 'Watch the book titles in Figure 2. As the model writes a clue about Hemingway, the passage with the largest posterior share changes between The Sun Also Rises and A Farewell to Arms. This token-level calculation tells us which passage contributed most at that point. Check the finished claim against the text before trusting it.'
  },
  {
    heading: 'Find an answer without enumerating every sentence',
    ref: '§2.5 · Appendix A',
    page: 4,
    text: "Consider two equally likely prefixes and one candidate continuation for each. An extension with mixed next-token probability 0.62 starts ahead of one with 0.48. RAG-Token can use these mixed probabilities directly in **beam search**, keeping a few partial answers to extend again instead of retaining every possible prefix. A beam can still discard one that would have led to a stronger complete answer.\nRAG-Sequence asks each passage’s beam for complete candidates. Suppose one beam produced an answer and the other dropped that same text early. Thorough Decoding still evaluates the answer under both passages, combines the scores with their retrieval weights and then ranks complete candidates. Fast Decoding assigns zero to missing scores to save that extra evaluation. Even several small missing weights can change a close result.",
    after: 'Which search settings produced the scores? For short answers, beam search brought no gain, so the authors used greedy decoding. RAG-Token used 15 retrieved passages at test time, while RAG-Sequence used 50 and Thorough Decoding. The longer MS-MARCO answers and Jeopardy clues used 10 passages and a beam of four for both models, with Fast Decoding for RAG-Sequence.'
  },
  {
    heading: 'Compare open questions, generated clues and verification',
    ref: '§§3.1–4.4 · Tables 1–4',
    page: 6,
    text: "Look at what the evaluation expects to come back. An open-domain question asks for an answer string, a Jeopardy prompt needs a readable clue, and FEVER wants a label. A response can get the right answer in other words and miss the reference strings of exact match. A response can overlap a clue in word order and still put a fact in the wrong place. The paper reports different scores because the tasks ask these different things.\n\nEven an exact-match comparison needs the right answer pool. On the standard TriviaQA split, the original DPR baseline reached 57.9 and RAG-Sequence reached 56.8. On the Wikipedia split, RAG-Sequence reached 68.0 and closed-book T5+SSM scored 60.5. Comparing 68.0 directly with 57.9 would combine different split definitions.",
    table: [
      ['Open-domain QA', 'Natural Questions', 'WebQuestions', 'CuratedTrec'],
      ['DPR', '41.5', '41.1', '50.6'],
      ['RAG-Token', '44.1', '45.5', '50.0'],
      ['RAG-Sequence', '44.5', '45.2', '52.2']
    ],
    after: "On open MS-MARCO generation, RAG-Sequence scored 40.8 ROUGE-L and BART scored 38.2. That metric uses ordered reference overlap. In the Jeopardy study, raters compared 452 paired clues. They preferred RAG-Token on factuality in 42.7% of pairs and BART in 7.1%, with the remaining cases including ties or no majority. On three-label FEVER, RAG got 72.5 test accuracy versus 64.0 for BART. Its two variants compute the same mixture on a single label token. A separate audit would compare each predicted claim with its retrieved passages."
  },
  {
    heading: 'Does learning retrieval help every kind of query?',
    ref: '§4.5 · Tables 5–6 and Figure 3',
    page: 8,
    text: "A question about an official whose exact name appears in a passage can reward word matching. BM25 emphasizes informative terms and may find the matching name directly. A question that paraphrases the key evidence can reward a vector retriever trained to match meanings. On Natural Questions development data, learned retrieval with RAG-Sequence scored 44.0 exact match, compared with 41.2 for a frozen query encoder and 31.8 for BM25. On three-label FEVER development data, BM25 reached 75.1 accuracy compared with 74.5 for learned retrieval. The effect of the choice depends on which queries and evidence the evaluation contains.\n\nNow change how many results make it to the generator. Admitting the moon passage could supply the clue missing from the first passage. The retrieval probabilities are normalized over the retained set, so extra passages also change the mixture’s weights. In Figure 3, the RAG-Sequence Natural Questions curve improves as more passages enter across the tested range. RAG-Token’s curve peaks at 10. The paper used either 5 or 10 during training. Table 5 separately counts distinct three-word sequences in generated answers. That measures diversity and leaves the factual accuracy of those sequences to other checks."
  },
  {
    heading: 'Can you update an answer by changing the index?',
    ref: '§4.5 · Index hot-swapping',
    page: 8,
    text: "Two dated Wikipedias give the same trained model two different accounts of who holds an office. In Section 4.5, the authors selected 82 positions whose leadership changed. With the 2016 index the model matched 70% of the 2016 answers and 4% of the 2018 answers. With the 2018 index it matched 12% of the 2016 answers and 68% of the 2018 answers. The retriever and generator weights were the same for both snapshots, so changing the text available to retrieval shifted many predictions toward the corresponding year.\n\nThe matching index still yielded roughly one wrong answer per three questions. Take a missed office-holder and look for the new evidence within the corpus. If it exists, check whether its passage appeared in the returned candidates. If it appeared, compare the evidence and the generated answer. These are different points of failure. Swapping the library changes the text available at the first stage, while the measured answer accuracy reflects all three."
  }
];
