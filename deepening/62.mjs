export default {
  reading:{"title": "Lil’Log · Prompt Engineering, External APIs", "url": "https://lilianweng.github.io/posts/2023-03-15-prompt-engineering/#external-apis", "lesson": "Follow the illustrated Toolformer pipeline from sampled calls into executed results and the scored suffix. Our trace makes the additional distinction between the tokens the model writes and the result the tool inserts."},
  sections:[
    {heading:"Find the exact token that hands off execution",
      page:4,ref:"§2 · Inference",
      text:"The running sentence is about 18 bins with 27 tickets each. The model generates a tool start marker, a calculator expression and a separator arrow. At that point the runtime executes the calculator. It inserts both the result 486 and the closing marker. Only then does model decoding continue in the tone of the original stock report. Advance the trace to follow who writes each part.\nThe separator arrow is a protocol marker indicating that the result is expected next. It does not contain the product. The green result is supplied outside the model, and the closing marker returns control to ordinary generation. This boundary helps distinguish arithmetic execution from text prediction.",
      figure:{
 label:'Call stage',min:1,max:4,step:1,value:2,h:264,
 alt:'Four trace states reveal an ordinary prefix, a model-generated calculator call, the inserted tool result and the resumed text.',
 note:'Simplified text markers. In the paper the arrow triggers execution, and the runtime appends the response and closing token.',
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
      after:"The boundary matters because a plausible token sequence containing a made-up number is different from a returned result. The model can still write an argument that fails to represent the question."
    },
    {heading:"How candidate insertion positions are proposed",
      page:3,ref:"§2 · Sampling API Calls",
      text:"A few-shot prompt demonstrates what it looks like to place a calculator tool inside text. For each candidate insertion position, the model predicts how likely a call-opening token is. Suppose three toy positions have probabilities 0.02, 0.25 and 0.12. A threshold of 0.10 keeps the last two. If the sampling budget allows just one position, the 0.25 candidate wins.\nThe 0.25 value measures whether the model tends to open a request at that position under the demonstrations. It says little about whether the expression is correct. Candidate filtering must still run the request and measure what its output contributes to the suffix.",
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
    "Predict the chance of starting an API call at three positions in one example.",
    "Pass a fixed threshold and discard the lowest-probability candidate.",
    "Keep only the strongest eligible position when the sampling budget allows one."
  ],
  "note": "Invented probabilities. Passing this sampling stage does not demonstrate a useful tool response."
},
      after:"Choosing where to try a tool is separate from sampling its request and deciding whether its result helps. Many proposals can be removed before any useful call survives the full filter."
    },
    {heading:"Why the suffix has weights",
      page:3,ref:"§2 · Filtering API Calls",
      text:"The result 486 is especially useful for predicting “486 tickets” immediately after the call. It can be irrelevant to a sentence about opening hours fifty words later. The filtering loss is a weighted sum over original continuation tokens. Give the nearby number weight 1 and the noun weight 0.5, then give a distant word weight zero. A loss reduction of 0.8 on the number matters more than a 0.8 reduction on the noun.\nUnder the described weights, a gain of 0.8 on a nearby token contributes all of its value if its weight is one. The same gain on a half-weight token contributes 0.4. The choice of weights helps decide which benefits are visible to the selection rule.",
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
    "An improvement of 0.8 on the next token gets full weight in this toy.",
    "An equal raw gain on the next noun receives half weight and contributes 0.4.",
    "As a comparison, giving a distant word a nonzero weight would add evidence from a broader context."
  ],
  "note": "The final frame changes the weighting scheme on purpose. The paper weights original tokens rather than scoring returned text itself."
},
      after:"The paper’s default schedule has limited scope around the insertion, so a call can be accepted for helping locally without explaining every token in a long passage."
    },
    {heading:"General language modeling without calls is a distinct test",
      page:8,ref:"§4.3 · Table 8",
      text:"The authors compare perplexity on WikiText and a held-out CCNet subset. GPT-J adapted on original CCNet scores 10.3 and 10.5, and Toolformer with API calls disabled scores 10.3 and 10.5 as well. Original GPT-J scores 9.9 and 10.6. When the retrieval or calculator gains are removed, this test isolates whether tool-interleaved training harmed prediction on the original kinds of text.\nPerplexity asks how well the model predicts held-out text. Lower values mean the observed next tokens were less surprising on average. This test disables calls so it can focus on ordinary language prediction. The task benchmarks answer a separate question about performance when tools are allowed.",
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
    "On WikiText, both fine-tuned variants report 10.3 perplexity versus 9.9 for GPT-J.",
    "On held-out CCNet the two fine-tuned variants score 10.5, compared with 10.6.",
    "The last frame shows absolute differences between the two corpus scores for each row."
  ],
  "note": "Values in the first two frames are Table 8. The final frame computes absolute changes from the rounded reported scores."
},
      after:"Perplexity lives on a different scale from question-answering accuracy. Here lower is better, and close scores under the tested corpora do not imply identical behavior on arbitrary prompts."
    },
    {heading:"A find-the-date call cannot solve a second lookup",
      page:8,ref:"§4.2 · Temporal Datasets and Table 7",
      text:"On DATESET, Toolformer calls the calendar for 54.8 percent of examples. Its gain is much clearer there than in TEMPLAMA, where it calls the calendar for only 0.2 percent. A toy temporal question can require learning today’s date and then using that result to look up who held a role at that date. One permitted call cannot perform both steps as separate requests.\nA dependent call cannot prepare its complete input before the previous result arrives. For the calendar example, the roster query needs a specific date from the first request. The two tasks may each be easy separately yet impossible under the experiment’s one-call limit.",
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
    "The calendar can answer the first question about the current date.",
    "A second request could use that returned date to query a record.",
    "The benchmark’s one-call limit prevents this particular two-tool plan from finishing."
  ],
  "note": "Toy dependency between calls. TEMPLAMA gains often come from the question-answering and search tools instead."
},
      after:"The paper also samples candidate calls independently during preparation. Learning to chain calls that depend on earlier results would require examples and execution behind a richer protocol."
    }
  ]
};
