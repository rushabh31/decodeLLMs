export default {
  reading:{"title": "Weaviate · Overview of Late Interaction Retrieval Models", "url": "https://weaviate.io/blog/late-interaction-overview", "lesson": "Compare the full-interaction and late-interaction diagrams, then look at the single-vector versus multi-vector storage chart. Our example shows why ColBERT does an approximate token search before computing complete document scores."},
  sections:[
    {heading:"How candidate pruning can miss the highest sum",
      page:6,ref:"§3.6 · End-to-End Retrieval",
      text:"For two invented query vectors, document A has MaxSim scores 0.95 and 0.10, B has 0.10 and 0.95, and C has 0.81 and 0.82. Full scoring ranks C first at 1.63. Suppose each vector’s global search gets only its best document token. It selects A and B, so C cannot be recovered later. Increase how many hits each vector contributes and watch the refinement stage gain access to C.\nThe first search compares document tokens from the whole collection one query vector at a time. C never supplies the single best token in either row. Its advantage appears only when the two good matches are added together, which the second stage can do once C enters the candidate list.",
      figure:{
 label:'Hits per query vector',min:1,max:3,step:1,value:2,h:276,
 alt:'Bars for three document MaxSim totals become available as more nearest token hits enter the candidate pool.',
 note:'The toy assumes one pertinent top hit per document and token. Real candidate union deduplicates passage IDs after collecting token hits.',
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
      after:"The real first-stage search uses an approximate index over token embeddings. The toy uses exact top hits to isolate candidate truncation from approximation error."
    },
    {heading:"Why cosine becomes an ordinary dot product",
      page:4,ref:"§3.2 · Query and Document Encoders",
      text:"Take two invented token vectors [3, 4] and [0, 2]. Their dot product is 8, but their lengths are 5 and 2. Divide each vector by its own length and the dot product becomes 0.8, the cosine similarity. This makes differently scaled raw features comparable. If a document vector doubles in length without changing its direction, its normalized vector still has the same angle.\nThe dot product multiplies corresponding coordinates and adds the products. For [3, 4] and [0, 2] that is 3 × 0 + 4 × 2. Normalizing makes the second list [0, 1] and the first [0.6, 0.8], so the same rule returns 0.8.",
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
    "The unnormalized dot product for the small document vector is eight.",
    "Doubling that document vector doubles the raw value without altering its direction.",
    "Once both token vectors are normalized, each dot product is the same cosine similarity."
  ],
  "note": "Toy two-dimensional vectors. Real token vectors contain many projected coordinates.",
  "rows": [
    "Small doc",
    "Scaled"
  ]
},
      after:"ColBERT projects into a smaller dimension and normalizes its output embeddings. Both decisions change what is stored and how quickly similarities can be computed."
    },
    {heading:"Why the query’s mask slots are useful",
      page:4,ref:"§3.2 · Query augmentation",
      text:"The query encoder pads its input with masked positions to a fixed length. Those masked positions still receive contextual representations from the query. A model might learn a soft extra clue for “waterproof hiking boots,” for example something correlated with mud or rain. That vector can score against passage tokens without ever appearing as an explicit search word. The document encoder does not add these same slots.\nA mask slot is a reserved input position for which the model still emits a contextual vector. The diagram’s extra clues therefore enter the same matching procedure as typed query terms. A displayed tag such as “Mask one” does not assert which concept the learned vector actually represents.",
      figure:{
  "kind": "tokens",
  "label": "Contextual query slots",
  "names": [
    "Q",
    "Sealed",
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
    "Read the actual query text after a marker that identifies its role.",
    "Add masked positions to the encoder input and let self-attention contextualize them.",
    "Include resulting vectors when finding a strongest matching passage token for each query position."
  ],
  "note": "The clue paraphrase is schematic. Learned augmentation does not have to correspond to literal vocabulary terms."
},
      after:"This is query augmentation through learned features. It is flexible enough to help or hurt depending on what the extra vector emphasizes and what candidates the first stage retrieves."
    },
    {heading:"Why indexing cost grows with vectors and dimensions",
      page:9,ref:"§4.5 · Table 4 and Figure 6",
      text:"For a toy document containing 100 included token positions, storing 128 float32 coordinates per token needs 51,200 bytes for raw vectors. Using 24 coordinates at 2 bytes needs 4,800 bytes. Extra metadata and index structures cost more. Table 4 compares reported footprints of 286 GiB and 27 GiB for corresponding cosine reranking settings, with MRR@10 changing from 34.9 to 33.9.\nThe 2-byte representation saves storage for every coordinate, while the projection to 24 coordinates saves by storing fewer of them. Both can affect quality before the final ranking. The index comparison matters because the savings multiply across all included tokens in a large collection.",
      figure:{
  "kind": "bars",
  "label": "Percent of larger setting",
  "names": [
    "128 × 4b",
    "24 × 2b"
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
    "One hundred stored token vectors need 51,200 or 4,800 bytes in the toy calculation.",
    "The paper reports footprints of 286 and 27 GiB for the MS MARCO index.",
    "The corresponding cosine reranking MRR@10 scores are 34.9 and 33.9."
  ],
  "note": "The compact configuration’s values are normalized to the larger configuration in each frame."
},
      after:"Compute both dimensions of the trade-off. Footprint shrinks substantially, while the relevance metric drops one reported point in that setup."
    },
    {heading:"The training pairs turn matching into a distinction",
      page:5,ref:"§3.3 · Training ColBERT",
      text:"Train on a query, a relevant passage and a negative passage. In a toy pairing, the good passage totals 1.6 and the bad one totals 1.1. A two-way softmax gives the positive probability exp(1.6)/(exp(1.6)+exp(1.1)), about 0.62. If the good score rises to 2.1 while the other stays fixed, the probability rises to about 0.73. The loss favors that larger gap.\nA relevant training passage might describe hiking boots in rain, while the negative candidate only describes ordinary walking shoes. The loss compares their full match scores. Raising a useful token similarity can lower the loss if it raises the relevant passage relative to the distractor.",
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
    "At equal scores the pairwise comparison gives each passage half the probability.",
    "The relevant passage opens a half-point lead and receives about 62 percent.",
    "A one-point lead raises the relevant passage’s comparison probability to about 73 percent."
  ],
  "note": "Invented scores demonstrate the pairwise softmax used to fine-tune the encoders."
},
      after:"These are relevance training scores rather than calibrated probabilities over a production index. The training objective changes the encoders before they are used to create the cached document vectors."
    }
  ]
};
