export default {
  "reading": {
    "title": "ARC Prize · ARC-AGI-1 and ARC-AGI-2 technical guide",
    "url": "https://arcprize.org/guide/1",
    "lesson": "Compare the example’s color grids with their numeric JSON. Look for where the solver decides which cells form objects and what dimensions to return. Here that choice can change the score."
  },
  "sections": [
    {
      "heading": "Choose what counts as one object",
      "text": "A new invented grid holds two touching purple cells and a separated purple cell. If one object is all marks of the same color, the count is one. If an object is a side-connected component, the count is two. Counting individual marked positions would give three. Ask which grouping predicts an output with two markers.",
      "page": 48,
      "ref": "§III.1.2 · Objectness priors, Figure 5",
      "figure": {
        "label": "Grouping rule",
        "alt": "Different outlines group grid cells by individual pixel, color, or side connection.",
        "note": "Invented grouping comparison after the objectness discussion of Figure 5.",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 248,
        draw(v, PI) {
          let svg=PI.text(167,33,'Input marks',24)+PI.text(474,33,'Proposed count',24)
          for(let r=0;r<4;r++) for(let c=0;c<4;c++){
            const mark=(r===0&&c<2)||(r===2&&c===3)
            svg+=PI.rect(83+c*41,54+r*41,35,35,mark?'#9678e3':'#efebf7',4)
          }
          const boxes=v===1?[[79,50,166,126]]:v===2?[[79,50,85,44],[202,132,43,44]]:[[79,50,43,44],[120,50,43,44],[202,132,43,44]]
          for(const [x,y,w,h] of boxes) svg+=PI.rect(x,y,w,h,'none',5,'#403070',2.5)
          for(let i=0;i<v;i++) svg+=PI.circle(425+48*i,141,16,'#9678e3')
          return svg
        },
        readout(v) {
          return ['Common-color grouping gives one object, even across the gap.','Side-connected grouping gives two objects, matching the toy demonstration.','Treating each occupied cell as its own object gives three.'][v-1]
        }
      },
      "after": "Treating connected cells as an object can generalize to different sizes and positions. A demonstration using multiple separated components helps distinguish it from same-color grouping."
    },
    {
      "heading": "Use exact shape as part of the answer",
      "text": "A crop operation asks for the smallest rectangle enclosing the purple marks. The reference is two rows by three columns. Keeping the right color pattern inside a four-by-four canvas still fails. Switching to two by three and misplacing one marked cell also fails. The required output is both the right dimensions and each expected value.",
      "page": 47,
      "ref": "§III.1.1 · Exact output and trials",
      "figure": {
        "label": "Output candidate",
        "kind": "grid",
        "names": [
          "Rows",
          "Columns",
          "Exact"
        ],
        "frames": [
          [
            [
              4,
              4,
              0
            ],
            [
              2,
              3,
              1
            ]
          ],
          [
            [
              2,
              3,
              0
            ],
            [
              2,
              3,
              1
            ]
          ],
          [
            [
              2,
              3,
              1
            ],
            [
              2,
              3,
              1
            ]
          ]
        ],
        "captions": [
          "The first guess keeps the wrong 4 × 4 canvas.",
          "The second has the right shape with one mismatched value.",
          "The final output matches both shape and contents."
        ],
        "note": "Invented crop with a 2 × 3 expected matrix.",
        "rows": [
          "Proposed",
          "Target"
        ]
      },
      "after": "The original protocol allows three attempts per test input and gives binary feedback. It does not reveal the location of a bad cell."
    },
    {
      "heading": "Use a demonstration that disambiguates two rules",
      "text": "Starting at (1,1), both a half-turn and a reflection across the opposite diagonal produce (4,4). One demonstration gives no way to distinguish the two. Try a mark on that diagonal at (1,4). The half-turn makes (4,1), whereas reflection leaves (1,4) unchanged. The extra example supplies evidence that the first one could not supply.",
      "page": 48,
      "ref": "§III.1.2 · Figure 4, symmetry from demonstrations",
      "figure": {
        "label": "Candidate rules",
        "kind": "tokens",
        "names": [
          "First",
          "Rotate",
          "Reflect",
          "New input",
          "Separate"
        ],
        "frames": [
          [
            2,
            2,
            2,
            0,
            0
          ],
          [
            2,
            2,
            2,
            4,
            0
          ],
          [
            0,
            3,
            2,
            2,
            4
          ]
        ],
        "captions": [
          "One corner case fits both candidate rules.",
          "Offer a new input where the operators might disagree.",
          "The half-turn moves the mark and reflection keeps it."
        ],
        "note": "Invented disambiguation inspired by discussion of symmetry priors."
      },
      "after": "This comparison uses the opposite diagonal, separate from the main-diagonal rule in the opening. The choice of an informative example depends on the candidate rules still under consideration."
    },
    {
      "heading": "Count what a new solution must learn",
      "text": "Imagine the shortest evaluation program in a toy vocabulary has ten instructions. If starting with a training solution lets the writer describe the new program in only four instructions, the new part is four tenths of its standalone size. If little can be reused, the fraction rises. Chollet’s formal difficulty measure uses shortest program lengths with stated priors and the training information supplied.",
      "page": 35,
      "ref": "§II.2.1 · Relative algorithmic complexity and difficulty",
      "figure": {
        "label": "New information",
        "kind": "shares",
        "names": [
          "Reused",
          "New"
        ],
        "frames": [
          [
            10,
            0
          ],
          [
            6,
            4
          ],
          [
            1,
            9
          ]
        ],
        "captions": [
          "Already having the right solution can leave no new instructions.",
          "Four new instructions out of a standalone ten give a fraction of 0.4.",
          "When only one instruction is reusable, nine remain."
        ],
        "note": "Invented program lengths after the generalization-difficulty definition."
      },
      "after": "These instruction counts illustrate conditional description length. They are not calculated measures of a real task or a particular solver."
    },
    {
      "heading": "Check how a private set can remove a shortcut",
      "text": "One invented developer saw the scored grids and stored their outputs. Another learned operations from the public training set. Both can solve the already known cases, but only the second practice supports an independent held-out comparison. In a private test, hide the exact keys and evaluation puzzle set from both teams beforehand. Show the specific puzzle’s demonstrations when testing each solver.",
      "page": 45,
      "ref": "§II.3.2 · Developer-aware generalization checklist",
      "figure": {
        "label": "Information access",
        "kind": "grid",
        "names": [
          "Prior tasks",
          "Task demos",
          "Hidden key"
        ],
        "frames": [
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
          ],
          [
            [
              1,
              0,
              0
            ],
            [
              1,
              0,
              0
            ]
          ],
          [
            [
              1,
              1,
              0
            ],
            [
              1,
              1,
              0
            ]
          ]
        ],
        "captions": [
          "A preview supplies one developer with the hidden answer.",
          "Withhold exact puzzles and keys before the evaluation.",
          "A valid attempt still sees its own demonstration pairs."
        ],
        "note": "Invented access patterns after the developer-aware evaluation proposal.",
        "rows": [
          "Solver A",
          "Solver B"
        ]
      },
      "after": "A private split reduces the ability to embed answers to those tasks. Performance still depends on general priors and the range of skills sampled by the private puzzles."
    }
  ]
}
