export default {
  "reading": {
    "title": "Illustrating Reinforcement Learning from Human Feedback · Hugging Face and collaborators",
    "url": "https://huggingface.co/blog/rlhf",
    "lesson": "Follow the reward-model diagram from pairwise feedback to a score, then look at the PPO diagram’s separate reference model. Our worked comparison shows exactly what the reference penalty can subtract from one token’s reward."
  },
  "sections": [
    {
      "heading": "Watch a very likely phrase spend reward on drift",
      "text": "A reference policy gives the one-token stand-in “Friday” probability 0.25. Keep the learned reply reward at the toy value 1.2. For a sampled “Friday,” multiply the natural log of the new-to-reference probability ratio by 0.2. The diagram subtracts that contribution from the reward.",
      "page": 9,
      "ref": "§3.5 · Equation 2",
      "after": "At 25%, the ratio is one and the penalty in the toy calculation is zero. At 45%, the ratio is 1.8, so the contribution is about 0.118 and the net reward about 1.082. For an exact doubling at 50%, the arithmetic would give 0.2 × ln 2 ≈ 0.139, between slider stops. A full expected divergence averages over samples, where an individual log ratio can also be negative.",
      "figure": {
        "label": "New chance of Friday",
        "min": 25,
        "max": 75,
        "step": 10,
        "value": 45,
        "h": 233,
        "alt": "A soft reward bar is divided into net reward and a reference-drift penalty as the selected token becomes more likely.",
        "note": "One sampled token contributes the illustrated log ratio. The probability, learned reward and penalty weight are invented.",
        draw(v,g){
          const {text,rect}=g
          const k=.2*Math.log(v/25), net=1.2-k
          const width=480
          return text(320,31,'Reference chance = 25%',23)
            +text(28,81,'New model chance',22,'#202238',650,'start')
            +rect(291,59,265,29,'#f2edff',5)+rect(291,59,265*v/100,29,'#6746ce',5)
            +text(592,81,v+'%',22,'#6746ce')
            +rect(75,130,width*net/1.2,40,'#c8f2e6',6)
            +(k?rect(75+width*net/1.2,130,width*k/1.2,40,'#ffdeeb',6):'')
            +text(177,214,'Net '+net.toFixed(3),24,'#00796e')
            +text(464,214,'Penalty '+k.toFixed(3),24,'#b52e62')
        },
        readout(v){
          const p=.2*Math.log(v/25)
          return `At ${v}% probability the sampled token contributes a penalty of ${p.toFixed(3)}. Net reward is ${(1.2-p).toFixed(3)}.`
        }
      }
    },
    {
      "heading": "Label three kinds of training data separately",
      "text": "The same style of request plays three jobs. In supervised training a person gives the answer. In reward-model training several drafts and a human ranking supply comparisons. In PPO a request gives the policy a place to sample and get a learned score. The paper reports about 13,000, 33,000 and 31,000 training prompts for these stages.",
      "page": 33,
      "ref": "Appendix A.3 · Table 6",
      "after": "Count prompts separately from labels or candidate replies. One ranked prompt can supply many pairs. One PPO prompt can lead to a new sampled answer. Tracking the format of the supervision explains why a count of prompts does not describe the whole training signal.",
      "figure": {
        "label": "What a prompt carries",
        "kind": "tokens",
        "names": [
          "Prompt",
          "Draft A",
          "Draft B",
          "Human",
          "Score"
        ],
        "frames": [
          [
            1,
            0,
            0,
            2,
            0
          ],
          [
            1,
            2,
            2,
            4,
            0
          ],
          [
            1,
            2,
            0,
            0,
            4
          ]
        ],
        "captions": [
          "A human demonstration follows the supervised prompt.",
          "Two drafts stand for alternatives that a reviewer ranks.",
          "The policy writes a new draft and the reward model supplies a score."
        ],
        "note": "The cards stand for the supervision associated with one representative example at each stage."
      }
    },
    {
      "heading": "Count pairs without inflating independent judgments",
      "text": "If A ranks above B and B above C, the full order supplies three pairs because it also gives A above C. Add D at the bottom and it contributes three new pairs. The distinct ordering constraints grow from three to six, all within the same prompt and ranking.",
      "page": 9,
      "ref": "§3.5 · Reward modeling",
      "after": "The model can compare those pairs efficiently by scoring each draft once. One ranking from one reviewer also leaves no measurement of reviewer disagreement. To find that variation, collect a new ranking of the same replies from another person.",
      "figure": {
        "label": "Rankings and comparison pairs",
        "kind": "tiles",
        "names": [
          "Replies",
          "Pairs",
          "Prompt"
        ],
        "frames": [
          [
            2,
            1,
            1
          ],
          [
            3,
            3,
            1
          ],
          [
            4,
            6,
            1
          ]
        ],
        "captions": [
          "Two drafts yield one comparison.",
          "Three drafts yield A–B, A–C and B–C.",
          "Four drafts yield six comparisons while the prompt count stays one."
        ],
        "note": "Each step counts unordered pairs assigned their direction by one complete ranking."
      }
    },
    {
      "heading": "Keep the reference and pretraining objectives straight",
      "text": "The supervised reference assigns a probability to the very “Friday” token the changing policy sampled on an instruction. The reward model assigns the reply its score. PPO-ptx also draws a different string from the pretraining data and predicts the next tokens of that text. The language modeling practice supplies an entirely separate target.",
      "page": 9,
      "ref": "§3.5 · Equation 2",
      "after": "In the PPO arm, the pretraining term has weight zero. The comparison asks whether adding such practice can reduce forgetting on benchmarks while maintaining preferences. The KL term constrains departures on the instruction examples. The pretraining term adds a source of examples from a different distribution.",
      "figure": {
        "label": "Ingredients in one update",
        "kind": "tokens",
        "names": [
          "Policy",
          "Reward",
          "Reference",
          "Old text"
        ],
        "frames": [
          [
            1,
            2,
            0,
            0
          ],
          [
            1,
            2,
            4,
            0
          ],
          [
            1,
            2,
            4,
            2
          ]
        ],
        "captions": [
          "Start with a reply sampled by the policy and its learned reward.",
          "Use the supervised reference to price a departure on that prompt.",
          "In PPO-ptx the update also draws a language-modeling example."
        ],
        "note": "Colors identify ingredients of the update. The reference and the pretrained-text objective have different inputs."
      }
    },
    {
      "heading": "Check a preference result on fresh reviewers",
      "text": "Compare pairs of summaries without telling reviewers which model wrote them. Report wins, ties and losses against a named baseline. In the paper’s held-out labeler comparison, the baseline on the API distribution is the 175B supervised model. The moving bars below are invented votes to practice reading that kind of test.",
      "page": 11,
      "ref": "§4.1 · Figure 3",
      "after": "Two reviewer groups could favor the same model at different rates and still agree on the direction. The exact pairing also matters: a good reply can beat a long transcript and lose to a better grounded summary. Name the baseline when you report the preference.",
      "figure": {
        "label": "Toy preference tallies",
        "kind": "shares",
        "names": [
          "Tuned wins",
          "Ties",
          "Base wins"
        ],
        "frames": [
          [
            6,
            2,
            2
          ],
          [
            5,
            1,
            4
          ],
          [
            7,
            1,
            2
          ]
        ],
        "captions": [
          "Six tuned wins, two ties and two baseline wins give the first illustrative tally.",
          "Five tuned wins and four baseline wins make the second group’s gap narrower.",
          "Seven tuned wins give a larger advantage in the third tally."
        ],
        "note": "Each toy frame totals ten choices. The counts are illustrative, not the measured win rates in Figure 3."
      }
    }
  ]
}
