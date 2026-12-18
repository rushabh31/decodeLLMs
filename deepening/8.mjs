export default {
  "reading": {
    "title": "StarCoder: A State-of-the-Art LLM for Code · BigCode",
    "url": "https://huggingface.co/blog/starcoder#evaluation",
    "lesson": "In the evaluation tables, compare how the same leaderboard displays HumanEval and MBPP for each code model. Our selector diagram shows why performance on such function tests depends on how the candidate handed to the test is chosen."
  },
  "sections": [
    {
      "heading": "Choose what to show when the tests are unavailable",
      "text": "Three harmless receipt functions have been sampled. The shortest ignores an empty input, the middle one handles the stated cases, and the longest includes extra checking but fails on a single-item list. Our toy candidates have lengths 10, 20 and 30 tokens and log probability sums of minus 8, minus 12 and minus 24. Try picking by the sum, by the average per token, or by looking at the tests afterward.",
      "page": 6,
      "ref": "§3.3 · Figure 7",
      "after": "The middle candidate does best by mean log probability, even though the shortest wins by the total. The test-aware oracle can identify the passing sample directly. On real tasks either probability-based heuristic can pick a wrong program.\n\nA total log score accumulates one usually negative term per token. A short routine can win that comparison simply by ending sooner. The mean score divides by token count, so it measures the average assigned probability in log units. Its ranking still cannot certify that the program handles the empty input.",
      "figure": {
        "label": "Candidate ranking rule",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 241,
        "alt": "A selection outline moves among short, medium and long candidates as their displayed scores switch between total, mean and pass status.",
        "note": "The paper’s Figure 7 reports that average token log probability outperformed random selection in its reported setup. These three candidates are invented.",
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
      "text": "Take a reference implementation that checks for an empty list before summing receipts. Candidate A copies the reference’s variable names but omits an exception for that empty list. Candidate B factors the calculation into a helper with different names, yet handles every supplied case correctly. BLEU is an overlap measure for text sequences. In Figure 8 the score distributions of correct and incorrect candidates overlap substantially for selected problems.",
      "page": 6,
      "ref": "§3.3 · Figure 8",
      "after": "The overlap metric can still characterize textual resemblance. The pass result answers the different question of whether the program behaves as tested.\n\nTest the negative-adjustment case next to the positive cases. Three successful calls out of four can look promising, but the task’s contract may require the missing fourth behavior. The score used for HumanEval treats a failing test as a failing candidate. That makes the chosen edge cases particularly important.",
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
          "Illustrative text overlap favors the similar-looking candidate.",
          "Three of four supplied tests pass for the closer implementation.",
          "All tests have to pass, so the candidate that failed an edge case earns zero."
        ],
        "note": "The bars use invented similarity scores and binary pass values expressed on a 0–100 scale. This is a teaching contrast inspired by Figure 8."
      }
    },
    {
      "heading": "Read pass-at-k as a set property",
      "text": "Suppose six of ten sampled candidates fail. If you select two distinct candidates, the first is a failure with probability 6 divided by 10, and the second is a failure with probability 5 divided by 9 after that first failure. Multiply to get one third. Subtract from one to obtain two thirds. The estimator avoids discarding useful information by leveraging all observed outcomes.",
      "page": 3,
      "ref": "§2.1 · Figure 3",
      "after": "A sample size such as 200 can support estimates for several k values from one set of test results. Each successive factor is a conditional probability for drawing another failure.\n\nThe missing probability becomes impossible once the chosen set is larger than the six failing candidates. Every such subset must include a pass. In a real evaluation, a larger set still has a cost because generating and checking each member takes time.",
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
          "One pick fails six times out of ten in this toy pool.",
          "For a failing pair the second chance is five ninths, given that the first failed.",
          "The third pick brings the chance to about one sixth because four failures remain among eight."
        ],
        "note": "These are the complement events underlying the estimator. The plotted values are percentages."
      }
    },
    {
      "heading": "Check whether a new benchmark matches the programming task",
      "text": "HumanEval prompts have a function signature and tests that call the resulting function. Many APPS problems ask for a complete program, reading standard input and printing output. A program can add the numbers correctly and still fail because it parses the input format incorrectly. The paper formats prompts and compares strict accuracy, crediting an APPS example only when its supplied tests all pass.",
      "page": 8,
      "ref": "§3.5 · Table 2",
      "after": "Synthesis evaluations depend on the interface and the acceptance tests. A pass rate from one benchmark does not transfer automatically to the other.\n\nIf a full program accepts a list from a text file, the judge can give the right numbers in a format the candidate ignores. Passing a unit test by calling an internal function would not catch that interface error. Keep test inputs representative of how the result will actually be called.",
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
          "A small receipt function returns the correct value on supplied examples.",
          "The same logic needs a wrapper that reads input in an APPS-style task.",
          "The complete program passes once its parsing, output formatting and core logic all agree with the tests."
        ],
        "note": "Each tile stands for a simulated check, rather than test results reported in the paper."
      }
    },
    {
      "heading": "Try describing a program back into words",
      "text": "The paper also trains a version that produces a docstring from code. This can be used to rerank implementations: generate a program, score how well that code implies the original description under the reverse model, then compare candidates. In a toy receipt example, a candidate that sums only positive amounts would ideally receive a lower reverse score for a description that says to sum all amounts.",
      "page": 9,
      "ref": "§5 · Back-translation and Codex-D",
      "after": "The reverse model’s judgment gives a proxy signal. A unit test that includes a negative adjustment gives direct evidence about the requirement.\n\nCheck what information each method observes. The reverse scorer sees the program and asks whether its wording fits the task description. The executor sees what the program returns on a particular input. They can disagree if a small-looking conditional changes the result beyond what the generated description notices.",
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
          "An initial score based on code probability favors the shorter program.",
          "The reverse model gives the better match to the all-receipts function.",
          "A critical test with a negative adjustment directly separates the two implementations."
        ],
        "note": "The first two frames depict different score types. The last uses a binary test outcome scaled to ten."
      }
    }
  ]
}
