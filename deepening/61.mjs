export default {
  reading:{"title": "SelfCheckGPT · Illustrated Consistency Prompt (method tutorial)", "url": "https://github.com/potsawee/selfcheckgpt", "lesson": "In the worked prompt, compare a candidate sentence with another sample used as context. Our exercises distinguish finding contradictions among samples from collecting external support for factual coverage."},
  sections:[
    {heading:"Why a fact score can penalize a perfect but thin answer",
      page:1,ref:"Retrieval-Augmented Evaluation · SAFE and F₁@K",
      text:"An invented archive biography has four supported claims and one unsupported claim, so its precision is 0.8. SAFE also compares the number of supported facts with a target K. Set K to four and the coverage term is one. Set K to eight and four supported facts give only 0.5. The harmonic mean combines the two terms. Move K to see how a fuller target can lower the score.\nThe coverage term is capped at one when the supported count meets or exceeds the target. With four supported facts and a target of eight it falls to one-half. The harmonic mean declines because it gives the smaller of precision and coverage substantial influence.",
      figure:{
 label:'Supported fact target',min:2,max:8,step:1,value:5,h:275,
 alt:'Precision stays at 0.8 while the target coverage bar and harmonic mean shrink when the requested count rises.',
 note:'Invented fixed response. K appears only in the coverage denominator, which is clipped at one.',
 draw(v,g){
  const r=Math.min(4/v,1),score=1.6*r/(.8+r);
  let svg=g.text(320,28,'Four supported claims out of five',25);
  [[.8,'Precision','#235cb4'],[r,'Coverage','#00796e'],[score,'F₁@K','#6141c8']].forEach(([val,t,c],i)=>{
   const y=55+i*56;
   svg+=g.text(169,y+27,t,23,c,600,'end')+g.rect(184,y,347,37,'#f6f5fb',7)+g.rect(184,y,347*val,37,c,7)+g.text(559,y+27,val.toFixed(2),23,c);
  });
  return svg+g.line(215,228,425,228,'#a09aaf',2)+g.circle(215+(v-2)*35,228,8,'#6141c8','white',2)
   +g.text(320,260,'Target K = '+v+' supported facts',23);
 },
 readout(v){const r=Math.min(4/v,1);return 'K '+v+' leaves precision at 0.80, gives coverage '+r.toFixed(2)+' and F₁@K '+(1.6*r/(.8+r)).toFixed(3)+'.';}
},
      after:"K is a target for supported information, not a count of every fact that might exist about the archive. The survey presents it as a way to compare long factual answers without rewarding brevity alone."
    },
    {heading:"Separate fact verification from the original draft",
      page:1,ref:"Chain of Actions · Chain-of-Verification",
      text:"A draft invents 1910. A joint verification prompt that keeps the original sentence in view may repeat that year. The factored CoVe variant first writes a clean verification question, such as “In which year did the town archive open?”, then answers that question separately. A later pass compares the independent answer with the draft and revises if they disagree.\nWhen the draft remains in context, the verifier can copy its mistaken year as if it were given evidence. Separating the question avoids showing that number to the second generation. Without new evidence, however, agreement between two passes still cannot establish the date.",
      figure:{
  "kind": "tokens",
  "label": "Break the draft’s influence",
  "names": [
    "Draft 1910",
    "Ask year",
    "Fresh reply",
    "Compare"
  ],
  "frames": [
    [
      1,
      1,
      0,
      0
    ],
    [
      0,
      2,
      4,
      0
    ],
    [
      3,
      2,
      2,
      4
    ]
  ],
  "captions": [
    "Read the draft and generate a short question about the opening year.",
    "Answer that question separately with the old assertion absent from this toy prompt.",
    "Cross-check the independently obtained answer and update conflicting claims in the final response."
  ],
  "note": "The survey describes joint, two-step, factored and revise variants of the method."
},
      after:"Factoring removes one source of anchoring. The independent response is still a model output, so the method can repeat a common misconception unless it checks a trustworthy source."
    },
    {heading:"What calibrated confidence would look like",
      page:1,ref:"Calibration of Unknown Knowledge",
      text:"Suppose ten invented date questions all receive 80 percent confidence. If eight answers are correct, that bin is calibrated on the sample. If only five are correct, the predicted confidence exceeds accuracy by thirty percentage points. Repeating this comparison across confidence bands gives a calibration curve. The survey discusses verbal confidence, estimates from logits and judging a separate true-or-false token.\nAccuracy counts which dates are correct. Calibration asks whether answers marked with a certain confidence are right about that often over a group. Estimating the second quantity from only ten examples makes it easy to confuse random variation with a reliable gap.",
      figure:{
  "kind": "bars",
  "label": "Confidence versus accuracy",
  "names": [
    "Stated",
    "Observed"
  ],
  "frames": [
    [
      80,
      80
    ],
    [
      80,
      50
    ],
    [
      50,
      50
    ]
  ],
  "captions": [
    "Eight correct answers at stated 80 percent confidence match the group’s stated probability.",
    "Five correct answers at the same confidence indicate overconfidence in this sample.",
    "Lowering confidence to 50 percent would fix this sample’s calibration while leaving its accuracy unchanged."
  ],
  "note": "Invented groups of ten questions. Real reliability estimates need enough samples per confidence bucket."
},
      after:"Calibration is different from accuracy. A model can answer only half the questions correctly yet be well calibrated at 50 percent. It can also be accurate overall while being overconfident specifically on rare entities."
    },
    {heading:"Check whether an edit preserves what was already good",
      page:1,ref:"RAG → Edits and Attribution · RARR",
      text:"An archive draft makes three claims about a year, building and founder. Search uncovers evidence against the year, supplies support for the building, and says nothing about the founder. One editor changes the year and qualifies the last claim. Another deletes every detail except the building. Both can improve the fraction of supported text, but the second preserves less useful information.\nTrace each original claim to a separate decision. The station description stays when the source confirms it. The date changes when the record contradicts it. The founder’s name may need qualification if nothing confirms it. This preserves value while aligning the details with what was found.",
      figure:{
  "kind": "tokens",
  "label": "Preserve useful facts",
  "names": [
    "Year 1910",
    "Station",
    "Founder",
    "Year 1920"
  ],
  "frames": [
    [
      1,
      2,
      1,
      0
    ],
    [
      3,
      2,
      1,
      2
    ],
    [
      3,
      2,
      4,
      2
    ]
  ],
  "captions": [
    "Identify which parts need external evidence rather than replacing a whole paragraph at once.",
    "Revise the conflicting year and retain the building detail that the source confirms.",
    "Mark the unresolved founder claim for further evidence or qualify it in the rewrite."
  ],
  "note": "The year and evidence states are invented. Preservation measures help expose over-deletion."
},
      after:"RARR reports attribution and preservation together. An evidence-backed revision should be assessed for the fidelity of its citations and how much of the original task response it retains."
    },
    {heading:"How a training-time reward can disagree with grounding",
      page:1,ref:"Fine-tuning for Factuality · FLAME",
      text:"Imagine two archive replies. One quotes a new official date the model had never seen. The other repeats familiar facts, three checked and one unsupported. Factuality-aware training can select examples or preference pairs using fact-level support. Yet distilling a source-based answer into the weights and rewarding already factual behavior are distinct experiments. A model that copies a new date correctly in training may still misstate dates on nearby questions.\nA learned reward assigns a training score to candidate behavior. Rewarding factual replies can favor ways of expressing supported knowledge, but it does not give the model a durable record of every new fact. Test related questions separately before relying on changed behavior.",
      figure:{
  "kind": "bars",
  "label": "Toy claim support",
  "names": [
    "Supported",
    "Unverified"
  ],
  "frames": [
    [
      3,
      1
    ],
    [
      4,
      0
    ],
    [
      2,
      2
    ]
  ],
  "captions": [
    "A familiar generated reply includes one unverified claim among four.",
    "Adding retrieved evidence can give a better grounded candidate in this imagined training pair.",
    "A new prompt could still expose unsupported dates after the corresponding training example is fitted."
  ],
  "note": "Schematic comparison of training feedback and held-out audit. The depicted counts are not reported results."
},
      after:"The survey describes different factual alignment recipes and mixed outcomes. Use held-out factual checks to tell whether forced training examples improve useful generalization or just fit the examples."
    }
  ]
};
