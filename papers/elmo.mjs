export default {
  id: 'elmo',
  title: 'Deep Contextualized Word Representations',
  authors: 'Matthew E. Peters et al.',
  source: 'https://arxiv.org/abs/1802.05365v2',
  year: 2018,
  intro: "Follow two occurrences of “play” into different scenes. ELMo can describe each one using words that a reader moving strictly from left to right has yet to reach.",
  sections: [
    {
      heading: "What changes when “play” changes scenes?",
      text: "A simple lookup table gives “play” the same row of numbers in any sentence. ELMo can change that row to describe each particular use. In the baseball sentence, “third base” can help its row describe a move in a game. In the theater sentence, “Broadway” can help it describe a show.\nSwitch sentences in the drawing. The spelling stays fixed while its neighboring clues change. Table 4 uses actual passages to test which words the new descriptions bring closer together.",
      figure: {
        alt: 'Changing the sentence moves the word play between a baseball neighborhood and a theater neighborhood on an illustrative map.',
        label: 'Sentence', min: 1, max: 2, step: 1, value: 1,
        h: 258,
        readout: v => v === 1 ? 'A baseball move' : 'A work for the stage',
        note: "Invented feature locations. Table 4 compares real contextual nearest neighbors for baseball and theater uses of “play.”",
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
      heading: "Which model reads the later words first?",
      text: "Train two text-reading programs. One reads left to right and learns that “ended with a” might continue with “play.” The other reads right to left and learns that “base third at,” seen in that order, might also lead to “play.” The real sentence supplies the answer in both cases.\nLater, read through “play” in each direction and keep the row of numbers each program has built at that point. That stored summary is its **state**. The right-to-left reader has already seen “third base,” so its part of the description can contain that clue.",
      figure: {
        alt: 'Reveal the forward state, then the backward state, then place both states end to end at play.',
        label:'How context reaches “play”',min:1,max:3,step:1,value:3,h:255,
        note: "Read to “play” from the left, then from the right. Keep the row each reading has built when it reaches that word.",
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
      heading: "How do you keep both views of one word?",
      text: "A layer is one stage in the program’s calculation. In one stage, suppose the forward state for “play” supplies [0.3] and the backward state [0.9]. Put them side by side as [0.3, 0.9]. This **concatenation** keeps the directional clues in separate coordinates. Their sum, [1.2], would lose that distinction. Change “at third base” to “on Broadway” and the backward part can change while the forward input through “play” remains identical.\nGather the joined row at each of two layers and also keep the context-independent spelling row. Those are the three inputs to the task’s blend.",
      figure: {
        alt: 'With the left context fixed, choosing third base or Broadway changes the toy backward number and the second entry in the joined upper state.',
        label: 'Words after “play”', min: 1, max: 2, step: 1, value: 1,
        h: 270,
        note: "Toy states display one number from each direction. The same operation joins many coordinates in the actual model.",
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
      heading: "How much does the last layer influence the task?",
      text: "A particular task can choose 20% spelling, 30% lower-layer and 50% upper-layer features. Compare one numbered entry, or coordinate, in the rows from each stage. The three values are 0.5, 0.7 and 0.9. The weighted sum is 0.10 + 0.21 + 0.45 = 0.76. With “on Broadway” the top coordinate becomes 0.1, taking the sum to 0.36. The blend changed because the state changed. Its weights stayed fixed.\nRepeat the sum for each coordinate and apply a learned scale. The task learns both the layer proportions and scale from its examples while the pretrained language models stay frozen.",
      figure: {
        alt: 'An adjustable stacked bar shows the mix of spelling features, lower contextual features, and upper contextual features.',
        label: 'Weight on the upper layer', min: 10, max: 70, step: 10, value: 50,
        h: 205,
        readout: v => `Spelling 20% · lower layer ${80 - v}% · upper layer ${v}%`,
        note: "Toy layer blend. Figure 2 reports weights learned by actual tasks. Vary the upper-layer share to see how a change there reaches the mixed vector.",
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
        body: "For each position, give the layer vectors softmax weights s that sum to one. Multiply their weighted sum by the task’s learned scalar γ, which controls the feature’s overall magnitude.",
        ref: 'Equation 1 and Section 3.3'
      }
    },
    {
      heading: "Did the extra features help real predictions?",
      text: "In Table 4 the Broadway use of “play” lies near words in passages about performers. The ground-ball use finds baseball passages. Table 1 asks whether complete downstream systems improve. For SQuAD, adding ELMo raises answer overlap F1 from 81.1 to 85.8. On sentence inference the accuracy gain is 0.7 points. One metric gives partial credit to words in a span, while the other counts correct relation labels.\nDifferent gains can reflect the starting system and the task’s clues. Ask whether the vector behaves sensibly for a word, then use task evidence to check whether supplying it actually helped.",
      after: "The “play” example shows which meanings land near each other. The scores show whether those descriptions help a program do other jobs, such as choosing an answer.",
      figure: {
        alt: 'Compare baseline and ELMo performance on passage questions or sentence inference. The amount of improvement changes with the task.',
        label:'Downstream test',min:1,max:2,step:1,value:1,h:224,
        readout:v=>v===1?'Passage questions · ELMo raises overlap F1 from 81.1 to 85.8.':'Sentence inference · ELMo raises accuracy from 88.0% to 88.7%.',
        note: "Two reported downstream tasks from Table 1 with their original units. Filled points include ELMo.",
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
    question: "Compare “the bat flew” with “the bat cracked.” Which state at “bat” changes with the last word? If the task drops one layer from the mix, can a change in that layer alone affect its final row?",
    answer: "Only the backward model has read “flew” or “cracked” at that position. The forward state saw “the bat” in both. An omitted layer makes no contribution regardless of its changed values. Once the task gives it weight, the differing state can influence the mixture."
  },
  takeaway: "ELMo reads past a word from the left and the right to give it a description for that sentence. A new task can choose how much of each stage’s description to use."
};
