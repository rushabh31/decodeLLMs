export default {
  "reading": {
    "title": "Learning to Reason with LLMs · Evals",
    "url": "https://openai.com/index/learning-to-reason-with-llms/",
    "lesson": "Look at the solid pass@1 bars and shaded 64-sample consensus. Both use the same evaluation questions, while the second spends more samples and adds a rule for selecting an answer."
  },
  "sections": [
    {
      "heading": "Score a partial solution by finishing it repeatedly",
      "text": "Run four toy continuations after each of two partial algebra moves. Move 1 produces success, failure, success, success. Move 2 produces failure, success, failure, failure. The final observed means are 3/4 and 1/4, while after two draws both were 1/2.",
      "page": 8,
      "ref": "§3.3 · Monte Carlo and tree-search simulation",
      "figure": {
        "label": "Completions per move",
        "alt": "Success and failure tiles appear and averages update for two partial moves.",
        "note": "The outcomes are invented and the sample is too small for confident statistical separation.",
        "min": 1,
        "max": 4,
        "step": 1,
        "value": 2,
        "h": 224,
        draw(v, PI) {
          const rows = [[1,0,1,1],[0,1,0,0]]
          let svg = PI.text(320,33,'Outcomes after each partial move')
          rows.forEach((out,i) => {
            const y=94+i*79
            svg += PI.text(47,y+7,'Move '+(i+1),22,'#202238',650,'start')
            out.forEach((ok,k) => {
              svg += PI.tag(205+k*73,y,k<v ? (ok ? '✓':'×') : '·',k>=v ? '#f1eef7': ok ? '#c7eadf':'#f5dce5','#3c315e',55,47,24)
            })
            const wins=out.slice(0,v).reduce((a,b)=>a+b,0)
            svg+=PI.text(556,y+7,`${wins}/${v}`,24)
          })
          return svg
        },
        readout(v) {
          const a=[1,1,2,3][v-1], b=[0,1,1,1][v-1]
          return `${v} ${v===1?'completion':'completions'} each. Partial move 1: ${a}/${v} correct. Partial move 2: ${b}/${v} correct.`
        }
      },
      "after": "A rollout estimates how well the continuation policy finishes from a node. Changing the continuation policy can change these means even with fixed first steps."
    },
    {
      "heading": "Turn a preference pair into feedback",
      "text": "Both traces end at 36. One derives 6 × 6, the other gets there after invalid cancellation. A terminal check gives both full credit. A reviewer can prefer the valid derivation, giving Direct Preference Optimization a pair whose relative likelihood can change against a reference policy.",
      "page": 10,
      "ref": "§4.2 · Direct preference optimization",
      "figure": {
        "label": "Feedback used",
        "kind": "grid",
        "names": [
          "Correct",
          "Preferred"
        ],
        "frames": [
          [
            [
              1,
              null
            ],
            [
              1,
              null
            ]
          ],
          [
            [
              1,
              1
            ],
            [
              1,
              0
            ]
          ],
          [
            [
              null,
              1
            ],
            [
              null,
              0
            ]
          ]
        ],
        "captions": [
          "The outcome accepts both answers of 36.",
          "Review selects the valid derivation.",
          "The preference objective uses the ranking to adjust relative likelihood."
        ],
        "note": "The pair is invented. A real preference objective has a reference policy and its own training settings.",
        "rows": [
          "Valid",
          "Invalid"
        ]
      },
      "after": "Preference labels are only useful if they rank a relevant property. Length, tone or other artifacts could otherwise become what the learner optimizes."
    },
    {
      "heading": "Use process and outcome feedback together",
      "text": "One trace starts with an error and corrects it before finishing. Another reasons correctly first and then copies the wrong last number. Opposite final outcomes hide where the two paths diverge. Process labels can identify where each should be repaired.",
      "page": 9,
      "ref": "§4 · Figure 2, panels (b) and (c)",
      "figure": {
        "label": "Inspect feedback",
        "kind": "grid",
        "names": [
          "Step 1",
          "Step 2",
          "Answer"
        ],
        "frames": [
          [
            [
              null,
              null,
              1
            ],
            [
              null,
              null,
              0
            ]
          ],
          [
            [
              0,
              1,
              null
            ],
            [
              1,
              1,
              null
            ]
          ],
          [
            [
              0,
              1,
              1
            ],
            [
              1,
              1,
              0
            ]
          ]
        ],
        "captions": [
          "Final labels show which solution finished correctly.",
          "Process labels identify the early error and the other trace’s valid opening.",
          "Joint labels distinguish recovery from a late mistake."
        ],
        "note": "The traces and the step judgments are constructed.",
        "rows": [
          "Trace A",
          "Trace B"
        ]
      },
      "after": "Combine outcome and process labels when both goals matter and the extra annotations are reliable. A model can receive different signals for the same trace from the two checks."
    },
    {
      "heading": "Compare majority vote with best-of-three selection",
      "text": "Sample 12, 12, and 18 on a question whose answer is 18. Majority voting selects 12 because two replies agree. A reliable verifier scores 18 as the valid result and can choose it instead. Both selectors had access to the same three proposals. Figure 3 (p. 13, §5) gives the relevant search comparison. Figure 4 provides related training-free alternatives that use richer feedback than this vote.",
      "page": 17,
      "ref": "§7 · Figure 4, Related training-free test-time methods",
      "figure": {
        "label": "Select a candidate",
        "kind": "tokens",
        "names": [
          "12 A",
          "12 B",
          "18",
          "Selected"
        ],
        "frames": [
          [
            2,
            2,
            2,
            0
          ],
          [
            4,
            4,
            3,
            1
          ],
          [
            3,
            3,
            4,
            2
          ]
        ],
        "captions": [
          "The sample contains two 12s and one 18.",
          "Majority voting selects 12.",
          "The verifier selects 18."
        ],
        "note": "The candidate numbers and verifier are invented."
      },
      "after": "Several sampled candidates increase opportunity. A selection method still determines whether the delivered answer benefits."
    },
    {
      "heading": "Check what an exact benchmark reward leaves out",
      "text": "Two paths reach the intended location, but one crosses a blocked square. A terminal location test gives both a point. A legality check rejects the second path at the blocked square, so a combined test passes only the legal route.",
      "page": 22,
      "ref": "§8 · Figure 5, reasoning tasks and benchmarks",
      "figure": {
        "label": "Verification detail",
        "kind": "grid",
        "names": [
          "Final place",
          "Legal path",
          "Combined"
        ],
        "frames": [
          [
            [
              1,
              null,
              null
            ],
            [
              1,
              null,
              null
            ]
          ],
          [
            [
              1,
              1,
              null
            ],
            [
              1,
              0,
              null
            ]
          ],
          [
            [
              1,
              1,
              1
            ],
            [
              1,
              0,
              0
            ]
          ]
        ],
        "captions": [
          "Both final locations match.",
          "One path includes a prohibited step.",
          "The holistic check gives credit only to the legal path."
        ],
        "note": "The navigation routes are invented.",
        "rows": [
          "Legal",
          "Blocked"
        ]
      },
      "after": "A terminal check that ignores legality can reward a shortcut. Encode that constraint in the benchmark when it is part of the goal."
    }
  ]
}
