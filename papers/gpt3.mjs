export default {
  id: 'gpt3',
  title: 'Language Models are Few-Shot Learners',
  authors: 'Tom B. Brown et al.',
  source: 'https://arxiv.org/abs/2005.14165',
  year: 2020,
  intro: 'To teach a language model a new task, you might give it a few worked examples. Can it pick up the pattern while reading the prompt, with its learned numbers held fixed?',
  sections: [
    {
      heading: 'Put worked examples above the question',
      text: 'Suppose you want the final word in a sentence. Put the instructions and a few completed exercises into the **prompt**, the text the model gets to read. Then give it a fresh sentence with an empty answer. This is **in-context learning**. An example counts as one “shot.” The model sees it in the current input, with its learned weights held fixed.',
      figure: {
        alt: 'A prompt for filling in a missing word can show zero, one, or two completed examples before the final rain question.',
        label: 'Worked examples in the prompt', min: 0, max: 2, step: 1, value: 2,
        h: 284,
        readout: v => ['Zero-shot · instruction alone', 'One-shot · one demonstration', 'Few-shot · two demonstrations here'][v],
        note: 'Toy prompt inspired by Figure 2.1 and the fill-in-the-blank format in Section 3.1.2. Move the slider to change only the text the model would receive.',
        draw: (v, g) => {
          const {text, rect, line, tag, flow} = g;
          let svg = rect(32, 12, 576, 251, '#f6f3ff', 15) + text(55, 48, 'Fill in the last word.', 25, '#6746ce', 700, 'start');
          const rows = [['He hit the nail with a ___.', 'hammer'], ['She opened a lock with a ___.', 'key']];
          for (const [i, [clue, answer]] of rows.entries()) {
            const y = 66 + 51 * i;
            svg += rect(53, y, 533, 43, i < v ? '#fff' : '#efeaf8', 8);
            if (i < v) {
              svg += text(67, y + 28, clue, 22, '#202238', 600, 'start');
              svg += flow(422, y + 22, 455, y + 22, '#00796e');
              svg += tag(522, y + 22, answer, '#c8f2e6', '#00796e', 110, 34, 21);
            }
          }
          svg += line(53, 176, 586, 176, '#d5c8ff', 2.5);
          svg += text(67, 213, 'It rained. Noor opened her ___.', 23, '#202238', 650, 'start');
          return svg + flow(422, 206, 455, 206) + tag(522, 206, '?', '#e6ddff', '#6746ce', 110, 37, 25);
        }
      }
    },
    {
      heading: 'Use the same next-token machinery',
      text: 'Before it sees the rain question, GPT-3 trains on large collections of text. It practices predicting the next **token**, a word or piece of a word, from the text so far. At test time, the examples shape those same predictions. The pattern “blank, arrow, answer” can make a single missing word a more appropriate continuation than another whole sentence.',
      figure: {
        alt: 'In a toy prompt the recurring pattern goes from a blank to an arrow to a single word. The answer position is the next piece the model must continue.',
        h: 220,
        note: 'These invented examples illustrate how a prompt repeats the same text pattern.',
        draw: (v, g) => {
          const {text, tag, line, flow, rect} = g;
          let svg = text(24, 31, 'The same shape repeats in the prompt', 25, '#202238', 700, 'start');
          const rows = [['nail with a ___', 'hammer'], ['lock with a ___', 'key'], ['opened her ___', '?']];
          for (const [i, [context, answer]] of rows.entries()) {
            const y = 70 + 58 * i;
            svg += rect(24, y - 18, 345, 42, i === 2 ? '#e6ddff' : '#f0eef6', 8);
            svg += text(48, y + 11, `…${context}`, 24, i === 2 ? '#6746ce' : '#686982', 650, 'start');
            svg += flow(382, y + 3, 440, y + 3, i === 2 ? '#6746ce' : '#00796e');
            svg += tag(527, y + 3, answer, i === 2 ? '#e6ddff' : '#c8f2e6', i === 2 ? '#6746ce' : '#00796e', 147, 40, 23);
          }
          return svg + line(24, 159, 598, 159, '#d3d0e0', 1.5);
        }
      },
      aside: {
        title: 'Where earlier answers enter the prediction',
        formula: 'p(y₁, y₂ | prompt) = p(y₁ | prompt) × p(y₂ | prompt, y₁)',
        body: 'To score a two-token continuation, first score token y₁ from the prompt. Then score y₂ given the prompt and y₁. In both steps the worked examples are part of the input. Autoregressive means each prediction can use the text already written.',
        ref: 'Sections 2 and 2.4'
      }
    },
    {
      heading: 'Bigger models used examples differently',
      text: 'The authors trained eight model sizes and tested them on **LAMBADA**, a benchmark where the answer is the last word of a passage. The smallest model scored 42.7% in the zero-shot setting and 22.0% in the few-shot setting. For the 175-billion-parameter model, accuracy went from 76.2% to 86.4%. The extra examples were helpful at some sizes and harmful at others.',
      figure: {
        alt: 'Select a model size to see exact LAMBADA accuracy for zero-shot, one-shot, and few-shot prompts. Few-shot accuracy rises from 22 percent for the smallest to 86.4 percent for the largest shown.',
        label: 'Model size', min: 1, max: 3, step: 1, value: 3,
        h: 235,
        readout: v => ['125 million parameters', '2.7 billion parameters', '175 billion parameters'][v - 1],
        note: 'Selected results from Figure 3.2 and Appendix H. Few-shot uses 15 examples. Zero-shot uses a different prompt format.',
        draw: (v, g) => {
          const {text, rect} = g;
          const values = [[42.7, 22.0, 22.0], [67.1, 61.1, 78.1], [76.2, 72.5, 86.4]][v - 1];
          const size = ['125M', '2.7B', '175B'][v - 1];
          let svg = text(23, 31, `LAMBADA accuracy · ${size}`, 25, '#202238', 700, 'start');
          for (const [i, [label, ink]] of [['Zero-shot', '#285db5'], ['One-shot', '#00796e'], ['Few-shot', '#6746ce']].entries()) {
            const y = 59 + 53 * i;
            const value = values[i];
            svg += text(23, y + 23, label, 23, ink, 650, 'start') + rect(157, y, 368, 29, '#f0eef6', 7) + rect(157, y, 3.68 * value, 29, ink, 7);
            svg += text(580, y + 23, `${value.toFixed(1)}%`, 23, ink);
          }
          return svg;
        }
      }
    },
    {
      heading: 'The test and the prompt both matter',
      text: 'One example proved worse than zero on LAMBADA’s largest model. The paper changed the format from plain continuation in zero-shot to explicit blanks in one- and few-shot, so the difference reflects both the formatting and the demonstrations. The authors also detected some LAMBADA passages that overlapped with training text. A subset filtered for overlap scored close to the full test.',
      after: 'The gain also depended on the task. In Table 3.2, on HellaSwag, which asks the model to choose a plausible next event, the largest model moved from 78.9% zero-shot to 79.3% few-shot. The earlier benchmark leader reached 85.6%.',
      figure: {
        alt: 'HellaSwag accuracy was 78.9 percent for GPT-3 zero-shot and 79.3 for few-shot, with the prior benchmark leader at 85.6.',
        h: 228,
        note: 'HellaSwag accuracy in Table 3.2. The dots zoom in on the 75–90% segment so the two GPT-3 scores can be told apart.',
        draw: (v, g) => {
          const {text, line, circle} = g;
          const x = score => 256 + (score - 75) * 22;
          let svg = text(23, 29, 'Choosing a plausible next event', 25, '#202238', 700, 'start');
          svg += line(x(75), 177, x(90), 177);
          for (const n of [75, 80, 85, 90]) svg += line(x(n), 51, x(n), 183, '#d3d0e0', 1.5) + text(x(n), 208, `${n}%`, 21, '#686982');
          for (const [i, [label, score, ink]] of [['Zero-shot', 78.9, '#285db5'], ['Few-shot', 79.3, '#6746ce'], ['Prior leader', 85.6, '#00796e']].entries()) {
            const y = 70 + 41 * i;
            svg += text(23, y + 7, label, 23, ink, 650, 'start') + circle(x(score), y, 8, ink) + text(x(score) + 16, y + 7, `${score}%`, 22, ink, 650, 'start');
          }
          return svg;
        }
      }
    }
  ],
  check: {
    question: 'If you replace the worked examples with English-to-French translations, what could change before the model produces an answer?',
    answer: 'The input now suggests a translation task. Those examples can change which next tokens the model favors while its trained weights stay fixed.'
  }
};
