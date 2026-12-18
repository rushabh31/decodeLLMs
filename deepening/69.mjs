export default {
  reading:{
    title:'StarCoder: A State-of-the-Art LLM for Code',
    url:'https://huggingface.co/blog/starcoder',
    lesson:'Compare the illustrated chat examples with the code completion discussion. The same pretrained model can use different prompt layouts, including the marked infilling example in this guide.'
  },
  sections:[
    {
      heading:'Compare what the attention cache must keep',page:17,ref:'§5.4 · Table 11',
      text:"StarCoder uses multi-query attention. In an invented layer with four query heads and equal-width vectors, each token contributes four separate key and value pairs to a standard multi-head cache. With multi-query attention it contributes one pair shared by the four heads. Increase the cached sequence length to see why this matters when a model reads long files and then emits code one token at a time.\nIncrease the cached length by one token and count the added pairs in each row. This is the marginal cost of keeping that token available for attention. Four distinct queries still get to score the same cached keys in the lower row.",
      figure:{
        label:'Cached tokens',min:1,max:6,step:1,value:3,h:240,
        alt:'Rows of key and value pair icons grow across tokens, with four pairs per token for standard attention and one for multi-query.',
        note:'The four-head model is invented. The savings concern the key/value cache and do not replace separate query heads.',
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
        readout(v){return v+' cached tokens require '+v*4+' pairs with four separate K/V heads and '+v+' with one shared K/V head in this layer.';}
      },
      after:'The queries can still attend differently because the individual query projections differ. Sharing addresses the memory footprint of saved keys and values.'
    },
    {
      heading:'Count how often sampling can find a rare correct program',page:19,ref:'§6.1 · pass@k evaluation',
      text:"Pass at k measures whether any of k sampled programs passes a problem’s tests. For intuition, suppose independent draws each have a 20% chance of passing. The probability all draws fail is 80% raised to k. One attempt gives 20% success, while five give about 67%. An actual developer still needs evidence to know which candidate works, and the paper can use different sampling temperatures for different k settings.\nThe second draw is valuable on runs where the first failed and the second passes. Subtracting the chance that all draws fail counts such cases once. The toy calculation assumes repeated draws with the same independent success probability.",
      figure:{
        label:'Sampling budget',kind:'trace',names:['1','2','3','4','5'],
        frames:[[20,null,null,null,null],[20,36,48.8,null,null],[20,36,48.8,59.04,67.23]],
        captions:['One independent draw passes this invented problem 20% of the time.','Three draws raise the probability of observing a pass to 48.8%.','Five attempts raise the probability to about 67.23%, provided the independence model holds.'],
        note:'Values are percentages for one toy problem under fixed sampling, not StarCoder benchmark measurements.'
      }
    },
    {
      heading:'Separate privacy precision from recall',page:13,ref:'§4.3 · Table 8',
      text:"The paper evaluates detection methods on annotated personal-information spans. In a toy group of ten true spans, a cautious detector flags four correctly and one incorrectly. Precision is four of five flags, while recall is four of ten real spans. Expanding detection can uncover more sensitive content and also mask ordinary text. False alarms and misses affect how much readable data remains and what sensitive material might survive.\nAt the broadest setting, eight of ten real spans are found, but eight of thirteen alerts are correct. The difference between those denominators explains why recall can improve while precision gets worse. The right setting depends on what errors cost.",
      figure:{
        label:'Toy detector setting',kind:'bars',names:['True flags','False flags','Misses'],
        frames:[[4,1,6],[6,2,4],[8,5,2]],
        captions:['A cautious setting catches four sensitive spans and raises one false alert.','A middle setting catches six spans while two ordinary snippets get flagged.','A broader setting catches eight spans but raises five false alerts.'],
        note:'Recall rises with discovered true spans. Precision can fall when false alerts rise faster than true alerts.'
      }
    },
    {
      heading:'Spot a near duplicate even after small edits',page:9,ref:'§3.5 · Deduplication',
      text:"A copied function may acquire a new comment or a renamed variable while retaining most of its contents. Exact equality misses those examples. StarCoder uses MinHash signatures and locality-sensitive hashing to propose near-duplicate groups. Imagine simplified fingerprints over overlapping snippets. Identical copies share ten of ten snippets, while a small edit may retain nine. With ten distinct snippets in each file, nine shared snippets gives 9 ÷ 11 ≈ 0.82 Jaccard similarity, above the reported 0.7 threshold. An unrelated file might share a single commonplace snippet.\nCount the union carefully. If two files have ten snippets each and share nine, there are eleven distinct snippets between them. Using nine divided by ten would use only one file as the denominator and give a different comparison.",
      figure:{
        label:'Candidate compared',kind:'tiles',names:['Identical','Small edit','Unrelated'],
        frames:[[10,0,0],[10,9,0],[10,9,1]],
        captions:['An exact copy preserves all ten snippets in the toy fingerprint.','A local edit preserves nine snippets even though file contents differ.','The unrelated file overlaps in just one commonplace snippet.'],
        note:'The snippet counts are invented. The paper estimates resemblance using MinHash and groups similar signatures rather than comparing every pair directly.'
      }
    },
    {
      heading:'Read an attribution match as a retrieval clue',page:32,ref:'§10.2 · Code attribution tools',
      text:"Attribution tooling searches for generated code resembling training examples. For an invented completion, an isolated return statement produces hundreds of weak or generic matches. A longer, distinctive pattern, alongside matching comments and nearby lines, can narrow the search to a few source candidates. That supports inspecting licenses and provenance. An index can miss rewritten text or overlapping fragments below its matching resolution.\nA generic line can occur independently in many programs. Several matching uncommon lines provide more useful evidence for manual inspection. A long match is an invitation to inspect the underlying source and its license rather than a standalone judgment.",
      figure:{
        label:'Evidence extent',kind:'bars',names:['Candidates','Strong hits'],
        frames:[[12,0],[7,1],[3,2]],
        captions:['The one-line query finds 12 toy candidates and gives no strong reason to favor one.','Adding the surrounding signature narrows the list and reveals a stronger match.','Comparing a longer body leaves three candidates, two with extended overlap.'],
        note:'Toy counts show why code length and distinctiveness matter for interpreting matches.'
      }
    }
  ]
};
