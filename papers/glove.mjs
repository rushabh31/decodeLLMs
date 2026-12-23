export default {
  id: 'glove',
  title: 'GloVe: Global Vectors for Word Representation',
  authors: 'Jeffrey Pennington et al.',
  source: 'https://aclanthology.org/D14-1162/',
  year: 2014,
  intro: "“Solid” is a better clue for ice than for steam. GloVe starts with the numbers behind that claim. Follow how nearby words fill two rows in a table, then why the model compares the two rows.",
  sections: [
    {
      heading: "Which neighbor distinguishes ice from steam?",
      text: "Put words seen around “ice” in one tally and words seen around “steam” in another. To compare one clue, count how much of each tally it takes up. In a separate set of observations from the paper, “solid” takes a share in the ice row nearly nine times as large as it does in the steam row. “Gas” favors steam, and “water” is common in both. Dividing one share by the other gives a **ratio**, which tells us how much a clue favors one word.",
      figure: {
        alt: 'Four real probability ratios from GloVe Table 1 on a logarithmic scale. Solid favors ice, gas favors steam, and water and fashion are near one.',
        label: 'Context word', min: 1, max: 4, step: 1, value: 1,
        h: 237,
        readout: v => ['solid · 8.9', 'gas · 0.085', 'water · 1.36', 'fashion · 0.96'][v - 1],
        note: "Compare how often the same word appears near ice and steam. One means equally often. The authors measured these rates in six billion pieces of text, each a word or another item the program counted.",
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
      heading: "Which observations count as neighbors?",
      text: "Read “solid ice crystals.” For “ice,” add one mark for “solid” and one for “crystals.” A word two places away adds only half a mark under the authors’ rule. Repeat across the text and let each pair add to the same slot every time it appears.\nIn another invented example, the table gives “solid” four of eight marks for ice and one of eight for steam. Divide 4/8 by 1/8 to get 4. Add a different word to the ice row and its total changes, even though its solid count stays at four.",
      figure: {
        alt: 'An extra mention of solid changes the ice cell and the total for the ice row. The effect varies with the distance in the window.',
        label:'One extra “solid” near “ice”',min:0,max:2,step:1,value:0,h:291,
        note: "Invented co-occurrences. A new “solid” contributes 0.5 at distance two or 1 when adjacent. The extra weight enters the pair’s count and its row total.",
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
      heading: "What makes a good prediction for one cell?",
      text: "To predict an ice/solid count of 4, look up one row of numbers for “ice” in its role as a target and one for “solid” in its role as a neighbor. Such rows are also called vectors. They are two different sets of learned numbers. In the toy cell, take [1, 0.5] and [0.5, 1]. Multiply and sum entrywise: 1 × 0.5 + 0.5 × 1 = 1. Add the two learned offsets, set to zero here.\nGloVe makes large counts easier to compare by taking the natural logarithm, written ln. For instance, multiplying a count by two always adds the same amount to its logarithm. For a count of 4, the **log count** is ln(4) ≈ 1.386 and the score is short by about 0.386. Change the second ice coordinate to 0.6. This cell gets another 0.1, while other cells using that same ice coordinate can also change.",
      figure: {
        alt: 'Change one vector coordinate so its dot-product prediction moves toward or away from the observed log count.',
        label:'Second coordinate of “ice” in tenths',min:0,max:15,step:1,value:5,h:247,
        note: "Toy dot product and offsets for one observed pair. Only the second ice coordinate moves.",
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
      heading: "Does a rare pair deserve the same correction?",
      text: "With count 4, Equation 9 gives weight (4/100) raised to 0.75, about 0.089. Multiply by the squared miss (1.386 − 1)² to get about 0.01335 from the toy pair. A higher count receives more weight up to 100 occurrences, where the weight becomes 1. A zero-count cell is omitted.\nThe log controls how far the target moves as the count grows, from 1.386 at count 4 to 4.605 at count 100. The separate weight decides how strongly a given miss changes training.",
      figure: {
        alt: 'The original GloVe weighting function rises as count increases up to 100 and stays flat after that. A dot marks the selected count.',
        label: 'Observed pair count', min: 1, max: 150, step: 1, value: 20,
        h: 260,
        note: "The weighting curve is from Equation 9 and Figure 1. The count changes the fitted target and the importance of its error separately.",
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
        body: "The loss for a positive cell Xᵢⱼ subtracts log Xᵢⱼ from the target–context dot product plus its two biases, then squares and weights that miss. A target vector serves an entire row. A context vector serves its column.",
        ref: 'Equations 8–9'
      }
    },
    {
      heading: "How do the authors use the learned table?",
      text: "Add a word’s target and context vectors to make one lookup row. If “ice” came out as [1, 0.5] and [0.2, 0.4], store [1.2, 0.9]. To test a relationship, calculate the direction from “Italy” to “Rome” and add it to “France.” Rank the nearby words in angle. The benchmark gives credit if the expected “Paris” wins.\nAt six billion tokens and 300 dimensions, Table 2 reports 71.7% overall on the analogy set for GloVe versus 69.1% for the authors’ skip-gram run. That score measures these chosen relationships. Looking up “ice” still returns the same row when the word describes frosting.",
      after: "To answer the word puzzle, the program needs just the rows it learned. The original table of nearby word counts can stay closed.",
      figure: {
        alt: 'Compare accuracy on semantic and syntactic analogies, or view the combined accuracy, for three embedding methods.',
        label:'Analogy question type',min:1,max:3,step:1,value:1,h:245,
        readout:v=>['Combined · GloVe leads at 71.7%.','Meaning and facts · GloVe leads at 77.4%.','Grammar · CBOW leads narrowly at 67.4%, with GloVe at 67.0%.'][v-1],
        note: "Reported analogy accuracy for the matching corpus size and vector width in Table 2.",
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
    question: "“Cloud” occurs near “ice” 20 times out of 100 weighted observations, and near “steam” 40 out of 200. Does it distinguish them? If steam’s row grew to 400 while its cloud count stayed 40, which way would the clue point?",
    answer: "At first both rates are 20%, giving a ratio of one. In the larger steam row its rate is 10%, while ice remains at 20%. The ratio ice to steam becomes two. The raw steam count is still greater, but the normalized clue now favors ice."
  },
  takeaway: "GloVe counts nearby words, then learns compact rows that fit the logarithms of those counts, giving some word pairs more weight. A useful clue has a different frequency around one word than around another."
};
