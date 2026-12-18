export default {
  reading:{"title": "LLaMA-Factory Documentation · WebUI", "url": "https://llamafactory.readthedocs.io/en/latest/getting_started/webui.html", "lesson": "Find the model, data and training controls in the WebUI screenshot. Our token exercise follows what those selections do to one training record before a recipe reaches the optimizer."},
  sections:[
    {heading:"The same ticket can become different training targets",
      page:4,ref:"§4.2 · Data Worker and Table 3",
      text:"Take an invented support exchange with a user asking about hours and an assistant answering nine. A tokenizer gets the role-marked text. A supervised recipe can mask the prefix so the loss grades reply tokens only, or can include both the prompt and reply in the training objective. Step through the same sequence and see which tokens contribute loss. The input format can be identical while the set of targets changes.\nMasking a token for loss means skipping its contribution to the training grade. It can still influence what the model predicts next because it remains present as input context. Track that difference when the user’s question stops contributing loss but continues to guide the assistant reply.",
      figure:{
 label:'Mask walkthrough',min:1,max:3,step:1,value:2,h:247,
 alt:'A role-tagged support exchange shifts from serialized tokens to reply-only loss and then all-content training loss.',
 note:'Invented formatting and simplified token boundaries. The toy illustrates a choice in supervised training, rather than a claim about one tokenizer.',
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
      after:"Changing the mask changes the signal even when the base model, optimizer and dataset records match. For fair comparisons, record the template and the training target convention."
    },
    {heading:"Why pairwise training stores both replies",
      page:4,ref:"§4.2 · Table 3, Pairwise data",
      text:"A ticket asks when the library opens. One reply answers nine directly. A second gives an unrelated postcode. A paired-preference example stores both responses under the same question so the training method can judge relative preference. In supervised fine-tuning a chosen response could instead be a single target. Saving only the preferred reply removes information about the particular contrast.\nThe preferred answer and rejected answer can contain the same tone and many of the same words. What gives the pair value is the shared question plus the agreement that one continues it more usefully. A reversed label changes the direction of that learning signal.",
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
    "Duplicate the same user question as context for both candidate replies.",
    "Record a helpful hours answer and a less helpful location detail.",
    "Label which reply is preferred and supply both to the training routine."
  ],
  "note": "The contents are invented. Table 3 illustrates distinct dataset structure for preference and supervised objectives."
},
      after:"Normalizing the data is consequential because a reversed chosen and rejected field trains the opposite quality preference. The trainer’s data type has to match the objective."
    },
    {heading:"What GaLore compresses is different from QLoRA",
      page:5,ref:"§4.2 · Parameter-efficient fine-tuning",
      text:"In LoRA, trainable factors describe a weight correction while a base matrix is frozen. QLoRA also compresses the frozen base. GaLore projects a large gradient into fewer coordinates for optimizer state and updates, then projects an update back to model weights. For an invented gradient of size 1,000 by 1,000, keeping one dimension at rank 32 changes where the saved state lives.\nA gradient describes how the loss would change if weights moved. Compressing its representation for the optimizer changes the working state of training. Compressing a frozen weight matrix changes how the pretrained values are stored and read. These can save memory in different parts of the run.",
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
    "LoRA learns a compact correction and keeps the large base weights fixed.",
    "QLoRA stores those fixed base weights in a lower-precision representation as well.",
    "GaLore preserves dense weight updates while using low-dimensional projections in the optimizer."
  ],
  "note": "The colors point to different parts of the training pipeline rather than representing a shared memory measurement."
},
      after:"Table 4 shows GaLore with a full model’s trainable count even while its memory cost is below full tuning. The number of trained weights and the size of gradient-related state measure different things."
    },
    {heading:"Read the benchmark conditions before comparing memory",
      page:6,ref:"§5.1 · Table 4",
      text:"The framework compares training memory and throughput across Gemma-2B, Llama2-7B and Llama2-13B. For the 7B column, LoRA’s 16.32 GB is larger than QLoRA’s 7.52 GB, yet its reported throughput is about 1,954 versus 1,579 tokens a second. With the 13B model, QLoRA uses 12.61 GB and LoRA 30.09 GB. Your batch and checkpointing policy can change the gap.\nStart each frame by checking which model size or resource it shows. The bar lengths compare the two methods within that frame. A six-gigabyte difference and a throughput ratio describe different outcomes of the recipe, even when both values are normalized to a baseline.",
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
    "At seven billion, the two peak memory measurements are 16.32 and 7.52 GB.",
    "Those two runs process about 1,954 and 1,579 training tokens per second.",
    "At thirteen billion the two peak memory measurements are 30.09 and 12.61 GB."
  ],
  "note": "Normalized to the LoRA result in each Table 4 comparison. The same percentage unit describes different resources."
},
      after:"The table gives a matched comparison of specific recipes. It cannot say that the same precision change improves both memory and speed."
    },
    {heading:"One adaptation can win a metric and lose another job",
      page:7,ref:"§5.2 · Table 5",
      text:"Table 5 averages ROUGE-1, ROUGE-2 and ROUGE-L on the evaluated generation tasks. For Llama3-8B, QLoRA leads LoRA on CNN/Daily Mail and XSum by 0.64 and 0.31 points. On AdGen, LoRA scores 21.44 and QLoRA 21.20. The tasks ask for different kinds of generation, and averaging overlap measures does not make their scores interchangeable.\nAverages over ROUGE variants combine several kinds of wording overlap for one task. They do not convert the three test datasets into interchangeable measures of reply quality. Choose which result matters by matching the held-out task to the use case.",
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
    "On CNN/Daily Mail summarization, QLoRA is ahead by 0.64 points.",
    "On XSum summarization, QLoRA leads by 0.31 points.",
    "On advertisement generation, LoRA is higher by 0.24 points."
  ],
  "note": "All values are for Llama3-8B in Table 5. Compare recipe differences within the named task."
},
      after:"A common training framework can hold the recipe visible across tasks without erasing those task differences. Inspect examples when overlap misses something users care about."
    }
  ]
};
