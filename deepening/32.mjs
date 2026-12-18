export default {
  "reading": {
    "title": "Ring Attention Explained · Coconut Mode",
    "url": "https://coconut-mode.com/posts/ring-attention/",
    "lesson": "Follow one colored K/V block as it moves across the GPU ring in the overlap animation. Our drawing keeps the query blocks still and shows which key group each device can process in every round."
  },
  "sections": [
    {
      "heading": "Track three source blocks through the ring",
      "text": "Our toy book is split into three chunks, A, B and C, with a device for each chunk’s queries. All devices start by drawing on their local keys and values. Rotate those blocks one seat forward, A to B, B to C and C to A. At the next round the query for chunk A sees keys from C. The query never changes device, and its running attention totals stay local even when the whole book is eventually consulted.\n\nEvery color visits A once by the last frame. Be careful to count the first round using its local source, which is a real attention calculation, rather than starting the count after the first transfer.",
      "page": 4,
      "ref": "§3 · Figure 2",
      "figure": {
        "label": "Ring round",
        "alt": "The visible source labels rotate around three devices while the query owners remain at fixed positions.",
        "note": "Toy three-device ring. Source block identity is shown by color.",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 266,
        draw(v,{text,tag,flow,path}){
          const owners=['A','B','C'],inks=['#235cb4','#6141c8','#00796e'],fills=['#dceaff','#e6ddff','#c8f2e6'];
          let art=text(320,30,'Queries stay · Keys and values rotate',24);
          for(let i=0;i<3;i++){
            const x=111+209*i,j=(i+4-v)%3;
            art+=tag(x,83,'Query '+owners[i],'#f2eef7','#292540',164,44,22)+tag(x,147,'Source '+owners[j],fills[j],inks[j],164,44,22);
            if(i<2)art+=flow(x+86,192,x+123,192,inks[j],3);
          }
          return art+path('M529 182 v35 H111 v-35','#a99bc9',2)+text(320,251,'Round '+v+' of 3',24);
        },
        readout(v){return ['A reads A, B reads B, and C reads C.','A reads C, B reads A, and C reads B.','A reads B, B reads C, and C reads A. Every query owner has now visited all sources.'][v-1];}
      },
      "after": "A host can compute on the source block already in hand while sending it onward and receiving the next. Unlike a scheme that copies every source block everywhere, the ring needs only a small number of blocks resident at any moment."
    },
    {
      "heading": "Merge weighted evidence after a block arrives out of order",
      "text": "Suppose blocks A and C give equal-sized key sets for the local query but different log scores. In this invented one-query example, A contributes value 4 with unnormalized mass 2 and C contributes value 10 with mass 1. After receiving both, keep the weighted sum 2 × 4 + 1 × 10 = 18 and the total mass 3. This yields an output of 6 regardless of which block arrived first.\n\nIf you normalize C alone, its output is 10. After A arrives, C contributes only one third of the total mass. That is why averaging 10 and 4 equally would overstate C’s influence.",
      "page": 6,
      "ref": "§3 · Algorithm 1",
      "figure": {
        "label": "Inspect accumulated evidence",
        "kind": "bars",
        "names": [
          "Weighted sum",
          "Total mass",
          "Output"
        ],
        "frames": [
          [
            10,
            1,
            10
          ],
          [
            18,
            3,
            6
          ],
          [
            24,
            4,
            6
          ]
        ],
        "captions": [
          "Start with C. Its one unit of mass times value 10 gives output 10.",
          "Add A, whose two units of mass contribute another 8 to the numerator.",
          "Let B add one unit of mass and value 6. The final mixture remains 6."
        ],
        "note": "Toy unnormalized masses on one common scale. A running maximum handles differing scales in the real implementation."
      },
      "after": "Average-of-averages would give equal influence to different block masses. The ring’s freedom to visit blocks in any sequence comes from combining numerators and denominators exactly."
    },
    {
      "heading": "Estimate how a link affects the minimum block size",
      "text": "For the paper’s simple overlap model, divide device arithmetic rate by one-way link bandwidth to get a token threshold. Suppose instead of a real accelerator we have a toy sustained rate of 240 billion operations a second. If the link carries 2 billion bytes a second, the threshold is about 120 tokens. At 1 billion bytes a second it is about 240 tokens. Doubling the block size may hide the transfer but consumes more memory.\n\nA threshold of 120 is an approximate minimum in this model, not a special legal sequence length. Smaller blocks may run on the system and simply expose more communication time.",
      "page": 5,
      "ref": "§3 · Table 2 and overlap bound",
      "figure": {
        "label": "Change the link bandwidth",
        "kind": "trace",
        "names": [
          "4 GB/s",
          "2 GB/s",
          "1 GB/s"
        ],
        "frames": [
          [
            60,
            null,
            null
          ],
          [
            60,
            120,
            null
          ],
          [
            60,
            120,
            240
          ]
        ],
        "captions": [
          "A four-billion-byte link gives a threshold of about 60 tokens.",
          "Halving bandwidth doubles the predicted threshold to 120.",
          "A one-billion-byte link needs about 240 tokens per block."
        ],
        "note": "Invented sustained numbers in decimal units. Real overlap also depends on scheduling and link contention."
      },
      "after": "This is a bound on when communication can hide under computation. It is not a guarantee that a given block size will fit or that a slower link adds no elapsed time."
    },
    {
      "heading": "Distinguish activation savings from parameter sharing",
      "text": "The ring shards token positions. If one host can retain activations for 64,000 positions at a particular model size, eight hosts can cover 512,000 in the schematic case because each keeps its own 64,000. They still need access to model weights and communicate blocks. The paper combines its position sharding with other techniques that separately spread weights, optimizer memory or compute across devices.\n\nThe example of eight shards gives each chip a piece with the same length as the isolated 64,000-token allocation. It does not duplicate the full 512,000-token sequence eight times.",
      "page": 7,
      "ref": "§5.1 · Table 3",
      "figure": {
        "label": "Scale sequence ownership",
        "kind": "bars",
        "names": [
          "Per device",
          "System total"
        ],
        "frames": [
          [
            64,
            64
          ],
          [
            64,
            256
          ],
          [
            64,
            512
          ]
        ],
        "captions": [
          "One hypothetical device owns 64,000 positions.",
          "Four devices each keep 64,000 positions, totaling 256,000.",
          "Eight devices can hold the 512,000-token layout in this toy ownership ledger."
        ],
        "note": "Numbers in thousands of tokens. The eight-device example parallels Table 3’s 3B A100 memory limit, without inferring a measured four-device result."
      },
      "after": "An observed attention capacity increase does not say how long the training step takes. An exact dense attention layer still has to compute and combine the allowed comparisons."
    },
    {
      "heading": "Ask what the long-context retrieval result proves",
      "text": "The authors fine-tune a LLaMA-13B model on 32 A100 GPUs with training context capped at 512,000 tokens by their budget. Their line-retrieval task inserts a number into a long input and checks whether the model can return it. This stresses finding one distant fact. It puts less pressure on combining evidence across multiple chapters or resolving contradictory details. A longer model context makes such tasks possible to test, but each task needs its own evidence.\n\nAn exact retrieval check can tell whether the inserted line remained accessible. To test synthesis, ask a separate question whose answer needs two separated facts and score whether both appear in the reasoning.",
      "page": 9,
      "ref": "§5.4 · Figure 3",
      "figure": {
        "label": "Follow a lookup evaluation",
        "kind": "tokens",
        "names": [
          "Long input",
          "Hidden ID",
          "Question",
          "Exact ID"
        ],
        "frames": [
          [
            2,
            4,
            0,
            0
          ],
          [
            2,
            4,
            2,
            0
          ],
          [
            2,
            4,
            2,
            2
          ]
        ],
        "captions": [
          "Plant a known identifier inside a long document.",
          "Ask for that identifier after the document enters the prompt.",
          "Count an exact return of the inserted number as a success."
        ],
        "note": "Schematic evaluation of line retrieval. No invented scores are shown."
      },
      "after": "Figure 3 illustrates strong retrieval at tested long lengths, separate from Table 3’s memory limit. To test general document reasoning, vary the number and relationships of facts needed to produce the answer."
    }
  ]
};
