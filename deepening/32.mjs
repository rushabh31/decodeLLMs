export default {
  "reading": {
    "title": "Ring Attention Explained · Coconut Mode",
    "url": "https://coconut-mode.com/posts/ring-attention/",
    "lesson": "Follow one colored K/V block as it moves across the GPU ring in the overlap animation. Our drawing keeps the query blocks still and shows which key group each device can process in every round."
  },
  "sections": [
    {
      "heading": "Track three source blocks through the ring",
      "text": "Start each query block with its local source. Move A to B, B to C and C to A. Desk A now processes the C block while still holding A’s original queries. The last source it receives is B.",
      "page": 4,
      "ref": "§3 · Figure 2",
      "figure": {
        "label": "Ring round",
        "alt": "The visible source labels rotate around three devices while the query owners remain at fixed positions.",
        "note": "The toy ring has one block per device and an unchanging direction of travel.",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 266,
        draw(v,{text,tag,flow,path}){
          const owners=['A','B','C'],inks=['#235cb4','#6141c8','#00796e'],fills=['#dceaff','#e6ddff','#c8f2e6'];
          let art=text(320,30,'Queries stay · Keys and values rotate',24);
          for(let i=0;i<3;i++){
            const x=111+209*i,j=(i+4-v)%3;
            art+=tag(x,83,'Query '+owners[i],'#f2eef7','#292540',164,44,22)+tag(x,147,'Source '+owners[j],fills[j],inks[j],164,44,22);
            if(i<2)art+=flow(x+86,192,x+123,192,inks[j],3);
          }
          return art+path('M529 182 v35 H111 v-35','#a99bc9',2)+text(320,251,'Round '+v+' of 3',24);
        },
        readout(v){return ['A reads A, B reads B, and C reads C.','A reads C, B reads A, and C reads B.','A reads B, B reads C, and C reads A. Every query owner has now visited all sources.'][v-1];}
      },
      "after": "Count the local computation as the first round. After two transfers the device has attended to A, C and B once each, with its normalization totals kept locally throughout."
    },
    {
      "heading": "Merge weighted evidence after a block arrives out of order",
      "text": "C arrives with mass 1 and value 10, so its current output alone would be 10. A later contributes mass 2 and value 4. Add to get numerator 18 and mass 3. A third contribution of mass 1 and value 6 moves the numerator to 24 and the mass to 4.",
      "page": 6,
      "ref": "§3 · Algorithm 1",
      "figure": {
        "label": "Inspect accumulated evidence",
        "kind": "bars",
        "names": [
          "Weighted sum",
          "Total mass",
          "Output"
        ],
        "frames": [
          [
            10,
            1,
            10
          ],
          [
            18,
            3,
            6
          ],
          [
            24,
            4,
            6
          ]
        ],
        "captions": [
          "C contributes numerator 10 and mass 1.",
          "Add A for numerator 18 and mass 3, giving 6.",
          "A final numerator 6 over mass 1 keeps the combined output at 6."
        ],
        "note": "The scores and values are invented and already expressed on one exponential scale."
      },
      "after": "Processing the sources in another order gives the same exact arithmetic result. The masses establish how strongly each value contributes, regardless of which source happened to arrive first."
    },
    {
      "heading": "Estimate how a link affects the minimum block size",
      "text": "Measure a toy accelerator at 240 billion operations per second. Links at 4, 2 and 1 billion bytes per second lead to threshold blocks of 60, 120 and 240 tokens under the simple intensity ratio.",
      "page": 5,
      "ref": "§3 · Table 2 and overlap bound",
      "figure": {
        "label": "Change the link bandwidth",
        "kind": "trace",
        "names": [
          "4 GB/s",
          "2 GB/s",
          "1 GB/s"
        ],
        "frames": [
          [
            60,
            null,
            null
          ],
          [
            60,
            120,
            null
          ],
          [
            60,
            120,
            240
          ]
        ],
        "captions": [
          "A 4 GB/s link gives a threshold near 60 tokens.",
          "At 2 GB/s the estimate is 120.",
          "At 1 GB/s the estimate grows to 240."
        ],
        "note": "All input rates are invented. The trace shows modeled thresholds in tokens."
      },
      "after": "Increasing block size brings more arithmetic per byte but also increases working memory. The threshold estimates when transfer can be covered during one round. It is not a requirement for running at all."
    },
    {
      "heading": "Distinguish activation savings from parameter sharing",
      "text": "If every shard holds activations for 64,000 positions, one shard covers 64K and four cover 256K. Eight reach 512K in the idealized construction. Each shard still needs access to local computation using the model weights and the blocks that circulate.",
      "page": 7,
      "ref": "§5.1 · Table 3",
      "figure": {
        "label": "Scale sequence ownership",
        "kind": "bars",
        "names": [
          "Per device",
          "System total"
        ],
        "frames": [
          [
            64,
            64
          ],
          [
            64,
            256
          ],
          [
            64,
            512
          ]
        ],
        "captions": [
          "One shard covers 64K positions.",
          "Four at the same local length cover 256K.",
          "Eight cover 512K with local length still fixed."
        ],
        "note": "The graph uses thousands of positions under an idealized fixed per-device capacity."
      },
      "after": "Position sharding keeps one segment’s activations per device. Parameter and optimizer sharding spread other parts of the model and can be combined with it."
    },
    {
      "heading": "Ask what the long-context retrieval result proves",
      "text": "The paper fine-tunes a LLaMA-13B on 32 A100s, capping training context at 512K tokens within its budget. Its line retrieval asks for an inserted number from a long input. Recovering the number scores one type of long-distance use.",
      "page": 9,
      "ref": "§5.4 · Figure 3",
      "figure": {
        "label": "Follow a lookup evaluation",
        "kind": "tokens",
        "names": [
          "Long input",
          "Hidden ID",
          "Question",
          "Exact ID"
        ],
        "frames": [
          [
            2,
            4,
            0,
            0
          ],
          [
            2,
            4,
            2,
            0
          ],
          [
            2,
            4,
            2,
            2
          ]
        ],
        "captions": [
          "Plant a numbered line in the source text.",
          "Add other positions the model has to read past.",
          "Ask for the planted number and check the exact return."
        ],
        "note": "The token markers stand in for a retrieval test. The paper supplies the measured long-context results."
      },
      "after": "To evaluate synthesis, hold context length constant and ask for an answer that needs two distant facts. This moves beyond the test of whether a specific line can be returned."
    }
  ]
};
