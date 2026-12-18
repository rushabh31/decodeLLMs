export default {
  "reading": {
    "title": "Hugging Face · Quantization schemes in Transformers",
    "url": "https://huggingface.co/blog/overview-quantization-transformers#diving-into-speed-benchmarks",
    "lesson": "Compare the A100 and T4 benchmark figures. The curves change with hardware and batch size. Here we open the weight update so you can follow the source of reconstruction accuracy before looking at timing."
  },
  "sections": [
    {
      "heading": "Let calibration inputs decide the compensation",
      "text": "Consider a toy row with weights (1.4, 0.6) and round the first to 1. On one calibration input, (1, 1), the remaining weight should rise to 1 to match the original output. Add an equally weighted input (1, −1) and moving the second weight in either direction sacrifices one of the examples. Vary the balance between the two input patterns.\nAt the middle setting there are as many aligned as opposed patterns. An upward second-weight change benefits one half and hurts the other. In this symmetric example their average ideal adjustment is zero. The model can be unable to repair a rounded term on all inputs with one global weight.",
      "page": 4,
      "ref": "§3 · Equation 2, with the layer objective on page 3",
      "figure": {
        "label": "Positive-pattern count",
        "alt": "The two patterns gain and lose calibration weight, changing the recommended compensation.",
        "note": "An unquantized second weight remains free in this least-squares example.",
        "min": 0,
        "max": 4,
        "step": 1,
        "value": 2,
        "h": 248,
        draw(v, PI) {
          const delta=.4*(v-(4-v))/4
          const x=d=>320+440*d
          let svg=PI.text(320,26,'Four calibration inputs')
          for(let i=0;i<4;i++) svg+=PI.tag(110+140*i,71,i<v?'(1, 1)':'(1, −1)',i<v?'#e4d8fa':'#c7eadf','#403070',116,44,22)
          svg+=PI.line(x(-.4),143,x(.4),143,'#b7aacc',4)
          svg+=PI.circle(x(delta),143,12,'#7152dc')
          for(const y of [-.4,0,.4]) svg+=PI.text(x(y),185,(y>0?'+':'')+y.toFixed(1),22)
          return svg+PI.text(320,224,'Compensation to the second weight',23)
        },
        readout(v) {
          const delta=.4*(2*v-4)/4
          return `${v} aligned and ${4-v} opposed inputs. Best second-weight adjustment ${delta>=0?'+':''}${delta.toFixed(2)}.`
        }
      },
      "after": "The direction of compensation depends on activation co-occurrence. GPTQ measures this structure across a calibration batch and uses the inverse curvature to make the update. When two patterns occur equally often, their suggested adjustments have opposite signs and cancel. The best least-squares update for the remaining weight is then zero."
    },
    {
      "heading": "Delay many tiny writes into one block update",
      "text": "Imagine a row of six weights processed two columns at a time. Rounding within the first two columns immediately updates the undecided partner so its next choice uses current information. Corrections to the four distant columns can be accumulated and written together at the block boundary. This improves how data moves around memory while preserving the mathematical sequence of effects.\nWithin a block, the next rounding decision should see changes from earlier columns. Beyond the block, several corrections can be accumulated before being written. Grouping reduces frequent short memory writes while preserving the intended update for the later weights.",
      "page": 5,
      "ref": "§3 · Algorithm 1, lazy batch updates",
      "figure": {
        "label": "Column schedule",
        "kind": "tokens",
        "names": [
          "W₀",
          "W₁",
          "W₂",
          "W₃",
          "W₄",
          "W₅"
        ],
        "frames": [
          [
            1,
            4,
            0,
            0,
            0,
            0
          ],
          [
            2,
            1,
            0,
            0,
            0,
            0
          ],
          [
            2,
            2,
            4,
            4,
            4,
            4
          ]
        ],
        "captions": [
          "Round column zero while its undecided block partner can still move.",
          "Column one uses the local correction before it rounds.",
          "Apply both errors together to update the remaining columns."
        ],
        "note": "The diagram highlights where changes are applied at each stage."
      },
      "after": "The two-column block is for illustration. The algorithm stores local quantization errors and applies their combined effect to columns after the block."
    },
    {
      "heading": "Stabilize the inverse when inputs are redundant",
      "text": "Suppose two input features are exactly the same. A toy curvature matrix with all four entries equal to 2 has a zero direction, so it cannot be inverted. Add 0.02 to each diagonal entry, as a toy version of damping by one percent of the mean diagonal. The flat direction now has curvature 0.02 and the inverse becomes well defined.\nA flat direction is like a handle the calibration loss cannot feel. Changing two exactly redundant coefficients in opposite directions leaves the measured outputs intact. Adding a tiny amount to the diagonal makes the computation better behaved and discourages relying on such nearly unconstrained adjustments.",
      "page": 5,
      "ref": "§3 · Cholesky reformulation",
      "figure": {
        "label": "Curvature matrix",
        "kind": "grid",
        "names": [
          "Feature 1",
          "Feature 2"
        ],
        "frames": [
          [
            [
              2,
              2
            ],
            [
              2,
              2
            ]
          ],
          [
            [
              2.01,
              2
            ],
            [
              2,
              2.01
            ]
          ],
          [
            [
              2.02,
              2
            ],
            [
              2,
              2.02
            ]
          ]
        ],
        "captions": [
          "Identical input features produce a singular matrix.",
          "Adding a little diagonal curvature changes the inverse problem.",
          "At one percent damping the diagonal is 2.02 and off-diagonal entries stay at 2."
        ],
        "note": "The matrix is invented. The final damping amount follows the cited recipe.",
        "rows": [
          "Feature 1",
          "Feature 2"
        ]
      },
      "after": "The paper combines mild damping with a Cholesky-based implementation to reduce numerical problems when shrinking the unquantized part of a large matrix."
    },
    {
      "heading": "Use grouping to change the quantization ruler",
      "text": "A single 3-bit ruler shared across a long row may spend much of its range on a few large coefficients. Splitting that row into groups gives each group its own scale and zero point. In an invented symmetric toy ruler with four intervals, ranges of 8 and 2 yield steps of 2 and 0.5, respectively.\nThe number of groups determines which weights share numerical marks. An extreme value in one group expands that local scale. Smaller groups can isolate it, though their scales and offsets take storage too. Quantization formats trade those metadata costs against the error they prevent.",
      "page": 8,
      "ref": "Table 5 · Groups of 128 and 1024 weights",
      "figure": {
        "label": "Ruler resolution",
        "kind": "bars",
        "names": [
          "Group A",
          "Group B"
        ],
        "frames": [
          [
            2,
            2
          ],
          [
            2,
            1
          ],
          [
            2,
            0.5
          ]
        ],
        "captions": [
          "One shared range gives both groups a toy step of two.",
          "A narrower group range decreases its step to one.",
          "A still narrower local range of two yields step 0.5."
        ],
        "note": "Only the toy step sizes are shown. The paper’s group sizes describe weights per scale."
      },
      "after": "Smaller groups can represent local variations more precisely, and they need additional metadata. The real experiment compares several group sizes and model families."
    },
    {
      "heading": "Distinguish bytes saved from time saved",
      "text": "For single-sequence OPT-175B generation, GPTQ reports 230 milliseconds per token for FP16 across five A100 GPUs and 71 milliseconds for 3-bit on one A100. Consider ten tokens at those average rates. The arithmetic gives 2.30 seconds and 0.71 seconds. This rough calculation excludes any separate request setup or serving delay.\nAt 71 milliseconds per token, ten tokens take about 710 milliseconds under a simple constant-rate extrapolation. That calculation excludes initial prompt processing and scheduling. A user measuring time to the first token would need both the per-token rates and the earlier work.",
      "page": 8,
      "ref": "§5 · Table 6",
      "figure": {
        "label": "Tokens generated",
        "kind": "trace",
        "names": [
          "1 token",
          "5 tokens",
          "10 tokens"
        ],
        "frames": [
          [
            230,
            1150,
            2300
          ],
          [
            71,
            355,
            710
          ],
          [
            159,
            795,
            1590
          ]
        ],
        "captions": [
          "Extrapolate the reported FP16 per-token mean across one, five, and ten tokens.",
          "Repeat with the measured 3-bit per-token mean of 71 milliseconds.",
          "Subtract the two estimates for a 1,590 millisecond toy ten-token saving."
        ],
        "note": "The slopes use measured means. The extrapolated totals are arithmetic examples."
      },
      "after": "A kernel that dequantizes only while using weights saves bandwidth. The measured gain pertains to these batch-one implementations and device configurations."
    }
  ]
}
