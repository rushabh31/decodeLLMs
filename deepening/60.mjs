export default {
  reading:{"title": "Self-RAG Project · Illustrated Overview and Examples", "url": "https://selfrag.github.io/", "lesson": "Follow the document branches in the overview, then compare the annotated training examples. Our ferry example marks which tokens are read as context and which tokens the generator must learn to predict."},
  sections:[
    {heading:"A retrieved timetable is input, not a training target",
      page:5,ref:"§3.2.2 · Figure 2 and Equation 2",
      text:"A training trace can contain a request to retrieve, an inserted holiday timetable, a relevance tag, a generated answer and a support tag. The generator can attend to the timetable as context. The loss masks out the retrieved passage, so it learns the decision and answer sequence without being asked to reproduce the passage verbatim. Step through one invented trace and mark which positions belong to which source.\nMasking a passage for the loss leaves it present for the generator to read. The model is trained to use the inserted evidence to predict the answer and its markers. It is not directly graded on guessing the text that the external search component will insert.",
      figure:{
 label:'Training trace view',min:1,max:3,step:1,value:2,h:269,
 alt:'Five trace components are highlighted as serialized input, external context or prediction targets.',
 note:'Toy grouped tokens. Purple marks model-predicted fields, blue marks the inserted passage, and green dot markers show graded targets in the last view.',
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
      after:"Figure 2 contrasts requests that need retrieval with ones that do not. For retrieved responses, this masking choice makes the supervision reflect how an external search system supplies evidence at inference."
    },
    {heading:"Why reuse is a third retrieval decision",
      page:17,ref:"Appendix A.1 · Reflection token definitions",
      text:"A holiday timetable states “last boat at six” and “ramp closes at five.” The model retrieves for its first factual sentence, then already has the material it needs for the next one. The Continue decision can reuse previously retrieved evidence. If the reply then turns to ticket refunds and the timetable lacks that information, a new Yes decision could look up another source.\nOn the second sentence the source is already available, so continuing with it preserves the connection to an earlier search. Compare this decision with writing a greeting. The greeting does not need evidence, whereas the ramp sentence needs evidence it already has.",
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
    "Retrieve the notice and answer the first question about the last departure.",
    "Reuse the same notice to give the ramp closure without another lookup.",
    "The refund topic needs another source if the current notice does not address it."
  ],
  "note": "The invented timetable holds two facts. Continue uses old evidence, not a new set of results."
},
      after:"Reuse avoids a redundant search without leaving the next segment unsupported. No retrieval because a segment needs no external evidence is also represented, with a distinct label."
    },
    {heading:"Pass three different judgments to the decoder",
      page:4,ref:"§3.1 · Table 1 and Algorithm 1",
      text:"The question asks for both the last ferry and the ramp closure. One candidate writes only the last departure accurately. Another gives both times but one disagrees with the retrieved notice. The first can be partially useful despite full support for what it said. The second can appear to meet more of the request even while support is incomplete. The relevance tag separately judges whether the notice is pertinent.\nA fully supported sentence about the departure can leave the ramp question unanswered. A fuller draft can be more useful at first reading yet contain a departure or ramp time that cannot be traced to the notice. The separate judgments give the selector a way to expose that trade-off.",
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
    "The retrieved holiday notice is relevant to the two requested facts.",
    "One sentence correctly gives the last boat, although the reply is incomplete.",
    "A fuller sentence can look useful while adding a detail that the notice contradicts."
  ],
  "note": "Markers illustrate independent categories, not fixed numeric ratings assigned by the original paper."
},
      after:"Table 1 assigns the tokens different inputs and output categories. A support-oriented deployment can set stronger weights for grounded claims without claiming that relevance means entailment."
    },
    {heading:"Inspect threshold effects without changing the model",
      page:9,ref:"§5.2 · Figure 3c",
      text:"In a toy run, three normalized yes probabilities are 0.75 for the last service, 0.45 for ramp access and 0.10 for a greeting. At threshold 0.50 one segment triggers a search. At 0.30 two segments trigger it. At 0.80 none do. The threshold changes retrieval frequency without retraining the generator. It can change task quality if missed lookups remove necessary context or weak passages add distraction.\nAt the middle threshold the departure still gets searched, while the ramp segment falls below the cutoff. If they are supplied by the same notice, the ramp detail may still be recoverable through reuse. What matters is evidence available to that segment after the decision.",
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
      1
    ]
  ],
  "captions": [
    "A threshold of 0.30 retrieves for two segments in the illustrative trace.",
    "Raise it to 0.50 and only the highest-probability factual segment retrieves.",
    "At 0.80 none of the illustrative segments satisfies the retrieval test."
  ],
  "note": "All probabilities are invented. Green indicates a retrieval call for that segment."
},
      after:"Figure 3c compares retrieval frequency with normalized accuracy for PubHealth and PopQA. The effect of a given threshold depends on the mix of questions and the usefulness of retrieved evidence."
    },
    {heading:"Separate retriever ablations from critic ablations",
      page:9,ref:"§5.2 · Figure 3a",
      text:"The 50,000-example ablation gives original Self-RAG 45.5 PopQA accuracy and 32.1 ASQA exact match. For always taking the top retrieved document at test time, the entries are 41.8 and 28.6. Removing the support contribution from decoding gives 44.1 and 30.6. These two changes affect different stages. One decides what evidence reaches the model, while the other changes how candidate text is scored.\nAn ablation changes one part of the procedure so its contribution can be examined. Restricting retrieval changes which evidence is available. Omitting the support score changes how a candidate is chosen from the evidence available to it. Compare each with its common baseline before combining their effects.",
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
    "Start with the 50,000-example Self-RAG ablation checkpoint and its full inference procedure.",
    "Always retrieving just the first passage lowers both scores in this comparison.",
    "Removing the support term also lowers both, with a smaller observed change."
  ],
  "note": "Figure 3a values. The columns use different task metrics, so compare the progression within each column."
},
      after:"ASQA is evaluated on a subset of 150 examples in this ablation. The larger main-results table uses a different setup, so its exact numbers should not replace these controls."
    }
  ]
};
