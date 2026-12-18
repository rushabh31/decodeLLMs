export default {
  "reading": {
    "title": "Exploring Transfer Learning with T5 · Google Research",
    "url": "https://research.google/blog/exploring-transfer-learning-with-t5-the-text-to-text-transfer-transformer/",
    "lesson": "Look at the animated text-to-text examples and the masked-segment flowchart. Follow our cross-attention drawing to see how one output position can read the entire input and only its available target prefix."
  },
  "sections": [
    {
      "heading": "Trace what the next translation token may see",
      "text": "Translate the toy sentence “The train arrives” into “Le train arrive.” The decoder first gets a start symbol. When it predicts the third token, “arrive,” it also receives the earlier targets “Le train.” Under teacher forcing during training those earlier tokens come from the answer key. Its attention can use every encoded source word and each available target-prefix token.",
      "page": 16,
      "ref": "§3.2.1 · Figure 3",
      "after": "At inference the same mask applies, but the earlier target tokens are the model’s own outputs. A wrong first word may therefore change the distribution at later positions.\n\nTry the third prediction first. The encoded English side still contains every source word, including “arrives.” The available French side only goes as far as “Le train.” The restriction is about access to future target words. Source context and target context are distinct inputs to this computation.",
      "figure": {
        "label": "Next token to predict",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 235,
        "alt": "The input word strip stays connected while more previous target words are available as decoding advances.",
        "note": "The “start” chip stands for the initial decoder token. The depicted target is a three-token teaching simplification.",
        draw(v,g){
          const {text,tag,arrow}=g
          const x=i=>128+133*i
          const src=['The','train','arrives']
          const prev=['Start','Le','train']
          const goal=['Le','train','arrive'][v-1]
          return text(318,27,'Encoded source',23)
            +src.map((word,i)=>tag(x(i),61,word,'#dceaff','#285db5',119,43,22)).join('')
            +src.map((_,i)=>arrow(x(i),85,518,144,'#285db5',2)).join('')
            +prev.map((word,i)=>tag(x(i),159,i<v?word:'·',i<v?'#e6ddff':'#f2f0f7','#6746ce',117,41,22)
              +(i<v?arrow(x(i),185,503,186,'#6746ce',2):'')).join('')
            +tag(550,159,goal,'#c8f2e6','#00796e',111,50,23)
            +text(155,222,'Available decoder prefix',21,'#6746ce')
            +text(550,222,'Target',22,'#00796e')
        },
        readout(v){
          return ['All source tokens and the start token are visible while predicting Le.','The decoder now knows Le and predicts train. The encoded source is unchanged.','With Le and train available, the decoder predicts arrive while still reading the encoded source.'][v-1]
        }
      }
    },
    {
      "heading": "Separate the attention layouts from the objective",
      "text": "One can train different attention layouts on much the same task. An encoder-decoder lets positions in the input read each other and uses a separate causal decoder for output. A prefix language model can make an input prefix bidirectional within a single stack, then apply a causal pattern to the generated region. A fully causal language model reads the entire concatenation from left to right.",
      "page": 20,
      "ref": "§3.2.1–3.2.4 · Tables 1–2",
      "after": "Comparing these layouts fairly is delicate. A sequence of source and target tokens has a different compute pattern from a separate stack for each.\n\nRead a row as the token doing the looking and a column as a position it might consult. In the prefix frame, the first source position gains the ability to look at the second source position. The target still proceeds in order, preserving the next-token prediction problem.",
      "figure": {
        "label": "Source and target visibility",
        "kind": "grid",
        "names": [
          "S1",
          "S2",
          "T1",
          "T2"
        ],
        "rows": [
          "S1",
          "S2",
          "T1",
          "T2"
        ],
        "frames": [
          [
            [
              1,
              0,
              null,
              null
            ],
            [
              1,
              1,
              null,
              null
            ],
            [
              1,
              1,
              1,
              0
            ],
            [
              1,
              1,
              1,
              1
            ]
          ],
          [
            [
              1,
              1,
              null,
              null
            ],
            [
              1,
              1,
              null,
              null
            ],
            [
              1,
              1,
              1,
              0
            ],
            [
              1,
              1,
              1,
              1
            ]
          ],
          [
            [
              1,
              1,
              null,
              null
            ],
            [
              1,
              1,
              null,
              null
            ],
            [
              1,
              1,
              1,
              null
            ],
            [
              1,
              1,
              1,
              1
            ]
          ]
        ],
        "captions": [
          "Fully causal. The first source token has no access to the second.",
          "Prefix model. Source positions can read the whole source prefix.",
          "Encoder-decoder. Target-to-source entries now refer to cross-attention between separate stacks."
        ],
        "note": "A one indicates visibility, rather than a learned attention weight. The diagrams collapse distinct blocks into one ledger."
      }
    },
    {
      "heading": "Budget the sentinels in a longer example",
      "text": "Suppose a 500-token passage hides 75 tokens, the paper’s 15 percent masking rate. If each hidden word has its own sentinel, the source contains 425 visible tokens plus 75 markers. The target has 75 removed tokens plus 75 markers and an end marker. With groups of three, the same 75 missing tokens need only 25 span markers, giving 450 source and 101 target tokens.",
      "page": 24,
      "ref": "§3.3.4 · Table 7",
      "after": "That is a saving of 100 model positions across source and target in this example. The measured objective comparison also evaluates build quality on downstream tasks.\n\nCompare the second and third frames. They save ten positions in the source and ten in the target by using ten fewer sentinels per side. For the toy 500-token passage that arithmetic measures sequence lengths only. The time saved also depends on the separate costs of encoding and decoding.",
      "figure": {
        "label": "Average hidden span",
        "kind": "bars",
        "names": [
          "Source",
          "Target"
        ],
        "frames": [
          [
            500,
            151
          ],
          [
            450,
            101
          ],
          [
            440,
            91
          ]
        ],
        "captions": [
          "Span length one. Seventy-five sentinels replace individual hidden tokens.",
          "Span length three. Twenty-five markers now identify groups of missing tokens.",
          "Span length five. Fifteen markers produce the shortest sequence pair in this example."
        ],
        "note": "The target count includes a final sentinel marking the end of the recovered spans."
      }
    },
    {
      "heading": "Choose how much each task gets to speak",
      "text": "When several tasks train the same model, their sampling schedule changes which mistakes dominate. If one dataset has ninety examples and another has ten, sampling in proportion to size gives the larger task about 90 percent of examples. T5 studies capped examples-proportional mixing and temperature-based mixing as alternatives to uniform mixing. A toy cap of 20 reduces the relative sampling mass from 90 to 20 for the larger dataset.",
      "page": 31,
      "ref": "§3.5.2 · Mixing rates",
      "after": "A mixture distribution changes what the optimizer sees. It does not add labeled examples to the smaller dataset.\n\nThe cap changes how often the draw picks a task. Once a task has been chosen, the system still needs to pick an example from its own dataset. A ten-example task sampled frequently may therefore show the same examples many times, increasing the opportunity to memorize its annotations.",
      "figure": {
        "label": "Toy task mixing rule",
        "kind": "shares",
        "names": [
          "Big task",
          "Small task"
        ],
        "frames": [
          [
            90,
            10
          ],
          [
            20,
            10
          ],
          [
            1,
            1
          ]
        ],
        "captions": [
          "Examples proportional. Nine tenths of the draws go to the large task.",
          "A cap of twenty gives the smaller dataset one third of draws.",
          "Equal task sampling gives even draw shares despite different dataset sizes."
        ],
        "note": "These are teaching examples of the rules, with invented dataset sizes."
      }
    },
    {
      "heading": "Read the dose response inside the scaled recipe",
      "text": "The final table groups T5 variants that share the selected design recipe. T5-Large, T5-3B and T5-11B report GLUE averages of 86.4, 88.5 and 90.3. The named models differ in the amount of computation and number of learned weights, so it is a useful scale comparison within the recipe. It cannot isolate the role of a mask setting on its own.",
      "page": 39,
      "ref": "§3.7.2 · Table 14",
      "after": "The original small ablations kept more of the recipe fixed. Those tests answer a narrower parameter-selection question than the headline score.\n\nRead 88.5 as the 3B model’s point, and subtract it from 90.3 to see the gain from that point to the largest variant. “B” counts billions of learned parameters. Parameter count explains which line you are reading, while the comparison still depends on the rest of the reported recipe.",
      "figure": {
        "label": "T5 scale checkpoints",
        "kind": "trace",
        "names": [
          "Large",
          "3B",
          "11B"
        ],
        "frames": [
          [
            86.4,
            null,
            null
          ],
          [
            86.4,
            88.5,
            null
          ],
          [
            86.4,
            88.5,
            90.3
          ]
        ],
        "captions": [
          "Reveal the large model’s GLUE aggregate at 86.4.",
          "Add the 3-billion parameter variant, which reaches 88.5.",
          "The 11-billion parameter point reaches 90.3 on the same aggregate."
        ],
        "note": "These are measured test results in the reported scaled recipe."
      }
    }
  ]
}
