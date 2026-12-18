export default {
  "reading": {
    "title": "Improving Mathematical Reasoning with Process Supervision · OpenAI",
    "url": "https://openai.com/index/improving-mathematical-reasoning-with-process-supervision/",
    "lesson": "Compare the process and outcome curves as the candidate pool grows. Our small worksheet opens that selection step and shows why the chosen reduction can favor a different solution."
  },
  "sections": [
    {
      "heading": "How does the same grader choose between two valid traces?",
      "text": "One solution to the sticker problem has two steps rated 0.92 each. Another breaks the same arithmetic into several steps, all rated 0.95 each. The minimum-step score favors the second trace because its weakest step is still stronger. A product multiplies every score together, so the longer solution can lose despite a better score on each step. Adjust the number of written steps in the longer trace and check where the product ranking reverses.\n\nIf you keep splitting a good explanation into ever more lines, each additional factor below one shrinks the product. The minimum rule has a different failure mode. It can ignore several middling steps if none is worse than the weakest one.",
      "page": 20,
      "ref": "Appendix F.2 · Table 4",
      "figure": {
        "label": "Steps in longer trace",
        "alt": "A growing row of individually strong step labels gives the longer trace a smaller product as more factors are multiplied.",
        "note": "Invented scores. The paper compares both reductions and notes the product’s length bias.",
        "min": 2,
        "max": 6,
        "step": 1,
        "value": 4,
        "h": 269,
        draw(v,{text,tag,rect}){
          const a=.92**2,b=.95**v;
          let art=text(320,28,'Each additional step multiplies the score',24);
          for(const [i,[label,n,count,p,ink]] of [['Short',a,2,.92,'#235cb4'],['Long',b,v,.95,'#00796e']].entries()){
            const y=76+i*71;
            art+=text(24,y+5,label,22,ink,650,'start');
            for(let j=0;j<count;j++)art+=tag(139+j*68,y,p.toFixed(2),'#ece5f8',ink,62,35,20);
            art+=rect(114,y+24,408,13,'#f1edf7',5)+rect(114,y+24,408*n,13,ink,5)+text(594,y+18,n.toFixed(3),22,ink);
          }
          return art+text(320,247,b>=a?'The longer trace has the higher product':'The shorter trace has the higher product',23,'#6141c8');
        },
        readout(v){return 'Two 0.92 steps score '+(.92**2).toFixed(3)+'. '+v+' steps of 0.95 score '+(.95**v).toFixed(3)+'. By minimum step score, the longer trace always ranks higher here.';}
      },
      "after": "The product drops from about 0.857 at three 0.95 steps to 0.815 at four, crossing the short trace’s 0.846. The paper’s best reported rule uses the product but acknowledges the modest length bias."
    },
    {
      "heading": "Decide how an ambiguous label affects ranking",
      "text": "The process reward model estimates three label probabilities at each boundary. Suppose a step has positive probability 0.65, neutral 0.25 and negative 0.10. Taking only the positive probability gives a per-step score of 0.65. Treating a neutral as acceptable gives 0.90. With another step scoring 0.95, the corresponding products are about 0.62 and 0.86. The appendix explicitly tests both variants.\n\nA neutral label can mean that the step is technically valid but unhelpful. Grouping it with positives makes ranking more tolerant of that ambiguity. The alternative scoring rule tests how much that tolerance affects the final choice.",
      "page": 20,
      "ref": "Appendix F.2 · Table 4",
      "figure": {
        "label": "Choose what counts as acceptable",
        "kind": "bars",
        "names": [
          "First step",
          "Second step",
          "Whole trace"
        ],
        "frames": [
          [
            0.65,
            0.95,
            0.6175
          ],
          [
            0.9,
            0.95,
            0.855
          ],
          [
            0.9,
            0.95,
            0.9
          ]
        ],
        "captions": [
          "With neutral excluded, the first step contributes 0.65 and the product is 0.6175.",
          "Accepting neutral raises the first contribution to 0.90 and the product to 0.855.",
          "Using a minimum with neutral accepted instead gives the smaller step score of 0.90."
        ],
        "note": "Invented label probabilities. Table 4 separately measures these choices on real candidate pools."
      },
      "after": "The measured best-of-1,860 scores span only 77.4% through 78.2% across the four reductions tested. Small differences in evaluation accuracy can coexist with meaningful score changes on a particular trace."
    },
    {
      "heading": "Spend a five-solution review budget on diagnostic errors",
      "text": "The active-learning experiment selects 80% of its review set from convincing wrong-answer solutions and 20% from the best remaining samples. In a toy budget of five, inspect four wrong-looking-by-answer-key traces that the current process judge rated highly. Then add one remaining high-rated trace, which can be correct or incorrect. The goal is to find mistakes that reveal a weakness in the existing judge, while still showing it some examples outside that bucket.\n\nThe 80% rule applies to the annotations gathered in this study. It does not assign every wrong answer a high reward. It chooses cases that are worth sending to the stronger grader or to reviewers.",
      "page": 9,
      "ref": "§4.2 · Active learning, Figure 4 discussion",
      "figure": {
        "label": "Allocate the labeling budget",
        "kind": "tiles",
        "names": [
          "Hard errors",
          "Best of rest"
        ],
        "frames": [
          [
            2,
            0
          ],
          [
            4,
            0
          ],
          [
            4,
            1
          ]
        ],
        "captions": [
          "Begin by prioritizing high-scoring solutions whose final answers fail checking.",
          "Four of five slots now come from the convincing wrong-answer pool.",
          "Use the last slot for a strong remaining solution, regardless of answer status."
        ],
        "note": "Toy five-example budget matching the experiment’s 80/20 selection proportions."
      },
      "after": "The small-scale experiment estimates 2.6 times the data efficiency of uniform labeling under its surrogate setup. It depends on a selection scorer and a strong process grader supplying the labels."
    },
    {
      "heading": "Count which problems ever reached the labelers",
      "text": "The MATH benchmark originally provides 7,500 training problems and 5,000 test problems. The researchers added 4,500 problems from the original test split to their labeling pool and then held out a uniformly selected set of 500 for evaluation. A solution to one of those 500 could enter a test candidate pool, but that test problem did not supply the process labels used to train the grader.\n\nThe relevant set size is 500 for the reported comparison. A test result from all 5,000 original problems would include many questions used in this training collection and would answer a different evaluation question.",
      "page": 18,
      "ref": "Appendix C · Figure 5",
      "figure": {
        "label": "Inspect the split",
        "kind": "bars",
        "names": [
          "Base split",
          "Added pool",
          "Held out"
        ],
        "frames": [
          [
            7500,
            0,
            0
          ],
          [
            7500,
            4500,
            0
          ],
          [
            7500,
            4500,
            500
          ]
        ],
        "captions": [
          "Begin with 7,500 training problems from the original MATH training split.",
          "An additional 4,500 problems from the original test split join training.",
          "The remaining 500 test problems form the actual held-out evaluation subset."
        ],
        "note": "Problem counts. Only the last group contributes to the reported held-out test evaluation."
      },
      "after": "Figure 5 compares difficulty and subject histograms for the whole benchmark and the held-out subset. A representative sample can still yield a different score from an experiment evaluating on all 5,000 original test items."
    },
    {
      "heading": "Explain why more candidate solutions can hurt a faulty ranker",
      "text": "Suppose a correct solution with reward score 0.8 is already in the set. An erroneous but convincing solution arriving later receives 0.9. The set still contains the original correct solution, but a flawed judge now chooses the new wrong one. More samples improve coverage without necessarily improving ranking. Figure 6 reports that the outcome reward model’s performance can fall slightly in the easiest quintile as the pool grows, while the tested process model remains robust on that slice.\n\nA larger pool gives a good ranker more opportunities to find a valid explanation. It also gives a weak ranker more tempting mistakes. Separate “is the good answer anywhere in the list?” from “did the scorer move it to the top?”",
      "page": 21,
      "ref": "Appendix G · Figure 6",
      "figure": {
        "label": "Grow a candidate pool",
        "kind": "tokens",
        "names": [
          "Valid 0.8",
          "Wrong 0.3",
          "Wrong 0.9",
          "Selected"
        ],
        "frames": [
          [
            2,
            0,
            0,
            4
          ],
          [
            2,
            3,
            0,
            4
          ],
          [
            1,
            3,
            4,
            3
          ]
        ],
        "captions": [
          "The correct solution is the only candidate and therefore wins.",
          "A clearly weaker incorrect solution does not change the choice.",
          "A confidently misranked new solution knocks the correct one out of first place."
        ],
        "note": "Invented scores show one failure mode. Figure 6 reports aggregate selection performance across difficulty quintiles."
      },
      "after": "Candidate diversity increases the chance of finding a good explanation and can also reveal weaknesses in a reward model. Compare both the generator’s coverage and the ranker’s decisions when increasing the search budget."
    }
  ]
};
