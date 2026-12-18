export default {
  "reading": {
    "title": "Hugging Face TRL · GRPO Trainer, method guide",
    "url": "https://huggingface.co/docs/trl/grpo_trainer",
    "lesson": "Follow the sampling group, advantages and reference policy in the GRPO diagram. Our calculation keeps the token fixed and shows how the reference term changes as its probability moves."
  },
  "sections": [
    {
      "heading": "Measure how far one sampled token moved from the reference",
      "text": "DeepSeekMath regularizes the updated policy with an estimator involving a reference probability. At one prefix, keep the reference probability of “multiply” at 0.20 and vary its current probability. Compute r = reference divided by current, then r − ln r − 1. The value is zero when r equals one. The estimator is one contribution, averaged over sampled tokens to estimate KL divergence. The policy’s reward advantage and ratio against its sampling snapshot are separate parts of the update.\n\nAt the setting of 20%, the reference and current probability match for the illustrated token. Moving either above or below that number gives a positive contribution. The formula is one estimator used to penalize changes to an entire distribution.",
      "page": 14,
      "ref": "§4.1.1 · Equation 4",
      "figure": {
        "label": "Current token chance (%)",
        "alt": "A chart compares the fixed reference probability, the changing current probability and the resulting KL contribution.",
        "note": "Toy token and probabilities. The full estimator averages over samples from the current distribution.",
        "min": 5,
        "max": 35,
        "step": 5,
        "value": 15,
        "h": 267,
        draw(v,{text,rect,line,circle}){
          const r=20/v,d=r-Math.log(r)-1;
          let art=text(320,29,'Reference odds versus current odds',25);
          for(const [i,[name,n,ink]] of [['Reference',20,'#235cb4'],['Current',v,'#00796e']].entries()){
            const y=63+i*51;
            art+=text(22,y+22,name,23,ink,650,'start')+rect(170,y,354,25,'#f1edf7',6)+rect(170,y,8.85*n,25,ink,6)+text(589,y+22,n+'%',23,ink);
          }
          return art+text(320,194,'KL contribution '+d.toFixed(3),23,'#6141c8')+line(65,229,571,229,'#ded7ed',5)+circle(65+230*d,229,9,'#6141c8');
        },
        readout(v){const r=20/v;return 'Reference divided by current is '+r.toFixed(3)+'. The estimator term r − ln r − 1 is '+(r-Math.log(r)-1).toFixed(3)+'.';}
      },
      "after": "This reference calculation measures drift. The clipping ratio instead divides the current token probability by the old sampling policy’s probability. Confusing the two changes the training objective."
    },
    {
      "heading": "See why clipping behaves differently for wins and losses",
      "text": "In the policy term the algorithm takes the lower value of two products. One uses the raw current-to-old ratio and one clamps that ratio between 0.8 and 1.2 in the toy setting. For advantage +1 and ratio 1.4 it uses +1.2. For advantage −1 and the same ratio, it uses −1.4, because this is a change in the wrong direction for a bad token. The clamp cuts off improvements rather than hiding penalties.\n\nTry the negative advantage after the positive one. A ratio above one means the undesirable token became more likely. The original product keeps a stronger penalty on that move because it is worse for the objective.",
      "page": 13,
      "ref": "§4.1.1 · Equation 3",
      "figure": {
        "label": "Compare objective terms",
        "kind": "trace",
        "names": [
          "Ratio .6",
          "Ratio 1",
          "Ratio 1.4"
        ],
        "frames": [
          [
            0.6,
            1,
            1.2
          ],
          [
            -0.8,
            -1,
            -1.4
          ],
          [
            0,
            0,
            0
          ]
        ],
        "captions": [
          "A positive advantage stops gaining once the ratio passes the upper bound.",
          "A negative advantage stops gaining when the ratio falls well below the lower bound.",
          "With zero advantage, this term is zero across all three ratios."
        ],
        "note": "Invented unit advantages and a symmetric 0.2 clip. The reference regularization is omitted in this calculation."
      },
      "after": "The objective caps incentives in the profitable direction for already-large changes. The model’s updated probabilities can still move outside the interval through interactions with other sampled tokens."
    },
    {
      "heading": "Add future step rewards only after the current token",
      "text": "Process supervision attaches a normalized score to each completed reasoning step. Suppose the token boundaries are three steps graded +0.8, −0.6 and +0.1 after standardization. Tokens before the first boundary receive +0.3 from summing all future step scores. Tokens after that boundary receive −0.5 from the last two. A token after the second boundary receives +0.1.\n\nAn early token’s future includes all three graded steps. Once the first boundary is past, its score no longer belongs in the sum for the current token. This difference follows from the timing of the step rewards.",
      "page": 14,
      "ref": "§4.1.3 · Process supervision",
      "figure": {
        "label": "Move through the solution",
        "kind": "trace",
        "names": [
          "Step 1",
          "Step 2",
          "Step 3"
        ],
        "frames": [
          [
            0.3,
            null,
            null
          ],
          [
            0.3,
            -0.5,
            null
          ],
          [
            0.3,
            -0.5,
            0.1
          ]
        ],
        "captions": [
          "Early tokens inherit all three downstream step rewards.",
          "Once the first step passes, the negative second-step reward dominates the remaining sum.",
          "Late tokens get only the final step’s +0.1 reward."
        ],
        "note": "Invented normalized scores. At each token, sum the rewards from step endpoints still ahead or at that token."
      },
      "after": "An outcome-only variant would attach one constant advantage to the whole completion. The process variant can express how the quality of different parts of a solution changes."
    },
    {
      "heading": "Train a corpus filter before training the reasoner",
      "text": "DeepSeekMath begins by collecting math text. The authors train a fastText classifier on mathematical pages and use it to rank a deduplicated web collection. They look for domains with a high share of selected pages, annotate useful URL areas and feed additional examples into the next search iteration. The finished set contains 35.5 million pages and roughly 120 billion tokens. This selection process belongs to pretraining, before the instruction or reinforcement stages.\n\nA classifier is a model used to categorize or rank inputs. The page filter is used to find math material for the base model’s text prediction practice. It does not score the reinforcement answers shown later.",
      "page": 5,
      "ref": "§2.1 · Figure 2",
      "figure": {
        "label": "Follow corpus selection",
        "kind": "tokens",
        "names": [
          "Seed pages",
          "Rank Crawl",
          "New sites",
          "Recheck",
          "Math pages"
        ],
        "frames": [
          [
            2,
            4,
            0,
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
            2,
            2,
            2,
            2,
            4
          ]
        ],
        "captions": [
          "A set of math seed examples trains a lightweight page classifier.",
          "Search the large web collection and inspect useful new domains for missing pages.",
          "Repeat selection with the expanded seed set and filter overlap with held-out benchmarks."
        ],
        "note": "The paper’s corpus pipeline. Reported examples are inputs to pretraining rather than group-relative policy updates."
      },
      "after": "The downstream scores reflect a strong pretraining corpus as well as instruction and RL. Comparing an instruction checkpoint directly with its RL successor helps focus on the last training stage."
    },
    {
      "heading": "Tell the two snapshots apart in an iterative run",
      "text": "Algorithm 1 fixes a reference at the start of an outer iteration and refreshes the sampling policy more often, before generating each training group. Only the live policy is updated during the inner loop. For a toy token the live probability can move from 0.20 to 0.24 while both snapshots are 0.20. When the next group is generated, the sampler may become 0.24 and the reference can remain 0.20.\n\nThe snapshot used to sample an answer is a record of how the answer was generated. If it moved together with the live model during optimization, the displayed ratio would always read one and would lose its comparison point.",
      "page": 14,
      "ref": "§4.1.4 · Algorithm 1",
      "figure": {
        "label": "Choose the update checkpoint",
        "kind": "bars",
        "names": [
          "Current",
          "Old sampler",
          "Reference"
        ],
        "frames": [
          [
            0.24,
            0.2,
            0.2
          ],
          [
            0.24,
            0.24,
            0.2
          ],
          [
            0.28,
            0.24,
            0.2
          ]
        ],
        "captions": [
          "A first update raises the live probability without changing either snapshot.",
          "Refresh the sampling snapshot before collecting the next group. The reference remains fixed.",
          "A later policy update compares with the latest sampler and the older reference."
        ],
        "note": "Toy probabilities illustrating two separate denominators in the objective."
      },
      "after": "The paper also refreshes the reward model in its iterative variant using newly generated data and some older examples. Reward freshness and the policy’s reference constraint serve different roles."
    }
  ]
};
