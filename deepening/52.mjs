export default {
  reading:{"title": "Hugging Face PEFT · Soft Prompts", "url": "https://huggingface.co/docs/peft/main/en/conceptual_guides/prompting", "lesson": "Compare the prefix-tuning and prompt-tuning diagrams. Look for the difference between feeding a vector into the embedding layer and supplying trainable context directly across layers."},
  sections:[
    {heading:"A learned prefix supplies keys and values, too",
      page:4,ref:"§4.2 · Figure 2 and Equation 3",
      text:"At one layer in our toy catalogue writer, a query for the next description word reads a record value of 2 and then a learned prefix value of 8. Keep the record’s attention logit at zero. Raise the prefix slot’s logit from −2 to +2. Softmax turns both logits into shares and moves the combined value toward the prefix. This illustrates a layer interaction available even while the backbone weights stay frozen.\nAn attention logit is an unnormalized match score. Softmax exponentiates the scores and divides by their sum. At equal scores each value receives half the share, and the average of two and eight is five. Raising only the prefix score makes the larger value count for more.",
      figure:{
 label:'Prefix match score',min:-2,max:2,step:1,value:0,h:264,
 alt:'A prefix slot gains softmax share as its match score rises, bringing a weighted output closer to the prefix value.',
 note:'Invented single-head scalar example. Both slots are already visible, and their values stay fixed while only the prefix logit changes.',
 draw(v,g){
  const p=Math.exp(v)/(1+Math.exp(v)),out=2*(1-p)+8*p;
  return g.text(320,29,'Softmax share at one head',25)+g.rect(57,55,526*(1-p),40,'#235cb4',7)+g.rect(57+526*(1-p),55,526*p,40,'#6141c8',7)
   +g.text(163,132,'Record value 2',23,'#235cb4')+g.text(477,132,'Prefix value 8',23,'#6141c8')
   +g.line(120,176,520,176,'#a09aaf',2)+g.circle(120+400*p,176,13,'#00796e','white',3)
   +g.text(320,232,'Weighted value: '+out.toFixed(2),24,'#00796e');
 },
 readout(v){const p=Math.exp(v)/(1+Math.exp(v));return 'Prefix logit '+v+' gives '+(p*100).toFixed(1)+'% to value 8 and mixes to '+(2+6*p).toFixed(2)+'.';}
},
      after:"The real prefix is a set of layer activations, not a single style scalar. Changing the prefix can alter both what a head attends to and the values that it reads."
    },
    {heading:"Why a prefix can affect both encoding and decoding",
      page:4,ref:"§4.2 · Figure 2",
      text:"A causal generator can attend left, so positions placed before the record can influence record and answer alike. In an encoder–decoder model, the encoder processes the input before the decoder generates the answer. The paper supplies learned prefixes to both sides. An encoder prefix can change how “Station Road” is represented, while a decoder prefix can shape the wording as the answer is written.\nTrace the address through the encoder first. Its representation helps the decoder choose the words that describe the location. A decoder prefix can still influence formatting and emphasis, but it works with whatever representation the encoder already generated for the record.",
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
    "Load task context for the encoder before it reads the catalogue record.",
    "Build encoded record features and also load the decoder’s own learned context.",
    "Generate the listing using those features, decoder context and the words generated so far."
  ],
  "note": "The architecture supplies different context to the two networks. Their positions and gradients depend on the attention paths."
},
      after:"The receptive fields matter. A decoder-side prefix alone cannot retroactively change the frozen encoder’s representation of the input record."
    },
    {heading:"Move the continuous context after the input",
      page:8,ref:"§7.3 · Table 4",
      text:"The authors compare putting virtual activations before the record with infixing them between record and answer. In the causal model, an infix can affect generated words but sits too late to influence earlier record activations. This is like giving an editor the house style after they have finished reading and organizing the record. In Table 4, the full prefix scores 69.7 BLEU on E2E, whereas the length-ten infix scores 67.2.\nCausal attention prevents an earlier record token from seeing later positions. Move the learned slots between input and output and those slots can still influence generated words. They cannot go backward and change a representation the earlier part of the causal sequence had already made.",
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
    "An early prefix can be attended to while encoding the record and drafting the reply.",
    "An infix arrives after record activations were computed under causal order.",
    "Only later positions can see the late choice, giving a narrower route through the model."
  ],
  "note": "The diagram isolates causal information flow. The paper also reports different scores by infix length."
},
      after:"Placement alters who can attend to the conditioned information. The comparison is measured for the paper’s chosen models and generation tasks."
    },
    {heading:"How much do extra trainable layer slots help?",
      page:8,ref:"§7.1–7.2 · Figure 4 and Table 4",
      text:"Compare three E2E variants reported in Table 4. One optimized embedding-only position gives 48.1 BLEU, ten embedding-only positions give 62.2, and the full prefix gives 69.7. Each embedding-only vector needs the frozen network to derive its intermediate activations. The full parameterization gives later layers more direct flexibility. Figure 4 independently studies prefix length and finds a peak at different lengths for table-to-text and summarization.\nMore embedding positions give the frozen model more vectors from which to derive context. Directly setting prefix activations at multiple layers offers a separate control. Compare the increase in scores with these two changes in mind, rather than attributing every gain to length.",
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
    "An embedding-only prefix with one position scores 48.1 BLEU.",
    "Increasing the embedding-only length to ten positions raises the result to 62.2.",
    "The full prefix reaches 69.7 with learned layer activations."
  ],
  "note": "Table 4 values. Missing conditions are revealed from left to right; zero bars before reveal are not reported measurements."
},
      after:"More trainable positions can improve fit and still overfit beyond a useful length. Length and permitted layers are different choices."
    },
    {heading:"Out-of-topic splits change what you learn from a score",
      page:7,ref:"§6.3 · Table 3",
      text:"The news-to-sports XSUM split uses news material for training and reserves sports articles for testing. Another split trains on world, UK and business news and evaluates remaining news categories. Table 3 shows a news-to-sports ROUGE-L of 31.51 for prefix-tuning and 30.26 for full tuning. On within-news the scores are 31.47 and 31.15. The shift changes the size of the comparison gap.\nThe two split scores describe separate questions. A news-trained model asked for a sports summary faces a different change of topic from a model moving between news categories. ROUGE-L compares shared subsequences of words with reference summaries, so the gap indicates an overlap difference on the corresponding set.",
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
    "News-to-sports evaluation gives prefix-tuning the larger score of the two approaches.",
    "Within-news extrapolation gives a smaller margin under a different held-out geographic and topic split.",
    "Switch the news-to-sports comparison to ROUGE-1 and see a smaller absolute gap."
  ],
  "note": "The first two frames use ROUGE-L and the final frame uses ROUGE-1. Compare bars within each frame."
},
      after:"The paper interprets its extrapolation results alongside near-parity and modest shortfalls on other tests. Holding out examples and holding out whole topic families probe different behavior."
    }
  ]
};
