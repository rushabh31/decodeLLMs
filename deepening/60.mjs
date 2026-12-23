export default {
  reading:{"title": "Self-RAG Project · Illustrated Overview and Examples", "url": "https://selfrag.github.io/", "lesson": "Follow the document branches in the overview, then compare the annotated training examples. Our ferry example marks which tokens are read as context and which tokens the generator must learn to predict."},
  sections:[
    {heading:"A retrieved timetable is input, not a training target",
      page:5,ref:"§3.2.2 · Figure 2 and Equation 2",
      text:"The invented sequence contains a request to retrieve, an inserted holiday timetable, an answer and several reflection markers. The passage remains visible when the generator learns from the answer. It is skipped as a prediction target in the generator loss.",
      figure:{
 label:'Training trace view',min:1,max:3,step:1,value:2,h:269,
 alt:'Five trace components are highlighted as serialized input, external context or prediction targets.',
 note:"The colored positions separate conditioning and trained targets in a toy trace.",
 draw(v,g){
  const names=['Retrieve','Timetable','Relevant','Six o’clock','Supported'];
  let svg=g.text(320,30,'One trace, two jobs',25);
  names.forEach((t,i)=>{
   const x=68+i*126,source=i===1,active=v===1||(v===2?source:!source);
   svg+=g.rect(x-58,65,116,55,active?(source?'#dceaff':'#e6ddff'):'#f6f5fb',8)+g.text(x,101,t,20,source?'#235cb4':'#6141c8');
   if(active)svg+=g.circle(x,148,8,v===3?'#00796e':source?'#235cb4':'#6141c8');
  });
  return svg+g.text(320,216,['All components enter the training sequence','The retriever inserts timetable text','The model predicts the answer and tags'][v-1],23);
 },
 readout(v){return ['Read the full augmented trace in order.','The timetable is available as context, but makes no direct contribution as a target token.','The generator must learn the retrieval request, critique labels and response text.'][v-1];}
},
      after:"The external retriever supplies text as an input. Masking its target tokens lets the generator learn to use the evidence without practicing a copy of the entire retrieved passage."
    },
    {heading:"Why reuse is a third retrieval decision",
      page:17,ref:"Appendix A.1 · Reflection token definitions",
      text:"A timetable retrieved for the final departure also lists ramp closing at five. Continue can reuse that passage for the ramp sentence. If a later segment discusses refunds, the timetable may be insufficient and a new retrieval call can find the fare policy.",
      figure:{
  "kind": "tokens",
  "label": "Follow retrieval decisions",
  "names": [
    "Retrieve",
    "Last boat",
    "Reuse",
    "Ramp time",
    "Refunds"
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
      4,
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
    "Retrieve the timetable for the departure claim.",
    "Reuse it to read ramp closure without a new call.",
    "Retrieve another source if the reply needs a refund detail."
  ],
  "note": "The example gives three successive information needs for one ferry query."
},
      after:"Continuing with evidence and generating an unsupported greeting are distinct from retrieving a new source. The decision depends on the needs of the current segment."
    },
    {heading:"Pass three different judgments to the decoder",
      page:4,ref:"§3.1 · Table 1 and Algorithm 1",
      text:"The request asks for the final ferry and the ramp’s closing time. A one-part reply can be fully supported, yet incomplete. A second reply can cover both parts with one wrong time. Treat source relevance, claim support and response utility as three judgments.",
      figure:{
  "kind": "tokens",
  "label": "Distinguish three judgments",
  "names": [
    "Notice",
    "On topic",
    "Supports",
    "Useful"
  ],
  "frames": [
    [
      2,
      2,
      0,
      0
    ],
    [
      2,
      2,
      2,
      1
    ],
    [
      2,
      2,
      3,
      4
    ]
  ],
  "captions": [
    "Check whether the notice concerns the ferry question.",
    "A supported departure-only continuation answers one part.",
    "A fuller candidate needs a separate check for its unsupported time."
  ],
  "note": "The sentence judgments are invented to demonstrate what each reflection decision concerns."
},
      after:"A high usefulness score cannot establish support. Decoding can use both types to weigh a short safe draft against a fuller answer that needs correction."
    },
    {heading:"Inspect threshold effects without changing the model",
      page:9,ref:"§5.2 · Figure 3c",
      text:"Toy yes probabilities are 0.75 for departure, 0.45 for access and 0.10 for a greeting. At 0.30, two calls clear the threshold. At 0.50, just the departure clears it. At 0.80, neither factual segment retrieves.",
      figure:{
  "kind": "tokens",
  "label": "Lower or raise threshold",
  "names": [
    "Last boat",
    "Ramp",
    "Greeting"
  ],
  "frames": [
    [
      2,
      2,
      0
    ],
    [
      2,
      0,
      0
    ],
    [
      0,
      0,
      0
    ]
  ],
  "captions": [
    "A 0.30 cutoff retrieves for both factual segments.",
    "A 0.50 cutoff retrieves only for departure.",
    "At 0.80 none triggers a fresh lookup."
  ],
  "note": "The invented values isolate threshold changes at fixed model probabilities."
},
      after:"If the departure lookup returned both facts, the access sentence may reuse it and still be grounded. Counting calls is distinct from counting evidence-backed sentences."
    },
    {heading:"Separate retriever ablations from critic ablations",
      page:9,ref:"§5.2 · Figure 3a",
      text:"In the 50,000-example ablation, the original setup reports 45.5 on PopQA and 32.1 exact match on ASQA. Always taking the top retrieved document gives 41.8 and 28.6. Removing the decoding support term gives 44.1 and 30.6.",
      figure:{
  "kind": "bars",
  "label": "Ablation comparisons",
  "names": [
    "PopQA acc.",
    "ASQA EM"
  ],
  "frames": [
    [
      45.5,
      32.1
    ],
    [
      41.8,
      28.6
    ],
    [
      44.1,
      30.6
    ]
  ],
  "captions": [
    "The baseline is 45.5 and 32.1.",
    "Using only the top retrieved document gives 41.8 and 28.6.",
    "Removing the support contribution gives 44.1 and 30.6."
  ],
  "note": "Frames reproduce the report’s PopQA accuracy and ASQA exact match under each named condition."
},
      after:"One condition alters which evidence can participate; the other alters how the model selects using the available evidence. Compare each change with the same earlier baseline."
    }
  ]
};
