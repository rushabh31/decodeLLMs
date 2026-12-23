export default {
  "reading": {
    "title": "DAPO · author project overview",
    "url": "https://dapo-sia.github.io/",
    "lesson": "Inspect the cumulative AIME results and read how the mixed-group filter was introduced. Our experiment opens a single input buffer so you can count discarded groups and kept responses separately."
  },
  "sections": [
    {
      "heading": "Fill a batch with comparisons that can teach",
      "text": "Fill a buffer of two prompts. The first yields four successes and is filtered. The second yields one success and three misses, so all four replies enter. A third prompt fails completely and a fourth gives [1, 1, 0, 0], finishing the buffer.",
      "page": 7,
      "ref": "§3.2 and Algorithm 1 · Dynamic sampling",
      "figure": {
        "label": "Groups checked",
        "alt": "Four rows display each checked group and retain the correct and incorrect samples only when both kinds are present.",
        "note": "The toy buffer uses groups of four, with a target of two mixed prompts.",
        "min": 1,
        "max": 4,
        "step": 1,
        "value": 2,
        "h": 287,
        draw(v,{text,tag,circle}){
          const right=[4,1,0,2];let kept=0,art=text(320,28,'Does the group contain a comparison?',24);
          for(let i=0;i<4;i++){
            const y=66+i*42,seen=i<v,use=seen&&right[i]>0&&right[i]<4;
            if(use)kept++;
            art+=text(27,y+6,'Group '+(i+1),21,'#292540',650,'start');
            for(let j=0;j<4;j++)art+=circle(178+j*61,y,13,!seen?'#eee9f6':j<right[i]?'#00796e':'#ba3863');
            art+=tag(521,y,seen?(use?'Keep all four':'Discard group'):'Waiting',use?'#c8f2e6':'#f2edf7',use?'#00796e':'#686982',195,33,20);
          }
          return art+text(320,264,kept+' of 2 needed groups · '+(4*kept)+' replies kept',23);
        },
        readout(v){return ['All four are correct, so there is no relative correctness signal.','Group two has one success and three misses. Keep all four replies.','Group three has four misses, so the buffer still has only one group.','The second mixed group brings the buffer to eight usable replies across two prompts.'][v-1];}
      },
      "after": "Only the prompt-level groups are rejected. Retaining the wrong replies from a mixed group preserves the differences the learning objective needs."
    },
    {
      "heading": "Check how much influence a long reply gains",
      "text": "Two replies have two and eight tokens. Taking the mean of each reply and then averaging gives each reply half the mass. Taking one mean over all tokens gives 20% to the short reply and 80% to the long one. The toy third frame shows an even more lopsided length split.",
      "page": 6,
      "ref": "§3.3 · Equation 12",
      "figure": {
        "label": "Switch the averaging rule",
        "kind": "shares",
        "names": [
          "Short reply",
          "Long reply"
        ],
        "frames": [
          [
            50,
            50
          ],
          [
            20,
            80
          ],
          [
            10,
            90
          ]
        ],
        "captions": [
          "Per-reply averaging gives an even 50% split.",
          "Token averaging assigns 20% and 80%.",
          "A more uneven length split assigns 10% and 90%."
        ],
        "note": "The percentages count loss weights assigned by length, before per-token reward terms."
      },
      "after": "Under token averaging, each extra token has the same base contribution before weighting by its advantage and clip term. This can amplify either useful detail or mistakes in long explanations."
    },
    {
      "heading": "Raise only the profitable upper boundary",
      "text": "For advantage +1, compare a ratio of 1.25 with an old upper bound of 1.20 and a raised one of 1.28. The first caps the product at 1.20. The second still earns 1.25. At ratio 1.40 the new maximum contribution is 1.28.",
      "page": 5,
      "ref": "§3.1 · Equation 10 and Figure 3",
      "figure": {
        "label": "Try favorable ratio increases",
        "kind": "bars",
        "names": [
          "Symmetric",
          "Clip-Higher"
        ],
        "frames": [
          [
            1.15,
            1.15
          ],
          [
            1.2,
            1.25
          ],
          [
            1.2,
            1.28
          ]
        ],
        "captions": [
          "At 1.15 both objectives agree.",
          "At 1.25 the widened edge keeps the larger value.",
          "At 1.40 the contributions stop at 1.20 and 1.28."
        ],
        "note": "The toy advantages and clipping bounds let the upper edge be read directly."
      },
      "after": "Those caps modify the loss, while the actual ratio can exceed them. The lower ratio boundary stays at 0.80 in this illustration."
    },
    {
      "heading": "Preserve comparable probabilities without a frozen KL penalty",
      "text": "The rollout snapshot assigns a token probability of 0.20. Under the live policy it becomes 0.24. Their ratio is 1.20. The DAPO objective keeps this comparison while omitting the extra KL term to a separate reference policy.",
      "page": 3,
      "ref": "§2.3 · Removing KL divergence",
      "figure": {
        "label": "Inspect the two policy roles",
        "kind": "tokens",
        "names": [
          "Sampler",
          "Live",
          "Clip ratio",
          "Ref. KL"
        ],
        "frames": [
          [
            2,
            2,
            0,
            0
          ],
          [
            2,
            2,
            4,
            1
          ],
          [
            2,
            2,
            4,
            3
          ]
        ],
        "captions": [
          "Keep the sampling and live policies in view.",
          "Read the ratio between their token probabilities.",
          "Remove the separate reference penalty while retaining the ratio."
        ],
        "note": "The probabilities are invented and the comparison tracks two roles for old policy information."
      },
      "after": "Clipping reads how much a sampled action moved relative to the policy that generated it. A KL term would penalize broader change from a reference probability distribution. Dropping the latter leaves the former in place."
    },
    {
      "heading": "Rewrite the question so automatic checking can be precise",
      "text": "Take a problem whose result is 4 + √5/2. State a canonical form a + √b/c where b is square-free and the coefficients follow the question’s conditions. The answer request becomes a + b + c, so the checker expects 4 + 5 + 2 = 11.",
      "page": 8,
      "ref": "§3.5 · Dataset transformation",
      "figure": {
        "label": "Follow an integer verifier",
        "kind": "tokens",
        "names": [
          "Expression",
          "a = 4",
          "b = 5",
          "c = 2",
          "Sum 11"
        ],
        "frames": [
          [
            2,
            0,
            0,
            0,
            0
          ],
          [
            2,
            2,
            2,
            2,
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
          "Start with a symbolic math target.",
          "Identify a = 4, b = 5 and c = 2.",
          "Check the single requested integer, 11."
        ],
        "note": "The exercise illustrates the mathematical reformatting used to build DAPO-Math-17K."
      },
      "after": "The model still has to derive the expression, but checking an integer avoids mistakes in comparing equivalent symbolic forms. The construction needs a unique representation under the stated constraints."
    }
  ]
};
