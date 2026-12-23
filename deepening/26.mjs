export default {
  "reading": {
    "title": "Sliding Window Attention · illustrated method guide",
    "url": "https://www.abhik.xyz/concepts/attention/sliding-window-attention",
    "lesson": "Switch between causal and symmetric windows and inspect the direct keys. Our Gemma 2 walkthrough keeps the causal setting and follows one distant clue through an intervening layer."
  },
  "sections": [
    {
      "heading": "Can a distant holiday notice reach a local layer?",
      "text": "Put “holiday” at position 1 and “open” at 6. A local window of width three lets position 6 use 4, 5 and 6. An earlier global layer can give the state at position 5 the holiday information from position 1. The later local read has a possible path through 5.",
      "page": 2,
      "ref": "§2 · Local sliding window and global attention",
      "figure": {
        "label": "Inspect a layer",
        "alt": "The far holiday clue cannot enter through the first local window, then gains a direct route into a globally updated state and an indirect route to the local query.",
        "note": "This six-token example draws possible paths, without claiming the model learns to use every allowed link.",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 264,
        draw(v,{text,tag,rect,flow}){
          const active=v===2?[0,1,2,3,4]:[3,4,5],names=['Holiday','hours','may','vary','we','open'],qx=v===2?467:566;
          let art=text(320,29,['Local attention at “open”','Global attention at “we”','Local attention at “open”'][v-1],24);
          for(let i=0;i<6;i++){
            const x=71+99*i,yes=active.includes(i);
            const carriesClue=(v===2&&i===0)||(v===3&&i===4);
            art+=tag(x,87,names[i],carriesClue?'#c8f2e6':yes?'#dbeaff':'#f2eef7',carriesClue?'#00796e':yes?'#235cb4':'#686982',95,44,20);
            if(yes)art+=flow(x,114,qx,169,carriesClue?'#00796e':'#6141c8',carriesClue?4:2);
          }
          art+=tag(qx===566?504:467,198,v===2?'State at “we”':'State at “open”','#e7defa','#6141c8',218,45,23);
          return art+text(320,249,['No direct route from position 1','The holiday clue can enter position 5','Position 5 can now carry the old clue'][v-1],22,'#00796e');
        },
        readout(v){return ['Position 6 reads only positions 4–6. The holiday token has no direct edge.','Global position 5 reads positions 1–5, including the holiday clue.','Position 6 can read the updated position 5, which may carry information from position 1.'][v-1];}
      },
      "after": "The path carries an updated state rather than a direct edge back to the holiday token. It stays causal at both steps."
    },
    {
      "heading": "Estimate the effect of shrinking only the local window",
      "text": "Shrink the 9B inference local span from 4,096 to 2,048 to 1,024 while leaving global self-attention at 8,192. Table 10 reports perplexities of 1.63, 1.63 and 1.64 on its validation test.",
      "page": 5,
      "ref": "§5 · Table 10",
      "figure": {
        "label": "Set local window width",
        "kind": "bars",
        "names": [
          "Local keys",
          "Global keys"
        ],
        "frames": [
          [
            4096,
            8192
          ],
          [
            2048,
            8192
          ],
          [
            1024,
            8192
          ]
        ],
        "captions": [
          "Local and global limits start at 4,096 and 8,192.",
          "Halve the local span without changing the global one.",
          "Quarter the original local span and hold global attention fixed."
        ],
        "note": "The bars count key positions, while perplexity values come from the report’s separate validation measurement."
      },
      "after": "The count of available keys falls much more sharply than the measured score changes here. An application that routinely needs many distant details deserves its own context test."
    },
    {
      "heading": "Distinguish a stable test score from a high one",
      "text": "Spread across twelve MMLU scoring and prompt conditions tells you how sensitive scores are to format in this comparison. The reported standard deviations are 2.1 points for 2B, 0.9 for 9B and 1.0 for 27B.",
      "page": 5,
      "ref": "§5 · Table 11",
      "figure": {
        "label": "Reveal another model",
        "kind": "trace",
        "names": [
          "Gemma 2B",
          "Gemma 9B",
          "Gemma 27B"
        ],
        "frames": [
          [
            2.1,
            null,
            null
          ],
          [
            2.1,
            0.9,
            null
          ],
          [
            2.1,
            0.9,
            1
          ]
        ],
        "captions": [
          "The 2B model reports 2.1 points of spread.",
          "The 9B model reports 0.9.",
          "The 27B model reports 1.0."
        ],
        "note": "The values are standard deviations in score points across evaluated configurations."
      },
      "after": "A larger standard deviation gives a wider spread around the mean. It cannot tell you whether that mean was higher or lower, which is a different part of the measurement."
    },
    {
      "heading": "See how soft-capping changes the relative odds of two answers",
      "text": "Two toy logits of 40 and 30 differ by 10 and give odds exp(10). A cap of 50 transforms them to about 33.20 and 26.85. A cap of 30 applied to the original numbers yields 26.10 and 22.85, whose difference gives odds near 26 to one.",
      "page": 2,
      "ref": "§2 · Logit soft-capping",
      "figure": {
        "label": "Compare raw and capped scores",
        "kind": "bars",
        "names": [
          "Favored",
          "Alternative"
        ],
        "frames": [
          [
            40,
            30
          ],
          [
            33.20,
            26.85
          ],
          [
            26.10,
            22.85
          ]
        ],
        "captions": [
          "The uncapped difference is 10.",
          "The attention cap of 50 reduces it to about 6.35.",
          "The final output cap of 30 reduces it to about 3.25."
        ],
        "note": "The scores are invented. The 50 and 30 caps come from the two uses in the paper."
      },
      "after": "Apply each cap separately to the raw pair. Both retain the order because tanh is monotonic, while the final-score cap produces the smaller odds ratio."
    },
    {
      "heading": "Audit whether a chat tune also helps the base task",
      "text": "Compare base and instruction-tuned siblings on few-shot MMLU. At 2B the scores read 52.2 and 56.1. At 9B they are 71.3 and 72.3, and at 27B they are 75.2 and 76.2. The report also gives larger gains on the MBPP Python test.",
      "page": 8,
      "ref": "§6.2 · Table 17",
      "figure": {
        "label": "Compare model sizes",
        "kind": "bars",
        "names": [
          "Pretrained",
          "Instruction"
        ],
        "frames": [
          [
            52.2,
            56.1
          ],
          [
            71.3,
            72.3
          ],
          [
            75.2,
            76.2
          ]
        ],
        "captions": [
          "At 2B the scores are 52.2 and 56.1.",
          "At 9B they are 71.3 and 72.3.",
          "At 27B they are 75.2 and 76.2."
        ],
        "note": "Each frame shows the paper’s matched base and instruction-tuned comparison."
      },
      "after": "A multiple-choice prompt still requires the model to use its format appropriately. The report points out that post-training can improve following that format in addition to conversational behavior."
    }
  ]
};
