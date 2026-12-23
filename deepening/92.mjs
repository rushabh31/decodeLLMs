export default {
  "reading": {
    "title": "MIT Han Lab · AWQ method overview",
    "url": "https://github.com/mit-han-lab/llm-awq#awq-activation-aware-weight-quantization-for-llm-compression-and-acceleration",
    "lesson": "Follow the activation-aware overview from measured activations to channel scaling. Here the same scaling can also change a neighboring channel’s ruler."
  },
  "sections": [
    {
      "heading": "Watch a shared quantization group absorb a scale change",
      "text": "Two weights start at 0.6 and 1. The ruler has four intervals. Scaling the first from 1× to 2× makes its transformed weight 1.2, the new group maximum, so the step grows from 0.25 to 0.30. At 3× it becomes 1.8 and the step grows to 0.45. Undo the first scale to compare all restored weights in original units.",
      "page": 4,
      "ref": "§3.2 · Equation 3 and Table 2",
      "figure": {
        "label": "First-channel scale",
        "alt": "The group’s grid expands and both raw and rounded weights shift.",
        "note": "The toy uses an unsigned group with four intervals. Practical grouped quantizers include their own bit widths and offsets.",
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
      "after": "Better precision for the salient channel can cost resolution elsewhere. The error check needs every affected output contribution."
    },
    {
      "heading": "Find salience by watching activations",
      "text": "Two weights are both off by 0.1. In the invented calibration example their inputs have magnitudes eight and one. The individual term errors are 0.8 and 0.1. The same number of rounding steps can therefore cause very different output shifts.",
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
          "Both weight errors are equal to 0.1.",
          "Inputs of magnitudes 8 and 1 differ eightfold.",
          "The term errors have magnitudes 0.8 and 0.1."
        ],
        "note": "The magnitudes are chosen for the toy example."
      },
      "after": "Salience estimates which changes are likely to matter on the calibration inputs. Joint output error can depend on signs and correlations too."
    },
    {
      "heading": "Tune scales using the whole layer output",
      "text": "Take activation magnitudes 4 and 1. An exponent of zero gives scales 1 and 1. One half gives 2 and 1; one gives 4 and 1. Quantize each choice and evaluate the reconstructed layer. The size of the first scale alone does not decide what wins.",
      "page": 5,
      "ref": "§3.2 · Equations 4 and 5",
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
          "At α = 0 both factors are 1.",
          "At α = 0.5 the factors are 2 and 1.",
          "At α = 1 the factors are 4 and 1."
        ],
        "note": "These are toy activation statistics in the paper’s stated search family."
      },
      "after": "Use the output error after reciprocal rescaling and grouped rounding, including the effects on neighbors."
    },
    {
      "heading": "Follow a packed weight into the matrix product",
      "text": "A pack of four 4-bit weights fits into 16 bits, versus 64 bits for four half-precision values. Efficient kernels can extract codes together, apply scaling and any offset, then multiply by the higher-precision activation. Unpacking costs compute while loading fewer bits reduces data movement.",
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
          "Store four codes in one 16-bit group.",
          "Extract their integer representatives and convert with scale data.",
          "Use those reconstructed coefficients in the matrix product."
        ],
        "note": "The four-weight block illustrates the packed representation."
      },
      "after": "That tradeoff depends on memory bandwidth, arithmetic units and working-set size. The code widths alone do not fix latency."
    },
    {
      "heading": "Locate a potential bandwidth win",
      "text": "The RTX 4090 roofline illustration uses 1 TB/s bandwidth and a 165 TFLOP/s peak. At one FLOP/byte the bandwidth bound is 1 TFLOP/s. At four FLOPs/byte it is 4 TFLOP/s. The sloped part reaches the ideal compute cap near 165 FLOPs/byte.",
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
          "One FLOP/byte supports up to 1 TFLOP/s under the bandwidth ceiling.",
          "Four FLOPs/byte gives 4 TFLOP/s.",
          "The ideal lines meet around 165 FLOPs/byte."
        ],
        "note": "The hardware numbers follow Figure 3. The intermediate points are roofline calculations."
      },
      "after": "Packing can shift the intensity by lowering weight traffic. The idealized ceiling does not measure a particular kernel’s achieved throughput."
    }
  ]
}
