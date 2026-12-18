export default {
  id: 'elmo',
  title: 'Deep Contextualized Word Representations',
  authors: 'Matthew E. Peters et al.',
  source: 'https://arxiv.org/abs/1802.05365v2',
  year: 2018,
  intro: 'A shortstop makes a play. An actor rehearses a play. How can a model use the same spelling and still tell those meanings apart?',
  sections: [
    {
      heading: 'A word can move when its sentence changes',
      text: 'A **word vector** is a list of numbers that describes a word for a computer. A lookup table such as GloVe returns the same row for “play” in both sentences below. **ELMo** calculates a new vector at every position in the sentence. The shortstop’s “play” can land near similar baseball moves, while the actors’ “play” can land near other performances.\nThe spelling is one clue. Words like “shortstop,” “actors,” and “rehearsed” are other clues. Our aim is to follow those surrounding words into the numbers for one occurrence of “play.”',
      figure: {
        alt: 'Changing the sentence moves the word play between a baseball neighborhood and a theater neighborhood on an illustrative map.',
        label: 'Sentence', min: 1, max: 2, step: 1, value: 1,
        h: 258,
        readout: v => v === 1 ? 'A baseball move' : 'A work for the stage',
        note: 'The positions are illustrative. Table 4 compares real nearest neighbors of “play” in a baseball passage and a theater passage.',
        draw: (v, g) => {
          const {text, tag, circle, flow, line} = g;
          const sports = v === 1;
          const x = sports ? 171 : 469;
          let svg = text(320, 31, sports ? 'The shortstop made a great play.' : 'The actors rehearsed a new play.', 26, '#202238');
          svg += circle(171, 151, 72, '#dceaff') + circle(469, 151, 72, '#ffe1bd');
          for (const [cx, ink] of [[171, '#285db5'], [469, '#c34e0e']]) {
            svg += circle(cx - 27, 133, 5, ink) + circle(cx + 31, 128, 6, ink) + circle(cx - 23, 172, 6, ink) + circle(cx + 30, 179, 5, ink);
          }
          svg += line(320, 85, 320, 219, '#e0dfee', 2);
          svg += flow(320, 45, x, 107, '#6746ce');
          svg += tag(x, 152, 'play', '#6746ce', '#fff', 85, 44, 25);
          return svg + text(171, 239, 'Baseball', 23, '#285db5') + text(469, 239, 'Theater', 23, '#c34e0e');
        }
      }
    },
    {
      heading: 'Read in both directions',
      text: 'During training, one language model moves left to right. Given “ended with a,” it practices predicting the word that came next. A second language model goes right to left. Given “at third base” in reverse order, it practices predicting the word that came before. In this sentence the hidden answer for both exercises is “play.” Ordinary text provides the answer key.\nWhen we later want a vector for “play,” we let each model read through that word and keep its internal **state**, the numbers it has calculated so far. The forward state has seen “ended with a play.” The backward state has seen “base third at play.” That backward state carries a clue that the forward pass has yet to see.',
      figure: {
        alt: 'A forward pass reads ended with a play and a backward pass reads at third base in reverse toward play. Both supply context for play.',
        h: 254,
        note: 'This shows how context reaches a word while extracting features. During language-model training, each direction predicts from one side only.',
        draw: (v, g) => {
          const {text, tag, flow, rect, line} = g;
          let svg = text(173, 34, 'Read forward', 25, '#285db5') + text(467, 34, 'Read backward', 25, '#00796e');
          svg += flow(72, 64, 289, 64, '#285db5') + flow(568, 64, 351, 64, '#00796e');
          svg += tag(147, 117, 'ended with a', '#dceaff', '#285db5', 211, 50, 24) + tag(320, 117, 'play', '#e6ddff', '#6746ce', 103, 50, 26) + tag(493, 117, 'at third base', '#c8f2e6', '#00796e', 211, 50, 24);
          svg += line(292, 147, 276, 174, '#285db5', 3) + line(348, 147, 364, 174, '#00796e', 3);
          svg += rect(225, 177, 94, 27, '#285db5', 5) + rect(321, 177, 94, 27, '#00796e', 5);
          return svg + text(320, 235, 'Joined context features', 23, '#6746ce');
        }
      }
    },
    {
      heading: 'Join the states at the same word position',
      text: 'Each direction has two successive processing layers, each with its own state for “play.” At a matching layer, lay the two state lists end to end. For example, if the upper forward state contributed [0.3] and the upper backward state contributed [0.9], the joined state would be [0.3, 0.9]. Replace “at third base” with “on Broadway” and the backward part can change even though the left-hand text stays the same.\nDo that join at both processing layers. Along with a spelling-based vector, this produces three lists of the same length for the task model to combine.',
      figure: {
        alt: 'With the left context fixed, choosing third base or Broadway changes the toy backward number and the second entry in the joined upper state.',
        label: 'Words after “play”', min: 1, max: 2, step: 1, value: 1,
        h: 242,
        note: 'Toy values trace one number per direction. The learned states contain many numbers, whose individual meanings are generally mixed.',
        readout: v => v === 1 ? '“at third base” · joined state [0.3, 0.9]' : '“on Broadway” · joined state [0.3, 0.1]',
        draw: (v, g) => {
          const {text, tag, arrow} = g;
          const right = v === 1 ? '0.9' : '0.1';
          let svg = text(320, 32, 'ended with a play', 24, '#202238') + text(320, 64, v === 1 ? 'at third base' : 'on Broadway', 25, '#00796e');
          svg += tag(163, 124, 'Forward  [0.3]', '#dceaff', '#285db5', 212, 47, 24);
          svg += tag(477, 124, `Backward  [${right}]`, '#c8f2e6', '#00796e', 238, 47, 24);
          svg += arrow(183, 153, 271, 177, '#285db5') + arrow(457, 153, 369, 177, '#00796e');
          return svg + tag(320, 209, `Upper state  [0.3, ${right}]`, '#e6ddff', '#6746ce', 336, 46, 25);
        }
      },
    },
    {
      heading: 'Blend the three lists for the task at hand',
      text: 'A model that extracts answers can learn a different blend from a model that labels nouns and verbs. Imagine the task gives spelling 20%, the lower layer 30%, and the upper layer 50%. If their second entries are 0.5, 0.7, and 0.9, the blended entry is 0.20 × 0.5 + 0.30 × 0.7 + 0.50 × 0.9, or 0.76. Hold the first two entries fixed in the toy example and change the upper entry to 0.1 for “on Broadway.” The blend now gives 0.36.\nRepeat the weighted sum for every entry, then apply a learned overall scale. The task model receives the resulting ELMo vector alongside its existing inputs. The blend is learned from task examples. The pretrained language models stay fixed while learning this combination.',
      figure: {
        alt: 'An adjustable stacked bar shows the mix of spelling features, lower contextual features, and upper contextual features.',
        label: 'Weight on the upper layer', min: 10, max: 70, step: 10, value: 50,
        h: 205,
        readout: v => `Spelling 20% · lower layer ${80 - v}% · upper layer ${v}%`,
        note: 'The weights illustrate one possible blend. The paper’s Figure 2 shows mixes learned for real models.',
        draw: (v, g) => {
          const {text, rect, circle} = g;
          let svg = text(320, 31, 'One description of “play”', 25, '#202238', 700);
          const proportions = [20, 80 - v, v];
          const colors = ['#285db5', '#00796e', '#6746ce'];
          let x = 50;
          for (let i = 0; i < 3; i++) {
            const width = 5.4 * proportions[i];
            svg += rect(x, 66, width - 3, 58, colors[i], 8);
            svg += text(x + width / 2 - 1.5, 104, `${proportions[i]}%`, 21, '#fff');
            x += width;
          }
          for (const [i, label] of ['Spelling', 'Lower layer', 'Upper layer'].entries()) {
            const cx = [76, 236, 436][i];
            svg += circle(cx, 168, 8, colors[i]) + text(cx + 16, 176, label, 23, colors[i], 650, 'start');
          }
          return svg;
        }
      },
      aside: {
        title: 'Three layers, one vector',
        formula: 'ELMoₖ = γ (s₀hₖ,₀ + s₁hₖ,₁ + s₂hₖ,₂)',
        body: 'At position k, each h is a vector from one layer. The task learns nonnegative weights s that sum to one, then scales the whole mixture by γ. The pretrained language model stays frozen when the task model learns this blend.',
        ref: 'Equation 1 and Section 3.3'
      }
    },
    {
      heading: 'Does context help on a real task?',
      text: 'Table 4 puts the baseball and theater distinction to a real test. The closest contextual match to “play” in a Broadway sentence came from a passage about actors and their roles. When the query occurrence was about a ground ball, the closest match came from another baseball passage. Those examples illustrate what the learned vectors can capture. The paper also measures downstream performance on six separate tasks.',
      after: 'In Table 1, a passage question-answering system rose from 81.1 to 85.8 on word-overlap F1, a score that balances extra words and missing ones in the predicted answer. On deciding whether one sentence follows from another, accuracy rose by 0.7 points. The size of the gain depended on what the task demanded and on the baseline that received the added vector.',
      figure: {
        alt: 'On SQuAD, baseline and ELMo scores were 81.1 and 85.8 F1. On SNLI, they were 88.0 and 88.7 percent accuracy.',
        h: 260,
        note: 'Two tasks from Table 1, each shown in its original metric. Filled dots represent the model with ELMo.',
        draw: (v, g) => {
          const {text, rect, circle} = g;
          let svg = '';
          for (const [i, [name, base, elmo]] of [['Passage questions · SQuAD F1', 81.1, 85.8], ['Sentence inference · SNLI accuracy', 88.0, 88.7]].entries()) {
            const y = 29 + 124 * i;
            svg += text(23, y, name, 24, '#202238', 700, 'start');
            svg += circle(40, y + 35, 7, '#fff', '#686982', 3) + text(58, y + 42, base.toFixed(1), 22, '#686982', 650, 'start');
            svg += rect(137, y + 23, 392, 24, '#f0eef6', 7) + rect(137, y + 23, 3.92 * base, 24, '#d3d0e0', 7);
            svg += circle(40, y + 72, 7, '#6746ce') + text(58, y + 79, elmo.toFixed(1), 22, '#6746ce', 650, 'start');
            svg += rect(137, y + 60, 392, 24, '#f0eef6', 7) + rect(137, y + 60, 3.92 * elmo, 24, '#6746ce', 7);
            svg += text(550, y + 62, `+${(elmo - base).toFixed(1)}`, 23, '#6746ce');
          }
          return svg;
        }
      }
    }
  ],
  check: {
    question: 'Compare “the bat flew” with “the bat cracked.” Which directional state at “bat” picks up the changed word, and what happens if a task gives that layer more weight?',
    answer: 'The backward state picks up “flew” or “cracked” before reaching “bat.” The forward state and spelling are the same. A heavier weight gives the changed contextual features more influence in the final vector.'
  },
  takeaway: 'ELMo builds a word vector from its spelling and the context read from both directions.'
};
