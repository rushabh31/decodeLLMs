export default {
  "reading": {
    "title": "Open-R1 · DeepSeek-R1 training pipeline",
    "url": "https://huggingface.co/blog/open-r1",
    "lesson": "Trace the separate training branches for R1-Zero and final R1. Our vote exercise picks up after training and shows what happens when one trained checkpoint tries the same question several times."
  },
  "sections": [
    {
      "heading": "Can sampling find a correct answer and still deliver the wrong one?",
      "text": "Five invented answers arrive in this order: 42, 42, 48, 48, 48. After three, pass at k already finds a correct sample while a vote returns 42. At four the vote ties. At five, 48 finally wins the vote.",
      "page": 60,
      "ref": "§E.4 · Test-time scaling",
      "figure": {
        "label": "Samples considered",
        "alt": "As more ballots arrive, the candidates move from an incorrect lead to a tie to a correct lead.",
        "note": "The answer sequence is invented, and the exercise leaves a tie unresolved.",
        "min": 1,
        "max": 5,
        "step": 1,
        "value": 3,
        "h": 269,
        draw(v,{text,rect,tag}){
          const countA=Math.min(v,2),countB=Math.max(0,v-2);
          let art=text(320,30,'Answer key · 48 seats',25);
          [42,42,48,48,48].forEach((n,i)=>{art+=tag(85+117*i,75,i<v?String(n):'?',i<v?(n===48?'#c8f2e6':'#f5dbea'):'#f1edf7',n===48?'#00796e':'#a92b64',97,42,22);});
          for(const [i,[label,n,ink]] of [['Votes for 42',countA,'#a92b64'],['Votes for 48',countB,'#00796e']].entries()){
            const y=117+i*48;
            art+=text(29,y+21,label,22,ink,650,'start')+rect(181,y,360,25,'#f1edf7',6)+rect(181,y,72*n,25,ink,6)+text(577,y+21,String(n),24,ink);
          }
          return art+text(320,247,countA>countB?'Consensus returns 42':countA===countB?'Consensus tied':'Consensus returns 48',24);
        },
        readout(v){return ['One wrong sample. No correct reply and a vote for 42.','Two wrong samples. The vote still favors 42.','One correct sample exists, but 42 wins the vote two to one.','A correct sample exists, and the vote is tied two to two.','A correct sample exists and 48 wins the vote three to two.'][v-1];}
      },
      "after": "On AIME 2024, final R1 reports 79.8% pass at one and 90.0% pass at 64. Majority-vote accuracy in the reported comparison is 86.7%. Counting whether a passing answer exists uses a different decision rule from selecting the most frequent result."
    },
    {
      "heading": "Follow correct reasoning samples into the supervised mix",
      "text": "Sample explanations from the reasoning checkpoint and keep ones that meet the filtering criteria. The report retains roughly 600,000 reasoning examples and adds about 200,000 general examples for supervised practice. A correct theater explanation is one complete response in that mix.",
      "page": 26,
      "ref": "Appendix B.3.3 · 800K supervised data",
      "figure": {
        "label": "Build the supervised set",
        "kind": "shares",
        "names": [
          "Reasoning",
          "General"
        ],
        "frames": [
          [
            600,
            0
          ],
          [
            600,
            100
          ],
          [
            600,
            200
          ]
        ],
        "captions": [
          "The first view contains 600,000 reasoning examples.",
          "Add the first 100,000 non-reasoning examples in the illustration.",
          "The full mix adds about 200,000 general examples."
        ],
        "note": "The bars count thousands of collected training examples."
      },
      "after": "Three quarters of this toy display of the reported totals belongs to reasoning samples. The data proportion does not specify how often the completed assistant should produce long reasoning on ordinary requests."
    },
    {
      "heading": "Use a language consistency score without grading the math twice",
      "text": "Hold a ten-word illustrative explanation and its correct answer fixed. Six requested-language words give 6/10 or 0.6. Replace two other words and the value becomes 8/10. If instead you add a seventh word of the desired language, compute 7/11 ≈ 0.64.",
      "page": 7,
      "ref": "§3.2.1 · Equation 7",
      "figure": {
        "label": "Language mix",
        "kind": "shares",
        "names": [
          "Target",
          "Other"
        ],
        "frames": [
          [
            6,
            4
          ],
          [
            8,
            2
          ],
          [
            10,
            0
          ]
        ],
        "captions": [
          "Six of ten words match the requested language.",
          "Eight of ten now match after two replacements.",
          "All ten words are in the requested language."
        ],
        "note": "The word tallies are invented. The final count stays the same."
      },
      "after": "This reward treats language consistency on its own. The same count can stay mathematically right across both versions. To isolate the effect of replacement, the frames keep the length at ten."
    },
    {
      "heading": "Split a benchmark by difficulty before claiming progress",
      "text": "Read the LiveCodeBench tiers separately in the report. R1-Zero begins at 98.07% on easy problems, 58.78% on medium and 17.09% on hard. Final R1 reaches 100%, 83.45% and 34.44%, respectively.",
      "page": 60,
      "ref": "§E.5 · Table 14",
      "figure": {
        "label": "Choose the difficulty tier",
        "kind": "bars",
        "names": [
          "R1-Zero",
          "R1 Dev2",
          "Final R1"
        ],
        "frames": [
          [
            98.07,
            100,
            100
          ],
          [
            58.78,
            81.76,
            83.45
          ],
          [
            17.09,
            30.36,
            34.44
          ]
        ],
        "captions": [
          "The easy tier begins at 98.07% and reaches 100%.",
          "The medium tier rises from 58.78% to 83.45% in final R1.",
          "The hard tier rises from 17.09% to 34.44%."
        ],
        "note": "The reported rates are broken out by difficulty and checkpoint."
      },
      "after": "The hard tier improves by over 17 points while still leaving most difficult items unsolved. The easy tier starts so close to 100% that a similarly large increase is impossible. Compare each gain with the baseline and remaining headroom."
    },
    {
      "heading": "Keep readability rewards and correctness rewards separate",
      "text": "The toy theater answer can be checked against a number. For a general reply, a helpfulness judge sees the final response and a safety judge considers the entire visible output. A clear last sentence can coexist with an inappropriate detail earlier in the response.",
      "page": 6,
      "ref": "§3.1 · Response scope for helpfulness and safety rewards",
      "figure": {
        "label": "Inspect what each judge reads",
        "kind": "tokens",
        "names": [
          "Question",
          "Reasoning",
          "Final reply"
        ],
        "frames": [
          [
            2,
            0,
            4
          ],
          [
            2,
            0,
            2
          ],
          [
            2,
            4,
            4
          ]
        ],
        "captions": [
          "The outcome check reads the final answer for a verifiable task.",
          "The helpfulness model examines the final response in general prompts.",
          "The safety model evaluates the preceding visible reasoning as well."
        ],
        "note": "The tokens mark what is visible to each reward check in a teaching example."
      },
      "after": "The input scope determines what each judge can observe. Looking at the last line alone would miss anything problematic that appeared during the preceding explanation."
    }
  ]
};
