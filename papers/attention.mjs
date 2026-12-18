export default {
  id: 'attention',
  title: 'Attention Is All You Need',
  authors: 'Ashish Vaswani et al.',
  source: 'https://arxiv.org/abs/1706.03762v5',
  year: 2017,
  intro: 'In “New laws make voting more difficult,” the words “make” and “difficult” belong together. How can a translation model connect them across the sentence?',
  sections: [
    {
      heading: 'Read the whole sentence, then write one piece at a time',
      text: 'Start with “New laws make voting more difficult.” We want “Neue Gesetze machen das Wählen schwieriger.” The **encoder** reads the whole English sentence and leaves behind one context-rich description for each piece of it. The **decoder** consults those descriptions while writing German. After “Neue Gesetze machen,” its immediate job is to predict the next piece.',
      figure: {
        alt: 'An English sentence passes through the encoder. The decoder takes that encoded source and the German prefix, then adds das.',
        h: 265,
        draw: (_, g) => {
          const {text, tag, arrow, flow, path} = g
          return text(320, 32, 'New laws make voting more difficult', 24, '#285db5')
            + flow(320, 44, 320, 73, '#285db5', 3)
            + tag(320, 102, 'Encode the source', '#dceaff', '#285db5', 245, 46, 23)
            + arrow(320, 128, 320, 161, '#285db5', 3)
            + text(132, 135, 'German so far', 21, '#6746ce')
            + text(130, 161, 'Neue Gesetze', 22, '#6746ce')
            + text(130, 186, 'machen', 22, '#6746ce')
            + arrow(205, 193, 243, 193, '#6746ce', 3)
            + tag(320, 193, 'Decode', '#e6ddff', '#4935a0', 145, 46, 23)
            + flow(399, 194, 457, 194, '#6746ce', 3)
            + tag(515, 193, 'das', '#c8f2e6', '#00796e', 100, 46, 23)
            + path('M516 220V241H321V221', '#00796e', 2)
            + text(191, 248, 'Append and repeat', 21, '#00796e')
        },
        note: 'The toy translation uses whole words for clarity. Figure 1 shows the Transformer’s encoder and decoder.'
      },
      after: 'The encoder runs once for this sentence. The decoder repeats its next-piece calculation until it reaches an end marker or the length limit. First, let’s see how the English descriptions get their context.'
    },
    {
      heading: 'Give each token a row and a position',
      text: 'A **token** is one piece of text. It may be a whole word or a chunk of one. For this example, treat “make” as a single token. An **embedding** is a learned row of numbers attached to that token. Add another row of the same length that describes its position. The result carries both the identity of “make” and where it appears.',
      figure: {
        alt: 'Toy rows show the same embedding for make plus a positional row. Changing the position changes the resulting row.',
        label: 'Position of “make” in the toy sequence', min: 1, max: 6, step: 1, value: 3,
        h: 209,
        draw: (v, g) => {
          const {text, rect, arrow} = g
          const pos = [Math.sin(v - 1), Math.cos(v - 1)]
          const rows = [[0.8, 0.4], pos, [0.8 + pos[0], 0.4 + pos[1]]]
          const names = ['Token “make”', 'Position ' + v, 'Input row']
          const fills = ['#e6ddff', '#dceaff', '#c8f2e6']
          const inks = ['#6746ce', '#285db5', '#00796e']
          return rows.map((row, i) => {
            const cx = [106, 322, 538][i]
            return text(cx, 48, names[i], 23, inks[i])
              + row.map((n, j) => rect(cx - 74 + j * 77, 77, 70, 65, fills[i], 8)
                + text(cx - 39 + j * 77, 117, n.toFixed(2), 23, inks[i])).join('')
          }).join('')
            + text(214, 119, '+', 29, '#202238')
            + arrow(408, 109, 449, 109)
            + text(320, 184, 'Add corresponding numbers', 23)
        },
        readout: v => 'At position ' + v + ', “make” starts with the row [' + (0.8 + Math.sin(v - 1)).toFixed(2) + ', ' + (0.4 + Math.cos(v - 1)).toFixed(2) + '].',
        note: 'The first pair of the paper’s 512 position coordinates, counted from zero. The third word uses index 2. The token row is a toy example after scaling.'
      },
      after: 'Without position information, the encoder’s self-attention gives no special status to the third token. Changing the order while carrying along each token’s numbers would simply rearrange the rows. Adding positions lets the model distinguish sequences made of the same pieces.',
      aside: {
        title: 'Why use more than one position number?',
        body: 'The paper uses sine and cosine pairs at several wavelengths, so some coordinates change rapidly across positions and others slowly. It also tested learned position rows and found nearly identical translation results in that comparison.',
        ref: 'Section 3.5 and Table 3(E)'
      }
    },
    {
      heading: 'Let distant words share information',
      text: '“Make” might describe building something or causing a change. Here, “voting more difficult” helps settle the meaning. In **self-attention**, each position gathers information from the same sentence it belongs to. It can read its own row and the row for “difficult” directly. A different position, such as “laws,” computes its own mixture.',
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
        note: 'These four links illustrate the idea. Figure 3 shows several heads attending from “making” to “more difficult” in a longer sentence. The next exercise uses a separate set of four words.'
      }
    },
    {
      heading: 'Make three different rows for each position',
      text: 'From the row for “make,” the layer builds a **query** for finding relevant information. From the row for “difficult,” it builds a **key** describing what a query might match and a **value** containing what that position can contribute. Every position makes all three. The same learned recipe for making queries is used everywhere, and keys and values have their own learned recipes.',
      figure: {
        alt: 'The make query and difficult key are compared to get a score. The difficult value travels separately toward the mixture.',
        h: 261,
        draw: (_, g) => {
          const {text, tag, flow, path, arrow} = g
          return text(120, 29, 'From “make”', 23, '#6746ce')
            + text(461, 29, 'From “difficult”', 23, '#285db5')
            + tag(120, 72, 'Query [2, 0]', '#e6ddff', '#4935a0', 170, 48, 22)
            + tag(353, 72, 'Key [√2, 1]', '#dceaff', '#285db5', 163, 48, 22)
            + tag(538, 72, 'Value [2, 0]', '#c8f2e6', '#00796e', 163, 48, 22)
            + path('M120 100V123H225', '#6746ce', 3)
            + path('M353 100V123H247', '#285db5', 3)
            + arrow(235, 125, 235, 150)
            + tag(235, 178, 'Match score 2', '#e6ddff', '#4935a0', 200, 47, 23)
            + flow(538, 102, 538, 152, '#00796e', 3)
            + text(538, 182, 'For the mix', 23, '#00796e')
            + text(320, 236, 'Divide the dot product by √2', 24)
        },
        note: 'Toy rows. The diagram shows only the query and one of the key–value pairs used for that query.'
      },
      after: 'Compare “make” with “difficult” by multiplying corresponding numbers and adding, a calculation called a **dot product**. Here it is 2 × √2 + 0 × 1. Divide by √2, the square root of the number of key coordinates. The scaled score is 2. The scaling keeps typical scores from becoming too large for wide rows.'
    },
    {
      heading: 'Turn a match into a share',
      text: 'Repeat that comparison between the “make” query and every key. To keep the arithmetic readable we’ll show only “make,” “voting,” “more” and “difficult.” In the full sentence, “New” and “laws” would have scores too.\nThese four scores are 0, 1, 0.5 and 2. To get shares, **softmax** raises the fixed number e (about 2.72) to each score, then divides each result by their sum. At score 2, “difficult” gets e², about 7.39, out of a total of 12.76. That is about 58%.',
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
        note: 'Toy attention row with two positions left out. Raising the last score gives its value more weight and reduces the other shares.'
      }
    },
    {
      heading: 'Use the shares to mix the value rows',
      text: 'Each share tells us how much of that position’s value row to take. Start again at score 2. With “difficult” at 57.9% and its toy value [2, 0], it contributes about [1.16, 0]. “Voting” has value [0, 2] and a 21.3% share, contributing [0, 0.43]. Add the contributions from all four positions one coordinate at a time. This head’s output for “make” is about [1.24, 0.43].\nLower the score to 0. Can the share for “more” grow while its contribution stays exactly zero?',
      figure: {
        alt: 'Four value rows are multiplied by their attention shares and then added to make a new two-number row.',
        h: 289, label: 'Score for “difficult”', min: -2, max: 5, step: 0.5, value: 2,
        draw: (v, g) => {
          const {text, rect, line, arrow} = g
          const scores = [0, 1, .5, v].map(Math.exp)
          const sum = scores.reduce((a,b)=>a+b)
          const words = ['make','voting','more','difficult']
          const pair = values => '[' + values.map(n => n===0?'0':n.toFixed(2)).join(', ') + ']'
          const output = [0,0]
          const rows = [[1,0],[0,2],[0,0],[2,0]].map((value,i)=>{
            const weight = scores[i]/sum
            const contribution = value.map((n,j)=>{
              output[j] += weight*n
              return weight*n
            })
            return [words[i], (weight*100).toFixed(1)+'%', '['+value.join(', ')+']', pair(contribution)]
          })
          return text(28, 29, 'Position', 22, '#202238', 650, 'start')
            + text(208, 29, 'Share', 22)
            + text(348, 29, 'Value', 22)
            + text(516, 29, 'Contribution', 22)
            + line(25, 42, 613, 42, '#e6ddff', 2)
            + rows.map(([word, share, value, contribution], i) => {
              const y = 73 + 45 * i
              const ink = i === 3 ? '#00796e' : '#6746ce'
              return text(28, y, word, 23, ink, 650, 'start')
                + text(208, y, share, 22, ink)
                + text(279, y, '×', 22)
                + text(348, y, value, 22, ink)
                + arrow(412, y - 7, 446, y - 7, '#6746ce', 2)
                + text(516, y, contribution, 22, ink)
            }).join('')
            + line(388, 228, 612, 228, '#00796e', 2)
            + rect(388, 239, 225, 40, '#c8f2e6', 8)
            + text(500, 267, pair(output), 25, '#00796e')
            + text(28, 266, 'Mixed row for “make”', 23, '#202238', 650, 'start')
        },
        readout: v => {
          const total = 1+Math.E+Math.exp(.5)+Math.exp(v)
          return 'The new row is ['+((1+2*Math.exp(v))/total).toFixed(2)+', '+(2*Math.E/total).toFixed(2)+']. “More” gets '+(100*Math.exp(.5)/total).toFixed(1)+'% but carries [0, 0].'
        },
        note: 'This second experiment starts at the original score of 2. Values are invented. We round only after adding the contributions.'
      },
      after: '“Voting” and the other positions go through the same steps with their own queries. The layer can compute all those mixtures together. Each mixture reads from the same input rows before any row is updated.'
    },
    {
      heading: 'Give each head its own way to look',
      text: 'The calculation we just traced is one attention **head**. Another head starts with the same input rows but learns different recipes for queries, keys and values. One head might pair “make” with “difficult” while another pays more attention to “laws.” The Transformer puts all the heads’ outputs side by side for each position. A learned linear transformation mixes them back into one row of the model’s usual width.',
      figure: {
        alt: 'Two attention heads connect make to different words and produce separate rows. The rows are joined, then mixed.',
        h: 245,
        draw: (_, g) => {
          const {text, tag, rect, path, arrow} = g
          return text(140, 29, 'Head 1', 24, '#6746ce') + text(500, 29, 'Head 2', 24, '#00796e')
            + path('M67 84Q140 12 214 84', '#6746ce', 4)
            + path('M430 84Q500 12 567 84', '#00796e', 4)
            + text(61, 110, 'make', 22, '#6746ce') + text(215, 110, 'difficult', 22, '#6746ce')
            + text(430, 110, 'make', 22, '#00796e') + text(567, 110, 'laws', 22, '#00796e')
            + arrow(144, 120, 216, 149, '#6746ce', 3)
            + arrow(500, 120, 414, 149, '#00796e', 3)
            + rect(223, 134, 96, 30, '#e6ddff', 4) + rect(322, 134, 90, 30, '#c8f2e6', 4)
            + text(320, 193, 'Join the head outputs', 23)
            + arrow(320, 200, 320, 217)
            + rect(267, 220, 106, 17, '#dceaff', 4)
            + text(390, 236, 'Mix into one row', 21, '#285db5', 650, 'start')
        },
        note: 'Two illustrative heads. The paper used eight in the base model. These arcs illustrate possible roles rather than identifying learned linguistic rules.'
      },
      aside: {
        title: 'How do the rows become a single matrix calculation?',
        formula: 'Attention(Q, K, V) = softmax(QKᵀ / √dₖ) V',
        body: 'Stack the query rows in Q, key rows in K and values in V. The matrix product QKᵀ contains one comparison per query–key pair. Apply softmax across the keys in each query row, then multiply by V to add the value rows in those proportions. Each head performs this calculation in its own learned representation.',
        ref: 'Equation 1 and Section 3.2.2'
      }
    },
    {
      heading: 'Build a block that can be repeated',
      text: 'Attention is the part that shares information between positions. Around it is a **residual connection**. Add its output row to the original row, so the block can keep earlier information and add a change. Then **layer normalization** centers the row around its mean, divides by a measure of its spread and applies learned scales and shifts. A **feed-forward network** transforms each row on its own, followed by another addition and normalization.',
      figure: {
        alt: 'Each encoder block adds a shortcut around attention and around the feed-forward step. The diagram labels the two normalizations.',
        h: 262,
        draw: (_, g) => {
          const {text, tag, line, path, arrow} = g
          return text(105, 44, 'Input rows', 23)
            + arrow(169, 43, 211, 43)
            + tag(305, 43, 'Self-attention', '#e6ddff', '#4935a0', 171, 45, 22)
            + arrow(397, 43, 449, 43, '#6746ce')
            + tag(531, 43, 'Add & norm', '#c8f2e6', '#00796e', 151, 45, 22)
            + path('M169 43 V87 H531 V68', '#6746ce', 2.5)
            + text(318, 113, 'Input shortcut', 22, '#6746ce')
            + path('M608 43 H625 V132 H106 V163 H174', '#285db5', 2.5)
            + arrow(174, 163, 205, 163, '#285db5', 2.5)
            + tag(307, 163, 'Feed-forward', '#dceaff', '#285db5', 192, 45, 22)
            + arrow(407, 163, 449, 163, '#285db5')
            + tag(531, 163, 'Add & norm', '#c8f2e6', '#00796e', 151, 45, 22)
            + path('M171 163 V204 H471 V188', '#285db5', 2.5)
            + text(318, 231, 'Second shortcut', 22, '#285db5')
            + arrow(531, 188, 531, 232, '#00796e')
            + text(531, 253, 'To next block', 22, '#00796e')
        },
        note: 'One encoder block from Figure 1. Both additions are followed by normalization in the original Transformer.'
      },
      after: 'Stack six such encoder blocks, as the paper did. Each block can use the context built by the one below. The final English rows are the ones the German decoder can read.'
    },
    {
      heading: 'Read the source, write the translation',
      text: 'The decoder starts with the German prefix on its own rows. Its **masked self-attention** gives each row access only to itself and earlier rows. Then **cross-attention** builds queries from the decoder rows, but takes keys and values from the encoder’s English rows. The decoder can use the whole English sentence at any step. A feed-forward network follows, with additions and normalizations around these three operations. The original model stacks six decoder blocks.',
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
        note: 'Follow an illustrative inference run. Blue lines indicate the available source positions. Purple marks the predicted token in this example, with later target positions hidden.'
      },
      after: 'At the start, the decoder receives a beginning marker. As it generates, it appends each chosen token before asking for the next. The encoder’s output is reused at every step.'
    },
    {
      heading: 'Let training see the answer without giving it away',
      text: 'During translation, future German tokens do not exist yet. During training, the entire answer is available. The model still has to practice predicting each token from its prefix. Use the known translation as decoder input, shifted by one position. The row whose last visible token is “machen” has to predict “das.” A **causal mask** makes later German positions unavailable to that row, even in a batch where those positions have already been supplied.',
      figure: {
        alt: 'A triangular attention mask allows each position to read German input tokens up to itself but hides later inputs.',
        label: 'Prediction row', min: 1, max: 4, step: 1, value: 4,
        h: 281,
        draw: (v, g) => {
          const {text, rect, line, path} = g
          const inputs = ['Start', 'Neue', 'Gesetze', 'machen']
          const outputs = ['Neue', 'Gesetze', 'machen', 'das']
          return text(396, 29, 'German inputs', 23, '#6746ce')
            + text(30, 71, 'Predict', 22, '#202238', 650, 'start')
            + inputs.map((word, i) => text(216 + i * 116, 71, word, 22, '#6746ce')).join('')
            + line(28, 82, 603, 82, '#e6ddff', 2)
            + outputs.map((word, i) => {
              const y = 92 + 45 * i
              const color = i + 1 === v ? '#6746ce' : '#555571'
              return text(30, y + 27, word, 23, color, 650, 'start')
                + inputs.map((_, j) => {
                  const x = 167 + j * 116
                  return rect(x, y, 98, 35, j <= i ? (i + 1 === v ? '#6746ce' : '#e6ddff') : '#f3f2f7', 6)
                    + (j <= i ? path('M' + (x + 42) + ' ' + (y + 17) + 'l5 5 10-11', i + 1 === v ? '#fff' : '#6746ce', 3)
                      : path('M' + (x + 44) + ' ' + (y + 13) + 'l9 9m0-9-9 9', '#8c879e', 2))
                }).join('')
            }).join('')
        },
        readout: v => ['Predict “Neue” from the start marker.', 'Predict “Gesetze” after “Neue”.', 'Predict “machen” after “Neue Gesetze”.', 'Predict “das” after “Neue Gesetze machen”.'][v - 1],
        note: 'Only the first four positions are shown. Each row can still attend to the full English sentence in its separate cross-attention step.'
      },
      after: 'Before the German self-attention softmax, the model sets blocked scores to negative infinity. Their weights are zero. The other positions share the available weight, so all four rows can be trained in parallel.'
    },
    {
      heading: 'Turn one hidden row into a next-token prediction',
      text: 'The last decoder row is another list of numbers. A learned output calculation turns it into one score, or **logit**, per token in the vocabulary. Another softmax turns these scores into probabilities.\nIf the vocabulary contained only “das,” “den” and “der” and their scores were 2, 1 and 0, their shares would be about 67%, 24% and 9%. Picking the highest gives “das.” The paper’s translation system uses **beam search**, which keeps several promising prefixes in play instead of picking just one at each step.',
      figure: {
        alt: 'A decoder row becomes three candidate logits and then three output probabilities. Increasing the das logit makes it more likely.',
        label: 'Output logit for “das”', min: -1, max: 4, step: 0.5, value: 2,
        h: 222,
        draw: (v, g) => {
          const {text, rect, line} = g
          const scores = [v, 1, 0]
          const total = scores.reduce((a, n) => a + Math.exp(n), 0)
          const words = ['das', 'den', 'der']
          return text(28, 31, 'Token', 23, '#202238', 650, 'start') + text(171, 31, 'Logit', 23)
            + text(263, 31, 'Probability', 23, '#202238', 650, 'start')
            + line(28, 44, 611, 44, '#e6ddff', 2)
            + scores.map((n, i) => {
              const y = 76 + 51 * i, p = Math.exp(n) / total
              const ink = i === 0 ? '#00796e' : '#6746ce'
              return text(28, y + 8, words[i], 23, ink, 650, 'start')
                + text(171, y + 8, n, 23, ink)
                + rect(261, y - 8, 273 * p, 24, i === 0 ? '#c8f2e6' : '#e6ddff', 5)
                + text(270 + 273 * p, y + 10, (p * 100).toFixed(1) + '%', 22, ink, 650, 'start')
            }).join('')
        },
        readout: v => {
          const p = Math.exp(v) / (Math.exp(v) + Math.exp(1) + 1)
          return '“Das” gets ' + (p * 100).toFixed(1) + '% probability.' + (v === 1 ? ' It ties “den.”' : v > 1 ? ' It ranks first.' : ' “Den” ranks first.')
        },
        note: 'Invented vocabulary and scores for the step after “Neue Gesetze machen.” These probabilities are over possible next tokens, while the earlier attention shares were over input positions.'
      },
      after: 'Training compares each prediction with a target distribution. If “das” is the answer, the target gives it most of the probability and leaves a little for alternatives. The paper calls this label smoothing. The training signal works backward through the output layer, decoder and encoder to update their weights.',
      aside: {
        title: 'See the one-token shift',
        body: 'Inputs start with the beginning marker, followed by Neue, Gesetze, machen, das, and so on. The matching answers start with Neue, then Gesetze, machen, das, Wählen, and so on. Thus the training row with “machen” at the end of its visible prefix must predict “das.”',
        ref: 'Sections 3.1, 3.4 and 6.1'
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
  takeaway: 'The Transformer writes a translation one token at a time by using learned comparisons to choose what information to carry forward.',
  check: {
    question: 'While predicting “das,” should the decoder be allowed to read “Wählen” in the answer key? Could it read “voting” in the English sentence?',
    answer: 'The decoder uses only the German prefix “Neue Gesetze machen” at that step. The mask keeps the later German word out. It can read “voting” through cross-attention because the entire English sentence is already available.'
  }
}
