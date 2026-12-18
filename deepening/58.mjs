export default {
  reading:{"title": "Microsoft Research · GraphRAG for Narrative Data", "url": "https://www.microsoft.com/en-us/research/blog/graphrag-unlocking-llm-discovery-on-narrative-private-data/", "lesson": "Look at the color-coded clusters in the graph illustration and compare the provenance table underneath the retrieval example. Our bridge timeline shows where a duplicate name can change whether evidence comes together."},
  sections:[
    {heading:"Why spelling changes a graph’s neighborhood",
      page:5,ref:"§3.1.2–§3.1.4 · Entity matching and communities",
      text:"Two meeting notes use the exact name “River Bridge.” Another says “River Crossing” for the same site. Exact matching joins the two Bridge mentions but leaves the other name standing alone. Replay the invented notes and see how the graph changes as more links arrive. In the paper, descriptions aggregate under matching entities and repeated relationships contribute to edge weights.\nThe two notes combined under River Bridge can transmit associations between a bus route and a park. Once River Crossing becomes another node, some relations become disconnected from that first pair. A record of the source names makes it possible to examine whether an alias or a separate landmark caused the split.",
      figure:{
 label:'Notes parsed',min:1,max:3,step:1,value:2,h:276,
 alt:'Matching bridge mentions share one node, while a new spelling creates a separate node when another note enters.',
 note:'Toy records. The paper’s analysis uses exact string matching for entity reconciliation and discusses softer alternatives.',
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
      after:"Grouping can soften the effect of duplication when names connect to overlapping entities. It cannot guarantee an alias will recover if the two graph neighborhoods are otherwise separated."
    },
    {heading:"Why repeated relationships carry more graph weight",
      page:5,ref:"§3.1.3 · Knowledge graph extraction",
      text:"Suppose three notes link the bridge with a bus detour, while one also mentions a park closure. The constructed graph has an edge with weight three for the detour relationship and another with weight one for the closure. These weights summarize duplicate extracted relations. They can help identify tightly linked groups while preserving uncommon links separately.\nThe number three here means the detour link was extracted three times. It has more influence on grouping in this example, yet the extra copies could come from shared reporting. Check the provenance when a frequently repeated claim is used as support for an important conclusion.",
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
    "The first note adds one mention to the detour relation.",
    "A second note adds another detour mention and introduces the park closure.",
    "A third detour note strengthens the heavier edge, without changing the closure count."
  ],
  "note": "Toy repeated edges. Edge weight counts matching extracted relationships, not the probability of their truth."
},
      after:"Duplicated coverage can strengthen an edge without adding new evidence. A graph derived from widely copied reports may therefore reflect publication patterns as well as underlying events."
    },
    {heading:"Ranking partial answers under a token budget",
      page:6,ref:"§3.1.6 · Community answers to global answer",
      text:"Three batches of summaries yield partial answers with invented helpfulness scores 90, 70 and 0. The first two contain 320 and 240 words in a simplified budget measured in words. If the final reader has room for 500 words it can fit the first alone when selecting whole partials. A slightly lower-ranked but shorter companion could have added detail about park access.\nThe score of 90 leads the partial answer to enter first. Once it occupies 320 of 500 words, only 180 remain. A worthy second report can be excluded by size even if it has a strong score. This shows one way the final context budget changes the evidence presented.",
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
    "Generate partial answers from batches and ask the model for a helpfulness score.",
    "Discard the zero-scoring answer and consider the strongest answer before the others.",
    "After 320 words there is insufficient room for the entire 240-word response."
  ],
  "note": "The whole-response packing rule uses simplified toy units to expose the order and capacity limit."
},
      after:"The paper filters zero scores, sorts surviving partial answers and fills the final context in descending order of helpfulness. Its limit is measured in tokens rather than words."
    },
    {heading:"Why shallow reports save read cost after indexing",
      page:10,ref:"§5.1 · Table 2",
      text:"For news, the source-text summarization setup uses about 1.71 million context tokens per global query. Root-level reports need about 39,770 and low-level C3 reports about 1.14 million. Suppose a team pays the offline indexing cost once and then asks a hundred broad questions. The per-query difference then repeats, while the index cost does not. Query frequency influences whether the preparation is worthwhile.\nSubtract the smaller root-report count from the raw-text count to estimate text avoided on a single query under that setup. A hundred such questions can multiply the saved reading, while building the reports was an upfront step. This matters when weighing whether a collection is queried often or seldom.",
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
    "The coarse root reports use 39,770 context tokens per news question.",
    "Low-level community reports spend more to retain finer details.",
    "Global summarization over raw text chunks uses 1,707,694 context tokens per question."
  ],
  "note": "Numbers are from Table 2. Index construction is separate upfront work."
},
      after:"The paper reports 281 minutes for indexing the podcast collection under one setup. Context-token savings and overall bill savings are distinct measures."
    },
    {heading:"More claims can still mean more repetition",
      page:9,ref:"§4.2 · Claim-based validation",
      text:"Experiment 2 counts distinct factual claims, then uses hierarchical clustering to estimate diversity. Imagine two answers with three simple facts each. One mentions three nearly synonymous bus delays and the other mentions transit, playground access and runoff. Deduplication is helpful, but topic clustering adds another distinction. A stricter similarity threshold can separate claims that a looser threshold combines.\nTwo delay descriptions can be separate factual statements under a strict extraction rule while mentioning essentially the same theme. Grouping related claims tries to represent breadth rather than simple count. Changing the cutoff can change the apparent breadth even when the answer’s words stay fixed.",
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
    "Both invented answers start with three extracted factual claims.",
    "A moderate threshold merges two similar delay statements into one group.",
    "A looser grouping rule joins all the delay variants while keeping the mixed topics apart."
  ],
  "note": "The bars show clusters under different cutoffs, not independently verified factual accuracy."
},
      after:"The study checks a range of thresholds using distance 1 − ROUGE-L and complete linkage. A cluster count is a proxy for coverage of distinct ideas, with dependence on the similarity measure and the cutoff."
    }
  ]
};
