export default {
  reading:{"title": "Learn Prompting · Understanding Prompt Structure", "url": "https://learnprompting.org/docs/basics/prompt_structure", "lesson": "Use the formal prompt diagram to identify instructions, examples and query input. Then hold our library ticket fixed while the reply parser changes how those same outputs score."},
  sections:[
    {heading:"Why the parser can change the measured winner",
      page:34,ref:"§6.1.4 · Evaluating Responses",
      text:"Two invented classifiers route four library tickets. A verbose prompt gives four correct labels with different wrappers. A short prompt gives three correct labels and one incorrect label. Try progressively accepting different output shapes with the same team’s scoring rules. The classifiers’ original text never changes. Only the answer extractor changes, exposing how an experiment can record improvements from recognizing outputs it had previously rejected.\nFollow one of the gray tickets in the verbose row as an extraction rule begins accepting it. The transition shows a previously unreadable answer becoming scoreable. No model was run again, which isolates an evaluation change from any improvement in generated text.",
      figure:{
 label:'Extraction rule',min:1,max:3,step:1,value:2,h:268,
 alt:'Four ticket results per prompt are colored correct, incorrect or unreadable as output shapes become accepted.',
 note:'Invented ticket set. The paper shows answer extraction patterns for multiple-choice outputs and treats extraction as its own design choice.',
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
      after:"Count unparseable replies explicitly. Treating them as errors answers a deployment question about strict formatting, while recovering semantically valid labels answers a different question about routing."
    },
    {heading:"One demonstration can shift several settings together",
      page:10,ref:"§2.2.1 · Figure 2.3",
      text:"A template starts with four examples, three about borrowing and one about a blocked door. Replace one borrowing example with a jammed hatch to balance the labels. The replacement also changes how similar the examples are to a new hatch ticket. If performance rises you cannot tell whether balance or similarity helped. Run the complementary case with a distant facilities example first, then vary proximity.\nFor a controlled second run, replace the jammed hatch example with another facilities record such as a loose stair rail. Both runs have two examples per label. If hatch tickets improve with the nearby example, that better isolates similarity than the first replacement did.",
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
    "Start with an imbalanced family of examples and record the original procedure.",
    "Swap examples and notice that the newly introduced one is close to the hatch query.",
    "Design a second comparison holding the class balance fixed while choosing which facilities case appears."
  ],
  "note": "The ticket examples are invented. Published techniques sometimes change multiple exemplar properties together."
},
      after:"The survey’s six few-shot choices organize this kind of diagnosis. Reordering fixed examples is another test that changes order without also swapping their content."
    },
    {heading:"What changes when instructions and examples disagree?",
      page:10,ref:"§2.2.1 · Figures 2.4–2.5",
      text:"Ask for one label from {OPEN, CLOSED} but give a demonstration that answers “The library is open.” On a new record the model may imitate the sentence shape even if it understands the underlying decision. A pure instruction prompt and a demonstration prompt provide different channels for showing the task. Put the same format in both and use output validation if only a small answer space is permitted.\nThe two label names define allowed values. The demonstration shows how those values are written. A model that follows the demonstration can produce a full sentence even though its semantic decision is sound. Alignment makes that bit of compliance easier to measure.",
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
    "The instructions request a label, while the demonstration emits a whole sentence.",
    "Replace the demonstration response with an example that uses only a legal label.",
    "Keep both cues consistent before submitting a real new record for classification."
  ],
  "note": "Output format and semantic accuracy are measurable separately."
},
      after:"The survey distinguishes learning from exemplars and following instructions in context. They can guide the same output together if their guidance agrees."
    },
    {heading:"Why prompt searches need an untouched split",
      page:16,ref:"§2.3 · Automatic Prompt Engineering",
      text:"Automatic prompt engineering generates several possible instructions, scores them and creates variations of promising ones. Suppose three toy variants route seven, eight and nine of ten development tickets correctly. If dozens of nearby variants are tested, it becomes easier to find one that fits peculiarities of those ten examples. A separate ten-ticket test can then expose the difference between selecting a prompt and estimating its generalization.\nInspect what happens as variants are created near the best-looking instruction. The experiment can end up finding a phrase that handles a few development records unusually well. Its score on those records combines general routing skill with sensitivity to the chosen sample.",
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
    "Three invented variants score seven, eight and nine on a development sample.",
    "Extra search produces a variant perfect on those ten familiar tickets.",
    "An untouched test favors the middle instruction despite the last variant’s development score."
  ],
  "note": "These numbers are hypothetical. The survey describes automatic and iterative prompt generation rather than this particular experiment."
},
      after:"Reuse labeled feedback for candidate selection only on the development set. Reporting the held-out score expresses how the chosen process worked on fresh tickets."
    },
    {heading:"When a named technique depends on its template",
      page:34,ref:"§6.1.3–6.1.5 · Figures 6.2–6.4",
      text:"The survey also compares techniques with different multiple-choice formats and prompt variations. Its study finds zero-shot chain of thought below direct zero-shot for the conditions tested, while few-shot chain of thought is strongest overall. Self-consistency improves accuracy for its zero-shot comparison but not for every setting. A format that makes answer extraction harder can interact with reasoning style even when the answer choices are unchanged.\nA template can put the question and choices on separate lines or collapse them into one string. The same technique label covers both. Keep the question wording, output interpretation and decoding setup visible when using the survey results to design a comparison.",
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
    "Keep the question and answer options fixed before changing a prompting method.",
    "Change the reasoning instruction while documenting the template around the choices.",
    "Apply a declared extractor to determine whether the model supplied a usable answer."
  ],
  "note": "A qualitative summary of the survey’s small benchmark. No cross-model ranking of methods is implied."
},
      after:"The point is to report the exact prompt, model and scoring rule. A technique name alone leaves the reader unable to reconstruct the comparison."
    }
  ]
};
