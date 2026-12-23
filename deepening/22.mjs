export default {
  "reading": {
    "title": "DeepSeek-V2 Model Architecture · DeepSeek-AI project guide",
    "url": "https://github.com/deepseek-ai/DeepSeek-V2#5-model-architecture",
    "lesson": "Find the separate attention and MoE paths in the architecture drawing. Our decoding ledger counts why all those attention heads can consult the past through one shared latent and a small positional key."
  },
  "sections": [
    {
      "heading": "Count what every old token actually stores",
      "text": "Take a hypothetical ordinary cache with 128 keys of width 128 and 128 values of width 128. Count 16,384 elements on each side to get 32,768. MLA instead stores 512 content values and a 64-element shared positional key, totaling 576 elements in the figure.",
      "page": 9,
      "ref": "§2.1.3 · Table 1",
      "after": "Compute bytes by multiplying each layout’s payload by its storage precision and layer/token counts. The 32,768-to-576 comparison is a hypothetical head-width baseline. The report’s cache savings use its earlier DeepSeek model as the comparison.",
      "figure": {
        "label": "Cache layout",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 238,
        "alt": "The cache payload is drawn as two labeled bars on a log-width scale for three attention layouts.",
        "note": "The unit is stored elements per old token per layer.",
        draw(v,g){
         const {text,rect}=g
         const parts=[[16384,16384],[512,512],[512,64]][v-1]
         const layouts=['128 full heads','Four KV groups','MLA latent + position']
         const x=240, width=n=>Math.log2(n)*21
         const names=v===3?['Content latent','Position key']:['Keys','Values']
         return text(320,31,layouts[v-1],24)
           +parts.map((n,i)=>{
              const y=59+64*i,col=i?'#285db5':'#6746ce'
              return text(28,y+25,names[i],22,'#202238',650,'start')
               +rect(x,y,width(n),29,col,5)+text(601,y+24,n.toLocaleString('en-US'),21,col,650,'end')
           }).join('')
           +text(320,211,(parts[0]+parts[1]).toLocaleString('en-US')+' elements per token, per layer',22)
        },
        readout(v){
         return ['Full attention with the specified geometry stores 32,768 elements.','Four shared key-value groups with the same head width store 1,024 elements.','MLA stores a content vector of 512 plus a positional key of 64, for 576 elements.'][v-1]
        }
      }
    },
    {
      "heading": "Move a full two-coordinate operation across the dot product",
      "text": "Start with latent [2, 3]. Double its first coordinate to get a key [4, 3]. Query [3, 2] produces 3 × 4 + 2 × 3 = 18. Apply the transposed map on the other side and get query [6, 2], then compute 6 × 2 + 2 × 3 = 18.",
      "page": 7,
      "ref": "§2.1.2–2.1.3 · Figure 3",
      "after": "The stored vector can stay at [2, 3] while different heads fold their maps into the query. Here the map is diagonal, which makes the transpose easy to inspect.",
      "figure": {
        "label": "Move the linear factor",
        "kind": "bars",
        "names": [
          "First coord",
          "Second coord",
          "Score"
        ],
        "frames": [
          [
            4,
            3,
            0
          ],
          [
            12,
            6,
            18
          ],
          [
            6,
            2,
            18
          ]
        ],
        "captions": [
          "The original path expands the latent to [4, 3].",
          "The original dot product adds 12 and 6 for 18.",
          "Moving the map to the query gives [6, 2] and the same 18."
        ],
        "note": "Only the content score is involved. The toy linear transform leaves position out of the calculation."
      }
    },
    {
      "heading": "Trade raw routing score for fewer device destinations",
      "text": "The toy device scores are A: 9, 7; B: 8, 3; C: 6, 5. Two unrestricted choices take 9 on A and 8 on B. With a one-device limit the same example picks A and sends both calls there, scoring 9 and 7.",
      "page": 10,
      "ref": "§2.2.2 · Device-limited routing",
      "after": "The sum falls from 17 to 16 and the number of destinations from two to one. The paper’s multi-device setting accounts for affinities when choosing eligible devices, with more complex routing than the one-device exercise.",
      "figure": {
        "label": "Host screens for two experts",
        "kind": "grid",
        "names": [
          "A1",
          "A2",
          "B1",
          "B2",
          "C1",
          "C2"
        ],
        "rows": [
          "Scores",
          "Eligible"
        ],
        "frames": [
          [
            [
              9,
              7,
              8,
              3,
              6,
              5
            ],
            [
              null,
              null,
              null,
              null,
              null,
              null
            ]
          ],
          [
            [
              9,
              7,
              8,
              3,
              6,
              5
            ],
            [
              9,
              null,
              8,
              null,
              null,
              null
            ]
          ],
          [
            [
              9,
              7,
              8,
              3,
              6,
              5
            ],
            [
              9,
              7,
              null,
              null,
              null,
              null
            ]
          ]
        ],
        "captions": [
          "First read affinities on each of three devices.",
          "Unrestricted selection reaches A and B with scores 9 and 8.",
          "The device restriction keeps both choices on A at 9 and 7."
        ],
        "note": "The router scores and one-device limit are invented."
      }
    },
    {
      "heading": "See how a load term detects over-subscription",
      "text": "The paper uses expert, device and communication balancing terms. For two toy experts with evenly split selections, normalized selection rates are 1 and 1. With mean affinities 0.5 and 0.5 their total contribution is 1. If all choices go to A and affinities average 0.8 and 0.2, rates 2 and 0 give total 1.6.",
      "page": 10,
      "ref": "§2.2.3 · Equations 23–25",
      "after": "Selection count and mean affinity provide different information. An expert can have a high score without always making the cut. Multiplying these signals helps capture a busy expert whose affinity remains high.",
      "figure": {
        "label": "Selection load and affinity",
        "kind": "bars",
        "names": [
          "A term",
          "B term",
          "Total"
        ],
        "frames": [
          [
            0.5,
            0.5,
            1
          ],
          [
            1.05,
            0.15,
            1.2
          ],
          [
            1.6,
            0,
            1.6
          ]
        ],
        "captions": [
          "An even case contributes 0.5 plus 0.5, for 1.",
          "A partly concentrated case yields 1.2.",
          "The last case sends every request to A and raises the total to 1.6."
        ],
        "note": "Toy contributions use the form of the expert load term and omit its overall coefficient."
      }
    },
    {
      "heading": "Extend position coverage without assuming full legal analysis",
      "text": "Use an invented contract with an unusual clause and move it near the start, middle and end. Each query asks verbatim for that same clause. The paper’s extension adjusts the rotary path with YaRN between 4K and 128K, separate from the compressed content vectors.",
      "page": 13,
      "ref": "§3.1.4 · Figure 4",
      "after": "Getting the same string at all three positions checks access. If a second clause amends the first, then asking which one applies checks reasoning over both rather than the controlled recovery of one span.",
      "figure": {
        "label": "Needle placement sweep",
        "kind": "tokens",
        "names": [
          "Start",
          "Early",
          "Middle",
          "Late",
          "Query"
        ],
        "frames": [
          [
            1,
            4,
            0,
            0,
            2
          ],
          [
            1,
            0,
            4,
            0,
            2
          ],
          [
            1,
            0,
            0,
            4,
            2
          ]
        ],
        "captions": [
          "At the first stop the planted clause is near the start.",
          "The same clause moves to the middle.",
          "The clause moves near the end and the query stays fixed."
        ],
        "note": "Position and phrase are illustrative. Figure 4 provides the measured context test."
      }
    }
  ]
}
