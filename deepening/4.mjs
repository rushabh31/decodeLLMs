export default {
  "reading": {
    "title": "Exploring Transfer Learning with T5 · Google Research",
    "url": "https://research.google/blog/exploring-transfer-learning-with-t5-the-text-to-text-transfer-transformer/",
    "lesson": "Look at the animated text-to-text examples and the masked-segment flowchart. Follow our cross-attention drawing to see how one output position can read the entire input and only its available target prefix."
  },
  "sections": [
    {
      "heading": "Trace what the next translation token may see",
      "text": "Translate “The train arrives” as “Le train arrive.” At the first prediction, the decoder’s own prefix contains only its start symbol. At the second, it has “Le.” At the third it has “Le train,” along with the same fully encoded English words. During teacher forcing those earlier French words come from the training answer key.",
      "page": 16,
      "ref": "§3.2.1 · Figure 3",
      "after": "Choose the third prediction. The decoder can check “arrives” on the source side for evidence about the verb. It still has to produce “arrive” without viewing that target token. At inference it uses the words it actually generated in the prefix, so a wrong early word can make the later question harder.",
      "figure": {
        "label": "Next token to predict",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 235,
        "alt": "The input word strip stays connected while more previous target words are available as decoding advances.",
        "note": "Every source word remains visible in this toy translation. The control changes which target token the decoder has reached.",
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
      "text": "Write S1 and S2 for two visible source positions, and T1 and T2 for two target positions. In each row, ask what the matching token can consult. A shared causal stack prevents S1 from using S2. A prefix layout permits that link. A separate encoder does as well, and passes the source rows to the decoder through cross-attention.",
      "page": 20,
      "ref": "§3.2.1–3.2.4 · Tables 1–2",
      "after": "Read the cell in row T1 and column T2. In one-stack layouts the causal rule sets it to zero. In the separated diagram the future target cell is left blank to distinguish it from an available decoder input. The layouts support next-token training but distribute the work differently.",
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
          "In the shared causal stack S1 sees only S1.",
          "The prefix stack also lets S1 look at S2.",
          "The separate stacks link target rows to encoded source through cross-attention."
        ],
        "note": "Rows identify the reader and columns the possible information source. One marks an allowed link. Empty cells mark unavailable entries in the schematic."
      }
    },
    {
      "heading": "Budget the sentinels in a longer example",
      "text": "Of the toy passage’s 500 tokens, remove 75 and keep 425. With 75 separate gaps, the source length is 425 + 75 and the target is 75 + 75 + 1. Put the removed tokens in 25 stretches and their markers take only 25 positions on each side. The new source and target lengths are 450 and 101.",
      "page": 24,
      "ref": "§3.3.4 · Table 7",
      "after": "Go from 25 spans to 15 spans with the same 75 removed tokens. The source saves ten positions and the target another ten. Those counts describe the length of the two strings. Turning the saved positions into saved time depends on how the encoder and decoder compute attention and batch their inputs.",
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
          "Single-token gaps give 500 source and 151 target positions.",
          "Spans averaging three tokens give 450 and 101 positions.",
          "With 15 spans, the example uses 440 and 91 positions."
        ],
        "note": "All three cases hide 75 tokens. The target lengths count the trailing sentinel, and these simplified totals omit other sequence markers."
      }
    },
    {
      "heading": "Choose how much each task gets to speak",
      "text": "A large dataset has 90 examples and a small one has 10. Drawing a task proportionally to its size gives weights 90 and 10. Capping the weights at 20 changes them to 20 and 10. Divide 10 by their new total to see the smaller task’s draw rate rise from 10% to about 33%. The paper also studies temperature-based reweighting.",
      "page": 31,
      "ref": "§3.5.2 · Mixing rates",
      "after": "Under uniform task sampling each task gets half the draws. The smaller one still has ten unique examples, so repeat exposures come sooner for it. Keep the mixture’s probability of picking a task distinct from the number of fresh examples it offers once picked.",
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
          "A size-weighted draw samples the small task once in ten draws on average.",
          "A cap of 20 lifts the small task’s share to about one third.",
          "Equal weights give each task half of the draws."
        ],
        "note": "The made-up weights are normalized within each frame so the two task shares sum to 100%."
      }
    },
    {
      "heading": "Read the dose response inside the scaled recipe",
      "text": "Compare the selected T5 recipe at three final scales. Read 86.4 for Large on GLUE, 88.5 for 3B and 90.3 for 11B. The final rise is 90.3 − 88.5 = 1.8 points. The model names track changes in learned parameter count while the budget and size of the run differ.",
      "page": 39,
      "ref": "§3.7.2 · Table 14",
      "after": "This is useful evidence of how the final family behaves across scales. To understand whether choosing three-token spans helped, switch back to the earlier objective comparison, where the allowed changes are narrower.",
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
          "T5-Large starts the comparison at 86.4.",
          "The reported 3B score is 88.5.",
          "The 11B score is 90.3, 1.8 points above 3B."
        ],
        "note": "Table 14 supplies the GLUE aggregate for each named configuration."
      }
    }
  ]
}
