export default {
  "reading": {
    "title": "Llama Nuts and Bolts · RoPE illustrated method guide",
    "url": "https://adalkiran.github.io/llama-nuts-and-bolts/10-ROPE-ROTARY-POSITIONAL-EMBEDDINGS/",
    "lesson": "Compare the frequency diagrams at positions 300 and 301. Our two-plane exercise shows why components with different rotation rates can disagree about whether a displacement looks familiar."
  },
  "sections": [
    {
      "heading": "Use two clocks to tell a short gap from a long one",
      "text": "Let two four-entry vectors each have coordinates [1,0,1,0]. RoPE treats them as two independent arrows. Give the first plane a turn of 90 degrees per position and the second a turn of 30 degrees. When the gap is four positions, the first arrow makes a full circle and points right again. On the second plane the arrow still points 120 degrees away. Add the two dot-product contributions to see why the query can distinguish four steps from zero.\n\nAt zero displacement both unit contributions equal one, giving two. At four steps they give one plus cosine 120 degrees, or one minus one half. That total of 0.5 distinguishes two situations the fast plane alone confuses.",
      "page": 5,
      "ref": "§3.2.2 · Equation 15 and Figure 1",
      "figure": {
        "label": "Gap between words",
        "alt": "The two independently rotating arrows contribute differently to a summed dot product.",
        "note": "Invented rotation rates, chosen to make the return of the first phase visible.",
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
      "after": "Many frequencies can contribute useful distance information without turning the attention score into a simple monotonic distance function. Figure 2 analyzes a bound summed across planes, a different quantity from a particular token pair’s score."
    },
    {
      "heading": "Compute a rotated four-entry vector without a large matrix",
      "text": "Figure 1 depicts a rotation acting on each pair separately. At 90 degrees, the rule is [x,y] → [−y,x]. For a toy query with entries [2,1,3,0], let the first pair rotate 90 degrees and the second 30 degrees. The first outcome is [−1,2]. The second is approximately [2.60,1.50], from multiplying its original x coordinate by cosine and sine.\n\nRotation mixes the two coordinates without changing the arrow’s length. A 90-degree counterclockwise turn moves the original x contribution into y and moves the original y contribution into negative x.",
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
          "Begin with two pairs cut from the original four-entry query.",
          "Rotate the first pair by 90 degrees. Its squared length is still 5.",
          "Rotate the second pair by 30 degrees. The squared length of the full vector remains 14 before rounding."
        ],
        "note": "Two toy angles and two coordinate pairs. Values printed to two significant decimals where necessary."
      },
      "after": "An implementation can apply precomputed sine and cosine values pairwise. It avoids constructing an entire dense rotation matrix and still preserves each pair’s length."
    },
    {
      "heading": "Shift an entire phrase without changing an offset",
      "text": "The identity works even when the two content vectors already point in different directions. Begin with the query content at 0 degrees and the key content at 60 degrees. A toy rate of 30 degrees per position puts their directions at 30 and 150 degrees for positions 1 and 3. If both positions move forward by two, the directions become 90 and 210 degrees. Their gap is still 120.\n\nThe initial 60-degree content gap still contributes after repositioning. Add 30 degrees per position for the query and key separately, then subtract their two resulting directions to recover 120.",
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
          "Positions 1 and 3 give a gap of 120 degrees including their content directions.",
          "Shifting both positions by one adds 30 degrees to each direction.",
          "Shifting again changes both absolute angles while preserving the same dot product."
        ],
        "note": "Toy degrees. The content angles and two-position offset stay fixed across frames."
      },
      "after": "The content contribution remains part of the comparison. Relative position controls how much extra rotation sits between the two arrows."
    },
    {
      "heading": "Read the long-context training schedule as a changing experiment",
      "text": "The Chinese RoFormer alternates maximum sequence lengths rather than extending them in one uninterrupted progression. For the first three stages in Table 4, it moves from 512 to 1,536, then back to 256. Their training steps are 200,000, 12,500 and 120,000. The later stages move through 128, 1,536 and 512. Samples, batch settings and stage lengths need to be considered when comparing the reported training accuracy across stages.\n\nTraining steps count how often the model updates its weights. A phase can use a larger maximum input but fewer updates. Read those settings together before comparing accuracies across the six stages.",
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
          "After training with a 512 cutoff, the model practices at 1,536.",
          "The third and fourth stages temporarily use shorter cutoffs to reduce cost.",
          "The last two stages return to longer inputs and then 512."
        ],
        "note": "Maximum input length in tokens for each phase in Table 4."
      },
      "after": "More position capacity is not the only setting being changed. On the legal-case task, the 512 and 1,024 test cutoffs also change how much document evidence the model can see."
    },
    {
      "heading": "Trace what the translation comparison actually holds fixed",
      "text": "The English–German experiment trains both the replicated Transformer and RoFormer using the same evaluation style, then averages the last five checkpoints and decodes with beam size four. BLEU aggregates overlap against reference translations. Under the shared setup, the baseline scores 27.3 and RoFormer scores 27.5. The difference is 0.2 BLEU, a measured improvement rather than a change in decoding method.\n\nKeeping the beam size fixed means each system searches over the same number of surviving partial translations at each step. That helps focus this comparison on the architecture under the reported training and decoding setup.",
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
          "Train both models on the same translation task and joint vocabulary.",
          "Average the final five checkpoints for each model and use the same beam size.",
          "The test scores are 27.3 BLEU for the baseline and 27.5 for RoFormer."
        ],
        "note": "Reported evaluation settings and test scores in Section 4.1."
      },
      "after": "Matching the main settings makes this a direct comparison for that translation setup. It leaves the separate questions of long-context extrapolation and robustness to larger architecture changes open."
    }
  ]
};
