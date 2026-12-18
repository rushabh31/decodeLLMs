export default {
  "reading": {
    "title": "FlashAttention-2 · Princeton NLP illustrated explanation",
    "url": "https://princeton-nlp.github.io/flash-atttention-2/",
    "lesson": "Compare the arrows for splitting keys and splitting queries inside a block. Our diagram follows which backward gradient still has to meet across workers."
  },
  "sections": [
    {
      "heading": "Watch two column workers write one query gradient",
      "text": "FlashAttention-2 parallelizes backward work across key/value columns. Each worker owns its own keys and values, but both can contribute to the derivative of a shared query row. Suppose column A contributes +0.30 and column B contributes −0.10 to one component. The query gradient should receive both contributions regardless of which worker finishes first. An **atomic add** guarantees that concurrent writers update the same total without silently losing one of the adds.\n\nWithout a safe addition, both workers could read an old value of zero, compute their updates and write back in a race, losing one result. An atomic add updates the shared value as one indivisible operation.",
      "page": 8,
      "ref": "§3.2 · Figure 2",
      "figure": {
        "label": "Gradient writes arrived",
        "alt": "Column workers contribute to the same query component while separate key/value gradients remain local.",
        "note": "Invented gradient components. Each column worker can directly retain its own key and value gradients.",
        "min": 0,
        "max": 2,
        "step": 1,
        "value": 1,
        "h": 260,
        draw(v,{text,tag,flow,rect}){
          let art=text(320,31,'Two columns share one query row',24);
          for(const [i,[label,local,n]] of [['Column A','A keys/values','+0.30'],['Column B','B keys/values','−0.10']].entries()){
            const x=156+328*i,on=v>i;
            art+=tag(x,88,label,on?'#dceaff':'#f2edf7',on?'#235cb4':'#686982',253,43,23)+text(x,131,local,21);
            if(on)art+=flow(x,145,320,191,i?'#ba3863':'#00796e',4)+text(i?465:175,181,n,22,i?'#ba3863':'#00796e');
          }
          const q=[0,.3,.2][v];
          return art+tag(320,223,'Query gradient '+q.toFixed(2),'#e6ddff','#6141c8',295,48,23);
        },
        readout(v){return ['The query-gradient component starts at zero.','Column A adds +0.30. It can finish its local key/value gradients independently.','Column B adds −0.10 to the same query, producing +0.20.'][v];}
      },
      "after": "In forward, query-row blocks own independent outputs. In backward, choosing column ownership simplifies accumulation for keys and values, and the atomic updates handle the remaining overlap on queries."
    },
    {
      "heading": "Keep log-sum-exp as one number per row",
      "text": "The first FlashAttention stores a row maximum and a scaled denominator. The second algorithm saves their compact combination, called **log-sum-exp**. Write ln 2 for the score whose exponential equals 2, and ln 3 for the score whose exponential equals 3. For these toy scores, the row maximum is ln 3 and the scaled sum is five thirds. Add ln 3 to ln(5/3) to get ln 5. Subtract ln 5 from each score before exponentiating and the probabilities are exactly 2/5 and 3/5.\n\nLogarithms turn multiplication into addition. Here the scaled sum five thirds has already been divided by the largest weight three, so adding its log to ln 3 recovers the log of the full denominator five.",
      "page": 7,
      "ref": "§3.1.2 · Algorithm 2",
      "figure": {
        "label": "Rebuild the row probabilities",
        "kind": "bars",
        "names": [
          "Key 1",
          "Key 2"
        ],
        "frames": [
          [
            2,
            3
          ],
          [
            0.667,
            1
          ],
          [
            0.4,
            0.6
          ]
        ],
        "captions": [
          "The unnormalized weights are 2 and 3 before adjusting the scale.",
          "Dividing by the largest weight produces 0.667 and 1 on a stable scale.",
          "Subtracting the saved log normalizer before exponentiating gives 0.4 and 0.6."
        ],
        "note": "Toy values with rounding at display. The frames use different weight scales."
      },
      "after": "One saved statistic per row supplies the denominator during backward reconstruction. It is a storage and arithmetic change, not an approximation to the output."
    },
    {
      "heading": "Expose parallel work when batch and head counts are small",
      "text": "The first implementation schedules work separately for each batch example and attention head. A toy batch of one with eight heads gives just eight thread blocks. Now split the query sequence into two row tiles, then four. Each tile can finish the attention output for its own query rows independently, supplying 16 or 32 blocks without changing the model’s heads.\n\nThis count shows how many tasks are available for execution. Whether the device can run them all simultaneously depends on the resources that each block requires. Very small tiles can also do more repeated reads.",
      "page": 8,
      "ref": "§3.2 · Forward parallelism",
      "figure": {
        "label": "Choose row tiles per head",
        "kind": "bars",
        "names": [
          "Workers",
          "Heads"
        ],
        "frames": [
          [
            8,
            8
          ],
          [
            16,
            8
          ],
          [
            32,
            8
          ]
        ],
        "captions": [
          "One tile per head creates eight independent blocks.",
          "Two tiles per head let sixteen blocks finish outputs independently.",
          "Four tiles per head yield thirty-two blocks while the head count stays at eight."
        ],
        "note": "Toy scheduling counts. Actual throughput is limited by hardware resources, tile sizes and the work per block."
      },
      "after": "A long sequence can force a small batch, making batch-only parallelism less useful. More row tiles help occupancy until memory capacity, scheduling overhead or arithmetic throughput becomes limiting."
    },
    {
      "heading": "Skip the causal tile that cannot see any legal key",
      "text": "For a six-token decoder, divide queries and keys into three blocks of two. The first query block can never read positions 3–6, so the two right-hand tiles are entirely forbidden. The first diagonal tile needs to remove only the upper-right entry because position 1 cannot read position 2. An earlier tile beneath the diagonal is completely allowed. A kernel can dispatch those situations differently.\n\nFollow one query in the diagonal block. The earlier of its two positions has only one usable key in that block, and the later one has two. Thus a diagonal tile contributes three allowed comparisons.",
      "page": 6,
      "ref": "§3.1.1 · Causal masking",
      "figure": {
        "label": "Inspect query blocks",
        "kind": "grid",
        "names": [
          "K 1–2",
          "K 3–4",
          "K 5–6"
        ],
        "frames": [
          [
            [
              3,
              0,
              0
            ],
            [
              null,
              null,
              null
            ],
            [
              null,
              null,
              null
            ]
          ],
          [
            [
              3,
              0,
              0
            ],
            [
              4,
              3,
              0
            ],
            [
              null,
              null,
              null
            ]
          ],
          [
            [
              3,
              0,
              0
            ],
            [
              4,
              3,
              0
            ],
            [
              4,
              4,
              3
            ]
          ]
        ],
        "captions": [
          "The first two queries admit three pairs in their diagonal tile.",
          "The second block admits every earlier pair and three pairs in its own tile.",
          "The last block completes the triangular grid. Entire tiles of zeros can be skipped."
        ],
        "note": "Counts of permitted pairs per two-by-two tile in the toy example.",
        "rows": [
          "Q 1–2",
          "Q 3–4",
          "Q 5–6"
        ]
      },
      "after": "Dense causal attention still has a quadratic number of allowed pairs. Dropping entire forbidden tiles saves arithmetic while keeping the exact causal softmax."
    },
    {
      "heading": "See why a faster kernel helps more at 8k",
      "text": "Table 1 reports training throughput for 2.7B GPT-style models at two context lengths. At 2k, FlashAttention-2 raises 189 TFLOPs/s per GPU to 205, a gain of about 8%. At 8k, it raises 175 to 225, a gain of about 29%. Use the shared units to compare the attention-heavy long case against the shorter run.\n\nThe reported ratios divide new throughput by the baseline for the same row. Comparing the 2k score directly with the 8k score would also change the amount of sequence work per sample.",
      "page": 12,
      "ref": "§4 · Table 1",
      "figure": {
        "label": "Compare training setups",
        "kind": "bars",
        "names": [
          "No Flash",
          "Flash 1",
          "Flash 2"
        ],
        "frames": [
          [
            149,
            189,
            205
          ],
          [
            80,
            175,
            225
          ],
          [
            72,
            170,
            220
          ]
        ],
        "captions": [
          "The 2.7B 2k row shows a modest gain over FlashAttention-1.",
          "The 2.7B 8k row gains fifty TFLOPs per second per GPU.",
          "The 1.3B 8k run shows a similar fifty-unit gap on these tests."
        ],
        "note": "Reported per-GPU TFLOPs/s on eight A100s. Model size and context are named separately in the captions."
      },
      "after": "Kernel throughput and end-to-end training throughput measure different amounts of work. The table gives model throughput, including layers that do not use attention."
    }
  ]
};
