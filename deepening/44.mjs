export default {
  reading:{"title": "Learn Prompting · Self-Consistency Prompting", "url": "https://learnprompting.org/docs/intermediate/self_consistency", "lesson": "Follow the separate reasoning arrows into the repeated answer in the opening example. Our scoring exercise shows how changing from a count to raw path likelihood can select a different ending from those same attempts."},
  sections:[
    {heading:"Can a short mistake outweigh two longer solutions?",
      page:3,ref:"§2 · Equation 1 and Table 1",
      text:"A model’s raw likelihood for a path multiplies the probability of every token. Give the two invented paths ending at 15 four tokens each, with every token probability 0.65 or 0.60 respectively. Their combined raw weight is about 0.308. Give a wrong path ending at 13 an average token probability of 0.70. Change its length and watch what happens to the raw likelihood vote.\nAt three tokens the wrong path weighs 0.70 × 0.70 × 0.70, or 0.343. When it grows to four tokens with the same per-token likelihood, it weighs 0.2401. That drop is enough to flip the raw winner in this example without changing any ending.",
      figure:{
 label:'Wrong path length',min:1,max:5,step:1,value:3,h:272,
 alt:'As a wrong answer path gets longer, its raw weight falls below the two correct paths, while majority vote and normalized weights are fixed.',
 note:'Toy token probabilities are held constant to isolate the effect of length. Paths with four tokens stand in for real written reasoning.',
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
      after:"The paper’s length-normalized weight takes the geometric mean of token probabilities per path. It can reduce the advantage that a short output gets merely because it contains fewer terms."
    },
    {heading:"Why averaging each group loses its size",
      page:3,ref:"§2 · Table 1",
      text:"Three invented solutions give two weights of 0.65 and 0.60 for answer 15 and one weight of 0.70 for answer 13. Summing by answer yields 1.25 versus 0.70. Dividing each group by its own count gives 0.625 versus 0.70 and changes the winner. An averaged group measures typical confidence among paths for that answer. A sum accumulates support across all its paths.\nTry tracing the second answer group when you move between the sum and the average. A group with a single path keeps the same score in both. The two-path group loses the contribution of having another agreeing path when you divide by its size.",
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
    "Two samples reach fifteen and one sample reaches thirteen.",
    "Add the normalized likelihood weights by final answer. Fifteen still leads.",
    "Divide each sum by its count. Thirteen now leads on average path confidence."
  ],
  "note": "Numbers are invented and the reporting unit changes across frames. Compare the groups within each frame."
},
      after:"In the paper, weighted averaging performs worse than unweighted voting on Table 1. Its score can ignore how frequently a final answer is reached in a sample."
    },
    {heading:"Choose a search objective before decoding",
      page:7,ref:"§3.4 · Table 6 and Figure 3",
      text:"Beam search keeps a fixed number of promising text prefixes and extends them together. If its strongest three prefixes all begin “18 − 7,” they may give diverse wording but similar arithmetic routes. Independent sampling can also propose a route beginning “−7 + 4.” Table 6 tests beam search against self-consistency. Figure 3 compares output selection by likelihood with answer voting under the same sample budget.\nA beam may keep three small variations of “subtract seven,” whereas three independent samples can include a later start with the total change. Diversity of wording only helps this decision if it gives the system chances to explore useful alternative arithmetic before the vote.",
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
    "A promising early prefix subtracts seven from the starting number.",
    "A beam can keep variants of that prefix, with wording and supporting steps changed.",
    "Sampling can also find net change first, allowing different paths to vote for fifteen together."
  ],
  "note": "The displayed prefixes are invented. Search diversity changes how much alternative reasoning can enter the final vote."
},
      after:"A beam’s prefixes can cluster because they are scored by sequence probability. Counting completed answers makes a different decision after generation."
    },
    {heading:"Why parsing can erase an otherwise correct answer",
      page:3,ref:"§2 · Arithmetic answer parser",
      text:"Imagine three completions ending in “15,” “15 apples,” and “The total is fifteen.” They all mean the same number. A parser looking only for a digit after “The answer is” can miss them unless their exact preceding wording matches. The paper uses a task-specific marker followed by the first numeric part for arithmetic, and a string for commonsense choices.\nAn evaluation can record extra categories for outputs with no detectable answer and outputs with invalid formatting. That lets a poor parser show up as a source of loss, instead of silently merging it into a tally of mathematical errors.",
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
    "A clean numeric ending can be parsed without knowing the unit.",
    "A numeric parser can strip an optional unit when it is allowed by format.",
    "A normalization rule that knows number words can count all three in the same vote."
  ],
  "note": "The paper’s parser is task specific. The word-normalization rule here is a possible extension, not part of its reported arithmetic extraction."
},
      after:"Output formatting can change the sample count entering each group. Standardize answers before counting and specify the fallback for unparseable outputs alongside the method."
    },
    {heading:"What thirty more attempts can actually buy",
      page:6,ref:"§3.3 · Figure 2",
      text:"Suppose the model returns the correct number independently with probability 0.7, and every mistake returns one competing wrong answer. A three-sample vote succeeds if at least two samples are right. Its probability is 3 × 0.7² × 0.3 + 0.7³, or 0.784. If the single-attempt probability were 0.3, the three-sample result would instead be 0.216.\nFor two right answers, either of three positions can hold the wrong one, which explains the multiplier of three. With all three right, there is only one arrangement. Independence lets us multiply the probabilities along each arrangement and then add the separate cases.",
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
    "When each path is right 70 percent of the time, voting helps.",
    "With equally likely answers, more odd-numbered votes preserve the fifty-fifty split.",
    "If each path is right only 30 percent of the time, voting reinforces the wrong answer."
  ],
  "note": "Percentages are exact for independent draws, two answer options and no ties. The paper reports empirical trends on actual tasks."
},
      after:"Figure 2 measures accuracy as more samples are taken, with measured curves that can differ from this toy two-answer model. Extra attempts help when the model’s vote distribution already favors the right answer."
    }
  ]
};
