export default {
  "reading": {
    "title": "Improving Mathematical Reasoning with Process Supervision · OpenAI",
    "url": "https://openai.com/index/improving-mathematical-reasoning-with-process-supervision/",
    "lesson": "Compare the process and outcome curves as the candidate pool grows. Our small worksheet opens that selection step and shows why the chosen reduction can favor a different solution."
  },
  "sections": [
    {
      "heading": "How does the same grader choose between two valid traces?",
      "text": "One trace has two steps at 0.92, giving 0.8464. Another gives 0.95 to each step. With three steps its product is about 0.857, still higher. With four steps it falls to about 0.815 and the shorter trace now wins.",
      "page": 20,
      "ref": "Appendix F.2 · Table 4",
      "figure": {
        "label": "Steps in longer trace",
        "alt": "A growing row of individually strong step labels gives the longer trace a smaller product as more factors are multiplied.",
        "note": "The scores and equivalent ways of presenting the arithmetic are invented.",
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
      "after": "A minimum score would keep all of the 0.95 traces ahead of the 0.92 trace without accounting for their increasing number of steps. Both rules define how step information enters the ranking."
    },
    {
      "heading": "Decide how an ambiguous label affects ranking",
      "text": "For one step the toy grade probabilities are 0.65 positive, 0.25 neutral and 0.10 negative. Use only the positive value for 0.65, or count neutral as acceptable for 0.90. Against a second score of 0.95 the products become 0.6175 and 0.855.",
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
          "Using positive only gives 0.6175 for the full trace.",
          "Counting neutral as acceptable gives product 0.855.",
          "With the same neutral treatment, the minimum is 0.90."
        ],
        "note": "The example uses invented grades and compares rules discussed by the appendix."
      },
      "after": "A minimum rule instead returns 0.90 under the positive-plus-neutral convention. This example isolates a choice about label interpretation from a separate choice about aggregation."
    },
    {
      "heading": "Spend a five-solution review budget on diagnostic errors",
      "text": "The active learning strategy takes 80% of its new labels from convincing wrong-answer traces and 20% from other high-scoring samples. Give it five places and four go to the highly scored failures. The last place comes from the remaining pool.",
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
          "Start by choosing two highly scored wrong answers.",
          "Fill four slots from that diagnostic set.",
          "Use the fifth slot for the best remaining alternative."
        ],
        "note": "The five places illustrate the reported selection proportion."
      },
      "after": "Selecting this distribution directs reviewer work toward weaknesses without removing all examples of other kinds. The labels specify what was judged better within the selected data."
    },
    {
      "heading": "Count which problems ever reached the labelers",
      "text": "The original MATH split contains 7,500 train and 5,000 test problems. The study selects 500 of the original test problems uniformly for its held-out evaluation. It includes the other 4,500 in the labeling pool alongside the original training data.",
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
          "Begin with the 7,500 original training problems.",
          "Add 4,500 original test problems to labeling.",
          "Keep the other 500 for evaluation."
        ],
        "note": "The bars count problem membership in the original and revised evaluation split."
      },
      "after": "The 500 held-out prompts can have generated candidates during evaluation. That differs from exposing a grader to labeled steps for those prompts during training."
    },
    {
      "heading": "Explain why more candidate solutions can hurt a faulty ranker",
      "text": "A pool starts with a valid solution at reward score 0.8. A wrong response scored 0.9 can arrive later and win. The candidate set improves in size while the ranker makes a worse decision. In Figure 6 the outcome model’s easiest quintile can fall slightly with larger pools.",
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
          "At first the valid solution has the best score.",
          "An erroneous new candidate joins the set.",
          "A flawed ranker can select the error over the valid solution."
        ],
        "note": "Both numerical reward scores are invented. Figure 6 supplies the measured quintile comparison."
      },
      "after": "The tested process model remains robust on that slice. Pass-like coverage and the actual selection rule answer different questions, which helps explain why a larger pool alone is insufficient."
    }
  ]
};
