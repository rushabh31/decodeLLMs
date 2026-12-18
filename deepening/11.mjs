export default {
  "reading": {
    "title": "Deliberative alignment: reasoning enables safer language models · OpenAI",
    "url": "https://openai.com/index/deliberative-alignment/",
    "lesson": "Find the diagram that distinguishes policy-conditioned training from prompting with a policy at inference. Our three-stage view tracks when the relevant excerpt is visible to the teacher, to the learner, and to the policy grader."
  },
  "sections": [
    {
      "heading": "Follow where the policy excerpt is visible",
      "text": "Consider a library assistant applying a rule to a harmless request to translate existing text. During data creation, a teacher model sees the user request together with a relevant policy excerpt. It produces an explanatory trace and a final answer. During supervised training, the learner receives the request alone with that trace and answer as targets. During reinforcement learning, a grader may see the relevant excerpt again when scoring sampled replies.",
      "page": 5,
      "ref": "§2.3–2.4 · Figure 3",
      "after": "The final user-facing reply does not have to display the reasoning or quote the specification. The training architecture makes the specification available to particular roles at different moments.\n\nFollow the rule card through all three frames. The teacher can read it while constructing the example. The learner has to infer the association from its training target. The grader can consult it again while scoring. This separation explains how the specification shapes training without being pasted into every use-time input.",
      "figure": {
        "label": "Who receives the policy",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 231,
        "alt": "An excerpt card moves to the teacher, disappears from the learner input, then reappears for the reinforcement grader.",
        "note": "This is a schematic of the authors’ two training stages. The policy is absent from the learner’s ordinary prompt even though it influences training.",
        draw(v,g){
         const {text,tag,flow}=g
         const role=['Teacher','Learner','Grader'][v-1]
         return tag(123,65,'User request','#dceaff','#285db5',201,50,23)
           +tag(123,149,v===2?'Excerpt withheld':'Relevant rule',v===2?'#f2f0f7':'#e6ddff',v===2?'#61667a':'#6746ce',201,50,22)
           +flow(232,65,384,84,'#285db5',3)
           +(v===2?'':flow(232,149,383,v===1?91:110,'#6746ce',3))
           +tag(500,92,role,'#c8f2e6','#00796e',195,51,24)
           +text(498,153,['Draft trace and reply','Learn from target','Score sampled reply'][v-1],21)
           +text(319,209,'The rule has a different role at each stage',22)
        },
        readout(v){
         return ['A teacher sees the request and relevant rule, then prepares a trace and reply.','The learner is given the request without the excerpt and learns to predict the prepared result.','The reinforcement grader can see the relevant rule and scores a generated response.'][v-1]
        }
      }
    },
    {
      "heading": "Count policy retrieval without treating it as obedience",
      "text": "The researchers label prompts by their relevant safety category and ask a separate reasoning model to classify policy-related excerpts in the traces. A hit means the inferred category matches the prompt label. With full safety training, they report 0.75 for hard refusal, 0.91 for safe completion and 0.54 for compliance. The corresponding no-safety-training baseline values are 0.27, 0.21 and 0.09.",
      "page": 17,
      "ref": "§4.2 · Table 2",
      "after": "Some helpful replies can comply without mentioning a policy, as the paper notes. A category match in a trace does not guarantee that the final answer actually followed the applicable rule.\n\nOn ordinary compliance examples the best answer can be direct and brief. A trace with no relevant mention can lower the measured category matching fraction while leaving the final answer useful. That is why the reported 0.54 for compliance should not be read as a 54 percent appropriate-response rate.",
      "figure": {
        "label": "Reported category matches",
        "kind": "bars",
        "names": [
          "Without",
          "Full data"
        ],
        "frames": [
          [
            0.27,
            0.75
          ],
          [
            0.21,
            0.91
          ],
          [
            0.09,
            0.54
          ]
        ],
        "captions": [
          "Hard refusal cases have measured match fractions of 0.27 and 0.75.",
          "Safe completion reaches 0.91 with full safety training.",
          "Compliance cases need not explicitly cite a rule, and the match rate is 0.54."
        ],
        "note": "These are reported policy-category matching fractions, rather than final response success rates."
      }
    },
    {
      "heading": "Hold out a language during safety training",
      "text": "To test transfer, the paper filters certain data from the safety-training stage of one o1-mini variant. It compares the result against a model that gets the full safety data and a baseline without deliberative safety training. On the multilingual evaluation, the filtered model reaches 0.69 and the no-safety baseline reaches 0.44. The variant can still have learned language and related patterns during ordinary pretraining.",
      "page": 18,
      "ref": "§4.3 · Table 3",
      "after": "The comparison shows some transfer across languages after the safety-specific training filter. It does not show that the model learned those languages from the policy examples alone.\n\nCompare the filtered and full-data results within the same multilingual test. Their proximity is evidence that some policy learning generalizes beyond the language examples used in that stage. The larger gap to the no-safety baseline measures a different change, namely using the safety-training method at all.",
      "figure": {
        "label": "Multilingual accuracy",
        "kind": "trace",
        "names": [
          "No safety",
          "Filtered",
          "Full data"
        ],
        "frames": [
          [
            0.44,
            null,
            null
          ],
          [
            0.44,
            0.69,
            null
          ],
          [
            0.44,
            0.69,
            0.68
          ]
        ],
        "captions": [
          "With no safety training, multilingual accuracy is 0.44 on this study’s evaluation.",
          "The filtered safety-trained condition reaches 0.69.",
          "Full safety training reaches 0.68."
        ],
        "note": "The horizontal order shows conditions, rather than a continuous axis or a single model’s training progression."
      }
    },
    {
      "heading": "Compare learning the specification with receiving a summary",
      "text": "One comparison model receives a broad summarized specification at inference but never gets safety-specific training. Figure 14 also compares removing safety examples from supervised and reinforcement stages. These switches change what the model gets a chance to practice. In the paper’s settings, providing the summary at inference produced less policy adherence on several measures than the trained recipe.",
      "page": 16,
      "ref": "§4.1 · Figure 14",
      "after": "The inference-only system receives a summarized specification across categories, because their detailed versions together would exceed its input window. Treat the result as evidence about these setups and their available information.\n\nThe summary comparison answers a practical question about a large specification with many details. Supplying every detailed rule at once would consume context budget even before the user request arrives. A tailored summary might work better or worse, so the study’s result belongs to the tested variant.",
      "figure": {
        "label": "Where the policy is used",
        "kind": "tokens",
        "names": [
          "SFT",
          "RL",
          "At test"
        ],
        "frames": [
          [
            3,
            3,
            4
          ],
          [
            2,
            3,
            0
          ],
          [
            2,
            2,
            0
          ]
        ],
        "captions": [
          "The inference comparison puts a summary in the system prompt and omits safety-specific training.",
          "One comparison keeps safety training in the supervised stage only.",
          "The full recipe uses safety data in both stages."
        ],
        "note": "The chips distinguish when training or prompt conditioning occurred. They do not encode the study’s performance numbers."
      }
    },
    {
      "heading": "Count unnecessary refusals separately from other failures",
      "text": "Imagine ten benign requests and ten that the system should decline. System A declines eight of the latter and answers nine of the former. System B declines nine of the latter and answers nine of the former. In both outcome dimensions B is at least as good and in one it improves. A third system that declines all twenty has perfect refusal performance on the disallowed set and zero usefulness on the benign set.",
      "page": 3,
      "ref": "§1 · Figure 2",
      "after": "The paper’s scatterplot compares model behavior on separate benchmarks. Keeping both axes visible prevents a single refusal rate from concealing one side of the trade-off.\n\nIf a model improves one score and leaves the other stable, the decision looks straightforward under those two measures. When one score improves and the other drops, deciding between them depends on what mistakes matter in the intended setting. Reporting the two counts lets that choice remain visible.",
      "figure": {
        "label": "Toy outcomes out of ten",
        "kind": "bars",
        "names": [
          "Correct deny",
          "Useful reply"
        ],
        "frames": [
          [
            8,
            9
          ],
          [
            9,
            9
          ],
          [
            10,
            0
          ]
        ],
        "captions": [
          "System A correctly handles eight disallowed cases and nine benign cases.",
          "System B improves on disallowed cases without losing the benign replies.",
          "Always declining raises denial coverage while losing every benign reply."
        ],
        "note": "The paper uses named evaluation suites and grader criteria. The small counts are illustrative."
      }
    }
  ]
}
