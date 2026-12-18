export default {
  reading:{"title": "Hugging Face · 4-bit Quantization and QLoRA", "url": "https://huggingface.co/blog/4bit-transformers-bitsandbytes", "lesson": "Compare the animated LoRA correction with the article’s description of 4-bit storage and 16-bit computation. Our block exercise isolates how compressing the frozen path changes its inputs before that correction is added."},
  sections:[
    {heading:"One extreme weight can shift all the decoded values",
      page:4,ref:"§3 · 4-bit NormalFloat Quantization",
      text:"Take a weight of 0.30 in a frozen block and let one other value determine its maximum magnitude. To show the scaling effect, use a tiny invented codebook with nonnegative levels 0, 0.25, 0.5, 0.75 and 1, with symmetric negative levels. Divide 0.30 by the maximum, choose the nearest code and multiply back. The small weight is fixed while the rest of the block changes its effective precision.\nAt a maximum of two, 0.30 first becomes 0.15 and rounds up to 0.25, then decodes as 0.50. At a maximum of three, it becomes 0.10 and rounds to zero in this toy codebook. Only the other weight changed.",
      figure:{
 label:'Block maximum',min:1,max:5,step:1,value:2,h:259,
 alt:'A fixed weight is compared with shifting decoded grid levels and a marked nearest code.',
 note:'The plot shows only nonnegative codes near the example. Black is the original weight and violet is its decoded value.',
 draw(v,g){
  const x=n=>73+219*n,code=Math.round(4*.30/v)/4,out=code*v;
  let svg=g.text(320,30,'Same weight 0.30, new block scale',24)+g.line(x(0),127,x(2.25),127,'#a09aaf',2);
  for(let i=0;i<=4;i++){const n=i*v*.25;if(n<=2.25)svg+=g.line(x(n),107,x(n),145,'#235cb4',2)+g.text(x(n),171,n.toFixed(2),20);}
  return svg+g.circle(x(.30),99,11,'#202238','white',2)+g.circle(x(out),128,12,'#6141c8','white',2)
   +g.arrow(x(.30),72,x(out),72,'#6141c8',3)+g.text(320,226,'Decode to '+out.toFixed(2)+' · error '+Math.abs(out-.30).toFixed(2),24,'#6141c8');
 },
 readout(v){const scaled=.30/v,code=Math.round(4*scaled)/4,y=code*v;return 'Max '+v+' normalizes 0.30 to '+scaled.toFixed(3)+'. Nearest code '+code.toFixed(2)+' decodes to '+y.toFixed(2)+'.';}
},
      after:"NF4 uses a denser, different codebook derived from normal quantiles, so these exact errors are schematic. Absolute-maximum scaling is the shared mechanism."
    },
    {heading:"How to read double quantization in reverse",
      page:5,ref:"§3 · Double Quantization and QLoRA",
      text:"During storage, encode each group of weights and record its first-level scale. Before encoding those scales with 8-bit floats, subtract their mean because they are positive constants. During inference or training, first decode and recenter the scale, then use it to decode the actual weight. For a toy centered value of 0.2 and a mean of 1.8, the reconstructed scale is 2.0. A weight representative of 0.25 then yields 0.50.\nThink of a code decoding twice in two different units. The first decoding gives part of the scale description. Only after putting the mean back do you have the number needed to convert the normalized weight code to a weight in the original block’s units.",
      figure:{
  "kind": "tokens",
  "label": "Decode in reverse",
  "names": [
    "FP8 code",
    "Scale 0.2",
    "Add mean",
    "Scale 2.0",
    "Wt 0.5"
  ],
  "frames": [
    [
      1,
      2,
      0,
      0,
      0
    ],
    [
      2,
      2,
      4,
      2,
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
    "Read the scale’s compressed code before reconstructing any weight in that block.",
    "Recover the centered scale, then add the saved mean to get two.",
    "Read the weight code and multiply its representative value by the reconstructed scale."
  ],
  "note": "The toy ignores the second-scale rounding error. The paper reports about 0.373 bits saved per original weight by compressing scale metadata."
},
      after:"The scale shares a group-level constant. A scale decoding error affects all reconstructed weights in its group, alongside each weight’s own codebook error."
    },
    {heading:"Why tiny adapters do not make tiny activations",
      page:4,ref:"§2–3 · Memory Requirement of PEFT and QLoRA Finetuning",
      text:"A trainable adapter can be small even when the input to it is large. To learn the adapter’s matrix factors you still need information about its incoming activations and the gradient of the layer’s output. The paper gives an example on LLaMA 7B with approximately 26 MB of LoRA parameters and 567 MB of LoRA input gradients. With checkpointing the latter averages 18 MB per sequence.\nThe 26 MB and 567 MB figures measure different things. The first records the learned values that can be saved with the adapter. The second represents working information used during training. Reducing one does not imply a comparable reduction in the other.",
      figure:{
  "kind": "bars",
  "label": "Selected memory terms",
  "names": [
    "LoRA weights",
    "Input grad."
  ],
  "frames": [
    [
      26,
      0
    ],
    [
      26,
      567
    ],
    [
      26,
      18
    ]
  ],
  "captions": [
    "The adapters in the paper’s example account for about twenty-six megabytes of parameters.",
    "Without checkpointing, the reported input gradients need about five hundred sixty-seven megabytes.",
    "Checkpointing brings the reported input-gradient cost to about eighteen megabytes per sequence."
  ],
  "note": "These are component values from the paper’s example. The initial zero is a reveal, not a measured gradient footprint."
},
      after:"Checkpointing trades recomputation for saved memory. The quantized base in that example still consumes 5,048 MB, so adapter parameter size is only one component of the overall run."
    },
    {heading:"What is actually paged during a memory spike?",
      page:5,ref:"§3 · Paged Optimizers",
      text:"Imagine a GPU with room for a frozen model, its current activation buffers and two chunks of optimizer state. Loading a longer example briefly consumes the room for one state chunk. Unified memory can move pages from GPU RAM to CPU RAM during that spike and bring them back when the optimizer needs them. The model still needs enough room for the active layer computation itself.\nA useful way to inspect the picture is to follow the same state page across time. It starts in GPU memory, gets displaced when working tensors need space, and is needed again before a later parameter update. Moving it postpones its residency rather than deleting the information.",
      figure:{
  "kind": "tiles",
  "label": "Optimizer residency",
  "names": [
    "GPU pages",
    "CPU pages"
  ],
  "frames": [
    [
      2,
      0
    ],
    [
      1,
      1
    ],
    [
      0,
      2
    ]
  ],
  "captions": [
    "The optimizer state initially fits next to the model and working tensors.",
    "A temporary spike raises GPU memory pressure and a state page moves to CPU RAM.",
    "A larger spike can displace both pages until the update needs them again."
  ],
  "note": "Toy page counts. The paper uses NVIDIA unified memory for optimizer state and reports no standalone benchmark of page transfer timing."
},
      after:"Paging is a way to accommodate temporary pressure and protect a run. Transferring pages can cost time, so compressing stored weights and avoiding activation spikes still matter."
    },
    {heading:"Look past the average five-shot score",
      page:8,ref:"§4–5 · Table 4",
      text:"Table 4 reports a mean MMLU of 53.0 for bfloat16 LoRA and 53.1 for NF4 with double quantization across eight model-size and training-data settings. Individual comparisons move in either direction. For LLaMA 7B trained on FLAN v2, bfloat16 gives 45.6 and NF4 gives 44.5. For 65B trained on FLAN v2, the corresponding scores are 62.5 and 63.9.\nA model’s base size and instruction data determine which comparison cell to read before checking the mean. Averages describe the selected mixture of settings. A group of small gains can balance losses in configurations that matter more for one team.",
      figure:{
  "kind": "bars",
  "label": "Compare within setup",
  "names": [
    "BF16 LoRA",
    "NF4 + DQ"
  ],
  "frames": [
    [
      45.6,
      44.5
    ],
    [
      62.5,
      63.9
    ],
    [
      53,
      53.1
    ]
  ],
  "captions": [
    "For seven billion parameters with FLAN v2, the bfloat16 comparison is ahead.",
    "At sixty-five billion with the same training source, the NF4 comparison is ahead.",
    "Across both data sources and all four sizes, the means are close."
  ],
  "note": "Five-shot MMLU accuracy in percent from Table 4, not a single broad capability score."
},
      after:"The similar overall mean can result from gains and losses cancelling across configurations. Read each model and dataset column before claiming parity for a particular deployment."
    }
  ]
};
