export default {
  "reading": {
    "title": "ARC Prize · ARC-AGI-1 and ARC-AGI-2 technical guide",
    "url": "https://arcprize.org/guide/1",
    "lesson": "Compare the example’s color grids with their numeric JSON. Look for where the solver decides which cells form objects and what dimensions to return. Here that choice can change the score."
  },
  "sections": [
    {
      "heading": "Choose what counts as one object",
      "text": "A toy four-by-four ARC grid has two adjacent purple cells and a third purple cell separated from them. Under side-connected grouping there are two objects. Treat all purple cells as a single object and there is one. Move between grouping rules and choose which count would match a demonstration whose output shows two marks.\nUnder the one-color interpretation the gap has no effect on the group count. Under side-connected grouping the isolated cell is a separate object. A third grouping could count each pixel independently. Compare the candidate counts with the supplied demonstration before claiming which interpretation the task needs.",
      "page": 48,
      "ref": "§III.1.2 · Objectness priors, Figure 5",
      "figure": {
        "label": "Grouping rule",
        "alt": "Different outlines group grid cells by individual pixel, color, or side connection.",
        "note": "The grid and its candidate outputs are invented.",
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
      "after": "ARC makes spatial contiguity and common color available as useful concepts. Demonstrations tell the solver which object interpretation supports the intended rule. The separated mark belongs to the purple set under color grouping and forms a different component under contiguity. An asymmetric example distinguishes rules that produce the same count elsewhere."
    },
    {
      "heading": "Use exact shape as part of the answer",
      "text": "A toy rule crops a grid to fit the smallest rectangle containing all purple marks. The correct output is two rows by three columns. One candidate preserves all the marks in a four-by-four canvas. Another produces the right dimensions but changes one mark’s location. Both fail. The original task protocol requires both matching dimensions and cell values.\nThe output must match the rectangle dimensions before the marks can be compared cell for cell. A row or column of extra background can break equality even if all marked points appear. Think of the output as an array whose shape is tested along with its contents.",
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
          "Keeping the input dimensions preserves cells but misses the target shape.",
          "A correctly cropped shape with one moved cell still fails.",
          "With both dimensions and cells correct, the candidate earns a pass."
        ],
        "note": "One and zero encode exact match in the last column.",
        "rows": [
          "Proposed",
          "Target"
        ]
      },
      "after": "The answer is an entire grid. Within the original paper’s evaluation design a solver can try up to three times per test input, with only a yes or no for each attempt."
    },
    {
      "heading": "Use a demonstration that disambiguates two rules",
      "text": "Suppose a demo shows a point in the upper left and asks the solver to place a copy at the lower right. A transpose across the opposite diagonal and a half-turn both fit that specific case. Give a new demonstration with a mark in the upper-right corner. The half-turn moves it to the lower left, while the diagonal reflection keeps it in place.\nUse a marked cell on the diagonal that a reflection keeps fixed. A half-turn based on the center of the grid can move that cell elsewhere. A demonstration that forces the choice between those outcomes gives more useful evidence than another example on which both rules agree.",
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
          "On the first corner, both rules place the copy in the same position.",
          "Introduce a mark on the reflection axis to create a discriminating demonstration.",
          "The new output can now rule out the rotation hypothesis."
        ],
        "note": "The example uses reflection across the upper-right to lower-left diagonal."
      },
      "after": "Additional examples are valuable when predictions diverge. When all demonstrations lie in a symmetric special case, an apparently correct transformation may fail a new test."
    },
    {
      "heading": "Count what a new solution must learn",
      "text": "In the paper’s theoretical definition, generalization difficulty compares the information needed to transform a training-time solution into a sufficient evaluation solution with the size of that evaluation solution. In an invented coding-language example, a ten-instruction evaluation program might need four new instructions once the training program is supplied as a helper. Its toy relative complexity would be about 0.4.\nA helper made from the training solution can shorten the instructions needed to solve the evaluation task. If none of the new task’s operations are already available, more instructions remain to be learned. The paper formalizes that intuition using shortest description length, rather than directly counting a person’s written steps.",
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
          "If the training program already works, only a negligible adapter might be needed.",
          "A toy ten-instruction solution with four new instructions illustrates relative complexity 0.4.",
          "A substantially different evaluation rule could require nearly an entire new program."
        ],
        "note": "Instruction counts are invented pedagogical stand-ins for description lengths."
      },
      "after": "The paper’s formula refers to shortest programs in a fixed universal language. These countable descriptions convey the idea and should not be treated as exact ARC difficulty measurements."
    },
    {
      "heading": "Check how a private set can remove a shortcut",
      "text": "Three invented solvers have access to the training tasks and the same grid examples at test time. One developer has previously seen the ten scored evaluation items and encodes their answers. A second uses only public training tasks and general tools. A fresh private evaluation removes the first developer’s privileged preview while still providing each task’s demonstrations.\nA private set withholds exact test tasks before evaluation, while leaving their demonstration pairs visible during the evaluation. That balance reduces incentives to hard-code outcomes and supports measuring fast adaptation. Tasks from a familiar transformation family can still be easier because knowledge built on prior tasks remains usable.",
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
              1,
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
          ],
          [
            [
              1,
              0,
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
          "Seeing the hidden target can let one developer encode a shortcut.",
          "A private protocol gives neither solver the answer key.",
          "Removing task demonstrations from one solver creates another unfair comparison."
        ],
        "note": "In this toy diagram a one means information is available to the solver or its developer.",
        "rows": [
          "Solver A",
          "Solver B"
        ]
      },
      "after": "The private set helps ask whether the system can infer a new rule at test time. It still tests only capabilities represented by its sample of tasks and declared priors."
    }
  ]
}
