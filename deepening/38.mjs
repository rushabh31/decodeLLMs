export default {
  "reading": {
    "title": "Self-Play Fine-Tuning · author project diagrams",
    "url": "https://uclaml.github.io/SPIN/",
    "lesson": "Follow the algorithm figure to see how the previous checkpoint supplies rivals. Our update opens the distribution-level step and shows how the target-to-old ratio tilts an already-trained writer."
  },
  "sections": [
    {
      "heading": "Tilt an old answer distribution toward its demonstrations",
      "text": "For two possible replies, let the old probabilities be 0.25 and 0.75 while the demonstration distribution is 0.75 and 0.25. Multiply each old probability by its target-to-old ratio raised to 1/λ and normalize. At λ = 1 this reduces to 0.75 and 0.25.",
      "page": 6,
      "ref": "§5 · Theorem 5.4",
      "figure": {
        "label": "Regularization λ",
        "alt": "The old and target proportions stay steady while the updated distribution moves closer to or farther from the target as regularization changes.",
        "note": "The theorem’s reweighting is applied to an invented two-reply distribution.",
        "min": 1,
        "max": 4,
        "step": 1,
        "value": 2,
        "h": 268,
        draw(v,{text,rect}){
          const a=.25*3**(1/v),b=.75*(1/3)**(1/v),p=a/(a+b);
          let art=text(320,30,'Tilt the old distribution',25);
          for(const [i,[name,n]] of [['Old writer',.25],['Target',.75],['Updated',p]].entries()){
            const y=64+i*59;
            art+=text(26,y+22,name,22,'#292540',650,'start')+rect(166,y,369*n,28,'#235cb4',5)+rect(166+369*n,y,369*(1-n),28,'#d5b1e8',5)+text(585,y+22,Math.round(100*n)+'%',22,'#235cb4');
          }
          return art+text(320,245,'Blue segment · demonstrated reply type',22);
        },
        readout(v){const a=.25*3**(1/v),b=.75*(1/3)**(1/v);return 'At λ = '+v+', the unnormalized masses are '+a.toFixed(3)+' and '+b.toFixed(3)+'. The first normalizes to '+(100*a/(a+b)).toFixed(1)+'%.';}
      },
      "after": "Larger λ reduces the exponent and softens the move away from the starting model. This idealized calculation uses two full distributions rather than a finite sample of ebook replies."
    },
    {
      "heading": "Resample to find a subtler mismatch with the same example",
      "text": "The paper’s commuting example shows a reply with unsupported statistics and a later reply that avoids those figures. In the toy ebook version, the same demonstration can train against a draft without a card, then against a draft that mentions the card but misses the loan period.",
      "page": 5,
      "ref": "§4.1 · Figure 1",
      "figure": {
        "label": "Compare rivals across rounds",
        "kind": "tokens",
        "names": [
          "Example",
          "Rival 0",
          "Card",
          "Rival 1",
          "Loan period"
        ],
        "frames": [
          [
            2,
            3,
            0,
            0,
            0
          ],
          [
            2,
            3,
            2,
            4,
            0
          ],
          [
            2,
            0,
            2,
            3,
            2
          ]
        ],
        "captions": [
          "Start with a rival missing the card.",
          "A fresh draft includes the card and introduces a new issue.",
          "Compare that more specific mismatch against the same target."
        ],
        "note": "The ebook stages illustrate how provenance changes with iteration."
      },
      "after": "A new rival can reveal a smaller gap than before. Whether a specific modeled loan period is right still depends on verification against the actual library rules."
    },
    {
      "heading": "Count new generation work separately from training work",
      "text": "The report estimates 1.45 hours to generate 50,000 new rivals on eight A100 80GB GPUs per round. Training takes 4.32 hours initially and 8.64 in later rounds that combine 50,000 current and 50,000 prior examples. Add generation and training when comparing iteration costs.",
      "page": 16,
      "ref": "Appendix B.2 · Table 2",
      "figure": {
        "label": "Account for one more round",
        "kind": "trace",
        "names": [
          "First run",
          "Later run",
          "Two later"
        ],
        "frames": [
          [
            5.77,
            null,
            null
          ],
          [
            5.77,
            10.09,
            null
          ],
          [
            5.77,
            10.09,
            20.18
          ]
        ],
        "captions": [
          "The first iteration costs about 5.77 hours.",
          "The following round costs about 10.09 hours.",
          "Two later rounds on the same schedule cost about 20.18 hours."
        ],
        "note": "The bars show hours calculated from the reported generation and training estimates."
      },
      "after": "Reusing a prior completion adds its training cost but does not require new sampling. The sum over several rounds is larger than the initial time alone."
    },
    {
      "heading": "Check what a later preference stage adds",
      "text": "The follow-up DPO run uses two epochs on 62,000 UltraFeedback Binarized examples. The six-task average changes from 63.16 to 64.05. TruthfulQA increases from 54.90 to 60.07, while GSM8K moves from 38.97 to 37.98.",
      "page": 16,
      "ref": "Appendix B.3 · Table 3",
      "figure": {
        "label": "Compare after additional DPO",
        "kind": "bars",
        "names": [
          "SPIN 3",
          "SPIN 3+DPO"
        ],
        "frames": [
          [
            63.16,
            64.05
          ],
          [
            54.9,
            60.07
          ],
          [
            38.97,
            37.98
          ]
        ],
        "captions": [
          "The average increases to 64.05.",
          "TruthfulQA increases to 60.07.",
          "GSM8K falls to 37.98."
        ],
        "note": "The frames give the final SPIN model and its reported DPO follow-up."
      },
      "after": "This contrast adds a separate preference dataset after SPIN. The changed task mix is part of interpreting both gains and losses."
    },
    {
      "heading": "Recognize when provenance stops separating distributions",
      "text": "Imagine that the demonstrator supplies two replies in proportions 60% and 40%. If the opponent samples 20% and 80%, either reply changes your belief about its source. Once it also gives 60% and 40%, equal source priors remain equal after observing either answer.",
      "page": 6,
      "ref": "§5 · Theorem 5.2",
      "figure": {
        "label": "Move the opponent toward the target",
        "kind": "shares",
        "names": [
          "First reply",
          "Second reply"
        ],
        "frames": [
          [
            20,
            80
          ],
          [
            40,
            60
          ],
          [
            60,
            40
          ]
        ],
        "captions": [
          "The opponent starts at 20/80.",
          "At 40/60 there is still a source difference.",
          "At 60/40 the two reply distributions match."
        ],
        "note": "The opponent’s reply shares change while the toy demonstration stays at 60/40."
      },
      "after": "The fixed-point sketch illustrates how matching conditional distributions can remove the source classification signal. It does not establish convergence for a small finite corpus."
    }
  ]
};
