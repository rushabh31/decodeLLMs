export default {
  reading:{"title": "Prompt Engineering Guide · Tree of Thoughts", "url": "https://www.promptingguide.ai/techniques/tot", "lesson": "Look at the value prompt under Game of 24, where a partial arithmetic state gets a qualitative rating. Our exercise shows how repeating that prompt can switch which branch is expanded."},
  sections:[
    {heading:"How three judgments can change a branch ranking",
      page:5,ref:"§4.1 · Figure 2",
      text:"A tree can have sensible proposals and still go nowhere if its grader ranks them badly. Figure 2 illustrates the prompting roles. On the 24 puzzle, the generator proposes an operation and the grader replies sure, maybe or impossible for its remaining numbers. Reveal three invented judgments for each branch. Rank the branches by how many sure votes they have, using maybe votes to break ties.\nThe figure keeps the arithmetic states fixed. The first judgment wrongly favors the dead end, the second leaves a tie, and the third favors the solvable state. The calculation is about uncertainty in the grader, so the extra judgment comes before any new arithmetic proposal.",
      figure:{
 label:'Judgments revealed',min:1,max:3,step:1,value:2,h:274,
 alt:'Two rows of three judgments are revealed in order, changing which arithmetic state has more sure votes.',
 note:'Invented ratings and tally rule. State 11, 3, 4 comes from 9 + 2. State 12, 2, 4 comes from 9 + 3.',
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
      after:"In the paper the model samples valuations three times as part of its heuristic. Our invented tally shows why rating a state repeatedly can matter independently of increasing search width."
    },
    {heading:"Two histories, one arithmetic situation",
      page:3,ref:"§3 · State and thought decomposition",
      text:"The tree stores the original input and the thoughts along each route. With 2, 3, 4 and 9, one route makes 9 + 3 first and another makes 4 − 2 first. After both operations the remaining numbers match. A value grader that receives only those numbers sees the same arithmetic opportunity twice, although reconstructing a solution requires preserving the operations that used the original numbers.\nKeeping the history also gives the verifier enough information to check compliance. Two different puzzles could leave the same numbers on their tables after several steps. A compact state can tell you what remains possible, while the recorded path tells you which source numbers have already been used.",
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
    "One valid branch takes twelve as its first intermediate number.",
    "Another order computes two first. Both calculations can coexist in one state after two moves.",
    "At the shared remaining numbers, multiplication finishes either recorded route."
  ],
  "note": "Identical available numbers can invite the same valuation even when the earlier operation order differs."
},
      after:"This is why a representation can share work while keeping a path to the final output. The paper defines a general search state as the input plus a thought history."
    },
    {heading:"When a crossing reopens a decision",
      page:8,ref:"§4.3 · Figure 6",
      text:"A miniature crossword uses language clues and letter intersections. Suppose our invented grid has a crossing at a down answer’s first letter. A clue for money kept by a teller suggests CASH, while one for a thin flexible container suggests SACK. Both are plausible until the cross makes one spelling necessary. The paper’s depth-first search can return to queued alternatives and change a previous placement.\nThe crossing letter is fresh evidence. When it arrives, inspect the branch containing C and see exactly where the incompatibility begins. Returning to the earlier clue retains the usable work around it and changes the decision that created the conflict.",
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
    "Try CASH for a clue and leave the crossing uncertain.",
    "A crossing fixes the first letter as S, contradicting the tentative C.",
    "Return to the alternate entry beginning with S and keep the compatible choice."
  ],
  "note": "The words and crossing are schematic. The paper’s Figure 6 traces an actual priority-queue and constraint check."
},
      after:"The value of backtracking comes from late information. A promising local clue answer may appear worse once intersecting entries fix some of its letters."
    },
    {heading:"Why writing needs a vote among plans",
      page:7,ref:"§4.2 · Figures 4–5",
      text:"The writing experiment asks for four coherent paragraphs with four supplied ending sentences in order. In our miniature, one paragraph must end at a locked pier and the next with a boat leaving. A plan can introduce the spare key first or move straight to a rescue. The paper samples candidate plans and asks a judge to choose among them. It also judges completed stories.\nCompare the plans before comparing their finished prose. One proposal says why the character can leave a locked pier. Another only promises a rescue. A plan that addresses the causal gap gives the model a clearer next drafting step even before a sentence is written.",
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
    "Sketch one story plan that introduces the spare key before the pier scene.",
    "Offer another plan that starts with the rescue and explain its intended transitions.",
    "A judge prefers the plan whose two required endings follow most naturally in this toy."
  ],
  "note": "Plan voting assigns value relative to competing thoughts. It has a different job from grading one arithmetic state in isolation."
},
      after:"An arithmetic grader can check a final expression exactly. A writing judge instead compares how well pieces work together, so agreement with human preferences is a separate question."
    },
    {heading:"Why an oracle and a vote are different baselines",
      page:6,ref:"§4.1 · Table 2 and Figure 3",
      text:"Suppose twenty completed expressions contain one valid 24 solution and nineteen mistakes, each with a different derivation. A perfect checker can recover the right expression from the pile. A voter which only sees a standardized final answer can lose it if several mistakes repeat one wrong ending. Table 2 distinguishes best of 100 chain samples, self-consistency with 100, and width-five tree search.\nIf the oracle and tree both return a winning expression, you still need to compare what each generated along the way. An expanded arithmetic state and a full sampled chain may require different numbers of tokens or model calls. The same count of items is not necessarily the same cost.",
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
    "Chain-of-thought self-consistency achieved 9 percent with 100 samples.",
    "An oracle checking 100 complete chains found a valid expression for 49 percent.",
    "Tree search with width five achieved 74 percent in the same reported problem set."
  ],
  "note": "Values come from Table 2. Zeros before reveal stand for bars not displayed yet, rather than study results."
},
      after:"Best-of-100 in this comparison is an oracle success rate. The favorable result says a correct answer occurred at least once, while tree nodes and sampled completions are different amounts of work."
    }
  ]
};
