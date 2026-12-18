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
      text: 'If a sentence mentions “water,” it might be about ice or steam. “Solid” is a better clue for ice. The paper found “solid” was nearly nine times as likely around ice as around steam. “Gas” had the opposite pattern. Before learning any vectors, we can see those differences by comparing the fraction of each word’s neighbors that are “solid,” “gas,” or “water.”\n**GloVe** turns a large table of neighboring-word counts into a short list of numbers for each word. The goal is to keep differences like these while fitting thousands of relationships into each learned list.',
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
      text: 'Put a small **context window** around “ice” in the phrase “solid ice crystals.” Give the ice/solid and ice/crystals cells one mark each. Walk the window across the corpus, the collection of texts used for training. Every time “solid” turns up beside “ice,” that same cell grows. In the authors’ implementation, an adjacent word adds one and a word two positions away adds half.\nSuppose we count four ice/solid observations out of eight total observations near ice, and one steam/solid observation out of eight near steam. The two probabilities are 4/8 and 1/8. Dividing them gives four. That tells us “solid” favors ice four to one. The fractions account for unequal neighborhood sizes.',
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
      text: 'GloVe trains two vectors, or lists of adjustable numbers, for each word. One describes “ice” as a target. The other describes “solid” as a neighbor. Multiply matching entries and add the products, then add two learned offsets that can account for overall word frequency.\nThe result should predict the **log count**. A logarithm squeezes the range of values. Counts 1, 4, and 100 become approximately 0, 1.39, and 4.61. Suppose the ice target vector is [1, 0.5], the solid neighbor vector is [0.5, 1], and both offsets are zero. Their prediction is 1, short of the desired 1.39 by about 0.39.',
      figure: {
        alt: 'Four observations give a target log count of 1.39. A dot product from two toy vectors predicts 1.00, leaving an error of 0.39.',
        h: 243,
        note: 'Toy arithmetic for one cell. GloVe learns both vectors and their offsets across all observed pairs.',
        draw: (v, g) => {
          const {text, tag, line, arrow} = g;
          let svg = tag(320, 32, 'ice × solid   ·   4 observations', '#e6ddff', '#6746ce', 420, 48, 24);
          svg += arrow(290, 61, 158, 94, '#285db5') + arrow(350, 61, 482, 94, '#00796e');
          svg += text(157, 123, 'Count target', 26, '#285db5') + text(478, 123, 'Vector score', 26, '#00796e');
          svg += text(157, 165, 'ln(4) ≈ 1.39', 27, '#285db5') + text(478, 165, '1 × 0.5 + 0.5 × 1 = 1.00', 23, '#00796e');
          return svg + line(87, 184, 553, 184, '#d3d0e0', 2) + text(320, 222, 'Prediction is about 0.39 too low', 25, '#6746ce');
        }
      },
    },
    {
      heading: 'Give repeated observations more weight',
      text: 'A word can appear near “ice” by chance. GloVe gives pairs with few observations less weight in training. For our ice/solid count of 4, the weight is about 0.09. Square the miss of about 0.39 and multiply by 0.09. That pair adds roughly 0.014 to the training error. Training updates shared word vectors to reduce errors across the table.\nSlide up to 100 observations and the weight reaches 1. It stays there for larger counts, and the model leaves zero-count cells out of the sum. The log scale controls what the model must predict. The weight curve controls how much to care about a miss.',
      figure: {
        alt: 'The original GloVe weighting function rises as count increases up to 100 and stays flat after that. A dot marks the selected count.',
        label: 'Observed pair count', min: 1, max: 150, step: 1, value: 20,
        h: 260,
        note: 'Recreated from Equation 9 and Figure 1. This curve sets the importance of an error, separately from the log count the model predicts.',
        readout: v => `Error weight ${Math.min(1, (v / 100) ** 0.75).toFixed(2)}`,
        draw: (v, g) => {
          const {text, line, path, circle} = g;
          // Bound SVG precision so different JavaScript runtimes emit identical coordinates.
          const point = n => [86 + 3.2 * n, +(177 - 125 * Math.min(1, (n / 100) ** 0.75)).toFixed(6)];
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
      heading: 'Put the count table away and try an analogy',
      text: 'After training, the authors add each word’s two vectors to get one final vector for lookup. If the two lists for “ice” were [1, 0.5] and [0.2, 0.4], their sum would be [1.2, 0.9]. The count table helped train those numbers. To use the vector later, simply look it up.\nThe authors tested whether a move from one word to another carries across pairs. Take the vector difference from “Italy” to “Rome,” then add that change to “France.” If a search near the new point returns “Paris,” the analogy scores a point.',
      after: 'In Table 2, with 300 entries per vector and training collections of six billion tokens, GloVe answered 71.7% of the analogy questions and the authors’ skip-gram answered 69.1%. The benchmark measures selected relationships with one-word answers. Each new occurrence of “ice” still gets the same vector even when it means adding frosting.',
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
    question: '“Cloud” appears 20 times near “ice” out of 100 total observations and 40 times near “steam” out of 200. Which target does it favor? What if a different pair has just one observation?',
    answer: 'It favors neither. Both probabilities are 20%, for a ratio of one. A once-observed pair has a small training weight because that count gives little evidence.'
  },
  takeaway: 'GloVe learns compact word vectors by fitting pair counts collected across an entire corpus.'
};
