export default {
  reading:{"title": "Hugging Face · 4-bit Quantization and QLoRA", "url": "https://huggingface.co/blog/4bit-transformers-bitsandbytes", "lesson": "Compare the animated LoRA correction with the article’s description of 4-bit storage and 16-bit computation. Our block exercise isolates how compressing the frozen path changes its inputs before that correction is added."},
  sections:[
    {heading:"One extreme weight can shift all the decoded values",
      page:4,ref:"§3 · 4-bit NormalFloat Quantization",
      text:"Hold one small weight at 0.30 while another controls the scale. At scale 2 the normalized value is 0.15. In the toy evenly spaced codebook it rounds to 0.25 and decodes as 0.50. At scale 3 the normalized 0.10 rounds to zero.",
      figure:{
 label:'Block maximum',min:1,max:5,step:1,value:2,h:259,
 alt:'A fixed weight is compared with shifting decoded grid levels and a marked nearest code.',
 note:"The tiny evenly spaced levels illustrate the block effect rather than reproducing NF4.",
 draw(v,g){
  const x=n=>73+219*n,code=Math.round(4*.30/v)/4,out=code*v;
  let svg=g.text(320,30,'Same weight 0.30, new block scale',24)+g.line(x(0),127,x(2.25),127,'#a09aaf',2);
  for(let i=0;i<=4;i++){const n=i*v*.25;if(n<=2.25)svg+=g.line(x(n),107,x(n),145,'#235cb4',2)+g.text(x(n),171,n.toFixed(2),20);}
  return svg+g.circle(x(.30),99,11,'#202238','white',2)+g.circle(x(out),128,12,'#6141c8','white',2)
   +g.arrow(x(.30),72,x(out),72,'#6141c8',3)+g.text(320,226,'Decode to '+out.toFixed(2)+' · error '+Math.abs(out-.30).toFixed(2),24,'#6141c8');
 },
 readout(v){const scaled=.30/v,code=Math.round(4*scaled)/4,y=code*v;return 'Max '+v+' normalizes 0.30 to '+scaled.toFixed(3)+'. Nearest code '+code.toFixed(2)+' decodes to '+y.toFixed(2)+'.';}
},
      after:"Only the extreme neighboring weight changed, yet the small weight lost its nonzero representation. Smaller blocks can limit how many weights share an outlier-driven scale."
    },
    {heading:"How to read double quantization in reverse",
      page:5,ref:"§3 · Double Quantization and QLoRA",
      text:"First restore the centered scale’s value 0.2 from its code, then add the stored mean of 1.8. At scale 2, a normalized weight representative of 0.25 yields an actual value of 0.50.",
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
    "Read the compact code that represents the centered block scale.",
    "Decode and recenter the block scale to 2.0.",
    "Decode the weight as 0.25 × 2.0 = 0.50."
  ],
  "note": "The centered scale and code representative are invented."
},
      after:"The first decode recovers the scale units. The second uses those units to decode a different object, the weight. Applying the normalized weight code before recentering the scale would give the wrong result."
    },
    {heading:"Why tiny adapters do not make tiny activations",
      page:4,ref:"§2–3 · Memory Requirement of PEFT and QLoRA Finetuning",
      text:"The paper’s LLaMA 7B example reports about 26 MB of adapter parameters and 567 MB of LoRA input gradients. Checkpointing lets the latter average 18 MB per sequence. This illustrates how a small trainable update can still depend on a large training working set.",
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
    "Start with the 26 MB parameter count.",
    "Include 567 MB of LoRA input gradients before checkpointing.",
    "With checkpointing, the latter averages 18 MB per sequence."
  ],
  "note": "The values describe the reported setup and its per-sequence checkpointed average."
},
      after:"The learned adapter parameter file and its working gradients describe different memory costs. Checkpointing changes what is held versus recomputed during backpropagation."
    },
    {heading:"What is actually paged during a memory spike?",
      page:5,ref:"§3 · Paged Optimizers",
      text:"A frozen model and its active computation leave room for two optimizer pages. A larger batch momentarily needs part of that space. Move one optimizer page to CPU memory, and later move the next if pressure rises further. It can return when required for the update.",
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
    "Both state pages initially occupy GPU memory.",
    "Move one to CPU when working tensors expand.",
    "Move another when pressure rises again."
  ],
  "note": "Each tile represents an invented optimizer state page under changing pressure."
},
      after:"Paging changes the current home of a state page. It neither shrinks the active computation nor gets rid of the state."
    },
    {heading:"Look past the average five-shot score",
      page:8,ref:"§4–5 · Table 4",
      text:"LLaMA 7B on FLAN v2 gives 45.6 for bfloat16 LoRA and 44.5 for NF4 with double quantization. At 65B the pair is 62.5 and 63.9. The mean across eight settings is 53.0 and 53.1.",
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
    "The 7B FLAN v2 NF4 run is 1.1 points lower.",
    "The 65B FLAN v2 NF4 run is 1.4 points higher.",
    "The reported averages differ by 0.1 point."
  ],
  "note": "The six numbers are Table 4 five-shot MMLU values."
},
      after:"The average can stay close while a particular size and training dataset favors one format. Check the relevant cell before applying the aggregate conclusion."
    }
  ]
};
