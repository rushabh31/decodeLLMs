export default {
  "reading": {
    "title": "s1 · Test-time scaling plots",
    "url": "https://github.com/simplescaling/s1#s1-simple-test-time-scaling",
    "lesson": "Trace the horizontal thinking-token budget on the repository’s scaling figure. Our scorecard separates following a budget from improving under a larger one."
  },
  "sections": [
    {
      "heading": "Distinguish budget control from score improvement",
      "text": "The toy short, medium, and long settings use 80, 220, and 240 thinking tokens. The medium target is 100–199, so 220 misses it despite scoring 48%, the best accuracy shown. The short run scores 34% and fits. The long run scores 47% and also fits.",
      "page": 4,
      "ref": "§3.2 · Control, Scaling and Performance",
      "figure": {
        "label": "Requested budget",
        "alt": "A marker tracks actual thinking tokens against a highlighted permitted range.",
        "note": "The token counts, ranges, and scores are invented.",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 240,
        draw(v, PI) {
          const used=[80,220,240]
          const actual=[34,48,47]
          const min=[0,100,200], max=[100,200,280]
          const x=n=>66+n*1.82
          let svg=PI.text(320,32,'Thinking tokens')+PI.rect(x(0),70,510,42,'#f0edf6',8)
          svg+=PI.rect(x(min[v-1]),70,x(max[v-1])-x(min[v-1]),42,'#c7eadf',8)
          svg+=PI.path(`M${x(used[v-1])} 59v65`,'#7152dc',5)
          for(const n of [0,100,200,280]) svg+=PI.text(x(n),150,n,22)
          return svg+PI.tag(320,197,`Accuracy ${actual[v-1]}%`,'#e6dcfa','#403070',306,50,24)
        },
        readout(v) {
          return ['80 tokens fit the short budget. Accuracy is 34%.','220 tokens exceed the medium budget. Accuracy is 48%.','240 tokens fit the long budget. Accuracy is 47%.'][v-1]
        }
      },
      "after": "Decoding control and answer quality are different measurements. A report can improve one and make the other worse."
    },
    {
      "heading": "Why a token-bound instruction can miss",
      "text": "A prompt can say ‘think for 300 tokens’ and still let the toy run emit 420. A hard cap inserts the delimiter exactly at 300 thinking tokens. For a lower target, catch an end marker at 180, suppress it, and extend the prefix.",
      "page": 4,
      "ref": "§3.1 · Budget forcing and conditional baselines",
      "figure": {
        "label": "Intervention",
        "kind": "bars",
        "names": [
          "Target",
          "Thinking",
          "Overrun"
        ],
        "frames": [
          [
            300,
            420,
            120
          ],
          [
            300,
            300,
            0
          ],
          [
            300,
            180,
            0
          ]
        ],
        "captions": [
          "The soft instruction allows 420 tokens.",
          "The hard cap stops thinking at 300.",
          "Suppressing the early delimiter continues a prefix of 180 tokens."
        ],
        "note": "These token counts are invented to compare the two controls."
      },
      "after": "Instruction-based length control relies on model compliance. The decoding operation acts on the boundary token itself."
    },
    {
      "heading": "Read the three outcomes of a scaling comparison",
      "text": "Budget forcing and rejection sampling achieve 100% control in the table, yet their scaling statistics are 15 and −35. Prompting with a token limit gives 40% control. Their best measured accuracies are 56.7%, 40%, and 40% respectively. The paper’s scaling metric summarizes the trend across tested budgets rather than giving the peak.",
      "page": 6,
      "ref": "§5.2 · Table 3",
      "figure": {
        "label": "Reported measure",
        "kind": "trace",
        "names": [
          "Forcing",
          "Token prompt",
          "Rejection"
        ],
        "frames": [
          [
            100,
            40,
            100
          ],
          [
            56.7,
            40,
            40
          ],
          [
            15,
            -24,
            -35
          ]
        ],
        "captions": [
          "Read the share of compliant runs first.",
          "Then compare peak accuracy at 56.7%, 40%, and 40%.",
          "Read the signed scaling statistic separately."
        ],
        "note": "The three measurements describe the reported AIME24 setup."
      },
      "after": "A method can keep the lengths inside tolerance and still become less accurate at larger sizes."
    },
    {
      "heading": "Use a small test set when interpreting uncertainty",
      "text": "The 59K-full training run gets 16 AIME2024 problems correct, and s1K gets 15. That is 53.3% versus 50.0% on 30 questions. The paired bootstrap interval spans −13.3 to +20.0 percentage points. It includes sizable differences in either direction.",
      "page": 6,
      "ref": "§5.1 · Table 2, paired bootstrap intervals",
      "figure": {
        "label": "AIME sample",
        "kind": "tiles",
        "names": [
          "s1K",
          "59K-full"
        ],
        "frames": [
          [
            15,
            0
          ],
          [
            15,
            16
          ],
          [
            14,
            16
          ]
        ],
        "captions": [
          "Curated s1K gets 15 of 30.",
          "59K-full gets 16 of 30.",
          "Changing one answer can readily shift this small gap."
        ],
        "note": "The first two frames are measured counts. The last is a toy one-item change."
      },
      "after": "With this test size, changing one item moves the displayed accuracy by about 3.3 points. Strong claims about the data recipe need evidence beyond that single observed gap."
    },
    {
      "heading": "Compute what more same-model votes can and cannot fix",
      "text": "Three sampled solutions conclude 18, 18, and 21 for a puzzle whose true answer is 21. The vote picks 18, while a single trace that notices its own mistake may reach 21. A longer trace can also keep its mistake, so neither compute layout determines the answer by itself.",
      "page": 5,
      "ref": "§4 · Figure 4, sequential and parallel scaling",
      "figure": {
        "label": "Spend the tokens",
        "kind": "tokens",
        "names": [
          "Try 1",
          "Try 2",
          "Try 3",
          "Answer"
        ],
        "frames": [
          [
            1,
            1,
            1,
            0
          ],
          [
            4,
            4,
            3,
            1
          ],
          [
            2,
            0,
            0,
            4
          ]
        ],
        "captions": [
          "Start three candidate solutions from the prompt.",
          "Two wrong samples outvote the correct one.",
          "A successful continuous revision would preserve the corrected answer."
        ],
        "note": "The numbers and traces are invented."
      },
      "after": "Selection quality matters after independent sampling. Revision quality matters when continuing a trace."
    }
  ]
}
