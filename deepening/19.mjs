export default {
  "reading": {
    "title": "The Ultra-Scale Playbook · Hugging Face Nanotron (method-level)",
    "url": "https://nanotron-ultrascale-playbook.static.hf.space/index.html",
    "lesson": "Compare the pipeline timelines and the zig-zag context allocation diagram. Our worked timeline isolates pipeline idle slots, while the context tiles show why Llama 3 pairs early and late source chunks."
  },
  "sections": [
    {
      "heading": "Count idle positions in a model pipeline",
      "text": "Split four layers into two stages, one on each device. A microbatch is one slice of the current training batch. The second stage cannot work on a slice until the first has produced its activations. Increase the number of slices from one to five and see how the stages fill. In this forward-only toy pipeline, there are always two directed idle slots across the start and end.",
      "page": 12,
      "ref": "§3.3 · Figure 6 and pipeline scheduling",
      "after": "The same idle cost takes up a smaller share of the timeline as more microbatches run. Actual training schedules include backward computation, activation memory and communication, so the paper’s pipeline is more complex.\n\nCount empty tiles at each end as you increase microbatches. The first waiting slot belongs to the second device, which has no completed activation yet. The last belongs to the first device, which has finished its part. More slices increase the filled middle.",
      "figure": {
        "label": "Microbatches",
        "min": 1,
        "max": 5,
        "step": 1,
        "value": 3,
        "h": 228,
        "alt": "Two device timelines overlap for additional microbatches, leaving fixed open slots at pipeline start and finish.",
        "note": "A filled tile is one unit of computation. The paper’s larger pipeline accounts for forward and backward chunks and interleaving.",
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
      "text": "At the beginning of a sequence, causal attention can compare with only a short prefix. Later chunks have longer prefixes and more active comparisons. Suppose toy chunks one through four need roughly one, two, three and four units of work, based on the amount of preceding text. The paper assigns mirrored chunks to the same device. Pairing one with four and two with three gives five units each in this model.",
      "page": 11,
      "ref": "§3.3 · Context parallelism",
      "after": "The implementation carries sequence partitions without blocking distant attention. It gathers keys and values across context ranks before calculating outputs for local queries.\n\nWith adjacent pairing, a device receives the easy beginning while another gets the work near the end. Mirrored pairing mixes the difficulty. This allocation is useful specifically because the causal mask, which hides future tokens, gives later positions more allowed comparisons.",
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
          "Assigning adjacent chunks one and two to A produces a three-versus-seven split.",
          "A staggered assignment of one and three improves the balance to four versus six.",
          "Mirror pairing gives five units to each device."
        ],
        "note": "The units illustrate relative work from an expanding prefix. Real workloads depend on masks and chunk boundaries."
      }
    },
    {
      "heading": "Certify a longer window by checking two outcomes",
      "text": "Llama 3’s long-context phase expands from roughly 8K to 128K in six stages. To decide whether a stage has adapted, the paper checks whether the model recovers its short-context scores and solves needle-in-a-haystack cases up to the new maximum length. Suppose a toy 16K stage retrieves distant text but its original short-context score steadily falls.",
      "page": 14,
      "ref": "§3.4.2 · Long-context pretraining",
      "after": "The long-context gain alone would not meet the study’s two checks. Testing ordinary short requests as well as synthetic retrieval helps detect a trade-off introduced by the curriculum.\n\nThe long-context phase checks both new retrieval and preservation of earlier skills. Imagine a system that recovers the distant clause but stops giving reliable explanations on one-page excerpts. Comparing both tests tells you it has not yet met the study’s criterion for moving on.",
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
          "The toy starting model is strong on short tasks and weak at distant retrieval.",
          "A first checkpoint improves distant retrieval but hurts short performance.",
          "The stage is accepted after the short-context score also returns."
        ],
        "note": "Invented tile counts. The reported 405B long-context phase uses about 800B training tokens."
      }
    },
    {
      "heading": "Exclude shared formatting from a preference comparison",
      "text": "Suppose a good archive reply and a worse reply contain the same assistant header and end marker. Llama 3 masks formatting tokens out of the preference loss for both replies. That focuses the pair signal on the different content. The paper also adds a scaled likelihood term on the chosen sequence to reduce the chance that its overall probability slips while its relative advantage grows.",
      "page": 16,
      "ref": "§4.1.4 · Direct Preference Optimization",
      "after": "The preference term and chosen-answer term can push on different goals. One separates a pair, while the other continues asking for a good answer by itself.\n\nFormatting chips mark positions such as message boundaries. The chosen and rejected replies can share them exactly. Removing them from one comparison focuses attention on the differences the reviewer judged. A separate likelihood term can reinforce good output text that might otherwise lose absolute probability.",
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
          "Both replies share header and termination tokens.",
          "The preference calculation ignores those common formatting tokens in both answers.",
          "An additional chosen-answer likelihood term supports the preferred response."
        ],
        "note": "The coloring tracks inputs to two different losses. The paper’s extra coefficient is 0.2 in its reported setup."
      }
    },
    {
      "heading": "Compare model versions using more than one benchmark",
      "text": "Table 2 reports a five-shot MMLU gain from 69.4 to 83.6 to 87.3 across the 8B, 70B and 405B instruction variants. MMLU-Pro, using five-shot chain of thought in that table, reports 48.3, 66.4 and 73.3. The intervals between successive sizes are not equal, and the test format changes between these rows. Use the named model version and prompt setup when quoting a score.",
      "page": 3,
      "ref": "Table 2 · Instruction-tuned evaluation",
      "after": "These comparisons characterize the instruction variants, not base checkpoints or the developing vision and speech extensions. When choosing a model, track which tasks benefit at your serving budget.\n\nThe curves use the same names for the model family but different measurement rows. The more demanding evaluation changes the apparent value of moving from one size to the next. Pick the task row that resembles your actual use and still check fresh archive questions.",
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
          "MMLU five-shot gives the reported general-subject ordering.",
          "Zero-shot MMLU with chain of thought changes the prompt and the scores.",
          "MMLU-Pro uses another question set and a five-shot reasoning setup."
        ],
        "note": "All values are reported in Table 2. Each frame is a separate protocol."
      }
    }
  ]
}
