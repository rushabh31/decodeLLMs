export default {
  reading:{"title": "Learn Prompting · Self-Consistency Prompting", "url": "https://learnprompting.org/docs/intermediate/self_consistency", "lesson": "Follow the separate reasoning arrows into the repeated answer in the opening example. Our scoring exercise shows how changing from a count to raw path likelihood can select a different ending from those same attempts."},
  sections:[
    {heading:"Can a short mistake outweigh two longer solutions?",
      page:3,ref:"§2 · Equation 1 and Table 1",
      text:"Two toy correct paths use four tokens with per-token probabilities 0.65 and 0.60. Combined their raw weights are 0.65⁴ + 0.60⁴ ≈ 0.308. A 13 path with three tokens each at 0.70 weighs 0.343. At length four it weighs 0.2401 and loses.",
      figure:{
 label:'Wrong path length',min:1,max:5,step:1,value:3,h:272,
 alt:'As a wrong answer path gets longer, its raw weight falls below the two correct paths, while majority vote and normalized weights are fixed.',
 note:"The probabilities are held constant within each toy path.",
 draw(v,g){
  const correct=.65**4+.60**4,wrong=.70**v;
  let svg=g.text(320,28,'Raw summed path weights',25);
  [[15,correct,'#00796e'],[13,wrong,'#ba3863']].forEach(([a,p,c],i)=>{
   const y=48+57*i;
   svg+=g.text(129,y+28,'Answer '+a,22,c,600,'end')+g.rect(143,y,440*p,39,c,6)+g.text(153+440*p,y+28,p.toFixed(3),22,c,600,'start');
  });
  for(let i=0;i<5;i++)svg+=g.circle(187+i*65,190,13,i<v?'#ba3863':'#f6f5fb');
  return svg+g.text(320,252,'Normalized sums: 1.25 for 15, 0.70 for 13',23);
 },
 readout(v){const p=.70**v;return 'Wrong path length '+v+' gives raw weight '+p.toFixed(3)+'. Raw weight favors '+(p>.65**4+.60**4?'13':'15')+'. The unweighted vote still gives 15 two of three.';}
},
      after:"This is a ranking reversal without new answers. The geometric mean normalizes the length effect so the shorter path does not win merely by having fewer factors."
    },
    {heading:"Why averaging each group loses its size",
      page:3,ref:"§2 · Table 1",
      text:"Two paths to 15 have weights 0.65 and 0.60, and one to 13 has weight 0.70. Summing gives 1.25 versus 0.70. The within-answer averages are 0.625 versus 0.70. The average removes the advantage from having found two paths to the same number.",
      figure:{
  "kind": "bars",
  "label": "Aggregation rule",
  "names": [
    "Answer 15",
    "Answer 13"
  ],
  "frames": [
    [
      2,
      1
    ],
    [
      1.25,
      0.7
    ],
    [
      0.625,
      0.7
    ]
  ],
  "captions": [
    "Answer 15 has two votes to one.",
    "The summed weights are 1.25 and 0.70.",
    "The mean weights favor 13, at 0.70 versus 0.625."
  ],
  "note": "The toy score units change from count to sum to average across frames."
},
      after:"In Table 1 weighted averaging does worse than plain voting. A path mean can favor an answer that appears far less often."
    },
    {heading:"Choose a search objective before decoding",
      page:7,ref:"§3.4 · Table 6 and Figure 3",
      text:"Several high-probability beam prefixes can all begin with 18 − 7. Independent samples can also try forming a net change first. Either pool may have multiple explanations using the same underlying operation. Table 6 and Figure 3 compare how the method builds a pool and chooses from it.",
      figure:{
  "kind": "tokens",
  "label": "Where paths branch",
  "names": [
    "Subtract",
    "Add later",
    "Net −3",
    "Vote"
  ],
  "frames": [
    [
      1,
      0,
      0,
      0
    ],
    [
      1,
      1,
      0,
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
    "One path starts with subtraction.",
    "That path adds the delivery after subtracting the sales.",
    "The net-change path uses different arithmetic but can still join the same answer bucket."
  ],
  "note": "The apple paths illustrate a difference in generation and selection."
},
      after:"Prefix selection can favor variants near the same path. Answer voting treats different completed paths as support for the same result when their normalized endings match."
    },
    {heading:"Why parsing can erase an otherwise correct answer",
      page:3,ref:"§2 · Arithmetic answer parser",
      text:"“15”, “15 apples” and “fifteen” can represent the same answer. A strict parser that expects one cue and a digit may only recognize the first. The paper applies task-specific extraction for arithmetic and commonsense choices.",
      figure:{
  "kind": "tokens",
  "label": "Resolve the same total",
  "names": [
    "15",
    "15 apples",
    "fifteen",
    "15 group"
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
      1,
      0,
      4
    ],
    [
      2,
      2,
      2,
      2
    ]
  ],
  "captions": [
    "Read the endings as generated.",
    "Apply the answer extraction rule to standardize the number.",
    "Unparseable text has to be handled before counting support."
  ],
  "note": "The illustrated suffixes are invented forms of a common answer."
},
      after:"Preserve counts for failed parsing rather than implicitly turning them into wrong arithmetic. Changing extraction can otherwise change the vote without new generation."
    },
    {heading:"What thirty more attempts can actually buy",
      page:6,ref:"§3.2 · Figure 2",
      text:"With independent correctness probability 0.7 and one repeated wrong alternative, three draws win if two or three succeed. That gives 3 × 0.7² × 0.3 + 0.7³ = 0.784. At 0.3 instead, the same rule yields 0.216.",
      figure:{
  "kind": "bars",
  "label": "Toy voting accuracy",
  "names": [
    "One path",
    "Three paths"
  ],
  "frames": [
    [
      70,
      78.4
    ],
    [
      50,
      50
    ],
    [
      30,
      21.6
    ]
  ],
  "captions": [
    "A single path at 70% becomes 78.4% under a three-path vote.",
    "At 50%, voting leaves the success probability unchanged.",
    "At 30%, voting drops the success probability to 21.6%."
  ],
  "note": "The arithmetic is a toy two-answer binomial case. Figure 2 reports measured sample-count curves."
},
      after:"The vote helps when the answer is more common than its rival under those assumptions. More draws can amplify the wrong answer when the incorrect ending dominates."
    }
  ]
};
