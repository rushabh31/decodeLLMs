export default {
  reading:{"title": "Lil’Log · Prompt Engineering, External APIs", "url": "https://lilianweng.github.io/posts/2023-03-15-prompt-engineering/#external-apis", "lesson": "Follow the illustrated Toolformer pipeline from sampled calls into executed results and the scored suffix. Our trace makes the additional distinction between the tokens the model writes and the result the tool inserts."},
  sections:[
    {heading:"Find the exact token that hands off execution",
      page:4,ref:"§2 · Inference",
      text:"The running report mentions 18 bins of 27 tickets. The generator writes a tool opening, name, expression and result separator. At the separator the runtime supplies 486 and the closing marker before ordinary text returns.",
      figure:{
 label:'Call stage',min:1,max:4,step:1,value:2,h:264,
 alt:'Four trace states reveal an ordinary prefix, a model-generated calculator call, the inserted tool result and the resumed text.',
 note:"The protocol trace and stock report are invented, illustrating the paper’s injected output.",
 draw(v,g){
  const names=['Bins × tickets','Calc(18 × 27)','→','486','tickets total'];
  const revealed=[1,3,4,5][v-1];
  let svg=g.text(320,30,'Who writes the next part?',25);
  names.forEach((t,i)=>{
   const x=[103,265,392,468,552][i],w=[155,155,44,80,94][i],visible=i<revealed;
   svg+=g.rect(x-w/2,65,w,55,visible?(i===3?'#c8f2e6':'#e6ddff'):'#f6f5fb',8);
   if(visible)svg+=g.text(x,99,t,i===4?17:21,i===3?'#00796e':'#6141c8');
  });
  return svg+g.text(320,181,['Read the ordinary prefix','Generate request and arrow','Insert the calculator result','Continue writing the report'][v-1],24)
   +g.text(320,239,'Purple: model text · Green: tool result',22);
 },
 readout(v){return ['No tool call has begun. The model is reading the stock report prefix.','The model emits the expression and arrow. Decoding now pauses.','The tool returns 486 and the runtime inserts it with the closing marker.','The model continues with the result visible in its context.'][v-1];}
},
      after:"The separator is the boundary, not the arithmetic result. Keeping that distinction visible lets the model learn to ask for an operation without having to predict the computed number internally."
    },
    {heading:"How candidate insertion positions are proposed",
      page:3,ref:"§2 · Sampling API Calls",
      text:"Three candidate positions have opening-marker probabilities 0.02, 0.25 and 0.12 in the toy text. A threshold of 0.10 leaves the latter two. A one-position sampling limit chooses 0.25.",
      figure:{
  "kind": "bars",
  "label": "Position proposal probabilities",
  "names": [
    "Before bins",
    "Before total",
    "After total"
  ],
  "frames": [
    [
      0.02,
      0.25,
      0.12
    ],
    [
      0,
      0.25,
      0.12
    ],
    [
      0,
      0.25,
      0
    ]
  ],
  "captions": [
    "The model supplies a call-opening chance at each position.",
    "The threshold drops the 0.02 position.",
    "The position with 0.25 survives the one-location limit."
  ],
  "note": "The threshold and probabilities are illustrative."
},
      after:"The predicted opening chance only indicates a possible useful insertion location. The eventual expression and returned answer still need to survive the loss filter."
    },
    {heading:"Why the suffix has weights",
      page:3,ref:"§2 · Filtering API Calls",
      text:"A toy gain of 0.8 on the immediately following number counts at its full weight. The same 0.8 gain on a half-weight noun contributes only 0.4. A distant contribution may receive little or no weight depending on the chosen decay.",
      figure:{
  "kind": "bars",
  "label": "Toy weighted gains",
  "names": [
    "Next number",
    "Next noun",
    "Distant word"
  ],
  "frames": [
    [
      0.8,
      0,
      0
    ],
    [
      0.8,
      0.4,
      0
    ],
    [
      0.8,
      0.4,
      0.25
    ]
  ],
  "captions": [
    "The nearby number contributes a weighted gain of 0.8.",
    "The half-weight noun adds 0.4.",
    "Allowing a distant term gives another weighted gain of 0.25."
  ],
  "note": "Weights and improvements illustrate the continuation loss rather than specifying the exact training schedule."
},
      after:"In the last example frame a distant term of weighted value 0.25 is included to show the effect of allowing it to count. The weight schedule determines what the filter treats as improving the suffix."
    },
    {heading:"General language modeling without calls is a distinct test",
      page:8,ref:"§4.3 · Table 8",
      text:"WikiText perplexity is 9.9 for GPT-J, 10.3 for the CCNet-adapted model and 10.3 for Toolformer with calls disabled. The same order on held-out CCNet is 10.6, 10.5 and 10.5. The first two plot frames keep the dataset fixed within each case.",
      figure:{
  "kind": "bars",
  "label": "Perplexity by corpus",
  "names": [
    "GPT-J",
    "J + CCNet",
    "Disabled"
  ],
  "frames": [
    [
      9.9,
      10.3,
      10.3
    ],
    [
      10.6,
      10.5,
      10.5
    ],
    [
      0.7,
      0.2,
      0.2
    ]
  ],
  "captions": [
    "WikiText scores are 9.9, 10.3 and 10.3.",
    "CCNet scores are 10.6, 10.5 and 10.5.",
    "The corresponding absolute gaps are 0.7, 0.2 and 0.2."
  ],
  "note": "The last frame gives absolute differences between dataset scores for the three models."
},
      after:"These perplexities concern text prediction without calling a tool. The ASDiv and SVAMP comparisons also test whether the runtime handles and supplies useful results when enabled."
    },
    {heading:"A find-the-date call cannot solve a second lookup",
      page:8,ref:"§4.2 · Temporal Datasets and Table 7",
      text:"For DATESET, the study calls the calendar on 54.8% of examples. For TEMPLAMA the rate is 0.2%. A toy question about who held a role on today’s date first needs the date and then a roster lookup using it.",
      figure:{
  "kind": "tokens",
  "label": "Two requests compete",
  "names": [
    "Ask today",
    "Date result",
    "Ask roster",
    "Final fact"
  ],
  "frames": [
    [
      1,
      0,
      0,
      0
    ],
    [
      2,
      2,
      1,
      0
    ],
    [
      2,
      2,
      3,
      0
    ]
  ],
  "captions": [
    "A temporal question first needs a reference date.",
    "The calendar result supplies that date.",
    "The one-call limit blocks the additional roster request."
  ],
  "note": "The nested calendar-to-roster task is invented. The calling rates come from the reported datasets."
},
      after:"A one-call budget can answer the first part but leaves no separate call for the dependent lookup. The difficulty concerns the sequence of tool results, even if both tools individually work."
    }
  ]
};
