export default {
  "reading": {
    "title": "Will we run out of data? · Epoch AI (method-level)",
    "url": "https://epoch.ai/publications/will-we-run-out-of-data-limits-of-llm-scaling-based-on-human-generated-data",
    "lesson": "Inspect Figure 4, where the toy data bottleneck flattens gains from extra training compute. Then compare our worked equal-compute allocations to see what changes once distinct documents are capped."
  },
  "sections": [
    {
      "heading": "Spend the same compute on a wider or longer training run",
      "text": "Fix the unique library at 100 million tokens and choose a toy budget equivalent to training an 8-million-parameter model over one pass. Compare three allocations. A width of 8 million parameters buys one pass. Halve that width and it buys two. Halve again and it buys four. The experiment varies both axes and compares loss, because a smaller width and more token visits can have competing effects.",
      "page": 5,
      "ref": "§5 · Figure 3",
      "after": "The best width is empirical. Figure 3’s curves contain many runs with the same unique data, yet different processing budgets and losses. Our three points share one compute budget and illustrate how to trace such a path through the broader experiment.\n\nWhen width halves and visits double, the point stays on the same toy cost curve. That makes the comparison about what the available compute buys. The chart says nothing about which width achieves the lowest loss until you train those configurations or consult the paper’s fitted and measured results.",
      "figure": {
        "label": "Allocation choice",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 233,
        "alt": "A point moves along an equal-compute curve between three model-size and epoch combinations.",
        "note": "The parameter times token approximation holds the example budget fixed. The toy curve represents cost and displays no measured loss.",
        draw(v,g){
         const {text,line,path,circle}=g
         const x=e=>117+101*e,y=m=>164-13*m
         const curve=Array.from({length:31},(_,i)=>{
           const e=1+i/10
           return (i?'L':'M')+x(e)+' '+y(8/e)
         }).join('')
         const e=[1,2,4][v-1], m=8/e
         return text(320,29,'Toy model width in millions',23)
           +line(186,166,538,166,'#d2cce5',2)+path(curve,'#6746ce',3)
           +[1,2,3,4].map(i=>text(x(i),191,i,21)).join('')
           +circle(x(e),y(m),9,'#00796e')+text(x(e)+37,y(m)+8,m+'M',21,'#00796e')
           +text(320,224,'Passes over 100 million unique tokens',22)
        },
        readout(v){
         const e=[1,2,4][v-1]
         return `Allocate ${8/e} million parameters and train for ${e} ${e===1?'epoch':'epochs'}. The parameter by token product stays fixed.`
        }
      }
    },
    {
      "heading": "See how early and late repeats differ in the fitted law",
      "text": "With 100 million distinct tokens and a repetition scale near 15, the effective amount is 100 million at one epoch. For four epochs, it is about 372 million from 400 million token visits. At sixteen epochs, the same equation estimates about 1,048 million from 1,600 million visits. The model gives later repeated passes less credit because learning additional information from the same source gets harder.",
      "page": 4,
      "ref": "§3.1 · Equation 5",
      "after": "It is a smooth forecast under this fit. The long-run loss can depart from that forecast in concrete training conditions.\n\nAt four epochs most of the visits still count toward the effective amount in the fitted calculation. Go to sixteen and compare how the gap grows faster than the first few visits suggest. The discount accumulates across repetitions even when each one still teaches the model something.",
      "figure": {
        "label": "Visits and effective data",
        "kind": "bars",
        "names": [
          "Visited M",
          "Effective M"
        ],
        "frames": [
          [
            100,
            100
          ],
          [
            400,
            372
          ],
          [
            1600,
            1048
          ]
        ],
        "captions": [
          "One epoch processes and receives credit for the whole unique corpus.",
          "At four epochs the fitted credit is still close to the number visited.",
          "At sixteen epochs the fitted equivalent is much smaller than actual processing volume."
        ],
        "note": "Numbers are rounded teaching calculations from the paper’s equation, using the fitted scale rounded to 15."
      }
    },
    {
      "heading": "Check a fit where training degrades",
      "text": "In the paper’s fixed-compute comparisons, moderate repetition can finish near fresh-data loss. At about 8.7 billion parameters, using roughly four epochs over 44 billion distinct tokens gives 0.5 percent higher validation loss than a run with about 178 billion unique tokens. Some much longer runs show validation loss rising during training, including one at around 44 epochs discussed in the text.",
      "page": 7,
      "ref": "§6 · Figure 5 and discussion",
      "after": "The fit estimates diminishing added information. It may seriously underestimate loss once very long repetition introduces destructive behavior beyond the fitted pattern.\n\nMeasure validation loss at the same checkpoints and under the same data split. If the latest checkpoint rises, a fit that expects further improvement cannot simply be treated as an observation. It is a signal to investigate what heavy repetition did in that run.",
      "figure": {
        "label": "One toy validation trajectory",
        "kind": "trace",
        "names": [
          "Early",
          "Midway",
          "Late"
        ],
        "frames": [
          [
            2.9,
            null,
            null
          ],
          [
            2.9,
            2.5,
            null
          ],
          [
            2.9,
            2.5,
            2.7
          ]
        ],
        "captions": [
          "Validation loss begins at a high value in this toy curve.",
          "It drops as early training learns from the unique and repeated material.",
          "The late rise contradicts a monotonic fitted improvement."
        ],
        "note": "This trajectory is schematic. The documented long-run failures are limitations of extrapolation, rather than values copied into the figure."
      }
    },
    {
      "heading": "Keep the comparison’s 84 billion visits fixed",
      "text": "The code-filling experiment trains 4.2-billion parameter models for 84 billion processed tokens. When only half that amount of natural-language data is available, one option repeats the 42-billion-token set twice and another mixes 42 billion language tokens with 42 billion new Python tokens. In the paper’s downstream suite, up to 50 percent code did not reduce the aggregate. The kinds of newly available examples differ substantially between those two options.",
      "page": 8,
      "ref": "§7 · Figure 6",
      "after": "The mix affects which tasks improve. In a study where code becomes most of the data, a drop on natural-language tasks need not imply a drop in programming skill.\n\nThe proportions in the last two frames give the model the same computational work on text of the same total size. The important replacement is the second batch of prose visits with fresh code. This makes it possible to ask which kind of experience the new text provided.",
      "figure": {
        "label": "Fill the same text budget",
        "kind": "shares",
        "names": [
          "Fresh prose",
          "Repeat prose",
          "Python"
        ],
        "frames": [
          [
            84,
            0,
            0
          ],
          [
            42,
            42,
            0
          ],
          [
            42,
            0,
            42
          ]
        ],
        "captions": [
          "With an available 84 billion tokens, there is no shortfall.",
          "With half as much prose, one strategy repeats it.",
          "Code filling supplies a different source for the missing half of the budget."
        ],
        "note": "The counts in billions follow the reported experimental setting. One playthrough reads a single pipeline at each stage."
      }
    },
    {
      "heading": "Compare tasks relative to their own difficulty",
      "text": "The paper averages many natural-language test settings, some with high scores by chance and some with low ones. Suppose one illustrative test has chance 50 and score 75, and another has chance 10 and score 55. Each closes half the distance from chance to 100 even though the raw scores differ. The authors rescale their downstream tasks before averaging to better reflect each task’s performance range.",
      "page": 8,
      "ref": "§7 · Figure 6 and Appendix K",
      "after": "This makes an aggregate easier to interpret, but it still weights the chosen tasks and setups. Look at the individual tasks for evidence about changes in a specific domain.\n\nOn the first task, the headroom is 50 points and the score gains 25 of them. On the second there are 90 points available and the gain is 45. The rescaling assigns equal credit in this toy case, even though the raw test scores remain different.",
      "figure": {
        "label": "Toy evaluation normalization",
        "kind": "bars",
        "names": [
          "Task A",
          "Task B"
        ],
        "frames": [
          [
            50,
            10
          ],
          [
            75,
            55
          ],
          [
            50,
            50
          ]
        ],
        "captions": [
          "The two tasks start with different chance levels.",
          "Raw evaluation scores differ by twenty points.",
          "After normalizing by the above-chance headroom, both close half the gap."
        ],
        "note": "The exact numbers demonstrate baseline normalization, while Figure 6 uses the authors’ actual tasks and evaluation settings."
      }
    }
  ]
}
