export default {
  reading:{"title": "SelfCheckGPT · Illustrated Consistency Prompt (method tutorial)", "url": "https://github.com/potsawee/selfcheckgpt", "lesson": "In the worked prompt, compare a candidate sentence with another sample used as context. Our exercises distinguish finding contradictions among samples from collecting external support for factual coverage."},
  sections:[
    {heading:"Why a fact score can penalize a short but thin answer",
      page:1,ref:"Retrieval-Augmented Evaluation · SAFE and F₁@K",
      text:"Four supported facts and one unsupported claim make precision 4/5 = 0.8. At K = 4 the coverage term reaches one. At K = 8 the four supported facts contribute coverage 0.5. Combine the two terms with a harmonic mean to read the effect of requiring more detail.",
      figure:{
 label:'Supported fact target',min:2,max:8,step:1,value:5,h:275,
 alt:'Precision stays at 0.8 while the target coverage bar and harmonic mean shrink when the requested count rises.',
 note:"The supported count is fixed in this toy SAFE computation.",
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
      after:"The coverage term is capped at one once the supported count meets the target. Since the smaller term limits the harmonic mean, a short but accurate answer may score lower with a more demanding target."
    },
    {heading:"Separate fact verification from the original draft",
      page:1,ref:"Chain of Actions · Chain-of-Verification",
      text:"The original answer says 1910. Ask a stand-alone verification question about the opening year, omitting the disputed number. Then compare the answer with the original and revise disagreements. Factored CoVe separates the verification query from the draft’s proposed fact.",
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
    "The initial draft names a year without evidence.",
    "Verify the opening year from a separate context.",
    "Compare the results and revise with evidence."
  ],
  "note": "The archive story is invented to isolate what a verifier can see."
},
      after:"Isolating the question avoids one anchoring path. A generated answer can still be wrong and benefits from independent evidence where accuracy matters."
    },
    {heading:"What calibrated confidence would look like",
      page:1,ref:"Calibration of Unknown Knowledge",
      text:"Take ten answers assigned confidence 80%. Eight correct gives a matching 80% observed rate. Five correct gives 50%, a 30-point gap. At 50% confidence with those same five correct answers, the single bin would align.",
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
    "80% confidence with eight correct yields a match.",
    "80% confidence with five correct is overconfident.",
    "The same five right would match a 50% confidence bin."
  ],
  "note": "The three confidence and accuracy pairs are invented."
},
      after:"Calibration measures probability claims across groups. Ten items can give a noisy estimate, so check multiple bins and enough examples to identify a systematic pattern."
    },
    {heading:"Check whether an edit preserves what was already good",
      page:1,ref:"RAG → Edits and Attribution · RARR",
      text:"The date, building and founder are separate claims. Correct the date after finding the opening register. Keep the station description if another record supports it. If the founder has no evidence, qualify it or leave it out according to the reply’s goal.",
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
    "Split the source reply into independently checkable facts.",
    "Use contradiction for the date and confirmation for the building.",
    "Preserve the supported facts while qualifying missing evidence."
  ],
  "note": "The same toy archive description goes through three decisions with distinct evidence."
},
      after:"Deleting all but the strongest claim can raise a precision measure while losing real information. Inspect which supported claims stay in the revised answer."
    },
    {heading:"How a training-time reward can disagree with grounding",
      page:1,ref:"Fine-tuning for Factuality · FLAME",
      text:"A source-based reply can quote a new date that the pretrained model rarely recalls. Rewarding an answer for checking and qualifying a familiar fact is different from directly training it to repeat that new date. The survey covers factuality-aware alignment and trials where new-knowledge training can increase mistakes.",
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
    "Start with three supported claims and one unsupported claim.",
    "A fully supported example can supply a stronger factual reward.",
    "A later test can still expose missing support on fresh questions."
  ],
  "note": "The counts in each frame are made up to distinguish kinds of training examples."
},
      after:"A score can identify desirable behavior on the example set without verifying durable knowledge. Test question variants from outside that set before relying on factual recall."
    }
  ]
};
