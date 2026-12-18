export default {
  id: 'word2vec',
  title: 'Efficient Estimation of Word Representations in Vector Space',
  authors: 'Tomas Mikolov et al.',
  source: 'https://arxiv.org/abs/1301.3781v3',
  year: 2013,
  intro: '“Dogs chase balls” and “cats chase mice” have something in common. Can a computer learn that dogs and cats are related just by practicing guesses about nearby words?',
  sections: [
    {
      heading: 'A small exercise hidden in a sentence',
      text: "Take the sentence “the dogs chase red balls.” Put a small **context window** around “chase” and use the words inside it as an answer key. At one step on either side, the model sees “chase” and practices two guesses, “dogs” and “red.” The target on the right is as valid as the one on the left.\nNow slide the window one word over. “Dogs” becomes the input, and “the” and “chase” become the answers. Ordinary text supplies the input and the answer on every pass. At the start, the model only knows which word is which. Training gives it reasons to represent similar words in similar ways.\n\nThe original sentence never labels a word as a noun or says that two words are related. Those patterns must come from seeing many windows. With a window of two, “the” and “balls” become additional targets for “chase”. Each is a separate observation. At a sentence boundary there may be fewer available words.",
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
      text: "With **skip-gram**, “chase” is the input to two exercises. In one, the observed answer is “dogs.” In the other, it is “red.” The input is identical for both, so the goal is to give good scores to words that often share a window with “chase.”\nWith **CBOW**, short for continuous bag of words, the input is “dogs” plus “red.” Look up each word’s list of numbers and average matching entries. For example, [2, 0] and [0, 2] average to [1, 1]. Use that average to score possible center words. Swapping the two inputs leaves the average unchanged.\n\nCompare two windows with the same words arranged in different orders. CBOW gives them the very same input vector and therefore the same guesses for the center. Skip-gram instead asks what neighbors are likely for a center word. Neither exercise gives an individual neighbor a label saying whether it occurred before or after the center.",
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
      heading: 'Watch one guess move a word vector',
      text: "Move the center to “dogs” and look up its input **vector**, a trainable list of numbers. In this simplified scoring example, give each candidate neighbor a separate output vector. To score a candidate, multiply matching entries from the two lists and add the products. This is a **dot product**. A larger score makes the candidate more probable under the same input.\n“Chase” and “sleep” both start with score 0.40. The observed neighbor is “chase.” If the second entry of “dogs” rises from 0 to 0.4, its contribution to “chase” becomes +0.20 and its contribution to “sleep” becomes −0.20. The observed neighbor now leads.\n\nYou can see where the difference comes from. The first entries add the same 0.40 to both candidates. The second entries add 0.4 × 0.5 to “chase” and 0.4 × −0.5 to “sleep”. Their new scores are 0.60 and 0.20. The score 0.60 here is a raw number. It only becomes a probability after the model compares candidates.",
      figure: {
        alt: 'A toy skip-gram example shows dog input vector [1, 0] or [1, 0.4] against two output vectors. Chase rises from 0.40 to 0.60 and sleep falls from 0.40 to 0.20.',
        label: 'Second entry for “dogs”', min: 0, max: 4, step: 1, value: 0,
        h: 302,
        note: 'A simplified direct scoring example. The slider changes the input entry by tenths and holds both output vectors fixed.',
        readout: v => v===0?'Both candidates begin at 0.40.':`The second entry adds ${(v*.05).toFixed(2)} to “chase” and subtracts it from “sleep.”`,
        draw: (v, g) => {
          const {text, tag, rect, arrow} = g;
          const n = v / 10;
          let svg = tag(320, 34, `dogs  [1, ${n.toFixed(1)}]`, '#e6ddff', '#6746ce', 242, 48, 25);
          svg += arrow(320, 64, 174, 93, '#00796e') + arrow(320, 64, 466, 93, '#285db5');
          for (const [x, word, vector, score, ink, fill] of [[174, 'chase', '[0.4, 0.5]', 0.4 + n * 0.5, '#00796e', '#c8f2e6'], [466, 'sleep', '[0.4, −0.5]', 0.4 - n * 0.5, '#285db5', '#dceaff']]) {
            svg += rect(x - 119, 101, 238, 151, fill);
            svg += rect(x-85,188,170,9,'#ffffff',4)+rect(x-85,188,170*score,9,ink,4);
            svg += text(x, 136, word, 26, ink, 750) + text(x, 174, vector, 24, ink) + text(x, 224, score.toFixed(2), 35, ink, 750);
          }
          return svg + text(320, 282, 'Dot-product scores', 22, '#686982');
        }
      },
      after: 'That slider illustrates one useful change with the other numbers held still. Real training updates the input and output weights across many sentences. Section 2.1 of the paper describes a shortcut for a large vocabulary. It predicts a series of left-or-right decisions in a tree that ends at the observed word, so each exercise needs only the scores on that path.',
    },
    {
      heading: 'Keep the numbers and compare new words',
      text: "Suppose the next sentence says “cats chase mice.” Here “cats” needs some of the same high-scoring neighbors as “dogs.” If this happens over and over, their input vectors can end up pointing in similar directions. After training, keep the word vectors as a lookup table. To compare “dogs” with “cats,” look up both rows and measure the angle between them. The rest of the sentence is unnecessary for this lookup.\nEach spelling gets one input row, so “bat” uses the same vector in a baseball report and in a cave guide. The geometry captures patterns that recur in the training text, including its skewed associations.\n\nThe magnitude of a vector is its distance from the origin. The **cosine similarity** ignores that length and measures the direction. Doubling every entry of a candidate leaves the angle unchanged. Two words can therefore be close by this test even when the numbers stored for them differ substantially.",
      figure: {
        alt: 'Rotate a candidate vector without changing its length. Its cosine similarity to the fixed dogs vector varies with the angle.',
        label:'Angle between vectors in degrees',min:0,max:150,step:15,value:30,h:258,
        note: 'Invented two-dimensional coordinates. Only the candidate’s direction changes. Cosine is one at 0°, zero at 90° and negative past 90°.',
        readout:v=>`${v}° · cosine similarity ${Math.cos(v*Math.PI/180).toFixed(2)}`,
        draw: (v, g) => {
          const {text, path, line, arrow, circle} = g, angle=v*Math.PI/180;
          const x=320+146*Math.cos(angle), y=193-146*Math.sin(angle);
          let svg=text(320,28,'Compare directions from the same origin',25)+line(93,193,585,193,'#ded9e8',2);
          if(v)svg+=path(`M376 193 A56 56 0 0 0 ${320+56*Math.cos(angle)} ${193-56*Math.sin(angle)}`,'#6746ce',2.8);
          svg+=arrow(320,193,489,193,'#285db5',4)+arrow(320,193,x,y,'#00796e',3.2)+circle(320,193,5,'#202238');
          return svg+circle(x,y,6,'#00796e')+text(203,232,'Candidate',23,'#00796e')+text(445,232,'Dogs',23,'#285db5');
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
      heading: 'Reuse the move from “dog” to “dogs”',
      text: "If “dog” sits at [1, 1] and “dogs” at [1, 3], their difference is [0, 2]. Add that same change to “cat” at [4, 1] and you get [4, 3]. If the learned “cats” vector points close to this result, the analogy succeeds. The paper uses this kind of arithmetic for grammar and for relationships such as country and capital.\n\nSubtract the first coordinates to get 1 − 1 = 0. Subtract the second coordinates to get 3 − 1 = 2. Then add those changes one coordinate at a time to [4, 1]. The destination [4, 3] is a query for a nearby learned word. The model never adds “cats” to its vocabulary during this exercise.",
      figure: {
        alt: 'On a toy grid, dog moves two units up to dogs. The same upward move goes from cat to the predicted cats position.',
        label:'Reuse the plural move',min:0,max:2,step:1,value:2,h:246,
        note: 'Invented coordinates show the operation. The paper finds the candidate that points in the closest direction to the result.',
        readout:v=>`Cat [4, 1] + [0, ${v}] = [4, ${1+v}]${v===2?' · copy the full dog-to-dogs move':''}`,
        draw: (v, g) => {
          const {text, arrow, circle, line} = g;
          let svg = '';
          for (const y of [55, 95, 135, 175, 215]) svg += line(88, y, 550, y, '#e8e4f1', 1.5);
          const y=175-40*v;
          svg+=circle(156,175,7,'#285db5')+circle(156,95,7,'#6746ce')+arrow(156,163,156,108,'#6746ce',4)+text(156,205,'dog  [1, 1]',24,'#285db5')+text(156,71,'dogs  [1, 3]',24,'#6746ce');
          svg+=circle(471,175,7,'#285db5')+text(471,205,'cat  [4, 1]',24,'#285db5');
          if(v)svg+=arrow(471,163,471,y+10,'#00796e',4)+circle(471,y,7,'#00796e');
          return svg+text(471,y-21,v===2?'cats  [4, 3]':`guess  [4, ${v+1}]`,23,'#00796e')+text(320,145,`add [0, ${v}]`,22,'#6746ce');
        }
      }
    },
    {
      heading: 'Two exercises learned different strengths',
      text: "Table 3 compares skip-gram and CBOW on the same training text with 640 entries per vector. In this comparison, skip-gram found the expected word for 55% of the meaning questions. CBOW found it for 24%. On grammar questions, CBOW led by five percentage points. Matching training data and vector length helps isolate the change in the exercise each model practiced.\n\nThe two question types saw different results even with these controls. A model can therefore make better meaning analogies while making worse grammatical ones. Compare the category scores before drawing a conclusion from the combined number. Different choices of categories change how much each strength counts.",
      after: 'The benchmark accepted only the expected word and used single-word answers. A synonym was counted wrong, and the percentages say little about how well two senses of “bat” are handled.',
      figure: {
        alt: 'Table 3 shows CBOW at 24 percent on semantic questions and 64 on syntactic questions. Skip-gram scored 55 and 59 percent respectively.',
        label:'Analogy question type',min:1,max:2,step:1,value:1,h:214,
        readout:v=>v===1?'Meaning and facts · skip-gram leads by 31 percentage points.':'Grammar · CBOW leads by five percentage points.',
        note: 'Accuracy in Table 3 on the Semantic–Syntactic Word Relationship test. Bar lengths share a 0–100% scale.',
        draw: (v, g) => {
          const {text, rect} = g;
          let svg = text(22, 30, v===1?'Meaning and facts':'Grammar', 25, '#202238', 700, 'start');
          const rows = [[63, 'CBOW', v===1?24:64, '#285db5'], [117, 'Skip-gram', v===1?55:59, '#6746ce']];
          for (const [y, name, score, ink] of rows) {
            svg += text(22, y + 19, name, 22, ink, 650, 'start') + rect(159, y, 397, 24, '#f0eef6', 7) + rect(159, y, 3.97 * score, 24, ink, 7) + text(578, y + 20, `${score}%`, 23, ink);
          }
          return svg+text(320,192,v===1?'Example: France to Paris':'Example: dog to dogs',23);
        }
      }
    }
  ],
  check: {
    question: 'A skip-gram model reads “a kitten chased yarn” with “kitten” in the center and a window of one. What are its two training answers? Why might “puppy” later have a similar vector?',
    answer: "The observed neighbors are “a” and “chased.” If “puppy” regularly shares these and other neighbors with “kitten,” training rewards similar output scores and can bring their input vectors into similar directions.\n\nTry sketching both rows if the two animals often appear with the same verbs. Small differences in other neighbors can keep the rows distinct even when they point in similar directions. Sharing only “a” would be weak evidence because many kinds of word follow it."
  },
  takeaway: 'Predicting nearby words teaches Word2Vec a reusable lookup table of word vectors.'
};
