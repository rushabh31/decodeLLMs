export default {
  reading:{"title": "Learn Prompting · Understanding Prompt Structure", "url": "https://learnprompting.org/docs/basics/prompt_structure", "lesson": "Use the formal prompt diagram to identify instructions, examples and query input. Then hold our library ticket fixed while the reply parser changes how those same outputs score."},
  sections:[
    {heading:"Why the parser can change the measured winner",
      page:34,ref:"§6.1.4 · Evaluating Responses",
      text:"Two toy prompts each answer four tickets. A verbose one names all the right departments in several forms. A terse one supplies three correct labels and one wrong label. Relax the extractor to accept a label sentence and standardized synonyms. Compare the scores without generating again.",
      figure:{
 label:'Extraction rule',min:1,max:3,step:1,value:2,h:268,
 alt:'Four ticket results per prompt are colored correct, incorrect or unreadable as output shapes become accepted.',
 note:"The ticket set is invented and the extractor is the only changed part.",
 draw(v,g){
  const groups=[[1,v>=2?1:0,v>=3?1:0,v>=3?1:0],[1,1,1,2]];
  let svg=g.text(320,29,'Identical replies, different extracted scores',24);
  groups.forEach((r,i)=>{
   const y=70+i*84;
   svg+=g.text(174,y+25,i?'Short':'Verbose',22,'#235cb4',600,'end');
   r.forEach((s,j)=>{const x=195+j*100;svg+=g.rect(x,y,79,41,['#f6f5fb','#c8f2e6','#ffdeeb'][s],7)+g.text(x+39,y+28,['Skip','Right','Wrong'][s],21,['#61667a','#00796e','#ba3863'][s]);});
  });
  return svg+g.text(320,251,['Exact field only','Also accept a label sentence','Also allow standardized synonyms'][v-1],23);
 },
 readout(v){return ['Exact field: verbose gets 1 of 4, short gets 3 of 4.','Label sentences accepted: verbose gets 2 of 4, short gets 3 of 4.','Synonyms normalized: verbose gets 4 of 4, short stays at 3 of 4.'][v-1];}
},
      after:"Strict format compliance and semantic routing accuracy are different checks. Count the previously unparseable replies so the format change is visible."
    },
    {heading:"One demonstration can shift several settings together",
      page:10,ref:"§2.2.1 · Figure 2.3",
      text:"Replacing one of two Borrowing demonstrations among the three examples with a jammed Facilities hatch changes class balance and similarity to the query. If classification improves, both are candidates for the explanation. Then run balanced prompts that vary only whether the Facilities demonstration is a hatch or a stair rail.",
      figure:{
  "kind": "tokens",
  "label": "Control label and similarity",
  "names": [
    "Late fee",
    "Lost card",
    "Door bolt",
    "Hatch jam"
  ],
  "frames": [
    [
      1,
      1,
      2,
      0
    ],
    [
      1,
      0,
      2,
      2
    ],
    [
      1,
      1,
      2,
      2
    ]
  ],
  "captions": [
    "Begin with a skewed example set.",
    "Replace an example with a close hatch case.",
    "Hold two examples per class while varying which Facilities case appears."
  ],
  "note": "The diagram stages illustrate multiple few-shot design choices identified by the survey."
},
      after:"The second comparison isolates topical proximity better. Reordering the same examples would test another property without changing their labels or content."
    },
    {heading:"What changes when instructions and examples disagree?",
      page:10,ref:"§2.2.1 · Figures 2.4–2.5",
      text:"Ask for one of OPEN and CLOSED while a demonstration replies “the library is open.” A new answer with the same sentence form can be semantically correct and fail the requested shape. Make the demonstration itself output OPEN to align the two kinds of guidance.",
      figure:{
  "kind": "tokens",
  "label": "Align output cues",
  "names": [
    "Two labels",
    "Sentence",
    "Label only",
    "New input"
  ],
  "frames": [
    [
      1,
      1,
      0,
      0
    ],
    [
      2,
      3,
      1,
      0
    ],
    [
      2,
      0,
      2,
      4
    ]
  ],
  "captions": [
    "The instruction names the allowable labels.",
    "The example shows a competing full-sentence format.",
    "An aligned example demonstrates the requested label alone."
  ],
  "note": "The toy labels illustrate consistency between instructions and demonstrations."
},
      after:"A disagreement can be hard to diagnose when semantic and format mistakes share one metric. Test them independently with the allowed answer set and output form spelled out."
    },
    {heading:"Why prompt searches need an untouched split",
      page:16,ref:"§2.4 · Automatic Prompt Engineering",
      text:"Try prompt variants that score 7, 8 and 9 on ten development tickets. Repeatedly mutating the current leader can fit peculiarities of that same ten-record set. Keep another ten tickets out of every selection step.",
      figure:{
  "kind": "bars",
  "label": "Select and test prompts",
  "names": [
    "Plain ask",
    "Dept words",
    "With format"
  ],
  "frames": [
    [
      7,
      8,
      9
    ],
    [
      7,
      8,
      10
    ],
    [
      6,
      8,
      7
    ]
  ],
  "captions": [
    "Compare candidate instructions on the development set.",
    "Select the most promising template using those records.",
    "Measure it on tickets untouched by selection."
  ],
  "note": "The scores are invented to distinguish prompt search from held-out measurement."
},
      after:"Use the test scores to estimate how the chosen prompt works on fresh reports. Continue searching only with the development feedback."
    },
    {heading:"When a named technique depends on its template",
      page:34,ref:"§6.1.3–6.1.5 · Figures 6.2–6.4",
      text:"In the survey’s experiment, direct zero-shot outperforms its zero-shot reasoning variant, while few-shot reasoning does best overall under the tested setup. Self-consistency improves the zero-shot comparison but the effect is not uniform. A different multiple-choice template or extractor can change what each method returns.",
      figure:{
  "kind": "tokens",
  "label": "Benchmark ingredients",
  "names": [
    "Question",
    "Options",
    "Reasoning",
    "Extractor"
  ],
  "frames": [
    [
      1,
      1,
      0,
      0
    ],
    [
      1,
      4,
      1,
      0
    ],
    [
      2,
      2,
      2,
      4
    ]
  ],
  "captions": [
    "Begin with a single prompt format.",
    "Compare direct and reasoning variants under fixed scoring.",
    "Track which setting changes when adding examples or voting."
  ],
  "note": "The frames illustrate controlled comparisons rather than predicting performance on the library tickets."
},
      after:"A technique’s name says little about the actual example order, question formatting or answer cue. Include those choices when reproducing the result."
    }
  ]
};
