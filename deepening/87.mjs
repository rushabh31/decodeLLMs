export default {
  "reading": {
    "title": "s1 · Test-time scaling plots",
    "url": "https://github.com/simplescaling/s1#s1-simple-test-time-scaling",
    "lesson": "Trace the horizontal thinking-token budget on the repository’s scaling figure. Our scorecard separates following a budget from improving under a larger one."
  },
  "sections": [
    {
      "heading": "Distinguish budget control from score improvement",
      "text": "In an invented experiment, a short budget requires fewer than 100 tokens, a medium budget requires 100 to 199, and a long one starts at 200. The model averages 80, 220, and 240 tokens in the three settings. Move between settings and compare compliance with the corresponding benchmark accuracy.\nAt the middle setting, 220 lies outside the 100–199 interval even though the resulting score is high. To inspect control, compare the marker to the green band instead of to the accuracy badge. If the execution must finish inside the band, a numerical score alone cannot make the run acceptable.",
      "page": 4,
      "ref": "§3.2 · Control, Scaling and Performance",
      "figure": {
        "label": "Requested budget",
        "alt": "A marker tracks actual thinking tokens against a highlighted permitted range.",
        "note": "Token counts and accuracies in this exercise are invented.",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 240,
        draw(v, PI) {
          const used=[80,220,240]
          const actual=[34,48,47]
          const min=[0,100,200], max=[100,200,280]
          const x=n=>66+n*1.82
          let svg=PI.text(320,32,'Thinking tokens')+PI.rect(x(0),70,510,42,'#f0edf6',8)
          svg+=PI.rect(x(min[v-1]),70,x(max[v-1])-x(min[v-1]),42,'#c7eadf',8)
          svg+=PI.path(`M${x(used[v-1])} 59v65`,'#7152dc',5)
          for(const n of [0,100,200,280]) svg+=PI.text(x(n),150,n,22)
          return svg+PI.tag(320,197,`Accuracy ${actual[v-1]}%`,'#e6dcfa','#403070',306,50,24)
        },
        readout(v) {
          return ['80 tokens fit the short budget. Accuracy is 34%.','220 tokens exceed the medium budget. Accuracy is 48%.','240 tokens fit the long budget. Accuracy is 47%.'][v-1]
        }
      },
      "after": "The medium run can score well while missing its budget. A controllable decoder can also meet every budget without improving its answers. The boundaries in this exercise are hypothetical. In the paper’s definition, a run supplies a pre-specified minimum and maximum and is counted as controlled when its token use lies inside that interval."
    },
    {
      "heading": "Why a token-bound instruction can miss",
      "text": "The paper compares methods that ask for a length inside the prompt with interventions that actually control when thinking ends. In a toy 300-token target, an instruction may be ignored and produce 420 tokens. An explicit delimiter forced at the cap hands off to the answer stage at 300. Suppressing a delimiter at token 180 can extend a run that would have stopped early.\nA cap and a minimum act at different times. The cap forces a transition if it has not happened. The minimum suppresses a transition the model attempts too soon. A request written in natural language can express both, while the decoder mechanism actually enforces the chosen boundary.",
      "page": 4,
      "ref": "§3.1 · Budget forcing and conditional baselines",
      "figure": {
        "label": "Intervention",
        "kind": "bars",
        "names": [
          "Target",
          "Thinking",
          "Overrun"
        ],
        "frames": [
          [
            300,
            420,
            120
          ],
          [
            300,
            300,
            0
          ],
          [
            300,
            180,
            0
          ]
        ],
        "captions": [
          "An illustrative prompt-only run exceeds its target by 120 tokens.",
          "A hard cap explicitly switches the decoder out of thinking at 300 tokens.",
          "At an early delimiter, the 180-token prefix can be continued to meet a minimum."
        ],
        "note": "Thinking and answer tokens are distinct. The numbers are invented."
      },
      "after": "Length control changes the generated trajectory. A model can still spend its extra tokens on unhelpful reasoning."
    },
    {
      "heading": "Read the three outcomes of a scaling comparison",
      "text": "On AIME24 the paper reports 100% control for both budget forcing and rejection sampling, yet scaling scores of 15 and −35 respectively. Prompting with a token limit alone gets 40% control and a maximum measured accuracy of 40%. Read across the methods while keeping estimation and achieved accuracy separate.\nControl checks membership in the intended budget range. Peak accuracy reads the highest tested point. Scaling measures average slope over budget comparisons. The same method can have perfect control but a negative slope if accuracy typically goes downward as it spends more tokens.",
      "page": 6,
      "ref": "§5.2 · Table 3",
      "figure": {
        "label": "Reported measure",
        "kind": "trace",
        "names": [
          "Forcing",
          "Token prompt",
          "Rejection"
        ],
        "frames": [
          [
            100,
            40,
            100
          ],
          [
            56.7,
            40,
            40
          ],
          [
            15,
            -24,
            -35
          ]
        ],
        "captions": [
          "Control is the share of tested runs within the specified budget tolerance, in percent.",
          "Peak measured accuracy is 56.7%, 40%, and 40%.",
          "The scaling statistic differs sharply across methods even for complete control."
        ],
        "note": "Each frame shows one different metric. Compare methods within a frame."
      },
      "after": "Matching capacity constraints does not imply the same curve of accuracy versus computation. Rejection sampling here conditions on length and can take repeated draws."
    },
    {
      "heading": "Use a small test set when interpreting uncertainty",
      "text": "In the data ablation, 59K-full scores 53.3% on AIME2024 and curated s1K scores 50.0%. With 30 problems that is 16 versus 15 correct. The reported paired bootstrap interval for their difference spans −13.3 to +20.0 points. A one-item advantage does not establish that the larger training set is reliably better in this setting.\nThe interval includes both a loss and a gain for the larger data recipe. Interpret that as unresolved evidence about which training condition is better on that benchmark. The curated set can still be attractive because it uses fewer examples, a separate outcome from the uncertainty in accuracy.",
      "page": 6,
      "ref": "§5.1 · Table 2, paired bootstrap intervals",
      "figure": {
        "label": "AIME sample",
        "kind": "tiles",
        "names": [
          "s1K",
          "59K-full"
        ],
        "frames": [
          [
            15,
            0
          ],
          [
            15,
            16
          ],
          [
            14,
            16
          ]
        ],
        "captions": [
          "The curated sample answers 15 of the 30 paper problems correctly.",
          "The larger trained model gets 16 correct in the reported run.",
          "A hypothetical single-item change shows how easily the difference can move."
        ],
        "note": "The final frame is a sensitivity example, not a new result from the paper."
      },
      "after": "The pairs preserve which questions each model answered correctly while resampling them. This is a comparison of uncertainty about the difference."
    },
    {
      "heading": "Compute what more same-model votes can and cannot fix",
      "text": "The paper contrasts sequential budget forcing with parallel methods in which sampled answers are aggregated. Three toy independent completions answer 18, 18, and 21. A majority vote selects 18. If the correct answer is 21, one continued trace that finds and fixes the mistake behaves differently from three starts that repeat it.\nThe parallel exercise displays three finished proposals. Its vote follows matching final answers, even if the two identical guesses came from the same error. Sequential revision instead needs an observation that genuinely contradicts the current answer, such as noticing the closed bridge.",
      "page": 5,
      "ref": "§4 · Figure 4, sequential and parallel scaling",
      "figure": {
        "label": "Spend the tokens",
        "kind": "tokens",
        "names": [
          "Try 1",
          "Try 2",
          "Try 3",
          "Answer"
        ],
        "frames": [
          [
            1,
            1,
            1,
            0
          ],
          [
            4,
            4,
            3,
            1
          ],
          [
            2,
            0,
            0,
            4
          ]
        ],
        "captions": [
          "The parallel run starts three fresh solutions from the same question.",
          "Two wrong responses agree and outvote the right answer.",
          "The toy sequential trace revises its first answer before committing."
        ],
        "note": "The outputs are invented to show why voting and revision behave differently."
      },
      "after": "Which strategy helps depends on error correlation and the usefulness of revision. Matching overall token use makes their comparison more informative."
    }
  ]
}
