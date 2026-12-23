export default {
  "reading": {
    "title": "Mixture of Experts Explained · Hugging Face (method-level)",
    "url": "https://huggingface.co/blog/moe",
    "lesson": "Compare the Switch Transformer routing graphic with the expert-parallelism diagram. Mixtral chooses a pair per token, so our setup follows two-token assignments and counts their shared work."
  },
  "sections": [
    {
      "heading": "Compare the two route sets for neighboring tokens",
      "text": "Fix the first route at A and B. Compare it with C and D, then B and D, then A and B. The shared set grows from none to B to both. A first-choice match uses order. An overlap in either top-two position uses membership.",
      "page": 8,
      "ref": "§5 · Table 5 and Figure 8",
      "after": "The two statistics have different random baselines. Sharing B anywhere in the route can be common even for largely random assignments.",
      "figure": {
        "label": "Next token route",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 241,
        "alt": "Two colored rows show the expert selections for adjacent tokens and selected experts receive an overlap highlight.",
        "note": "The four expert names are toy labels. The paper’s overlap comparison uses eight experts.",
        draw(v,g){
         const {text,rect,tag}=g
         const next=[['C','D'],['B','D'],['A','B']][v-1]
         const first=['A','B']
         const letters='ABCD'
         let art=text(25,30,'Consecutive token routes',24,'#202238',650,'start')
         for(const [i,choices] of [first,next].entries()){
           const y=76+i*60
           art+=text(25,y+8,'Token '+(i+1),22,'#202238',650,'start')
           art+=Array.from(letters,(c,j)=>{
             const selected=choices.includes(c), shared=selected&&first.includes(c)&&next.includes(c)
             return tag(199+j*109,y,c,shared?'#c8f2e6':selected?'#e6ddff':'#f2f0f7',shared?'#00796e':selected?'#6746ce':'#61667a',88,42,23)
           }).join('')
         }
         return art+text(320,211,`Experts shared: ${v-1}`,24,'#00796e')
        },
        readout(v){
         return ['Token one uses A and B. Token two uses C and D, so no expert is shared.','Token two uses B and D, so only B is shared.','Both tokens use A and B, and the first choice repeats.'][v-1]
        }
      }
    },
    {
      "heading": "Calculate what random routing would already repeat",
      "text": "A random first choice matches a particular expert with probability 1/8. For a second pair to avoid both members of the first, its first pick has six options out of eight and its next five out of seven. Multiply and subtract from one to get about 46.4% overlap.",
      "page": 8,
      "ref": "§5 · Table 5",
      "after": "In Table 5’s GitHub row, layer 0 gives 14.9% and 49.9%. Layer 15 gives 28.1% and 66.9%. Layer 31 reports lower overlap, so the change from 0 to 15 does not imply a continuing rise. Read the two bars on each frame as different definitions of repetition.",
      "figure": {
        "label": "Random and observed repeats",
        "kind": "bars",
        "names": [
          "First choice",
          "Any in two"
        ],
        "frames": [
          [
            12.5,
            46.4
          ],
          [
            14.9,
            49.9
          ],
          [
            28.1,
            66.9
          ]
        ],
        "captions": [
          "Uniform random gives 12.5% first-choice matches and 46.4% overlap.",
          "GitHub layer 0 gives 14.9% and 49.9%.",
          "GitHub layer 15 gives 28.1% and 66.9%."
        ],
        "note": "Both statistics use the same adjacent token pairs in each condition. The criterion for a match changes."
      }
    },
    {
      "heading": "Keep shared parameters in the active count",
      "text": "Eight equal experts hold 16M weights. With two active experts their share is 4M. Add 2M always-active weights to get 6M active out of 18M stored. Moving to one or three active experts changes the split inside the expert pool.",
      "page": 4,
      "ref": "§3 · Figure 3 and parameter discussion",
      "after": "The share excludes shared weights only until you add them back. Counting two eighths of the entire stored model would yield 4.5M, below the actual toy active count.",
      "figure": {
        "label": "Which parameters run?",
        "kind": "shares",
        "names": [
          "Shared",
          "Chosen",
          "Other"
        ],
        "frames": [
          [
            2,
            4,
            12
          ],
          [
            2,
            2,
            14
          ],
          [
            2,
            6,
            10
          ]
        ],
        "captions": [
          "Two experts use 4M weights in addition to 2M shared.",
          "With one expert, 2M routed weights run and 14M stay idle.",
          "With three, 6M routed weights run and 10M stay idle."
        ],
        "note": "The million-parameter counts illustrate a fixed pool and shared weights."
      }
    },
    {
      "heading": "Read multilingual benchmarks within each language",
      "text": "Compare multilingual MMLU within each language. French gives Mixtral 70.9% and Llama 2 70B 64.3%. German gives 71.5% and 64.2%, while Spanish gives 72.5% and 66.0%. These are evaluations on their respective language versions.",
      "page": 5,
      "ref": "§3.1 · Table 4",
      "after": "A gap between models on the same language has a clearer interpretation than comparing scores from differently translated versions. The study also evaluates other tasks in the same language table.",
      "figure": {
        "label": "Reported multilingual MMLU",
        "kind": "bars",
        "names": [
          "Mixtral",
          "Llama 2 70B"
        ],
        "frames": [
          [
            70.9,
            64.3
          ],
          [
            71.5,
            64.2
          ],
          [
            72.5,
            66.0
          ]
        ],
        "captions": [
          "French MMLU gives 70.9% versus 64.3%.",
          "German MMLU gives 71.5% versus 64.2%.",
          "Spanish MMLU gives 72.5% versus 66.0%."
        ],
        "note": "Table 4 supplies the MMLU pair for each named language."
      }
    },
    {
      "heading": "Test a different demand than finding a passkey",
      "text": "“The gate key is blue seven” gives one exact string to find. A replacement notice can leave that first sentence present but make a different answer appropriate for a later date. Recovering both statements is evidence for retrieval, and choosing the one relevant to the date is a second operation.",
      "page": 5,
      "ref": "§3.2 · Figure 4",
      "after": "The study’s passkey test isolates exact recovery, so adding temporal scope changes the evaluation question. Keep the retrieval ability visible when testing the more complex behavior.",
      "figure": {
        "label": "Toy context challenge",
        "kind": "tokens",
        "names": [
          "Old key",
          "New key",
          "Time",
          "Reply"
        ],
        "frames": [
          [
            2,
            0,
            0,
            4
          ],
          [
            2,
            2,
            0,
            4
          ],
          [
            1,
            2,
            4,
            2
          ]
        ],
        "captions": [
          "Retrieve the planted key text.",
          "Keep both the old and replacement records available.",
          "Use the question’s timing to select the governing record."
        ],
        "note": "The example strings and notices are invented to distinguish finding a phrase from using it."
      }
    }
  ]
}
