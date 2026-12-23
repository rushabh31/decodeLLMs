export default {
  reading:{"title": "Hugging Face H4 · Scaling Test-Time Compute for Open Models", "url": "https://huggingfaceh4-blogpost-scaling-test-time-compute.hf.space/", "lesson": "Compare the search-strategy diagrams that spend the same generation budget on different paths. Our probability exercise shows one condition that favors independent starts and one that favors revision."},
  sections:[
    {heading:"How often must a revision rescue its first draft?",
      page:5,ref:"§3.1–3.2 · Compute-optimal strategy and difficulty",
      text:"Each independent toy start succeeds with probability 0.30. With two starts and a perfect selector the chance of finding a success is 1 − 0.7² = 0.51. A sequential revision starts with 0.30 already correct, then can rescue some of the remaining 0.70.",
      figure:{
 label:'Rescue chance (%)',min:0,max:60,step:10,value:30,h:253,
 alt:'Two fixed fresh-start bars are contrasted with an expanding success share from rescuing a failed initial draft.',
 note:"Independent starts, perfect selection and retained correct drafts are explicit assumptions.",
 draw(v,g){
  const x=172,w=385,revised=.30+.70*v/100;
  const y=[74,150];
  return g.text(320,29,'Two calls with different uses',24)
   +g.text(158,y[0]+27,'Two starts',22,'#235cb4',600,'end')+g.rect(x,y[0],w*.51,39,'#235cb4',6)+g.text(580,y[0]+27,'51%',22)
   +g.text(158,y[1]+27,'One chain',22,'#6141c8',600,'end')+g.rect(x,y[1],w*.30,39,'#235cb4',6)+g.rect(x+w*.30,y[1],w*(revised-.3),39,'#6141c8',6)
   +g.text(580,y[1]+27,Math.round(revised*100)+'%',22)
   +g.line(x+w*.51,56,x+w*.51,204,'#a09aaf',2)
   +g.text(320,237,'Revision success = 30% + 70% × rescue chance',22);
 },
 readout(v){const p=30+.7*v;return 'Rescuing '+v+'% of wrong drafts gives '+p.toFixed(0)+'% total success. It '+(v===30?'ties':v<30?'trails':'beats')+' the 51% from fresh starts.';}
},
      after:"To reach 0.51, rescue another 0.21 of the full set, or 0.21 ÷ 0.70 = 0.30 of the initially wrong cases. The toy experiment assumes revision never spoils a correct first draft."
    },
    {heading:"Why measuring difficulty also costs inference",
      page:6,ref:"§3.2 · Oracle and predicted difficulty",
      text:"The paper estimates difficulty from 2,048 samples per question. The toy four-draw preview gives correctness [1, 0, 0, 0], for a 25% solve rate. Verifier scores [0.7, 0.5, 0.2, 0.2] instead average 0.40.",
      figure:{
  "kind": "trace",
  "label": "Preview estimates",
  "names": [
    "Try 1",
    "Try 2",
    "Try 3",
    "Try 4"
  ],
  "frames": [
    [
      0.7,
      0.6,
      null,
      null
    ],
    [
      0.7,
      0.6,
      0.467,
      null
    ],
    [
      0.7,
      0.6,
      0.467,
      0.4
    ]
  ],
  "captions": [
    "The first two scores average 0.60.",
    "A third score of 0.20 lowers the mean to about 0.467.",
    "The fourth score lowers it to 0.40."
  ],
  "note": "The trace shows running mean verifier score, not a fraction correct."
},
      after:"The oracle rate uses true answers. The mean verifier score avoids needing those labels but can be biased, and sampling thousands of replies costs inference before the chosen search begins."
    },
    {heading:"Look ahead when a partial reward is misleading",
      page:8,ref:"§5 · Figure 2",
      text:"A polished wrong setup rates 0.7 while a viable variables-first path rates 0.4. Extend both. When one continuation checks the dimensions, the first path uncovers its contradiction and the initially weaker path becomes preferable.",
      figure:{
  "kind": "bars",
  "label": "After looking ahead",
  "names": [
    "Variables",
    "Smooth step"
  ],
  "frames": [
    [
      0.4,
      0.7
    ],
    [
      0.65,
      0.51
    ],
    [
      0.84,
      0.28
    ]
  ],
  "captions": [
    "An initial verifier favors the polished wrong branch.",
    "A lookahead comparison reverses the early ranking.",
    "Later work strengthens the case for the variables branch."
  ],
  "note": "These are invented process scores around a lookahead decision."
},
      after:"The additional call provides evidence about the state’s consequences. The same compute could have funded a different start, and the later scores still need a reliable evaluator."
    },
    {heading:"Which verifier score survives a long derivation?",
      page:7,ref:"§5 · Training and aggregating verifier predictions",
      text:"A three-step draft earns 0.95, 0.20 and 0.95. The final-only rule sees 0.95. The weakest-link rule sees 0.20. The product is about 0.1805. Their values differ because some rules retain evidence of the weak middle step while one discards it.",
      figure:{
  "kind": "bars",
  "label": "Read step scores",
  "names": [
    "Final only",
    "Minimum",
    "Product"
  ],
  "frames": [
    [
      0.95,
      0.95,
      0.95
    ],
    [
      0.2,
      0.2,
      0.19
    ],
    [
      0.95,
      0.2,
      0.18
    ]
  ],
  "captions": [
    "After the first step, all three rules give 0.95.",
    "After the weak step, the last and minimum give 0.20; the product is 0.19.",
    "At the last step the rules give 0.95, 0.20 and about 0.18."
  ],
  "note": "The three scores are invented to isolate the aggregation rule."
},
      after:"A severe penalty for one uncertain step can also discard a correct path. Choose and test the aggregation method together with the process verifier."
    },
    {heading:"Put training and inference on one budget",
      page:14,ref:"§7 · Exchanging Pretraining and Test-Time Compute",
      text:"The estimated costs are 6NDₚ for pretraining and 2NDᵢ for inference, with D counting tokens in the relevant phase. If the small model costs three units to train and one to run, doubling N at fixed token counts gives the larger model eight total units. The small model can spend five inference units under that budget.",
      figure:{
  "kind": "bars",
  "label": "Match total computation",
  "names": [
    "Small train",
    "Small infer",
    "Large total"
  ],
  "frames": [
    [
      3,
      1,
      0
    ],
    [
      3,
      1,
      8
    ],
    [
      3,
      5,
      8
    ]
  ],
  "captions": [
    "The small model’s starting setup totals four cost units.",
    "The doubled-size setup totals eight under the fixed-token approximation.",
    "Matching eight lets the smaller model spend five units after training."
  ],
  "note": "The units and twofold parameter increase are invented. The paper’s comparison is an estimated FLOPs budget."
},
      after:"A matched FLOPs total need not yield matching accuracy. The smaller model must put five inference units to use on the actual questions."
    }
  ]
};
