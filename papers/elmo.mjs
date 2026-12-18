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
      text: "A **word vector** is a list of numbers that describes a word for a computer. A lookup table such as GloVe returns the same row for “play” in both sentences below. **ELMo** calculates a new vector at every position in the sentence. The shortstop’s “play” can land near similar baseball moves, while the actors’ “play” can land near other performances.\nThe spelling is one clue. Words like “shortstop,” “actors,” and “rehearsed” are other clues. Our aim is to follow those surrounding words into the numbers for one occurrence of “play.”\n\nTry pointing to just the printed word “play” in each sentence. If you cannot see the surrounding words, you have almost no way to tell which sense is intended. The two kinds of model make different things available here. A word table associates one learned description with the spelling. A contextual model prepares a description for the highlighted instance. That is why ELMo returns two potentially different lists even for the same spelling.",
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
      text: "During training, one language model moves left to right. Given “ended with a,” it practices predicting the word that came next. A second language model goes right to left. Given “at third base” in reverse order, it practices predicting the word that came before. In this sentence the hidden answer for both exercises is “play.” Ordinary text provides the answer key.\nWhen we later want a vector for “play,” we let each model read through that word and keep its internal **state**, the numbers it has calculated so far. The forward state has seen “ended with a play.” The backward state has seen “base third at play.” That backward state carries a clue that the forward pass has yet to see.\n\nDuring next-word practice, the correct word is held outside the current direction’s input. Later, to describe an occurrence we read the word itself plus the material on that side. Keep those phases apart as you follow the arrows. The right-to-left model sees “third base” before reaching “play,” while the left-to-right model reaches it before seeing those words.",
      figure: {
        alt: 'Reveal the forward state, then the backward state, then place both states end to end at play.',
        label:'How context reaches “play”',min:1,max:3,step:1,value:3,h:255,
        note: 'This shows feature extraction after language-model training. The directional states are joined at the same word position.',
        readout:v=>['Forward state has read “ended with a play”','Backward state has read “base third at play”','The two states become consecutive parts of one feature vector'][v-1],
        draw: (v, g) => {
          const {text, tag, flow, rect, line} = g;
          const left=v!==2,right=v!==1,leftInk=left?'#285db5':'#61667a',rightInk=right?'#00796e':'#61667a';
          let svg=text(173,34,'Read forward',25,leftInk)+text(467,34,'Read backward',25,rightInk);
          svg+=(left?flow(72,64,289,64,leftInk):line(72,64,289,64,'#e5e0ee'))+(right?flow(568,64,351,64,rightInk):line(568,64,351,64,'#e5e0ee'));
          svg+=tag(147,117,'ended with a',left?'#dceaff':'#f0edf7',leftInk,211,50,24)+tag(320,117,'play','#e6ddff','#6746ce',103,50,26)+tag(493,117,'at third base',right?'#c8f2e6':'#f0edf7',rightInk,211,50,24);
          if(left)svg+=line(292,147,v===3?276:174,176,leftInk,3)+rect(v===3?225:126,179,94,26,leftInk,5);
          if(right)svg+=line(348,147,v===3?364:466,176,rightInk,3)+rect(v===3?321:420,179,94,26,rightInk,5);
          return svg+text(320,237,['Left context at “play”','Right context at “play”','Joined forward and backward states'][v-1],23,'#6746ce');
        }
      }
    },
    {
      heading: 'Join the states at the same word position',
      text: "Each direction has two successive processing layers, each with its own state for “play.” At a matching layer, lay the two state lists end to end. For example, if the upper forward state contributed [0.3] and the upper backward state contributed [0.9], the joined state would be [0.3, 0.9]. Replace “at third base” with “on Broadway” and the backward part can change even though the left-hand text stays the same.\nDo that join at both processing layers. Along with a spelling-based vector, this produces three lists of the same length for the task model to combine.\n\nThe operation of attaching one vector after another is called **concatenation**. It gives the later task a way to keep the forward and backward evidence visible as different parts of a list. Adding [0.3] and [0.9] would give a single [1.2] and would throw away which number came from which direction. The figure shows the two slots kept side by side.",
      figure: {
        alt: 'With the left context fixed, choosing third base or Broadway changes the toy backward number and the second entry in the joined upper state.',
        label: 'Words after “play”', min: 1, max: 2, step: 1, value: 1,
        h: 270,
        note: 'Toy values trace one number per direction. The learned states contain many numbers, whose individual meanings are generally mixed.',
        readout: v => v === 1 ? '“at third base” · joined state [0.3, 0.9]' : '“on Broadway” · joined state [0.3, 0.1]',
        draw: (v, g) => {
          const {text, tag, arrow, rect} = g;
          const right = v === 1 ? '0.9' : '0.1';
          let svg = text(320, 32, 'ended with a play', 24, '#202238') + text(320, 64, v === 1 ? 'at third base' : 'on Broadway', 25, '#00796e');
          svg += tag(163, 124, 'Forward  [0.3]', '#dceaff', '#285db5', 212, 47, 24);
          svg += tag(477, 124, `Backward  [${right}]`, '#c8f2e6', '#00796e', 238, 47, 24);
          svg += arrow(183, 153, 271, 177, '#285db5') + arrow(457, 153, 369, 177, '#00796e');
          return svg + tag(320, 209, `Upper state  [0.3, ${right}]`, '#e6ddff', '#6746ce', 336, 46, 25)+
            rect(158,243,143,10,'#dceaff',4)+rect(158,243,43,10,'#285db5',4)+
            rect(329,243,143,10,'#c8f2e6',4)+rect(329,243,143*Number(right),10,'#00796e',4);
        }
      },
    },
    {
      heading: 'Blend the three lists for the task at hand',
      text: "A model that extracts answers can learn a different blend from a model that labels nouns and verbs. Imagine the task gives spelling 20%, the lower layer 30%, and the upper layer 50%. If their second entries are 0.5, 0.7, and 0.9, the blended entry is 0.20 × 0.5 + 0.30 × 0.7 + 0.50 × 0.9, or 0.76. Hold the first two entries fixed in the toy example and change the upper entry to 0.1 for “on Broadway.” The blend now gives 0.36.\nRepeat the weighted sum for every entry, then apply a learned overall scale. The task model receives the resulting ELMo vector alongside its existing inputs. The blend is learned from task examples. The pretrained language models stay fixed while learning this combination.\n\nTurn the layer-weight control and follow the second coordinate first. The displayed fractions matter because the upper coordinate differs sharply across the two toy sentences. If you give the upper layer most of the weight, changing 0.9 to 0.1 matters more. If the upper layer has near-zero weight, its change hardly affects the delivered feature.",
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
      text: "Table 4 puts the baseball and theater distinction to a real test. The closest contextual match to “play” in a Broadway sentence came from a passage about actors and their roles. When the query occurrence was about a ground ball, the closest match came from another baseball passage. Those examples illustrate what the learned vectors can capture. The paper also measures downstream performance on six separate tasks.\n\nThe closest-match example asks whether individual vectors behave sensibly. The performance comparison asks whether a complete system gets better at its assigned task after receiving those vectors. If the answer extractor adds an extra word, F1 can still give partial credit. Sentence-inference accuracy instead asks whether it chose the correct relation label, so the improvements have different meanings.",
      after: 'In Table 1, a passage question-answering system rose from 81.1 to 85.8 on word-overlap F1, a score that balances extra words and missing ones in the predicted answer. On deciding whether one sentence follows from another, accuracy rose by 0.7 points. The size of the gain depended on what the task demanded and on the baseline that received the added vector.',
      figure: {
        alt: 'Compare baseline and ELMo performance on passage questions or sentence inference. The amount of improvement changes with the task.',
        label:'Downstream test',min:1,max:2,step:1,value:1,h:224,
        readout:v=>v===1?'Passage questions · ELMo raises overlap F1 from 81.1 to 85.8.':'Sentence inference · ELMo raises accuracy from 88.0% to 88.7%.',
        note: 'Two tasks from Table 1, each shown in its original metric. Filled dots represent the model with ELMo.',
        draw: (v, g) => {
          const {text, rect, circle} = g;
          const [name,base,elmo]=[['Passage questions · SQuAD F1',81.1,85.8],['Sentence inference · SNLI accuracy',88.0,88.7]][v-1];
          let svg=text(320,30,name,24);
          for(const [i,[label,n,ink]] of [['Baseline',base,'#686982'],['With ELMo',elmo,'#6746ce']].entries()){
            const y=65+i*58;
            svg+=text(25,y+22,label,23,ink,650,'start')+rect(165,y,364,28,'#f0eef6',6)+rect(165,y,3.64*n,28,ink,6)+text(594,y+22,n.toFixed(1),23,ink);
          }
          return svg+text(320,205,'+'+(elmo-base).toFixed(1)+' points',24,'#00796e');
        }
      }
    }
  ],
  check: {
    question: 'Compare “the bat flew” with “the bat cracked.” Which directional state at “bat” picks up the changed word, and what happens if a task gives that layer more weight?',
    answer: "The backward state picks up “flew” or “cracked” before reaching “bat.” The forward state and spelling are the same. A heavier weight gives the changed contextual features more influence in the final vector.\n\nTrace the two right-hand fragments separately. Reading from the right, one model reaches “bat” carrying a clue about flying and the other carrying a clue about breaking. Those different coordinates can then count toward the layer mixture. Increasing that layer’s weight gives those differences a larger share of the final features."
  },
  takeaway: 'ELMo builds a word vector from its spelling and the context read from both directions.'
};
