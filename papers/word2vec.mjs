export default {
  id: 'word2vec',
  title: 'Efficient Estimation of Word Representations in Vector Space',
  authors: 'Tomas Mikolov et al.',
  source: 'https://arxiv.org/abs/1301.3781',
  year: 2013,
  intro: '“Dogs chase balls” and “cats chase mice” have something in common. Can a computer learn that dogs and cats are related just by practicing guesses about nearby words?',
  sections: [
    {
      heading: 'A small exercise hidden in a sentence',
      text: 'Take any sentence and choose a word in it. In “the dogs chase red balls,” choose “chase.” Now practice guessing nearby words from that one word. The correct guesses come straight from the sentence, so a pile of ordinary text gives you millions of exercises without anyone writing an answer key.',
      figure: {
        alt: 'Five words from a sentence with chase in the center. A wider window adds the outer two words as prediction targets.',
        label: 'Words on each side', min: 1, max: 2, step: 1, value: 1,
        h: 207,
        note: 'A toy skip-gram example based on Figure 1. Enlarge the window to give “chase” two more words to predict.',
        readout: v => v === 1 ? 'Predict “dogs” and “red”' : 'Also predict “the” and “balls”',
        draw: (v, g) => {
          const {text, path, flow, tag} = g;
          const words = ['the', 'dogs', 'chase', 'red', 'balls'];
          const xs = [65, 190, 320, 450, 575];
          const span = 125 * v + 52;
          let svg = text(320, 33, 'Center word', 23, '#6746ce');
          for (let i = 0; i < words.length; i++) {
            const selected = Math.abs(i - 2) <= v;
            svg += tag(xs[i], 112, words[i], i === 2 ? '#e6ddff' : selected ? '#c8f2e6' : '#f0f0f4', i === 2 ? '#6746ce' : selected ? '#00796e' : '#686982', 103, 53, 25);
          }
          svg += flow(320, 42, 320, 76);
          svg += path(`M${320 - span} 150 v9 q0 7 7 7 H${313 + span} q7 0 7 -7 v-9`, '#00796e', 2.5);
          return svg + text(320, 188, 'Training window', 21, '#00796e');
        }
      }
    },
    {
      heading: 'Try the exercise in both directions',
      text: 'With **skip-gram**, “chase” is the input. Each nearby word supplies a separate correct answer. With **CBOW** (continuous bag of words), the model averages its number lists for the neighboring words and guesses “chase” from that average. It ignores the order of those neighbors. Both exercises adjust the model when it gives the observed words low scores.',
      figure: {
        alt: 'The same pair of training targets can either be predicted individually from chase or averaged to predict chase.',
        label: 'Prediction direction', min: 0, max: 1, step: 1, value: 0,
        h: 260,
        note: 'Two ways to set up the practice problem in Figure 1. These diagrams use the same toy sentence.',
        readout: v => v === 0 ? 'Skip-gram predicts the neighbors' : 'CBOW predicts the center',
        draw: (v, g) => {
          const {text, line, arrow, circle, tag} = g;
          let svg = text(320, 27, v === 0 ? 'Skip-gram' : 'CBOW', 26, '#6746ce', 750);
          if (v === 0) {
            svg += tag(320, 77, 'chase', '#e6ddff', '#6746ce', 112, 45, 24);
            svg += arrow(308, 104, 177, 170, '#00796e') + arrow(332, 104, 463, 170, '#00796e');
            svg += tag(162, 201, 'dogs', '#c8f2e6', '#00796e', 109, 46, 24) + tag(478, 201, 'red', '#c8f2e6', '#00796e', 109, 46, 24);
            return svg + text(320, 240, 'Two separate guesses', 22, '#686982');
          }
          svg += tag(162, 76, 'dogs', '#c8f2e6', '#00796e', 109, 46, 24) + tag(478, 76, 'red', '#c8f2e6', '#00796e', 109, 46, 24);
          svg += line(211, 95, 299, 132, '#00796e') + line(429, 95, 341, 132, '#00796e');
          svg += circle(320, 138, 27, '#e6ddff') + text(320, 145, 'avg', 19, '#6746ce') + arrow(320, 168, 320, 177, '#6746ce');
          return svg + tag(320, 206, 'chase', '#e6ddff', '#6746ce', 114, 48, 24);
        }
      }
    },
    {
      heading: 'Keep the numbers the model learned',
      text: 'Repeat the exercise across many sentences. “Dogs” and “cats” often need to make similar predictions, for example when either appears beside “chase.” The training can give them similar **vectors**, lists of learned numbers. Each word still has a single input vector shared across its uses. You can compare the lists by treating them as arrows and measuring the angle between them.',
      figure: {
        alt: 'Toy arrows for dogs and cats point in similar directions. An arrow for Tuesday points away from both.',
        h: 224,
        note: 'These are invented two-dimensional arrows. The paper’s vectors contain hundreds of numbers.',
        draw: (v, g) => {
          const {text, path, line, arrow, circle} = g;
          let svg = line(75, 172, 587, 172, '#d3d0e0') + line(300, 30, 300, 193, '#d3d0e0');
          svg += path('M370 144 Q374 151 376 161', '#6746ce', 2.5);
          svg += arrow(300, 172, 486, 92, '#6746ce', 4) + arrow(300, 172, 517, 140, '#00796e', 4) + arrow(300, 172, 163, 66, '#b52e62', 4);
          svg += text(503, 78, 'dogs', 25, '#6746ce') + text(550, 142, 'cats', 25, '#00796e') + text(119, 49, 'Tuesday', 25, '#b52e62');
          return svg + circle(300, 172, 5, '#202238') + text(300, 205, 'Origin', 21, '#686982');
        }
      },
      aside: {
        title: 'What counts as a similar direction?',
        formula: 'cos(a, b) = (a · b) / (‖a‖ ‖b‖)',
        body: 'Multiply matching numbers in vectors a and b, add the products, then divide by both vector lengths. Arrows pointing the same way score 1. A right angle scores 0. Section 4 uses this measure to find the closest candidate to an analogy vector.',
        ref: 'Section 4'
      }
    },
    {
      heading: 'Did the vectors capture relationships?',
      text: 'The authors tested whether an arrow between two words could be reused. Start at “France,” move by the vector for “Rome” minus “Italy,” and look for the nearest answer. A good result lands near “Paris.” Their test included questions about meanings and facts, plus grammatical patterns such as singulars and plurals.',
      after: 'In Table 3, with the same training data and 640 numbers per vector, skip-gram answered 55% of the meaning questions, compared with 24% for CBOW. CBOW led on grammatical questions, 64% to 59%. The test required the expected answer exactly, so even a synonym was counted wrong.',
      figure: {
        alt: 'Table 3 shows CBOW at 24 percent on semantic questions and 64 on syntactic questions. Skip-gram scored 55 and 59 percent respectively.',
        h: 273,
        note: 'Accuracy in Table 3 on the Semantic–Syntactic Word Relationship test. Bar lengths share a 0–100% scale.',
        draw: (v, g) => {
          const {text, rect} = g;
          let svg = text(22, 30, 'Meaning and facts', 25, '#202238', 700, 'start') + text(22, 162, 'Grammar', 25, '#202238', 700, 'start');
          const rows = [[63, 'CBOW', 24, '#285db5'], [105, 'Skip-gram', 55, '#6746ce'], [193, 'CBOW', 64, '#285db5'], [235, 'Skip-gram', 59, '#6746ce']];
          for (const [y, name, score, ink] of rows) {
            svg += text(22, y + 19, name, 22, ink, 650, 'start') + rect(159, y, 397, 24, '#f0eef6', 7) + rect(159, y, 3.97 * score, 24, ink, 7) + text(578, y + 20, `${score}%`, 23, ink);
          }
          return svg;
        }
      }
    }
  ],
  check: {
    question: 'If “puppies” often appears in the same kinds of phrases as “kittens,” what could make their skip-gram vectors similar?',
    answer: 'Both words need to predict many of the same neighbors. Repeatedly practicing against those neighbors can give the two words vectors that point in similar directions.'
  }
};
