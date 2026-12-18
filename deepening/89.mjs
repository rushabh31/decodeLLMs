export default {
  "reading": {
    "title": "LIMO · Overview and original v1 resources",
    "url": "https://github.com/GAIR-NLP/LIMO#overview",
    "lesson": "Compare the 100,000- and 800-example runs in the project overview’s AIME24 chart. The exercise below opens one of the curation decisions behind the smaller training set."
  },
  "sections": [
    {
      "heading": "Reconstruct the score used to rank candidate traces",
      "text": "The authors weighted four proxies for reasoning trace quality. In this invented comparison, one solution uses frequent validation words, another has more connective phrases, and a third scores evenly across dimensions. Move between traces to track how the weighted components produce different totals. Scores for the four inputs are simplified values from zero to one.\nCalculate one trace’s weighted score by multiplying each subscore by its weight and adding contributions. Two candidates can have the same total even when one emphasizes explanatory links and the other distributes its strengths evenly. A tie leaves room to inspect which has the clearer mathematical justification.",
      "page": 5,
      "ref": "§3.1.2 · Reasoning chain construction",
      "figure": {
        "label": "Candidate trace",
        "alt": "Four weighted subscore bars change for each candidate.",
        "note": "The four weights reproduce the paper’s scoring scheme. The subscore inputs are invented.",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 236,
        draw(v, PI) {
          const rows=[[0.5,1,.4,.4],[.7,.3,.4,1],[.62,.62,.62,.62]]
          const names=['Length','Validation','Exploration','Connections']
          const weights=[.30,.20,.25,.25]
          let svg=PI.text(318,27,'Weighted contribution to ranking')
          rows[v-1].forEach((val,i)=>{
            const y=55+i*43
            const width=val*weights[i]*1020
            svg+=PI.text(27,y+5,names[i],22,'#202238',650,'start')
            svg+=PI.rect(193,y-16,306,26,'#f0edf5',5)
            svg+=PI.rect(193,y-16,width,26,'#a890ea',5)
            svg+=PI.text(554,y+5,(val*weights[i]).toFixed(3),21)
          })
          return svg
        },
        readout(v) {
          const totals=[.55,.62,.62]
          return `Candidate ${v} has total ${totals[v-1].toFixed(2)}. ${v===1 ? 'Validation alone does not win.' : 'Candidates 2 and 3 tie with different component profiles.'}`
        }
      },
      "after": "The calculation prioritizes candidates for review. Words such as “verify” can occur even when the actual algebra is wrong. The second and third candidates tie. One reaches that score through strong connective language, and the other earns the same score by distributing its strengths more evenly."
    },
    {
      "heading": "Separate a problem’s difficulty from a trace’s quality",
      "text": "A toy problem asks for the sum of the first ten odd numbers. A shallow model tries four times and fails each time. A stronger reference model succeeds in two of 32 draws, so the problem meets the paper’s two-pass rule for one pool. A candidate trace still needs a sound argument, such as showing how each odd number enlarges a perfect square.\nThe two stages answer different questions. The first removes prompts a smaller model solves quickly. The second looks for a few successful advanced attempts that could supply useful demonstrations. Reaching the review stage means a question qualifies for closer inspection. It says nothing yet about the correctness of any particular generated proof.",
      "page": 4,
      "ref": "§3.1.1 · Two difficulty filters",
      "figure": {
        "label": "Selection stage",
        "kind": "tokens",
        "names": [
          "Pool",
          "Weak 0/4",
          "Strong 2/32",
          "Review"
        ],
        "frames": [
          [
            4,
            0,
            0,
            0
          ],
          [
            2,
            2,
            0,
            0
          ],
          [
            2,
            2,
            2,
            4
          ]
        ],
        "captions": [
          "The candidate enters the pool without a quality label.",
          "Zero successes out of four means it survives the weak-model filter.",
          "Two strong successes place it in the difficult band for review."
        ],
        "note": "Counts used in the figure are invented. The paper retains 1–3 stronger successes in 32."
      },
      "after": "The filter identifies problems a particular weaker model rarely solves while allowing the stronger model to provide successful examples. This says little about whether any specific trace is instructive."
    },
    {
      "heading": "Vary the backbone with the same fine-tuning data",
      "text": "In Figure 6 the paper trains different sizes of the Qwen2.5-Instruct family on the same 800 examples. Reported AIME24 accuracy rises from 2.5% at 3B to 63.3% at 32B and 68.3% at 72B. For MATH500 the reported 32B and 72B values are 95.6% and 94.8%.\nChanging the backbone means changing the model to which the same fine-tuning examples are applied. The AIME curve shows a broad improvement across the displayed sizes. MATH500 can have a different shape once values approach the top of its scale. Read the two tests as different measures of the resulting skill.",
      "page": 9,
      "ref": "§6.3.4 · Figure 6",
      "figure": {
        "label": "Backbone size",
        "kind": "trace",
        "names": [
          "3B",
          "32B",
          "72B"
        ],
        "frames": [
          [
            2.5,
            null,
            null
          ],
          [
            2.5,
            63.3,
            null
          ],
          [
            2.5,
            63.3,
            68.3
          ]
        ],
        "captions": [
          "The 3B backbone gives 2.5% on AIME24.",
          "The same training recipe gives 63.3% at 32B.",
          "The 72B model reaches 68.3% on this exam."
        ],
        "note": "The graph follows reported AIME24 percentages for three selected sizes."
      },
      "after": "A fixed fine-tuning set does not make the models identical before adaptation. These comparisons measure how the entire recipe works for each backbone."
    },
    {
      "heading": "Read a curation ablation under controlled size",
      "text": "The authors compare 500-example sets at differing difficulty levels and generate solutions with DeepSeek-R1 for each. Their Advanced-500 run reaches 51.5% on AIME2024 and 91.2% on MATH500. If an imagined larger archive mixes easy answers with difficult examples, its raw size alone does not predict whether it supplies the useful reasoning patterns.\nKeeping all three training sets at 500 examples prevents the largest batch from automatically having the most data. The advanced-set result suggests the kind of mathematics exercised also matters. There can still be differences in topic mix or the teacher traces, so this comparison is informative without being a perfect single-variable experiment.",
      "page": 8,
      "ref": "§6.3.2 · Figure 4",
      "figure": {
        "label": "Reported Advanced-500",
        "kind": "bars",
        "names": [
          "AIME24 %",
          "MATH500 %"
        ],
        "frames": [
          [
            0,
            0
          ],
          [
            51.5,
            0
          ],
          [
            51.5,
            91.2
          ]
        ],
        "captions": [
          "Both benchmark outcomes start hidden so the training condition stays fixed.",
          "Reveal the reported AIME2024 result of 51.5%.",
          "Reveal 91.2% on MATH500 from the same trained model."
        ],
        "note": "Zero in a hidden row means unrevealed, before the reported value appears."
      },
      "after": "The three real training sets each have 500 problems. The difference in outcomes supports problem selection within this experiment, with benchmark specificity still relevant."
    },
    {
      "heading": "Spot an overlap a text filter could miss",
      "text": "The paper removes benchmark overlaps using n-gram matching, where an n-gram is a short sequence of adjacent words. An invented benchmark item asks for the product of two integers listed in a certain order. A verbatim copy can have strong overlap. A paraphrase with reversed order can ask the same mathematical question despite sharing fewer word sequences.\nAn n-gram is a run of adjacent words or tokens. Reordering the same problem can break many matches even when its underlying equation is unchanged. For checking independence in a research evaluation, use textual deduplication and also ask whether benchmark questions can be reconstructed from very similar sources.",
      "page": 4,
      "ref": "§3.1.1 · Deduplication against evaluation benchmarks",
      "figure": {
        "label": "Training copy",
        "kind": "tiles",
        "names": [
          "Shared spans",
          "Same task"
        ],
        "frames": [
          [
            8,
            1
          ],
          [
            4,
            1
          ],
          [
            1,
            1
          ]
        ],
        "captions": [
          "Verbatim reuse can light up all eight toy shared word spans.",
          "A small wording and ordering change reduces hits while retaining the task.",
          "A paraphrase can leave a single matching span behind."
        ],
        "note": "The span counts are invented. The unit is a short word sequence."
      },
      "after": "A string check is useful for copy removal. Broader semantic or mathematical equivalence requires separate analysis, so the reported procedure does not certify all kinds of independence."
    }
  ]
}
