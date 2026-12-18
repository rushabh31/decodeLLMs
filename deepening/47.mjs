export default {
  reading:{"title": "Hugging Face H4 · Scaling Test-Time Compute for Open Models", "url": "https://huggingfaceh4-blogpost-scaling-test-time-compute.hf.space/", "lesson": "Compare the search-strategy diagrams that spend the same generation budget on different paths. Our probability exercise shows one condition that favors independent starts and one that favors revision."},
  sections:[
    {heading:"How often must a revision rescue its first draft?",
      page:5,ref:"§3.1–3.2 · Compute-optimal strategy and difficulty",
      text:"Give an invented model two calls. Each fresh solution has a 30 percent chance of working, and a perfect verifier can spot any correct result. Two independent attempts therefore succeed with probability 1 − 0.7² = 0.51. A revision strategy keeps a correct first draft and tries to repair a wrong one. Move the chance of repair and find where that chain catches up to two fresh starts.\nThe failed-first-draft cases have total probability 0.70. If 30 percent of them can be rescued, they contribute another 0.21 success probability, bringing the total to 0.51. The sum is valid because the already-correct and rescued cases are disjoint.",
      figure:{
 label:'Rescue chance (%)',min:0,max:60,step:10,value:30,h:253,
 alt:'Two fixed fresh-start bars are contrasted with an expanding success share from rescuing a failed initial draft.',
 note:'Toy independent starts, perfect verifier and no lost correct drafts. The blue part of the revised chain is the 30 percent that was right immediately.',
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
      after:"The break-even rescue chance is 30 percent under these assumptions. In the paper, accuracy and relative advantage are measured per difficulty bin because real revisions can also spoil earlier correct drafts."
    },
    {heading:"Why measuring difficulty also costs inference",
      page:6,ref:"§3.2 · Oracle and predicted difficulty",
      text:"The paper bins questions using 2,048 sampled solutions per question to estimate either success rate or mean verifier score. In a toy preview of four samples, correctness is [1, 0, 0, 0], giving 25 percent. If verifier scores are [0.7, 0.5, 0.2, 0.2], their mean is 0.4. Neither statistic is a guarantee about a particular next attempt.\nThe score of 0.7 for one answer might mean a verifier sees a promising path even when results later prove it wrong. Averaging many judgments can smooth random variation, but it cannot repair a consistent bias in which problems the verifier rates generously.",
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
    "The first two verifier ratings average 0.60 in the invented preview.",
    "Add a 0.20 rating and the running mean falls to about 0.47.",
    "A fourth sample rated 0.20 brings the mean to 0.40."
  ],
  "note": "This curve tracks mean verifier score as samples arrive. It need not equal the true fraction correct."
},
      after:"Oracle scores use the answer key. Verifier scores avoid that dependency, but generating and scoring many samples can be expensive. The paper largely leaves this cost outside its measured policy comparison."
    },
    {heading:"Look ahead when a partial reward is misleading",
      page:8,ref:"§5 · Figure 2",
      text:"Suppose one partial solution sets up the correct variables for the frame question but receives a process reward of 0.4. Another has smoother algebra and scores 0.7, yet contradicts the area condition. A one-step beam favors the second. Lookahead may spend extra generations and see that continuations from the first branch score better when they explicitly check the dimensions.\nA lookahead call asks the model to finish more of one partial argument. A useful continuation can expose the inconsistency in the polished branch, but any generation spent looking ahead is unavailable to other branches. Compare the information it buys with the cost of opening a new line.",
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
    "The verifier initially prefers the polished algebra even though it sets up the wrong relation.",
    "One continuation from the variables branch exposes a useful area equation.",
    "Further evidence flips the ranking by showing more promising completed arithmetic."
  ],
  "note": "Toy verifier scores isolate the reason early and deeper rankings can differ. Figure 2 compares lookahead with beam and best-of-N."
},
      after:"A lookahead policy changes how it spends generation calls and how it trusts incomplete scores. It can rescue low-scoring starts while exposing the search to later scoring errors."
    },
    {heading:"Which verifier score survives a long derivation?",
      page:7,ref:"§5 · Training and aggregating verifier predictions",
      text:"A process verifier supplies scores at individual written steps. For an invented three-step path, take 0.95, 0.20 and 0.95. A final-step rule reads confidence 0.95. A minimum rule reads 0.20, and a product reads approximately 0.18. These are different hypotheses for how an earlier weak step should influence selection. The authors compare aggregation choices before reusing a particular verifier recipe.\nThe minimum and product keep the effect of the bad middle step after the ending recovers. If the bad-looking move was justified by facts carried in the prompt, that penalty could be excessive. A verifier needs to track evidence, not only the apparent neatness of the current line.",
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
    "At the first step every rule sees the same single verifier score.",
    "After the doubtful move, the product and minimum both stay near 0.20.",
    "A confident ending restores the final-only score while the other rules retain the earlier concern."
  ],
  "note": "Toy illustration of aggregating step scores. These are heuristic rankings, not calibrated correctness probabilities."
},
      after:"A polished final line can conceal a dubious intermediate move. Conversely, a severe weak-link penalty can reject a good solution because of one unreliable judgment."
    },
    {heading:"Put training and inference on one budget",
      page:14,ref:"§7 · Exchanging Pretraining and Test-Time Compute",
      text:"Under the paper’s approximation, pretraining costs 6NDₚ and generation costs 2NDᵢ, where N is parameter count and the D terms are token counts. Doubling the parameter count doubles each term under fixed token assumptions. If the small model’s base training cost is three units and its ordinary inference costs one, the large model costs eight total. After paying three to train, the small one has five units for inference.\nFive available inference units here means five times the small model’s ordinary one-unit inference allowance under the cost assumptions. Doubling model parameters shifts both terms in the estimate. If the small model cannot make good use of more attempts, equally expensive alternatives can still have very different quality.",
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
      0.5,
      7
    ],
    [
      3,
      1,
      8
    ],
    [
      3,
      3,
      12
    ]
  ],
  "captions": [
    "When small-model demand costs half a unit at inference, the twice-sized model costs seven in total.",
    "With one unit of small-model inference, the matching total rises to eight.",
    "With three units of ordinary small-model inference, the target cost becomes twelve."
  ],
  "note": "The spare work is the large total minus small training cost. Matching cost alone cannot tell you which model gets more answers right."
},
      after:"When inference traffic rises, its costs matter more. The paper’s matching formula is for estimated floating-point work and leaves out some systems details."
    }
  ]
};
