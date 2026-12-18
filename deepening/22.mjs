export default {
  "reading": {
    "title": "DeepSeek-V2 Model Architecture · DeepSeek-AI project guide",
    "url": "https://github.com/deepseek-ai/DeepSeek-V2#5-model-architecture",
    "lesson": "Find the separate attention and MoE paths in the architecture drawing. Our decoding ledger counts why all those attention heads can consult the past through one shared latent and a small positional key."
  },
  "sections": [
    {
      "heading": "Count what every old token actually stores",
      "text": "For one old token in one layer, compare a hypothetical multi-head cache using V2’s 128 heads of width 128 with MLA. The full version would hold 128 times 128 key elements plus the same number of value elements, or 32,768. MLA stores a 512-element content latent plus a 64-element shared positional key, giving 576. Move through the three layouts to see their cache payloads.",
      "page": 9,
      "ref": "§2.1.3 · Table 1",
      "after": "The grouped-query frame uses four hypothetical key-value groups as an intermediate point. V2’s reported system savings compared with DeepSeek 67B use a different baseline from this head-count arithmetic.\n\nFollow both bars at the full-head setting before switching the control. The two caches store separate large sequences of key and value coordinates. At MLA, the second bar now means just the position key. Its new label explains a change in what the cache physically contains.",
      "figure": {
        "label": "Cache layout",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 238,
        "alt": "The cache payload is drawn as two labeled bars on a log-width scale for three attention layouts.",
        "note": "Each count is for one old token in one layer, before multiplying by token count, number of layers, and bytes per element. Bar width uses a logarithmic scale.",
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
      "text": "Take a toy latent vector [2, 3] and suppose its content-key projection maps it to [4, 3]. A query [3, 2] gives a score of 12 plus 6, or 18. If the projection doubles the first key coordinate and leaves the second untouched, we can double the first query coordinate instead. The transformed query [6, 2] against the original latent again yields 18.",
      "page": 7,
      "ref": "§2.1.2–2.1.3 · Figure 3",
      "after": "This is the dot-product identity behind absorbing the expansion into the query projection. With a non-diagonal projection the same argument uses its transpose. V2 retains a separate positional comparison.\n\nRead the first and second coordinates independently. The extra factor of two on the first coordinate can sit on the left or right operand and yield the same term. The second coordinate gets no extra factor, and the two contributions still sum to eighteen.",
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
          "Expanding the key produces coordinates four and three.",
          "Comparing with the original query gives two contributions totaling eighteen.",
          "Transform the query to six and two, then compare it with the compressed latent for the same score."
        ],
        "note": "The middle frame’s two bars are dot-product terms. The last shows the transformed query coordinates alongside the unchanged final score."
      }
    },
    {
      "heading": "Trade raw routing score for fewer device destinations",
      "text": "An invented router scores experts on three devices. Device A has scores 9 and 7. Device B has 8 and 3. Device C has 6 and 5. If the token needs two experts, unrestricted routing takes scores 9 and 8 across devices A and B. With a one-device limit, first choose A because it hosts the highest-scoring expert, then take scores 9 and 7 on A. The weaker second option means one fewer destination.",
      "page": 10,
      "ref": "§2.2.2 · Device-limited routing",
      "after": "Both strategies still activate two routed experts in the toy example. In V2, the eligible device group must offer enough candidates for its fixed six routed choices. The rule trades routing flexibility for fewer destinations.\n\nFirst find the unrestricted pair across the grid, then count the distinct host letters it touches. With a one-device teaching limit, A’s two experts are selected to avoid visiting B. This sacrifices a point of raw score in the example while reducing dispatches to another host.",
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
          "Evaluate the toy scores on every expert before dispatching.",
          "With unrestricted top two, choose the largest from A and the largest from B.",
          "A one-device cap keeps the two experts on device A."
        ],
        "note": "The teaching cap is one device. The paper reports that allowing at least three brings performance close to unrestricted routing under its setup."
      }
    },
    {
      "heading": "See how a load term detects over-subscription",
      "text": "V2 adds expert, device and communication balance objectives during training. In its expert term, one factor tracks how often an expert is actually chosen and another tracks its average affinity. For a two-expert, one-choice toy, a perfectly split pair of selection frequencies gives normalized factors of one each. If all choices go to A and mean affinities are 0.8 and 0.2, the factors become two and zero.",
      "page": 10,
      "ref": "§2.2.3 · Equations 23–25",
      "after": "The two products now sum to 1.6 before applying the balance coefficient, rather than one in the balanced case. The auxiliary term exposes concentration that the main language loss by itself may tolerate.\n\nThe load objective pays attention to both how popular a route is and how high its scores tend to be. A popular expert with high average affinity receives a large product. That feature helps diagnose a model that is repeatedly concentrating work on the same few paths.",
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
          "Equal loads and mean affinities give one half per expert.",
          "With selection factors 1.5 and 0.5 and affinities 0.7 and 0.3, both contributions differ.",
          "Concentrating all choices on A with affinity 0.8 gives a total of 1.6."
        ],
        "note": "The toy bars omit the actual objective’s small weighting coefficient and show the normalized loss contribution."
      }
    },
    {
      "heading": "Extend position coverage without assuming full legal analysis",
      "text": "The reported V2 begins with a 4K context, extends it to 128K with YaRN, and evaluates retrieval of planted text at varying depths. It applies the modification to the decoupled positional mechanism, separate from the compressed content cache. A toy contract probe could insert a distinctive clause near the start, middle or end and ask the model to quote that clause.",
      "page": 13,
      "ref": "§3.1.4 · Figure 4",
      "after": "Retrieval in this form verifies direct access under controlled questions. It remains a different test from deciding which of several conflicting clauses governs the same case.\n\nTest an early and late position with exactly the same query. If one placement works and another fails, the inputs provide evidence about location sensitivity. Only after that test should you add another clause whose meaning conflicts with the first, since that asks for more than finding text.",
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
          "Place the distinctive clause near the beginning of the context.",
          "Move the same clause to the middle and retain the same query.",
          "Try a later placement to see whether the answer changes with position."
        ],
        "note": "The paper plots a grid of context length and target depth, rather than just the three toy placements."
      }
    }
  ]
}
