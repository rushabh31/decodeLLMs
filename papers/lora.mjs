export default {
  id: 'lora',
  title: 'LoRA: Low-Rank Adaptation of Large Language Models',
  authors: 'Edward J. Hu et al.',
  source: 'https://arxiv.org/abs/2106.09685',
  year: 2021,
  intro: 'You want one language model to summarize help-desk chats and sort incoming tickets. Can you train it for both jobs without keeping a full copy for each one?',
  sections: [
    {
      heading: 'Teach a branch beside the original layer',
      text: 'A model layer often uses a **weight matrix**, a grid of numbers that transforms its input. Full fine-tuning adjusts those numbers using examples of the new job. **LoRA** freezes the original grid and trains a small side branch. Both paths get the same input. Add their results and the layer can behave differently for your help-desk summaries.',
      figure: {
        alt: 'An input branches into a frozen grid and a learned route with two small matrices. The two outputs are added.',
        h: 279,
        note: 'A visual reconstruction of the two paths in Figure 1. The cells indicate matrix shape in miniature.',
        draw: (v, g) => {
          const {text, tag, flow, path, rect, circle} = g;
          let svg = tag(69, 137, 'Input', '#f0eef6', '#202238', 118, 46, 24);
          svg += path('M129 137 H157 V83 H202 M157 137 V196 H204', '#686982', 3);
          svg += text(304, 28, 'Frozen weights', 24, '#285db5');
          const grid = (x, y, cols, rows, fill) => Array.from({length: cols * rows}, (_, i) => rect(x + (i % cols) * 15, y + Math.floor(i / cols) * 15, 12, 12, fill, 2)).join('');
          svg += grid(266, 46, 5, 5, '#285db5');
          svg += flow(203, 83, 255, 83, '#285db5') + flow(348, 83, 425, 83, '#285db5');
          svg += flow(204, 196, 220, 196) + grid(228, 182, 5, 2, '#6746ce') + flow(307, 196, 335, 196) + grid(347, 161, 2, 5, '#6746ce') + flow(384, 196, 425, 196);
          svg += text(264, 166, 'A', 23, '#6746ce') + text(362, 152, 'B', 23, '#6746ce') + text(307, 259, 'Learned correction', 24, '#6746ce');
          svg += path('M426 83 H463 V196 H426', '#686982', 3) + circle(463, 137, 22, '#e6ddff');
          return svg + text(463, 146, '+', 29, '#6746ce') + flow(489, 137, 510, 137) + tag(575, 137, 'Output', '#e6ddff', '#6746ce', 113, 46, 23);
        }
      }
    },
    {
      heading: 'Squeeze the correction through a narrow gap',
      text: 'The branch does two multiplications. Matrix A squeezes the input into a short list, and B expands that list to the output size. The list length is the **rank limit**, written r. Every correction must be a combination of at most r output directions. With a small r there are fewer numbers to learn, but a task may need more independent changes than that.',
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
      heading: 'Swap the small branch when the job changes',
      text: 'Keep one base model. Store one pair of small matrices for summarizing chats and another for routing tickets. During deployment you can multiply B by A, scale the resulting grid and add it to the original grid in advance. The merged layer then needs the same single multiplication as before when it runs.',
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
      text: 'Table 4 compares full fine-tuning of GPT-3 with LoRA on several tasks. One LoRA configuration trained 37.7 million numbers instead of about 175 billion. On SAMSum chat summaries it scored 45.1 against 44.5 on ROUGE-L, which rewards words in common with a reference summary in the same order.',
      after: 'That result comes from a specific base model and benchmark. The authors also note a deployment trade-off. Merging works for a chosen job, but handling a batch that mixes jobs with different corrections is harder.',
      figure: {
        alt: 'On SAMSum, full fine-tuning scored 44.5 ROUGE-L with about 175 billion trainable numbers. LoRA scored 45.1 with 37.7 million trainable numbers.',
        h: 230,
        note: 'From Table 4. Trainable counts exclude the original frozen weights for LoRA. Both methods still use the GPT-3 base model.',
        draw: (v, g) => {
          const {text, rect, line} = g;
          let svg = text(320, 27, 'Chat summary benchmark · SAMSum', 25, '#202238', 700);
          for (const [i, [label, params, score, ink, fill]] of [['Full fine-tuning', '≈ 175 billion', '44.5', '#285db5', '#dceaff'], ['LoRA', '37.7 million', '45.1', '#6746ce', '#e6ddff']].entries()) {
            const x = 22 + 306 * i;
            svg += rect(x, 48, 288, 173, fill, 12) + text(x + 144, 82, label, 24, ink, 700);
            svg += line(x + 25, 99, x + 263, 99, ink, 1.5);
            svg += text(x + 144, 131, params, 26, ink) + text(x + 144, 157, 'trainable numbers', 21, ink);
            svg += text(x + 144, 198, `${score} ROUGE-L`, 24, ink, 700);
          }
          return svg;
        }
      }
    }
  ],
  check: {
    question: 'If a routing rule changes, which stored part can you retrain without overwriting the model’s chat-summary behavior?',
    answer: 'Retrain the routing job’s A and B matrices. Both jobs can still use the same frozen base and the summary matrices keep their own learned correction.'
  }
};
