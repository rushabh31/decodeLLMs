export default {
  "reading": {
    "title": "The Illustrated GPT-2 · Jay Alammar (method-level)",
    "url": "https://jalammar.github.io/illustrated-gpt2/",
    "lesson": "In Masked Self-Attention, follow why a token position cannot see later words. Then compare GPT-1’s use of the final delimiter to summarize a complete formatted input."
  },
  "sections": [
    {
      "heading": "Make similarity independent of sentence order",
      "text": "Take two notices about the same morning train. In entailment, their order matters because one claim is the premise and the other is the hypothesis. For similarity there is no preferred order. GPT-1 runs both formatted orders through the same decoder, takes the final representation of each, and adds them coordinate by coordinate before reading the similarity score. Here each made-up representation has only two coordinates.",
      "page": 4,
      "ref": "§3.3 · Figure 1",
      "after": "Reverse the source pair and the two rows exchange places, so the sum remains [5, 4]. The classifier above the sum therefore sees identical input either way, even if the decoder’s two intermediate vectors differ.\n\nTry sentences A and B in each order before opening the combined state. In the first coordinate, the classifier will eventually receive 2 plus 3, or 5. If you started with the reverse order, that same calculation would be 3 plus 2. The symmetry comes from the addition rule.",
      "figure": {
        "label": "Sentence pair passes",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 231,
        "alt": "Two ordered vectors appear from separate decoder runs and meet at a row containing their coordinate-wise sum.",
        "note": "The letters stand for complete notices. Real coordinates are learned features and can have either sign.",
        draw(v,g){
          const {text,tag,flow,line}=g
          const a=tag(183,58,'A → B   [2, 1]','#dceaff','#285db5',228,52,24)
          const b=tag(456,58,v>=2?'B → A   [3, 3]':'B → A','#e6ddff','#6746ce',228,52,24)
          const links=(v>=2?line(456,88,456,118,'#6746ce',3):'')+line(183,88,183,118,'#285db5',3)
            +(v===3?flow(183,119,292,149,'#285db5',3)+flow(456,119,347,149,'#6746ce',3):'')
          return a+b+links+tag(320,170,v===3?'[5, 4]':'Combined vector','#c8f2e6','#00796e',255,47,23)
            +text(320,218,'Add matching coordinates before classifying',22)
        },
        readout(v){
          return ['Only the A then B pass has run, giving coordinates two and one.','The reverse pass adds a second vector with coordinates three and three.','The combined vector has coordinates five and four, regardless of which notice came first.'][v-1]
        }
      }
    },
    {
      "heading": "Give the classifier a place to read",
      "text": "Put a start marker, a premise, a separator, a hypothesis and an end marker in one row. Even within this small row a causal position can read only itself and earlier tokens. A position inside the premise cannot carry evidence from the hypothesis. By the last marker, every earlier token is available. The classifier reads the representation associated with that final position.",
      "page": 4,
      "ref": "§3.3 · Figure 1",
      "after": "The mask makes the destination of the classifier important. A token can have an informative representation while still knowing only part of the example.\n\nFollow the tile count from one to five. It counts positions that can contribute, without saying which one carries the strongest clue. That distinction recurs in modern decoders. A word can sit inside a mask’s allowed region and still receive very little attention from the learned reader.",
      "figure": {
        "label": "Visible input positions",
        "kind": "tiles",
        "names": [
          "Start",
          "Premise",
          "Hypothesis",
          "[end]"
        ],
        "frames": [
          [
            1,
            0,
            0,
            0
          ],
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
            5
          ]
        ],
        "captions": [
          "Start has only itself available.",
          "The premise can read earlier tokens and itself.",
          "The final marker can consult all five positions including the separator."
        ],
        "note": "Tile counts show available positions, rather than attention strengths."
      }
    },
    {
      "heading": "Add two objectives on a common scale",
      "text": "Say the correct task label has probability 0.8 and one observed next token is assigned probability 0.5. Turn each log-likelihood maximization term into a loss by negating its logarithm. The two losses are about 0.223 and 0.693. Scale the language loss by lambda before adding it. At the paper’s usual lambda of 0.5 the example contributes about 0.570 overall.",
      "page": 3,
      "ref": "§3.2 · Equations 3–5",
      "after": "The observed token comes from the task text itself. The extra loss can shape the shared decoder even though the classifier’s immediate output is a task label.\n\nLambda sets the influence of the token loss during the update. The token probability used to calculate that loss is already fixed for this example. At lambda zero, the model still reads the same task input. Only the extra token-prediction feedback disappears. This makes the table’s comparison with no auxiliary objective meaningful.",
      "figure": {
        "label": "Relative auxiliary weight",
        "kind": "bars",
        "names": [
          "Label loss",
          "Text term",
          "Total"
        ],
        "frames": [
          [
            0.223,
            0,
            0.223
          ],
          [
            0.223,
            0.347,
            0.57
          ],
          [
            0.223,
            0.693,
            0.916
          ]
        ],
        "captions": [
          "With zero weight only the label loss contributes.",
          "At one half, add approximately 0.347 from language prediction.",
          "At one, the token loss contributes its full 0.693."
        ],
        "note": "The figure uses one toy token prediction. The paper sums objectives over its training examples."
      }
    },
    {
      "heading": "Read a pretraining gain without forcing another conclusion",
      "text": "The paper removes pretraining or the auxiliary term and then reports results on eight tasks. On this set, the full model averages 74.7 and the Transformer trained without pretraining averages 59.9. Removing the auxiliary term while retaining pretraining gives 75.0 on the same average. That average combines percentages and scaled correlation metrics, so read the individual rows and columns as well as their mean.",
      "page": 8,
      "ref": "§5 · Table 5",
      "after": "The pretraining comparison has a clear gap in this table. The auxiliary objective’s effects differ by task, so the small aggregate change does not tell a uniform story.\n\nIn the QNLI frame the full model and the no-pretraining model differ by 16.9 percentage points. Read that as about 17 more correct answers per 100 questions from that dataset. The gap across mixed tasks addresses a broader comparison, with some metrics that cannot be read as questions right.",
      "figure": {
        "label": "Metrics across ablations",
        "kind": "bars",
        "names": [
          "Full",
          "No pretrain",
          "No aux"
        ],
        "frames": [
          [
            74.7,
            59.9,
            75.0
          ],
          [
            88.1,
            71.2,
            86.9
          ],
          [
            56.0,
            53.8,
            54.4
          ]
        ],
        "captions": [
          "Average over eight tasks. Removing pretraining has the largest effect.",
          "QNLI accuracy. Retaining the auxiliary loss helps in this comparison.",
          "RTE accuracy. The measured spread is much smaller than for QNLI."
        ],
        "note": "The three frames show different reported metrics. Compare columns within each frame."
      }
    },
    {
      "heading": "Score even before adding a task head",
      "text": "To probe what the pretrained decoder already knew, the authors designed task-specific heuristics. For linguistic acceptability they score examples by their average token log probability. Imagine two five-token sentences with total log probabilities of minus five and minus nine. Dividing by five gives minus one and minus 1.8. The first sentence looks more likely under this toy model and the heuristic ranks it higher.",
      "page": 8,
      "ref": "§5 · Zero-shot behaviors",
      "after": "A language model may reward a frequent construction for reasons unrelated to grammar. The probe tests one accessible signal without assigning a learned classifier for the task.\n\nFor intuition, roughly the same per-token score can produce a more negative total on a longer sentence. Divide both totals by their own lengths before comparing them. Familiar phrases can increase the score even when grammar plays little role. Read it as evidence about what the model expects to see.",
      "figure": {
        "label": "Average token log score",
        "kind": "trace",
        "names": [
          "Five tokens",
          "Ten tokens",
          "New phrase"
        ],
        "frames": [
          [
            -1,
            null,
            null
          ],
          [
            -1,
            -1.2,
            null
          ],
          [
            -1,
            -1.2,
            -1.8
          ]
        ],
        "captions": [
          "The first sentence has total log probability minus five over five tokens.",
          "The next contains ten tokens and totals minus twelve, or minus 1.2 per token.",
          "The last totals minus nine over five tokens, giving minus 1.8 per token."
        ],
        "note": "Normalizing per token reduces the direct penalty for a sentence having more terms in its sum."
      }
    }
  ]
}
