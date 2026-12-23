export default {
  reading:{"title": "LLaMA-Factory Documentation · WebUI", "url": "https://llamafactory.readthedocs.io/en/latest/getting_started/webui.html", "lesson": "Find the model, data and training controls in the WebUI screenshot. Our token exercise follows what those selections do to one training record before a recipe reaches the optimizer."},
  sections:[
    {heading:"The same ticket can become different training targets",
      page:4,ref:"§4.2 · Data Worker and Table 3",
      text:"Serialize the toy question and answer with role markers. Then choose whether training grades the reply alone or both the question and reply content. Both procedures can pass the same token IDs through the model.",
      figure:{
 label:'Mask walkthrough',min:1,max:3,step:1,value:2,h:247,
 alt:'A role-tagged support exchange shifts from serialized tokens to reply-only loss and then all-content training loss.',
 note:"The highlighted positions mark which tokens supply supervised loss.",
 draw(v,g){
  const names=['User','Hours?','Assistant','Nine','End'];
  let svg=g.text(320,31,'One ticket, same serialized text',24);
  names.forEach((t,i)=>{
   const x=68+i*126,active=v===2?i>=3:v===3?i!==0&&i!==2:false;
   svg+=g.rect(x-58,61,116,54,active?'#c8f2e6':'#f6f5fb',9)+g.text(x,95,t,21,active?'#00796e':'#235cb4');
   if(active)svg+=g.circle(x,138,9,'#00796e');
  });
  return svg+g.text(320,205,['Serialize roles and content','Grade the answer tokens','Grade question and answer content'][v-1],24);
 },
 readout(v){return ['The model’s template maps the two conversation roles into a shared sequence.','Two positions contribute loss here. The prompt provides context without its words becoming targets.','Three positions contribute loss, including the question content. The actual token sequence is unchanged.'][v-1];}
},
      after:"Masking the user’s question for loss leaves it available as context. The reply can still depend on the question and the special tokens."
    },
    {heading:"Why pairwise training stores both replies",
      page:4,ref:"§4.2 · Table 3, Pairwise data",
      text:"The chosen reply says the library opens at nine. The rejected one gives a postcode unrelated to the question. Store both beneath the same prompt so the trainer can learn from their order.",
      figure:{
  "kind": "tokens",
  "label": "Pairwise record",
  "names": [
    "One query",
    "Nine",
    "Postcode",
    "Preference"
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
      3,
      0
    ],
    [
      2,
      2,
      3,
      4
    ]
  ],
  "captions": [
    "Keep the library’s question with speaker roles intact.",
    "Place two alternatives under the same request.",
    "Record which one the preference loss should favor."
  ],
  "note": "The invented messages show a paired preference record."
},
      after:"A single supervised target can reproduce the opening hour. It no longer says how the chosen answer compares with the particular postcode reply."
    },
    {heading:"What GaLore compresses is different from QLoRA",
      page:5,ref:"§4.3 · Trainer, parameter-efficient fine-tuning",
      text:"LoRA trains factors while keeping the pretrained base matrix frozen. QLoRA additionally compresses that base. GaLore can project a full 1,000 × 1,000 gradient into a subspace of rank 32 for optimizer work, then bring the update back to the original weights.",
      figure:{
  "kind": "tokens",
  "label": "What the recipe compresses",
  "names": [
    "Base weights",
    "Weight delta",
    "Grad. state"
  ],
  "frames": [
    [
      0,
      1,
      0
    ],
    [
      4,
      2,
      0
    ],
    [
      2,
      0,
      4
    ]
  ],
  "captions": [
    "Begin with a base matrix and its update needs.",
    "LoRA and QLoRA change how selected weights and corrections are stored.",
    "GaLore compresses the gradient representation used by the optimizer."
  ],
  "note": "The gradient shape and rank are a toy illustration of projection."
},
      after:"The changed representation in GaLore belongs to gradient and optimizer state rather than to a compressed fixed backbone. Both save memory where different tensors would otherwise be costly."
    },
    {heading:"Read the benchmark conditions before comparing memory",
      page:6,ref:"§5.1 · Table 4",
      text:"Relative to LoRA, QLoRA uses 46.1% of the memory and gives 80.8% of the throughput for 7B. At 13B, 12.61 GB versus 30.09 GB gives 41.9% of the memory. Compare within a frame’s model size and unit.",
      figure:{
  "kind": "bars",
  "label": "Percent of LoRA baseline",
  "names": [
    "LoRA",
    "QLoRA"
  ],
  "frames": [
    [
      100,
      46.1
    ],
    [
      100,
      80.8
    ],
    [
      100,
      41.9
    ]
  ],
  "captions": [
    "At 7B the QLoRA memory is 46.1% of LoRA’s.",
    "At 7B the relative throughput is 80.8%.",
    "At 13B the relative memory is 41.9%."
  ],
  "note": "Bars use LoRA as 100% within each reported comparison."
},
      after:"Peak memory and throughput can move differently. Settings such as effective batching, precision and checkpointing can change the practical difference for another run."
    },
    {heading:"One adaptation can win a metric and lose another job",
      page:7,ref:"§5.2 · Table 5",
      text:"The Llama3-8B comparisons average ROUGE-1, ROUGE-2 and ROUGE-L for each task. LoRA and QLoRA score 23.48/24.12 on CNN/Daily Mail, 30.63/30.94 on XSum, and 21.44/21.20 on AdGen.",
      figure:{
  "kind": "bars",
  "label": "Reported mean ROUGE",
  "names": [
    "LoRA",
    "QLoRA"
  ],
  "frames": [
    [
      23.48,
      24.12
    ],
    [
      30.63,
      30.94
    ],
    [
      21.44,
      21.2
    ]
  ],
  "captions": [
    "CNN/Daily Mail favors QLoRA by 0.64.",
    "XSum favors QLoRA by 0.31.",
    "AdGen favors LoRA by 0.24."
  ],
  "note": "These are reported within-task ROUGE averages in LoRA, QLoRA order."
},
      after:"The last row reverses the method ordering. Evaluate with the generation task most like the intended job, since aggregating ROUGE variants within a row does not equate different tasks."
    }
  ]
};
