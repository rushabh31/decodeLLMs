export default {
  reading:{
    title:'StarCoder: A State-of-the-Art LLM for Code',
    url:'https://huggingface.co/blog/starcoder',
    lesson:'Compare the illustrated chat examples with the code completion discussion. The same pretrained model can use different prompt layouts, including the marked infilling example in this guide.'
  },
  sections:[
    {
      heading:'Compare what the attention cache must keep',page:17,ref:'§5.4 · Table 11',
      text:"For four toy query heads, each earlier token would store four key and value pairs with normal multi-head attention. With StarCoder’s multi-query design, a single pair serves all four. Advance the cached length to compare how many pairs each new token adds.",
      figure:{
        label:'Cached tokens',min:1,max:6,step:1,value:3,h:240,
        alt:'Rows of key and value pair icons grow across tokens, with four pairs per token for standard attention and one for multi-query.',
        note:"The head count and widths are invented to show the shared-cache difference.",
        draw(v,g){
          let s=g.text(320,36,'One mark = one key/value pair',24)
            +g.text(24,80,'Multi-head',22,'#202238',600,'start')
            +g.text(24,173,'Multi-query',22,'#202238',600,'start');
          for(let t=0;t<v;t++){
            const x=174+70*t;
            s+=g.rect(x-18,61,52,87,'#f3eafa',7)+g.rect(x-18,157,52,48,'#e3f6ef',7);
            for(let h=0;h<4;h++)s+=g.rect(x-4,68+19*h,25,12,'#956fd6',3);
            s+=g.rect(x-4,175,25,12,'#49a991',3);
          }
          return s;
        },
        readout(v){return v+' cached '+(v===1?'token requires ':'tokens require ')+v*4+' pairs with four separate K/V heads and '+v+' with one shared K/V head in this layer.';}
      },
      after:"The query heads remain independent and can assign different scores to the shared keys. The cache grows with positions even though the per-position storage is reduced."
    },
    {
      heading:'Count how often sampling can find a rare correct program',page:19,ref:'§6.1 · pass@k evaluation',
      text:"With a 20% independent chance that one proposed program passes, a failure has probability 0.8. One attempt gives 20% chance of a pass, three give 1 − 0.8³ = 48.8%, and five give about 67.23%. The tool selecting a completion still has to recognize the passing candidate.\n\nThe same probability is used for every toy draw. The paper can tune different temperatures by acceptance budget, which changes the real candidate distribution.",
      figure:{
        label:'Sampling budget',kind:'trace',names:['1','2','3','4','5'],
        frames:[[20,null,null,null,null],[20,36,48.8,null,null],[20,36,48.8,59.04,67.23]],
        "captions": [
          "One draw succeeds 20% of the time.",
          "Two and three draws give 36% and 48.8%.",
          "Five draws raise the chance to 67.23%."
        ],
        note:"The trace plots the toy chance of any passing candidate."
      }
    },
    {
      heading:'Separate privacy precision from recall',page:13,ref:'§4.3 · Table 8',
      text:"Among ten true sensitive spans, the cautious detector finds four and also flags one harmless span. That gives precision four of five and recall four of ten. At the broadest setting it finds eight true ones and adds five false positives, making recall 80% and precision about 61.5%.\n\nA detector can remove more sensitive material and mask more regular source text at the same time. Match the selected point to how costly the two kinds of errors are.",
      figure:{
        label:'Toy detector setting',kind:'bars',names:['True flags','False flags','Misses'],
        frames:[[4,1,6],[6,2,4],[8,5,2]],
        "captions": [
          "The cautious threshold finds four true spans and flags one innocent span.",
          "The middle setting finds six and flags two incorrectly.",
          "The broadest finds eight of ten at the cost of five false flags."
        ],
        note:"The spans are invented, with totals separated into true flags, false flags and misses."
      }
    },
    {
      heading:'Spot a near duplicate even after small edits',page:9,ref:'§3.5 · Deduplication',
      text:"Two files each contain ten distinct snippets and share nine. Their union contains eleven snippets, so Jaccard similarity is 9/11, about 0.82. An exact string test can miss this case. The report uses MinHash signatures and locality-sensitive hashing to propose near-duplicate groups against its threshold.\n\nA single common fragment can appear in unrelated files. Count overlapping content relative to the union, then inspect candidate duplicates in case the fingerprint is misleading.",
      figure:{
        label:'Candidate compared',kind:'tiles',names:['Identical','Small edit','Unrelated'],
        frames:[[10,0,0],[10,9,0],[10,9,1]],
        "captions": [
          "Identical examples share ten of ten snippets.",
          "A small edit leaves nine shared snippets and eleven unique ones overall.",
          "The unrelated pair retains just one matching fragment."
        ],
        note:"The snippet counts are invented. The reported near-duplicate criterion uses a Jaccard threshold of 0.7."
      }
    },
    {
      heading:'Read an attribution match as a retrieval clue',page:32,ref:'§10.2 · Code attribution tools',
      text:"A bare return statement can match many indexed files by coincidence. A longer excerpt with several distinctive nearby tokens can narrow the set of candidate sources. The paper’s attribution tooling retrieves matches for inspecting those source files and license information.\n\nA match is a lead for provenance review. Missing matches can reflect rewritten text or the index’s matching limits.",
      figure:{
        label:'Evidence extent',kind:'bars',names:['Candidates','Strong hits'],
        frames:[[12,0],[7,1],[3,2]],
        "captions": [
          "A generic line gives many candidates.",
          "A more distinctive fragment exposes a stronger match.",
          "A longer fragment leaves fewer candidates with more specific support."
        ],
        note:"The candidate counts are invented and illustrate narrowing an attribution search."
      }
    }
  ]
};
