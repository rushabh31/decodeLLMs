export default {
  "reading": {
    "title": "Understanding Reasoning LLMs · Sebastian Raschka",
    "url": "https://magazine.sebastianraschka.com/p/understanding-reasoning-llms",
    "lesson": "Compare the diagram of a short direct answer and an answer with intermediate steps. This guide adds a way to distinguish repeated text from a new line of useful work."
  },
  "sections": [
    {
      "heading": "Find the exact token that completes a repeated span",
      "text": "An invented reasoning trace contains the phrase “divide both sides” twice. Start with the first occurrence and advance until the same three words appear again. The paper’s n-gram penalty targets the token that completes a repeated span, so a long answer can contain many useful steps before one local penalty appears.\nThe penalty is triggered by the completion of the repeated sequence, not by each word that ever appeared before. In arithmetic, a necessary quantity may legitimately recur. A useful diagnostic compares repeated spans with the intermediate purpose of the repetition, such as restating a subtotal in a final check.",
      "page": 6,
      "ref": "§4.5 · Repetition penalty, Algorithm 1 on page 18",
      "figure": {
        "label": "Trace position",
        "alt": "The active three-token span shifts and the repeated completion is flagged.",
        "note": "Three-word spans are an invented, easily readable stand-in for token n-grams.",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 227,
        draw(v, PI) {
          const words=['divide','both','sides','then','divide','both','sides']
          const ends=[2,5,6]
          const end=ends[v-1]
          let svg=PI.text(320,32,'Three-word spans in one toy trace')
          words.forEach((w,i)=>{
            const x=54+i*88
            const active=i>=end-2&&i<=end
            const fill=i===6&&v===3 ? '#f4d8e4':active ? '#e4d8fa' : i<=end ? '#e9f4ef' : '#f1eef6'
            svg+=PI.tag(x,99,w,fill,'#403070',82,48,21)
          })
          svg+=PI.line(54+(end-2)*88,134,54+end*88,134,'#7152dc',4)
          return svg+PI.text(320,192,v===3?'Repeated span completed':'No repeated span at this position',24)
        },
        readout(v) {
          return ['“Divide both sides” occurs for the first time.','“Then divide both” is a new span.','The final “sides” completes a previously seen span and gets the penalty.'][v-1]
        }
      },
      "after": "An automatic n-gram penalty can locate obvious loops, yet legitimate reuse of notation or a necessary reminder can also match. The authors combine it with correctness feedback. At the second move, the ending “both” has appeared before, yet the three-word window has changed. The penalty waits for the complete window to recur."
    },
    {
      "heading": "Keep the repetition signal local",
      "text": "Assume a toy one-point penalty lands on the token that completes the loop. If future rewards are discounted by 0.5 per earlier position, the previous two tokens receive contributions of −0.5 and −0.25. With discount 1, the same penalty reaches those positions at full strength. The paper explores different discounts for repetition and correctness.\nWith discount .5, the potential effect of a future repetition on an earlier action falls by half per step. This lets a penalty speak most directly about the nearby tokens while a final-answer judgment can still reach back to earlier decisions. The toy numbers illustrate useful credit assignment, not a universal discount.",
      "page": 6,
      "ref": "§4.6 · Discount factors",
      "figure": {
        "label": "Penalty assignment",
        "kind": "trace",
        "names": [
          "Two back",
          "One back",
          "Repeated"
        ],
        "frames": [
          [
            0,
            0,
            -1
          ],
          [
            -0.25,
            -0.5,
            -1
          ],
          [
            -1,
            -1,
            -1
          ]
        ],
        "captions": [
          "A strictly local penalty applies only at repetition completion.",
          "At discount 0.5, positions one and two tokens earlier receive −0.5 and −0.25.",
          "An undiscounted signal reaches both earlier positions at −1."
        ],
        "note": "These values illustrate discounted credit assignment, separate from measured scores."
      },
      "after": "A penalty can focus on the local repetition while an answer-level correctness signal remains relevant to reasoning steps much earlier in a trace."
    },
    {
      "heading": "Read the cold-start comparison before and after RL",
      "text": "The paper compares Llama-3.1-8B fine-tuned on constructed long traces and distilled emergent traces on the same MATH training prompts. On MATH500, constructed starts at 48.2% and reaches 52.4% after RL. Emergent starts at 54.1% and reaches 59.4%. The prespecified trace source changes the starting point and the resulting gain.\nRead the grouped bars after supervised training and again after reinforcement. The first gap shows that the initialization conditions were already unequal before receiving rewards. The second stage shows how much those starting traces can matter in a later training phase under the reported conditions.",
      "page": 4,
      "ref": "§3.3 · Table 1",
      "figure": {
        "label": "Ablation stage",
        "kind": "bars",
        "names": [
          "Constructed",
          "Emergent"
        ],
        "frames": [
          [
            48.2,
            54.1
          ],
          [
            52.4,
            59.4
          ],
          [
            4.2,
            5.3
          ]
        ],
        "captions": [
          "After supervised fine-tuning, MATH500 is 48.2% versus 54.1%.",
          "After RL the two conditions reach 52.4% and 59.4%.",
          "Subtract each baseline to get gains of 4.2 and 5.3 percentage points."
        ],
        "note": "The last frame reports percentage-point change rather than accuracy."
      },
      "after": "The comparison keeps the base model and prompt set fixed. Trace source can also change quality, length, and other properties together."
    },
    {
      "heading": "Watch how short-form verification selects prompts",
      "text": "The authors first extract short reference answers for WebInstruct and then sample two responses. They discard a prompt when neither response matches the extracted answer. Imagine one prompt whose verified answer is 21, another needing an informal proof, and a third with an ambiguous answer extraction. Only the one with a recognized matching sample enters the short-form subset.\nA rule-based verifier needs an answer it can compare to an extracted target. A free-form explanation may be entirely valid but hard to parse. Removing those prompts changes the training distribution, so comparing two verifier choices also requires knowing which prompts each one saw.",
      "page": 8,
      "ref": "§5.2 · WebInstruct filtering and verifiers",
      "figure": {
        "label": "Verification path",
        "kind": "tokens",
        "names": [
          "Exact number",
          "Proof",
          "Ambiguous"
        ],
        "frames": [
          [
            1,
            1,
            1
          ],
          [
            4,
            0,
            3
          ],
          [
            2,
            3,
            3
          ]
        ],
        "captions": [
          "The three invented prompts initially have equal eligibility.",
          "The first gets a usable exact answer. The others need more interpretation.",
          "Only the prompt with a recognized valid sample survives this toy rule."
        ],
        "note": "The exercise mirrors the short-form extraction and rejection stages."
      },
      "after": "The process yields roughly 189,000 responses across 115,000 prompts. Its rule-based verifier has an easier job at the cost of changing which question types survive."
    },
    {
      "heading": "See why a context limit can act like a penalty",
      "text": "A classic outcome reward grants one point to a correct final answer. In a toy batch, one trace ends at token 8 and answers correctly, one reaches token 12 at the limit without answering, and one ends at token 10 with a wrong answer. The first earns the reward. The later responses get no correctness credit even without an added length term.\nAt the cap, a trajectory may still be in the middle of arithmetic. For correctness scoring it looks like any failed attempt if it never produces the answer. A model can learn to finish sooner from that pattern without being given an explicit extra penalty for reaching the limit.",
      "page": 4,
      "ref": "§4.1 · Context-window stability, Figure 2",
      "figure": {
        "label": "Generation outcome",
        "kind": "grid",
        "names": [
          "Length",
          "Reward"
        ],
        "frames": [
          [
            [
              8,
              1
            ],
            [
              null,
              null
            ],
            [
              null,
              null
            ]
          ],
          [
            [
              8,
              1
            ],
            [
              12,
              0
            ],
            [
              null,
              null
            ]
          ],
          [
            [
              8,
              1
            ],
            [
              12,
              0
            ],
            [
              10,
              0
            ]
          ]
        ],
        "captions": [
          "The short correct answer earns one point.",
          "The truncated trace uses the full budget and produces no correct ending.",
          "Finishing within the budget also gives zero when the answer is incorrect."
        ],
        "note": "Numbers are invented to isolate an implicit penalty from the context cap.",
        "rows": [
          "Correct",
          "Capped",
          "Wrong"
        ]
      },
      "after": "The paper reports some long-CoT runs drifting to their 16K window and losing training accuracy. Clipping constrains the available endings and can affect the learned length distribution."
    }
  ]
}
