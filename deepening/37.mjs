export default {
  "reading": {
    "title": "Hugging Face TRL · GRPO Trainer, method guide",
    "url": "https://huggingface.co/docs/trl/grpo_trainer",
    "lesson": "Follow the sampling group, advantages and reference policy in the GRPO diagram. Our calculation keeps the token fixed and shows how the reference term changes as its probability moves."
  },
  "sections": [
    {
      "heading": "Measure how far one sampled token moved from the reference",
      "text": "The toy reference gives “multiply” probability 0.20. Set r to the reference divided by the current policy’s probability. The estimator r − ln r − 1 vanishes at r = 1 and becomes positive if the current probability differs on either side.",
      "page": 14,
      "ref": "§4.1.1 · Equation 4",
      "figure": {
        "label": "Current token chance (%)",
        "alt": "A chart compares the fixed reference probability, the changing current probability and the resulting KL contribution.",
        "note": "The display holds one token’s reference probability fixed and shows the estimator’s value at that point.",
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
      "after": "This contribution is averaged over samples to estimate a divergence of distributions. It uses the regularization reference, while the clipping ratio compares against the snapshot that generated the answer."
    },
    {
      "heading": "See why clipping behaves differently for wins and losses",
      "text": "Compare ratios 0.6, 1 and 1.4 under toy limits 0.8 and 1.2. For positive advantage the minimum product is 0.6, 1, then 1.2. For negative advantage the minimum is −0.8, −1, then −1.4. A zero advantage gives zero throughout.",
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
          "Positive advantage caps the favorable increase at 1.2.",
          "Negative advantage still penalizes a rise to 1.4 with −1.4.",
          "Zero advantage gives zero for all three tested ratios."
        ],
        "note": "The ratios and clipping range are numerical teaching settings and the reference penalty is absent from these plotted values."
      },
      "after": "For a bad token whose ratio climbs to 1.4, the objective still registers the full downside of the probability increase. The min operation selects which product matters in each direction."
    },
    {
      "heading": "Add future step rewards only after the current token",
      "text": "Three normalized step scores are +0.8, −0.6 and +0.1. Before the first boundary the future sum is +0.3. After that boundary the last two give −0.5. After the second, only the +0.1 score remains in the sum.",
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
          "Early tokens include all three steps for +0.3.",
          "The next tokens get the last two rewards, totaling −0.5.",
          "After the second boundary the remaining score is +0.1."
        ],
        "note": "The step values are invented post-normalization scores."
      },
      "after": "A step score contributes to earlier tokens because their future includes the step’s completion. It is excluded once the current token is past the relevant boundary."
    },
    {
      "heading": "Train a corpus filter before training the reasoner",
      "text": "DeepSeekMath gathers domain-specific pretraining text with a fastText page classifier. The pipeline ranks web pages, looks for useful sections of selected domains, then uses new examples to update the search. The resulting corpus is 35.5M pages and around 120B tokens.",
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
          "Start with labeled mathematical text for the filter.",
          "Rank candidates, inspect promising domains and add useful examples.",
          "Collect the final math pretraining corpus."
        ],
        "note": "The tokens track collection stages and the totals describe the reported corpus."
      },
      "after": "That classifier finds practice text for next-token prediction. The later reinforcement reward judges the model’s sampled solutions, a separate data operation."
    },
    {
      "heading": "Tell the two snapshots apart in an iterative run",
      "text": "The live probability for the toy token starts at 0.24 with both snapshots at 0.20. Before a new training group call the live model the new sampler, giving sampler 0.24 while the reference remains 0.20. With the next update, the live number reaches 0.28.",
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
          "The updated live policy starts at 0.24 while both snapshots remain at 0.20.",
          "Generating a new group refreshes the sampler to 0.24.",
          "The next update moves the live policy to 0.28."
        ],
        "note": "The values are invented token probabilities within one illustrated outer iteration."
      },
      "after": "The sampling comparison for that group is now 0.28 ÷ 0.24. Regularization can still compare with 0.20. Refreshing them at different times gives the two terms different jobs."
    }
  ]
};
