export default {
  "reading": {
    "title": "LIMO · Overview and original v1 resources",
    "url": "https://github.com/GAIR-NLP/LIMO#overview",
    "lesson": "Compare the 100,000- and 800-example runs in the project overview’s AIME24 chart. The exercise below opens one of the curation decisions behind the smaller training set."
  },
  "sections": [
    {
      "heading": "Reconstruct the score used to rank candidate traces",
      "text": "Multiply each trace proxy by its weight, then add the four contributions. For the second trace, compute 0.70 × 0.30 + 0.30 × 0.20 + 0.40 × 0.25 + 1.00 × 0.25 = 0.62. A trace scoring 0.62 on every component also totals 0.62 because the weights sum to one.",
      "page": 5,
      "ref": "§3.1.2 · Reasoning chain construction",
      "figure": {
        "label": "Candidate trace",
        "alt": "Four weighted subscore bars change for each candidate.",
        "note": "The weights are reported. The subscores are invented normalized inputs.",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 236,
        draw(v, PI) {
          const rows=[[0.5,1,.4,.4],[.7,.3,.4,1],[.62,.62,.62,.62]]
          const names=['Length','Validation','Exploration','Connections']
          const weights=[.30,.20,.25,.25]
          let svg=PI.text(318,27,'Weighted contribution to ranking')
          rows[v-1].forEach((val,i)=>{
            const y=55+i*43
            const width=val*weights[i]*1020
            svg+=PI.text(27,y+5,names[i],22,'#202238',650,'start')
            svg+=PI.rect(193,y-16,306,26,'#f0edf5',5)
            svg+=PI.rect(193,y-16,width,26,'#a890ea',5)
            svg+=PI.text(554,y+5,(val*weights[i]).toFixed(3),21)
          })
          return svg
        },
        readout(v) {
          const totals=[.55,.62,.62]
          return `Candidate ${v} has total ${totals[v-1].toFixed(2)}. ${v===1 ? 'Validation alone does not win.' : 'Candidates 2 and 3 tie with different component profiles.'}`
        }
      },
      "after": "A tie in heuristics can hide different strengths. Inspect whether the proof actually uses a clear derivation and a useful check."
    },
    {
      "heading": "Separate a problem’s difficulty from a trace’s quality",
      "text": "For the first ten odd numbers, the weak model fails all four tries and the stronger model succeeds twice in 32. This lets the prompt into the toy pool. A useful trace can show why each odd layer changes one square into the next, giving 100 after ten layers.",
      "page": 4,
      "ref": "§3.1.1 · Two difficulty filters",
      "figure": {
        "label": "Selection stage",
        "kind": "tokens",
        "names": [
          "Pool",
          "Weak 0/4",
          "Strong 2/32",
          "Review"
        ],
        "frames": [
          [
            4,
            0,
            0,
            0
          ],
          [
            2,
            2,
            0,
            0
          ],
          [
            2,
            2,
            2,
            4
          ]
        ],
        "captions": [
          "Start with a candidate that has not been tested.",
          "Four unsuccessful weak attempts allow it to survive.",
          "Two stronger successes put it in the reported difficulty band."
        ],
        "note": "The odd-number question and attempt outcomes are illustrative."
      },
      "after": "Question selection measures sampled difficulty. Trace selection then asks whether an example constructed for the question exhibits desirable reasoning behavior."
    },
    {
      "heading": "Vary the backbone with the same fine-tuning data",
      "text": "The Figure 6 comparison uses the same 800 demonstrations to tune Qwen2.5-Instruct models of different sizes. AIME24 scores are 2.5%, 63.3%, and 68.3% at 3B, 32B, and 72B. On MATH500, 32B scores 95.6% and 72B scores 94.8%, so the direction varies by benchmark.",
      "page": 9,
      "ref": "§6.3.4 · Figure 6",
      "figure": {
        "label": "Backbone size",
        "kind": "trace",
        "names": [
          "3B",
          "32B",
          "72B"
        ],
        "frames": [
          [
            2.5,
            null,
            null
          ],
          [
            2.5,
            63.3,
            null
          ],
          [
            2.5,
            63.3,
            68.3
          ]
        ],
        "captions": [
          "The 3B model scores 2.5% on AIME24.",
          "The 32B model reaches 63.3%.",
          "The 72B model reaches 68.3%."
        ],
        "note": "The scores come from the reported backbone ablation."
      },
      "after": "The curves show interaction with the base model under this recipe. Parameter count alone cannot explain how a particular foundation will respond to a demonstration."
    },
    {
      "heading": "Read a curation ablation under controlled size",
      "text": "The paper compares 500-example collections differing in problem difficulty with DeepSeek-R1 generating the solutions. Advanced-500 gets 51.5% AIME2024 and 91.2% MATH500. Matching data count makes the examples’ difficulty a more direct experimental contrast.",
      "page": 8,
      "ref": "§6.3.2 · Figure 4",
      "figure": {
        "label": "Reported Advanced-500",
        "kind": "bars",
        "names": [
          "AIME24 %",
          "MATH500 %"
        ],
        "frames": [
          [
            0,
            0
          ],
          [
            51.5,
            0
          ],
          [
            51.5,
            91.2
          ]
        ],
        "captions": [
          "Keep the 500-example training setting fixed.",
          "Reveal the reported 51.5% AIME2024 score.",
          "Reveal the 91.2% MATH500 score."
        ],
        "note": "The two scores are for the measured Advanced-500 model."
      },
      "after": "A curated set can change math coverage and trace complexity at the same sample count. These results describe the specific ablation."
    },
    {
      "heading": "Spot an overlap a text filter could miss",
      "text": "A benchmark asks for the product of two integers. A literal duplicate produces many matching word runs. Swapping the operands and rewriting the sentence can preserve the task and reduce those matches. N-gram decontamination catches counted overlap, and semantic equivalence needs another check.",
      "page": 4,
      "ref": "§3.1.1 · Deduplication against evaluation benchmarks",
      "figure": {
        "label": "Training copy",
        "kind": "tiles",
        "names": [
          "Shared spans",
          "Same task"
        ],
        "frames": [
          [
            8,
            1
          ],
          [
            4,
            1
          ],
          [
            1,
            1
          ]
        ],
        "captions": [
          "A verbatim copy shares all eight toy spans.",
          "A light rewrite removes some exact runs.",
          "A paraphrase can retain just one exact span."
        ],
        "note": "The overlap counts are illustrative. The paper uses n-gram checks on benchmarks."
      },
      "after": "Interpret deduplication with the matching rule in mind. An absence of matched spans establishes only what that rule found."
    }
  ]
}
