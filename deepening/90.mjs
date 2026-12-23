export default {
  "reading": {
    "title": "Understanding Reasoning LLMs · Sebastian Raschka",
    "url": "https://magazine.sebastianraschka.com/p/understanding-reasoning-llms",
    "lesson": "Compare the diagram of a short direct answer and an answer with intermediate steps. This guide adds a way to distinguish repeated text from a new line of useful work."
  },
  "sections": [
    {
      "heading": "See when a completed repeat penalizes an entire span",
      "text": "The trace reads ‘divide both sides, then divide both sides.’ At the second ‘both,’ the active span is still different from the original phrase. The following ‘sides’ completes the repeated three-word span. Algorithm 1 assigns the penalty to all three tokens of that newer occurrence.",
      "page": 6,
      "ref": "§4.5 · Repetition penalty, Algorithm 1 on page 18",
      "figure": {
        "label": "Trace position",
        "alt": "The active three-token span shifts. Once a repeat is detected, all three tokens in that second occurrence are highlighted.",
        "note": "Three words stand in for model-token n-grams. The sketch marks the full span that receives the penalty on repeat detection.",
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
            const fill=active&&v===3 ? '#f4d8e4':active ? '#e4d8fa' : i<=end ? '#e9f4ef' : '#f1eef6'
            svg+=PI.tag(x,99,w,fill,'#403070',82,48,21)
          })
          svg+=PI.line(54+(end-2)*88,134,54+end*88,134,'#7152dc',4)
          return svg+PI.text(320,192,v===3?'Repeated span gets the penalty':'No repeated span at this position',24)
        },
        readout(v) {
          return ['“Divide both sides” occurs for the first time.','“Then divide both” is a new span.','The final “sides” completes a previously seen span. All three words in the repeated occurrence receive the penalty.'][v-1]
        }
      },
      "after": "A number or phrase can recur in a legitimate check. Separate repetition counts from the purpose of the repeated content when diagnosing a trace."
    },
    {
      "heading": "Keep the repetition signal local",
      "text": "Isolate the contribution from a −1 penalty attached to the repeated span’s last token. With discount 0.5, that one signal contributes −0.5 to the previous token and −0.25 to the one before it. With discount 1, both contributions are −1. The full reward calculation also includes penalties assigned directly to every token of the repeated span.",
      "page": 6,
      "ref": "§4.6 · Discount factors",
      "figure": {
        "label": "One penalty’s contribution",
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
          "Isolate the −1 contribution from the span’s last token.",
          "A 0.5 discount propagates −0.5 and −0.25.",
          "With discount 1, both older positions receive −1."
        ],
        "note": "Values are invented. The plot isolates one contribution; the algorithm assigns direct penalties to the entire repeated span."
      },
      "after": "Outcome credit need not have the same propagation as repetition credit. The settings determine how far backward each signal influences earlier actions."
    },
    {
      "heading": "Read the cold-start comparison before and after RL",
      "text": "Keep the MATH training prompts and Llama-3.1-8B backbone fixed. Change the constructed versus emergent supervised examples and compare MATH500 at 48.2% versus 54.1%. The matching reinforcement stage lifts them by 4.2 and 5.3 points to 52.4% and 59.4%.",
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
          "Constructed and emergent start at 48.2% and 54.1%.",
          "They reach 52.4% and 59.4% after RL.",
          "The improvements are 4.2 and 5.3 percentage points."
        ],
        "note": "The bars show measured accuracy and differences calculated from it."
      },
      "after": "This matched comparison helps isolate the trace source under the tested conditions. Different tasks may reward different demonstration styles."
    },
    {
      "heading": "Watch how short-form verification selects prompts",
      "text": "The short-answer subset starts from a reference answer extraction and samples two responses. When neither matches the extracted answer, drop that prompt. A simple numeric question with answer 21 can pass. A proof or ambiguous extraction can fail the filter without being an invalid problem.",
      "page": 7,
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
          "Three prompts enter the example with equal eligibility.",
          "Only one has a short answer usable by the exact checker.",
          "Keep the question that also yields a recognized correct sample."
        ],
        "note": "The three prompts are invented. The filter follows the report’s WebInstruct procedure."
      },
      "after": "The data filter and the answer verifier jointly change the training distribution. Check that the intended reasoning tasks still appear afterward."
    },
    {
      "heading": "See why a context limit can act like a penalty",
      "text": "A toy trace finishes at token 8 with a correct answer. Another reaches the 12-token limit without finishing, and a third gives an incorrect answer at token 10. Normal outcome reward assigns 1 to the first and zero to the other two, so the cap can remove reward even without a special length penalty.",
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
          "The early correct completion earns 1.",
          "The truncated completion has no final answer and receives zero.",
          "The wrong answer fits the limit but still receives zero."
        ],
        "note": "The lengths and rewards are invented. The paper discusses the implicit length pressure from the context cap.",
        "rows": [
          "Correct",
          "Capped",
          "Wrong"
        ]
      },
      "after": "A context limit can pressure a model toward ending sooner because a truncated solution has no correct output to score."
    }
  ]
}
