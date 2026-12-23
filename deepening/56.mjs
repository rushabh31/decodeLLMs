export default {
  reading:{"title": "Hugging Face · Massive Text Embedding Benchmark", "url": "https://huggingface.co/blog/mteb", "lesson": "Use the task taxonomy and speed benchmark diagrams together. Our examples show why comparing a model’s score within the intended task tells you something a single leaderboard average can hide."},
  sections:[
    {heading:"Same first answer, different ranking quality",
      page:4,ref:"§3.2 · Retrieval",
      text:"Both toy search lists return a useful document first. Move the second useful result from rank two down the list. Reciprocal rank remains 1 because the first relevant rank does not change. Discounted gain falls because the second relevant result arrives later.",
      figure:{
 label:'Second match rank',min:2,max:6,step:1,value:4,h:271,
 alt:'The second of two relevant documents moves through six ranks while reciprocal rank stays fixed and normalized discounted gain falls.',
 note:"The toy uses two binary relevant results and holds the first at rank one.",
 draw(v,g){
  const d=(1+1/Math.log2(1+v))/(1+1/Math.log2(3));
  let svg=g.text(320,28,'Two useful documents in a ranked list',25);
  for(let j=1;j<=6;j++){
   const x=73+98*(j-1),active=j===1||j===v;
   svg+=g.rect(x-40,55,80,52,active?'#c8f2e6':'#f6f5fb',9)+g.text(x,91,String(j),24,active?'#00796e':'#61667a');
  }
  return svg+g.rect(178,134,395,36,'#235cb4',6)+g.text(163,160,'RR',23,'#235cb4',600,'end')
   +g.rect(178,190,395*d,36,'#6141c8',6)+g.text(163,216,'nDCG',23,'#6141c8',600,'end')
   +g.text(320,258,'nDCG '+d.toFixed(3)+' · reciprocal rank 1.000',23);
 },
 readout(v){const d=(1+1/Math.log2(1+v))/(1+1/Math.log2(3));return 'The second useful result is at position '+v+'. Normalized discounted gain is '+d.toFixed(3)+', while reciprocal rank is still 1.';}
},
      after:"The first measure rewards the ability to find one useful passage quickly. The other also rewards more relevant passages near the top, which matters when a user needs both reports."
    },
    {heading:"When a neighbor becomes a translated pair",
      page:3,ref:"§3.2 · Bitext mining",
      text:"Retrieve a translation of “ramp is shut.” Begin with cosine 0.80 for its translation, 0.78 for a repair report and 0.12 for unrelated text. Bring the topically related report to 0.83 and it outranks the actual translation. In the final example the true translation climbs to 0.87 and wins again.",
      figure:{
  "kind": "bars",
  "label": "Toy translation matches",
  "names": [
    "Translation",
    "Topic match",
    "Unrelated"
  ],
  "frames": [
    [
      0.8,
      0.78,
      0.12
    ],
    [
      0.8,
      0.83,
      0.12
    ],
    [
      0.87,
      0.82,
      0.12
    ]
  ],
  "captions": [
    "The translation leads the topical match by 0.02.",
    "The topical report overtakes the translation.",
    "A higher translation score restores the correct match."
  ],
  "note": "The similarities are invented and show which candidate ranks first."
},
      after:"Bitext mining grades finding correct pairs, rather than whether the matching text shares the topic. F1 balances restoring known translations with avoiding false proposed pairs."
    },
    {heading:"Why a trained classifier can read a muddled cluster",
      page:3,ref:"§3.2 · Classification and clustering",
      text:"Place door issues and leaks in two vertical columns. If the top and bottom clusters are far apart, distance-based clustering can group by vertical position. A classifier trained on category labels learns that the horizontal coordinate carries the desired split.",
      figure:{
  "kind": "grid",
  "label": "Inspect the geometry",
  "names": [
    "Left",
    "Right"
  ],
  "frames": [
    [
      [
        1,
        1
      ],
      [
        null,
        null
      ]
    ],
    [
      [
        1,
        1
      ],
      [
        2,
        2
      ]
    ],
    [
      [
        1,
        2
      ],
      [
        1,
        2
      ]
    ]
  ],
  "captions": [
    "Start with a row of neighbors in the fixed geometry.",
    "Distance can complete a horizontal grouping.",
    "Labeled examples let the classifier learn the vertical categories."
  ],
  "note": "The grid stands in for an invented two-dimensional embedding space.",
  "rows": [
    "Top",
    "Bottom"
  ]
},
      after:"Neither method receives new vectors when the grouping changes. The supervision and objective tell the methods which boundary to choose."
    },
    {heading:"Why task-weighted and dataset-weighted summaries differ",
      page:5,ref:"Table 1 and §4.2 · Aggregation",
      text:"Three retrieval datasets give 40, 50 and 60. A summarization dataset gives 90. The average of all four values is 60. If each task receives one vote, first average retrieval to 50 and then combine 50 and 90 into 70.",
      figure:{
  "kind": "bars",
  "label": "Two summaries",
  "names": [
    "Retrieval",
    "Summarize",
    "Aggregate"
  ],
  "frames": [
    [
      50,
      90,
      0
    ],
    [
      50,
      90,
      60
    ],
    [
      50,
      90,
      70
    ]
  ],
  "captions": [
    "Read per-task scores 50 and 90.",
    "Weighting all four datasets equally gives 60.",
    "Equal weight for the two tasks gives 70."
  ],
  "note": "The four values illustrate dataset- versus task-weighted averages."
},
      after:"The summarization number gets one quarter of the dataset average but half of the task average. Choose the aggregation that expresses the relative importance intended for the report."
    },
    {heading:"The best multilingual result can depend on the language pair",
      page:8,ref:"§4.3–4.4 · Figure 5",
      text:"One toy embedding model scores 0.86 for English–French and 0.59 for English–Polish; a second gives 0.78 and 0.71. Keeping only the Polish column changes the preferred model. Figure 5 breaks down multilingual results and the paper reports strong bitext mining for LaBSE.",
      figure:{
  "kind": "grid",
  "label": "Toy language-pair scores",
  "names": [
    "EN–FR",
    "EN–PL",
    "FR–PT"
  ],
  "frames": [
    [
      [
        0.86,
        0.59,
        0.77
      ],
      [
        null,
        null,
        null
      ]
    ],
    [
      [
        0.86,
        0.59,
        0.77
      ],
      [
        0.78,
        0.71,
        0.7
      ]
    ],
    [
      [
        null,
        0.59,
        null
      ],
      [
        null,
        0.71,
        null
      ]
    ]
  ],
  "captions": [
    "The first model leads on the first pair.",
    "The second model improves on the Polish pair.",
    "Holding only Polish gives 0.59 versus 0.71."
  ],
  "note": "The pair-level values are invented examples, separate from Figure 5’s measurements.",
  "rows": [
    "Model A",
    "Model B"
  ]
},
      after:"An average can hide the comparison that actually matches an archive’s language pair. Inspect direction and language coverage before picking an index."
    }
  ]
};
