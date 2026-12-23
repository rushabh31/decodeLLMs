export default {
  "reading": {
    "title": "A Deep Dive into FlashAttention · Tiling and Online Softmax",
    "url": "https://mseyfi.github.io/posts/LLM/FlashAttention.html",
    "lesson": "Follow the separate blue query and red key/value tile paths. Our worked backward pass opens one recreated probability and follows the gradient back through it."
  },
  "sections": [
    {
      "heading": "Recreate a probability after throwing its tile away",
      "text": "Two keys have toy scores 0 and ln 3 and values 2 and 6. Their unnormalized weights are 1 and 3, giving probabilities 0.25 and 0.75 and a mix of 5. Save enough row statistics, drop the score tile and then regenerate those same probabilities in backward.",
      "page": 21,
      "ref": "Appendix B · Algorithm 4",
      "figure": {
        "label": "Inspect stored state",
        "alt": "A two-key score tile appears in forward, disappears from saved state, and reappears as reconstructed gradient weights.",
        "note": "The two values and scores are constructed to make the saved-or-rebuilt probabilities easy to check.",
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
      "after": "With an upstream gradient of one, increasing the second value by one adds 0.75 to the output. That is its value derivative. The derivative with respect to a score affects both probabilities and appears in the next exercise."
    },
    {
      "heading": "Work out why the two score gradients cancel",
      "text": "For a unit upstream gradient, the score derivative equals weight times (value minus output). The first term is 0.25 × (2 − 5) = −0.75 and the second is 0.75 × (6 − 5) = +0.75.",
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
          "Raising the first score shifts weight toward 2, giving −0.75.",
          "Raising the second score shifts weight toward 6, giving +0.75.",
          "The two gradients cancel for a common score shift."
        ],
        "note": "The output is 5 and the incoming gradient is fixed at one in these toy steps."
      },
      "after": "Add the gradients to get zero. Increasing both scores equally leaves the softmax unchanged, so the net directional derivative for that change must vanish."
    },
    {
      "heading": "Count intermediate traffic before counting arithmetic",
      "text": "A 4,096 × 4,096 grid has 16,777,216 entries. At two bytes each it occupies 32 MiB. Writing and then reading the score matrix moves 64 MiB. Repeating that for probabilities makes 128 MiB of temporary traffic for one head.",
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
          "A write plus a read of the score grid moves 64 MiB.",
          "The probability matrix adds another 64 MiB.",
          "No complete score or probability grid is materialized in the tiled case."
        ],
        "note": "One MiB is 1,048,576 bytes. The numbers track the four toy memory transfers."
      },
      "after": "The tiled kernel still moves queries, keys, values and results. The zero bars in the final frame describe only the two full intermediates that it never materializes."
    },
    {
      "heading": "See what a sparse mask gives up",
      "text": "Give one row three eligible tiles of two keys apiece. A sparse block mask keeping the first two computes four of the six allowed dense pairs. The four kept weights span the entire output after normalization.",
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
          "Dense attention sees six keys.",
          "The first sparse mask drops the last tile, leaving four.",
          "A stricter mask leaves only two."
        ],
        "note": "Each bar counts eligible keys in one tile for an invented row."
      },
      "after": "An omitted block affects both its own contribution and the relative share of the retained keys. Even exact arithmetic over the kept tiles gives the sparse result."
    },
    {
      "heading": "Read which speedup uses which baseline",
      "text": "BERT-large runs to a training accuracy target in reported means of 20.0 and 17.4 minutes, giving 1.15×. The Long Range Arena comparison reaches 2.4× against standard attention and its sparse variant reaches 2.8×. The name of each workload stays with the ratio.",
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
          "BERT-large’s time-to-target ratio is about 1.15×.",
          "The Long Range Arena dense comparison reports 2.4×.",
          "Its block-sparse variant reports 2.8×."
        ],
        "note": "The BERT ratio is calculated from the reported mean times. The Arena ratios are reported directly."
      },
      "after": "A small gain at the complete-model level can coexist with a larger gain in an attention-heavy run. Sparse results also change which pairs the model computes."
    }
  ]
};
