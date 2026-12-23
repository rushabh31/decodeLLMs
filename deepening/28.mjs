export default {
  "reading": {
    "title": "FlashAttention-2 · Princeton NLP illustrated explanation",
    "url": "https://princeton-nlp.github.io/flash-atttention-2/",
    "lesson": "Compare the arrows for splitting keys and splitting queries inside a block. Our diagram follows which backward gradient still has to meet across workers."
  },
  "sections": [
    {
      "heading": "Watch two column workers write one query gradient",
      "text": "Two backward workers contribute +0.30 and −0.10 to the same query gradient coordinate. An atomic add makes each contribution reach the total even when both workers finish at nearly the same time. The correct result is +0.20.",
      "page": 8,
      "ref": "§3.2 · Figure 2",
      "figure": {
        "label": "Gradient writes arrived",
        "alt": "Column workers contribute to the same query component while separate key/value gradients remain local.",
        "note": "The two invented scalar gradients stand in for corresponding components of larger tensors.",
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
      "after": "If both workers instead read zero and store independent results, the last writer can overwrite the other’s contribution. The key/value gradients already have separate owners. The atomic operation here is for the shared query gradient."
    },
    {
      "heading": "Keep log-sum-exp as one number per row",
      "text": "For scores ln 2 and ln 3, take maximum ln 3 and scaled sum 2/3 + 1 = 5/3. Add ln 3 + ln(5/3) to get the log-sum-exp ln 5. Subtract that one quantity from each score before exponentiating to recover 0.4 and 0.6.",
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
          "The original exponentiated scores are 2 and 3.",
          "The two weights are scaled relative to maximum ln 3.",
          "Normalizing by the full weight 5 gives 0.4 and 0.6."
        ],
        "note": "The invented pair illustrates the saved row log-sum-exp used to rebuild probabilities."
      },
      "after": "Saving one log denominator suffices for reconstructing each row’s softmax in backward. The first step’s scaling keeps numerical values near a stable reference."
    },
    {
      "heading": "Expose parallel work when batch and head counts are small",
      "text": "One example and eight heads give eight scheduled blocks in the original split. Two query row tiles per head give 16 independent pieces of work. With four row tiles there are 32 while the heads stay at eight.",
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
          "One block per head gives eight tasks.",
          "Two row tiles per head give 16.",
          "Four row tiles per head give 32."
        ],
        "note": "The counts are invented block and head counts rather than GPU occupancy measurements."
      },
      "after": "More available work can improve device use when the initial block count is small. Hardware still limits simultaneous blocks and small tiles can repeat some loads."
    },
    {
      "heading": "Skip the causal tile that cannot see any legal key",
      "text": "With three two-token query blocks and matching key blocks, put 3 in each diagonal tile. Its two queries can view one and two keys respectively. A fully allowed lower tile has 2 × 2 = 4 pairs, and a fully forbidden upper tile has zero.",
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
          "The first row block has one diagonal tile with three allowed pairs.",
          "The middle block also reads a fully allowed earlier tile.",
          "The last row block reads two full earlier tiles and its masked diagonal tile."
        ],
        "note": "Each cell counts allowed pairs in a made-up two-by-two tile.",
        "rows": [
          "Q 1–2",
          "Q 3–4",
          "Q 5–6"
        ]
      },
      "after": "A scheduler can skip an entire upper tile. In a diagonal tile, each row’s position determines how many keys survive, so the kernel still needs the causal mask there."
    },
    {
      "heading": "See why a faster kernel helps more at 8k",
      "text": "At 2K, the 2.7B model’s training throughput rises from 189 to 205 going from FlashAttention to FlashAttention-2. At 8K it rises from 175 to 225. The relative changes are about 8% and 29% when comparing the same context within each row.",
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
          "The 2.7B 2K experiment gives 149, 189 and 205 across three kernels.",
          "The 2.7B 8K experiment gives 80, 175 and 225.",
          "The 1.3B 8K experiment gives 72, 170 and 220."
        ],
        "note": "Values are TFLOPs/s per GPU from Table 1 on eight A100s."
      },
      "after": "The final frame shows the 1.3B 8K case, with 170 rising to 220. Kernel-only performance can scale differently from whole-model throughput, which includes layers without attention."
    }
  ]
};
