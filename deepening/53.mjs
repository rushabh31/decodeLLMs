export default {
  reading:{"title": "Hugging Face · Beyond LoRA", "url": "https://huggingface.co/blog/peft-beyond-lora", "lesson": "Inspect the visual comparison of six PEFT techniques across quality and resource measures. Our examples open a layer to show why small task checkpoints, low memory and fast inference can favor different methods."},
  sections:[
    {heading:"A frozen middle layer still carries gradients",
      page:7,ref:"§4 · Table 1",
      text:"Three toy layers multiply by 2, 3 and 4. Their forward result uses all three multipliers. Train the first layer and a gradient from the output must be multiplied by 4 and 3 before reaching it. Train the last layer and its gradient arrives directly from the output.",
      figure:{
 label:'Trainable layer',min:1,max:3,step:1,value:2,h:261,
 alt:'The trainable card moves from layer one to three and the highlighted backward route to it shortens.',
 note:"The three fixed scalar multiplications isolate where the trainable parameter sits.",
 draw(v,g){
  let svg=g.text(320,30,'Forward pass uses every layer',24);
  [2,3,4].forEach((f,i)=>{
   const x=120+i*200;
   svg+=g.rect(x-83,67,166,58,v===i+1?'#e6ddff':'#f6f5fb',8)+g.text(x,105,'Layer '+(i+1)+'  ×'+f,23,v===i+1?'#6141c8':'#61667a');
   if(i<2)svg+=g.arrow(x+86,96,x+114,96,'#235cb4',2.5);
  });
  return svg+g.arrow(590,172,120+200*(v-1),172,'#ba3863',5)+g.text(320,227,'Backward signal to the selected layer',23,'#ba3863');
 },
 readout(v){return ['Layer one trains. The gradient signal travels backward through layers three and two.','Layer two trains. The gradient signal still travels backward through layer three.','Layer three trains. A backward pass through earlier frozen layers is unnecessary for this update.'][v-1];}
},
      after:"The later frozen operations still pass the derivative along in the early-adapter case. Later placement can shorten that reverse route without removing forward work."
    },
    {heading:"How an adapter changes activations instead of weights",
      page:8,ref:"§5.1 · Adapters",
      text:"A bottleneck adapter maps a 100-coordinate input to four values, applies its nonlinearity and expands a correction back to 100. For an activation starting [1, 0], an invented correction [0.1, −0.2] gives [1.1, −0.2].",
      figure:{
  "kind": "tokens",
  "label": "Read an adapter branch",
  "names": [
    "100 dims",
    "Down to 4",
    "Nonlinear",
    "To 100",
    "Add back"
  ],
  "frames": [
    [
      1,
      1,
      0,
      0,
      0
    ],
    [
      2,
      2,
      4,
      1,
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
    "Keep a path for the original activation.",
    "Map the other path through the trained four-coordinate bottleneck.",
    "Add the expanded update back to the original features."
  ],
  "note": "The toy feature coordinates stand for the start of a 100-coordinate activation."
},
      after:"The short internal representation can be trained to capture task changes. The larger original activation still reaches the output through the residual connection."
    },
    {heading:"Why choosing parameters differs from choosing a rank",
      page:14,ref:"§8.1–8.2 · BitFit and DiffPruning",
      text:"For inputs zero and two, a bias update of 0.5 adds 0.5 to both output values. Changing the input weight by 0.5 adds zero at input zero and one at input two. Storage can be equally small while the functions behave differently.",
      figure:{
  "kind": "grid",
  "label": "Two forms of change",
  "names": [
    "Input 0",
    "Input 2"
  ],
  "frames": [
    [
      [
        0,
        0
      ],
      [
        0,
        0
      ]
    ],
    [
      [
        0.5,
        0.5
      ],
      [
        0,
        0
      ]
    ],
    [
      [
        0.5,
        0.5
      ],
      [
        0,
        1
      ]
    ]
  ],
  "captions": [
    "Both change contributions start at zero.",
    "A bias supplies a constant 0.5 for either input.",
    "The weight change supplies 0 and 1 for the two inputs."
  ],
  "note": "The grid holds the two toy input values fixed and changes where the learned parameter lives.",
  "rows": [
    "Bias",
    "Weight"
  ]
},
      after:"If the repair form needs a constant offset, a bias is a direct choice. If the correction should grow with a feature, the weight update has that behavior instead."
    },
    {heading:"Why side tuning can save backward work",
      page:12,ref:"§7.1 · Ladder-Side Tuning",
      text:"A trainable side network can take inputs from multiple frozen layers and combine them to classify a ticket. Its training loss backpropagates through its own computations while treating the tapped features as fixed. The base model still runs forward to produce those features.",
      figure:{
  "kind": "tokens",
  "label": "Follow the side stream",
  "names": [
    "Layer one",
    "Side one",
    "Layer two",
    "Side two",
    "Output"
  ],
  "frames": [
    [
      2,
      1,
      0,
      0,
      0
    ],
    [
      2,
      2,
      2,
      1,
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
    "Read a fixed feature from the first layer.",
    "Gather several frozen feature outputs into the side branch.",
    "Train the new branch using its own downstream computations."
  ],
  "note": "The side connections represent inputs to a trainable task branch."
},
      after:"An adapter inserted between base layers can require gradients through later layers. Keeping it in a separate stream changes which activations have to participate in backward."
    },
    {heading:"Read benchmark speed and quality together",
      page:31,ref:"§11.3 · Table 5, Efficiency comparison",
      text:"Full T5-Large tuning uses 20.7 GB. Houlsby uses 12.1 GB, with measured training throughput 101.7% of full and inference throughput 70.1%. Pfeiffer uses 14.0 GB and reaches 108.6% in training and 76.8% in inference.",
      figure:{
  "kind": "bars",
  "label": "Percent of full-tuning baseline",
  "names": [
    "Full tune",
    "Houlsby",
    "Pfeiffer"
  ],
  "frames": [
    [
      100,
      101.7,
      108.6
    ],
    [
      100,
      70.1,
      76.8
    ],
    [
      100,
      58.5,
      67.6
    ]
  ],
  "captions": [
    "Normalized training throughput is 100, 101.7 and 108.6%.",
    "Normalized inference throughput is 100, 70.1 and 76.8%.",
    "Normalized memory is 100, 58.5 and 67.6%."
  ],
  "note": "Each ratio is normalized to the full-tuning baseline under its named condition."
},
      after:"Lower peak memory can coincide with slower serving if a learned path still executes at inference. The reported throughput ratios require the same baseline and measurement setup."
    }
  ]
};
