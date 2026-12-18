export default {
  "reading": {
    "title": "MIT Han Lab · AWQ method overview",
    "url": "https://github.com/mit-han-lab/llm-awq#awq-activation-aware-weight-quantization-for-llm-compression-and-acceleration",
    "lesson": "Follow the activation-aware overview from measured activations to channel scaling. Here the same scaling can also change a neighboring channel’s ruler."
  },
  "sections": [
    {
      "heading": "Watch a shared quantization group absorb a scale change",
      "text": "For a toy pair of positive weights 0.6 and 1, use four intervals across the group’s largest weight. Scale the first channel by 1, 2, or 3 and divide its input by the same factor. The first weight may round closer in original units. Once it determines the group range, the second weight’s quantization steps change too.\nFollow the blue and green positions together. When the first scaled weight becomes the group maximum, it changes the spacing even for the unchanged second input term. Recover each weight in original units before comparing the errors. The extra resolution intended for one channel need not help every term in the group.",
      "page": 4,
      "ref": "§3.2 · Equation 3 and Table 2",
      "figure": {
        "label": "First-channel scale",
        "alt": "The group’s grid expands and both raw and rounded weights shift.",
        "note": "The toy uses a four-interval unsigned grid. Real grouped quantizers can use offsets and other bit widths.",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 248,
        draw(v, PI) {
          const a=.6*v,b=1, step=Math.max(a,b)/4
          const x=w=>64+271*w
          let svg=PI.text(320,26,'Shared quantization ruler')
          svg+=PI.line(x(0),111,x(4*step),111,'#b7aacc',4)
          for(let i=0;i<5;i++) svg+=PI.line(x(i*step),102,x(i*step),123,'#b7aacc',3)
          for(const [w,y,col] of [[a,73,'#7152dc'],[b,155,'#4c9180']]){
            const q=Math.round(w/step)*step
            svg+=PI.circle(x(w),y,11,col)+PI.arrow(x(w),y+Math.sign(111-y)*12,x(q),111,col,3)
          }
          return svg+PI.text(320,215,`Grid step ${step.toFixed(2)} · Purple A · Green B`,22)
        },
        readout(v) {
          const a=.6*v, step=Math.max(a,1)/4
          const aq=Math.round(a/step)*step/v, bq=Math.round(1/step)*step
          return `Scale ${v}: step ${step.toFixed(2)}, recovered weights A ${aq.toFixed(3)} and B ${bq.toFixed(3)}.`
        }
      },
      "after": "Scaling a salient input channel can protect it from rounding. The shared grid may grow coarser for neighbors, which is why AWQ searches for a compromise."
    },
    {
      "heading": "Find salience by watching activations",
      "text": "Two weights have identical rounding errors of 0.1. The first input channel often has magnitude 8 in an invented calibration sample, while the second is usually around 1. On a sample with magnitudes 8 and 1, the corresponding absolute output changes from those individual terms are 0.8 and 0.1. Equal weight errors produce different effects.\nFor equal weight errors, the ratio of magnitudes eight to one predicts the same eightfold ratio in isolated term error on these inputs. Real layer output adds terms, so different errors can partly cancel. This is why typical activation helps choose scales and the procedure still checks the layer output itself.",
      "page": 3,
      "ref": "§3.1 · Figure 2",
      "figure": {
        "label": "Effect of rounding",
        "kind": "bars",
        "names": [
          "Channel A",
          "Channel B"
        ],
        "frames": [
          [
            0.1,
            0.1
          ],
          [
            8,
            1
          ],
          [
            0.8,
            0.1
          ]
        ],
        "captions": [
          "Each stored coefficient changes by a tenth in this toy layer.",
          "Sample activation magnitudes differ eightfold across the two input channels.",
          "Multiplying the errors by the activations shows a larger impact from A."
        ],
        "note": "The step labels distinguish weight error, activation magnitude, and output change."
      },
      "after": "The AWQ study compared selecting salient channels by weight magnitude and by activation magnitude. Its recipe uses average absolute input activation per channel."
    },
    {
      "heading": "Tune scales using the whole layer output",
      "text": "Assume two channels have calibration magnitudes 4 and 1. In the paper’s stated search family, α equal to zero leaves both scales at 1. At α equal to one half, they become 2 and 1. At one, they become 4 and 1. Each option is tried after quantization and scored for resulting layer output error.\nA zero exponent makes any positive average magnitude into scale one. At one half, four becomes two. At one, four stays four. Treat this as a small set of testable interventions. The candidate exponent matters through quantized predictions, because changing scales by itself preserves the unrounded linear product.",
      "page": 5,
      "ref": "§3.3 · Equations 4 and 5",
      "figure": {
        "label": "Scale exponent",
        "kind": "bars",
        "names": [
          "Channel A",
          "Channel B"
        ],
        "frames": [
          [
            1,
            1
          ],
          [
            2,
            1
          ],
          [
            4,
            1
          ]
        ],
        "captions": [
          "An exponent of zero neutralizes the activation-based scale.",
          "At one half, square-root scaling gives factors 2 and 1.",
          "At exponent one the more active channel receives scale 4."
        ],
        "note": "These illustrative activation magnitudes are inputs to the paper’s scaling formula."
      },
      "after": "The largest scale is simply an endpoint of the search. Shared quantizer effects can make a less aggressive setting best on representative inputs."
    },
    {
      "heading": "Follow a packed weight into the matrix product",
      "text": "Four 4-bit values use 16 bits in a toy packed block. If they were each saved as FP16, the four values would use 64 bits. The runtime unpacks the small integers, applies the appropriate scale and offset, and feeds the recovered values to its arithmetic. A SIMD layout can recover several values in parallel on supported processors.\nA nibble is four bits. Four nibbles fit into sixteen bits before grouping metadata, compared with sixty-four bits for four FP16 values. The hardware layout decides how easily those codes can be read as several values and combined with their scale while computing.",
      "page": 6,
      "ref": "§4.2 · Figure 4, SIMD-aware packing",
      "figure": {
        "label": "Weight journey",
        "kind": "tokens",
        "names": [
          "4 nibbles",
          "16 bits",
          "Unpack",
          "Scale",
          "Compute"
        ],
        "frames": [
          [
            2,
            2,
            0,
            0,
            0
          ],
          [
            0,
            2,
            1,
            4,
            0
          ],
          [
            0,
            0,
            2,
            2,
            4
          ]
        ],
        "captions": [
          "Four toy four-bit weights fit in one 16-bit container.",
          "Shift and mask operations extract the individual values for scaling.",
          "The scaled values enter the computation while activations retain their precision."
        ],
        "note": "This toy container illustrates packing, while the paper discusses 128-bit SIMD layouts."
      },
      "after": "Packing compresses stored weights. Practical kernels try to avoid writing a large intermediate array of dequantized values back to memory."
    },
    {
      "heading": "Locate a potential bandwidth win",
      "text": "Figure 3 uses the RTX 4090’s 1 TB/s memory bandwidth and 165 TFLOP/s peak to explain why arithmetic intensity matters. In the bandwidth-limited region, one operation per byte offers about 1 TFLOP/s, and four operations per byte offer about 4 TFLOP/s. Both lie well below the peak compute rate.\nA roofline is an upper bound on compute rate from the device’s throughput and memory bandwidth. Arithmetic intensity is operations per byte moved. In the memory-limited part, multiplying that intensity by available bytes per second gives attainable operations per second in the idealized account.",
      "page": 5,
      "ref": "§4.1 · Figure 3, RTX 4090 roofline",
      "figure": {
        "label": "FLOPs moved per byte",
        "kind": "trace",
        "names": [
          "1 FLOP/B",
          "4 FLOPs/B",
          "165 FLOPs/B"
        ],
        "frames": [
          [
            1,
            null,
            null
          ],
          [
            1,
            4,
            null
          ],
          [
            1,
            4,
            165
          ]
        ],
        "captions": [
          "Weight-heavy decoding at intensity one offers a one-teraflop bandwidth ceiling.",
          "Reducing weight traffic ideally moves the bound to four teraflops at intensity four.",
          "The roofline meets peak compute near 165 FLOPs per byte."
        ],
        "note": "These ceiling values follow the paper’s stated ideal RTX 4090 parameters."
      },
      "after": "A roofline gives an upper bound given an intensity and device, while the measured application includes unpacking, activations, attention, and other overhead."
    }
  ]
}
