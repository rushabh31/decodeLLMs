export default {
  reading:{"title": "Microsoft Research · GraphRAG for Narrative Data", "url": "https://www.microsoft.com/en-us/research/blog/graphrag-unlocking-llm-discovery-on-narrative-private-data/", "lesson": "Look at the color-coded clusters in the graph illustration and compare the provenance table underneath the retrieval example. Our bridge timeline shows where a duplicate name can change whether evidence comes together."},
  sections:[
    {heading:"Why spelling changes a graph’s neighborhood",
      page:5,ref:"§3.1.2–§3.1.4 · Entity matching and communities",
      text:"Two invented notes say “River Bridge,” linking the same node to a bus detour and park flood. A third says “River Crossing.” Exact matching can leave that as a separate node even if it refers to the same place.",
      figure:{
 label:'Notes parsed',min:1,max:3,step:1,value:2,h:276,
 alt:'Matching bridge mentions share one node, while a new spelling creates a separate node when another note enters.',
 note:"The three notes give a toy case of exact entity matching.",
 draw(v,g){
  const node=(x,y,t,c)=>g.tag(x,y,t,c,'#202238',166,48,22);
  let svg=g.text(320,31,'What exact matching can connect',24)
   +node(115,88,'Park flood','#dceaff')+node(320,88,'River Bridge','#e6ddff')+g.line(198,88,237,88,'#235cb4',4);
  if(v>=2)svg+=node(525,88,'Bus detour','#c8f2e6')+g.line(403,88,443,88,'#00796e',4);
  if(v===3)svg+=node(144,192,'Drain work','#dceaff')+node(382,192,'River Crossing','#ffdeeb')+g.line(227,192,299,192,'#ba3863',4);
  return svg+g.text(320,261,['One note, one edge','A repeated name joins the notes','An alias creates a separate node'][v-1],23);
 },
 readout(v){return ['The park note links a flood to River Bridge.','The bus note uses the same name and joins the same bridge node.','The drainage note uses River Crossing. Exact matching leaves that node separate.'][v-1];}
},
      after:"The graph cannot link facts that are split across unmatched aliases unless another relationship bridges them. Retain source descriptions to diagnose whether differently named entities are truly distinct."
    },
    {heading:"Why repeated relationships carry more graph weight",
      page:5,ref:"§3.1.3 · Knowledge graph extraction",
      text:"The toy graph counts one detour relation initially. Another note gives the detour again and adds a park closure. A third detour mention brings that edge to three, leaving the park closure at one.",
      figure:{
  "kind": "bars",
  "label": "Duplicate mention weights",
  "names": [
    "Bus detour",
    "Park closure"
  ],
  "frames": [
    [
      1,
      0
    ],
    [
      2,
      1
    ],
    [
      3,
      1
    ]
  ],
  "captions": [
    "The bridge connects to one detour mention.",
    "A second detour and a park closure appear.",
    "Another note increases the detour edge to weight three."
  ],
  "note": "The bars count toy duplicate relationship occurrences."
},
      after:"An edge count reflects the extracted relationships. A repeated claim can be copied from a common source, so frequency need not count independent documents agreeing about the underlying incident."
    },
    {heading:"Ranking partial answers under a token budget",
      page:6,ref:"§3.1.6 · Community answers to global answer",
      text:"Two map answers have scores 90 and 70 and lengths 320 and 240 words. A third has score zero. Put the top partial in a toy 500-word budget and 180 words remain, so the second partial does not fit as a whole.",
      figure:{
  "kind": "tokens",
  "label": "Fill the final context",
  "names": [
    "90 / 320",
    "70 / 240",
    "0 / 100",
    "500 limit"
  ],
  "frames": [
    [
      1,
      1,
      1,
      0
    ],
    [
      2,
      1,
      3,
      4
    ],
    [
      2,
      3,
      3,
      2
    ]
  ],
  "captions": [
    "The map step offers three partial answers.",
    "The top answer enters first and spends 320 words.",
    "A second long partial can exceed the remaining 180-word budget."
  ],
  "note": "The partial answers, ratings and word budget illustrate the reduce stage."
},
      after:"Ranking by a usefulness estimate is not equivalent to choosing the combination with the broadest useful coverage. Some evidence can be lost at the final reader even when the reports contained it."
    },
    {heading:"Why shallow reports save read cost after indexing",
      page:10,ref:"§5.1 · Table 2",
      text:"For the news experiment, the root reports cost 39,770 context tokens per query. C3 reports cost 1,140,266. Source text summarization costs 1,707,694. The gap between root and source text is 1,667,924 per query in that setup.",
      figure:{
  "kind": "bars",
  "label": "News context tokens",
  "names": [
    "Root C0",
    "Deep C3",
    "Raw chunks"
  ],
  "frames": [
    [
      39770,
      0,
      0
    ],
    [
      39770,
      1140266,
      0
    ],
    [
      39770,
      1140266,
      1707694
    ]
  ],
  "captions": [
    "Root reports use 39,770 tokens.",
    "C3 reports use 1,140,266.",
    "The source-text pass uses 1,707,694."
  ],
  "note": "The trace gives measured context-token counts per news query."
},
      after:"Frequent queries can repeat that reading difference, while the reports require upfront indexing. The result is not an estimate of indexing cost itself."
    },
    {heading:"More claims can still mean more repetition",
      page:9,ref:"§4.2 · Claim-based validation",
      text:"An answer about three bus delays can contain three distinct claims and possibly one topic cluster. Another mentions transit, playground access and runoff and can span three clusters. Distinct claim extraction and cluster grouping therefore count different properties.",
      figure:{
  "kind": "bars",
  "label": "Toy claim counts",
  "names": [
    "Delay answer",
    "Mixed answer"
  ],
  "frames": [
    [
      3,
      3
    ],
    [
      2,
      3
    ],
    [
      1,
      3
    ]
  ],
  "captions": [
    "Both answers begin with three separate statements.",
    "Two related delays can merge into one cluster.",
    "All delay descriptions can form one cluster while the three broader themes remain separate."
  ],
  "note": "The groups are invented to illustrate the distinction between factual count and clustered diversity."
},
      after:"Experiment 2 uses grouping to estimate breadth beyond counting facts. Changing how closely related claims need to be can move the count without changing the underlying answer."
    }
  ]
};
