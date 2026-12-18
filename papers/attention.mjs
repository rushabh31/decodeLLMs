export default {
  id: 'attention',
  title: 'Attention Is All You Need',
  authors: 'Ashish Vaswani et al.',
  source: 'https://arxiv.org/abs/1706.03762',
  year: 2017,
  intro: 'In “New laws make voting more difficult,” the words “make” and “difficult” belong together. How can a translation model connect them across the sentence?',
  sections: [
    {
      heading: 'Let distant words share information',
      text: 'Start with a numerical description of each word. A Transformer layer can update a description using information from any position, including its own. When the description for “make” gathers information from “difficult,” it gets a clue about the role that verb plays. This is **self-attention** because the words being updated and the words supplying information come from the same sentence.',
      figure: {
        alt: 'Arcs of different widths connect the word make to laws, voting, more and difficult in the same sentence.',
        h: 224,
        draw: (v, g) => {
          const { text, rect, path, circle } = g
          const words = ['New', 'laws', 'make', 'voting', 'more', 'difficult']
          const xs = [53, 145, 243, 349, 459, 574]
          return [1, 3, 4, 5].map((i, k) => {
            const heights = [62, 65, 29, -35]
            const widths = [3, 5, 3, 8]
            return path('M243 144 Q' + ((243 + xs[i]) / 2) + ' ' + heights[k] + ' ' + xs[i] + ' 144', '#6746ce', widths[k])
              + circle(xs[i], 144, 4, '#6746ce')
          }).join('')
            + words.map((word, i) => {
              const width = [72, 78, 86, 98, 85, 105][i]
              return rect(xs[i] - width / 2, 151, width, 49, i === 2 ? '#6746ce' : '#e6ddff', 9)
                + text(xs[i], 184, word, 22, i === 2 ? '#fff' : '#4935a0')
            }).join('')
            + text(26, 39, 'One word’s view', 23, '#6746ce', 650, 'start')
        },
        note: 'A shorter sentence and illustrative line weights inspired by Figure 3. The authors show a head linking “making” to “more difficult” in a longer sentence.'
      }
    },
    {
      heading: 'Turn a match into a share',
      text: 'Each position supplies a **key**, a numerical description to match against, and a **value**, the information it can contribute. “Make” sends a **query**. Compare the query with each key to get a score. A function called **softmax** turns the scores into shares that add to 100%. The output mixes the values in those proportions. Raising the score for “difficult” gives it a larger share and shrinks every other share.',
      figure: {
        alt: 'Four example attention scores become percentages. The weight for difficult grows when its score increases.',
        label: 'Score for “difficult”', min: -2, max: 5, step: 0.5, value: 2,
        h: 250,
        draw: (v, g) => {
          const { text, rect, line } = g
          const words = ['make', 'voting', 'more', 'difficult']
          const scores = [0, 1, 0.5, v]
          const total = scores.reduce((sum, score) => sum + Math.exp(score), 0)
          return text(30, 34, 'Key', 23, '#202238', 600, 'start')
            + text(205, 34, 'Score', 23)
            + text(277, 34, 'Share of the mix', 23, '#202238', 600, 'start')
            + line(30, 49, 611, 49, '#e6ddff', 2)
            + words.map((word, i) => {
              const y = 79 + i * 46
              const share = Math.exp(scores[i]) / total
              const fill = i === 3 ? '#c8f2e6' : '#e6ddff'
              const ink = i === 3 ? '#00796e' : '#6746ce'
              return text(30, y + 8, word, 24, ink, 650, 'start')
                + text(205, y + 8, scores[i], 23, ink)
                + rect(277, y - 14, share * 250, 28, fill, 6)
                + text(289 + share * 250, y + 8, (share * 100).toFixed(1) + '%', 22, ink, 650, 'start')
            }).join('')
        },
        readout: v => {
          const share = Math.exp(v) / (1 + Math.exp(1) + Math.exp(0.5) + Math.exp(v))
          return '“Difficult” supplies ' + (100 * share).toFixed(1) + '% of this mix'
        },
        note: 'Toy scores for four positions. Softmax gives every allowed position a share, even with a negative score.'
      },
      aside: {
        title: 'What is inside one attention head?',
        formula: 'Attention(Q, K, V) = softmax(QKᵀ / √dₖ) V',
        body: 'Q, K and V contain rows of queries, keys and values. A dot product multiplies matching components of two rows and sums them. The division by the square root of key width dₖ keeps typical scores from growing too large. Each head learns its own projections for these three kinds of row, so heads can mix information differently.',
        ref: 'Equation 1 and Section 3.2.2'
      }
    },
    {
      heading: 'Read the source, write the translation',
      text: 'The **encoder** adds a list of numbers encoding each word’s position, then updates the English words together. The **decoder** can attend to that full encoded sentence. It also attends to its own German prefix. A mask hides later output positions, so each prediction can depend only on the German text available at that point. Run the decoder repeatedly to build the translation.',
      figure: {
        alt: 'The entire English source is visible while the German decoder grows its prefix and predicts one new word.',
        label: 'German words already written', min: 0, max: 5, step: 1, value: 3,
        h: 226,
        draw: (v, g) => {
          const { text, rect, path, arrow } = g
          const source = ['New', 'laws', 'make', 'voting', 'more', 'difficult']
          const target = ['Neue', 'Gesetze', 'machen', 'das', 'Wählen', 'schwieriger']
          const xs = [58, 158, 268, 366, 462, 573]
          const sourceWidths = [72, 76, 82, 91, 78, 108]
          const targetWidths = [78, 105, 106, 68, 98, 116]
          return text(16, 31, 'English source', 23, '#285db5', 650, 'start')
            + source.map((word, i) => {
              const x = xs[i]
              return rect(x - sourceWidths[i] / 2, 46, sourceWidths[i], 45, '#dceaff', 9)
                + text(x, 76, word, 22, '#285db5')
                + path('M' + x + ' 92 Q' + x + ' 115 ' + xs[v] + ' 130', '#285db5', 2)
            }).join('')
            + arrow(xs[v], 129, xs[v], 149, '#285db5', 2.5)
            + target.map((word, i) => {
              const x = xs[i]
              return rect(x - targetWidths[i] / 2, 154, targetWidths[i], 45, i === v ? '#6746ce' : i < v ? '#e6ddff' : '#f3f2f7', 8)
                + text(x, 184, i <= v ? word : '·', 21, i === v ? '#fff' : '#6746ce')
            }).join('')
        },
        readout: v => 'Next word in this example · ' + ['Neue', 'Gesetze', 'machen', 'das', 'Wählen', 'schwieriger'][v],
        note: 'The solid purple word is the next prediction in a toy translation. Later German positions stay hidden.'
      }
    },
    {
      heading: 'How well did it translate?',
      text: 'Table 2 compares systems on the WMT 2014 English-to-German benchmark. The large Transformer reached 28.4 BLEU points, versus 26.36 for the ConvS2S ensemble, a system that combined several convolution-based models. BLEU rewards word sequences that match human reference translations. It can miss whether an individual sentence preserves its meaning.',
      after: 'Table 1 also shows a cost of attending everywhere. A full self-attention layer compares every pair of positions, so doubling the sentence length gives roughly four times as many pairs.',
      figure: {
        alt: 'Three results on the English-to-German test show 26.36 BLEU for ConvS2S, 27.3 for base Transformer and 28.4 for big Transformer.',
        h: 266,
        draw: (v, g) => {
          const { text, rect, line } = g
          const rows = [['ConvS2S ensemble', 26.36, '#dceaff', '#285db5'], ['Transformer base', 27.3, '#e6ddff', '#6746ce'], ['Transformer big', 28.4, '#c8f2e6', '#00796e']]
          const start = 250
          return [0, 10, 20, 30].map(n => line(start + n * 10.3, 35, start + n * 10.3, 192, '#e6ddff', 2)
            + text(start + n * 10.3, 219, n, 21)).join('')
            + rows.map(([name, score, fill, ink], i) => {
              const y = 63 + 53 * i
              return text(24, y + 8, name, 23, '#202238', 600, 'start')
                + rect(start, y - 13, 10.3 * score, 26, fill, 4)
                + text(start + 10.3 * score + 9, y + 8, score, 22, ink, 700, 'start')
            }).join('')
            + text(559, 252, 'BLEU', 21)
        },
        note: 'English-to-German scores from Table 2. Longer bars indicate more overlap with the reference translations.'
      }
    }
  ],
  check: {
    question: 'While predicting “das,” which German words in the example can the decoder use?',
    answer: 'It can use “Neue Gesetze machen,” the German prefix it already has. It can also look at the full English source through encoder-decoder attention.'
  }
}
