export default {
  id: 'rag',
  title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks',
  authors: 'Patrick Lewis et al.',
  source: 'https://arxiv.org/abs/2005.11401',
  year: 2020,
  intro: 'Which world has methane lakes, and what does it orbit? A model could guess from memory. What if it could first look up a few short passages about the question?',
  sections: [
    {
      heading: 'Let the model open a book',
      text: '**Retrieval-augmented generation**, or RAG, splits the work in two. A retriever searches a collection of passages for useful clues. A generator uses the question and the retrieved material to write text. One passage might mention Titan’s methane lakes. Another might explain that Titan is a moon of Saturn. Together they contain the pieces of a reply.',
      figure: {
        alt: 'Two retrieved passages answer which world has methane lakes and what it orbits. One names Titan and the other identifies Saturn.',
        h: 306,
        note: 'This toy question follows the retriever and generator roles in Figure 1. The passages are short paraphrases for this guide.',
        draw: (v, g) => {
          const {text, rect, flow, path, tag} = g;
          let svg = text(320, 30, 'Which world has methane lakes?', 26, '#202238', 700)
            + text(320, 65, 'What does it orbit?', 26, '#202238', 700);
          svg += path('M320 77 v9 M320 86 H169 M320 86 H471', '#6746ce', 3);
          svg += flow(169, 87, 169, 109) + flow(471, 87, 471, 109);
          for (const [x, base, light, ink, title, l1, l2] of [[25, 169, '#c8f2e6', '#00796e', 'Passage A', 'Titan has', 'methane lakes.'], [327, 471, '#dceaff', '#285db5', 'Passage B', 'Titan is a moon', 'of Saturn.']]) {
            svg += rect(x, 116, 288, 106, light, 11);
            svg += text(base, 143, title, 21, ink, 700) + text(base, 177, l1, 23, ink) + text(base, 205, l2, 23, ink);
          }
          svg += path('M169 224 v17 H471 v-17 M320 241 v18', '#6746ce', 3);
          return svg + tag(320, 280, 'Titan has methane lakes and orbits Saturn.', '#e6ddff', '#6746ce', 568, 45, 25);
        }
      }
    },
    {
      heading: 'Give each passage a relevance score',
      text: 'The paper’s retriever represents the question and each Wikipedia passage as a vector, a list of numbers. Multiplying matching entries and adding them gives a similarity score. The retriever keeps the highest-scoring passages, called the **top k**. A function called softmax turns scores into weights, giving higher scores more weight. A relevant passage still has to rank high enough to make the cut.',
      figure: {
        alt: 'Four toy results are ordered from highest to lowest score. Raising the retrieval limit includes additional passages.',
        label: 'Passages retrieved', min: 1, max: 4, step: 1, value: 2,
        h: 272,
        readout: v => ['Only the methane-lakes clue', 'Both useful clues', 'Both clues and one distraction', 'Both clues and two distractions'][v - 1],
        note: 'These illustrative scores set the order of the shortlist. With two passages, softmax gives weights of about 0.60 and 0.40.',
        draw: (v, g) => {
          const {text, rect, circle, path} = g;
          let svg = text(34, 32, 'Ranked passages', 25, '#202238', 700, 'start') + text(570, 32, 'Score', 23, '#686982');
          const rows = [['Titan’s methane lakes', '8.0'], ['Titan, a moon of Saturn', '7.6'], ['Saturn’s rings', '5.9'], ['Methane on Earth', '4.7']];
          for (const [i, [label, score]] of rows.entries()) {
            const y = 48 + 54 * i;
            const active = i < v;
            const ink = active ? '#00796e' : '#686982';
            svg += rect(24, y, 592, 45, active ? '#c8f2e6' : '#f0f0f4', 9);
            svg += circle(52, y + 22, 13, active ? ink : '#fff');
            svg += active ? path(`M46 ${y + 22} l4 4 8 -8`, '#fff', 3) : text(52, y + 28, '·', 21, ink);
            svg += text(82, y + 30, label, 24, ink, 650, 'start') + text(570, y + 30, score, 24, ink);
          }
          return svg;
        }
      }
    },
    {
      heading: 'Mix evidence while writing',
      text: 'The original paper tries two ways to combine clues. **RAG-Sequence** scores a whole answer separately with each passage, then mixes those scores. **RAG-Token** mixes the passages’ predictions for each next token, a piece of text such as a word or part of one. The shortlist stays the same, but a different passage can strongly support each part of the answer.',
      figure: {
        alt: 'Two passage-conditioned models supply next-word probabilities. The larger contribution changes from the lakes passage for Titan to the Saturn passage for Saturn.',
        label: 'Answer position', min: 1, max: 2, step: 1, value: 1,
        h: 242,
        readout: v => v === 1 ? '“Titan” has a mixed probability of 0.62' : '“Saturn” has a mixed probability of 0.48',
        note: 'A toy RAG-Token calculation using the rounded weights for the two highest-ranked passages. Each line multiplies the passage’s probability of the highlighted word by its retrieval weight.',
        draw: (v, g) => {
          const {text, tag, rect, flow} = g;
          const first = v === 1;
          let svg = tag(209, 34, 'Titan', first ? '#e6ddff' : '#f0f0f4', first ? '#6746ce' : '#686982', 105, 46, 25);
          svg += text(320, 43, 'orbits', 24, '#686982');
          svg += tag(433, 34, 'Saturn', first ? '#f0f0f4' : '#e6ddff', first ? '#686982' : '#6746ce', 120, 46, 25);
          const rows = [[124, 'Lakes passage', first ? '0.90' : '0.20', '× 0.60', '#c8f2e6', '#00796e'], [516, 'Moon passage', first ? '0.20' : '0.90', '× 0.40', '#dceaff', '#285db5']];
          for (const [x, label, p, w, fill, ink] of rows) {
            svg += rect(x - 106, 95, 212, 90, fill, 10);
            svg += text(x, 125, label, 23, ink) + text(x, 163, `${p}  ${w}`, 24, ink);
          }
          svg += flow(232, 150, 260, 150) + flow(408, 150, 380, 150);
          svg += tag(320, 150, first ? '0.62' : '0.48', '#e6ddff', '#6746ce', 112, 65, 29);
          return svg + text(320, 226, 'Weighted next-word probability', 23, '#6746ce');
        }
      },
      aside: {
        title: 'Calculate one token’s probability',
        formula: 'p(next | question, prefix) ≈ Σₚ weight(p) × p(next | question, p, prefix)',
        body: 'For one candidate next token, run the generator separately with each retained passage p. Multiply each prediction by its retrieval weight and add the products. The prefix is the answer text already written. The toy diagram skips “orbits” to focus on the two evidence-bearing positions.',
        ref: 'Section 2.1'
      }
    },
    {
      heading: 'How much did retrieval help?',
      text: 'On the Natural Questions test, the model had to produce short answers to real search questions. Table 1 counts an answer when it matches a reference after simple text normalization. RAG-Sequence scored 44.5%, compared with 36.6% for T5+SSM, a text generator working from its trained weights alone. The paper also compared against DPR, a system that searched passages and extracted an answer.',
      after: 'DPR scored 41.5%. Even the best reported Natural Questions result missed more than half the answers. A helpful passage can be absent, and a generator can still write a claim that its passages fail to support.',
      figure: {
        alt: 'Natural Questions exact-match scores were 36.6 percent for T5+SSM, 41.5 for DPR, and 44.5 for RAG-Sequence.',
        h: 218,
        note: 'Natural Questions test scores from Table 1. Bar lengths share a 0–100% scale.',
        draw: (v, g) => {
          const {text, rect} = g;
          let svg = text(22, 31, 'Exact-match answers', 25, '#202238', 700, 'start');
          for (const [i, [name, score, ink]] of [['T5+SSM', 36.6, '#285db5'], ['DPR', 41.5, '#00796e'], ['RAG-Sequence', 44.5, '#6746ce']].entries()) {
            const y = 54 + 53 * i;
            svg += text(22, y + 22, name, 22, ink, 650, 'start') + rect(211, y, 319, 27, '#f0eef6', 7) + rect(211, y, score * 3.19, 27, ink, 7) + text(588, y + 22, `${score}%`, 22, ink);
          }
          return svg;
        }
      }
    }
  ],
  check: {
    question: 'If the first result mentions Titan but omits Saturn, which part of the system can bring in a passage about its orbit?',
    answer: 'The retriever can add a passage about Saturn to the shortlist, provided it ranks high enough. The generator then uses the evidence it receives to score possible answers.'
  }
};
