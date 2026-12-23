export default {
  "reading": {
    "title": "Characterizing Emergent Phenomena in Large Language Models · Google Research",
    "url": "https://research.google/blog/characterizing-emergent-phenomena-in-large-language-models/",
    "lesson": "Find the small worked examples in the prompt graphic and then inspect the accuracy graphs for arithmetic, MMLU, and word context. Our examples separate target probability and task score while using the same outputs."
  },
  "sections": [
    {
      "heading": "Make a correct answer likelier before it wins",
      "text": "For “13 + 8,” assign some probability to 21, the right answer, and 45% to 22. As the toy probability for 21 rises, its negative log probability falls before it becomes the highest. The displayed answer switches only when it passes the competing 45%.",
      "page": 20,
      "ref": "Appendix A · Figure 5",
      "after": "Read the loss first and the chosen answer second. At a tie the example gives the choice to 22. Both quantities come from the same distribution. Measuring only the selected answer throws out movement toward the correct alternative.",
      "figure": {
        "label": "Probability of 21 (%)",
        "min": 15,
        "max": 55,
        "step": 10,
        "value": 35,
        "h": 229,
        "alt": "Probability bars shift among three answers and the selected answer is marked by a ring.",
        "note": "The distractor stays fixed at 45%. Ties favor 22 in this toy distribution.",
        draw(v,g){
         const {text,rect,circle}=g
         const vals=[v,45,55-v],labels=['21 · correct','22','20']
         const best=v>45?0:1
         return text(320,34,'Candidate probability',24)
           +vals.map((p,i)=>{
             const y=54+i*42, ink=i===0?'#00796e':'#6746ce'
             return text(95,y+24,labels[i],22,ink)
              +rect(181,y,344,28,'#f2edff',5)+rect(181,y,p*5.8,28,ink,5)
              +text(560,y+23,p+'%',22)
              +(best===i?circle(605,y+14,8,'none','#00796e',3):'')
           }).join('')
           +text(320,221,`Top answer ${best===0?'21':'22'} · loss ${(-Math.log(v/100)).toFixed(2)}`,23)
        },
        readout(v){
         return `The probability of 21 is ${v}%, and its loss is ${(-Math.log(v/100)).toFixed(2)}. The chosen answer is ${v>45?'21':'22'}.`
        }
      }
    },
    {
      "heading": "Choose the scale axis before reading a threshold",
      "text": "A has 12 parameter units and reads 2 units of data. B has 6 parameters and reads 8 data units. Multiply the two to make a rough training cost proxy. A gives 24, while B gives 48.",
      "page": 26,
      "ref": "Appendix C · Table 2",
      "after": "The ordering flips because one measure counts weights while the other can reflect how long they are used in training. Report the axis before you say which point is larger.",
      "figure": {
        "label": "Which run is bigger?",
        "kind": "bars",
        "names": [
          "Model A",
          "Model B"
        ],
        "frames": [
          [
            12,
            6
          ],
          [
            2,
            8
          ],
          [
            24,
            48
          ]
        ],
        "captions": [
          "A has twice the parameter units.",
          "B reads four times as much training data.",
          "B’s proxy cost is 48 versus A’s 24."
        ],
        "note": "All units are invented. The third frame uses the parameter-times-data product."
      }
    },
    {
      "heading": "Measure a prompting gain at a fixed size",
      "text": "Compare a standard prompt with a worked prompt for each made-up model. At the first size, calculate 18 − 20 = −2 percentage points. With the middle model compute 37 − 30 = 7. At the largest compute 70 − 45 = 25.",
      "page": 5,
      "ref": "§4 · Figure 3",
      "after": "The largest worked score includes a general improvement at the new size. Subtracting the ordinary score at the same size estimates the additional gain in that context.",
      "figure": {
        "label": "Baseline and augmentation",
        "kind": "bars",
        "names": [
          "Direct",
          "Worked steps"
        ],
        "frames": [
          [
            20,
            18
          ],
          [
            30,
            37
          ],
          [
            45,
            70
          ]
        ],
        "captions": [
          "Small: the worked example costs two points.",
          "Middle: the worked example adds seven points.",
          "Large: the worked example adds 25 points."
        ],
        "note": "Both series are invented accuracies in percent."
      }
    },
    {
      "heading": "Keep one-shot results distinct from nearby protocols",
      "text": "In Word in Context, river “bank” and money “bank” refer to different senses. A balanced two-class exercise puts blind guessing at 50%. The paper notes that GPT-3 stayed near chance in one-shot WiC at 175B, while a better few-shot development result did not carry over to its test server.",
      "page": 6,
      "ref": "§5 · Word in Context discussion",
      "after": "Check both the number of examples in the prompt and the evaluation split. Moving from one-shot test examples to few-shot development examples changes the comparison twice.",
      "figure": {
        "label": "WiC protocol ledger",
        "kind": "tokens",
        "names": [
          "Same word",
          "Sense",
          "1 shot",
          "Dev",
          "Test"
        ],
        "frames": [
          [
            1,
            2,
            4,
            0,
            0
          ],
          [
            1,
            2,
            0,
            4,
            0
          ],
          [
            1,
            2,
            0,
            0,
            4
          ]
        ],
        "captions": [
          "One-shot evaluation uses one prompt demonstration.",
          "The few-shot development comparison uses more examples.",
          "The test result checks whether that improvement holds independently."
        ],
        "note": "The word “bank” illustrates the task. It is not a claim about which sentences appeared in the evaluation."
      }
    },
    {
      "heading": "Keep the remaining unsolved tasks in view",
      "text": "Read through the BIG-Bench appendix and notice that some tasks improve early, some only at high scale and some remain near chance. The toy bars count those outcomes in three illustrative collections. Topic tags can overlap, letting a reasoning task also contribute to a social category.",
      "page": 23,
      "ref": "Appendix A.3 · Figure 8",
      "after": "The high-scale gains are only one part of this inventory. Include the tasks still near baseline when describing how far scaling took the tested models.",
      "figure": {
        "label": "Three kinds of toy trajectory",
        "kind": "bars",
        "names": [
          "Early rise",
          "Late rise",
          "Near chance"
        ],
        "frames": [
          [
            6,
            2,
            2
          ],
          [
            8,
            2,
            2
          ],
          [
            9,
            8,
            2
          ]
        ],
        "captions": [
          "The first group has six early gains and two in each other class.",
          "The next group adds two early gains.",
          "The final group includes a larger count of late gains and still has two near chance."
        ],
        "note": "The counts are made-up to show different patterns. They do not reproduce the measured proportions."
      }
    }
  ]
}
