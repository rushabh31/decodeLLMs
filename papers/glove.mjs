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
      text: "If a sentence mentions “water,” it might be about ice or steam. “Solid” is a better clue for ice. The paper found “solid” was nearly nine times as likely around ice as around steam. “Gas” had the opposite pattern. Before learning any vectors, we can see those differences by comparing the fraction of each word’s neighbors that are “solid,” “gas,” or “water.”\n**GloVe** turns a large table of neighboring-word counts into a short list of numbers for each word. The goal is to keep differences like these while fitting thousands of relationships into each learned list.\n\nThink of “ice” and “steam” as two rows of a large notebook. If you choose a random neighbor from each row, “solid” turns up much more often from the ice row. The useful measurement is the difference between the two chances, not whether the word ever appears near steam. “Water” can turn up near both and therefore tells you less about which row you picked.",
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
      text: "Put a small **context window** around “ice” in the phrase “solid ice crystals.” Give the ice/solid and ice/crystals cells one mark each. Walk the window across the corpus, the collection of texts used for training. Every time “solid” turns up beside “ice,” that same cell grows. In the authors’ implementation, an adjacent word adds one and a word two positions away adds half.\nSuppose we count four ice/solid observations out of eight total observations near ice, and one steam/solid observation out of eight near steam. The two probabilities are 4/8 and 1/8. Dividing them gives four. That tells us “solid” favors ice four to one. The fractions account for unequal neighborhood sizes.\n\nIf extra examples add unrelated words to the ice row, its total grows. Then four observations of “solid” represent a smaller fraction of its row even though the visible count stays four. Take a moment to distinguish the cell value from the row total. GloVe’s ratio argument starts with these normalized probabilities. The model it trains later works with the raw positive counts after taking their logarithms.",
      figure: {
        alt: 'An extra mention of solid changes the ice cell and the total for the ice row. The effect varies with the distance in the window.',
        label:'One extra “solid” near “ice”',min:0,max:2,step:1,value:0,h:291,
        note: 'Invented counts. The extra pair adds 0.5 from two positions away or 1 when adjacent. All other context counts stay fixed.',
        readout:v=>{const add=[0,0.5,1][v];return `P(solid | ice) = ${4+add}/${8+add} · prior count for steam stays 1/8`;},
        draw: (v, g) => {
          const {text, line, tag,flow} = g, add=[0,0.5,1][v];
          let svg=text(320,29,'Update the cell and its row total',24,'#202238',700);
          svg+=tag(448,72,'ice','#285db5','#fff',112,40,23);
          if(v){const x=v===1?162:301;svg+=tag(x,72,'solid','#e6ddff','#6746ce',111,40,23)+flow(x,96,239,131);}
          else svg+=text(209,80,'Original tally',23,'#61667a');
          for(const [x,s] of [[74,'Target'],[238,'solid'],[396,'Other'],[544,'Row total']])svg+=text(x,151,s,22,'#61667a');
          svg+=line(30,164,604,164,'#d3d0e0',2);
          for(const [y,word,values] of [[195,'ice',[4+add,4,8+add]],[252,'steam',[1,7,8]]]){
            svg+=text(74,y+8,word,23,word==='ice'?'#285db5':'#c34e0e');
            for(const [i,n] of values.entries()){
              const changed=word==='ice'&&v>0&&i!==1;
              svg+=tag([238,396,544][i],y,String(n),changed?'#e6ddff':'#f0edf7',changed?'#6746ce':'#61667a',104,41,24);
            }
          } return svg;
        }
      }
    },
    {
      heading: 'Fit small vectors to a big table',
      text: "GloVe trains two vectors, or lists of adjustable numbers, for each word. One describes “ice” as a target. The other describes “solid” as a neighbor. Multiply matching entries and add the products, then add two learned offsets that can account for overall word frequency.\nThe result should predict the **log count**. A logarithm squeezes the range of values. Counts 1, 4, and 100 become approximately 0, 1.39, and 4.61. Suppose the ice target vector is [1, 0.5], the solid neighbor vector is [0.5, 1], and both offsets are zero. Their prediction is 1, short of the desired 1.39 by about 0.39.\n\nIn the toy calculation the two products are 1 × 0.5 and 0.5 × 1, giving 1 before the offsets. This is a **dot product**. If the second coordinate for “ice” rises by 0.1, its neighbor’s second coordinate is 1, so that change raises the score by 0.1. The same ice coordinate also affects comparisons with other neighbors.",
      figure: {
        alt: 'Change one vector coordinate so its dot-product prediction moves toward or away from the observed log count.',
        label:'Second coordinate of “ice” in tenths',min:0,max:15,step:1,value:5,h:247,
        note: 'Toy arithmetic for one cell with observed count 4. The other three vector entries and both offsets stay fixed.',
        readout:v=>`Predicted ${(0.5+v/10).toFixed(2)} · target ln(4) ≈ 1.39 · squared miss ${((0.5+v/10-Math.log(4))**2).toFixed(3)}`,
        draw: (v, g) => {
          const {text, tag, line, circle} = g, pred=0.5+v/10, x=n=>71+242*n, target=Math.log(4);
          let svg=tag(320,36,`[1, ${(v/10).toFixed(1)}] · [0.5, 1] = ${pred.toFixed(2)}`,'#e6ddff','#6746ce',375,48,24);
          svg+=line(70,137,558,137,'#ded9e8',4)+line(x(pred),137,x(target),137,'#b52e62',5);
          svg+=line(x(target),101,x(target),180,'#00796e',2.5)+circle(x(target),137,9,'#00796e')+circle(x(pred),137,9,'#fff','#6746ce',3.5);
          return svg+text(x(target),93,'Target 1.39',22,'#00796e')+text(x(pred),175,pred.toFixed(2),22,'#6746ce')+text(320,225,'Pink segment measures the miss',23,'#b52e62');
        }
      },
    },
    {
      heading: 'Give repeated observations more weight',
      text: "A word can appear near “ice” by chance. GloVe gives pairs with few observations less weight in training. For our ice/solid count of 4, the weight is about 0.09. Square the miss of about 0.39 and multiply by 0.09. That pair adds roughly 0.014 to the training error. Training updates shared word vectors to reduce errors across the table.\nSlide up to 100 observations and the weight reaches 1. It stays there for larger counts, and the model leaves zero-count cells out of the sum. The log scale controls what the model must predict. The weight curve controls how much to care about a miss.\n\nThe two transformations do different jobs. Taking the log of a large count makes the required score grow slowly, while assigning the pair a high weight still makes a miss matter. A rare pair can have a large difference between its fitted and observed values. Its low weight means a single rare event has less influence on the shared vectors.",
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
      text: "After training, the authors add each word’s two vectors to get one final vector for lookup. If the two lists for “ice” were [1, 0.5] and [0.2, 0.4], their sum would be [1.2, 0.9]. The count table helped train those numbers. To use the vector later, simply look it up.\nThe authors tested whether a move from one word to another carries across pairs. Take the vector difference from “Italy” to “Rome,” then add that change to “France.” If a search near the new point returns “Paris,” the analogy scores a point.\n\nWhen retrieving a candidate for the analogy, compare its direction with the direction of the calculated point. This is a useful check on whether country and capital offsets are similar across places. It is not a new count from the training corpus. A correct answer means the expected target was nearest under this particular vector calculation.",
      after: 'In Table 2, with 300 entries per vector and training collections of six billion tokens, GloVe answered 71.7% of the analogy questions and the authors’ skip-gram answered 69.1%. The benchmark measures selected relationships with one-word answers. Each new occurrence of “ice” still gets the same vector even when it means adding frosting.',
      figure: {
        alt: 'Compare accuracy on semantic and syntactic analogies, or view the combined accuracy, for three embedding methods.',
        label:'Analogy question type',min:1,max:3,step:1,value:1,h:245,
        readout:v=>['Combined · GloVe leads at 71.7%.','Meaning and facts · GloVe leads at 77.4%.','Grammar · CBOW leads narrowly at 67.4%, with GloVe at 67.0%.'][v-1],
        note: 'Three reported results from Table 2 with the same corpus size and vector length. Bar lengths share a 0–100% scale.',
        draw: (v, g) => {
          const {text, rect} = g;
          let svg = text(22, 28, ['All analogies','Meaning and facts','Grammar'][v-1], 25, '#202238', 700, 'start');
          for (const [i, [label, values, ink]] of [['GloVe', [71.7,77.4,67.0], '#6746ce'], ['Skip-gram', [69.1,73.0,66.0], '#00796e'], ['CBOW', [65.7,63.6,67.4], '#285db5']].entries()) {
            const score=values[v-1];
            const y = 52 + i * 54;
            svg += text(22, y + 23, label, 22, ink, 650, 'start') + rect(156, y, 382, 28, '#f0eef6', 7) + rect(156, y, score * 3.82, 28, ink, 7) + text(588, y + 23, `${score.toFixed(1)}%`, 22, ink);
          }
          return svg+text(320,228,'6 billion tokens · 300 entries per vector',22);
        }
      }
    }
  ],
  check: {
    question: '“Cloud” appears 20 times near “ice” out of 100 total observations and 40 times near “steam” out of 200. Which target does it favor? What if a different pair has just one observation?',
    answer: "It favors neither. Both probabilities are 20%, for a ratio of one. A once-observed pair has a small training weight because that count gives little evidence.\n\nThe arithmetic is 20 ÷ 100 = 0.2 and 40 ÷ 200 = 0.2. The raw counts differ because the two rows contain different amounts of context. Dividing the two equal rates gives one, and taking the log of that ratio gives zero. For a separate pair observed once, its count affects both its log target and its small training weight."
  },
  takeaway: 'GloVe learns compact word vectors by fitting pair counts collected across an entire corpus.'
};
