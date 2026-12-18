export default {
  reading:{"title": "LangChain · Evaluating RAG Pipelines with Ragas and LangSmith", "url": "https://blog.langchain.com/evaluating-rag-pipelines-with-ragas-langsmith/", "lesson": "Look at the evaluation-run screenshots and track which input, answer and retrieved context are inspected. Our figures show how the original Ragas metrics can give different diagnoses for the same row."},
  sections:[
    {heading:"How splitting an answer changes the score denominator",
      page:3,ref:"§3 · Faithfulness",
      text:"A library notice confirms weekday opening at nine and a ramp at the east door, but says nothing about free parking. An answer mentions all three. If a judge splits it into 3 statements and verifies 2, its score is 2/3. If it bundles the ramp and parking together, that bundle lacks full support. Explore three possible segmentations of the same evidence and answer.\nWith a bundled statement, one unsupported clause can render the whole item unsupported even when the other clause is sound. The example changes the denominator along with the support count. Inspect claim extraction before comparing the numbers across evaluators.",
      figure:{
 label:'Statement split',min:1,max:3,step:1,value:2,h:268,
 alt:'Different groupings of the same answer produce three, two or one verification items and different support fractions.',
 note:'Toy verifier checks each complete statement and treats an unsupported part as a failure for a combined item.',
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
      after:"Ragas prompts a model to extract focused claims before checking them. Consistent granularity is part of the measurement because changing that partition changes what counts as a verified item."
    },
    {heading:"A relevant but incorrect answer can still score highly",
      page:3,ref:"§3 · Answer Relevance",
      text:"Compare “The ramp opens at ten” with “The building overlooks the river.” From the first, a model can reconstruct “When does the ramp open?” and give a high embedding match to the original question, even though the notice says nine. From the second, a model tends to reconstruct a location question. It checks a different aspect of the response from entailment against retrieved words.\nThe question and answer can be on exactly the same topic even when the time is false. Compare the score as the source changes from nine to ten. Relevance is held fixed because the text of the question and answer never changed.",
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
    "The wrong opening time still answers the right kind of question.",
    "Under a note that says nine and also mentions the river, only the location is supported.",
    "Change the note to say ten and faithfulness for that claim rises while topicality is fixed."
  ],
  "note": "The toy scores separate original-question overlap from evidence support. These numbers are illustrative.",
  "rows": [
    "Relevance",
    "Faithful"
  ]
},
      after:"The original answer relevance metric does not require knowledge of the correct time. Faithfulness and an external factual check have to be interpreted beside it."
    },
    {heading:"What if the source retrieved too little?",
      page:4,ref:"§3 · Context Relevance",
      text:"Ask “When does the ramp open, and which door has it?” In one run the context includes a single line with opening hours. All retrieved sentences are relevant, giving context relevance one if selected correctly. In a second run add the door location and one line about a book sale. Focus falls to two-thirds, but the available evidence can now answer both parts.\nThe first context is clean and incomplete. The second is noisier but gives the answer model everything it needs. Those two states tell a search engineer to examine coverage separately from focus before dropping the context with the lower relevance estimate.",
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
    "One useful sentence covers only half of the two required details.",
    "Two useful sentences and one distractor answer both parts with lower focus.",
    "Remove the distractor to keep full coverage while restoring perfect focus."
  ],
  "note": "Invented percentages. “Parts covered” is a teaching diagnostic, separate from the paper's context relevance score."
},
      after:"Context relevance reports focus rather than coverage. A separate completeness or recall check is needed to find an omitted useful fact."
    },
    {heading:"Use three comparisons to build the benchmark",
      page:4,ref:"§4 · WikiEval",
      text:"The authors start with 50 recent Wikipedia pages, ask ChatGPT to form answerable questions from their introductions, and obtain an answer grounded in that context. Faithfulness pairs compare with an answer produced without the context. Answer relevance pairs use an intentionally incomplete reply. Context relevance pairs add sentences from pages linking back to the chosen article. Annotators then pick the better member of each pair.\nFor a faithful contrast, producing the second reply without the article can reveal whether a plausible unsupported detail is raised. For a distraction contrast, changing the article excerpts while keeping the query is more direct. Each pair tries to alter one part of the information flow.",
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
    "For faithfulness, compare against text that lacked access to the supplied evidence.",
    "For answer relevance, create a rival response with one requested piece missing.",
    "For context relevance, append related but distracting sentences and ask which context is more focused."
  ],
  "note": "The dataset begins with the same kind of source page. The comparison material changes by evaluation dimension."
},
      after:"This construction controls the type of degradation. Deployed pipeline failures may combine stale context, missing facts and unfaithful generation in the same response."
    },
    {heading:"Read pairwise accuracy as agreement, not a fact score",
      page:5,ref:"§5 · Table 1",
      text:"The table compares Ragas with GPT Score and GPT Ranking. Agreement on faithfulness is 0.95, 0.72 and 0.54. On context relevance it is 0.70, 0.63 and 0.52. Each number counts how often a metric picked the same preferred item as human annotators. It does not mean the metric scores every individual answer at a calibrated probability of truth.\nHigher pairwise agreement is evidence that the evaluator can recognize the preferred alternative in that setting. It does not say the score always gives the correct number of fully supported claims. A close pair can be difficult even for annotators, and there may be no strong preference in a new example.",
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
    "Faithfulness pairs have the highest measured agreement for Ragas.",
    "Answer relevance exposes narrower differences between subtly incomplete responses.",
    "Context relevance has the lowest agreement of the three Ragas dimensions."
  ],
  "note": "Table 1 values are proportions of pairwise choices that agree with annotators."
},
      after:"Disagreement tells you where to look for evaluator errors, including long contexts where sentence extraction is hard. The judge itself is part of what the study measures."
    }
  ]
};
