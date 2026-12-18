export default {
  reading:{"title": "Learn Prompting · Chain-of-Thought Prompting (method overview)", "url": "https://learnprompting.org/docs/intermediate/chain_of_thought", "lesson": "Look at the side-by-side examples where one answer includes intermediate reasoning and the other omits it. STaR uses the worked output as training material after checking its final answer."},
  sections:[
    {heading:"How many accepted explanations can be guesses?",
      page:7,ref:"§4.4 · Natural language reasoning and Table 1",
      text:"Imagine 100 multiple-choice attempts. Thirty have reliable reasoning and all thirty reach the correct answer. The other seventy guess uniformly across five options, so about fourteen reach that same finish by chance. Vary the guessers’ correctness probability to represent an easier or harder way to eliminate options. STaR’s answer-key filter accepts successful guesses alongside sound traces.\nAt 20 percent guess accuracy, fourteen of the seventy guessing attempts pass. Add thirty sound solutions and the accepted pile contains forty-four examples. Thirty of those forty-four, about 68 percent, are sound under the example’s assumptions. Filtering improves the pool without making it clean.",
      figure:{
 label:'Guess accuracy (%)',min:0,max:40,step:5,value:20,h:250,
 alt:'A fixed column of accepted sound traces and a growing column of lucky correct guesses feed an answer filter.',
 note:'Expected counts for an invented 100-attempt batch. The true proportion of sound explanations is not measured by an answer key.',
 draw(v,g){
  const good=30,lucky=.7*v;
  return g.text(320,30,'Why the passing set can contain bad reasoning',23)
   +g.text(171,83,'Sound traces',22,'#235cb4',600,'end')+g.rect(186,55,good*9,40,'#235cb4',6)+g.text(482,83,'30',22)
   +g.text(171,142,'Lucky guesses',22,'#ba3863',600,'end')+g.rect(186,114,lucky*9,40,'#ba3863',6)+g.text(482,142,lucky.toFixed(1),22)
   +g.rect(50,183,540,50,'#e6ddff',8)+g.text(320,216,'Estimated sound share: '+(100*good/(good+lucky)).toFixed(1)+'%',24,'#6141c8');
 },
 readout(v){const q=.7*v;return 'At '+v+'% guess accuracy, expect '+q.toFixed(1)+' guesses to pass. About '+(100*30/(30+q)).toFixed(1)+'% of the accepted examples contain sound reasoning.';}
},
      after:"The paper flags this weakness in CommonsenseQA. More examples can make a stronger training set, but it matters how many surviving rationales contain useful intermediate steps."
    },
    {heading:"Discover which example families enter the next round",
      page:4,ref:"§3.3 · Algorithm 1",
      text:"Suppose a training batch has seven simple addition problems and three with a carry across two columns. The latest model gets six simple problems right and misses every hard one. Without hints, its training pool contains examples only of the easy type. If rationalization repairs two of the three hard cases, both join the final pool in the same input format as the other six.\nThe right-hand bar tracks the difficult group. It can remain empty for the first unhinted pass even though questions of that type exist in the original dataset. A repair changes what the model practices, not merely how many rows of a familiar exercise it sees.",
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
    "Only the unhinted easy examples pass the initial sweep in this toy.",
    "A successful hinted repair contributes the first difficult example.",
    "Another repair contributes a second difficult example to the combined dataset."
  ],
  "note": "The hint is an input for rationale generation. In the target used for fine-tuning the input is the unhinted question."
},
      after:"The rationalized set only takes successful repairs for failures in the unhinted pass. Keeping those classes of examples separate makes the training distribution change observable."
    },
    {heading:"Which model generates examples and which gets trained?",
      page:3,ref:"§3.1 · Rationale Generation Bootstrapping",
      text:"Start from M₀. It generates the first selected set, which you use to fine-tune a copy of M₀ into M₁. Next M₁ generates a new selected dataset. Fine-tune another copy of M₀ to produce M₂. The carried information is the new demonstrations created by the latest model. The fine-tuning weights themselves always start from the base checkpoint in this algorithm.\nM₁ serves as a teacher for the next round and M₀ supplies the weights that get copied before its next student trains. Following these roles separately helps explain how the training loop can improve without accumulating each round of optimizer updates on the same checkpoint.",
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
    "The original base generates the initial selected rationale dataset.",
    "The first fine-tuned model supplies better candidates for the next dataset.",
    "Return to the base checkpoint and use the latest dataset to train the next model."
  ],
  "note": "The two loops have different jobs. Current weights generate data, while original weights initialize fine-tuning."
},
      after:"The authors use resetting to help avoid overfitting. A continuously fine-tuned variant can retain changes from poor early supervision and would be a different training recipe."
    },
    {heading:"When one extra digit blocks the curriculum",
      page:6,ref:"§4.3 · Figure 4",
      text:"Add 99 + 47. After 9 + 7 = 16, the next column must handle 9 + 4 + 1 = 14, producing another carry. A model that reliably handles the first column but fails the second can get every long example wrong. The unhinted dataset would omit that class. A hint of 146 can help it reconstruct both carries and produce a candidate to check.\nThe first carry marks a ten added to the next column. Calculating 9 + 4 alone gives 13, which would write the wrong tens digit. The observed answer 146 supplies a clue that the missing extra one should have affected that column.",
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
    "Add the ones and send a carry into the tens column.",
    "Include the carry before adding nine and four in the tens column.",
    "Send another carry to the hundreds and read the completed answer to check it."
  ],
  "note": "Longer problems can combine familiar operations into a state the current model cannot yet finish reliably."
},
      after:"Figure 4 shows different accuracy trajectories depending on digit length and whether rationalization is included. The digit sequence here is invented."
    },
    {heading:"The test measures accuracy and data coverage separately",
      page:7,ref:"§4.4 · Table 1",
      text:"On CommonsenseQA the version without rationalization reaches 68.8 percent development accuracy, with rationales covering 69.7 percent of the training dataset. The final variant with rationalization reaches 72.5 percent, with 86.7 percent total coverage. Its 86.7 consists of 78.2 percent unhinted accepted examples and another 8.5 percent rationalized examples. These proportions describe different trained variants and their resulting datasets.\nRead the rows horizontally. Direct training used the correct final answers available for all examples. A STaR row uses only the problems with surviving explanations, which can be fewer in number. Its gain says that those chosen traces changed the useful training supervision.",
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
    "Direct fine-tuning uses all training answers and scores 60.0 percent on development questions.",
    "The rationale-only STaR variant uses 69.7 percent of examples and scores 68.8 percent.",
    "The final version with repairs uses 86.7 percent of examples and scores 72.5 percent."
  ],
  "note": "Values reported in Table 1. Coverage counts accepted training questions while accuracy grades development predictions."
},
      after:"The difference is not an isolated comparison of adding 8.5 percentage points of hinted records to the first model unchanged. The training and generation feedback loops evolve across rounds."
    }
  ]
};
