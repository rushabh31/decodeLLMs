export default {
  reading:{"title": "Prompt Engineering Guide · Tree of Thoughts", "url": "https://www.promptingguide.ai/techniques/tot", "lesson": "Look at the value prompt under Game of 24, where a partial arithmetic state gets a qualitative rating. Our exercise shows how repeating that prompt can switch which branch is expanded."},
  sections:[
    {heading:"How three judgments can change a branch ranking",
      page:5,ref:"§4.1 · Figure 2",
      text:"Give 11, 3, 4 a first sure vote and 12, 2, 4 a maybe. The second rating ties them under the toy tally. The third adds a sure to the second branch, sending it ahead before any new arithmetic is generated.",
      figure:{
 label:'Judgments revealed',min:1,max:3,step:1,value:2,h:274,
 alt:'Two rows of three judgments are revealed in order, changing which arithmetic state has more sure votes.',
 note:"The two arithmetic states and rating order are fixed. Their qualitative judgments are invented.",
 draw(v,g){
  const rows=[['Sure','Maybe','Impossible'],['Maybe','Sure','Sure']];
  const palette={Sure:['#c8f2e6','#00796e'],Maybe:['#e6ddff','#6141c8'],Impossible:['#ffdeeb','#ba3863']};
  let svg=g.text(320,30,'One judge can give different ratings',24);
  rows.forEach((r,i)=>{
   const y=80+i*81;
   svg+=g.text(176,y+9,i?'12, 2, 4':'11, 3, 4',23,'#235cb4',600,'end');
   r.forEach((label,j)=>{
    const x=251+139*j,active=j<v,[fill,ink]=palette[label];
    svg+=g.rect(x-63,y-25,126,50,active?fill:'#f6f5fb',8);
    if(active)svg+=g.text(x,y+8,label,20,ink);
   });
  });
  return svg+g.text(320,249,['First branch leads','Both branches tie','Second branch leads'][v-1],24);
 },
 readout(v){return ['After one judge, the dead end has one sure vote and the solvable branch has none.','Both have one sure vote and one maybe. They tie.','The solvable branch now has two sure votes and moves ahead.'][v-1];}
},
      after:"The paper repeats valuations. Here the heuristic tally is invented and illustrates how confidence changes when you ask an evaluator again, without retaining a wider set."
    },
    {heading:"Two histories, one arithmetic situation",
      page:3,ref:"§3 · State and thought decomposition",
      text:"One branch computes 9 + 3 first, another computes 4 − 2 first. Both reach a remaining set {12, 2} after two legal moves. The heuristic can judge those remaining numbers identically.",
      figure:{
  "kind": "tokens",
  "label": "Orders of operations",
  "names": [
    "9 + 3",
    "4 − 2",
    "12 × 2"
  ],
  "frames": [
    [
      1,
      0,
      0
    ],
    [
      1,
      2,
      0
    ],
    [
      2,
      2,
      4
    ]
  ],
  "captions": [
    "One branch starts by getting twelve.",
    "The other possible order gets two before making twelve.",
    "Multiply the same final pair to finish either recorded history."
  ],
  "note": "The state display consolidates the remaining numbers while its trail retains the order."
},
      after:"To verify the final expression, retain the original puzzle and the moves along the branch. Identical remaining numbers do not explain which inputs created them."
    },
    {heading:"When a crossing reopens a decision",
      page:8,ref:"§4.3 · Figure 6",
      text:"An invented mini-crossword offers CASH and SACK as candidate words. When a crossing supplies S, the CASH placement conflicts at the first letter. A depth-first search that left SACK queued can return and try it.",
      figure:{
  "kind": "tokens",
  "label": "Crossing check",
  "names": [
    "CASH",
    "SACK",
    "Cross S"
  ],
  "frames": [
    [
      1,
      0,
      0
    ],
    [
      3,
      1,
      4
    ],
    [
      0,
      2,
      2
    ]
  ],
  "captions": [
    "Begin with one proposed entry.",
    "Try an alternative when its crossing differs.",
    "Keep the candidate consistent with the required S."
  ],
  "note": "The crossword choices illustrate a crossing constraint in a toy grid."
},
      after:"The crossing adds evidence after the first proposal, which is why backtracking can help. A word that looks plausible in isolation can be incompatible with the updated grid."
    },
    {heading:"Why writing needs a vote among plans",
      page:7,ref:"§4.2 · Figures 4–5",
      text:"The writing benchmark supplies four ordered ending sentences. In a toy plan, a locked pier must precede a departing boat. Introduce a spare key or describe a way around the lock. A comparison among plans can identify which one supplies a believable link before drafting.",
      figure:{
  "kind": "tokens",
  "label": "Plan comparison",
  "names": [
    "Spare key",
    "Rescue",
    "Judge"
  ],
  "frames": [
    [
      1,
      0,
      0
    ],
    [
      1,
      1,
      4
    ],
    [
      2,
      3,
      2
    ]
  ],
  "captions": [
    "Start from the required ending sentences.",
    "Compare plans that can connect the two events.",
    "Generate prose from the plan selected by the judge."
  ],
  "note": "The pier plans are invented. The task structure comes from the writing evaluation."
},
      after:"Unlike a checked arithmetic result, a coherent story needs a relative judgment. The paper evaluates plans and finished writing as different search states."
    },
    {heading:"Why an oracle and a vote are different baselines",
      page:6,ref:"§4.1 · Table 2 and Figure 3",
      text:"In a toy pool of twenty expressions, one valid 24 solution can coexist with nineteen mistakes. An oracle that validates expressions finds it automatically. Voting by final answer can favor a common wrong ending instead.",
      figure:{
  "kind": "bars",
  "label": "Compare success rates",
  "names": [
    "CoT vote",
    "CoT oracle",
    "Tree w=5"
  ],
  "frames": [
    [
      9,
      0,
      0
    ],
    [
      9,
      49,
      0
    ],
    [
      9,
      49,
      74
    ]
  ],
  "captions": [
    "The paper’s vote over 100 sampled chains resolves 9%.",
    "An oracle with 100 sampled chains finds a passing member on 49%.",
    "Width-five tree search resolves 74%."
  ],
  "note": "The twenty-expression pool is invented. Table 2 reports 9% for vote over 100, 49% for the best-of-100 oracle and 74% for width-five search."
},
      after:"The paper’s oracle best-of-100 is an estimate of coverage. A node visited in tree search is not the same amount of work as a generated full chain, so compare model calls or compute when judging efficiency."
    }
  ]
};
