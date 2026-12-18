export default {
  "reading": {
    "title": "Mistral 7B · Mistral AI",
    "url": "https://mistral.ai/news/announcing-mistral-7b/",
    "lesson": "In Flash and Furious: Attention drift, follow the local slots of each layer. Our procession diagram tracks the farthest token that can influence a specific position after one, two and three layers."
  },
  "sections": [
    {
      "heading": "Track a clue through layers rather than time",
      "text": "Put a clue in token position zero and imagine a window that reaches two earlier positions. After one attention layer, only positions zero through two can contain that clue’s influence. After the second layer, tokens farther right can read intermediate representations that already carry the clue. Move through three layers and track the possible range. This shows how a local comparison can support a longer chain of information.",
      "page": 2,
      "ref": "§2 · Figure 1",
      "after": "Paths indicate where the computation could carry a clue. Actual attention weights and trained representations determine how much information survives.\n\nThe highlighted reach grows by two positions at each step of this toy because that is how far one layer can look backwards. The distance refers to paths among representations in different layers. It is not a statement that the next token directly rereads each location.",
      "figure": {
        "label": "Layers after the clue",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 231,
        "alt": "A highlighted range of token positions grows two slots farther right with each layer.",
        "note": "The teaching window permits the current position plus two previous positions, and it uses abstract positions rather than a configured training context limit.",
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
      "text": "In a toy prefill, a new two-token chunk follows positions zero through three. Retain the recent history needed for the queries. With a window reaching two earlier positions, position four can read positions two, three and itself. Position five can read position three, position four and itself. The mask has to enforce both the local cutoff across chunks and the ban on viewing a future token within the chunk.",
      "page": 3,
      "ref": "§2 · Figure 3",
      "after": "Chunking divides how prompt work is scheduled. The local causal attention result should be equivalent to processing all positions with the same mask.\n\nIn the final grid, compare query four with query five. Each can see itself, yet the row for query five has slid right by one. One boundary excludes future records, and the other excludes records older than the local cutoff.",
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
          "First examine only the cached positions that can contribute.",
          "Move into the new chunk. Query four sees itself, and the second query also sees position four.",
          "Finish by revealing the causal boundary. Position four is forbidden from seeing position five."
        ],
        "note": "Blank cells hide results at an unfinished stage. Ones indicate visibility, rather than actual attention weights."
      }
    },
    {
      "heading": "Count attention pairs instead of estimating speed from shape alone",
      "text": "With eight tokens, full causal attention counts one, two, up to eight pairs per query position, for 36 comparisons including self. Limit each query to at most three positions and the counts become one, two, then three six times, for 21. At 16 positions the two counts are 136 and 45. The local calculation grows more slowly when position count expands.",
      "page": 2,
      "ref": "§2 · Figure 1",
      "after": "The study reports a roughly twofold speedup in one attention-kernel setup at 16K tokens and window 4,096. That timing is an implementation measurement, while the pair counts explain the mechanism.\n\nFor eight tokens, start with one comparison at the first position and add one for each further position under full causal attention. With three slots, stop adding to the per-position count after it reaches three. The difference grows because those extra comparisons would have recurred for every later position.",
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
          "At four tokens a small window removes just one causal pair.",
          "At eight tokens the comparison count is already smaller by 15.",
          "At sixteen tokens the local window needs a third as many comparisons in this toy model."
        ],
        "note": "Three slots include the current position in this counting convention."
      }
    },
    {
      "heading": "Use the answer-count rule in the math benchmark",
      "text": "The Mistral 7B paper uses eight-shot GSM8K prompts and maj@8, which means sampling eight completions and scoring the most frequent answer. Imagine four samples say 24, three say 26 and one says 20. The evaluation returns 24 even though the sample set is split. A single changed completion can make another candidate tie or overtake it.",
      "page": 3,
      "ref": "§3 · Results protocol",
      "after": "This measures the model with vote aggregation. A single completion has a different cost and can yield a different performance score.\n\nEach sample contributes a vote for its final answer. A change in one completion can move the winning total by two votes across the comparison because it takes one away from a candidate and gives one to its rival. Budget and selection rule are both part of the benchmark.",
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
          "The most frequent answer is 24 with four votes.",
          "Change one sample and 26 becomes the selected answer.",
          "Another sample increases the margin of the same new winner."
        ],
        "note": "These counts illustrate the protocol. They are not measured results or a claim about how ties were resolved."
      }
    },
    {
      "heading": "Use the right chart for the instruction variant",
      "text": "The chat adaptation comparison reports MT-Bench 6.84 plus or minus 0.07 for Mistral 7B Instruct and 6.65 for Llama 2 13B Chat. It also records a Chatbot Arena rating, which comes from another evaluation with a different scale. The base model’s Table 2 gives task results such as NQ and math, whose scores are answering a separate question.",
      "page": 4,
      "ref": "§4 · Table 3",
      "after": "A score depends on the checkpoint and protocol. The Arena score can also change as the participating systems and human comparisons evolve.\n\nRead the chart by knowing whether you are asking about the chat system or the pretrained reader. A higher instruct rating can reflect better conversational behavior even if a base math score is unchanged. Moving between these measures changes the kind of model and the kind of task.",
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
          "MT-Bench compares the chat-tuned models on its own scale.",
          "Chatbot Arena rating uses a distinct comparison system for the chat variants.",
          "Five-shot MMLU here comes from the separate base-model table."
        ],
        "note": "Frame units differ. Read the caption each time before comparing numbers."
      }
    }
  ]
}
