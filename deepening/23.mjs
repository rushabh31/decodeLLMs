export default {
  "reading": {
    "title": "A Visual Guide to Mixture of Experts · Maarten Grootendorst (method-level)",
    "url": "https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-mixture-of-experts",
    "lesson": "Compare the router and load-balancing drawings, where many tokens may converge on a few experts. Our diagram implements V3’s alternative selection bias and then recomputes weights from the unchanged affinities of the winners."
  },
  "sections": [
    {
      "heading": "Nudge the route while preserving the score used for mixing",
      "text": "Three toy experts have affinities A 0.60, B 0.55 and C 0.50. Select the best two after adding a routing bias to C. At zero it stays out. At plus 0.10 it joins A, and at plus 0.20 it places first. Once selection is done, the model uses original affinities for the mix. With A and C selected, their respective shares are 0.60 divided by 1.10 and 0.50 divided by 1.10.",
      "page": 9,
      "ref": "§2.1.2 · Equation 16",
      "after": "The bias matters for deciding which work runs. It never substitutes for the learned affinity inside the averaging weights, so C’s share stays the same when its bias changes from 0.10 to 0.20.\n\nCompare the last two frames and note where the first-place routing score moves. Expert C can outrank A for selection without having a larger original affinity. The mix still favors A. If you conflated the two scores, that stable percentage would look puzzling.",
      "figure": {
        "label": "Bias added to C",
        "min": 0,
        "max": 20,
        "step": 10,
        "value": 10,
        "h": 237,
        "alt": "The routing score for expert C grows and crosses the other scores. Output share labels depend only on the original scores of the two winners.",
        "note": "A tops any tie in this invented example. V3 updates biases by monitoring batch load and retains a small complementary sequence-wise loss.",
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
      "text": "Read a sequence “the red train slows”. The base hidden representation at “red” predicts “train”. The extra module receives that hidden representation and the observed “train” embedding, combines them with a learned projection, and predicts “slows”. Training can supply the observed token as a condition for the extra loss. That token is still invisible when forecasting “train” itself.",
      "page": 11,
      "ref": "§2.2 · Equations 21–25",
      "after": "One module adds one extra depth in V3. Standard inference may discard this module, while a speculative method can use it to draft tokens for verification.\n\nTreat the known intervening word like a bridge available to the auxiliary target. The original last position cannot cross that bridge when guessing the word on it. This is why giving the module one more target does not show that the base sees future tokens.",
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
          "The base model reads the prefix and predicts the next observed token.",
          "The observed next token is supplied to the auxiliary module, which predicts the following one.",
          "Record separate losses for the two targets and combine them with a weight."
        ],
        "note": "The boxes are schematic sequence pieces rather than the model’s actual tokenization."
      }
    },
    {
      "heading": "Fit small values without letting one outlier set the scale",
      "text": "In a toy number format, choose one spacing for a group and round values to the closest multiple. If the group includes 0.2, 0.4 and 100, spacing 10 preserves 100 but rounds the small numbers to zero. Give the small values their own group with spacing 0.1 and both can survive. V3 uses tile and block scales for low-precision representations and higher precision where needed.",
      "page": 16,
      "ref": "§3.3.2 · Fine-grained quantization",
      "after": "The drawing uses decimal steps to show the effect of choosing separate scales. FP8 has exponents and its rounding grid is not uniform in the same way.\n\nThe toy spacing illustrates a problem with choosing a single scale for a wide range of values. A single large value determines what counts as small enough to round away. Grouping values locally makes it possible for a pair of small values to retain distinct representations.",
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
          "The small values start as two and four tenths.",
          "With a shared coarse spacing, both round to zero while the outlier can survive.",
          "Separate scaling preserves both small values without changing how the large value is represented."
        ],
        "note": "Crossed-out small values round to zero in the coarse toy grid. FP8 does not use these decimal spacings."
      }
    },
    {
      "heading": "Cover communication with a different chunk’s work",
      "text": "When experts live on different nodes, a token’s activations have to reach the selected experts and their outputs travel back. Imagine computation takes four time units and data movement three. If both must run serially, the total is seven. When a ready chunk can compute during another’s transfer, and resources support that overlap, the ideal lower bound becomes four.",
      "page": 13,
      "ref": "§3.2.1 · Figures 4–5",
      "after": "DualPipe arranges forward and backward chunks to create such opportunities in the real pipeline. Overlap can shrink exposed waiting time even when the same number of bytes are sent.\n\nThe transfer bar stays at three in all frames. Overlap reduces how much time it adds to the overall schedule, without reducing the amount of traffic in this example. A busy network and a busy worker can therefore show useful overlap even when neither task became simpler.",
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
          "Serial computation and transfer cost seven time units.",
          "Hiding two transfer units behind compute reduces the total to five.",
          "Hiding all three reduces the critical path to four."
        ],
        "note": "The paper shows a more complex schedule with two directions, several ranks and real synchronization costs."
      }
    },
    {
      "heading": "Check the extra-loss effect at two model sizes",
      "text": "The MTP ablation trains two smaller model scales with and without the auxiliary module and discards that module at inference. For small-scale GSM8K, reported exact match rises from 25.4 to 31.4. At the larger scale it moves from 72.3 to 74.0. The same table shows a small HumanEval change from 20.7 to 26.8 and a larger-scale change from 44.5 to 53.7.",
      "page": 26,
      "ref": "§4.5.1 · Table 4",
      "after": "The comparison holds other architecture and data choices fixed within each size. Gains differ across tasks, and the example does not prove every metric improves when adding the loss.\n\nRead each pair as a matched training comparison at one model size. The small variant’s gain on a test can appear different from the large variant’s gain. That is exactly why reporting both sizes and multiple tasks is more informative than citing one favorable percentage.",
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
          "GSM8K exact match improves in both size comparisons.",
          "HumanEval pass-at-one also improves in both, with a bigger gain for the larger variant.",
          "The larger MMLU result falls from 67.5 to 66.6 despite an increase for the small variant."
        ],
        "note": "The metrics and prompting setups differ by benchmark. Compare the two versions within a task and size."
      }
    }
  ]
}
