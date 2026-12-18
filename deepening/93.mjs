export default {
  "reading": {
    "title": "vLLM · How PagedAttention shares memory",
    "url": "https://vllm.ai/blog/2023-06-20-vllm",
    "lesson": "In the animated parallel-sampling example, follow the shared block references. Our exercise pauses at the instant one reply needs to write into the shared tail."
  },
  "sections": [
    {
      "heading": "Copy only the shared page that is about to change",
      "text": "Two completions share a six-token prompt. With four slots per page, both reference a full first page and a second page holding two tokens. Advance from the shared state to the first generated token of A, then the first of B. A gets a copied tail page because the old tail has two owners. B can update the original after A leaves it.\nAt the first write, branch A leaves the shared tail, so its old reference count drops. B can then write into the remaining original page without making another copy. This explains why the new page count is three in the pictured case and why copying the whole prompt would be wasteful.",
      "page": 7,
      "ref": "§4.4 · Figure 8, parallel sampling",
      "figure": {
        "label": "Branch progress",
        "alt": "A copied tail page appears and the two branches append distinct tokens.",
        "note": "The simplified pages show token identifiers in place of full key and value tensors.",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 248,
        draw(v, PI) {
          const rows=[['Shared page','p1','p2','p3','p4'],['Tail for B','p5','p6',v>=3?'B':'',''],['Tail for A',v>=2?'p5':'',v>=2?'p6':'',v>=2?'A':'','']]
          let svg=PI.text(320,29,'Physical pages')
          rows.forEach(([name,...tokens],i)=>{
            const y=71+i*57
            svg+=PI.text(25,y+7,name,22,'#202238',650,'start')
            tokens.forEach((t,k)=>{
              const fill=t==='A'||t==='B'?'#c7eadf':t?'#e4d8fa':'#f1eef6'
              svg+=PI.tag(245+k*91,y,t||'·',fill,'#403070',77,44,22)
            })
          })
          return svg+PI.text(320,233,v===1?'Both branches reference the same tail':'The copied tail can now diverge',21)
        },
        readout(v) {
          return ['Two physical pages. Each has two references.','A copies the shared tail and writes A. Three physical pages.','B uniquely owns the old tail and appends B. Still three physical pages.'][v-1]
        }
      },
      "after": "The immutable first page stays shared. Copy-on-write spends memory only where continuations actually need different content. When branch B begins to generate, it sees its own two prompt entries before appending B. The copy made by A is invisible to B’s cache lookup."
    },
    {
      "heading": "Recover an evicted sequence with a different resource",
      "text": "In an invented memory shortage a request has stored keys and values for eight tokens and needs to pause. One approach transfers its pages to CPU memory and copies them back when it resumes. Another discards the tensors and recomputes them by passing the preserved token sequence as a prompt. The source describes both recovery routes.\nStarting with eight occupied slots, a swap out moves eight token-equivalent records. Bringing them back moves eight again. The token sequence has not changed. Recomputing from that text instead avoids transferring the cache, but it repeats computations on the GPU when the request resumes.",
      "page": 8,
      "ref": "§4.5 · Swapping and recomputation",
      "figure": {
        "label": "Resource state",
        "kind": "bars",
        "names": [
          "GPU KV",
          "CPU KV",
          "Transfers"
        ],
        "frames": [
          [
            8,
            0,
            0
          ],
          [
            0,
            8,
            8
          ],
          [
            8,
            0,
            16
          ]
        ],
        "captions": [
          "On GPU, all eight token slots have stored key and value tensors.",
          "Swapping to CPU frees GPU cache space and moves eight token-equivalent slots.",
          "Copying back restores GPU residency and makes 16 token-equivalent slots of total transfer."
        ],
        "note": "The alternative recompute route retains token IDs and recreates tensors instead of storing CPU copies."
      },
      "after": "The recomputation route preserves the text already generated. Its cost depends on GPU compute, while swapping depends on transport bandwidth and memory."
    },
    {
      "heading": "Try the smallest page that covers a request",
      "text": "For a six-token request, four slots per page require two pages and leave two vacant slots. Eight slots also leave two vacant slots in one page. With sixteen slots the same request leaves ten empty. The paper’s block-size ablation shows why granular packing is only one part of the speed decision.\nSix useful slots fit in two pages of size four and one page of size eight, both leaving two vacancies. The larger page changes the number of address translations. A page of size sixteen gives fewer pages with much more unused space under this request length.",
      "page": 12,
      "ref": "§7.2 · Figure 18b, block size",
      "figure": {
        "label": "Page size",
        "kind": "bars",
        "names": [
          "Used",
          "Vacant",
          "Pages"
        ],
        "frames": [
          [
            6,
            2,
            2
          ],
          [
            6,
            2,
            1
          ],
          [
            6,
            10,
            1
          ]
        ],
        "captions": [
          "Four slots per page require two pages for six tokens.",
          "Eight slots fit one page with two slots unused.",
          "Sixteen slots fit one page and leave ten vacant."
        ],
        "note": "The bars mix counts of slots and pages, both displayed directly."
      },
      "after": "Smaller pages reduce internal waste in many workloads, while larger pages can make GPU access more efficient. Request lengths determine the trade-off."
    },
    {
      "heading": "Share prompts across parallel samples before counting capacity",
      "text": "A toy request uses a ten-token prompt and returns three alternatives, each adding one token. With four slots per page, storing each independently requires nine pages. Sharing the two full prompt pages and copying the third once per branch requires five, including the original tail one branch keeps.\nCompare the independent case by counting six full pages plus three tails. Sharing leaves two immutable full pages, which all three branches read. The separate tails remain because each continuation must write its own records. If a prompt ends precisely at a page boundary, the new tail pages can start empty.",
      "page": 7,
      "ref": "§4.4 · Figure 8",
      "figure": {
        "label": "Cache accounting",
        "kind": "bars",
        "names": [
          "Full prefix",
          "Tail pages"
        ],
        "frames": [
          [
            6,
            3
          ],
          [
            2,
            3
          ],
          [
            2,
            1
          ]
        ],
        "captions": [
          "Three independent samples would allocate six full prefix pages and three tail pages.",
          "Shared prefix allocation cuts the six full pages to two and keeps three tails after writing.",
          "Before any branch writes, one shared tail is sufficient."
        ],
        "note": "This arithmetic counts only the prompt and first generated token in an invented request."
      },
      "after": "The savings are largest for a long shared prefix and a small divergence. The kernel still reads the appropriate pages for each branch’s attention."
    },
    {
      "heading": "Compare kernel time with end-to-end service",
      "text": "The paper reports attention-kernel latency 20–26% above FasterTransformer in its microbenchmark. Suppose a toy request spends one quarter of its time on attention and the rest elsewhere. A 24% slower attention kernel increases total work on that request from 100 to 106 time units. Paging can still win system-wide if it enables bigger efficient batches.\nThe toy attention example adds six units to a hundred-unit request when only attention slows by 24%. Flexible allocation can still improve service throughput if more active requests fit on the GPU. That is why a faster service and a locally slower kernel can coexist.",
      "page": 12,
      "ref": "§7.1 · Figure 18a, kernel microbenchmark",
      "figure": {
        "label": "Toy latency breakdown",
        "kind": "shares",
        "names": [
          "Attention",
          "Other work"
        ],
        "frames": [
          [
            25,
            75
          ],
          [
            31,
            75
          ],
          [
            31,
            74
          ]
        ],
        "captions": [
          "Baseline attention accounts for 25 of 100 toy time units.",
          "A 24% rise in the attention component adds six total time units.",
          "Even a modest change elsewhere shifts the final comparison again."
        ],
        "note": "The paper’s measured range motivates the toy 24%. The request breakdown is invented."
      },
      "after": "A microbenchmark identifies a local cost. System comparisons also include concurrent requests, KV-cache capacity, and how many tokens the server can process together."
    }
  ]
}
