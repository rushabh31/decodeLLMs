export default {
  "reading": {
    "title": "A Visual Guide to Mixture of Experts · Maarten Grootendorst (method-level)",
    "url": "https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-mixture-of-experts",
    "lesson": "Compare the router and load-balancing drawings, where many tokens may converge on a few experts. Our diagram implements V3’s alternative selection bias and then recomputes weights from the unchanged affinities of the winners."
  },
  "sections": [
    {
      "heading": "Nudge the route while preserving the score used for mixing",
      "text": "A, B and C have raw affinities 0.60, 0.55 and 0.50. With no bias A and B win. Give C another 0.10 for selection and it joins A. Give C 0.20 and it takes first place, still alongside A.",
      "page": 9,
      "ref": "§2.1.2 · Equation 16",
      "after": "Once A and C are selected, their weights are 0.60 ÷ 1.10 ≈ 0.545 and 0.50 ÷ 1.10 ≈ 0.455. The larger shift in C’s selection score does not change either operand of the blend.",
      "figure": {
        "label": "Bias added to C",
        "min": 0,
        "max": 20,
        "step": 10,
        "value": 10,
        "h": 237,
        "alt": "The routing score for expert C grows and crosses the other scores. Output share labels depend only on the original scores of the two winners.",
        "note": "The affinities and biases are invented. The ordering and the normalized weights use distinct scores.",
        draw(v,g){
         const {text,rect}=g
         const p=[.60,.55,.50],a=[p[0],p[1],p[2]+v/100],selected=v===0?[0,1]:[0,2]
         const total=selected.reduce((sum,i)=>sum+p[i],0)
         return text(85,32,'Expert',22)+text(300,32,'Routing score',22)+text(551,32,'Mix share',22)
           +a.map((val,i)=>{
              const y=57+i*47,on=selected.includes(i), col=on?'#6746ce':'#aaa2bb'
              return text(83,y+22,'ABC'[i],22,col)
               +rect(150,y,276,30,'#f2edff',5)+rect(150,y,val*370,30,col,5)+text(456,y+22,val.toFixed(2),22,col)
               +text(551,y+22,on?(p[i]/total*100).toFixed(1)+'%':'Skipped',22,on?'#00796e':'#61667a')
           }).join('')
           +text(320,222,`C routing bias = ${(v/100).toFixed(2)}`,23)
        },
        readout(v){
         return v===0?'A and B are selected. C is skipped.':`At bias ${(v/100).toFixed(2)}, A and C are selected. They mix at 54.5% and 45.5%, regardless of the extra bias.`
        }
      }
    },
    {
      "heading": "Give the extra training module the actual intervening token",
      "text": "At “red” the base state predicts the word “train.” The auxiliary module takes that same state and the observed embedding for “train” to predict “slows.” The supplied training token is the answer to the base task and input to the second task.",
      "page": 11,
      "ref": "§2.2 · Equations 21–25",
      "after": "You can start learning the auxiliary prediction without feeding the base model its own answer. Their input boundaries are shifted by one token.",
      "figure": {
        "label": "Two causal prediction losses",
        "kind": "tokens",
        "names": [
          "The red",
          "Train",
          "Slows"
        ],
        "frames": [
          [
            1,
            4,
            0
          ],
          [
            1,
            2,
            4
          ],
          [
            0,
            2,
            2
          ]
        ],
        "captions": [
          "The base state predicts “train” from the old prefix.",
          "Supply observed “train” to the extra module and request “slows.”",
          "The two targets supply supervision at different depths."
        ],
        "note": "The invented three words display the distinct conditions for the two losses."
      }
    },
    {
      "heading": "Fit small values without letting one outlier set the scale",
      "text": "With an invented grid spacing of 10, small numbers 0.2 and 0.4 round to zero. A much larger value 100 fits that grid. A separate group with spacing 0.1 keeps both small values while the large number retains a coarse scale.",
      "page": 16,
      "ref": "§3.3.2 · Fine-grained quantization",
      "after": "The example illustrates why formats can use multiple scales at once. The report uses tile and block scales and keeps some work in higher precision. FP8’s actual levels are not the uniform grid in the drawing.",
      "figure": {
        "label": "Toy rounding scales",
        "kind": "tokens",
        "names": [
          "0.2",
          "0.4",
          "100"
        ],
        "frames": [
          [
            1,
            1,
            4
          ],
          [
            3,
            3,
            2
          ],
          [
            2,
            2,
            2
          ]
        ],
        "captions": [
          "One coarse scale keeps the large value visible.",
          "The small values can suffer coarse rounding in the same group.",
          "Separate scales preserve both small and large values in the toy case."
        ],
        "note": "The toy values illustrate rounding loss under different groupings."
      }
    },
    {
      "heading": "Cover communication with a different chunk’s work",
      "text": "If a chunk uses four units of computation and three of transfer in sequence, the two tasks span seven units. Overlapping two units leaves five. With full overlap of the shorter transfer under other ready work, a steady-state example could span four.",
      "page": 13,
      "ref": "§3.2.1 · Figures 4–5",
      "after": "The lower bound requires other chunks that are ready to run and capacity to do both operations together. Dependencies and competing device work can give a larger realized time.",
      "figure": {
        "label": "Toy overlap scenarios",
        "kind": "bars",
        "names": [
          "Compute",
          "Transfer",
          "Wall time"
        ],
        "frames": [
          [
            4,
            3,
            7
          ],
          [
            4,
            3,
            5
          ],
          [
            4,
            3,
            4
          ]
        ],
        "captions": [
          "Serial phases add to 7 units.",
          "Two units of overlap leave 5.",
          "Fully covering the transfer leaves the 4-unit compute interval."
        ],
        "note": "The durations illustrate partial and ideal overlap. They are not timing measurements from DualPipe."
      }
    },
    {
      "heading": "Check the extra-loss effect at two model sizes",
      "text": "On small-scale GSM8K, adding MTP raises 25.4 to 31.4, and at the larger scale it moves 72.3 to 74.0. HumanEval moves from 20.7 to 26.8 and 44.5 to 53.7 across the two scales. Five-shot MMLU grows from 50.0 to 53.3 at the smaller scale and decreases from 67.5 to 66.6 at the larger scale.",
      "page": 26,
      "ref": "§4.5.1 · Table 4",
      "after": "The extra loss is useful in several cells without producing a uniform gain. Both benchmark variants remove the extra module at inference in this ablation, helping isolate a training effect.",
      "figure": {
        "label": "Reported ablation pairs",
        "kind": "bars",
        "names": [
          "Base small",
          "MTP small",
          "Base large",
          "MTP large"
        ],
        "frames": [
          [
            25.4,
            31.4,
            72.3,
            74.0
          ],
          [
            20.7,
            26.8,
            44.5,
            53.7
          ],
          [
            50,
            53.3,
            67.5,
            66.6
          ]
        ],
        "captions": [
          "GSM8K improves at both sizes, with a larger change at the smaller scale.",
          "HumanEval gains 6.1 and 9.2 points respectively.",
          "Five-shot MMLU goes from 50.0 to 53.3 and from 67.5 to 66.6."
        ],
        "note": "The frames show Table 4 scores in matched no-MTP and MTP pairs at each model scale."
      }
    }
  ]
}
