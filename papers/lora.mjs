export default {
  id: 'lora',
  title: 'LoRA: Low-Rank Adaptation of Large Language Models',
  authors: 'Edward J. Hu et al.',
  source: 'https://arxiv.org/abs/2106.09685v2',
  year: 2021,
  intro: "Start with one model that already knows enough to read help-desk messages. LoRA can teach it a new job by learning a small change to one calculation without rewriting all the numbers in that calculation.",
  sections: [
    {
      heading: "Where does the task-specific change enter?",
      text: "A model reads a row of input numbers. One calculation uses a table of multipliers, called a **matrix**, to make an output row. In full fine-tuning, new examples can change every multiplier in the table. LoRA keeps them fixed and puts a second path beside the first. In that path, a small table A reduces the input to fewer numbers. A second table B turns those numbers into a full-size correction. Add the correction to the original output.\nA zero correction leaves the same result as the base calculation. A learned correction can change the result for one job while keeping the original numbers ready for another.",
      figure: {
        alt: 'Toggle the frozen and learned branches before and after training, then see the two maps collapse into one merged matrix.',
        label:'Layer lifecycle',min:1,max:3,step:1,value:2,
        readout:v=>['Before training · the learned branch contributes zero','After training · add the learned correction to the frozen path','After merging · one matrix gives the same combined output'][v-1],
        h: 279,
        note: "Figure 1 simplified to one adapted matrix. Follow the base output and the correction to their shared sum.",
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
      heading: "What passes through a rank-one branch?",
      text: "In the small diagram the original calculation copies [2, 1]. Table A uses multipliers [1, −1], so it reduces the input to 2 − 1 = 1. Table B multiplies that single result by [0.5, −0.5] to make [0.5, −0.5]. Adding that to [2, 1] gives [2.5, 0.5].\nChange the second input to 3 and the one number in the middle becomes −1. The correction is now [−0.5, 0.5] and the result becomes [1.5, 3.5]. We call this **rank one** because one number controls how much of the correction direction B supplies. Our tiny 2-by-2 example uses four adjustable numbers in either setup. On a much wider layer, putting just one number in the middle can save many adjustable numbers.",
      figure: {
        alt: 'The frozen path copies the input. A subtracts its second entry from two. B turns the result into two opposite corrections, which are added to the frozen output.',
        label: 'Second input entry', min: 0, max: 3, step: 1, value: 1,
        h: 291,
        note: "Change the input and watch the size and sign of the correction. Its two entries always change together in the same proportion.",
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
      heading: "Which changes does rank one rule out?",
      text: "The number of entries in the small middle row, r, limits how many independent changes the correction can make. Together, the tables B and A act like one larger matrix with rank at most r. With r = 1 our output can never add [1, 1], because the available B direction has opposite signs. Add another independent column to B and let A compute another coefficient to gain another direction.\nFor a 4,096 × 4,096 base, a full update would train 16,777,216 entries. At r = 8, LoRA trains 4,096 × 8 for A and again for B, or 65,536 entries, 256 times fewer for that layer. In the tiny diagram the break-even comes much earlier because each factor takes up more of the original width.",
      figure: {
        alt: 'A six-by-six correction matrix is represented by six-by-r and r-by-six factor grids. The number of trainable cells changes with rank.',
        label: 'Rank limit', min: 1, max: 5, step: 1, value: 2,
        h: 253,
        readout: v => `${12 * v} trainable entries with factors · 36 in the full grid`,
        note: "The rank control counts trainable entries of a small matrix. The 4,096-wide calculation is separate.",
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
        body: "For k inputs and d outputs, A is r × k and B is d × r. They contain r(k + d) trainable entries. The paper uses α/r as an output scale and initializes B to zero.",
        ref: 'Section 4.1 and Equation 3'
      }
    },
    {
      heading: "Can the second path disappear from serving?",
      text: "Start a new branch with B = 0, making the correction zero. Use chats and reference summaries to update A and B while the underlying matrix stays fixed. Train a separate A and B for routing.\nWhen serving one chosen job, multiply B and A in advance. In the toy with scale one, BA has rows [0.5, −0.5] and [−0.5, 0.5]. Add it to the base matrix. Applying the resulting matrix equals adding the outputs of the two paths. Choose the routing factors and you get a different merged matrix for the same underlying model.",
      figure: {
        alt: 'A shared base layer combines with either the chat summary or ticket routing correction to form a layer ready for one job.',
        label: 'Help-desk job', min: 1, max: 2, step: 1, value: 1,
        h: 242,
        readout: v => v === 1 ? 'Chat summary correction selected' : 'Ticket routing correction selected',
        note: "Toy job switch for Equation 3. Scaling and merging can move the addition into weight preparation.",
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
      heading: "What did the parameter savings buy on SAMSum?",
      text: "In Table 4, a GPT-3 LoRA configuration trains 37.7 million numbers versus 175 billion for full fine-tuning. Its SAMSum summary score is 45.1 ROUGE-L compared with 44.5 for the full fine-tune. ROUGE-L measures ordered overlap with a reference summary. These results depend on which projections and ranks the authors chose. The frozen GPT-3 weights still participate in every forward pass.",
      after: "Once you add the summary correction to the original table, that table is ready for summaries. To answer both summary and routing requests, keep the corrections separate or prepare a table for each job.",
      figure: {
        alt: 'Switch between the very different trainable parameter counts and the close SAMSum summary scores for full fine-tuning and LoRA.',
        label:'What to compare',min:1,max:2,step:1,value:1,h:246,
        readout:v=>v===1?'LoRA trains about 1 of every 4,649 numbers trained by full fine-tuning in this setup.':'LoRA scores 45.1 versus 44.5 for full fine-tuning on SAMSum ROUGE-L.',
        note: "Reported numbers from Table 4. The parameter measure counts trainable entries. The score compares model summaries against SAMSum references.",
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
    question: "A routing rule changes and you start a replacement routing adapter with random A and zero B. What does the layer output initially? Which factor can receive a useful gradient before the other one moves?",
    answer: "The initial correction BAx is zero, so the layer produces the frozen base output. The nonzero Ax gives the loss a path to the entries of B. The gradient to A through the branch contains B, so it is zero on that first calculation. Once B changes, later steps can update both factors."
  },
  takeaway: "LoRA sends an input through a small side route and adds a correction to the original result. The original numbers can stay fixed while the side route learns a new job."
};
