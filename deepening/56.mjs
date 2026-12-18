export default {
  reading:{"title": "Hugging Face · Massive Text Embedding Benchmark", "url": "https://huggingface.co/blog/mteb", "lesson": "Use the task taxonomy and speed benchmark diagrams together. Our examples show why comparing a model’s score within the intended task tells you something a single leaderboard average can hide."},
  sections:[
    {heading:"Same first answer, different ranking quality",
      page:4,ref:"§3.2 · Retrieval",
      text:"Both of our invented archive searches return a relevant ramp repair report at rank one. Each should also return a second relevant report. Move that second report down the list. Reciprocal rank remains one because the first relevant result is unchanged. Normalized discounted cumulative gain, the paper’s retrieval headline metric, declines because it gives additional useful results less credit at later ranks.\nReciprocal rank is one divided by the first relevant rank, which is fixed at one here. The discounted gain uses the ranks of both relevant results. That second result is why only one of the displayed bars shrinks when its position changes.",
      figure:{
 label:'Second match rank',min:2,max:6,step:1,value:4,h:271,
 alt:'The second of two relevant documents moves through six ranks while reciprocal rank stays fixed and normalized discounted gain falls.',
 note:'Toy binary relevance. All six positions are within the benchmark’s top-ten cutoff and rank one is always relevant.',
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
      after:"With two binary relevant items, the ideal sum is 1 + 1/log₂(3). At ranks one and four, the actual sum is 1 + 1/log₂(5), or about 88 percent of ideal."
    },
    {heading:"When a neighbor becomes a translated pair",
      page:3,ref:"§3.2 · Bitext mining",
      text:"For the English “ramp is shut,” consider three foreign notices after encoding. The true translation has cosine similarity 0.80, while a near-topic sentence about repairing a ramp has 0.78. Small model changes can flip those neighbors without changing the qualitative topic cluster. Bitext mining asks whether the model identifies equivalent text across languages. It therefore measures a sharper kind of alignment.\nA topical neighbor may mention the same ramp without translating the closure notice. F1 in the paper combines how many proposed pairs are right and how many of the known right pairs were found. Good topical similarity can improve neither if it selects the wrong counterpart.",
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
    "The real translation narrowly ranks first in an invented search across three notices.",
    "A similar idea about ramp repair overtakes the translation under another embedding.",
    "Improving translation alignment puts the exact equivalent first again."
  ],
  "note": "Toy cosine scores. Main benchmark metrics are calculated from matched pairs across complete datasets."
},
      after:"The benchmark reports F1 for bitext mining. That score rewards recovering true translation pairs while also discouraging incorrect matches selected from the candidate pool."
    },
    {heading:"Why a trained classifier can read a muddled cluster",
      page:3,ref:"§3.2 · Classification and clustering",
      text:"Imagine red and blue ticket categories form two vertical columns with frequent coordinates at the top and bottom. A linear classifier can learn that the x-coordinate identifies the category. A clustering method driven by distance can instead group all top tickets and all bottom tickets, especially if their vertical separation is large. Both see the same geometric map but have different supervision and objectives.\nThe point positions are unchanged when you switch to the supervised result. What changes is the criterion used to separate the groups. The classifier has private access to examples of the desired category boundary during training, whereas the clustering step only uses the distances.",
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
    "An unsupervised horizontal partition might group both categories that occur near the top.",
    "The bottom row of embeddings also contains one category on each side.",
    "A classifier with category labels can use the left and right columns instead."
  ],
  "note": "Numbers identify group assignments for the same fixed points. Clustering groups by top and bottom in the first two frames. Label-based classification groups by left and right in the last frame.",
  "rows": [
    "Top",
    "Bottom"
  ]
},
      after:"MTEB fits a lightweight logistic classifier on labeled embeddings for classification and uses minibatch k-means for clustering. The difference tests distinct properties of the same representation."
    },
    {heading:"Why task-weighted and dataset-weighted summaries differ",
      page:5,ref:"Table 1 and §4.2 · Aggregation",
      text:"Suppose a miniature benchmark has three retrieval datasets scoring 40, 50 and 60, plus one summarization dataset scoring 90. A dataset average is (40 + 50 + 60 + 90) ÷ 4 = 60. Averaging the retrieval mean of 50 equally with the summarization mean of 90 gives 70. The benchmark’s average across English datasets is affected by the number of datasets in each group.\nThe summarization score contributes one quarter of the first aggregate because it is one of four datasets. It contributes half of the second because it represents one of two tasks. An average can favor the same model less when that assignment of importance changes.",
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
    "The retrieval group averages fifty and the single summary dataset scores ninety.",
    "Treating each of four datasets equally gives the aggregate sixty.",
    "Treating the two task groups equally instead gives seventy."
  ],
  "note": "Numbers are invented. The empty aggregate in the first frame is a reveal, not a score of zero."
},
      after:"Compare aggregation rules before using a cross-task average to pick a system. Deployment traffic can make a custom weighted score more informative than either generic average."
    },
    {heading:"The best multilingual result can depend on the language pair",
      page:8,ref:"§4.3–4.4 · Figure 5",
      text:"Figure 5 breaks results into language pairs or languages rather than reducing them to one number. A translated archive search might work well between English and French, while the index for another language returns many topic matches instead of equivalent notices. A multilingual label should prompt you to inspect the relevant directional comparisons, not assume balanced performance. The paper notes strong bitext mining by LaBSE and more mixed results on other tasks.\nIf English–Polish notices are central to the archive, the weaker average model could still be the right choice if it wins on that pair. The relevant comparison becomes clearer when the other language columns disappear in the final stage of this invented figure.",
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
    "An overall strong model can still be weak on one language pair.",
    "Compare a second model that raises the lowest score at a cost elsewhere.",
    "Choose by the pairs the archive actually serves, alongside cost and task coverage."
  ],
  "note": "Invented scores illustrate why Figure 5 reports results by language and pair.",
  "rows": [
    "Model A",
    "Model B"
  ]
},
      after:"Performance by language, throughput and embedding dimension are independent deployment choices. A multilingual reranker can cost more than a direct nearest-neighbor query as well."
    }
  ]
};
