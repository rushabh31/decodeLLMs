export default {
  reading:{"title": "Learn Prompting · Chain-of-Thought Prompting (method overview)", "url": "https://learnprompting.org/docs/intermediate/chain_of_thought", "lesson": "Look at the side-by-side examples where one answer includes intermediate reasoning and the other omits it. STaR uses the worked output as training material after checking its final answer."},
  sections:[
    {heading:"How many accepted explanations can be guesses?",
      page:7,ref:"§4.4 · Natural language reasoning and Table 1",
      text:"Thirty of a hundred toy solutions use sound reasoning. The other seventy guess among five answers, so at 20% guess accuracy fourteen pass. The filter accepts 44 examples, of which 30 are sound.",
      figure:{
 label:'Guess accuracy (%)',min:0,max:40,step:5,value:20,h:250,
 alt:'A fixed column of accepted sound traces and a growing column of lucky correct guesses feed an answer filter.',
 note:"The numbers assume all sound traces are correct and guess rates are fixed independently.",
 draw(v,g){
  const good=30,lucky=.7*v;
  return g.text(320,30,'Why the passing set can contain bad reasoning',23)
   +g.text(171,83,'Sound traces',22,'#235cb4',600,'end')+g.rect(186,55,good*9,40,'#235cb4',6)+g.text(482,83,'30',22)
   +g.text(171,142,'Lucky guesses',22,'#ba3863',600,'end')+g.rect(186,114,lucky*9,40,'#ba3863',6)+g.text(482,142,lucky.toFixed(1),22)
   +g.rect(50,183,540,50,'#e6ddff',8)+g.text(320,216,'Estimated sound share: '+(100*good/(good+lucky)).toFixed(1)+'%',24,'#6141c8');
 },
 readout(v){const q=.7*v;return 'At '+v+'% guess accuracy, expect '+q.toFixed(1)+' guesses to pass. About '+(100*30/(30+q)).toFixed(1)+'% of the accepted examples contain sound reasoning.';}
},
      after:"The accepted pool is about 68% sound rather than the original 30%. If guessing becomes easier, that improvement shrinks even though the verifier is still exact on the final answer."
    },
    {heading:"Discover which example families enter the next round",
      page:4,ref:"§3.2 · Algorithm 1",
      text:"In a toy batch of seven easier sums and three hard ones, the model gets six of the easy ones through the unhinted filter and none of the hard. When two hinted proposals for those hard items pass, the next learner receives six easy and two hard rationales. Algorithm 1 line 4 draws hinted proposals for all items; line 6 selects them only for initial failures.",
      figure:{
  "kind": "bars",
  "label": "Accepted examples",
  "names": [
    "One carry",
    "Two carries"
  ],
  "frames": [
    [
      6,
      0
    ],
    [
      6,
      1
    ],
    [
      6,
      2
    ]
  ],
  "captions": [
    "The first selected set contains six easier problems.",
    "One passing hinted proposal adds a difficult case.",
    "A second passing hinted proposal puts two difficult examples into the pool."
  ],
  "note": "The two bars count retained examples of each difficulty."
},
      after:"This changes both the quantity and the mix of training targets. The learner receives the original prompt format for both groups."
    },
    {heading:"Which model generates examples and which gets trained?",
      page:3,ref:"§3.1 · Rationale Generation Bootstrapping",
      text:"M₀ proposes the first dataset. Fine-tune a fresh M₀ to produce M₁, which proposes different accepted examples next. Fine-tune another fresh M₀ on those to get M₂.",
      figure:{
  "kind": "tokens",
  "label": "Follow both paths",
  "names": [
    "Base M₀",
    "Drafts 1",
    "Model M₁",
    "Drafts 2",
    "Model M₂"
  ],
  "frames": [
    [
      2,
      1,
      0,
      0,
      0
    ],
    [
      2,
      2,
      1,
      1,
      0
    ],
    [
      4,
      0,
      0,
      2,
      1
    ]
  ],
  "captions": [
    "M₀ generates the earliest rationales.",
    "M₁ is trained from the base and proposes a new set.",
    "M₂ trains from the base again with the newly selected data."
  ],
  "note": "The checkpoint sequence illustrates Algorithm 1’s roles."
},
      after:"Following the datasets between rounds shows how improvement carries forward without continuing from M₁’s fine-tuning weights. M₁ is still essential as the next proposer."
    },
    {heading:"When one extra digit blocks the curriculum",
      page:6,ref:"§4.3 · Figure 4",
      text:"For 99 + 47, 9 + 7 gives 16 and creates a carry. Then 9 + 4 + 1 gives 14, creating a second carry. The final answer is 146. Merely knowing the first carry leaves room to fail on the next column.",
      figure:{
  "kind": "tokens",
  "label": "Follow the carries",
  "names": [
    "9 + 7",
    "Carry 1",
    "9+4+1",
    "Carry 1",
    "146"
  ],
  "frames": [
    [
      1,
      2,
      0,
      0,
      0
    ],
    [
      2,
      2,
      1,
      2,
      0
    ],
    [
      2,
      2,
      2,
      2,
      4
    ]
  ],
  "captions": [
    "Work out the ones column and record its carry.",
    "Add it to the tens, carrying again.",
    "Place the second carry to recover 146."
  ],
  "note": "The displayed two-carry sum illustrates a difficulty family that can be missing in unhinted selections."
},
      after:"The answer hint can nudge a rationale toward the extra hundred. The learner still needs a coherent explanation to turn that hint into useful supervision."
    },
    {heading:"The test measures accuracy and data coverage separately",
      page:7,ref:"§4.4 · Table 1",
      text:"Direct fine-tuning can use correct final answers for every item and reaches 60.0%. The unhinted STaR variant gets 68.8% with 69.7% coverage. The final variant gets 72.5% with 86.7% coverage, composed of 78.2% unhinted passes and 8.5% rationalized cases.",
      figure:{
  "kind": "bars",
  "label": "Development and coverage",
  "names": [
    "Dev accuracy",
    "Train cover"
  ],
  "frames": [
    [
      60,
      100
    ],
    [
      68.8,
      69.7
    ],
    [
      72.5,
      86.7
    ]
  ],
  "captions": [
    "The direct baseline uses every training answer and scores 60.0%.",
    "Unhinted STaR covers 69.7% and scores 68.8%.",
    "Rationalization raises accepted coverage to 86.7% and accuracy to 72.5%."
  ],
  "note": "The study’s development accuracy and training coverage are paired by recipe."
},
      after:"The two percentages in a frame measure different populations and should not be subtracted from each other. More selective supervision can give the larger score with fewer training questions represented."
    }
  ]
};
