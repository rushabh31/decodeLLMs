export default {
  "reading": {
    "title": "Medusa project · Tree attention and typical acceptance",
    "url": "https://sites.google.com/view/medusa-llm",
    "lesson": "Compare the project’s tree-attention diagram with its typical acceptance explanation. Our threshold exercise opens the decision made at one checked position on that tree."
  },
  "sections": [
    {
      "heading": "Let uncertainty move the typical-acceptance threshold",
      "text": "An invented candidate has target probability 0.07. Choose a local uncertainty level, expressed as entropy H in nats. With hard threshold 0.10 and entropy factor 0.40, the comparison uses the smaller of 0.10 and 0.40 × exp(−H). At H equal to 1 the candidate fails. At H equal to 2 the threshold is about 0.054 and it passes.\nEntropy measures how uncertain or spread out the target probabilities are. A high entropy lowers the example threshold and can let a .07 word pass. This affects only subsequent positions for the typical acceptance rule. The first greedy token follows a separate decision to ensure progress.",
      "page": 5,
      "ref": "§2.3.1 · Typical acceptance rule",
      "figure": {
        "label": "Entropy in nats",
        "alt": "The threshold marker moves past the fixed candidate probability.",
        "note": "The toy parameters illustrate the rule. Passing the threshold does not preserve the target distribution.",
        "min": 1,
        "max": 4,
        "step": 1,
        "value": 2,
        "h": 248,
        draw(v, PI) {
          const threshold=Math.min(.1,.4*Math.exp(-v))
          const x=q=>66+515*q/.12
          let svg=PI.text(320,32,'Probability at the checked position')
          svg+=PI.rect(x(0),85,515,39,'#efebf7',6)+PI.rect(x(0),85,515*threshold/.12,39,'#f3dce5',6)
          svg+=PI.line(x(threshold),70,x(threshold),140,'#a95776',4)
          svg+=PI.circle(x(.07),105,12,'#7152dc')
          for(const t of [0,.04,.08,.12]) svg+=PI.text(x(t),172,t.toFixed(2),22)
          return svg+PI.text(320,222,`Threshold ${threshold.toFixed(3)} · Candidate 0.070`,24)
        },
        readout(v) {
          const t=Math.min(.1,.4*Math.exp(-v))
          return `Entropy ${v}: candidate 0.070 ${.07>t?'passes':'fails'} threshold ${t.toFixed(3)}.`
        }
      },
      "after": "The rule loosens the threshold as the target distribution spreads out. On the first valid token the algorithm guarantees progress with a greedy choice, then applies this check to subsequent tokens."
    },
    {
      "heading": "Choose where a sparse tree spends its nodes",
      "text": "Assume a toy first head’s top two guesses are right 70% and 20% of the time. The best second head guess is right 60%. Under an independence assumption, growing that second choice under the best first candidate yields an estimated 42% joint accuracy. Growing under the second gives 12%. Calibration can rank where another tree node is likely to help.\nMultiply the suggested .70 first-head hit chance by .60 at the next offset for .42 under the toy independence assumption. The weaker parent gives .12. In real text, guesses at consecutive positions often depend on each other, so calibration-derived ranks are heuristics for which nodes are worth buying.",
      "page": 6,
      "ref": "§2.3.3 · Optimized tree construction",
      "figure": {
        "label": "Candidate branch",
        "kind": "bars",
        "names": [
          "Parent A",
          "Parent B"
        ],
        "frames": [
          [
            0.7,
            0.2
          ],
          [
            0.42,
            0.12
          ],
          [
            0.42,
            0
          ]
        ],
        "captions": [
          "The two first-position candidates start with different calibrated hit rates.",
          "Multiplying both by 0.60 gives joint estimates of 0.42 and 0.12.",
          "A tight toy node budget devotes the second-depth node to the stronger path."
        ],
        "note": "This example assumes independent hit rates and invented calibration values."
      },
      "after": "Medusa uses head and rank accuracy estimated on a calibration dataset. Candidate quality can shift on unfamiliar topics or response styles."
    },
    {
      "heading": "See why the greedy first token protects liveness",
      "text": "Imagine three candidate paths whose first token is shared and whose second tokens all fail the chosen acceptance check. A decoder that waited for a full path could stall. Medusa’s typical rule commits a greedy first token, then extends only as far as checks pass. In this toy case it emits one token and begins a fresh verification step.\nLiveness means the decoding loop always advances. Read the first outlined token as the one held even when both tentative second tokens fail. That new prefix then becomes the input to the next pass. Without that guarantee an all-failing extension set could keep the response stuck.",
      "page": 5,
      "ref": "§2.3.1 · First-token guarantee",
      "figure": {
        "label": "Commit a prefix",
        "kind": "tokens",
        "names": [
          "Greedy",
          "Branch A",
          "Branch B",
          "Next pass"
        ],
        "frames": [
          [
            2,
            1,
            1,
            0
          ],
          [
            2,
            3,
            3,
            0
          ],
          [
            4,
            0,
            0,
            2
          ]
        ],
        "captions": [
          "A greedy first token is ready even before evaluating longer paths.",
          "Each candidate second token fails its threshold check in the toy example.",
          "Commit the first token and begin another pass from the new prefix."
        ],
        "note": "The fixture isolates the minimum progress guarantee."
      },
      "after": "Progress is a property of the decoding rule. Accepting more tokens still depends on which candidate extensions the heads propose."
    },
    {
      "heading": "Separate direct joint training from staged adaptation",
      "text": "Table 2 reports MT-Bench quality 6.17 for baseline Vicuna-7B, 5.925 for direct fine-tuning, 6.23 for Medusa-1, and 6.18 for Medusa-2. The latter’s joint recipe uses two stages. It starts with head training and later adapts the backbone with a combined loss and training controls. These rows help distinguish one implementation of joint training from another.\nThe MT-Bench score is assigned by a judging model used in the study. Similar values show that the tested model and acceptance choices can reach comparable rated responses on that benchmark. They leave open exact distributional differences and how performance changes under another judge or prompt mix.",
      "page": 9,
      "ref": "§3.3.3 · Table 2, MT-Bench",
      "figure": {
        "label": "Quality evidence",
        "kind": "bars",
        "names": [
          "Baseline",
          "Direct",
          "Medusa-1",
          "Medusa-2"
        ],
        "frames": [
          [
            6.17,
            5.925,
            0,
            0
          ],
          [
            6.17,
            5.925,
            6.23,
            0
          ],
          [
            6.17,
            5.925,
            6.23,
            6.18
          ]
        ],
        "captions": [
          "Direct fine-tuning lands below the reported 6.17 baseline.",
          "Training just the heads yields a reported 6.23.",
          "The staged joint recipe yields 6.18 while reaching a higher measured speedup."
        ],
        "note": "An unrevealed row displays zero before its measured score appears."
      },
      "after": "Quality here is a GPT-4 judge score. The table can support a comparison on MT-Bench while leaving exact distribution matching and evaluation noise separate."
    },
    {
      "heading": "Budget candidate verification as well as acceptance",
      "text": "Suppose a toy tree verifies in one time unit and emits two tokens. A bigger tree raises expected accepted length to three tokens and verification to 1.7 time units. Its throughput falls from 2 to about 1.76 tokens per unit. A sparse tree with the same three accepted tokens in 1.2 units would finish faster than either.\nDivide accepted tokens by units of verification time. Moving from two to three accepted tokens improves throughput only if verification costs less than one and a half times as much. A sparse tree can make the same accepted length preferable by removing unlikely calculations.",
      "page": 8,
      "ref": "§3.3.1 · Figure 4a–b",
      "figure": {
        "label": "Trees compared",
        "kind": "bars",
        "names": [
          "Accepted",
          "Time",
          "Rate"
        ],
        "frames": [
          [
            2,
            1,
            2
          ],
          [
            3,
            1.7,
            1.765
          ],
          [
            3,
            1.2,
            2.5
          ]
        ],
        "captions": [
          "A small tree emits two tokens in one time unit.",
          "A larger dense tree uses 1.7 units to produce three tokens, reducing throughput.",
          "A sparse alternative takes 1.2 units and reaches 2.5 tokens per unit."
        ],
        "note": "Counts and time units are invented to reproduce the measured qualitative trade-off."
      },
      "after": "The paper’s sparse tree can improve acceptance with fewer nodes than a dense tree. Local hardware costs determine whether those accepted tokens translate to speed."
    }
  ]
}
