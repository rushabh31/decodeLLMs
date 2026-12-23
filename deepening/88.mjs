export default {
  "reading": {
    "title": "Kimi k1.5 · Training system overview",
    "url": "https://github.com/MoonshotAI/Kimi-k1.5#key-ingredients-of-kimi-k15",
    "lesson": "Compare the system’s reinforcement-learning diagram with the response segments below. Notice why a long response can span more than one training iteration."
  },
  "sections": [
    {
      "heading": "Resume a rollout under a new policy version",
      "text": "Version A writes three of nine toy response tokens. Version B reuses those and adds three. Version C sees the resulting six-token prefix and finishes. A saved prefix contains samples from whichever policies produced those tokens, rather than being a fresh sequence from C.",
      "page": 9,
      "ref": "§2.6.2 · Partial rollouts and replay buffer",
      "figure": {
        "label": "Training iteration",
        "alt": "Completed response segments accumulate with a distinct mark for the active policy.",
        "note": "The response length and policy labels are invented. The report describes partial rollouts within its iterative training loop.",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 248,
        draw(v, PI) {
          const colors=['#e4d8fa','#ccece1','#f7dfb4']
          let svg=PI.text(320,33,'Cached reasoning prefix and new segment')
          for(let i=0;i<3;i++){
            const x=115+203*i
            svg+=PI.tag(x,84,`Policy ${'ABC'[i]}`,i<v?colors[i]:'#eeedf4','#403070',171,42,22)
            for(let k=0;k<3;k++) svg+=PI.rect(x-67+k*45,119,39,44,i<v?colors[i]:'#eeedf4',6,i===v-1?'#7152dc':'#d0cadb',i===v-1?3:1)
          }
          return svg+PI.text(320,214,v===3?'Complete response':'Store partial response',23)
        },
        readout(v) {
          return `Iteration ${v}: reuse ${3*(v-1)} prefix tokens and generate ${3} with policy ${'ABC'[v-1]}. ${3*v}/9 tokens complete.`
        }
      },
      "after": "A reuse mechanism saves generation work. Tracking policy provenance matters for the training objective when different checkpoints contributed to one response."
    },
    {
      "heading": "Find the shortest correct teacher answer",
      "text": "The report samples eight answers per prompt in shortest rejection sampling. In the toy group, lengths 9, 16 and 24 are available, with only the 16- and 24-token answers correct. Discard 9 before ranking the remaining lengths.",
      "page": 7,
      "ref": "§2.4 · Shortest rejection sampling",
      "figure": {
        "label": "Select a trace",
        "kind": "tokens",
        "names": [
          "9 wrong",
          "16 right",
          "24 right"
        ],
        "frames": [
          [
            1,
            1,
            1
          ],
          [
            3,
            2,
            2
          ],
          [
            3,
            4,
            0
          ]
        ],
        "captions": [
          "Begin with three candidate answers.",
          "The verifier rejects length 9 and keeps lengths 16 and 24.",
          "Select the verified answer at length 16."
        ],
        "note": "The three toy lengths represent a smaller group than the report’s eight."
      },
      "after": "The selected answer is compact because it is among the verified replies, not because every shorter reply was a good model of reasoning."
    },
    {
      "heading": "Compare merging and preference training",
      "text": "An average of aligned parameter values 0.2 and 0.8 produces 0.5 in a toy model merge. Preference optimization changes weights by training on pairs that prefer the shortest verified response to a less desirable one. A longer correct answer can be dispreferred under the paper’s length criterion.",
      "page": 7,
      "ref": "§2.4 · Model merging and DPO",
      "figure": {
        "label": "Parameter view",
        "kind": "trace",
        "names": [
          "Short",
          "Long",
          "Merged"
        ],
        "frames": [
          [
            0.2,
            null,
            null
          ],
          [
            0.2,
            0.8,
            null
          ],
          [
            0.2,
            0.8,
            0.5
          ]
        ],
        "captions": [
          "Read 0.2 from the short checkpoint.",
          "Read 0.8 from the long checkpoint.",
          "The average of the corresponding coordinates is 0.5."
        ],
        "note": "The parameter values are invented. The report describes both long-to-short methods."
      },
      "after": "Weight merging and preference training alter a model in different ways despite sharing a goal of efficient reasoning."
    },
    {
      "heading": "See what the old policy anchors",
      "text": "For a selected token with reference probability 0.40, new probabilities 0.20, 0.40, or 0.70 have ratios 0.5, 1, and 1.75. Their natural logarithms are about −0.69, 0, and 0.56. The report’s objective penalizes a broader distribution change and also rewards successful samples.",
      "page": 5,
      "ref": "§2.3.2 · Online policy optimization, Equation 2",
      "figure": {
        "label": "Policy probability",
        "kind": "bars",
        "names": [
          "Old %",
          "New %"
        ],
        "frames": [
          [
            40,
            20
          ],
          [
            40,
            40
          ],
          [
            40,
            70
          ]
        ],
        "captions": [
          "0.20 is half the reference probability.",
          "0.40 equals the reference.",
          "0.70 is 1.75 times the reference probability."
        ],
        "note": "The single-token probabilities are invented."
      },
      "after": "The ratio for one token illustrates drift in probability. It is not the KL of an entire response distribution."
    },
    {
      "heading": "Measure a short model by both axes",
      "text": "Section 3.4 (p. 13) reports AIME 2024 at 60.8 pass@1 for the RL-shortened model at 3,272 tokens on average over eight runs. A hypothetical model with the same score and 5,000 tokens would use 1,728 more per response on average. Keep sampling and task conditions aligned before reading such a savings as a method gain.",
      "page": 14,
      "ref": "§3.4 · Figure 7",
      "figure": {
        "label": "Efficiency comparison",
        "kind": "trace",
        "names": [
          "Short RL",
          "Same score",
          "Saving"
        ],
        "frames": [
          [
            3272,
            null,
            null
          ],
          [
            3272,
            5000,
            null
          ],
          [
            3272,
            5000,
            1728
          ]
        ],
        "captions": [
          "The measured shortened run averages 3,272 tokens.",
          "The hypothetical comparison ties its score at 5,000 tokens.",
          "The difference is 1,728 generated tokens on average."
        ],
        "note": "The first value is reported. The second model is hypothetical."
      },
      "after": "Compute an efficiency difference at comparable accuracy rather than interpreting the shortest answer as automatically best."
    }
  ]
}
