export default {
  reading:{"title": "Weaviate · Overview of Late Interaction Retrieval Models", "url": "https://weaviate.io/blog/late-interaction-overview", "lesson": "Compare the full-interaction and late-interaction diagrams, then look at the single-vector versus multi-vector storage chart. Our example shows why ColBERT does an approximate token search before computing complete document scores."},
  sections:[
    {heading:"How candidate pruning can miss the highest sum",
      page:6,ref:"§3.6 · End-to-End Retrieval",
      text:"Two invented query vectors give A [0.95, 0.10], B [0.10, 0.95] and C [0.81, 0.82]. Full scores are 1.05, 1.05 and 1.63. Take only one token hit from each query and the pool contains A and B, losing C despite its larger sum.",
      figure:{
 label:'Hits per query vector',min:1,max:3,step:1,value:2,h:276,
 alt:'Bars for three document MaxSim totals become available as more nearest token hits enter the candidate pool.',
 note:"The toy scores make a candidate-recall failure explicit.",
 draw(v,g){
  const names=['Passage A','Passage B','Passage C'], vals=[1.05,1.05,1.63];
  let svg=g.text(320,29,'Which documents can refinement score?',25);
  names.forEach((t,i)=>{
   const y=53+i*55,active=i<2||v>=2,ink=i===2?'#00796e':'#235cb4';
   svg+=g.text(156,y+26,t,22,ink,600,'end')+g.rect(173,y,257*vals[i],35,active?ink:'#f6f5fb',6)
    +g.text(557,y+26,active?vals[i].toFixed(2):'Missed',21,ink);
  });
  for(let i=0;i<3;i++)svg+=g.circle(261+59*i,242,10,i<v?'#6141c8':'#e6ddff');
  return svg;
 },
 readout(v){return ['Top one selects A for one vector and B for the other. C is missing.','Top two admits C. Its summed 1.63 beats both 1.05 competitors.','Top three keeps all three. Extra token hits repeat IDs but do not change the full-score winner.'][v-1];}
},
      after:"Increasing the lookup depth can include C and let full scoring reveal its broader coverage. Re-ranking still cannot score a document omitted from the retrieval stage."
    },
    {heading:"Why cosine becomes an ordinary dot product",
      page:4,ref:"§3.2 · Query and Document Encoders",
      text:"Raw vectors [3, 4] and [0, 2] have dot product 8. Divide them by lengths five and two to get [0.6, 0.8] and [0, 1]. The normalized dot product is 0.8. Doubling the second vector raises the raw comparison but leaves the normalized score unchanged.",
      figure:{
  "kind": "grid",
  "label": "Two ways to compare vectors",
  "names": [
    "Raw dot",
    "Unit dot"
  ],
  "frames": [
    [
      [
        8,
        null
      ],
      [
        null,
        null
      ]
    ],
    [
      [
        8,
        0.8
      ],
      [
        16,
        null
      ]
    ],
    [
      [
        8,
        0.8
      ],
      [
        16,
        0.8
      ]
    ]
  ],
  "captions": [
    "The raw dot product is 8.",
    "Unit-normalizing the original vectors gives 0.8.",
    "Doubling one raw vector raises the raw score to 16 but still gives cosine 0.8."
  ],
  "note": "The coordinates are invented and illustrate normalization without a separate scale.",
  "rows": [
    "Small doc",
    "Scaled"
  ]
},
      after:"Unit normalization makes dot products compare direction rather than overall scale. This is why a cosine implementation can use ordinary dot products on stored normalized features."
    },
    {heading:"Why the query’s mask slots are useful",
      page:4,ref:"§3.2 · Query augmentation",
      text:"Masked query positions also produce contextual vectors. For hiking boots, a learned vector could capture an extra clue related to rain, without typing that word. Once encoded, those slots use the same MaxSim procedure as ordinary query tokens. Documents do not add those augmentation slots.",
      figure:{
  "kind": "tokens",
  "label": "Contextual query slots",
  "names": [
    "Q",
    "Waterproof",
    "Hiking",
    "Boots",
    "Mask one",
    "Mask two"
  ],
  "frames": [
    [
      1,
      1,
      1,
      1,
      0,
      0
    ],
    [
      2,
      2,
      2,
      2,
      1,
      1
    ],
    [
      2,
      2,
      2,
      2,
      4,
      4
    ]
  ],
  "captions": [
    "Mark the positions for the typed tokens and query marker.",
    "Add both mask positions before BERT encodes the query.",
    "Encode all query positions and use the mask vectors in the MaxSim rows too."
  ],
  "note": "The suggested rain clue is invented. Contextual features supply the actual matches."
},
      after:"The diagram marks locations where learned expansion vectors appear. It does not identify an exact natural language meaning for any one mask."
    },
    {heading:"Why indexing cost grows with vectors and dimensions",
      page:9,ref:"§4.5 · Table 4 and Figure 6",
      text:"With 100 token vectors and 128 float32 coordinates each, store 51,200 raw bytes. With 24 coordinates and two bytes each, store 4,800. The compact alternative is 9.38% of the larger example. Reported ColBERT settings use 286 and 27 GiB and get 34.9 and 33.9 MRR@10.",
      figure:{
  "kind": "bars",
  "label": "Percent of larger setting",
  "names": [
    "128 × 4B",
    "24 × 2B"
  ],
  "frames": [
    [
      100,
      9.38
    ],
    [
      100,
      9.44
    ],
    [
      100,
      97.13
    ]
  ],
  "captions": [
    "The toy raw vectors use 51,200 and 4,800 bytes.",
    "The reported footprint comparison is 286 and 27 GiB.",
    "The corresponding cosine MRR@10 scores are 34.9 and 33.9."
  ],
  "note": "Each frame normalizes the compact value to the larger configuration for the corresponding measure."
},
      after:"Lower dimensionality and fewer bytes per number affect memory at every stored token. The service also needs metadata and index structures. Relevance changes under the selected configuration."
    },
    {heading:"The training pairs turn matching into a distinction",
      page:5,ref:"§3.3 · Late interaction and ranking loss",
      text:"Pair the footwear query with a relevant rainy-hike passage and an ordinary shoe page. Give their scores 1.6 and 1.1. A two-way softmax gives the relevant passage about 0.62; raise its score to 2.1 and the probability grows to about 0.73.",
      figure:{
  "kind": "bars",
  "label": "Positive vs negative",
  "names": [
    "Relevant",
    "Distractor"
  ],
  "frames": [
    [
      1.1,
      1.1
    ],
    [
      1.6,
      1.1
    ],
    [
      2.1,
      1.1
    ]
  ],
  "captions": [
    "At equal scores each passage gets half of the pair probability.",
    "The toy positive leads by 0.5 and gets about 0.62 probability.",
    "A one-point gap gives the positive about 0.73."
  ],
  "note": "The scores illustrate training with a relevant and negative passage."
},
      after:"The loss favors ranking the relevant passage above the negative. Its score is built from useful token matches rather than from the presence of exactly the same typed words."
    }
  ]
};
