export default {
  id: 'glove',
  title: 'GloVe: Global Vectors for Word Representation',
  authors: 'Jeffrey Pennington et al.',
  source: 'https://aclanthology.org/D14-1162/',
  year: 2014,
  intro: '“Ice” and “steam” both turn up near “water.” Which neighboring words tell the two apart, and how can the answer fit inside a short list of numbers?',
  sections: [
    {
      heading: 'Compare clues, word by word',
      text: 'Imagine reading billions of words and tallying what appears near “ice” and near “steam.” “Solid” is nearly nine times as likely around ice as around steam. “Gas” favors steam. “Water” appears around both, so the ratio of its two probabilities is much closer to one. GloVe uses patterns like these to learn **word vectors**, short lists of numbers that capture how words are used.',
      figure: {
        alt: 'Four real probability ratios from GloVe Table 1 on a logarithmic scale. Solid favors ice, gas favors steam, and water and fashion are near one.',
        label: 'Context word', min: 1, max: 4, step: 1, value: 1,
        h: 237,
        readout: v => ['solid · 8.9', 'gas · 0.085', 'water · 1.36', 'fashion · 0.96'][v - 1],
        note: 'Ratios from Table 1, measured across six billion words and punctuation tokens. Equal distances from 1 mean equal advantages in opposite directions.',
        draw: (v, g) => {
          const {text, rect, circle, line, tag} = g;
          const [word, ratio, printed] = [['solid', 8.9, '8.9'], ['gas', 0.085, '0.085'], ['water', 1.36, '1.36'], ['fashion', 0.96, '0.96']][v - 1];
          const x = 320 + 182 * Math.log10(ratio);
          const ink = ratio > 1 ? '#285db5' : '#c34e0e';
          let svg = tag(320, 33, `${word}  ·  ${printed}`, '#e6ddff', '#6746ce', 211, 48, 25);
          svg += text(144, 98, 'Favors steam', 24, '#c34e0e') + text(494, 98, 'Favors ice', 24, '#285db5');
          svg += rect(67, 119, 253, 33, '#ffe1bd', 8) + rect(320, 119, 253, 33, '#dceaff', 8);
          svg += line(320, 114, 320, 166, '#686982', 2.5) + line(138, 154, 138, 167) + line(502, 154, 502, 167);
          svg += circle(x, 136, 11, '#fff', ink, 4);
          return svg + text(138, 199, '0.1', 23) + text(320, 199, '1', 23) + text(502, 199, '10', 23) + text(320, 229, 'Likelihood near ice ÷ near steam', 21, '#686982');
        }
      }
    },
    {
      heading: 'Make a tally across the whole text',
      text: 'Slide a small window over the text. When “solid” sits inside the window around “ice,” add to the cell for that pair. An adjacent word adds one to the tally. A word two positions away adds half. Each row of the table describes one target’s neighborhood. To get a probability such as “solid” around “ice,” divide that cell by the total of the “ice” row.',
      figure: {
        alt: 'Toy excerpts show solid and cold near ice and gas and hot near steam. The associated cells in a count table each receive one mark.',
        h: 280,
        note: 'A miniature count table using only adjacent pairs. “Global” means the tally keeps adding through the entire collection of texts.',
        draw: (v, g) => {
          const {text, rect, line, tag} = g;
          let svg = text(320, 27, 'Two toy text windows', 24, '#202238', 700);
          for (const [center, words, fill, ink] of [[166, ['solid', 'ice', 'cold'], '#dceaff', '#285db5'], [474, ['hot', 'steam', 'gas'], '#ffe1bd', '#c34e0e']]) {
            svg += rect(center - 139, 45, 278, 47, fill, 12);
            for (let i = 0; i < 3; i++) svg += i === 1 ? tag(center, 69, words[i], ink, '#fff', 106, 37, 23) : text(center + (i - 1) * 94, 77, words[i], 22, ink);
          }
          svg += text(81, 145, 'Target', 22, '#686982') + text(179, 145, 'solid', 22) + text(294, 145, 'cold', 22) + text(409, 145, 'hot', 22) + text(524, 145, 'gas', 22);
          svg += line(31, 157, 609, 157, '#d3d0e0', 2);
          for (const [y, name, hits, fill, ink] of [[188, 'ice', [1, 1, 0, 0], '#dceaff', '#285db5'], [243, 'steam', [0, 0, 1, 1], '#ffe1bd', '#c34e0e']]) {
            svg += text(81, y + 8, name, 23, ink);
            for (let i = 0; i < hits.length; i++) svg += tag(179 + 115 * i, y, String(hits[i]), hits[i] ? fill : '#f0f0f4', hits[i] ? ink : '#686982', 85, 43, 24);
          }
          return svg;
        }
      }
    },
    {
      heading: 'Fit small vectors to a big table',
      text: 'The count table can have millions of filled cells. GloVe learns two vectors per word, one for each role in a pair. The dot product of those vectors, plus two adjustable offsets, should predict the **log count**. The log compresses large counts. Training also weights each error so a pair seen once matters less than a well-observed pair.',
      figure: {
        alt: 'The original GloVe weighting function rises as count increases up to 100 and stays flat after that. A dot marks the selected count.',
        label: 'Observed pair count', min: 1, max: 150, step: 1, value: 20,
        h: 260,
        note: 'Recreated from Equation 9 and Figure 1. This curve sets the importance of an error, separately from the log count the model predicts.',
        readout: v => `Error weight ${Math.min(1, (v / 100) ** 0.75).toFixed(2)}`,
        draw: (v, g) => {
          const {text, line, path, circle} = g;
          const point = n => [86 + 3.2 * n, 177 - 125 * Math.min(1, (n / 100) ** 0.75)];
          const [x, y] = point(v);
          const d = Array.from({length: 31}, (_, i) => `${i === 0 ? 'M' : 'L'}${point(i * 5).join(' ')}`).join(' ');
          let svg = text(21, 29, 'Error weight', 23, '#202238', 650, 'start');
          svg += line(86, 52, 566, 52, '#d3d0e0', 2) + line(86, 177, 575, 177) + line(86, 177, 86, 48);
          svg += path(d, '#6746ce', 4) + line(x, y, x, 177, '#b52e62', 2) + circle(x, y, 9, '#fff', '#b52e62', 4);
          return svg + text(58, 60, '1', 23) + text(58, 184, '0', 23) + text(86, 212, '0', 22) + text(406, 212, '100', 22) + text(566, 212, '150', 22) + text(320, 243, 'Pair count', 23, '#686982');
        }
      },
      aside: {
        title: 'From a count to an error',
        formula: 'f(Xᵢⱼ) × (wᵢ · w̃ⱼ + bᵢ + b̃ⱼ − ln Xᵢⱼ)²',
        body: 'Xᵢⱼ is the observed count for target i and context j. The dot product multiplies corresponding entries of the two vectors and adds them. The offsets bᵢ and b̃ⱼ can account for overall frequency. Training adds this weighted squared error for observed cells and leaves zero-count cells out.',
        ref: 'Equations 8–9'
      }
    },
    {
      heading: 'Can those vectors finish an analogy?',
      text: 'The authors asked whether a move through the vocabulary could carry over from one pair to another. For country and capital names, the move from “Italy” to “Rome” should help you get from “France” to “Paris.” A model scores a point if its vector search finds the expected word.',
      after: 'In Table 2, using vectors with 300 numbers trained on six billion tokens, GloVe answered 71.7% of the analogy questions and the authors’ skip-gram run answered 69.1%. The test checks specific relationships with single-word answers. A word such as “ice” still gets one final vector even if people use it in several different senses.',
      figure: {
        alt: 'GloVe scored 71.7 percent, skip-gram scored 69.1 percent, and CBOW scored 65.7 percent on the analogy task in Table 2.',
        h: 212,
        note: 'Three reported results from Table 2 with the same corpus size and vector length. Bar lengths share a 0–100% scale.',
        draw: (v, g) => {
          const {text, rect} = g;
          let svg = text(22, 28, 'Analogy accuracy', 25, '#202238', 700, 'start');
          for (const [i, [label, score, ink]] of [['GloVe', 71.7, '#6746ce'], ['Skip-gram', 69.1, '#00796e'], ['CBOW', 65.7, '#285db5']].entries()) {
            const y = 52 + i * 54;
            svg += text(22, y + 23, label, 22, ink, 650, 'start') + rect(156, y, 382, 28, '#f0eef6', 7) + rect(156, y, score * 3.82, 28, ink, 7) + text(588, y + 23, `${score}%`, 22, ink);
          }
          return svg;
        }
      }
    }
  ],
  check: {
    question: 'Suppose “cloud” is equally common near “ice” and “steam,” but “frozen” is much more likely near “ice.” Which word tells you more about the difference?',
    answer: '“Frozen” does. Its probability ratio is far from one. “Cloud” may show up often, but it has little power to distinguish these targets when its ratio is close to one.'
  }
};
