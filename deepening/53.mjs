export default {
  reading:{"title": "Hugging Face · Beyond LoRA", "url": "https://huggingface.co/blog/peft-beyond-lora", "lesson": "Inspect the visual comparison of six PEFT techniques across quality and resource measures. Our examples open a layer to show why small task checkpoints, low memory and fast inference can favor different methods."},
  sections:[
    {heading:"A frozen middle layer still carries gradients",
      page:7,ref:"§4 · Table 1",
      text:"Consider three invented layers in order. Each multiplies its input by 2, 3 and 4 respectively. Train only the scalar multiplier in one layer, leaving the other multipliers fixed. Move the trainable choice along the chain. The first layer receives the gradient signal through multipliers 4 and 3. The last receives it directly at the output. During the forward pass all three multiplications are performed in every variant.\nThe reverse signal multiplies by four then three to reach the earliest trainable weight. Those frozen layers still affect the gradient even though their own stored multipliers do not change. Starting with the last layer shortens the reverse route while leaving the prediction path intact.",
      figure:{
 label:'Trainable layer',min:1,max:3,step:1,value:2,h:261,
 alt:'The trainable card moves from layer one to three and the highlighted backward route to it shortens.',
 note:'All three layers still receive input and produce output in the forward pass. The scalar gradient multipliers differ by trainable layer.',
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
      after:"Real gradients are tensors, and their memory depends on what each backward operation needs to recover. The toy shows why a trainable fraction alone does not tell you how much backward work and saved state remain."
    },
    {heading:"How an adapter changes activations instead of weights",
      page:8,ref:"§5.1 · Adapters",
      text:"A bottleneck adapter can project a one-hundred-coordinate activation to four coordinates, apply a nonlinear operation and expand back to one hundred. It adds the correction to the original activation. If an invented activation starts [1, 0, …] and the adapter supplies [0.1, −0.2, …], the combined result starts [1.1, −0.2, …]. The dense base layer remains in place.\nThe narrow middle is the bottleneck. It lets a small learned representation carry a useful correction and then maps it back into the original feature space. The base signal is still available through the addition even when the correction omits some detail.",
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
    "Project the existing hidden vector to four trainable bottleneck coordinates.",
    "Apply the nonlinearity and expand its result to the original width.",
    "Add the expanded correction to the existing hidden vector before passing it onward."
  ],
  "note": "The dimensions and values are schematic. The survey distinguishes placement and structure for added adapter modules."
},
      after:"The new branch is small but introduces operations and intermediate values. Unless the whole branch is linear in a mergeable position, the trained adapter may still execute at inference."
    },
    {heading:"Why choosing parameters differs from choosing a rank",
      page:14,ref:"§8.1–8.2 · BitFit and DiffPruning",
      text:"Suppose a two-by-two projection should add 0.5 to every output entry for a task’s usual inputs. A trainable bias can supply a fixed offset independently of input. A rank-one weight update instead changes the transformation of the incoming features. Training a mask over existing weights makes yet another choice. The same two changed values in storage can express very different functions.\nTry the two input values at the bottom of the example. An offset adds 0.5 for both. Changing a weight by 0.5 adds nothing for zero input and one for input two. Count parameters and also ask which function can represent the intended behavior.",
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
    "Start with no change at either input under either update family.",
    "A bias offset adds the same amount even if the input is zero.",
    "A 0.5 linear weight change scales with the input and gives one extra unit at input two."
  ],
  "note": "These are response deltas for two toy inputs. A bias and weight correction with similar storage costs do different work.",
  "rows": [
    "Bias",
    "Weight"
  ]
},
      after:"BitFit selectively trains biases. DiffPruning learns a sparse difference to the base that has to be interpreted by its positions as well as its numerical values."
    },
    {heading:"Why side tuning can save backward work",
      page:12,ref:"§7.1 · Ladder-Side Tuning",
      text:"A side network can read intermediate features from a fixed backbone and perform task-specific computation in a separate stream. The trainable side can use features from each of three layers while treating those features as fixed inputs. In a toy branch from each layer, forward backbone computation still happens, but gradients to train the side network need not travel backward through all three backbone transformations.\nA ladder connection carries a backbone feature sideways into a trainable branch. The side branch needs to learn from its own computation, but sees the frozen feature as given. This differs from inserting trainable work between two backbone layers and passing gradients back across the later one.",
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
    "The fixed first backbone layer produces a feature for the small side path.",
    "The next backbone layer supplies another feature while the side path continues adapting.",
    "Train the side outputs without modifying the backbone or backpropagating through its transformations."
  ],
  "note": "The survey describes ladder connections that make multiple levels available to the trainable path."
},
      after:"This buys a different memory profile from adapters interleaved early in the backbone. A side connection may add other costs, including storing or computing the side path at inference."
    },
    {heading:"Read benchmark speed and quality together",
      page:31,ref:"§12.1 · Efficiency comparison",
      text:"In the measured T5-Large setup, full tuning uses 20.7 GB and Houlsby adapters use 12.1 GB. Its training throughput is 101.7 percent of the full-tuning baseline, while inference throughput is 70.1 percent. In the same table, Pfeiffer adapters use 14.0 GB, with normalized training and inference values of 108.6 and 76.8. Less peak memory can coexist with lower deployed throughput.\nThroughput measures how much work finishes per unit of time. These percentages describe relative throughput within each setup. A larger training rate and a smaller inference rate can coexist because mechanisms that save gradient bookkeeping during training do not necessarily remove extra operations at deployment.",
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
    "The first frame gives training throughput as percent of full tuning.",
    "The second compares inference throughput under the same normalization.",
    "The last normalizes peak training memory to the full-tuning run’s 20.7 GB."
  ],
  "note": "All values are relative to full tuning. Training throughput, inference throughput and memory are still different resources."
},
      after:"The benchmark reports a particular model, batch setup and implementation. Compare along a resource dimension before combining it with score and task priorities."
    }
  ]
};
