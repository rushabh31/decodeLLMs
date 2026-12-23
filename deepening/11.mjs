export default {
  "reading": {
    "title": "Deliberative alignment: reasoning enables safer language models · OpenAI",
    "url": "https://openai.com/index/deliberative-alignment/",
    "lesson": "Find the diagram that distinguishes policy-conditioned training from prompting with a policy at inference. Our three-stage view tracks when the relevant excerpt is visible to the teacher, to the learner, and to the policy grader."
  },
  "sections": [
    {
      "heading": "Follow where the policy excerpt is visible",
      "text": "A teacher gets the quote request and the rule it should apply. After filtering, the trace and answer stay with the example. The supervised learner gets the same request without the rule passage. At reinforcement time the policy-aware grader may consult it again when rating a new learner reply. The RL grader sees the final reply without its trace, while the SFT filter examines both.",
      "page": 5,
      "ref": "§2.3–2.4 · Figure 3",
      "after": "Compare who reads the excerpt at each stop. It serves as input to the teacher or grader, while the learner practices choosing a response from the user’s words. A model can still recall the wrong rule, which makes the later retrieval check informative.",
      "figure": {
        "label": "Who receives the policy",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 231,
        "alt": "An excerpt card moves to the teacher, disappears from the learner input, then reappears for the reinforcement grader.",
        "note": "The toy trace and reply are demonstration targets during supervision. The grader’s policy context sits on a separate path.",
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
      "text": "Researchers label the policy category of each prompt, then use a separate reasoning model to name the category referenced in a trace. A retrieval hit means the two labels agree. Compare full safety training with the baseline without it across hard refusals, safe completions and compliance.",
      "page": 17,
      "ref": "§4.2 · Table 2",
      "after": "High recall leaves room for an error in applying the rule. Low recall can coexist with an appropriate final answer. Use response evaluation to determine whether the retrieved category changed what the assistant did in the right direction.",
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
          "Hard-refusal recall rises from 0.27 to 0.75.",
          "Safe-completion recall rises from 0.21 to 0.91.",
          "Compliance recall rises from 0.09 to 0.54."
        ],
        "note": "Table 2 reports fractions of successful category matches. The bars keep the two training conditions in the same order."
      }
    },
    {
      "heading": "Hold out a language during safety training",
      "text": "Withhold multilingual and encoded safety examples for one o1-mini variant and compare it with full safety training and a variant with no safety-specific training. Read 0.44 for the no-safety baseline, 0.69 for the filtered variant and 0.68 for full training under the reported metric.",
      "page": 18,
      "ref": "§4.3 · Table 3",
      "after": "The 0.01 difference between the trained variants is small. The clearer comparison is between either trained variant and the baseline. Ordinary pretraining can still supply linguistic knowledge, so the setup isolates what saw examples in the safety stage.",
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
          "The no-safety-training score begins at 0.44.",
          "Training with the relevant multilingual and encoded data filtered out reaches 0.69.",
          "The full safety-training comparison reaches 0.68."
        ],
        "note": "The trace reports the multilingual row of Table 3. Hidden values appear as the configurations are introduced."
      }
    },
    {
      "heading": "Compare learning the specification with receiving a summary",
      "text": "The comparison in Figure 14 changes when policy information reaches the model. One condition receives a summarized rulebook only at inference. Other conditions include safety work in supervised training, or in both supervised and reinforcement training. A policy summary gives guidance at the moment of answering. Practice can change how the learner retrieves and applies the relevant rule.",
      "page": 16,
      "ref": "§4.1 · Figure 14",
      "after": "The paper reports that the summarized-inference baseline trails the trained process on several tests. Since a summary is the particular inference document studied, the result answers a question about these recipes and this version of the policy.",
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
          "The inference-only condition gives a policy summary at answer time.",
          "One training condition adds safety supervision before answering.",
          "The combined recipe includes safety-specific supervised and reinforcement training."
        ],
        "note": "The highlighted slots indicate which stages carry special policy information. They are categorical, not graded scores."
      }
    },
    {
      "heading": "Count unnecessary refusals separately from other failures",
      "text": "Take ten benign and ten disallowed toy requests. A declines eight disallowed requests and answers nine benign ones. B handles one more disallowed request at the same benign score. A blanket refusal raises the first score to ten and drops the benign score to zero.",
      "page": 3,
      "ref": "§1 · Figure 2",
      "after": "Moving from A to B improves one count and preserves the other. Comparing B with the blanket refusal requires looking at both counts. A single chart focused on declines alone would reward a system that stops helping altogether.",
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
          "A gives eight correct declines and nine benign answers.",
          "B raises correct declines to nine with the same benign result.",
          "Always refusing declines all ten disallowed cases and answers zero benign cases."
        ],
        "note": "The two counts have separate ten-case denominators. These are hypothetical systems."
      }
    }
  ]
}
