export default {
  "reading": {
    "title": "A Deep Dive into FlashAttention · Tiling and Online Softmax",
    "url": "https://mseyfi.github.io/posts/LLM/FlashAttention.html",
    "lesson": "Follow the separate blue query and red key/value tile paths. Our worked backward pass opens one recreated probability and follows the gradient back through it."
  },
  "sections": [
    {
      "heading": "Recreate a probability after throwing its tile away",
      "text": "Think of one query comparing two toy keys with values 2 and 6. Their scores are 0 and ln 3, the score whose exponential equals 3. That gives unnormalized weights of 1 and 3. The forward pass needs weights 0.25 and 0.75, so the result is 5.\n\nIn training the backward pass receives an upstream gradient, which tells it how much output changes matter. Set that incoming gradient to 1. The derivative sent directly to each scalar value equals its saved-or-rebuilt weight. Choose what to inspect before and after the kernel discards the tile.\n\nWith both value vectors scalar here, you can check a value derivative by adding one to just that value. The attention output rises by that value’s probability. The derivative follows directly from the weighted sum.",
      "page": 21,
      "ref": "Appendix B · Algorithm 4",
      "figure": {
        "label": "Inspect stored state",
        "alt": "A two-key score tile appears in forward, disappears from saved state, and reappears as reconstructed gradient weights.",
        "note": "Toy scalar values. The original algorithm retains the running maximum and normalization sum per query.",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 266,
        draw(v,{text,rect,tag,flow}){
          const frames=[['Score 0','Score ln 3'],['Max ln 3','Sum 4/3'],['Weight 0.25','Weight 0.75']];
          let art=text(320,30,['Compute the tile','Keep row statistics','Recover the tile'][v-1],25);
          for(const [index,name] of frames[v-1].entries()){
            const x=155+330*index;
            art+=tag(x,88,name,v===2?'#f5dbea':'#dceaff',v===2?'#a92b64':'#235cb4',270,48,24);
            if(v!==2){
              const ink=index?'#00796e':'#6141c8';
              art+=rect(x-105,171,210,22,'#eeeaf6',5)+rect(x-105,171,index?157.5:52.5,22,ink,5);
              art+=v===1?flow(x,118,320,160,ink):flow(320,217,x,197,ink);
            }
          }
          return art+text(320,238,['The value mixture comes to 5','The probability tile has been dropped','dValue weights · 0.25 and 0.75'][v-1],23);
        },
        readout(v){return ['Forward computes 0.25 × 2 + 0.75 × 6 = 5.','Save max ln 3 and scaled sum 4/3. These replace the stored probability tile.','Rebuild each weight on that scale and pass it to the matching value as its gradient.'][v-1];}
      },
      "after": "The tile can be reconstructed from the input scores and the saved statistics. Carrying a short row summary between forward and backward instead of every probability is what makes this memory saving possible."
    },
    {
      "heading": "Work out why the two score gradients cancel",
      "text": "Using the same two-key row, imagine tweaking only the first score. Increasing it gives the value 2 a bigger share at the expense of value 6, so the output falls. The formula for a unit upstream gradient is the key’s probability times its value minus the full output. In the toy row, the two score gradients are 0.25 × (2 − 5) = −0.75 and 0.75 × (6 − 5) = +0.75.\n\nThese are derivatives with respect to scores, which change the allocation of weight. They differ from the value derivatives in the previous figure because increasing a score also reduces the other value’s share.",
      "page": 21,
      "ref": "Appendix B · Algorithm 4",
      "figure": {
        "label": "Trace the score derivatives",
        "kind": "trace",
        "names": [
          "Key 1",
          "Key 2",
          "Their sum"
        ],
        "frames": [
          [
            -0.75,
            null,
            null
          ],
          [
            -0.75,
            0.75,
            null
          ],
          [
            -0.75,
            0.75,
            0
          ]
        ],
        "captions": [
          "Giving the smaller value more mass drives the output down.",
          "The second key’s score derivative is positive and equal in magnitude.",
          "Moving both scores equally would only add a common offset, so their derivatives sum to zero."
        ],
        "note": "Invented two-key attention row. The derivative values are signed."
      },
      "after": "The same output and row-dependent scalar can support a whole tile of gradient work. No separate saved probability matrix is necessary to apply this identity."
    },
    {
      "heading": "Count intermediate traffic before counting arithmetic",
      "text": "Imagine 4,096 sequence positions and one attention head. A single square grid contains 16,777,216 entries. At two bytes per entry that is 32 MiB. A baseline that writes and reads both the score and probability grids transfers 128 MiB for those four operations alone. FlashAttention avoids materializing the grids, though it still loads the queries, keys and values and writes output.\n\nA mebibyte is 1,048,576 bytes. The two full intermediates in the toy calculation are equally large. The diagram counts reads as well as writes because moving a temporary out and back uses bandwidth twice.",
      "page": 6,
      "ref": "§3.2 · Theorem 2 and Figure 2",
      "figure": {
        "label": "Count the two temporary grids",
        "kind": "bars",
        "names": [
          "Score grid",
          "Prob. grid"
        ],
        "frames": [
          [
            64,
            0
          ],
          [
            64,
            64
          ],
          [
            0,
            0
          ]
        ],
        "captions": [
          "Writing and reading the score grid transfers 64 MiB in this example.",
          "Writing and reading the probabilities doubles the temporary-grid traffic to 128 MiB.",
          "The tiled method never sends those full intermediate grids through the same memory path."
        ],
        "note": "Toy subtotal in MiB for two temporary matrices. It excludes every other memory read and write."
      },
      "after": "Dense attention still calculates all eligible score pairs. This ledger explains why doing some arithmetic again may save elapsed time when the bottleneck is memory movement."
    },
    {
      "heading": "See what a sparse mask gives up",
      "text": "The paper separately tests a block-sparse variant. Suppose a row has three eligible two-key tiles under ordinary dense attention. Restricting it to two tiles skips one third of its six pair calculations. The missing tile contributes no mass and the four remaining keys are normalized against each other. The final mixture may therefore differ from that of dense attention, even though every retained computation is exact.\n\nThe real mask operates on blocks of keys and queries, so one omission can affect many output rows at once. The example isolates one row so you can see how the remaining denominator has to change.",
      "page": 6,
      "ref": "§3.3 · Block-sparse FlashAttention and Figure 2",
      "figure": {
        "label": "Change which tiles survive",
        "kind": "tiles",
        "names": [
          "Near tile",
          "Middle tile",
          "Far tile"
        ],
        "frames": [
          [
            2,
            2,
            2
          ],
          [
            2,
            2,
            0
          ],
          [
            2,
            0,
            0
          ]
        ],
        "captions": [
          "Dense attention processes all six eligible pairs.",
          "A mask clears the two keys in the far tile.",
          "A stricter mask leaves only the two nearest keys for the same query."
        ],
        "note": "Toy layout. The lit tiles show eligible pairs rather than their attention weights."
      },
      "after": "Choose a sparse pattern only if losing its direct links is appropriate for the task. Merely streaming dense tiles reduces memory traffic without making that modeling decision."
    },
    {
      "heading": "Read which speedup uses which baseline",
      "text": "The paper reports different speedups for the same method because the benchmark boundaries differ. The BERT-large training test times an end-to-end run to a target masked-word accuracy. Its 20.0 and 17.4 minute means give about 1.15×. The long-range Arena speed comparison reports 2.4× for FlashAttention versus standard attention. These numbers measure different workloads rather than contradicting each other.\n\nIf attention is only a small fraction of the total workload, making it faster cannot speed up the other layers. Look for which parts of the system are inside the stopwatch before applying a reported ratio to another model.",
      "page": 7,
      "ref": "§4.1 · Table 1 and Long-Range Arena discussion",
      "figure": {
        "label": "Follow the scope of a speed claim",
        "kind": "trace",
        "names": [
          "BERT run",
          "Arena run",
          "Sparse Arena"
        ],
        "frames": [
          [
            1.15,
            null,
            null
          ],
          [
            1.15,
            2.4,
            null
          ],
          [
            1.15,
            2.4,
            2.8
          ]
        ],
        "captions": [
          "Training BERT-large to the same target took 20.0 versus 17.4 minutes.",
          "The Long-Range Arena table reports 2.4 times the standard attention speed.",
          "Its block-sparse variant reports 2.8 times the speed with a changed attention pattern."
        ],
        "note": "Speed ratios from the paper’s tests. BERT’s ratio is calculated from the reported means."
      },
      "after": "The 2.8× sparse result includes allowed-pair changes, while the dense version keeps the same attention function. A hardware timing result always needs its workload and comparator."
    }
  ]
};
