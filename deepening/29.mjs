export default {
  "reading": {
    "title": "Grouped-Query Attention · Head Sharing and KV Cache",
    "url": "https://www.abhik.xyz/concepts/attention/grouped-query-attention",
    "lesson": "Follow two queries into the same K/V group and inspect their separate score rows. Our example holds the shared values fixed while moving the focus between the two learned queries."
  },
  "sections": [
    {
      "heading": "Can two heads consult the same keys and choose different words?",
      "text": "An editor at a library desk looks for either a day or a place. Two query heads read the same two keys and values. Let the keys point along [1,0] and [0,1] with values 2 and 8. The number ln 3 is the score whose exponential equals 3.\n\nFocus on a head with query [ln 3,0], then a head with [0,ln 3]. The first head gives the first key three quarters of the weight, while the second gives it one quarter. Sharing K/V does not merge those two attention distributions.\n\nA dot product against the first key returns the query’s first coordinate. For the day query, exponentiating ln 3 and zero gives 3 and 1. Dividing by 4 gives the probabilities shown in the diagram.",
      "page": 2,
      "ref": "§2.2 · Figure 2",
      "figure": {
        "label": "Query to inspect",
        "alt": "Two output bars switch as independently chosen queries take different weighted mixtures of the shared values.",
        "note": "Invented two-entry heads. The two scores here are already in scaled units.",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 259,
        draw(v,{text,tag,flow,rect}){
          const [q,p]=[['Day query',.75],['Balanced query',.5],['Place query',.25]][v-1];
          let art=tag(320,34,q,'#e6ddff','#6141c8',256,44,24);
          art+=flow(283,63,155,106,'#235cb4',8*p+2)+flow(357,63,485,106,'#00796e',8*(1-p)+2);
          for(const [x,name,n,ink] of [[155,'Shared value 2',p,'#235cb4'],[485,'Shared value 8',1-p,'#00796e']]){
            art+=tag(x,130,name,'#dceaff',ink,260,44,22)+rect(x-103,166,206,19,'#f2eef7',5)+rect(x-103,166,206*n,19,ink,5)+text(x,211,String(100*n)+'%',23,ink);
          }
          return art+text(320,250,'Head output '+(2*p+8*(1-p)).toFixed(1),24);
        },
        readout(v){const p=[.75,.5,.25][v-1];return 'This query assigns '+(100*p)+'% to value 2 and '+(100*(1-p))+'% to value 8. The output is '+(2*p+8*(1-p)).toFixed(1)+'.';}
      },
      "after": "Each query head still computes its own score row, softmax and output. K/V sharing primarily cuts repeated projections and cache storage, not the number of query–key comparisons."
    },
    {
      "heading": "Turn a projection average into a concrete key",
      "text": "To convert an existing checkpoint, pool corresponding weights within each group. In a one-output toy group, give head A projection weights [2,0] and head B [0,4]. For input [1,1] their keys would be 2 and 4. Averaging the weights gives [1,2], producing a shared key of 3. Mean pooling preserves a mixture of the old projections. It does not guarantee that the pooled head gives the old attention outputs.\n\nThe shared key of 3 is midway between 2 and 4 for this input. If the two old queries score those keys differently, the subsequent softmax is applied to a new score list. A weight average need not preserve those output mixtures.",
      "page": 4,
      "ref": "§3.3 · Figure 4",
      "figure": {
        "label": "Inspect checkpoint conversion",
        "kind": "trace",
        "names": [
          "Head A",
          "Head B",
          "Pooled"
        ],
        "frames": [
          [
            2,
            null,
            null
          ],
          [
            2,
            4,
            null
          ],
          [
            2,
            4,
            3
          ]
        ],
        "captions": [
          "The first original projection yields a scalar key of 2.",
          "The second projection produces 4 from the same input.",
          "The pooled projection yields a key of 3. Both queries now share it."
        ],
        "note": "Toy linear projections. The paper’s mean-pooling ablation tests held-out task performance rather than these invented key values."
      },
      "after": "Queries previously trained against distinct keys now face a shared projection. Further pretraining lets the model adapt those queries and other weights to the changed geometry."
    },
    {
      "heading": "Separate cache savings from pair comparisons",
      "text": "Take an eight-query-head decoder layer with 100 stored positions and width 64 per head. It always makes 800 query–key comparisons for the next time step. With eight key/value groups the cache holds 102,400 numbers across keys and values. With two groups it holds 25,600, and with one it holds 12,800. The ratio is exact for these tensor dimensions.\n\nThe factor of two in the cache calculation counts both arrays, keys and values. The shape changes from eight to two groups. The count of 800 comparisons stays because a shared key can participate in a different comparison for each query.",
      "page": 2,
      "ref": "§2.2 · Decoder cache",
      "figure": {
        "label": "Choose KV groups",
        "kind": "bars",
        "names": [
          "K/V numbers",
          "Score pairs"
        ],
        "frames": [
          [
            102400,
            800
          ],
          [
            25600,
            800
          ],
          [
            12800,
            800
          ]
        ],
        "captions": [
          "Eight groups use a distinct cache per query head.",
          "Two groups store one fourth of the entries while the pair count stays at 800.",
          "One group stores one eighth of the entries and still supplies all eight queries."
        ],
        "note": "Toy counts. Key and value element counts include both tensors. Attention pair counts count every query independently."
      },
      "after": "The two counts use different units, so compare the same row across settings. Real serving speed also reflects hardware bandwidth, model sharding and how often the implementation reads the stored vectors."
    },
    {
      "heading": "Look beyond the mean across downstream tasks",
      "text": "T5-XXL’s average score changes modestly across multi-head, grouped-query and multi-query configurations. Individual tasks move differently. On MediaSum, GQA-8 scores 47.7, above multi-head at 47.5 and multi-query at 46.9. On TriviaQA, GQA-8 sits between them at 81.6, against 81.9 and 81.3. A design point that works well on average still deserves evaluation on the task the application serves.\n\nMediaSum overlap and TriviaQA answer overlap are statistics for different tasks. A small gap conditioned on one task can be practically irrelevant for an application that mostly serves another.",
      "page": 3,
      "ref": "§3.2 · Table 1",
      "figure": {
        "label": "Choose the downstream task",
        "kind": "bars",
        "names": [
          "Multi-head",
          "GQA-8",
          "Multi-query"
        ],
        "frames": [
          [
            47.5,
            47.7,
            46.9
          ],
          [
            46.9,
            47.2,
            46.5
          ],
          [
            81.9,
            81.6,
            81.3
          ]
        ],
        "captions": [
          "MediaSum ROUGE-1 places GQA-8 slightly above the other two.",
          "MultiNews also slightly favors GQA-8 in this benchmark comparison.",
          "TriviaQA F1 places multi-head first, followed by GQA-8 and multi-query."
        ],
        "note": "Table 1 task scores. Interpret comparisons within a frame because the last frame measures a different metric."
      },
      "after": "The reported TPU timing is a separate comparison. Table 1 gives seconds per sample per chip, while Figure 3 prints “ms” on its axis for the same horizontal values. This guide follows the table’s unit."
    },
    {
      "heading": "Decide whether to spend another adaptation run",
      "text": "Figure 5 compares the converted T5-XXL checkpoints with uptraining proportions zero, 5% and 10% of the original pretraining steps. GQA-8 works reasonably well even after immediate conversion. MQA is worse at that point because all query heads have lost their distinct K/V projections. Both improve after the first 5% of uptraining, and the next 5% brings smaller gains in the reported experiment.\n\nRead the zero-percent setting as an architectural conversion with no extra practice. Extra training is what gives the old network a chance to find useful representations after the shared pair replaces its original channels.",
      "page": 4,
      "ref": "§3.3 · Figure 5",
      "figure": {
        "label": "Set the extra training fraction",
        "kind": "tokens",
        "names": [
          "Convert",
          "First 5%",
          "Next 5%"
        ],
        "frames": [
          [
            2,
            0,
            0
          ],
          [
            2,
            2,
            0
          ],
          [
            2,
            2,
            4
          ]
        ],
        "captions": [
          "Check the model directly after averaging the old projections.",
          "Resume the original recipe for five percent of its step count and evaluate again.",
          "The next five percent delivers diminishing returns for both variants in Figure 5."
        ],
        "note": "Schematic training stages, rather than estimated performance values."
      },
      "after": "The experiment measures the benefit of continuing training after a structural change. It offers a recipe for adapting the existing checkpoint, so deploying a converted but entirely untrained checkpoint is a different comparison."
    }
  ]
};
