export default {
  id: 'lora',
  title: 'LoRA: Low-Rank Adaptation of Large Language Models',
  authors: 'Edward J. Hu et al.',
  source: 'https://arxiv.org/abs/2106.09685v2',
  year: 2021,
  intro: 'You want one language model to summarize help-desk chats and sort incoming tickets. Can you train it for both jobs without keeping a full copy for each one?',
  sections: [
    {
      heading: 'Teach a branch beside the original layer',
      text: "Imagine a pretrained language model reading a help-desk chat. Inside the model, a layer takes a list of numbers and produces a new list. A **weight matrix** is the grid that controls that transformation. Each output entry comes from multiplying the input entries by one row of weights and adding the products.\n**Full fine-tuning** adapts the model by updating its existing weights using examples of the new job. **LoRA**, or low-rank adaptation, keeps the original matrix fixed and learns a correction in two smaller grids. Both paths get the same input. Add their results and the layer can produce a different output for the summary task.\n\nThe **base model** already has weights that let it interpret the help-desk message. We want it to change how it handles the new task without having to relearn every transformation. In the diagram, inspect where the two paths join. A branch may adjust the blend of features that goes to the next layer, while the original path still contributes the same answer for that input.",
      figure: {
        alt: 'Toggle the frozen and learned branches before and after training, then see the two maps collapse into one merged matrix.',
        label:'Layer lifecycle',min:1,max:3,step:1,value:2,
        readout:v=>['Before training · the learned branch contributes zero','After training · add the learned correction to the frozen path','After merging · one matrix gives the same combined output'][v-1],
        h: 279,
        note: 'A visual reconstruction of the two paths in Figure 1. The cells indicate matrix shape in miniature.',
        draw: (v, g) => {
          const {text, tag, flow, path, rect, circle} = g;
          let svg = tag(69, 137, 'Input', '#f0eef6', '#202238', 118, 46, 24);
          const grid = (x, y, cols, rows, fill) => Array.from({length: cols * rows}, (_, i) => rect(x + (i % cols) * 15, y + Math.floor(i / cols) * 15, 12, 12, fill, 2)).join('');
          if(v===3)return svg+flow(138,137,264,137)+grid(282,101,5,5,'#6746ce')+flow(367,137,506,137)+tag(575,137,'Output','#c8f2e6','#00796e',113,46,23)+text(320,77,'Frozen weights plus correction',24,'#6746ce')+text(320,224,'Only one multiplication at use time',23,'#61667a');
          svg += path('M129 137 H157 V83 H202 M157 137 V196 H204', '#686982', 3);
          svg += text(304, 28, 'Frozen weights', 24, '#285db5');
          svg += grid(266, 46, 5, 5, '#285db5');
          svg += flow(203, 83, 255, 83, '#285db5') + flow(348, 83, 425, 83, '#285db5');
          svg += flow(204, 196, 220, 196) + grid(228, 182, 5, 2, '#6746ce') + flow(307, 196, 335, 196) + grid(347, 161, 2, 5, v===1?'#ddd8e9':'#6746ce');
          if(v===2)svg+=flow(384,196,425,196);
          svg += text(264, 166, 'A', 23, '#6746ce') + text(362, 152, 'B', 23, '#6746ce') + text(307, 259,v===1?'Zero correction':'Learned correction',24,v===1?'#61667a':'#6746ce');
          svg += path('M426 83 H463 V196 H426', '#686982', 3) + circle(463, 137, 22, '#e6ddff');
          return svg + text(463, 146, '+', 29, '#6746ce') + flow(489, 137, 510, 137) + tag(575, 137, 'Output', '#e6ddff', '#6746ce', 113, 46, 23);
        }
      }
    },
    {
      heading: 'Follow one correction from input to output',
      text: "Give a toy layer two input features, [2, 1]. The frozen grid simply copies them. In the other branch, matrix A is the row [1, −1]. It turns the two inputs into one number by taking 2 − 1 = 1. Matrix B turns that one number back into a two-entry correction. Multiplying by its entries 0.5 and −0.5 gives [0.5, −0.5].\nAdd this correction to the original output, entry by entry. The layer now returns [2.5, 0.5]. Move the input slider. The correction changes size and can reverse direction, but the two entries always move by equal amounts in opposite directions. That restriction is the price of fitting the correction into a one-number branch.\n\nMove the second coordinate up to 3. Now A returns 2 − 3 = −1. B multiplies that coefficient by its two entries and gives [−0.5, 0.5]. The frozen copy gives [2, 3], so the joined output is [1.5, 3.5]. Both examples use the same correction direction. Reversing the sign reverses the movement along that direction.",
      figure: {
        alt: 'The frozen path copies the input. A subtracts its second entry from two. B turns the result into two opposite corrections, which are added to the frozen output.',
        label: 'Second input entry', min: 0, max: 3, step: 1, value: 1,
        h: 291,
        note: 'Toy weights after training, with the branch scale set to one. The two features stand in for a much larger layer input.',
        readout: v => `Final output [${(2 + (2 - v) / 2).toFixed(1)}, ${(v - (2 - v) / 2).toFixed(1)}]`,
        draw: (v, g) => {
          const {text, tag, arrow, rect, line} = g;
          const n = 2 - v;
          const half = n / 2;
          const fmt = x => x.toFixed(1).replace('-', '−');
          let svg = tag(320, 34, `Input [2, ${v}]`, '#f0eef6', '#202238', 209, 46, 24);
          svg += arrow(285, 60, 149, 89, '#285db5') + arrow(355, 60, 491, 89, '#6746ce');
          svg += rect(23, 96, 249, 102, '#dceaff') + rect(309, 96, 308, 102, '#e6ddff');
          svg += text(148, 127, 'Frozen path', 24, '#285db5') + text(148, 166, `[2, ${v}]`, 29, '#285db5');
          svg += text(463, 126, `A gives ${n}`, 24, '#6746ce') + text(463, 166, `B gives [${fmt(half)}, ${fmt(-half)}]`, 25, '#6746ce');
          svg+=rect(69,178,160,9,'#fff',4)+rect(69,178,160*v/3,9,'#285db5',4);
          svg+=line(463,171,463,193,'#6746ce')+line(463,181,463+70*half,181,'#6746ce',8)+
            line(463,191,463-70*half,191,'#b52e62',8);
          return svg + text(320, 253, `Sum  [${fmt(2 + half)}, ${fmt(v - half)}]`, 29, '#00796e', 750);
        }
      },
    },
    {
      heading: 'A narrow branch has fewer numbers to learn',
      text: "The length of the list between A and B is the **rank limit**, written r. In the last example, r was 1, so every correction was a multiple of the same direction chosen by B. Increase r and B can combine more independent directions. That makes the branch more expressive and adds more values to train.\nFor a square matrix with 4,096 input and output entries, full fine-tuning would train 4,096 × 4,096 weights in that layer. At rank 8, A and B together use 8 × (4,096 + 4,096) = 65,536 trainable weights, 256 times fewer. The frozen matrix remains part of the model.\n\nImagine a target correction that increases both entries by one. The one available direction always gives opposite-sign changes, so no coefficient choice can reach [1, 1]. A second independent direction can help reach it. The reason rank changes the parameter budget is that A has to produce another intermediate number and B needs another column describing what to do with it.",
      figure: {
        alt: 'A six-by-six correction matrix is represented by six-by-r and r-by-six factor grids. The number of trainable cells changes with rank.',
        label: 'Rank limit', min: 1, max: 5, step: 1, value: 2,
        h: 253,
        readout: v => `${12 * v} trainable entries with factors · 36 in the full grid`,
        note: 'The grid is deliberately tiny. A rank of 3 breaks even here. In a wide model layer, a small rank can save far more.',
        draw: (v, g) => {
          const {text, rect} = g;
          const grid = (x, y, cols, rows, fill) => Array.from({length: cols * rows}, (_, i) => rect(x + (i % cols) * 19, y + Math.floor(i / cols) * 19, 15, 15, fill, 2)).join('');
          let svg = text(97, 34, 'Full update', 24, '#285db5') + text(323, 34, 'B', 25, '#6746ce') + text(517, 34, 'A', 25, '#6746ce');
          svg += grid(41, 62, 6, 6, '#285db5') + grid(325 - v * 9.5, 62, v, 6, '#6746ce') + grid(462, 119 - v * 9.5, 6, v, '#00796e');
          svg += text(209, 128, '=', 34, '#686982') + text(417, 128, '×', 34, '#686982');
          svg += text(97, 206, '6 × 6', 23, '#285db5') + text(323, 206, `6 × ${v}`, 23, '#6746ce') + text(517, 206, `${v} × 6`, 23, '#00796e');
          return svg + text(97, 240, '36 entries', 24, '#285db5') + text(420, 240, `${12 * v} entries across both factors`, 24, '#6746ce');
        }
      },
      aside: {
        title: 'How the two paths add up',
        formula: 'h = W₀x + (α / r) B(Ax)',
        body: 'For an input with k entries and an output with d entries, A has r rows and k columns. B has d rows and r columns. That makes r(k + d) trainable numbers. The paper starts B at zero so training begins with no correction, and uses α/r to scale the branch.',
        ref: 'Section 4.1 and Equation 3'
      }
    },
    {
      heading: 'Train a correction and reuse the base',
      text: "The paper initializes B with zeros, so the branch starts by adding zero regardless of the input. During summary training, give the model chats with reference summaries. Its errors update A and B. The frozen layer still supplies its original output. Repeat with routing examples and you can store a separate pair of factors for that job.\nWhen you choose the summary job for deployment, multiply B by A once and apply the branch’s scale to get the correction grid. With the toy scale of one, its rows are [0.5, −0.5] and [−0.5, 0.5]. Add that grid to the frozen grid in advance. The merged layer now produces the same output with one matrix multiplication.\n\nFor one routing request after training, you can think of the frozen matrix and the routing correction as two grids to add. For the summary job, use a different correction grid. When a single branch is merged beforehand, applying the combined grid has the same result as applying each grid to the very same input and adding the outputs.",
      figure: {
        alt: 'A shared base layer combines with either the chat summary or ticket routing correction to form a layer ready for one job.',
        label: 'Help-desk job', min: 1, max: 2, step: 1, value: 1,
        h: 242,
        readout: v => v === 1 ? 'Chat summary correction selected' : 'Ticket routing correction selected',
        note: 'A toy deployment sketch. Equation 3 has two equivalent forms because matrix multiplication distributes over addition.',
        draw: (v, g) => {
          const {text, rect, tag, flow, line} = g;
          const summary = v === 1;
          const ink = summary ? '#6746ce' : '#00796e';
          const fill = summary ? '#e6ddff' : '#c8f2e6';
          let svg = tag(102, 73, 'Shared base', '#dceaff', '#285db5', 174, 49, 23) + text(102, 146, '+', 36, '#686982');
          svg += tag(102, 203, 'Correction', fill, ink, 168, 49, 23);
          svg += flow(195, 137, 256, 137, ink);
          svg += rect(266, 41, 341, 171, fill, 15);
          svg += text(436, 80, summary ? 'Chat summary' : 'Ticket routing', 27, ink, 750);
          svg += line(294, 103, 579, 103, ink, 2);
          svg += text(436, 145, summary ? 'Customer reset' : 'Send to', 24, ink) + text(436, 179, summary ? 'their password.' : 'account support.', 24, ink);
          return svg;
        }
      }
    },
    {
      heading: 'How much training did it save?',
      text: "Table 4 compares full fine-tuning of GPT-3 with LoRA. In one configuration, LoRA trained 37.7 million numbers while full fine-tuning trained about 175 billion. On the SAMSum chat summary benchmark, that configuration scored 45.1 and full fine-tuning scored 44.5 on ROUGE-L, which rewards words in common with a reference in the same order. Both systems still run the large underlying model.\n\nMove the chart from trainable weights to benchmark score. Those are two different quantities. Training far fewer numbers can shrink the stored adapter substantially while still giving a similar summary score. It does not make GPT-3 itself a 37.7-million-parameter model. The frozen layer weights continue to have their role every time a summary is generated.",
      after: 'That result comes from one choice of model, ranks, and adapted matrices. A narrow correction constrains what the trained layer can do. Merging is convenient for a chosen job. A batch containing both routing and summary requests needs either separate merged weights or a way to choose an unmerged correction for each request.',
      figure: {
        alt: 'Switch between the very different trainable parameter counts and the close SAMSum summary scores for full fine-tuning and LoRA.',
        label:'What to compare',min:1,max:2,step:1,value:1,h:246,
        readout:v=>v===1?'LoRA trains about 1 of every 4,649 numbers trained by full fine-tuning in this setup.':'LoRA scores 45.1 versus 44.5 for full fine-tuning on SAMSum ROUGE-L.',
        note: 'From Table 4. Trainable counts exclude the original frozen weights for LoRA. Both methods still use the GPT-3 base model.',
        draw: (v, g) => {
          const {text, rect}=g;
          let svg=text(320,28,v===1?'Trainable numbers':'Chat summary quality · SAMSum ROUGE-L',24);
          for(const [i,[label,count,score,ink]] of [['Full fine-tuning',175255.8,44.5,'#285db5'],['LoRA',37.7,45.1,'#6746ce']].entries()){
            const y=69+i*70, width=v===1?270*count/175255.8:270*score/100;
            const value=v===1?(i===0?'175.3B':'37.7M'):score.toFixed(1);
            svg+=text(22,y+21,label,22,ink,650,'start')+rect(208,y,270,27,'#f1edf7',6)+rect(208,y,width,27,ink,6)+text(603,y+21,value,23,ink,700,'end');
          }
          return svg+text(320,224,v===1?'The shorter bar is less than one pixel wide.':'Comparable scores in this benchmark.',22);
        }
      }
    }
  ],
  check: {
    question: 'Both jobs share one frozen model. If only a routing rule changes, what do you retrain? What happens to a layer’s output if its new B starts at all zeros?',
    answer: "Retrain the routing factors A and B. With B at zero, the correction is zero at every input, so the layer initially gives the same output as the frozen base.\n\nTrain the branch that transforms help-desk chats for routing and leave the summary branch available for its own requests. At initialization the new A can already compute a coefficient, but multiplying it by a zero B makes every output correction zero. The first useful update can change B. Further updates can change both factors."
  },
  takeaway: 'LoRA adapts a layer by training a small correction while keeping the original weights fixed.'
};
