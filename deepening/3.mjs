export default {
  "reading": {
    "title": "The Illustrated GPT-2 · Jay Alammar (method-level)",
    "url": "https://jalammar.github.io/illustrated-gpt2/",
    "lesson": "In Masked Self-Attention, follow why a token position cannot see later words. Then compare GPT-1’s use of the final delimiter to summarize a complete formatted input."
  },
  "sections": [
    {
      "heading": "Make similarity independent of sentence order",
      "text": "Call two made-up dispatch notices A and B. GPT-1 treats their order as meaningful in entailment, where the premise has a special role. For similarity, either notice can come first. Run A then B through the decoder to get the toy end vector [2, 1]. Run B then A through the very same weights to get [3, 3].",
      "page": 4,
      "ref": "§3.3 · Figure 1",
      "after": "The first coordinate is 2 + 3 = 5, and the second is 1 + 3 = 4. Starting with the other order swaps the vectors, so the classifier still receives [5, 4]. The individual decoder passes can be sensitive to order while the operation joining their outputs is symmetric.",
      "figure": {
        "label": "Sentence pair passes",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 231,
        "alt": "Two ordered vectors appear from separate decoder runs and meet at a row containing their coordinate-wise sum.",
        "note": "Each arrow carries a made-up two-coordinate state taken at the end marker. The real decoder states are larger learned vectors.",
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
      "text": "In the five-position shorthand, put the start marker first, followed by the premise, a separator, the hypothesis and the end marker. Count the positions in scope at each marked stop. The premise can see the start marker and itself. The hypothesis can see four positions, including the separator. The end marker has five.",
      "page": 4,
      "ref": "§3.3 · Figure 1",
      "after": "This is a count of possible information paths. A trained decoder can still assign a tiny attention weight to an allowed word. The mask explains why the final state can carry evidence from both claims, while the model’s learned weights decide how it uses the available evidence.",
      "figure": {
        "label": "Visible input positions",
        "kind": "tiles",
        "names": [
          "Start",
          "Premise",
          "Separator",
          "Hypothesis",
          "[end]"
        ],
        "frames": [
          [
            1,
            0,
            0,
            0,
            0
          ],
          [
            1,
            2,
            3,
            0,
            0
          ],
          [
            1,
            2,
            3,
            4,
            5
          ]
        ],
        "captions": [
          "The first slot is the only one available at the start marker.",
          "The premise has two visible slots, and the separator has three.",
          "The hypothesis has four visible slots, and the end marker has five."
        ],
        "note": "Counts include the current position. Each of the complete claims occupies one illustrative slot."
      }
    },
    {
      "heading": "Add two objectives on a common scale",
      "text": "For a correct label with probability 0.8, −ln(0.8) is about 0.223. For one observed word with probability 0.5, −ln(0.5) is about 0.693. Hold those probabilities fixed and choose the multiplier on the second term. The study generally uses 0.5, making that term 0.347 after rounding, and the total about 0.570.",
      "page": 3,
      "ref": "§3.2 · Equations 3–5",
      "after": "At zero the classifier learns from the same annotations with no auxiliary token feedback. At one, every unit of token loss counts as much as a unit of task loss in this sum. Over many examples that multiplier governs training pressure on the decoder, even though the label head still has only the classification job.",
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
          "Zero weight leaves the 0.223 label loss by itself.",
          "Half weight adds about 0.347 from the word target.",
          "Full weight contributes 0.693 and brings the toy sum to 0.916."
        ],
        "note": "The arithmetic illustrates one observed token and one label. The paper sums the objectives over the examples."
      }
    },
    {
      "heading": "Read a pretraining gain without forcing another conclusion",
      "text": "Table 5 takes the reader through two removals. The full recipe averages 74.7 across the eight tasks in the ablation. With the text objective removed during adaptation, the model retains the book-trained initialization. Starting without pretraining removes that initialization and drops the average to 59.9.",
      "page": 8,
      "ref": "§5 · Table 5",
      "after": "The two removals answer different questions. A run can benefit from the knowledge already in its weights even when task updates are guided only by the label. Read the table by column to see how much the differences vary by task before attributing the aggregate change to any one benchmark.",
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
          "Across eight tasks the full run averages 74.7, with 59.9 from scratch and 75.0 without the auxiliary term.",
          "On QNLI, 88.1 in the full run compares with 71.2 from scratch and 86.9 without the extra term.",
          "On RTE the same comparison gives 56.0, 53.8 and 54.4."
        ],
        "note": "The ablation average combines the paper’s task metrics. Metric scales and test conditions differ by column."
      }
    },
    {
      "heading": "Score even before adding a task head",
      "text": "A pretrained decoder can compare plausible continuations before any label classifier is fitted. Give it the notice and attach a candidate ending. Read the predicted log probability of each token given the earlier text and compute the mean for that ending. A larger mean log score corresponds to a smaller average negative log loss.",
      "page": 8,
      "ref": "§5 · Zero-shot behaviors",
      "after": "A total log score usually becomes more negative with more tokens, since each log probability is at most zero. Averaging separates that counting effect from the typical surprise per token. Different sequences can still have the same average and vary sharply in whether they answer the intended question.",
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
          "A score of −5 over five tokens gives a mean of −1.",
          "A score of −12 over ten tokens gives a mean of −1.2.",
          "The new phrase scores −1.8 per token. The first ending still has the highest mean."
        ],
        "note": "The figure’s made-up scores illustrate the paper’s use of language-modeling signals to probe zero-shot behavior."
      }
    }
  ]
}
