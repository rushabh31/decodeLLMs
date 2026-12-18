export default {
  "reading": {
    "title": "Open-R1 · DeepSeek-R1 training pipeline",
    "url": "https://huggingface.co/blog/open-r1",
    "lesson": "Trace the separate training branches for R1-Zero and final R1. Our vote exercise picks up after training and shows what happens when one trained checkpoint tries the same question several times."
  },
  "sections": [
    {
      "heading": "Can sampling find a correct answer and still deliver the wrong one?",
      "text": "Suppose a model samples five solutions to the theater problem. The answer key is 48. The samples finish at 42, 42, 48, 48 and 48. **Pass at k** asks whether any of the first k solutions reached 48. It can count a success from the third sample even when the answer a user actually sees is 42. A **consensus vote** instead returns the most frequently generated answer. Inspect how the third, fourth and fifth samples change those two measures.\n\nAt three samples you can truthfully say that sampling found a correct answer and still give a user the wrong count. In a real benchmark the checker can identify the correct sample after the fact. A deployed procedure needs a rule for selecting it before that label arrives.",
      "page": 60,
      "ref": "§E.4 · Test-time scaling",
      "figure": {
        "label": "Samples considered",
        "alt": "As more ballots arrive, the candidates move from an incorrect lead to a tie to a correct lead.",
        "note": "Toy samples. A tie has no predetermined winner in this exercise.",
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
      "after": "The R1 report gives 79.8% AIME 2024 pass@1 and 90.0% pass@64. Its majority-vote accuracy is 86.7% in the reported comparison. Pass@64 asks whether a correct solution exists in the set. Consensus asks whether the generation procedure actually selects it."
    },
    {
      "heading": "Follow correct reasoning samples into the supervised mix",
      "text": "The first reasoning reinforcement stage produces a checkpoint that can propose demonstrations for another training run. For the theater prompt, generate several explanations, score their answers and keep the correct, readable samples. This **rejection sampling** changes what enters supervised training. The report keeps roughly 600,000 reasoning samples after filtering, then adds approximately 200,000 non-reasoning samples from writing, translation and other skills.\n\nEach accepted theater explanation is a complete response. The ratio describes examples used for imitation, not a fixed fraction of later responses that must contain long reasoning. A simple location query can still be appropriate for a short answer.",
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
          "The reasoning subset contributes about 600,000 retained demonstrations.",
          "Half of the final general subset is shown here to illustrate how the mix changes.",
          "The assembled set contains about 200,000 non-reasoning samples as well."
        ],
        "note": "Counts in thousands. The middle frame is a teaching checkpoint. The report gives the final approximate counts."
      },
      "after": "Some expanded reasoning tasks use a model-based judge as well as rule-based checks. A selected demonstration trains the model to imitate the accepted response, a different signal from the reinforcement round that generated it."
    },
    {
      "heading": "Use a language consistency score without grading the math twice",
      "text": "In reasoning reinforcement learning for R1, the language-consistency term is the proportion of words in the requested language inside the visible work. In this exercise each trace contains ten counted words and arrives at the same correct number. A trace with six target-language words receives 0.6 for this term. Replacing two foreign-language filler words raises it to 0.8 without changing the answer score.\n\nFor example, adding one more requested-language word to a ten-word trace gives 7/11, about 0.64, rather than 0.70. The denominator grows because the model added a word. The figure instead holds length fixed so you can isolate the effect of replacing a word.",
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
          "Six of ten words are in the target language, for a language reward of 0.6.",
          "Eight of ten words are in the target language, so the term becomes 0.8.",
          "All ten words are in the target language. The term reaches 1.0."
        ],
        "note": "Toy word counts. The score changes even when the verified math answer stays fixed."
      },
      "after": "The additional term gives the optimizer a reason to prefer more readable single-language work. Appendix B.6 discusses a cost on reasoning performance in one ablation, so this term addresses a separate target rather than making correctness and readability interchangeable."
    },
    {
      "heading": "Split a benchmark by difficulty before claiming progress",
      "text": "On LiveCodeBench the R1 team compares easy, medium and hard items rather than relying only on an overall score. Easy items are already near ceiling for R1-Zero at 98.07%. For the hard tier, only 17.09% of items pass at first with R1-Zero. The final R1 reaches 34.44%. An overall number hides that the hard group had much more room to improve and still contains many failures.\n\nOn easy problems, an improvement of two percentage points may be near the largest increase mathematically possible. On hard problems, a larger increase can still leave the system unfit for unattended use. Read each tier against the number of unsolved problems as well as the gain.",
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
          "Easy results crowd the top of the chart because the benchmark is already nearly solved there.",
          "Medium problems improve substantially from the zero checkpoint to the final model.",
          "On hard problems the score roughly doubles, and most items are still unsolved."
        ],
        "note": "LiveCodeBench percentages by difficulty in Table 14. The chart does not average across different numbers of questions."
      },
      "after": "The hard-tier comparison supports progress on complex reasoning. It does not imply the model’s gains are evenly spread across domains, stages or challenge levels."
    },
    {
      "heading": "Keep readability rewards and correctness rewards separate",
      "text": "R1’s reward stages treat types of request differently. For an arithmetic answer the equality checker supplies a correctness signal. In general tasks a learned helpfulness model evaluates the final reply, and a separate safety model considers the entire visible reply, including the preceding reasoning. Suppose a response has a clear final summary but includes an inappropriate disclosure in its explanation. The two learned assessments can react differently.\n\nThe scoring scope matters even when two replies end in exactly the same sentence. If one preceding paragraph exposes a detail that the final sentence omits, a final-summary-only judge would miss that part of the response.",
      "page": 7,
      "ref": "§3.1 · Equations 5–6",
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
          "A verifiable math task can be scored by checking the final answer.",
          "Helpfulness in the general dataset focuses on the final reply.",
          "The safety scorer can inspect both the reasoning and the final reply."
        ],
        "note": "Schematic selection for the original training scheme. Actual general prompts are categorized by dataset."
      },
      "after": "Using a larger inspection scope lets the safety training signal reach content outside the summary. That does not convert helpfulness into a step-by-step correctness judge."
    }
  ]
};
