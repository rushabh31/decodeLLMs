export default {
  "reading": {
    "title": "StarCoder: A State-of-the-Art LLM for Code · BigCode",
    "url": "https://huggingface.co/blog/starcoder#evaluation",
    "lesson": "In the evaluation tables, compare how the same leaderboard displays HumanEval and MBPP for each code model. Our selector diagram shows why performance on such function tests depends on how the candidate handed to the test is chosen."
  },
  "sections": [
    {
      "heading": "Choose what to show when the tests are unavailable",
      "text": "Three candidates for the toy receipt function use 10, 20 and 30 tokens. Their sums of token log probabilities are −8, −12 and −24. The shortest wins by total because −8 is largest. Divide by length and read the averages: −0.8, −0.6 and −0.8. The middle candidate now ranks first.",
      "page": 6,
      "ref": "§3.3 · Figure 7",
      "after": "An oracle with the test outcomes can skip both guesses and select the middle candidate because it passed. Agreement between the average and the oracle in this invented case is no guarantee of a correct ranking. The empty-list condition is enforced only when a check looks at that behavior.",
      "figure": {
        "label": "Candidate ranking rule",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 241,
        "alt": "A selection outline moves among short, medium and long candidates as their displayed scores switch between total, mean and pass status.",
        "note": "The length and likelihood numbers are invented. Switch rules to see which candidate would be displayed.",
        draw(v,g){
          const {text,rect,circle}=g
          const marked=v===1?0:1
          const vals=[['−8','−12','−24'],['−0.8','−0.6','−0.8'],['Fails','Passes','Fails']][v-1]
          return text(170,29,'Candidate',23)+text(518,29,['Total log score','Mean log score','Test result'][v-1],23)
            +['10-token routine','20-token routine','30-token routine'].map((n,i)=>{
              const y=47+i*52
              return rect(27,y,585,43,i===marked?'#c8f2e6':'#f2f0f7',7)
                +text(169,y+29,n,22)+text(514,y+29,vals[i],23)
                +(i===marked?(v===3?rect(329,y+13,17,17,'#00796e',4):circle(338,y+22,8,'#00796e')):'')
            }).join('')
            +text(318,225,'Green row is the selected program',21,'#00796e')
        },
        readout(v){
          return ['The total favors the 10-token program, which fails the tests.','The mean favors the 20-token program because minus 0.6 exceeds minus 0.8.','The oracle runs the tests and directly identifies the 20-token program as a pass.'][v-1]
        }
      }
    },
    {
      "heading": "Distinguish closeness to a reference from correctness",
      "text": "The reference checks a boundary case before summing. Candidate A shares its names but loses that guard. Candidate B moves the calculation into a differently named helper. The displayed 90 and 40 are made-up similarity scores on a 0–100 scale. Figure 8 reports that correct and incorrect completions can have overlapping BLEU scores on particular HumanEval problems.",
      "page": 6,
      "ref": "§3.3 · Figure 8",
      "after": "Add the negative-adjustment test to the ordinary cases. Candidate A can get three right out of four and still miss the required result. HumanEval grants the candidate credit only when every supplied test passes. Once you know the failed requirement, the binary outcome is easier to interpret than the string overlap.",
      "figure": {
        "label": "Two views of two programs",
        "kind": "bars",
        "names": [
          "Looks alike",
          "Uses helper"
        ],
        "frames": [
          [
            90,
            40
          ],
          [
            75,
            100
          ],
          [
            0,
            100
          ]
        ],
        "captions": [
          "The closer-looking program leads on toy text similarity, 90 versus 40.",
          "The programs pass 75% and 100% of the four toy checks.",
          "On the all-pass rule only the helper receives full credit."
        ],
        "note": "The three frames display invented similarity, test coverage and binary all-pass results as percentages."
      }
    },
    {
      "heading": "Read pass-at-k as a set property",
      "text": "Choose one sample position blindly from a pool with six failures. Its failure chance is 6/10. If that happened, five of the remaining nine positions still fail. For two choices, multiply to get 6/10 × 5/9 = 1/3. Three choices add a factor of 4/8, leaving one sixth. Subtract each value from one to find the chance of at least one pass.",
      "page": 3,
      "ref": "§2.1 · Figure 3",
      "after": "Every set of seven must include a pass because there are only six failures. A large evaluation pool, such as 200 sampled answers to a question, lets the paper estimate several k values from the same recorded outcomes, while generation and testing still cost time for every sampled candidate.",
      "figure": {
        "label": "Probability all choices fail",
        "kind": "trace",
        "names": [
          "One pick",
          "Two picks",
          "Three picks"
        ],
        "frames": [
          [
            60,
            null,
            null
          ],
          [
            60,
            33.3,
            null
          ],
          [
            60,
            33.3,
            16.7
          ]
        ],
        "captions": [
          "A single draw from the pool fails with 60% probability.",
          "Two draws without replacement both fail about 33.3% of the time.",
          "Three draws all fail about 16.7% of the time."
        ],
        "note": "The trace plots the invented probability that every selected candidate fails, rounded to one decimal place."
      }
    },
    {
      "heading": "Check whether a new benchmark matches the programming task",
      "text": "A HumanEval-style test imports the receipt function and passes a list as an argument. A full-program APPS task might supply those amounts through standard input and compare printed output. The same procedure for summing the list can work in both cases. A wrapper that reads the wrong separator can fail even when the arithmetic is correct.",
      "page": 8,
      "ref": "§3.5 · Table 2",
      "after": "The benchmark score belongs to a particular interface and acceptance rule. To reuse a function in a new task, trace how the values arrive and how the result leaves. A direct call to the core function never checks the parser or the printed output.",
      "figure": {
        "label": "Toy tests passed",
        "kind": "tiles",
        "names": [
          "Signature",
          "Read input",
          "All checks"
        ],
        "frames": [
          [
            1,
            0,
            0
          ],
          [
            1,
            1,
            0
          ],
          [
            1,
            1,
            1
          ]
        ],
        "captions": [
          "The underlying receipt function passes a direct call.",
          "The full program also has to read the supplied input format.",
          "Credit depends on passing the supplied input, output and logic checks."
        ],
        "note": "The checks are illustrative steps toward a complete program. Table 2 reports the actual APPS evaluations."
      }
    },
    {
      "heading": "Try describing a program back into words",
      "text": "Codex-D learns to predict documentation from code. After two solutions to the receipt prompt are generated, score how likely the original description is when each program is the input to that reverse model. One program skips negative amounts, and the other adds every entry. As you advance the toy ranking, the latter gets the stronger match.",
      "page": 10,
      "ref": "§5 · Back-translation and Codex-D",
      "after": "A higher reverse score makes the solution a more plausible candidate. It is possible for a subtle conditional to change the result without much effect on the generated description. In the paper, reverse ranking beats random selection but trails ranking by mean log probability. On [7, −2, 4], one direct call distinguishes 11 from 9.",
      "figure": {
        "label": "Toy reverse-model score",
        "kind": "bars",
        "names": [
          "Positive",
          "All receipts"
        ],
        "frames": [
          [
            6,
            4
          ],
          [
            3,
            7
          ],
          [
            0,
            10
          ]
        ],
        "captions": [
          "The first ranking gives the positives-only code the advantage.",
          "The reverse score now favors the code that sums all amounts.",
          "The toy final comparison gives the full sum the highest score."
        ],
        "note": "The reverse-model scores are invented and show one possible ranking change. The executor would inspect returned values separately."
      }
    }
  ]
}
