export default {
  id: 'elmo',
  title: 'Deep Contextualized Word Representations',
  authors: 'Matthew E. Peters et al.',
  source: 'https://arxiv.org/abs/1802.05365',
  year: 2018,
  intro: 'A shortstop makes a play. An actor rehearses a play. How can a model use the same spelling and still tell those meanings apart?',
  sections: [
    {
      heading: 'A word can move when its sentence changes',
      text: 'A word vector is a list of numbers that a model can use as a description of a word. A lookup table such as GloVe hands back the same list every time it sees “play.” **ELMo** reads the whole sentence and calculates a description for each occurrence. The baseball play can then resemble other baseball moves, while the theater play can resemble other performances.',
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
      text: 'ELMo starts by training two language models. One reads from left to right and practices predicting the next word. The other reads from right to left and practices predicting the previous word. When you ask for ELMo’s description of “play,” it joins the internal numbers at that position from both directions. Now even “ended with a play at third base” supplies useful clues on both sides.',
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
      heading: 'Let the task choose a blend',
      text: 'ELMo collects three descriptions of “play.” The first comes from its spelling. The other two come from successive processing layers in the pair of language models. The researchers found the lower contextual layer more useful for tagging parts of speech and the upper one more useful for distinguishing meanings. Each task can learn how much of each description to use.',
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
      text: 'Table 4 shows a concrete example. The model’s nearest match to “play” in a Broadway sentence came from a sentence about actors and their roles. For the baseball example, the match came from another baseball passage. The authors also added ELMo to six language tasks, including answering questions from supplied passages and labeling what role each phrase plays in a sentence.',
      after: 'In Table 1, the passage question-answering system rose from 81.1 to 85.8 on the test’s word-overlap F1 score, which balances extra words with missing ones. The gains varied by task. In the same table, accuracy on deciding whether one sentence follows from another rose by 0.7 points.',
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
    question: 'Would you expect the ELMo vectors for “bat” in “the bat flew” and “the bat cracked” to be identical?',
    answer: 'The spelling features match. The backward model reads “flew” or “cracked” before it reaches “bat,” giving its contextual layers different clues.'
  }
};
