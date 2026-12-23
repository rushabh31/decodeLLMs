export default {
  reading:{"title": "Hugging Face PEFT · Soft Prompts", "url": "https://huggingface.co/docs/peft/main/en/conceptual_guides/prompting", "lesson": "Compare the prefix-tuning and prompt-tuning diagrams. Look for the difference between feeding a vector into the embedding layer and supplying trainable context directly across layers."},
  sections:[
    {heading:"A learned prefix supplies keys and values, too",
      page:4,ref:"§4.2 · Figure 2 and Equation 3",
      text:"Keep one record logit at zero and vary the prefix logit from −2 to +2. The record value is 2 and the prefix value is 8. When both logits are zero, the two weights are 0.5 and the mix is 5. A positive prefix logit shifts weight toward 8.",
      figure:{
 label:'Prefix match score',min:-2,max:2,step:1,value:0,h:264,
 alt:'A prefix slot gains softmax share as its match score rises, bringing a weighted output closer to the prefix value.',
 note:"The two logits and scalar values are invented representatives for one layer.",
 draw(v,g){
  const p=Math.exp(v)/(1+Math.exp(v)),out=2*(1-p)+8*p;
  return g.text(320,29,'Softmax share at one head',25)+g.rect(57,55,526*(1-p),40,'#235cb4',7)+g.rect(57+526*(1-p),55,526*p,40,'#6141c8',7)
   +g.text(163,132,'Record value 2',23,'#235cb4')+g.text(477,132,'Prefix value 8',23,'#6141c8')
   +g.line(120,176,520,176,'#a09aaf',2)+g.circle(120+400*p,176,13,'#00796e','white',3)
   +g.text(320,232,'Weighted value: '+out.toFixed(2),24,'#00796e');
 },
 readout(v){const p=Math.exp(v)/(1+Math.exp(v));return 'Prefix logit '+v+' gives '+(p*100).toFixed(1)+'% to value 8 and mixes to '+(2+6*p).toFixed(2)+'.';}
},
      after:"The backbone’s attention calculation is unchanged. Its inputs now include a learned key and value that can influence the output."
    },
    {heading:"Why a prefix can affect both encoding and decoding",
      page:4,ref:"§4.2 · Figure 2",
      text:"An encoder prefix can influence how the encoder represents the street and name. A decoder prefix then participates when generating the listing from those encoded rows and the answer prefix. The paper supplies learned context to both stacks in its encoder–decoder version.",
      figure:{
  "kind": "tokens",
  "label": "Two learned contexts",
  "names": [
    "Enc prefix",
    "Record",
    "Dec prefix",
    "Listing"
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
      2,
      4
    ]
  ],
  "captions": [
    "Start with learned context for the encoder.",
    "Process the record with those learned activations present.",
    "The decoder reads encoded input and its separate prefix."
  ],
  "note": "The arrangement redraws the two stacks using a toy café record."
},
      after:"Changing the decoder context alone can improve wording while leaving the encoding of the record the same. The offered prefix location determines which representations can be changed."
    },
    {heading:"Move the continuous context after the input",
      page:8,ref:"§7.3 · Table 4",
      text:"Move the learned activations after the record in a causal model. They still precede the answer, but the earlier record cannot see them. The full prefix gives 69.7 BLEU and the length-ten infix 67.2 in the reported E2E comparison.",
      figure:{
  "kind": "tokens",
  "label": "Move the learned slots",
  "names": [
    "Early slots",
    "Record",
    "Late slots",
    "Reply"
  ],
  "frames": [
    [
      1,
      2,
      0,
      2
    ],
    [
      0,
      2,
      1,
      2
    ],
    [
      4,
      2,
      3,
      2
    ]
  ],
  "captions": [
    "A prefix arrives before the record and the answer.",
    "An infix arrives after the record but before the answer.",
    "Both can affect decoding, while only the prefix can affect record states."
  ],
  "note": "The layout shows which side of the record holds the task vectors."
},
      after:"The position change affects which computations the task context can influence. The older record rows already formed before the infix reached the sequence."
    },
    {heading:"How much do extra trainable layer slots help?",
      page:8,ref:"§7.1–7.2 · Figure 4 and Table 4",
      text:"Table 4 gives 48.1 BLEU for one embedding-only position, 62.2 for ten and 69.7 for the full prefix. More embedding slots change the available input context. Activations at each layer give an additional control over how the frozen network uses the prefix.",
      figure:{
  "kind": "bars",
  "label": "Reported E2E BLEU",
  "names": [
    "Embed one",
    "Embed ten",
    "Full prefix"
  ],
  "frames": [
    [
      48.1,
      0,
      0
    ],
    [
      48.1,
      62.2,
      0
    ],
    [
      48.1,
      62.2,
      69.7
    ]
  ],
  "captions": [
    "One learned embedding gives 48.1 BLEU.",
    "Ten learned embeddings give 62.2.",
    "The full activation prefix gives 69.7."
  ],
  "note": "The scores belong to the reported E2E setups with different prefix parameterizations."
},
      after:"The jump from one to ten input positions and the jump to multiple-layer activations test distinct choices. Figure 4 separately checks the best prefix length for different tasks."
    },
    {heading:"Out-of-topic splits change what you learn from a score",
      page:7,ref:"§6.3 · Table 3",
      text:"On the XSUM news-to-sports split, full tuning scores 30.26 ROUGE-L and prefix-tuning 31.51. Within news the pair is 31.15 and 31.47. On the news-to-sports split, ROUGE-1 is 38.15 for full tuning and 39.23 for prefix-tuning. Keep the topic and overlap metric fixed when reading the gap.",
      figure:{
  "kind": "bars",
  "label": "Reported ROUGE",
  "names": [
    "Fine-tuning",
    "Prefix"
  ],
  "frames": [
    [
      30.26,
      31.51
    ],
    [
      31.15,
      31.47
    ],
    [
      38.15,
      39.23
    ]
  ],
  "captions": [
    "News-to-sports ROUGE-L gives 30.26 and 31.51.",
    "Within-news ROUGE-L gives 31.15 and 31.47.",
    "News-to-sports ROUGE-1 gives 38.15 and 39.23."
  ],
  "note": "The bars preserve full tuning then prefix-tuning order in Table 3."
},
      after:"ROUGE-L uses overlap with reference summaries. The relevant validation depends on which target topics are held out, rather than interpreting the pairs as a single difference independent of the split."
    }
  ]
};
