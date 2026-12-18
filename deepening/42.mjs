export default {
  "reading": {
    "title": "Prompt Engineering Guide · Zero-Shot CoT illustration",
    "url": "https://www.promptingguide.ai/techniques/cot",
    "lesson": "Compare the two responses in the zero-shot illustration and spot the first arithmetic difference. Our diagrams follow the answer suffix into the parser and then test cases where better formatting cannot repair faulty reasoning."
  },
  "sections": [
    {
      "heading": "Why extract from the second response instead of the scratch work?",
      "text": "In the toy library problem, the scratch work first mentions 3 packs and later concludes that 7 labels remain. The numeric parser in Appendix A.6 takes the first number it finds in the text it receives. If you feed it the whole scratch response, it may extract 3. Instead, the original method copies the prefix and reasoning into a second prompt and asks the model to continue with the answer. The parser then acts on that short new suffix. Switch which text reaches the parser.\n\nThe original number rule in the appendix scans what it is given. In the raw trace the first digit belongs to the number of packs. The shorter final completion restricts what that simple rule encounters.",
      "page": 18,
      "ref": "Appendix A.6 · Table 11",
      "figure": {
        "label": "Text sent to parser",
        "alt": "The first highlighted number and extracted answer change as the parser gets a different piece of text.",
        "note": "Toy completions. The original protocol asks the model to generate a new answer suffix before applying its task-specific parser.",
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
      "after": "The parser is separate from reasoning. A malformed suffix can lose credit despite valid work, and a clean suffix can preserve an incorrect calculation."
    },
    {
      "heading": "Keep the second prompt’s answer format aligned with the task",
      "text": "The first cue can remain “Let’s think step by step,” while the second cue changes to match the answer format. A numeric answer trigger asks the model to finish with an Arabic numeral. Multiple choice can name the admissible letters. A yes-or-no question can ask for one of those words. Appendix A.5 gives the paper’s actual prompt variants, and Appendix A.6 states how each output type is cleaned for scoring.\n\nThe first prompt asks for work in every case. The second prompt tells the model what answer shape the task expects. Those two controls can improve different things, such as reasoning trace length and ease of evaluating the result.",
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
          "Keep the reasoning cue but request a numeral in the final-completion prompt.",
          "For a multiple-choice question, confine the answer cue to the expected option labels.",
          "For a yes-or-no task, look for the corresponding answer word in the suffix."
        ],
        "note": "Protocol illustration. The exact triggers and parser rules differ across datasets."
      },
      "after": "A single reusable reasoning instruction reduces the need for demonstrations, but reproducing reported accuracy still requires the expected output normalization."
    },
    {
      "heading": "Find an unnecessary last step that spoils correct work",
      "text": "In a MultiArith error example, a model gets the useful intermediate result, then adds an operation that the question never asked for. A similar invented trace computes twelve labels bought and seven left, then adds the five used labels back and returns twelve. More tokens made a correct intermediate result available but also gave the model another opportunity to misuse it.\n\nMark the point before the extra addition. The correct answer already exists there. Continuing the text can lower measured accuracy if the extra step replaces that answer with one solving a different question.",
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
          "Multiplication finds how many labels were bought.",
          "Subtraction gives seven, exactly what “remaining” asks for.",
          "An unnecessary addition reverses the useful subtraction and produces the wrong answer."
        ],
        "note": "Invented trace based on the paper’s unnecessary-step error class."
      },
      "after": "Check that the last operation still answers the original question. The longer prompt can help the model carry state forward, and it can also generate a plausible-looking extra operation."
    },
    {
      "heading": "Separate the cue’s effect from the judge’s formatting dependence",
      "text": "Table 1 reports two answer-extraction settings on MultiArith. With a task-specific extraction cue, direct prompting gives 17.7% and zero-shot CoT gives 78.7%. With the generic answer trigger, they give 22.7% and 79.3%. The reasoning cue helps under both conditions, though the size of the gain depends on how the final completion is elicited and parsed.\n\nWithin each frame the reasoning condition changes while the extraction rule is shared between the two bars. Comparing across frames asks how sensitive the reported benefit is to the final cue, rather than redoing the model training.",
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
          "Task-specific extraction shows a large MultiArith improvement from the reasoning cue.",
          "Generic extraction also shows a large improvement on MultiArith, with a different baseline.",
          "GSM8K with task-specific extraction also improves, although the absolute solve rate is lower."
        ],
        "note": "Reported accuracies using text-davinci-002. The third frame changes the task as stated in the caption."
      },
      "after": "Report both the reasoning prompt and extraction setup with the score. Raw answers like “7 labels” and “seven” can carry the same meaning but interact differently with the evaluation script."
    },
    {
      "heading": "Add a vote across many reasoning paths",
      "text": "Appendix D tries PaLM-540B with self-consistency, sampling forty reasoning paths and returning the most frequent extracted answer. On GSM8K the direct zero-shot baseline is 12.5%, single-path zero-shot CoT reaches 43.0% and the forty-path vote reaches 70.1%. On SVAMP, single-path CoT exactly ties the direct 63.1%, while voting raises the result to 80.5%. The two settings test additional reasoning tokens and additional attempts at different budgets.\n\nSelf-consistency spends more generation by sampling many chains for one test problem and voting on their answers. If a systematic mistake appears in most chains, the vote can still favor it.",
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
          "GSM8K improves in the single-path condition and improves again when voting over forty samples.",
          "SVAMP’s direct and single-path results tie, while the larger search improves accuracy.",
          "MultiArith improves in both reasoning conditions under the tested PaLM setup."
        ],
        "note": "Table 25 percentages. One path and forty paths spend different amounts of generation work."
      },
      "after": "A majority vote can use several routes through the same problem. It does not verify the winning reasoning, and repeated mistakes can still dominate an answer histogram."
    }
  ]
};
