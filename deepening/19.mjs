export default {
  "reading": {
    "title": "The Ultra-Scale Playbook · Hugging Face Nanotron (method-level)",
    "url": "https://nanotron-ultrascale-playbook.static.hf.space/index.html",
    "lesson": "Compare the pipeline timelines and the zig-zag context allocation diagram. Our worked timeline isolates pipeline idle slots, while the context tiles show why Llama 3 pairs early and late source chunks."
  },
  "sections": [
    {
      "heading": "Count idle positions in a model pipeline",
      "text": "Split four layers into two device stages. A slice of the batch reaches stage two only after stage one has sent its activations. With one microbatch there is an idle stage at both ends. With five, the stages overlap on more slices.",
      "page": 12,
      "ref": "§3.3 · Figure 6 and pipeline scheduling",
      "after": "The same two idle slots account for a smaller share as more work fills the pipeline. Training also includes backward passes, device communication and memory constraints, omitted from this forward-only example.",
      "figure": {
        "label": "Microbatches",
        "min": 1,
        "max": 5,
        "step": 1,
        "value": 3,
        "h": 228,
        "alt": "Two device timelines overlap for additional microbatches, leaving fixed open slots at pipeline start and finish.",
        "note": "Each box marks one forward-stage time slot in the simplified two-device schedule.",
        draw(v,g){
         const {text,rect,line}=g
         const x=i=>142+i*71
         let art=text(323,30,'One tile per forward unit',24)
         for(const d of [0,1]){
           const y=63+d*63
           art+=text(79,y+28,'Device '+(d+1),21)
           for(let i=0;i<v+1;i++){
             const job=i-d+1, on=job>=1&&job<=v
             art+=rect(x(i),y,61,42,on?(d?'#c8f2e6':'#e6ddff'):'#f2f0f7',6)
               +text(x(i)+30,y+29,on?'M'+job:'Idle',21,on?(d?'#00796e':'#6746ce'):'#61667a')
             if(d===0&&on)art+=line(x(i)+61,y+40,x(i+1),y+63,'#aa94e9',2)
           }
         }
         return art+text(320,207,`Idle share ${Math.round(100/(v+1))}% of device slots`,23)
        },
        readout(v){
         return `${v} microbatches take ${v+1} forward steps. Two of the ${2*(v+1)} device slots are idle, or ${Math.round(100/(v+1))}%.`
        }
      }
    },
    {
      "heading": "Pair early and late chunks to balance a causal mask",
      "text": "In a causal sequence, early chunks have few predecessors and the last chunk has many. Give chunks 1–4 the toy costs 1, 2, 3 and 4. Consecutive pairs give loads 3 and 7. Mirrored pairs, 1 with 4 and 2 with 3, give five each.",
      "page": 11,
      "ref": "§3.3 · Context parallelism",
      "after": "More equal work assignments keep a slower device from holding up the rest. Real ranks must still exchange the key and value information needed to compute their local queries.",
      "figure": {
        "label": "Toy causal attention work",
        "kind": "tiles",
        "names": [
          "Device A",
          "Device B"
        ],
        "frames": [
          [
            3,
            7
          ],
          [
            4,
            6
          ],
          [
            5,
            5
          ]
        ],
        "captions": [
          "Consecutive chunks put 3 units on one device and 7 on the other.",
          "A different pairing narrows the difference to 4 and 6.",
          "The mirrored pairing gives each worker 5 units."
        ],
        "note": "Work units illustrate how causal prefixes can make later chunks heavier."
      }
    },
    {
      "heading": "Certify a longer window by checking two outcomes",
      "text": "At 8K the toy model solves eight short cases and two retrieval cases. After a context extension the needle count rises to eight but the short count drops to six. The report looks for full recovery on its short-context tests as well as perfect performance on its needle tests up to the extended length.",
      "page": 14,
      "ref": "§3.4.2 · Long-context pretraining",
      "after": "The later 8 and 8 snapshot satisfies both toy checks. Needle retrieval concentrates on finding a specific inserted item, leaving more complex use of evidence for additional evaluation.",
      "figure": {
        "label": "Two tests before extending",
        "kind": "tiles",
        "names": [
          "Short test",
          "Needle test"
        ],
        "frames": [
          [
            8,
            2
          ],
          [
            6,
            8
          ],
          [
            8,
            8
          ]
        ],
        "captions": [
          "The starting checkpoint solves eight short cases and two needle cases.",
          "The extended checkpoint finds eight needles but loses two short successes.",
          "The final checkpoint keeps eight needle successes and recovers the short score."
        ],
        "note": "Scores are invented. The report’s 405B long-context phase uses about 800B training tokens."
      }
    },
    {
      "heading": "Exclude shared formatting from a preference comparison",
      "text": "A preferred archive reply cites the right exception. A rejected reply ignores it. Both share message headers and an end marker, which the paper masks out in the preference loss. A separate likelihood term asks the model to assign probability to the chosen response itself.",
      "page": 16,
      "ref": "§4.1.4 · Direct Preference Optimization",
      "after": "A relative preference can improve as both answers become less likely, provided the rejected one drops faster. Adding the chosen likelihood term encourages a usable reply alongside that relative ordering.",
      "figure": {
        "label": "Which tokens carry preference",
        "kind": "tokens",
        "names": [
          "Header",
          "Answer A",
          "Answer B",
          "End"
        ],
        "frames": [
          [
            1,
            1,
            1,
            1
          ],
          [
            3,
            2,
            4,
            3
          ],
          [
            0,
            2,
            0,
            0
          ]
        ],
        "captions": [
          "Both sequences initially include the same wrappers.",
          "The paired signal uses the answer content and omits the common wrappers.",
          "The added objective supports the chosen answer on its own."
        ],
        "note": "The illustration tracks token participation in two objectives. The report uses 0.2 for the added likelihood coefficient."
      }
    },
    {
      "heading": "Compare model versions using more than one benchmark",
      "text": "Compare the 8B, 70B and 405B instruction models within each row. Five-shot MMLU gives 69.4, 83.6 and 87.3. Zero-shot MMLU with chain of thought gives 73.0, 86.0 and 88.6. The MMLU-Pro five-shot chain-of-thought comparison reports 48.3, 66.4 and 73.3.",
      "page": 3,
      "ref": "Table 2 · Instruction-tuned evaluation",
      "after": "The larger model runs better on the displayed comparisons. A raw gap between MMLU and MMLU-Pro changes the dataset and protocol, while a row-wise gap fixes both.",
      "figure": {
        "label": "Same model family, new probe",
        "kind": "bars",
        "names": [
          "8B",
          "70B",
          "405B"
        ],
        "frames": [
          [
            69.4,
            83.6,
            87.3
          ],
          [
            73.0,
            86.0,
            88.6
          ],
          [
            48.3,
            66.4,
            73.3
          ]
        ],
        "captions": [
          "Five-shot MMLU shows the instruction models at 69.4, 83.6 and 87.3.",
          "Zero-shot chain-of-thought MMLU gives 73.0, 86.0 and 88.6.",
          "MMLU-Pro five-shot chain of thought gives 48.3, 66.4 and 73.3."
        ],
        "note": "The values reproduce distinct rows of Table 2 under their named prompt settings."
      }
    }
  ]
}
