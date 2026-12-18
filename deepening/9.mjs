export default {
  "reading": {
    "title": "Illustrating Reinforcement Learning from Human Feedback · Hugging Face and collaborators",
    "url": "https://huggingface.co/blog/rlhf",
    "lesson": "Follow the reward-model diagram from pairwise feedback to a score, then look at the PPO diagram’s separate reference model. Our worked comparison shows exactly what the reference penalty can subtract from one token’s reward."
  },
  "sections": [
    {
      "heading": "Watch a very likely phrase spend reward on drift",
      "text": "Imagine writing a meeting summary. The initial supervised policy assigns probability 0.25 to the phrase token “Friday.” During refinement, the new policy assigns a higher probability to it. For this toy prompt, keep the reward-model score at 1.2 and set the penalty weight to 0.2. The sample-level penalty for this token is 0.2 times the natural log of the new probability divided by 0.25.",
      "page": 9,
      "ref": "§3.5 · Equation 2",
      "after": "At 50 percent, the ratio is two and the contribution is about 0.139. The cost discourages the tuned policy from leaning too heavily on that token merely to win a higher learned reward.\n\nAt equal probabilities the ratio is one and its logarithm is zero. The extra cost appears only as we make this chosen token more likely than the reference does. The full training penalty averages over sampled decisions. One date word gives only the contribution plotted here.",
      "figure": {
        "label": "New chance of Friday",
        "min": 25,
        "max": 75,
        "step": 10,
        "value": 45,
        "h": 233,
        "alt": "A soft reward bar is divided into net reward and a reference-drift penalty as the selected token becomes more likely.",
        "note": "This is one sampled token’s contribution and has invented values. The expected log ratio under the new policy forms a KL divergence.",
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
      "text": "The supervised stage uses prompts and human-written ideal replies. Reward modeling uses prompts with several generated replies and a human ranking. PPO training needs prompts on which the policy can try answers, though its learning signal comes from the learned scorer and reference constraint. The paper reports around 13 thousand, 33 thousand and 31 thousand training prompts for these stages, respectively.",
      "page": 33,
      "ref": "Appendix A.2 · Table 6",
      "after": "A prompt can exist in different formats depending on how it was collected and what supervision is attached. Counts of ranked comparisons are therefore different from counts of prompts.\n\nA request’s role matters as much as its text. In supervised learning, the desired reply tells the reader how to continue it. In reward learning, the comparisons tell the judge how to order possibilities. In PPO, the policy supplies a fresh reply whose score becomes feedback.",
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
          "The demonstration gives the user prompt a human-written completion.",
          "The reward training case pairs generated drafts with a preference ranking.",
          "PPO rolls out a new answer and uses a learned score to support its update."
        ],
        "note": "The stylized chips identify data roles, rather than counting how many candidates each actual example used."
      }
    },
    {
      "heading": "Count pairs without inflating independent judgments",
      "text": "A reviewer ranks three drafts A, B and C. The ordering says A wins over B, A wins over C and B wins over C. These are three training pairs, yet the evidence comes from one reviewer comparing responses to one prompt. InstructGPT groups comparisons from the same prompt to reduce repeated processing and avoid treating the same completion as a separate item for each pair.",
      "page": 9,
      "ref": "§3.5 · Reward modeling",
      "after": "If you collect a fourth response, the total rises to six pairs. That gives more constraints on the score ordering, though it still covers only one prompt’s intent.\n\nThree opinions from three independent reviewers could disagree in interesting ways. Three implied pairs from one complete ranking cannot reveal that disagreement. They still give a useful ordering signal, and it is worth keeping track of which judgments came from the same prompt and reviewer.",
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
          "Two replies supply one preference pair for a prompt.",
          "Three ranked replies supply three pairs from that one ranking.",
          "Four replies supply six pairs without adding a second prompt."
        ],
        "note": "Each pair helps train the score gap, and the pairs share the original context."
      }
    },
    {
      "heading": "Keep the reference and pretraining objectives straight",
      "text": "The reference penalty uses the prediction probabilities of the supervised policy on instruction prompts. PPO-ptx also trains on text from the original pretraining distribution with an additional next-token objective. Picture a weekly schedule with a meeting-summary task and separate practice predicting the next sentence of a story. Both terms can influence the same weights, but they supply different examples and targets.",
      "page": 9,
      "ref": "§3.5 · Equation 2",
      "after": "The alternative PPO condition sets the weight on the pretraining gradient to zero. The comparison tests whether preserving prior-language modeling practice can reduce losses on some established tasks.\n\nAt the rightmost frame, “old text” means a separate sample for the next-token objective. The supervised reference serves a different role by assigning probabilities on the very prompt whose policy is being adjusted. Remembering the two input sources makes the distinction more concrete than the acronyms alone.",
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
          "A generated response receives a scalar reward from the scorer.",
          "The sampled token probabilities are compared against the supervised reference.",
          "PPO-ptx additionally practices predicting tokens from the pretraining distribution."
        ],
        "note": "The chips track components of the update objective, rather than the paper’s actual training schedule."
      }
    },
    {
      "heading": "Check a preference result on fresh reviewers",
      "text": "A model can please people whose feedback it has already seen. The paper therefore compares training labelers with held-out labelers on the API evaluation distribution and measures their win rate against the 175B supervised baseline. In a simple illustration, reviewers see two anonymized meeting summaries, choose the better one or tie, and repeat on other prompts.",
      "page": 11,
      "ref": "§4.1 · Figure 3",
      "after": "Agreement with unfamiliar people who were recruited under the same process is useful evidence about generalization. Populations with different priorities or tasks can produce different results.\n\nEven a fair single comparison can depend on which answer happens to be paired with the tuned one. A response might beat a verbose baseline while losing to a better-grounded alternative. The setup therefore records the comparison model as part of the result.",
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
          "One training-reviewer group favors the tuned outputs on six of ten examples.",
          "A held-out group finds a closer comparison on a different small set.",
          "More prompts can change the observed preference share without changing the systems."
        ],
        "note": "Invented counts. Figure 3’s comparator and labeler split are from the study."
      }
    }
  ]
}
