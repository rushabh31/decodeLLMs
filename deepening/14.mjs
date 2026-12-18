export default {
  "reading": {
    "title": "Characterizing Emergent Phenomena in Large Language Models · Google Research",
    "url": "https://research.google/blog/characterizing-emergent-phenomena-in-large-language-models/",
    "lesson": "Find the small worked examples in the prompt graphic and then inspect the accuracy graphs for arithmetic, MMLU, and word context. Our examples separate target probability and task score while using the same outputs."
  },
  "sections": [
    {
      "heading": "Make a correct answer likelier before it wins",
      "text": "A toy arithmetic model must complete “13 + 8 =” with one of three options. The correct answer is 21. As training scale increases, raise its probability while keeping a common wrong answer at 45 percent. The negative log probability gets smaller immediately, but the top-choice accuracy on this one item stays at zero until 21 overtakes the leading distractor.",
      "page": 20,
      "ref": "Appendix A · Figure 5",
      "after": "The paper reports analogous evidence in selected tasks: loss can improve while downstream scores stay near random at particular tested scales. It explicitly leaves open what predicts the eventual change in task behavior.\n\nWatch the selected answer stay at 22 until the correct option’s probability passes the distractor’s. Meanwhile the probability assigned to 21 climbs at every step. That is why a chart of exact task scores and a chart of the model’s losses can tell different stories about the same outputs.",
      "figure": {
        "label": "Probability of 21 (%)",
        "min": 15,
        "max": 55,
        "step": 10,
        "value": 35,
        "h": 229,
        "alt": "Probability bars shift among three answers and the selected answer is marked by a ring.",
        "note": "This is a toy model of top-choice measurement, with ties awarded to 22. Appendix A studies actual probability and error curves for multiple tasks.",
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
      "text": "Each point in the paper’s scale plots represents a particular training run. One model can have more parameters and have been trained on fewer tokens, while another has fewer parameters but processes more text. For a rough illustration, Model A has 12 arbitrary parameter units and 2 data units. Model B has six parameter units and eight data units. The ordering flips when comparing their products as a compute proxy.",
      "page": 26,
      "ref": "Appendix D · Table 2",
      "after": "Real FLOP counts use published estimates where possible and depend on architecture and training. A claimed threshold in one unit cannot simply be relabeled in another.\n\nTry naming the larger model before and after switching the axis. Model A has more adjustable numbers, but B can spend those numbers across many more training tokens. If a claim only says “the larger model,” you need its chosen unit to know which one it means.",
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
          "Parameter count puts A above B.",
          "The data count instead puts B above A.",
          "The toy compute proxy is parameters times tokens and favors B."
        ],
        "note": "Numbers are invented and unit scales across frames differ. The paper gives model-family values in its appendix."
      }
    },
    {
      "heading": "Measure a prompting gain at a fixed size",
      "text": "Suppose a worked multi-step example makes a small model score 18 percent instead of 20 on a math task, while the same change raises a bigger model from 45 to 70. A comparison across sizes of the augmented condition alone mixes the model’s general improvement with the gain from the prompt. At each size, subtract the direct-prompt score from the worked-prompt score first.",
      "page": 5,
      "ref": "§4 · Figure 3",
      "after": "Figure 3 reports similar families of comparisons for prompting and fine-tuning methods. The benefit observed in each study depends on the examples, chosen task and underlying model.\n\nThe middle model gains seven points from worked prompts in the toy comparison. Its 37 percent result looks lower than the large model’s direct score, but that is a different question. The gain helps judge whether the technique itself works at that size.",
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
          "At the small size the worked examples reduce the toy score by two points.",
          "The middle size gains seven points from the same prompting change.",
          "At the largest size the toy gain is 25 points."
        ],
        "note": "The frames are an invented exercise illustrating a difference within each size."
      }
    },
    {
      "heading": "Keep one-shot results distinct from nearby protocols",
      "text": "The Word in Context task asks whether a word has the same sense in two sentences. “Bank” beside a river and “bank” that holds deposits should receive different-sense. Random guessing scores half on a balanced two-choice toy set. The paper notes that GPT-3 remained near chance in one-shot WiC at 175B and mentions a slightly higher few-shot development result that did not hold on the test server.",
      "page": 6,
      "ref": "§5 · Word in Context discussion",
      "after": "Those results are usefully distinct. A benchmark label can hide a change in prompt size or evaluation split that makes an apparent threshold difficult to compare.\n\nImagine that “bank” appears once in a river story and once in a finance story. Adding examples of the labeling rule can help one model interpret your instruction without making it more capable under the original one-shot test. Keep the prompt count stable when checking whether scale produces a lift.",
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
          "The cited one-shot result asks for the word’s sense relationship after one example.",
          "Adding more prompt examples changes the protocol and the development result.",
          "The paper checks whether the apparent few-shot gain holds on the test server."
        ],
        "note": "This diagram tracks evaluation choices. It does not treat the toy word example as one of the measured test cases."
      }
    },
    {
      "heading": "Keep the remaining unsolved tasks in view",
      "text": "A collection of tasks may include some graphs with visible improvements, some that improve only in the largest run and others near chance throughout. The paper keeps these categories in a BIG-Bench appendix and groups outcomes by task tags such as reasoning or social topics. A tag can describe more than one aspect of a task. Proportions across tags thus summarize different overlapping collections.",
      "page": 23,
      "ref": "Appendix E · Figure 8",
      "after": "A portfolio of curves supplies a better picture of where the evidence is selective. The unknown scales for tasks still near chance are not determined by the successful ones.\n\nThese categories give you a way to note an unfinished result. A flat line near chance could eventually turn upward, or the task might need different examples or a different method. The successful curves give clues about possibilities without determining when the remaining ones will change.",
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
          "At small scale only one invented task shows a recognizable advantage.",
          "An intermediate model improves that task while the others remain flat.",
          "One more task rises, while the last stays near its starting score."
        ],
        "note": "The toy values illustrate the pattern categories discussed in the appendix, without reproducing its measured proportions."
      }
    }
  ]
}
