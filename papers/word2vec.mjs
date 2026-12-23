export default {
  id: 'word2vec',
  title: 'Efficient Estimation of Word Representations in Vector Space',
  authors: 'Tomas Mikolov et al.',
  source: 'https://arxiv.org/abs/1301.3781v3',
  year: 2013,
  intro: "Use one short sentence to generate several tiny guessing games. The text itself tells us which guess is right. After playing across a large collection of sentences, the model’s numbers can reflect which words appear in similar company.",
  sections: [
    {
      heading: "Where does the correct answer come from?",
      text: "Read “the dogs chase red balls.” Start with “chase” and count one word each way. “Dogs” and “red” each give a correct example of a nearby word. Take two words each way and “the” and “balls” enter too. The distance you allow defines the **window**. Center it on “dogs” instead and at distance one you get “the” and “chase.” Repeat this game over many sentences and the model can discover which words often share neighbors.",
      figure: {
        alt: 'Five words from a sentence with chase in the center. A wider window adds the outer two words as prediction targets.',
        label: 'Words on each side', min: 1, max: 2, step: 1, value: 1,
        h: 207,
        note: "In this exercise, one word on either side gives two answers. Widen the window to two words on each side and get two more.",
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
      heading: "Why can the training pair run both ways?",
      text: "One training game, **skip-gram**, gives you “chase” and asks for a neighbor like “dogs” or “red.” The other game, **continuous bag of words** or CBOW, hands you both sides and asks for the missing center. For that game, give the two neighbors example rows [2, 0] and [0, 2]. Average the first entries to get 1 and the second entries to get 1. The row [1, 1] helps guess “chase.” Switching the order of the neighbors leaves that average unchanged.",
      figure: {
        alt: 'The same pair of training targets can either be predicted individually from chase or averaged to predict chase.',
        label: 'Prediction direction', min: 0, max: 1, step: 1, value: 0,
        h: 260,
        note: "Invented sentence for Figure 1. Read whether context vectors are averaged before prediction or whether one center appears in multiple pairs.",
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
      heading: "How can one neighbor move a vector?",
      text: "Use “dogs” as the input and “chase” as the observed neighbor. In a small direct scoring example, one input vector meets separate output vectors for “chase” and “sleep.” A **dot product** multiplies matching entries and adds them. Both scores start at 0.40. The second coordinate of “dogs” starts at zero, so it contributes nothing.\nMove it to 0.4. The second “chase” coordinate multiplies it by +0.5, adding 0.20. “Sleep” multiplies it by −0.5, subtracting 0.20. The new scores are 0.60 and 0.20. That favors the observed neighbor when the model compares candidates.",
      figure: {
        alt: 'A toy skip-gram example shows dog input vector [1, 0] or [1, 0.4] against two output vectors. Chase rises from 0.40 to 0.60 and sleep falls from 0.40 to 0.20.',
        label: 'Second entry for “dogs”', min: 0, max: 4, step: 1, value: 0,
        h: 302,
        note: "Invented coordinates. The slider isolates a change to one input entry and leaves both output vectors fixed.",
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
      after: "The real program changes its numbers across many word pairs. To handle a large list of words, the authors put the possible answers at the ends of a tree. Finding the chance of “dogs” then takes a series of two-way choices along just its route.",
    },
    {
      heading: "Why can “cats” point the same way?",
      text: "In “cats chase mice,” the “cats” vector must also give “chase” a good score. If many useful targets are similar, the input rows for cats and dogs can become similar. After training, read the stored rows from a lookup table. To compare their directions, use **cosine similarity**, the dot product divided by both lengths. At an angle of 0° it is 1 and at 90° it is 0. Scaling one row by a positive factor leaves its direction fixed.\nThe lookup gives one row per spelling. “Bat” gets the same row at a baseball game or in a cave. The learned geometry mixes the associations from the training text.",
      figure: {
        alt: 'Rotate a candidate vector without changing its length. Its cosine similarity to the fixed dogs vector varies with the angle.',
        label:'Angle between vectors in degrees',min:0,max:150,step:15,value:30,h:258,
        note: "Invented angular comparison. Move the second vector from parallel, past a right angle, to see a negative cosine.",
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
        body: "Two nonzero vectors’ cosine is their dot product divided by the product of their lengths. Section 4 uses cosine to rank candidate word vectors after an analogy calculation.",
        ref: 'Section 4'
      }
    },
    {
      heading: "Can one plural change help with another?",
      text: "In a two-coordinate sketch “dog” lies at [1, 1] and “dogs” at [1, 3]. Subtract coordinate by coordinate to get [0, 2]. Add that change to “cat” at [4, 1] and predict [4, 3]. Then find a learned word vector close in angle to that destination. The arithmetic builds a query for the existing table.\nA result is counted correct if the retrieved word is the expected “cats.” The paper tests this analogy procedure on grammar and on semantic relations such as countries and capitals.",
      figure: {
        alt: 'On a toy grid, dog moves two units up to dogs. The same upward move goes from cat to the predicted cats position.',
        label:'Reuse the plural move',min:0,max:2,step:1,value:2,h:246,
        note: "Invented coordinates for the plural move. The benchmark uses cosine of vectors learned from text.",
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
      heading: "Which analogies did each objective solve?",
      text: "The Table 3 comparison trains skip-gram and CBOW on the same text with 640 coordinates per word. Skip-gram solves 55% of semantic questions, versus 24% for CBOW. On syntactic questions, which test grammar, CBOW leads by five percentage points. Read the two rows separately before combining them. An overall result is influenced by how many questions the benchmark has in each category.",
      after: "The expected word is the only accepted answer. This measures a particular nearest-neighbor analogy test. A single vector per spelling still blends different senses of “bat.”",
      figure: {
        alt: 'Table 3 shows CBOW at 24 percent on semantic questions and 64 on syntactic questions. Skip-gram scored 55 and 59 percent respectively.',
        label:'Analogy question type',min:1,max:2,step:1,value:1,h:214,
        readout:v=>v===1?'Meaning and facts · skip-gram leads by 31 percentage points.':'Grammar · CBOW leads by five percentage points.',
        note: "Reported accuracy on the Semantic–Syntactic Word Relationship task in Table 3. Bars use the same 0–100% scale.",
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
    question: "A skip-gram window of size one centers on “kitten” in “a kitten chased yarn.” What would changing to radius two add? Which clue would help more in comparing “kitten” with “puppy,” seeing both after “a” or seeing both near the same verbs?",
    answer: "Radius one gives “a” and “chased.” Radius two adds “yarn” on the right, with nothing else to the left of “a.” The article “a” occurs with many nouns. Sharing several characteristic verbs along with other recurring neighbors is stronger evidence for similar predictions and potentially similar vector directions."
  },
  takeaway: "Predicting neighbors teaches rows of numbers for words. Words with similar surroundings can have rows that point in similar directions."
};
