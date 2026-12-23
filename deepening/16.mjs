export default {
  "reading": {
    "title": "Will we run out of data? · Epoch AI (method-level)",
    "url": "https://epoch.ai/publications/will-we-run-out-of-data-limits-of-llm-scaling-based-on-human-generated-data",
    "lesson": "Inspect Figure 4, where the toy data bottleneck flattens gains from extra training compute. Then compare our worked equal-compute allocations to see what changes once distinct documents are capped."
  },
  "sections": [
    {
      "heading": "Spend the same compute on a wider or longer training run",
      "text": "Set a toy processing budget of 8 million parameters times 100 million token visits. One model uses all the unique text once. Halving the parameter count buys a second complete pass. Halving it again buys four passes.",
      "page": 5,
      "ref": "§5 · Figure 3",
      "after": "All choices use the same proxy for compute. To decide which allocation learns better you need validation loss. Figure 3 varies both axes so the tradeoff can be measured.",
      "figure": {
        "label": "Allocation choice",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 233,
        "alt": "A point moves along an equal-compute curve between three model-size and epoch combinations.",
        "note": "These toy allocations match the parameter-times-token product. The drawing does not estimate their loss.",
        draw(v,g){
         const {text,line,path,circle}=g
         const x=e=>117+101*e,y=m=>164-13*m
         const curve=Array.from({length:31},(_,i)=>{
           const e=1+i/10
           return (i?'L':'M')+x(e)+' '+y(8/e)
         }).join('')
         const e=[1,2,4][v-1], m=8/e
         return text(320,29,'Toy parameters in millions',23)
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
      "text": "Start at 100M effective tokens for one epoch. Use the rounded scale 15 and discount r repeated passes by 15 × (1 − exp(−r/15)). At r = 3 this adds about 2.72 effective passes. At r = 15 it adds about 9.48. Include the first pass before multiplying by 100M.",
      "page": 4,
      "ref": "§3.1 · Equation 5",
      "after": "The extra twelve actual passes from epochs four to sixteen produce only about 6.76 extra equivalent passes in this fit. A growing gap between processed and effective counts tracks diminishing returns under the model.",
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
          "At one epoch, both amounts are 100M.",
          "Four epochs process 400M and count as about 372M effective.",
          "Sixteen epochs process 1.6B and count as about 1.048B effective."
        ],
        "note": "Values are rounded from Equation 5 with a repetition scale of 15 and a toy corpus size."
      }
    },
    {
      "heading": "Check a fit where training degrades",
      "text": "Compare the 8.7B model at roughly four passes against a matched fresh-data schedule. The paper finds quite similar final loss. Extend the schedule far beyond that regime, and some measured trajectories turn upward. The three schematic points give a shape to watch for when following a run.",
      "page": 7,
      "ref": "§6 · Figure 5 and discussion",
      "after": "The fitted effective-data law describes diminishing gains. A late deterioration is a reason to verify against held-out data as a schedule changes, particularly if the planned epochs exceed those that supplied the fit.",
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
          "The illustrative model starts at loss 2.9.",
          "Held-out loss improves to 2.5 after useful training.",
          "It later rises to 2.7 in the schematic late-degradation case."
        ],
        "note": "The plotted losses 2.9, 2.5 and 2.7 are invented. The paper reports an actual degradation example near 44 epochs."
      }
    },
    {
      "heading": "Keep the comparison’s 84 billion visits fixed",
      "text": "The code-filling study processes 84B tokens with a 4.2B model. A fresh-prose baseline uses 84B language tokens. With only 42B distinct language tokens, one schedule repeats them. The mixed schedule reads the 42B language tokens and fills the rest of the budget with 42B Python tokens.",
      "page": 8,
      "ref": "§7 · Figure 6",
      "after": "Think of the last two configurations as giving the same budget a different second half. Repetition supplies familiar language. Mixing supplies fresh code. In the reported benchmark suite, up to half code retains the aggregate language-task performance.",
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
          "Use 84B language tokens in the unrestricted comparison.",
          "Repeat 42B language tokens to fill the same budget.",
          "Replace those repeated visits with 42B new code tokens."
        ],
        "note": "The shares are in billions of processed tokens and follow the study’s configurations."
      }
    },
    {
      "heading": "Compare tasks relative to their own difficulty",
      "text": "A test whose chance score is 50 and measured score is 75 closes 25 of the 50 available points above chance. A second test with chance 10 and measured score 55 closes 45 of 90 points. The two normalized results are both 50%.",
      "page": 8,
      "ref": "§7 · Figure 6 and Appendix K",
      "after": "The paper rescales scores before combining them to account for different baseline ranges. A shared average is useful for studying the overall recipe, while individual tasks can still go in opposite directions.",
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
          "The two chance scores are 50 and 10.",
          "Their measured scores are 75 and 55.",
          "Both close half the gap from chance to the best score."
        ],
        "note": "The two task baselines and scores are invented to show the normalization used in the comparison."
      }
    }
  ]
}
