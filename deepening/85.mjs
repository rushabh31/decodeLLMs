export default {
  "reading": {
    "title": "Learning to Reason with LLMs · Evals",
    "url": "https://openai.com/index/learning-to-reason-with-llms/",
    "lesson": "Look at the solid pass@1 bars and shaded 64-sample consensus. Both use the same evaluation questions, while the second spends more samples and adds a rule for selecting an answer."
  },
  "sections": [
    {
      "heading": "Score a partial solution by finishing it repeatedly",
      "text": "Two invented first moves leave the same algebra problem unfinished. Four completions from each move produce successful endings with patterns shown below. Reveal one completion at a time and watch the average reward change. This is a Monte Carlo estimate of how readily a particular completion policy can finish from a partial step.\nThe score at one draw is either all or nothing. With four outcomes it is a fraction, such as three successes out of four. If the continuation policy becomes more capable, that fraction may rise even when the first step stays word-for-word identical. The estimated value belongs to their combination.",
      "page": 8,
      "ref": "§3.2 · Monte Carlo and tree-search simulation",
      "figure": {
        "label": "Completions per move",
        "alt": "Success and failure tiles appear and averages update for two partial moves.",
        "note": "The outcomes and the tiny sample are invented.",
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
          return `${v} completions each. Partial move 1: ${a}/${v} correct. Partial move 2: ${b}/${v} correct.`
        }
      },
      "after": "An estimate of 3 out of 4 is evidence about these sampled completions. With a different continuation policy, the partial step might earn a different average. At the first draw, one move looks perfect and the other hopeless. Ask whether either label would survive if you had hundreds of samples under the same completion policy."
    },
    {
      "heading": "Turn a preference pair into feedback",
      "text": "Two toy traces both return 36. The first derives it by multiplying six by six. The second picks 36 after an invalid cancellation. An outcome checker gives both traces a point. A reviewer can still prefer the first. Direct Preference Optimization uses a pair such as this to move the model’s relative likelihood toward the preferred trace, measured against a reference policy.\nA preference tells the learner which completed trace the reviewer wants favored. A reference policy provides the comparison for how those outputs were ranked before preference training. The exact objective works with relative probabilities, so comparing the pair differs from treating both traces as equally good examples to imitate.",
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
          "The final-answer checker assigns one to both traces.",
          "A reviewer labels the valid derivation as the preferred response.",
          "Preference training consumes the ranking between the paired responses."
        ],
        "note": "The labels are invented. A preference pair supplies comparative feedback.",
        "rows": [
          "Valid",
          "Invalid"
        ]
      },
      "after": "One labeled pair ranks two responses to the same prompt. The preference captures the reviewer’s criterion and still needs validation on new prompts."
    },
    {
      "heading": "Use process and outcome feedback together",
      "text": "Consider two three-step solutions. One adds a correction after an early mistaken step and finishes correctly. The other has sound opening steps and finishes with a copying error. The terminal verifier favors the first. A step checker can identify where each one went wrong. Engineers can combine these signals or use one for generating training data and the other for final acceptance.\nFollow the trace whose first calculation is wrong but later repaired. A terminal reward can label it a successful response, while a step verifier can still point out where the mistake began. If steps earn local credit, the system needs to avoid rewarding confident explanations of unsupported calculations.",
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
          "Only final labels identify which trace ends correctly.",
          "Process labels expose an early error and the other trace’s valid opening.",
          "With both labels visible, the two kinds of failure become distinguishable."
        ],
        "note": "One denotes success at the labeled position. All check results are invented.",
        "rows": [
          "Trace A",
          "Trace B"
        ]
      },
      "after": "A verifier that sees only the answer cannot locate the bad step. A process checker is only as reliable as its labels for intermediate moves."
    },
    {
      "heading": "Compare majority vote with best-of-three selection",
      "text": "Suppose a model writes three invented answers to one question, 12, 12, and 18. Two share the wrong result. Majority vote emits 12. A verifier that recognizes 18 as valid can choose the minority answer instead, so having more samples only creates useful alternatives when the selection rule can distinguish them.\nMore votes help when useful reasoning shows up often enough to win them. Even three independent attempts may select the same popular wrong answer. Best-of-three selection asks a different question. It uses a judge to choose among the sampled answers, so accuracy can fall if the judge prefers a polished failure.",
      "page": 17,
      "ref": "§7 · Figure 4, training-free test-time methods",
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
          "The generated candidates include both two matching wrong answers and one correct outlier.",
          "A majority rule follows the repeated answer of 12.",
          "An independent correct verifier instead selects 18."
        ],
        "note": "The outputs and verifier are illustrative."
      },
      "after": "Consensus measures repeatability within the model’s samples. A reliable independent verifier can rescue an unusual valid answer, and a poor verifier can reverse that benefit."
    },
    {
      "heading": "Check what an exact benchmark reward leaves out",
      "text": "An algebra puzzle and a navigation puzzle both finish with scorable answers. For a toy navigation task, two plans end at the same location, but one walks through a blocked square. A terminal checker that tests only the location gives both a point. A benchmark whose verifier also tests intermediate legality gives the second route zero.\nA checker can verify every listed grid coordinate as well as the final location. That extra observation changes the reward and makes a shortcut through a wall visible. For a task such as planning from ambiguous natural language, defining which intermediate moves count as legal may require additional judgment.",
      "page": 22,
      "ref": "§8 · Figure 5, reasoning tasks and benchmarks",
      "figure": {
        "label": "Verification detail",
        "kind": "grid",
        "names": [
          "Final place",
          "Legal path"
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
              1,
              1
            ],
            [
              0,
              0
            ]
          ]
        ],
        "captions": [
          "A final-location checker gives both routes a success.",
          "Tracking path legality identifies one rule violation.",
          "A full checker treats the illegal route as failing overall."
        ],
        "note": "Each cell indicates a toy verifier judgment, where one means success.",
        "rows": [
          "Legal",
          "Blocked"
        ]
      },
      "after": "Reported results across reasoning domains compare different problem structures and verifiers. A benchmark’s reward surface determines what a model is encouraged to practice."
    }
  ]
}
