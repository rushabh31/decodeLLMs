export default {
  "reading": {
    "title": "Kimi k1.5 · Training system overview",
    "url": "https://github.com/MoonshotAI/Kimi-k1.5#key-ingredients-of-kimi-k15",
    "lesson": "Compare the system’s reinforcement-learning diagram with the response segments below. Notice why a long response can span more than one training iteration."
  },
  "sections": [
    {
      "heading": "Resume a rollout under a new policy version",
      "text": "A response needs nine tokens. Suppose each training iteration can generate three more for this response. Start with three tokens written by version A, store them in a buffer, and use them as context for version B. Move forward until version C finishes. The continuation follows the current policy, while the earlier prefix was sampled before that policy existed.\nAt version B, the three stored tokens came from version A. The next three come from B, and the current rollout knows which checkpoint produced what. The saved prefix avoids replaying an already generated start. Treating it as context still allows an update to omit it from some loss calculations.",
      "page": 9,
      "ref": "§2.6.1 · Partial rollouts and replay buffer",
      "figure": {
        "label": "Training iteration",
        "alt": "Completed response segments accumulate with a distinct mark for the active policy.",
        "note": "The nine-token response is invented. The paper’s system uses asynchronous work within its iterative training loop.",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 248,
        draw(v, PI) {
          const colors=['#e4d8fa','#ccece1','#f7dfb4']
          let svg=PI.text(320,33,'Cached reasoning prefix and new segment')
          for(let i=0;i<3;i++){
            const x=115+203*i
            svg+=PI.tag(x,84,`Policy ${'ABC'[i]}`,i<v?colors[i]:'#eeedf4','#403070',171,42,22)
            for(let k=0;k<3;k++) svg+=PI.rect(x-67+k*45,119,39,44,i<v?colors[i]:'#eeedf4',6,i===v-1?'#7152dc':'#d0cadb',i===v-1?3:1)
          }
          return svg+PI.text(320,214,v===3?'Complete response':'Store partial response',23)
        },
        readout(v) {
          return `Iteration ${v}: reuse ${3*(v-1)} prefix tokens and generate ${3} with policy ${'ABC'[v-1]}. ${3*v}/9 tokens complete.`
        }
      },
      "after": "The buffer carries unfinished work across iterations. The system can exclude older segments from the loss calculation, which separates context reuse from training on fresh decisions."
    },
    {
      "heading": "Find the shortest correct teacher answer",
      "text": "The report’s shortest rejection sampling generated eight answers per prompt. For an invented batch of three, consider a nine-token wrong response, a 16-token correct response, and a 24-token correct response. The shorter wrong response goes out first. The 16-token answer then becomes the supervised training target over the longer correct variant.\nWrite the candidates down as length and correctness pairs. A wrong nine-token trace leaves the eligible pool immediately. Sixteen then beats twenty-four only among successes. When none pass, there is no valid short demonstration to promote, and the selection procedure needs more data or a different generator.",
      "page": 7,
      "ref": "§2.4 · Shortest rejection sampling",
      "figure": {
        "label": "Select a trace",
        "kind": "tokens",
        "names": [
          "9 wrong",
          "16 right",
          "24 right"
        ],
        "frames": [
          [
            1,
            1,
            1
          ],
          [
            3,
            2,
            2
          ],
          [
            3,
            4,
            0
          ]
        ],
        "captions": [
          "All three toy completions begin as potential teacher samples.",
          "The verifier rejects nine tokens of incorrect reasoning and retains both successes.",
          "The shortest verified response becomes the training target at 16 tokens."
        ],
        "note": "This teaching batch has three samples. The paper’s experiments use eight."
      },
      "after": "The correctness gate comes first. A narrow or faulty verifier can select polished errors and remove good examples."
    },
    {
      "heading": "Compare merging and preference training",
      "text": "With two compatible checkpoints, simple model merging averages weight tensors. A toy aligned parameter has values 0.2 and 0.8, which average to 0.5. Direct Preference Optimization operates on example pairs instead. It labels the shortest verified response as preferred, and some longer answers as dispreferred, including correct ones meeting the paper’s length criterion.\nA checkpoint is a stored set of parameters. Averaging coordinates presupposes that the two models’ parameter layouts are compatible. It creates a new set of parameters directly. A preference learner needs examples instead, which gives it a way to focus the training change on successful short responses.",
      "page": 7,
      "ref": "§2.4 · Model merging and DPO",
      "figure": {
        "label": "Parameter view",
        "kind": "trace",
        "names": [
          "Short",
          "Long",
          "Merged"
        ],
        "frames": [
          [
            0.2,
            null,
            null
          ],
          [
            0.2,
            0.8,
            null
          ],
          [
            0.2,
            0.8,
            0.5
          ]
        ],
        "captions": [
          "The short checkpoint supplies one coordinate value of 0.2.",
          "The long checkpoint supplies the corresponding value of 0.8.",
          "Averaging the two saves the merged coordinate as 0.5."
        ],
        "note": "These toy weights explain interpolation, with no assumed accuracy implication."
      },
      "after": "Averaging is an operation on weights. Preference training updates weights in response to paired examples. Their effects on real answer length have to be measured."
    },
    {
      "heading": "See what the old policy anchors",
      "text": "At a chosen response token, suppose the old policy assigned the selected token probability 0.40. The new policy can assign 0.20, 0.40, or 0.70. Its log-ratio relative to the old policy is about −0.69, 0, or 0.56. The report’s update objective includes a penalty for policy drift and rewards promising samples.\nA log-ratio measures change in the probability of a selected action or response. Reducing its probability from .40 to .20 means the ratio is .5, and the logarithm is negative. A divergence considers changes throughout a probability distribution, so the log-ratio of one event alone cannot tell you the whole penalty.",
      "page": 5,
      "ref": "§2.3.2 · Online policy optimization, Equation 2",
      "figure": {
        "label": "Policy probability",
        "kind": "bars",
        "names": [
          "Old %",
          "New %"
        ],
        "frames": [
          [
            40,
            20
          ],
          [
            40,
            40
          ],
          [
            40,
            70
          ]
        ],
        "captions": [
          "Twenty percent is half the probability assigned under the old policy.",
          "The same probability gives a likelihood ratio of one.",
          "Seventy percent is 1.75 times the old probability."
        ],
        "note": "Use the two bars to recover the ratio before taking its logarithm."
      },
      "after": "A single token’s log-ratio can be negative. A KL divergence averages evidence across the complete distribution and is nonnegative."
    },
    {
      "heading": "Measure a short model by both axes",
      "text": "The paper’s Long2short comparison gives the RL-shortened model 60.8 pass@1 on AIME2024 at an average 3,272 tokens over eight runs. Suppose a future model scored 60.8 at 5,000 tokens on the same setting. The answers would tie on accuracy and differ by about 1,728 tokens. A further experiment should keep decoding settings and the benchmark fixed.\nUse both axes when comparing points. One checkpoint might be preferable at the same accuracy and fewer average tokens. If it improves the mean but occasionally writes a huge response, a service with a strict latency cap may still care about the spread around that mean.",
      "page": 14,
      "ref": "§3.4 · Figure 7",
      "figure": {
        "label": "Efficiency comparison",
        "kind": "trace",
        "names": [
          "Short RL",
          "Same score",
          "Saving"
        ],
        "frames": [
          [
            3272,
            null,
            null
          ],
          [
            3272,
            5000,
            null
          ],
          [
            3272,
            5000,
            1728
          ]
        ],
        "captions": [
          "The measured shortened model averages 3,272 tokens on AIME2024.",
          "The invented candidate uses 5,000 tokens for a tied score.",
          "The average token difference is 1,728 for the hypothetical comparison."
        ],
        "note": "Only the first point is a measured token count from the paper."
      },
      "after": "Here the hypothetical longer model illustrates how two points with identical heights can differ in efficiency. Median and tail lengths could tell a different latency story."
    }
  ]
}
