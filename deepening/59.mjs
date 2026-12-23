export default {
  reading:{"title": "LangChain · Evaluating RAG Pipelines with Ragas and LangSmith", "url": "https://blog.langchain.com/evaluating-rag-pipelines-with-ragas-langsmith/", "lesson": "Look at the evaluation-run screenshots and track which input, answer and retrieved context are inspected. Our figures show how the original Ragas metrics can give different diagnoses for the same row."},
  sections:[
    {heading:"How splitting an answer changes the score denominator",
      page:3,ref:"§3 · Faithfulness",
      text:"The answer includes time, ramp location and free parking. The note supports the first two. Record 2 ÷ 3 with three standalone claims. Bundle the ramp location with parking and the second item may fail the full support check, giving one supported item out of two.",
      figure:{
 label:'Statement split',min:1,max:3,step:1,value:2,h:268,
 alt:'Different groupings of the same answer produce three, two or one verification items and different support fractions.',
 note:"The example uses one invented notice and several segmentations of identical reply text.",
 draw(v,g){
  const parts=[['Hours','Ramp','Parking'],['Hours','Ramp + parking'],['All three claims']][v-1],yes=[2,1,0][v-1];
  let svg=g.text(320,28,'The answer and source stay fixed',25);
  parts.forEach((t,i)=>{
   const x=117+i*203,c=i<yes?'#00796e':'#ba3863';
   svg+=g.tag(x,105,t,i<yes?'#c8f2e6':'#ffdeeb',c,189,51,21)+g.text(x,153,i<yes?'Supported':'Unsupported',21,c);
  });
  return svg+g.rect(128,174,384,57,'#e6ddff',9)+g.text(320,210,yes+' of '+parts.length+' statements',24,'#6141c8');
 },
 readout(v){return ['Separate claims give 2 of 3 supported, about 0.67.','Bundling ramp with parking gives 1 of 2 supported, or 0.50.','Bundling everything gives no fully supported statement, or 0.00.'][v-1];}
},
      after:"Both numerator and denominator can change when claim segmentation changes. Inspect the list of extracted claims before comparing faithfulness across evaluators."
    },
    {heading:"A relevant but incorrect answer can still score highly",
      page:3,ref:"§3 · Answer Relevance",
      text:"The answer “ramp opens at ten” generates a well-matched opening-hours question but contradicts a note giving nine. The river reply matches poorly while its claim can be supported. Replace the opening time in the note with ten and change the support verdict without changing the reconstructed question.",
      figure:{
  "kind": "grid",
  "label": "Score two qualities",
  "names": [
    "At ten",
    "By the river"
  ],
  "frames": [
    [
      [
        0.95,
        0.2
      ],
      [
        null,
        null
      ]
    ],
    [
      [
        0.95,
        0.2
      ],
      [
        0,
        1
      ]
    ],
    [
      [
        0.95,
        0.2
      ],
      [
        1,
        1
      ]
    ]
  ],
  "captions": [
    "The incorrect time is still on topic.",
    "Against a nine-o’clock note only the river claim is supported.",
    "Change the note to ten and both claims are supported by their contexts."
  ],
  "note": "The similarity estimates and binary support labels are invented.",
  "rows": [
    "Relevance",
    "Faithful"
  ]
},
      after:"Relevance and entailment compare different pairs of objects. The same high relevance can accompany two support outcomes."
    },
    {heading:"What if the source retrieved too little?",
      page:4,ref:"§3 · Context Relevance",
      text:"Ask for opening time and door location. One useful sentence covering time gives 100% focus and 50% question coverage. Add the door plus a book sale and focus falls to 66.67%, while both requested facts are available. Drop the book sale to restore full focus while keeping both requested facts available.",
      figure:{
  "kind": "bars",
  "label": "Focus vs coverage",
  "names": [
    "Focus",
    "Coverage"
  ],
  "frames": [
    [
      100,
      50
    ],
    [
      66.67,
      100
    ],
    [
      100,
      100
    ]
  ],
  "captions": [
    "One relevant line answers half the question.",
    "Two relevant lines out of three cover both requested facts.",
    "Removing the unrelated line makes the context complete and fully focused."
  ],
  "note": "The two scores are toy content ratios, not a second coverage metric proposed by Ragas."
},
      after:"If you discard documents solely because they add irrelevant sentences, you can remove a fact required to answer the second half. Inspect the useful content within each context."
    },
    {heading:"Use three comparisons to build the benchmark",
      page:4,ref:"§4 · WikiEval",
      text:"WikiEval starts with 50 recent Wikipedia pages and questions answerable from their introductions. Compare the grounded answer with one created without the source, an incomplete reply, or a context augmented by backlink material depending on the dimension.",
      figure:{
  "kind": "tokens",
  "label": "Build a contrast",
  "names": [
    "Page intro",
    "No context",
    "Incomplete",
    "Extra text"
  ],
  "frames": [
    [
      2,
      1,
      0,
      0
    ],
    [
      2,
      0,
      1,
      0
    ],
    [
      2,
      0,
      0,
      1
    ]
  ],
  "captions": [
    "Compare with an answer written without the article for faithfulness.",
    "Make one reply incomplete for answer relevance.",
    "Append distracting passages to test context relevance."
  ],
  "note": "The token states show which object each contrast changes."
},
      after:"Those choices make the relevant error easier for human raters to identify. The resulting pairwise comparison has a controlled structure unlike a completely open assistant evaluation."
    },
    {heading:"Read pairwise accuracy as agreement, not a fact score",
      page:5,ref:"§5 · Table 1",
      text:"Table 1 gives Ragas/GPT Score/GPT Ranking agreement of 0.95/0.72/0.54 on faithfulness, 0.78/0.52/0.40 on answer relevance and 0.70/0.63/0.52 on context relevance.",
      figure:{
  "kind": "bars",
  "label": "Pairwise human agreement",
  "names": [
    "Ragas",
    "GPT Score",
    "GPT Ranking"
  ],
  "frames": [
    [
      0.95,
      0.72,
      0.54
    ],
    [
      0.78,
      0.52,
      0.4
    ],
    [
      0.7,
      0.63,
      0.52
    ]
  ],
  "captions": [
    "Faithfulness agreement is 0.95, 0.72 and 0.54.",
    "Answer relevance agreement is 0.78, 0.52 and 0.40.",
    "Context relevance agreement is 0.70, 0.63 and 0.52."
  ],
  "note": "Each frame presents the three reported agreement rates for one dimension."
},
      after:"These rates count whether each metric picks the same member of a pair as humans. They leave open the reliability of an absolute score on a new single answer."
    }
  ]
};
