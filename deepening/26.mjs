export default {
  "reading": {
    "title": "Sliding Window Attention · illustrated method guide",
    "url": "https://www.abhik.xyz/concepts/attention/sliding-window-attention",
    "lesson": "Switch between causal and symmetric windows and inspect the direct keys. Our Gemma 2 walkthrough keeps the causal setting and follows one distant clue through an intervening layer."
  },
  "sections": [
    {
      "heading": "Can a distant holiday notice reach a local layer?",
      "text": "Take six toy token positions. The word “holiday” sits at position 1 and “open” at position 6. A causal local window of three positions lets position 6 read positions 4, 5 and 6 directly. On a global layer, position 5 can read position 1 because that key sits earlier. The next local layer can read the resulting state at position 5, which can carry the distant clue. Follow that path without ever allowing a position to read a future token.\n\nThe selector changes the path an earlier fact can take, not the word order of the announcement. If position five never learned the holiday clue during the global step, later local attention has nothing about the holiday to inherit from it.",
      "page": 2,
      "ref": "§2 · Local sliding window and global attention",
      "figure": {
        "label": "Inspect a layer",
        "alt": "The far holiday clue cannot enter through the first local window, then gains a direct route into a globally updated state and an indirect route to the local query.",
        "note": "Toy six-position decoder with a three-position local window. Gemma 2 uses 4,096 and 8,192 for its local and global spans.",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 264,
        draw(v,{text,tag,rect,flow}){
          const active=v===2?[0,1,2,3,4]:[3,4,5],names=['Holiday','hours','may','vary','we','open'],qx=v===2?467:566;
          let art=text(320,29,['Local attention at “open”','Global attention at “we”','Local attention at “open”'][v-1],24);
          for(let i=0;i<6;i++){
            const x=71+99*i,yes=active.includes(i);
            const carriesClue=(v===2&&i===0)||(v===3&&i===4);
            art+=tag(x,87,names[i],carriesClue?'#c8f2e6':yes?'#dbeaff':'#f2eef7',carriesClue?'#00796e':yes?'#235cb4':'#686982',95,44,20);
            if(yes)art+=flow(x,114,qx,169,carriesClue?'#00796e':'#6141c8',carriesClue?4:2);
          }
          art+=tag(qx===566?504:467,198,v===2?'State at “we”':'State at “open”','#e7defa','#6141c8',218,45,23);
          return art+text(320,249,['No direct route from position 1','The holiday clue can enter position 5','Position 5 can now carry the old clue'][v-1],22,'#00796e');
        },
        readout(v){return ['Position 6 reads only positions 4–6. The holiday token has no direct edge.','Global position 5 reads positions 1–5, including the holiday clue.','Position 6 can read the updated position 5, which may carry information from position 1.'][v-1];}
      },
      "after": "The layer’s local key set stays small. Information can move across layers through updated token representations, although a path does not guarantee that the model attends to or retains the holiday detail."
    },
    {
      "heading": "Estimate the effect of shrinking only the local window",
      "text": "The architecture alternates local and global attention. In a large full prefix, reducing the width of the local window can reduce the number of local key positions per query. Global layers still use the original span. Table 10 changes the local span at inference in the 9B model and reports validation perplexities of 1.63, 1.63 and 1.64 for widths 4,096, 2,048 and 1,024.\n\nThe bars measure how many positions can fit inside each layer’s field of view. Perplexity is measured on held-out data. Seeing a large change in key count beside a small score change is the point of the comparison.",
      "page": 5,
      "ref": "§5 · Table 10",
      "figure": {
        "label": "Set local window width",
        "kind": "bars",
        "names": [
          "Local keys",
          "Global keys"
        ],
        "frames": [
          [
            4096,
            8192
          ],
          [
            2048,
            8192
          ],
          [
            1024,
            8192
          ]
        ],
        "captions": [
          "At width 4,096, the paper reports validation perplexity of 1.63.",
          "Halving the local span to 2,048 keeps the reported perplexity at 1.63.",
          "At width 1,024, perplexity is 1.64. Global span is unchanged in all three cases."
        ],
        "note": "The bars show maximum context positions per query in each layer. They do not show timing or the average number of usable keys."
      },
      "after": "Earlier positions in a causal prefix see fewer keys. Narrowing the local window can save work when the kernel avoids those comparisons, and neither the perplexity change nor the count alone gives an end-to-end speedup."
    },
    {
      "heading": "Distinguish a stable test score from a high one",
      "text": "The team compares scores on Massive Multitask Language Understanding, or MMLU, under twelve combinations of prompt formatting and evaluation. Standard deviation measures the typical spread in scores across those settings. Gemma 2 2B reports 2.1 points of spread, Gemma 2 9B reports 0.9 and Gemma 2 27B reports 1.0. If two configurations both average 70 but one varies from 68 to 72 while the other stays near 70, deployment readers learn something important from the spread.\n\nPrompt formatting can vary without changing the underlying question. A score spread across tested formats helps assess whether a headline score depends on using one particularly favorable layout. This is different from changing which examples make up MMLU.",
      "page": 5,
      "ref": "§5 · Table 11",
      "figure": {
        "label": "Reveal another model",
        "kind": "trace",
        "names": [
          "Gemma 2B",
          "Gemma 9B",
          "Gemma 27B"
        ],
        "frames": [
          [
            2.1,
            null,
            null
          ],
          [
            2.1,
            0.9,
            null
          ],
          [
            2.1,
            0.9,
            1
          ]
        ],
        "captions": [
          "The 2B model’s reported formatting spread is 2.1 points.",
          "The 9B model has a smaller spread of 0.9 points.",
          "The 27B model’s spread is 1.0 points, close to the 9B value."
        ],
        "note": "Reported standard deviations from Table 11. Lower means less sensitivity to the tested formatting changes."
      },
      "after": "These differences are variability across formatting choices, not error bars on model rankings. The report evaluates instruction-tuned and base models separately on few-shot MMLU in Table 17."
    },
    {
      "heading": "See how soft-capping changes the relative odds of two answers",
      "text": "A logit difference turns into an odds ratio after softmax. Suppose Gemma’s raw logits for two next tokens are 40 and 30. Their odds ratio before capping is exp(10). With the final layer’s cap of 30, tanh maps the scores to about 26.10 and 22.85. Their order stays the same, but the difference is only about 3.25 and the resulting odds are about 26 to one.\n\nWith the cap of 50 used for attention, the same invented pair retains a larger gap than with the cap of 30 used for final predictions. Apply each cap independently to the raw scores before comparing them.",
      "page": 2,
      "ref": "§2 · Logit soft-capping",
      "figure": {
        "label": "Compare raw and capped scores",
        "kind": "bars",
        "names": [
          "Favored",
          "Alternative"
        ],
        "frames": [
          [
            40,
            30
          ],
          [
            33.20,
            26.85
          ],
          [
            26.10,
            22.85
          ]
        ],
        "captions": [
          "Raw scores 40 and 30 differ by 10, giving odds of about 22,026 to one.",
          "Applying the attention cap of 50 to this pair would leave a difference of 6.35.",
          "The final-layer cap of 30 shrinks the difference to 3.25, about 26 to one in odds."
        ],
        "note": "Invented scores. Each frame applies one of the two reported caps to the same raw logits."
      },
      "after": "The transformation is smooth and monotonic. Its effect on odds gets stronger for large logits, so retaining the same top choice does not mean the whole next-token distribution stayed the same."
    },
    {
      "heading": "Audit whether a chat tune also helps the base task",
      "text": "On the report’s few-shot MMLU comparison, the 2B model moves from 52.2 during pretraining-only evaluation to 56.1 after instruction fine-tuning. The 9B model moves from 71.3 to 72.3, and the 27B model from 75.2 to 76.2. Table 17 also reports larger gains on Mostly Basic Python Problems, a programming benchmark abbreviated MBPP. The authors suggest that an instruction-tuned model may interpret the formatted questions more readily.\n\nThink of a multiple-choice format as part of the skill being tested. A pretrained model may recognize the subject but continue the supplied text in the wrong form. A tuned model that follows the answer format can score better on that very question.",
      "page": 8,
      "ref": "§6.2 · Table 17",
      "figure": {
        "label": "Compare model sizes",
        "kind": "bars",
        "names": [
          "Pretrained",
          "Instruction"
        ],
        "frames": [
          [
            52.2,
            56.1
          ],
          [
            71.3,
            72.3
          ],
          [
            75.2,
            76.2
          ]
        ],
        "captions": [
          "The 2B model gains 3.9 points after instruction fine-tuning.",
          "The 9B model already scores 71.3 and gains another 1.0 point.",
          "The 27B reported score also increases by 1.0 point in this setting."
        ],
        "note": "Few-shot MMLU scores in Table 17. Compare before and after within each model size."
      },
      "after": "The experiment does not separately measure new factual knowledge and improved adherence to the test format. The format sensitivity result is one reason to keep those possible explanations apart."
    }
  ]
};
