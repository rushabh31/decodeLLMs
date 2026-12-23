export default {
  "reading": {
    "title": "Prompt Engineering Guide · Zero-Shot CoT illustration",
    "url": "https://www.promptingguide.ai/techniques/cot",
    "lesson": "Compare the two responses in the zero-shot illustration and spot the first arithmetic difference. Our diagrams follow the answer suffix into the parser and then test cases where better formatting cannot repair faulty reasoning."
  },
  "sections": [
    {
      "heading": "Why extract from the second response instead of the scratch work?",
      "text": "The generated trace starts with three packs and ends with seven labels left. Appendix A.6’s numerical rule takes the first number in the text it receives. Given the whole scratch response, it can select three. Given the short second completion, its first number can instead be seven.",
      "page": 18,
      "ref": "Appendix A.6 · Table 11",
      "figure": {
        "label": "Text sent to parser",
        "alt": "The first highlighted number and extracted answer change as the parser gets a different piece of text.",
        "note": "The labels and numbers in the trace are invented. The answer parser follows the described rule.",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 256,
        draw(v,{text,tag,flow}){
         const rows=[['3 packs','4 each','7 left'],['7 labels','left',''],['Step 2','leaves','7 labels']];
         const values=[3,7,2];
         let art=text(320,29,['Raw work','Clean suffix','Suffix with extra text'][v-1],25);
           rows[v-1].forEach((word,i)=>{
             if(word)art+=tag(111+209*i,91,word,i===0?(v===3?'#f5dbea':'#fae7b9'):'#e6ddff',i===0?(v===3?'#a92b64':'#7b4700'):'#6141c8',188,47,23);
           });
         return art+flow(111,119,320,166,'#b52e62')+tag(320,202,'First number · '+values[v-1],values[v-1]===7?'#c8f2e6':'#f5dbea',values[v-1]===7?'#00796e':'#a92b64',294,48,24);
        },
        readout(v){return ['The first number in the scratch work is 3, so passing the whole trace gives the wrong parsed answer.','The clean suffix starts with 7, so the parser returns 7.','The new suffix includes a step number before the answer, so the parser returns 2 instead.'][v-1];}
      },
      "after": "The extraction prompt reads the trace as context. The parser acts on the new suffix without inheriting the input numbers from the previous pass."
    },
    {
      "heading": "Keep the second prompt’s answer format aligned with the task",
      "text": "Use the first reasoning cue unchanged. In the second prompt ask for a numeral, a letter from an allowed set, or a yes-or-no response depending on the task. Each trigger supplies a requested answer shape so the cleaning step knows what to extract.",
      "page": 18,
      "ref": "Appendix A.5–A.6 · Tables 10–11",
      "figure": {
        "label": "Switch the extraction format",
        "kind": "tokens",
        "names": [
          "Same cue",
          "Number",
          "Choice",
          "Yes/No"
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
            0,
            4,
            0
          ],
          [
            2,
            0,
            0,
            4
          ]
        ],
        "captions": [
          "For arithmetic, request a numeral.",
          "For multiple choice, ask for an allowed letter.",
          "For a binary question, request yes or no."
        ],
        "note": "The prompt shapes illustrate the formats in Appendices A.5–A.6."
      },
      "after": "Changing the answer cue need not change how intermediate steps are elicited. The final judged score still reflects both the earlier trace and the ability to return its answer in the requested format."
    },
    {
      "heading": "Find an unnecessary last step that spoils correct work",
      "text": "The model writes twelve bought and seven left. Then it adds back the five used labels, ending at twelve. The extra operation replaces a result that already answered the question. The paper gives a comparable MultiArith error where unnecessary work follows a useful intermediate number.",
      "page": 39,
      "ref": "Appendix C.2 · Table 24",
      "figure": {
        "label": "Inspect the unnecessary step",
        "kind": "tokens",
        "names": [
          "3 × 4",
          "12 − 5",
          "7 left",
          "Add 5?",
          "12 wrong"
        ],
        "frames": [
          [
            2,
            0,
            0,
            0,
            0
          ],
          [
            2,
            2,
            4,
            0,
            0
          ],
          [
            2,
            2,
            4,
            3,
            3
          ]
        ],
        "captions": [
          "Compute the number bought.",
          "Subtract the used labels and reach seven.",
          "An unnecessary addition returns to twelve and spoils the answer."
        ],
        "note": "The label trace illustrates an unneeded final operation rather than reproducing a paper example."
      },
      "after": "Check what each arithmetic operation refers to. Adding back the used labels answers how many existed before use, a different question from how many remain."
    },
    {
      "heading": "Separate the cue’s effect from the judge’s formatting dependence",
      "text": "Under task-specific extraction, MultiArith goes from 17.7 to 78.7. Under a generic cue it goes from 22.7 to 79.3. The third frame shows GSM8K task-specific extraction changing from 10.4 to 40.7. These comparisons keep one parser protocol within each pair.",
      "page": 6,
      "ref": "§4 · Table 1",
      "figure": {
        "label": "Compare answer controls",
        "kind": "bars",
        "names": [
          "Direct",
          "With CoT"
        ],
        "frames": [
          [
            17.7,
            78.7
          ],
          [
            22.7,
            79.3
          ],
          [
            10.4,
            40.7
          ]
        ],
        "captions": [
          "Task-specific MultiArith extraction gives 17.7 and 78.7.",
          "Generic MultiArith extraction gives 22.7 and 79.3.",
          "Task-specific GSM8K extraction gives 10.4 and 40.7."
        ],
        "note": "The values are reported accuracies in percent."
      },
      "after": "Changing the final cue is its own experiment. Comparing across extraction conditions asks a formatting question, while comparing within a condition measures the full reasoning-trigger procedure."
    },
    {
      "heading": "Add a vote across many reasoning paths",
      "text": "Appendix D uses PaLM-540B with forty sampled paths. The single-path GSM8K result is 43.0%, against a 12.5% direct baseline, and voting gives 70.1%. On SVAMP the direct and single-path settings both reach 63.1%, while voting gives 80.5%.",
      "page": 42,
      "ref": "Appendix D · Table 25",
      "figure": {
        "label": "Compare the reasoning budgets",
        "kind": "bars",
        "names": [
          "Direct",
          "One path",
          "Vote 40"
        ],
        "frames": [
          [
            12.5,
            43,
            70.1
          ],
          [
            63.1,
            63.1,
            80.5
          ],
          [
            25.5,
            66.1,
            89
          ]
        ],
        "captions": [
          "On GSM8K the reported results are 12.5, 43.0 and 70.1%.",
          "On SVAMP the first two tie at 63.1% and the vote reaches 80.5%.",
          "MultiArith gives 25.5, 66.1 and 89.0%."
        ],
        "note": "The three bars keep the direct, single-path and forty-path voting order."
      },
      "after": "Sampling and voting spend more inference on a problem. If most paths share a mistake, the vote can keep it, so the experiment measures another procedure rather than an automatic guarantee."
    }
  ]
};
