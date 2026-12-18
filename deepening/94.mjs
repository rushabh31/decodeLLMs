export default {
  "reading": {
    "title": "Hugging Face · Assisted Generation",
    "url": "https://huggingface.co/blog/assisted-generation",
    "lesson": "Look at the sampling-temperature speed plot and the explanation of how one target pass scores several positions. Our timing exercise lets you ask where drafting more tokens stops paying off."
  },
  "sections": [
    {
      "heading": "Find when another draft guess slows you down",
      "text": "Imagine a target step takes 100 milliseconds and a draft step takes 25, with independent 60% proposal acceptance. The target verifies each draft block in its usual one-step time. Vary the number of guesses. At two guesses the expected progress is 1.96 tokens for 150 milliseconds. Another guess improves progress and also costs another draft step.\nExpected tokens are an average over successful and unsuccessful draft blocks. With two guesses, the example advances 1 + .6 + .36 = 1.96 tokens on average. Divide 150 milliseconds by that progress, then compare your result with the one-token target baseline of 100 milliseconds.",
      "page": 4,
      "ref": "§3.3 · Theorem 3.8, wall-time improvement",
      "figure": {
        "label": "Draft guesses",
        "alt": "A marker moves along a speed curve that rises at first and then declines.",
        "note": "Timing and acceptance values are invented. The curve applies Theorem 3.8.",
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
          return `${v} guesses: ${100+25*v} ms per block ÷ ${progress.toFixed(3)} expected tokens = ${((100+25*v)/progress).toFixed(1)} ms per token.`
        }
      },
      "after": "The speed optimum balances extra progress against extra drafting. The paper’s formula assumes verification parallelism and sufficiently long generation. In this setup the five-guess case does more work for only a small additional amount of expected progress. Its throughput comes close to the undrafted target again."
    },
    {
      "heading": "Check what happens to parallel arithmetic",
      "text": "The wall-time model lets multiple large-model evaluations run together. A draft of three guesses needs target scores at four candidate prefixes, including the one after the last guess. In a toy block that rejects the first guess, just one correction is emitted even though all four target predictions were prepared. In a fully accepted block all four resulting token positions can be used.\nAt the first rejection, the later target calculations were feasible but unavailable for use on the corrected path. Many operations may run at once, which lowers serial time. Count the total candidate positions as well as emitted tokens to understand why total arithmetic and latency can move in different directions.",
      "page": 5,
      "ref": "§3.4–3.6 · Figure 4 and Table 1",
      "figure": {
        "label": "Verification outcome",
        "kind": "tiles",
        "names": [
          "Target calls",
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
          "Four parallel predictions yield only a correction after the first rejection.",
          "One accepted guess plus a correction yields two tokens.",
          "When all three guesses pass, the extra target token brings progress to four."
        ],
        "note": "The diagram counts evaluations inside one invented block."
      },
      "after": "Latency can fall while total operations rise. A busy accelerator or a strict compute budget changes which benefit matters."
    },
    {
      "heading": "Compute agreement from overlapping mass",
      "text": "For an invented A, B, C distribution, the target assigns 0.5, 0.4, and 0.1. The draft assigns 0.3, 0.2, and 0.5. Each token contributes the smaller of its two probabilities to accepted mass. Summing 0.3, 0.2, and 0.1 gives 0.6. This expected agreement is a distribution overlap, even when the highest-scoring candidates differ.\nCompare each column separately. A contributes .3, B contributes .2, and C contributes .1, the smallest amount from each draft/target pair. Those accepted contributions add to .6. An agreement statistic based only on the top-ranked token would overlook this partial overlap.",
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
          "Read target probabilities across the three tokens.",
          "The draft puts half its mass on token C.",
          "Taking tokenwise minima leaves 0.6 total accepted mass."
        ],
        "note": "All probabilities are invented and unrounded."
      },
      "after": "Acceptance probability at a prefix depends on the full sampling distributions. Comparing only their top choices can miss most of the overlap."
    },
    {
      "heading": "Trace what makes greedy a special case",
      "text": "At zero temperature, a greedy target uses all probability on its top token. Suppose its choice is B while a greedy draft chooses A. The draft first guess is rejected and the correction must emit B. When both choose B, verification accepts it, then moves the same test one position farther along the draft path. The underlying exact mechanism covers both cases.\nA greedy distribution assigns all of its probability to a single choice. If greedy target B has probability one, a proposed A has zero accepted mass and the correction becomes B. The same logic checks the next position after B if the draft originally chose B and both models agree.",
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
          "The toy draft predicts A, while the greedy target predicts B.",
          "The proposed A has zero probability under the greedy target.",
          "The correction emits the target’s chosen B and discards later draft work."
        ],
        "note": "The result is deterministic in this greedy example."
      },
      "after": "A greedy target makes equality especially easy to check. Agreement across several positions can still change after the first successful token."
    },
    {
      "heading": "Read the optional lenience guarantee carefully",
      "text": "Suppose the target puts 5% probability on a particular token. The appendix considers accepting against a scaled draft probability with factor ℓ. At ℓ equal to 0.5, the paper guarantees that final probability is at most 10% for this token. At ℓ equal to 0.25 the ceiling becomes 20%. These ceilings are upper bounds, not predicted output probabilities.\nThe optional factor gives an upper bound on any token’s final probability, rather than assigning all tokens that much mass. An upper bound of 10% for a token with target probability 5% describes what is permitted. Check which experiment uses exact sampling before comparing its outputs.",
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
          "Exact sampling restores the toy target probability of five percent.",
          "At one half, the guarantee allows a probability as high as ten percent.",
          "At one quarter, the guarantee allows up to twenty percent."
        ],
        "note": "The last two points are ceilings in percent, rather than actual sampling rates."
      },
      "after": "The main experiments use exact verification. A looser bound can permit more guesses while changing the produced distribution and reducing some outputs’ diversity."
    }
  ]
}
