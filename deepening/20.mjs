export default {
  "reading": {
    "title": "Mistral 7B · Mistral AI",
    "url": "https://mistral.ai/news/announcing-mistral-7b/",
    "lesson": "In Flash and Furious: Attention drift, follow the local slots of each layer. Our procession diagram tracks the farthest token that can influence a specific position after one, two and three layers."
  },
  "sections": [
    {
      "heading": "Track a clue through layers rather than time",
      "text": "Put the clue at token zero. With a reach of two past positions, the first layer can pass it as far as position two. The second layer potentially carries it to four, because four can use the layer-one state at two. The third gets to six by the same argument.",
      "page": 2,
      "ref": "§2 · Figure 1",
      "after": "The position count describes the farthest path. It leaves open whether each attention operation learns to carry the platform number rather than the surrounding details.",
      "figure": {
        "label": "Layers after the clue",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 231,
        "alt": "A highlighted range of token positions grows two slots farther right with each layer.",
        "note": "The drawing uses a toy local reach. The paper’s configured layer window is much larger.",
        draw(v,g){
         const {text,rect,line,circle}=g
         const x=i=>57+76*i
         const reached=2*v
         let out=text(320,32,'Where the clue can reach',23)
         for(let i=0;i<8;i++){
           const on=i<=reached
           out+=rect(x(i)-32,93,64,46,i===0?'#dceaff':on?'#c8f2e6':'#f2f0f7',7)
             +text(x(i),124,i,24,i===0?'#285db5':on?'#00796e':'#61667a')
           if(i>0&&i<=reached)out+=line(x(i-1),159,x(i),159,'#00796e',3)
           if(on)out+=circle(x(i),159,i===reached?8:4,'#00796e')
         }
         return out+text(320,214,`After layer ${v}, position ${reached} can carry the clue`,23,'#00796e')
        },
        readout(v){
         return `After ${v} layers, the possible influence of token zero extends through token ${2*v} with this two-position backward reach.`
        }
      }
    },
    {
      "heading": "Make prefill honor two boundaries at once",
      "text": "Positions four and five arrive in a new chunk following positions zero through three. For a two-position lookback, query four gets cached positions two and three and its own position. Query five gets three from the cache, plus four and five from the new chunk.",
      "page": 3,
      "ref": "§2 · Figure 3",
      "after": "Reading only the cache would omit allowed new positions. Allowing all of the new chunk would let query four view its future. Both masks must be applied before scoring the rows.",
      "figure": {
        "label": "Which tokens are visible?",
        "kind": "grid",
        "names": [
          "0",
          "1",
          "2",
          "3",
          "4",
          "5"
        ],
        "rows": [
          "Query 4",
          "Query 5"
        ],
        "frames": [
          [
            [
              0,
              0,
              1,
              1,
              null,
              null
            ],
            [
              0,
              0,
              0,
              1,
              null,
              null
            ]
          ],
          [
            [
              0,
              0,
              1,
              1,
              1,
              null
            ],
            [
              0,
              0,
              0,
              1,
              1,
              null
            ]
          ],
          [
            [
              0,
              0,
              1,
              1,
              1,
              0
            ],
            [
              0,
              0,
              0,
              1,
              1,
              1
            ]
          ]
        ],
        "captions": [
          "The old cache allows positions 2 and 3 for query 4, and only 3 for query 5.",
          "Reveal position 4 as available to both queries.",
          "Reveal the causal limit at column 5: only query 5 can use it."
        ],
        "note": "One marks an allowed attention pair. Zero marks a forbidden one and a blank marks a not-yet-revealed cell."
      }
    },
    {
      "heading": "Count attention pairs instead of estimating speed from shape alone",
      "text": "With eight tokens, full causal attention has 1 + 2 + … + 8 = 36 pairs. A cap of three positions gives 1 + 2 + 6 × 3 = 21. With 16 tokens the pair counts are 136 and 45. Each count includes self.",
      "page": 2,
      "ref": "§2 · Figure 1",
      "after": "After the window fills, one more token adds just three allowed pairs in this toy count. Runtime also depends on implementation and hardware. The pair count accounts for how much attention work is allowed by the mask.",
      "figure": {
        "label": "Toy attention pair counts",
        "kind": "bars",
        "names": [
          "Full",
          "Three slots"
        ],
        "frames": [
          [
            10,
            9
          ],
          [
            36,
            21
          ],
          [
            136,
            45
          ]
        ],
        "captions": [
          "At four tokens, there are 10 full pairs and 9 local pairs.",
          "Eight tokens give 36 full pairs and 21 local pairs.",
          "Sixteen tokens give 136 full pairs and 45 local pairs."
        ],
        "note": "The toy counts compare full causal attention to a three-position cap."
      }
    },
    {
      "heading": "Use the answer-count rule in the math benchmark",
      "text": "The paper’s GSM8K protocol uses an eight-shot prompt and samples eight completions for maj@8. The shots are demonstrations. The eight samples then vote by final answer. With 4 votes for 24, 3 for 26 and 1 for 20, the most frequent answer is 24.",
      "page": 3,
      "ref": "§3 · Results protocol",
      "after": "Change one vote from 24 to 26 and the selected answer flips. Four of eight is enough here because the rule asks for the most frequent answer, even if it receives only half of the samples.",
      "figure": {
        "label": "Vote the eight answers",
        "kind": "tiles",
        "names": [
          "Answer 24",
          "Answer 26",
          "Answer 20"
        ],
        "frames": [
          [
            4,
            3,
            1
          ],
          [
            3,
            4,
            1
          ],
          [
            2,
            5,
            1
          ]
        ],
        "captions": [
          "With counts 4, 3 and 1, answer 24 leads.",
          "Move one vote and answer 26 leads 4 to 3.",
          "Another move gives 26 five of the eight samples."
        ],
        "note": "The answer counts are invented. The paper reports math performance under its stated protocol."
      }
    },
    {
      "heading": "Use the right chart for the instruction variant",
      "text": "Mistral 7B Instruct reaches 6.84 ± 0.07 on MT-Bench against 6.65 for Llama 2 13B Chat. The paper also gives Arena scores of 1031 and 1012. The final frame returns to base-model MMLU, where the comparison is 60.1 against 55.6.",
      "page": 4,
      "ref": "§4 · Table 3",
      "after": "A chat preference or benchmark judgment has a different protocol from base model knowledge evaluation. Use the right model names and units in each row.",
      "figure": {
        "label": "Chat and base protocols",
        "kind": "bars",
        "names": [
          "Mistral",
          "Llama 2 13B"
        ],
        "frames": [
          [
            6.84,
            6.65
          ],
          [
            1031,
            1012
          ],
          [
            60.1,
            55.6
          ]
        ],
        "captions": [
          "MT-Bench gives 6.84 and 6.65 for the chat variants.",
          "Chatbot Arena gives the different ratings 1031 and 1012.",
          "Base-model MMLU gives 60.1 and 55.6."
        ],
        "note": "The first two frames concern chat variants. The final frame compares base models on MMLU."
      }
    }
  ]
}
