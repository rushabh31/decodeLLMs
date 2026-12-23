export default {
  "reading": {
    "title": "vLLM · How PagedAttention shares memory",
    "url": "https://vllm.ai/blog/2023-06-20-vllm",
    "lesson": "In the animated parallel-sampling example, follow the shared block references. Our exercise pauses at the instant one reply needs to write into the shared tail."
  },
  "sections": [
    {
      "heading": "Copy only the shared page that is about to change",
      "text": "A prompt of six tokens occupies one full page and two slots of a second page. Branches A and B initially share both. A’s first write copies only the second page. B now owns the original tail and writes there. The example ends with three physical pages for both branches.",
      "page": 7,
      "ref": "§4.4 · Figure 8, parallel sampling",
      "figure": {
        "label": "Branch progress",
        "alt": "A copied tail page appears and the two branches append distinct tokens.",
        "note": "Tokens stand in for corresponding key and value tensors.",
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
      "after": "The full prefix page can remain shared after the tails diverge. The second copy is unnecessary once the original tail has one owner."
    },
    {
      "heading": "Recover an evicted sequence with a different resource",
      "text": "Cache eight past tokens on GPU. Swapping an interrupted request copies the eight-token-equivalent tensors to host memory and later brings them back, costing 16 token-equivalent slots of transfer. Recompute instead retains the token sequence and reconstructs the KV features on GPU without transferring those same tensors.",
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
          "The GPU holds eight token records.",
          "Swapping moves eight records to CPU memory.",
          "Resuming copies them back for 16 total records transferred."
        ],
        "note": "The eight-slot trace illustrates swapping. The paper also evaluates recomputation."
      },
      "after": "Swapping uses interconnect bandwidth and host memory. Recomputation spends GPU work, and either can be preferable under different load."
    },
    {
      "heading": "Try the smallest page that covers a request",
      "text": "Six tokens use two pages and two empty slots at block size four. At block size eight they also leave two slots, this time with one page table entry. At size sixteen they leave ten slots. Compare overhead from more blocks with waste inside larger blocks.",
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
          "At four slots per page, the request needs two pages.",
          "At eight slots per page, all six tokens fit in one page, with two slots unused.",
          "At sixteen slots per page, ten slots stay unused."
        ],
        "note": "These are invented page sizes and request occupancy counts."
      },
      "after": "The best block size is a system choice. One prompt’s unused-slot count describes only one part of the tradeoff."
    },
    {
      "heading": "Share prompts across parallel samples before counting capacity",
      "text": "Three completions of a ten-token prompt each use three four-slot pages after one new token. Fully separate storage uses nine pages. Sharing the first two and keeping one tail per branch uses five after the writes, while before any divergence only three shared pages are needed.",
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
          "Without sharing, store six full prefix pages and three tails.",
          "Share two full pages and keep three tails after the writes.",
          "Before writing, the prompt needs only one shared tail."
        ],
        "note": "These numbers omit page-table storage and count the physical pages for the invented sample."
      },
      "after": "For this allocation, each writing branch needs its own tail after it diverges. The first two full pages can stay shared through all three branches."
    },
    {
      "heading": "Compare kernel time with end-to-end service",
      "text": "The reported PagedAttention kernel takes about 20–26% longer than FasterTransformer’s in the microbenchmark. In a toy 100-unit job with 25 units of attention work, a 24% higher attention time gives 31 plus the other 75 for 106. A busy server can still achieve higher throughput when the memory design lets more requests run together.",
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
          "Start with attention using 25 of 100 units.",
          "The 24% kernel overhead adds six work units.",
          "Other components can change the combined result again."
        ],
        "note": "The component overhead range is reported. Total-unit computations describe the toy request."
      },
      "after": "Component latency does not determine end-to-end system throughput without the number and type of requests served."
    }
  ]
}
