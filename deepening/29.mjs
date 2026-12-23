export default {
  "reading": {
    "title": "Grouped-Query Attention · Head Sharing and KV Cache",
    "url": "https://www.abhik.xyz/concepts/attention/grouped-query-attention",
    "lesson": "Follow two queries into the same K/V group and inspect their separate score rows. Our example holds the shared values fixed while moving the focus between the two learned queries."
  },
  "sections": [
    {
      "heading": "Can two heads consult the same keys and choose different words?",
      "text": "Share keys [1, 0] and [0, 1] and values 2 and 8. A query [ln 3, 0] gives scores ln 3 and zero, which exponentiate to 3 and 1. Use the reversed query [0, ln 3] to get 1 and 3 instead.",
      "page": 2,
      "ref": "§2.2 · Figure 2",
      "figure": {
        "label": "Query to inspect",
        "alt": "Two output bars switch as independently chosen queries take different weighted mixtures of the shared values.",
        "note": "The numbers define an illustrative attention comparison with shared keys and values.",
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
      "after": "Ignoring a separate score scale in this toy example, the first weighted output is 0.75 × 2 + 0.25 × 8 = 3.5. The second is 0.25 × 2 + 0.75 × 8 = 6.5. The same stored values support both results."
    },
    {
      "heading": "Turn a projection average into a concrete key",
      "text": "For input [1, 1], key projections [2, 0] and [0, 4] give 2 and 4. Mean pooling gives a shared projection [1, 2]. Under the same input, its key is 3.",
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
          "Projection A gives the value 2.",
          "Projection B gives 4.",
          "The mean-pooled projection gives 3."
        ],
        "note": "This one-output toy exercises the mean-pooling operation before uptraining."
      },
      "after": "A linear map applied to the average gives the average of the old projected keys. Softmax of the new score list does not in general yield an average of the original output mixtures. The new setup benefits from more pretraining."
    },
    {
      "heading": "Separate cache savings from pair comparisons",
      "text": "Eight queries against 100 old positions still give 800 comparisons regardless of cache grouping. At width 64, eight KV groups store 2 × 8 × 100 × 64 = 102,400 numbers. Two groups store 25,600 and one group 12,800.",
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
          "Eight groups store 102,400 numbers and make 800 matches.",
          "Two groups store 25,600 numbers with the same match count.",
          "One group stores 12,800 numbers and still scores 800 pairs."
        ],
        "note": "The displayed numbers are exact for the chosen tensor dimensions."
      },
      "after": "The factor two counts both keys and values. The cache changes shape with the shared-head count, but a stored key can still be compared separately with every query that uses it."
    },
    {
      "heading": "Look beyond the mean across downstream tasks",
      "text": "PubMed gives T5-XXL 47.5 for multi-head, 47.7 for eight groups and 46.9 for one group. MultiNews and TriviaQA show different movements. On TriviaQA the eight-group 81.6 sits between 81.9 and 81.3.",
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
          "PubMed places GQA-8 slightly ahead in this row.",
          "MultiNews gives 46.9, 47.2 and 46.5.",
          "TriviaQA places GQA-8 between full multi-head and multi-query."
        ],
        "note": "The three bars keep the MHA, GQA-8, MQA order in each reported comparison."
      },
      "after": "The average reflects several tasks and score definitions. Choose the task row closest to the application when weighing a quality tradeoff against the decoding results."
    },
    {
      "heading": "Decide whether to spend another adaptation run",
      "text": "Figure 5 tests checkpoint conversion immediately and after 5% and 10% of original pretraining. At zero extra steps, pooling has replaced the original separate projections. GQA-8 retains more separate streams and performs better than MQA at this stop. Both improve after the first short adaptation.",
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
          "Convert the original projection weights before extra training.",
          "The first adaptation runs for 5% of original pretraining steps.",
          "The next stage tests whether extending to 10% improves results."
        ],
        "note": "The snapshots indicate uptraining stages, not exact task scores."
      },
      "after": "Going from 5% to 10% adds more updates but brings smaller gains in the study. The extra cost is an adaptation budget to evaluate together with later decoding savings."
    }
  ]
};
