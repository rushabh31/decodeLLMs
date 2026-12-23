export default {
  "reading": {
    "title": "Medusa project · Tree attention and typical acceptance",
    "url": "https://sites.google.com/view/medusa-llm",
    "lesson": "Compare the project’s tree-attention diagram with its typical acceptance explanation. Our threshold exercise opens the decision made at one checked position on that tree."
  },
  "sections": [
    {
      "heading": "Let uncertainty move the typical-acceptance threshold",
      "text": "Suppose the target model gives a proposed later token probability 0.070. Typical acceptance compares it with min(0.10, 0.40 exp(−H)) in this toy. At entropy H = 1, the second quantity is about 0.147, so the cutoff is 0.100 and the token fails. At H = 2 it falls to 0.054, so the same candidate passes. The entropy belongs to the full target distribution at this prefix and is measured in nats.",
      "page": 5,
      "ref": "§2.3.1 · Typical acceptance rule",
      "figure": {
        "label": "Entropy in nats",
        "alt": "The threshold marker moves past the fixed candidate probability.",
        "note": "The probability stays at 0.070. Moving the entropy control moves only the cutoff.",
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
      "after": "This threshold is only for extending beyond the guaranteed first choice. A permissive cutoff can accept words that exact sampling would choose with a different frequency."
    },
    {
      "heading": "Choose where a sparse tree spends its nodes",
      "text": "Two invented first-position candidates have hit rates 0.70 and 0.20. A further head’s top guess has hit rate 0.60. If we assume the hits are independent, extending the first parent gives 0.42 and extending the second gives 0.12. If there is only one spare tree slot, the first extension is preferable under this model.",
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
          "The earlier choice can begin with a high or a low hit rate.",
          "Both extensions multiply by 0.60 in this toy.",
          "Spend the one spare node on the path with estimate 0.42."
        ],
        "note": "Invented independent hit rates for comparing candidate placement."
      },
      "after": "Neighboring words are often dependent. Head- and rank-based averages are calibration heuristics and can change with the prompt mix."
    },
    {
      "heading": "See why the greedy first token protects liveness",
      "text": "Two paths both follow the first greedy token. At the next position neither proposed word crosses the threshold. The system keeps the first token anyway and uses the newly extended prefix to propose another tree. This is the progress guarantee, even when the proposal heads find no usable later words.",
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
          "The next greedy token is available first.",
          "Both proposed extensions fail their own checks.",
          "Commit one token and begin another pass."
        ],
        "note": "Two invented branches share the guaranteed first choice."
      },
      "after": "An extra token beyond that first choice still requires a candidate to pass. Measured speed can fall when the heads frequently offer incompatible words."
    },
    {
      "heading": "Separate direct joint training from staged adaptation",
      "text": "Table 2 reports Vicuna-7B at 6.17 on MT-Bench. Direct joint fine-tuning gives 5.925. MEDUSA-1 reaches 6.23 and the staged MEDUSA-2 recipe reaches 6.18. Warming up the heads before adapting the shared network distinguishes the final recipe from direct training.",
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
          "Compare direct fine-tuning at 5.925 with the 6.17 reference.",
          "MEDUSA-1 with a frozen backbone gives 6.23.",
          "The staged MEDUSA-2 recipe gives 6.18."
        ],
        "note": "Published quality scores in Table 2. A blank stage just means the comparison has yet to reveal its bar."
      },
      "after": "MT-Bench here uses a GPT-4 judge. The comparison measures judged responses under the tested settings and leaves exact distributional behavior unmeasured."
    },
    {
      "heading": "Budget candidate verification as well as acceptance",
      "text": "A toy tree emits two tokens in one time unit. A dense alternative emits three in 1.7, or about 1.76 per unit. Having more usable tokens per pass still loses time here, because verification grew by more than the factor 3 ÷ 2. A sparse choice getting three tokens in 1.2 units reaches 2.5 per unit.",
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
          "Two tokens in one unit gives a rate of 2.",
          "Three tokens in 1.7 units gives about 1.76.",
          "Three tokens in 1.2 units gives 2.5."
        ],
        "note": "Invented timings and emitted tokens. The figure plots all three quantities to show the ratio."
      },
      "after": "The break-even check is verification time versus accepted length. Measure both on representative prompts and the actual runtime before choosing a larger tree."
    }
  ]
}
