export default {
  "reading": {
    "title": "Hugging Face · Assisted Generation",
    "url": "https://huggingface.co/blog/assisted-generation",
    "lesson": "Look at the sampling-temperature speed plot and the explanation of how one target pass scores several positions. Our timing exercise lets you ask where drafting more tokens stops paying off."
  },
  "sections": [
    {
      "heading": "Find when another draft guess slows you down",
      "text": "A target step costs 100 ms and a draft step costs 25 ms. With two guesses and acceptance 0.6, expected progress is 1 + 0.6 + 0.36 = 1.96 tokens, and time is 150 ms. That is about 76.5 ms per token. Another guess increases expected progress but can increase per-token cost because the draft keeps running.",
      "page": 4,
      "ref": "§3.3 · Theorem 3.8, wall-time improvement",
      "figure": {
        "label": "Draft guesses",
        "alt": "A marker moves along a speed curve that rises at first and then declines.",
        "note": "The constants are invented. Theorem 3.8 gives the model used to calculate the curve.",
        "min": 0,
        "max": 5,
        "step": 1,
        "value": 2,
        "h": 250,
        draw(v, PI) {
          const speed=n=>Array.from({length:n+1},(_,i)=>.6**i).reduce((a,b)=>a+b,0)/(1+.25*n)
          const x=n=>73+n*101
          const y=n=>191-260*(speed(n)-1)
          let svg=PI.text(320,32,'Expected speedup over target alone')
          svg+=PI.line(x(0),191,x(5),191,'#b7aacc',3)
          for(let i=0;i<6;i++){
            if(i<5) svg+=PI.line(x(i),y(i),x(i+1),y(i+1),'#9a81e5',4)
            svg+=PI.text(x(i),229,i,22)
          }
          svg+=PI.circle(x(v),y(v),12,'#7152dc')
          return svg+PI.text(x(v),y(v)-21,speed(v).toFixed(2)+'×',22)
        },
        readout(v) {
          const progress=Array.from({length:v+1},(_,i)=>.6**i).reduce((a,b)=>a+b,0)
          return `${v} ${v === 1 ? "guess" : "guesses"}: ${100+25*v} ms per block ÷ ${progress.toFixed(3)} expected tokens = ${((100+25*v)/progress).toFixed(1)} ms per token.`
        }
      },
      "after": "The throughput maximum follows the balance between agreement and added draft time. Measure both on the task and hardware before setting a block size."
    },
    {
      "heading": "Check what happens to parallel arithmetic",
      "text": "A three-token draft produces target scores for four prefixes, counting the distribution after the final guess. If guess one fails, emit one correction and abandon the other computed results. If one guess survives, emit it plus one correction. If all survive, use all three and the extra target token.",
      "page": 5,
      "ref": "§3.4–3.6 · Figure 4 and Table 1",
      "figure": {
        "label": "Verification outcome",
        "kind": "tiles",
        "names": [
          "Prefixes scored",
          "Emitted"
        ],
        "frames": [
          [
            4,
            1
          ],
          [
            4,
            2
          ],
          [
            4,
            4
          ]
        ],
        "captions": [
          "First rejection yields a single correction.",
          "One accepted guess plus a correction emits two tokens.",
          "Three accepts and the extra target token emit four."
        ],
        "note": "These cases apply the paper’s rule to an invented three-token draft."
      },
      "after": "Preparing four predictions at once saves sequential work only when enough of the speculative path is accepted."
    },
    {
      "heading": "Compute agreement from overlapping mass",
      "text": "At one prefix the target probabilities for A, B, C are 0.5, 0.4, 0.1, while the draft uses 0.3, 0.2, 0.5. Minima are 0.3, 0.2, 0.1, totaling 0.6. The residual target mass is 0.2 on A and 0.2 on B and none on C.",
      "page": 3,
      "ref": "§3.2 · Lemma 3.3",
      "figure": {
        "label": "Token mass",
        "kind": "bars",
        "names": [
          "A",
          "B",
          "C"
        ],
        "frames": [
          [
            0.5,
            0.4,
            0.1
          ],
          [
            0.3,
            0.2,
            0.5
          ],
          [
            0.3,
            0.2,
            0.1
          ]
        ],
        "captions": [
          "Read the target’s three probabilities.",
          "Read the draft, which favors C.",
          "Sum the minima to get total acceptance 0.6."
        ],
        "note": "The token probabilities are invented."
      },
      "after": "Acceptance depends on overlap across the full distributions, not just whether the highest-probability candidate agrees."
    },
    {
      "heading": "Trace what makes greedy a special case",
      "text": "With greedy decoding, the target distribution puts all its mass on its selected token B. A proposal of A from a greedy draft then has target mass zero and cannot be accepted. Correction emits B. When both pick B, the algorithm advances to the next guessed position.",
      "page": 2,
      "ref": "§2.2 · Standardized sampling",
      "figure": {
        "label": "Draft match",
        "kind": "tokens",
        "names": [
          "Draft A",
          "Target B",
          "Reject A",
          "Emit B"
        ],
        "frames": [
          [
            1,
            2,
            0,
            0
          ],
          [
            3,
            2,
            4,
            0
          ],
          [
            0,
            2,
            3,
            4
          ]
        ],
        "captions": [
          "The draft chooses A while the target chooses B.",
          "A has zero target probability and is rejected.",
          "The residual emits B."
        ],
        "note": "The chosen tokens are invented."
      },
      "after": "Greedy configurations are the one-hot case of the same exact-sampling logic."
    },
    {
      "heading": "Read the optional lenience guarantee carefully",
      "text": "The appendix explores optional nonexact lenience through a factor ℓ that discounts the draft in checking its overprediction. If a token has target probability 5%, the stated ceiling is 10% at ℓ = 0.5 and 20% at ℓ = 0.25. These bounds permit drift from the target and do not predict the actual probability.",
      "page": 12,
      "ref": "Appendix A.5 · Lenience",
      "figure": {
        "label": "Lenience factor",
        "kind": "trace",
        "names": [
          "ℓ = 1",
          "ℓ = 0.5",
          "ℓ = 0.25"
        ],
        "frames": [
          [
            5,
            null,
            null
          ],
          [
            5,
            10,
            null
          ],
          [
            5,
            10,
            20
          ]
        ],
        "captions": [
          "Strict sampling restores 5%.",
          "At ℓ = 0.5 the ceiling is 10%.",
          "At ℓ = 0.25 the ceiling is 20%."
        ],
        "note": "The token probability is an invented input to the appendix’s upper bound."
      },
      "after": "The main exact method uses ℓ = 1. The paper reports optional lenience separately from the strict results."
    }
  ]
}
