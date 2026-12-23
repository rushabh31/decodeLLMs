export default {
  "reading": {
    "title": "Llama Nuts and Bolts · RoPE illustrated method guide",
    "url": "https://adalkiran.github.io/llama-nuts-and-bolts/10-ROPE-ROTARY-POSITIONAL-EMBEDDINGS/",
    "lesson": "Compare the frequency diagrams at positions 300 and 301. Our two-plane exercise shows why components with different rotation rates can disagree about whether a displacement looks familiar."
  },
  "sections": [
    {
      "heading": "Use two clocks to tell a short gap from a long one",
      "text": "Two four-coordinate vectors [1, 0, 1, 0] make two pairs. Turn one pair 90° per position and the other 30°. At a distance of four the fast pair makes a complete turn, contributing 1. The slow pair turns 120°, contributing −0.5. Their sum is 0.5 rather than the 2 at zero distance.",
      "page": 5,
      "ref": "§3.2.2 · Equation 15 and Figure 1",
      "figure": {
        "label": "Gap between words",
        "alt": "The two independently rotating arrows contribute differently to a summed dot product.",
        "note": "The two frequencies are invented to make wraparound easy to reproduce.",
        "min": 0,
        "max": 4,
        "step": 1,
        "value": 2,
        "h": 275,
        draw(v,{text,arrow,circle,line}){
          let art=text(320,29,'Two planes, one shared token gap',24),score=0;
          for(const [i,degree] of [90,30].entries()){
            const x=160+i*320,a=v*degree*Math.PI/180,dot=Math.cos(a);
            score+=dot;
            art+=text(x,63,degree+'° per position',22)+line(x-97,143,x+97,143,'#ded8ea',2)+line(x,80,x,206,'#ded8ea',2);
            art+=arrow(x,143,x+82,143,'#235cb4',3)+arrow(x,143,x+63*Math.cos(a),143-57*Math.sin(a),'#00796e',4)+circle(x,143,5,'#292540');
            art+=text(x,226,'Contribution '+dot.toFixed(2),23,'#00796e');
          }
          return art+text(320,262,'Combined dot product '+score.toFixed(2),24,'#6141c8');
        },
        readout(v){const a=Math.cos(v*Math.PI/2),b=Math.cos(v*Math.PI/6);return 'Gap '+v+' gives '+a.toFixed(2)+' from the fast plane and '+b.toFixed(2)+' from the slow plane. Their sum is '+(a+b).toFixed(2)+'.';}
      },
      "after": "The earlier key can rotate clockwise relative to the later query. The example uses the angle magnitude for the cosine, which gives the same contribution for either sign. An individual plane repeats before the complete bank of planes does."
    },
    {
      "heading": "Compute a rotated four-entry vector without a large matrix",
      "text": "Rotate [2, 1] by 90° using [x, y] → [−y, x]. The result is [−1, 2]. Rotate the remaining [3, 0] by 30° to get roughly [2.60, 1.50]. Joining the pairs gives the four-coordinate result.",
      "page": 7,
      "ref": "§3.4.2 · Equation 34",
      "figure": {
        "label": "Rotate each pair",
        "kind": "trace",
        "names": [
          "First x",
          "First y",
          "Second x",
          "Second y"
        ],
        "frames": [
          [
            2,
            1,
            3,
            0
          ],
          [
            -1,
            2,
            3,
            0
          ],
          [
            -1,
            2,
            2.6,
            1.5
          ]
        ],
        "captions": [
          "Start with the vector [2, 1, 3, 0].",
          "Rotate the first pair to [−1, 2].",
          "Rotate the second pair to approximately [2.60, 1.50]."
        ],
        "note": "The two independent rotations use invented angles."
      },
      "after": "The first plane preserves squared length 5. The second preserves squared length 9, up to rounding. Neither operation mixes numbers from different planes."
    },
    {
      "heading": "Shift an entire phrase without changing an offset",
      "text": "At toy positions 1 and 3 give two content arrows initial angles 0° and 60°. Their output angles are 30° and 150° because each position contributes 30° per step. Shift both positions twice and they become 90° and 210°. The 120° gap remains.",
      "page": 5,
      "ref": "§3.2.2 · Equation 16",
      "figure": {
        "label": "Shift both token positions",
        "kind": "bars",
        "names": [
          "Query angle",
          "Key angle",
          "Gap"
        ],
        "frames": [
          [
            30,
            150,
            120
          ],
          [
            60,
            180,
            120
          ],
          [
            90,
            210,
            120
          ]
        ],
        "captions": [
          "The arrows end at 30° and 150° for positions 1 and 3.",
          "After a joint shift they end at 60° and 180°.",
          "One more joint shift gives 90° and 210°, with the 120° gap still fixed."
        ],
        "note": "The content angles differ on purpose to show that cancellation does not require identical arrows."
      },
      "after": "Part of that gap comes from content and part from position: 60° + 2 × 30° = 120°. Both terms survive the shared shift."
    },
    {
      "heading": "Read the long-context training schedule as a changing experiment",
      "text": "The Chinese RoFormer schedule starts at length 512 for 200,000 steps, extends to 1,536 for 12,500, then returns to 256 for 120,000. Later stages use 128, 1,536 and 512. The maximum allowed input length and the number of training updates are separate schedule settings.",
      "page": 11,
      "ref": "§4.5.2 · Table 4",
      "figure": {
        "label": "Reveal training lengths",
        "kind": "trace",
        "names": [
          "Stage 1",
          "Stage 2",
          "Stage 3",
          "Stage 4",
          "Stage 5",
          "Stage 6"
        ],
        "frames": [
          [
            512,
            1536,
            null,
            null,
            null,
            null
          ],
          [
            512,
            1536,
            256,
            128,
            null,
            null
          ],
          [
            512,
            1536,
            256,
            128,
            1536,
            512
          ]
        ],
        "captions": [
          "The first two stages use 512 then 1,536 tokens.",
          "The next ones fall to 256 and 128.",
          "The schedule then returns to 1,536 and finishes at 512."
        ],
        "note": "The trace reproduces the maximum lengths in Table 4, in tokens."
      },
      "after": "A later stage can return to a shorter length after exposing the model to longer input. Compare stage quality together with the step count and batching, rather than reading length as an ever-increasing axis."
    },
    {
      "heading": "Trace what the translation comparison actually holds fixed",
      "text": "For English–German translation the experiment averages the last five checkpoints and uses beam width four for both systems. The reproduced Transformer gets 27.3 BLEU and RoFormer 27.5, a gain of 0.2. BLEU measures reference overlap under that evaluation protocol.",
      "page": 9,
      "ref": "§4.1 · Table 1",
      "figure": {
        "label": "Inspect the comparison",
        "kind": "tokens",
        "names": [
          "Same data",
          "5 checks",
          "Beam 4",
          "BLEU"
        ],
        "frames": [
          [
            2,
            0,
            0,
            0
          ],
          [
            2,
            2,
            2,
            0
          ],
          [
            2,
            2,
            2,
            4
          ]
        ],
        "captions": [
          "Begin from the reproduced Transformer setup.",
          "Use the same checkpoint averaging and beam protocol for both systems.",
          "Read the resulting 27.3 and 27.5 BLEU scores."
        ],
        "note": "The snapshots trace the comparison setup rather than representing a numerical BLEU axis."
      },
      "after": "Beam width controls how many partial translations survive at each decoding step. Matching it makes the comparison clearer, while the magnitude remains specific to the reported experiment."
    }
  ]
};
