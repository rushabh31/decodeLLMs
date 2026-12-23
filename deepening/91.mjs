export default {
  "reading": {
    "title": "Hugging Face · Quantization schemes in Transformers",
    "url": "https://huggingface.co/blog/overview-quantization-transformers#diving-into-speed-benchmarks",
    "lesson": "Compare the A100 and T4 benchmark figures. The curves change with hardware and batch size. Here we open the weight update so you can follow the source of reconstruction accuracy before looking at timing."
  },
  "sections": [
    {
      "heading": "Let calibration inputs decide the compensation",
      "text": "Round 1.4 to 1. On [1, 1] the best free correction to the other coefficient is +0.4. On [1, −1] it is −0.4. With two inputs of each kind the average recommendation is zero. If three align and one opposes, the toy optimum is +0.2.",
      "page": 4,
      "ref": "§3 · Equation 2, with the layer objective on page 3",
      "figure": {
        "label": "Positive-pattern count",
        "alt": "The two patterns gain and lose calibration weight, changing the recommended compensation.",
        "note": "The second weight is still free and the four input pairs are invented.",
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
      "after": "One replacement coefficient cannot preserve both outputs exactly. Calibration determines which errors matter in the least-squares compromise."
    },
    {
      "heading": "Delay many tiny writes into one block update",
      "text": "Six toy columns are processed in blocks of two. Round column zero and immediately correct column one before rounding it. Store the contributions from both rounded columns to the later four, then apply them jointly at the block boundary.",
      "page": 5,
      "ref": "§4 · Algorithm 1, lazy batch updates",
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
          "Round column zero.",
          "Correct column one locally before its rounding.",
          "Update the remaining columns with accumulated block errors."
        ],
        "note": "The block and model dimensions are toy values. Algorithm 1 uses this update ordering."
      },
      "after": "The nearer update must be visible to the next rounding decision. The latter update can wait until the next block is ready."
    },
    {
      "heading": "Stabilize the inverse when inputs are redundant",
      "text": "Use a curvature matrix [[2, 2], [2, 2]] for two identical features. In direction [1, −1] the result is zero, so the matrix is singular. Add 0.02 to each diagonal entry and the same direction now has eigenvalue 0.02, allowing an inverse.",
      "page": 5,
      "ref": "§4 · Cholesky reformulation",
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
          "The starting matrix has redundant directions.",
          "Introduce a positive diagonal term.",
          "The result has 2.02 on each diagonal and 2 elsewhere."
        ],
        "note": "The matrix is invented. The damping amount is one percent of its mean diagonal.",
        "rows": [
          "Feature 1",
          "Feature 2"
        ]
      },
      "after": "Damping changes the compensation problem slightly to avoid extreme numerical sensitivity from redundant calibration signals."
    },
    {
      "heading": "Use grouping to change the quantization ruler",
      "text": "With a four-interval toy ruler, a group range of eight yields step two. A local range of four gives step one, and range two gives step 0.5. Real grouped quantizers store extra scale and zero-point data, so the change affects both spacing and storage.",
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
          "A shared ruler with range eight has step two.",
          "A local range of four halves the step.",
          "A local range of two gives step 0.5."
        ],
        "note": "The interval and range values are invented. The paper evaluates grouped quantization at low bit widths."
      },
      "after": "Grouping can represent small-valued channels more precisely when they no longer share a wide ruler with outliers."
    },
    {
      "heading": "Distinguish bytes saved from time saved",
      "text": "At the reported A100 rates, ten generated tokens take about 2.30 seconds at 230 ms per token or 0.71 seconds at 71 ms per token. The difference is 1.59 seconds under the constant-rate extrapolation.",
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
          "Apply 230 ms per token to the FP16 totals.",
          "Apply 71 ms per token to the GPTQ totals.",
          "At ten tokens the difference is 1,590 ms."
        ],
        "note": "Slopes are reported per-token results. The one-, five-, and ten-token graph extrapolations are calculated."
      },
      "after": "The benchmark has batch size one and generates sequences of length 128. This illustrative ten-token arithmetic leaves out setup, queueing and any workload change."
    }
  ]
}
