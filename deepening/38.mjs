export default {
  "reading": {
    "title": "Self-Play Fine-Tuning · author project diagrams",
    "url": "https://uclaml.github.io/SPIN/",
    "lesson": "Follow the algorithm figure to see how the previous checkpoint supplies rivals. Our update opens the distribution-level step and shows how the target-to-old ratio tilts an already-trained writer."
  },
  "sections": [
    {
      "heading": "Tilt an old answer distribution toward its demonstrations",
      "text": "Imagine two possible completions of the ebook question. The old model assigns them probabilities 0.25 and 0.75. The demonstration distribution favors them with probabilities 0.75 and 0.25. In the logistic-loss theorem, each old probability is multiplied by its target-to-old ratio raised to 1/λ, then normalized. Try λ values that make the tilt strong or mild. At λ = 1, the multiplication directly recovers the demonstration distribution in this toy model.\n\nRead λ as a dial controlling how large a tilt the distribution takes. Raising λ reduces the exponent on the target-to-old ratios and keeps the update closer to the old distribution in the illustrated calculation.",
      "page": 7,
      "ref": "§5 · Theorem 5.4",
      "figure": {
        "label": "Regularization λ",
        "alt": "The old and target proportions stay steady while the updated distribution moves closer to or farther from the target as regularization changes.",
        "note": "Toy two-answer update. The theorem assumes a globally optimized loss and that the tilted distribution is representable.",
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
      "after": "A large λ reduces the update in this idealized calculation. In an actual language model, the distribution is implicit over many possible replies, and the paper’s optimum is conditional on its stated assumptions."
    },
    {
      "heading": "Resample to find a subtler mismatch with the same example",
      "text": "Figure 1 compares an old generation with the next iteration against a single demonstration. The original gave precise commuting percentages without support. The later answer avoids the specific numbers while still discussing local transport. In a toy ebook parallel, one old answer omits a library card and a later rival mentions the card but gives the wrong loan period. Reusing the demonstration with a fresher rival isolates a smaller gap.\n\nA fresh rival can be more plausible even while it is still wrong in a way that matters. For the ebook example, verify the loan period independently before treating the newer draft as an improvement.",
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
          "The first generated rival omits a required step the demonstration includes.",
          "The new checkpoint produces a rival that has learned to mention the card.",
          "The next round can use the same example to highlight an incorrect loan period."
        ],
        "note": "Invented library example following Figure 1’s structure. The paper’s illustrated generation is qualitative."
      },
      "after": "Being more similar to the demonstration is the objective. Neither a single anecdote nor a change in wording proves that future details are accurate."
    },
    {
      "heading": "Count new generation work separately from training work",
      "text": "The authors generate 50,000 opponents’ responses per iteration on eight A100 80GB GPUs. Table 2 estimates 1.45 hours of generation in every iteration. Estimated training time is 4.32 hours initially and 8.64 hours for later reported rounds because those rounds train on the current 50,000 synthetic samples plus the previous iteration’s 50,000. The next round creates new contrastive examples even when some earlier ones are retained.\n\nThe second round can reuse selected samples from the first and still generate new comparisons. Count those reused examples in the training work, but count only fresh samples when estimating generation time.",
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
          "The first iteration adds 1.45 hours of generation to 4.32 hours of training.",
          "A later iteration sums 1.45 and 8.64 hours on the reported machine.",
          "Two of the later iterations would total about 20.18 hours on this estimate."
        ],
        "note": "Hours calculated by adding the time entries in Table 2. Excludes data preparation and other overhead."
      },
      "after": "The main extra ingredient is refreshed opponent generation. The decision to retain previous samples affects training time and the distribution of rivals the optimizer sees."
    },
    {
      "heading": "Check what a later preference stage adds",
      "text": "The authors run two epochs of DPO after the final SPIN model using 62,000 comparison examples from UltraFeedback Binarized. SPIN’s existing demonstration labels and this new preference corpus serve different roles. The reported six-task average rises from 63.16 to 64.05, and TruthfulQA from 54.90 to 60.07. GSM8K falls from 38.97 to 37.98 under the same additional training.\n\nDirect Preference Optimization, or DPO, trains on preferred and rejected answers. In this additional experiment it uses a separate set of scored preference pairs, so the extra result combines self-play with new feedback.",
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
          "The six-task average increases by 0.89 points after two additional DPO epochs.",
          "TruthfulQA is the largest gain shown in this comparison.",
          "GSM8K decreases slightly, showing a change hidden by the average."
        ],
        "note": "Table 3 task scores. Compare paired bars inside a frame, since task scores measure different things."
      },
      "after": "DPO can complement SPIN when a separate preference dataset is available. The experiment does not mean that one more round of arbitrary feedback improves every downstream task."
    },
    {
      "heading": "Recognize when provenance stops separating distributions",
      "text": "Suppose demonstrations choose between two replies in proportions 60% and 40%. When the opponent also samples 60% and 40%, observing a reply gives no information about whether it came from the demonstration data or the old policy. For a binary source classifier with equal source priors, both replies then give equal odds to either source. This illustrates the fixed point rather than claiming that finite training always reaches it.\n\nEqual source priors mean that the toy classifier starts by assigning the same chance to “demonstration” and “model sample.” When the conditional distributions also match, seeing either reply does not change those starting odds.",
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
          "At 20/80, the replies carry evidence that can distinguish model samples from demonstrations.",
          "At 40/60, the two distributions overlap more, but they still differ.",
          "At 60/40, provenance cannot be inferred from these replies alone if source priors are equal."
        ],
        "note": "Toy percentages. The target remains 60/40 throughout."
      },
      "after": "The theorem assumes the demonstration distribution is available inside the model family. Matching those demonstrations can still leave flaws the data itself does not capture."
    }
  ]
};
