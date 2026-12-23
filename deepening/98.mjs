export default {
  "reading": {
    "title": "Learning to Reason with LLMs · GPQA Diamond evaluation",
    "url": "https://openai.com/index/learning-to-reason-with-llms/#evals",
    "lesson": "Compare the GPQA Diamond pass@1 bar with its 64-response consensus region. The guide’s validation panels distinguish changes in model inference budget from changes to the questions admitted to a subset."
  },
  "sections": [
    {
      "heading": "Credit a clear post-hoc correction cautiously",
      "text": "Suppose the first expert gets the keyed answer. The second answers incorrectly, then reads the author’s explanation and writes a clear derivation fixing the missed assumption. One of three nonexperts answered correctly. The raw counts fail Diamond, but the documented second-expert correction can meet its post-hoc condition.",
      "page": 8,
      "ref": "§3.1 · Table 4, expert-validator disagreement analysis",
      "figure": {
        "label": "Review stage",
        "alt": "A dissenting second expert signal turns into a credited correction and the subset marker changes.",
        "note": "Invented expert adjudication under the reported exception procedure.",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 248,
        draw(v, PI) {
          const stages=['Initial answers','Explanation opened','Correction accepted']
          let svg=PI.text(320,33,stages[v-1],25)
          svg+=PI.tag(163,91,'Expert 1 · correct','#c7eadf','#403070',255)
          svg+=PI.tag(476,91,v===3?'Expert 2 · corrected':'Expert 2 · wrong',v===3?'#c7eadf':'#f4dce6','#403070',255)
          svg+=PI.arrow(319,124,319,171,'#7152dc',4)
          svg+=PI.tag(320,205,v===3?'Diamond eligibility':'Main eligibility',v===3?'#e4d8fa':'#eeeaf5','#403070',276)
          if(v===2) svg+=PI.circle(347,148,9,'#e6b75f')
          return svg
        },
        readout(v) {
          return ['One expert correct and one wrong. The toy item meets the raw main rule.','Open the explanation and inspect the reason for the second expert’s choice.','A documented correction can make this item eligible for Diamond under the exception.'][v-1]
        }
      },
      "after": "The exception asks for evidence that supports the keyed answer. A reviewer merely changing their vote supplies less reason to rescue an item."
    },
    {
      "heading": "Use a backoff after search abstains",
      "text": "Compare coverage with correctness. GPT-4 with search abstains on 37.2% of Main questions, while its few-shot chain-of-thought procedure abstains on 4.0% in that comparison. In the toy batch of 19, search attempts 12 and leaves seven. First let the fallback attempt five of those, and then six. The total attempted grows from 12 to 18.",
      "page": 20,
      "ref": "Appendix · Table 7, abstention rates",
      "figure": {
        "label": "Search coverage",
        "kind": "tiles",
        "names": [
          "Search",
          "Fallback",
          "No answer"
        ],
        "frames": [
          [
            12,
            0,
            7
          ],
          [
            12,
            5,
            2
          ],
          [
            12,
            6,
            1
          ]
        ],
        "captions": [
          "Search makes 12 attempts and leaves seven unanswered.",
          "Five fallback attempts leave two unanswered.",
          "Six fallback attempts leave one unanswered."
        ],
        "note": "Invented counts of attempts. Reported Main abstention rates belong to the actual evaluations."
      },
      "after": "The fallback adds correct answers only when its individual choices hit the key. Coverage can improve even when all added attempts fail."
    },
    {
      "heading": "Read a domain heatmap across two axes",
      "text": "Rows in the toy heatmap are physics and chemistry items. Columns are physicists and chemists. Physicists get 7 of 10 physics and 3 of 10 chemistry questions. Chemists get 4 of 10 physics and 8 of 10 chemistry questions. The diagonal gives the questions in a reviewer’s own discipline.",
      "page": 9,
      "ref": "§3.2 · Figure 2, validator-by-domain heatmap",
      "figure": {
        "label": "Expertise pairing",
        "kind": "grid",
        "names": [
          "Physicist",
          "Chemist"
        ],
        "frames": [
          [
            [
              7,
              null
            ],
            [
              null,
              8
            ]
          ],
          [
            [
              7,
              4
            ],
            [
              3,
              8
            ]
          ],
          [
            [
              null,
              4
            ],
            [
              3,
              null
            ]
          ]
        ],
        "captions": [
          "Show each specialist’s results in their own field.",
          "Expose both cross-discipline comparisons.",
          "Inspect off-diagonal results without the in-domain counts."
        ],
        "note": "Invented counts arranged as question domain by validator background.",
        "rows": [
          "Physics",
          "Chemistry"
        ]
      },
      "after": "Shared knowledge can help outside the diagonal, especially in neighboring fields. Compare a pairing of question domain and reader background instead of treating all other readers as interchangeable."
    },
    {
      "heading": "Compare a random choice with an abstention",
      "text": "A solver knows 10 out of 100 answers, and abstains on the rest. It scores 10% overall and 100% among attempts. If it guesses uniformly on the remaining 90, it expects 22.5 additional hits and 32.5% overall. A model guessing on all questions expects 25 hits.",
      "page": 10,
      "ref": "§4 · Table 5, chance and baseline scoring",
      "figure": {
        "label": "Answer policy",
        "kind": "bars",
        "names": [
          "Attempted",
          "Expected hit"
        ],
        "frames": [
          [
            100,
            25
          ],
          [
            10,
            10
          ],
          [
            100,
            32.5
          ]
        ],
        "captions": [
          "Uniform guessing on every item expects 25 hits.",
          "Answering only the ten known items gives ten hits.",
          "Guessing on the remaining 90 adds 22.5 expected hits."
        ],
        "note": "Invented answer policy with four options per item."
      },
      "after": "Look for the denominator before interpreting accuracy. Attempted-only accuracy should include coverage so that abstaining and guessing are comparable."
    },
    {
      "heading": "Rebuild the authors’ objectivity estimate",
      "text": "The paper reports 64.8% initial second-expert accuracy, and the Table 4 review examines 191 disagreements on Extended. About 25.1% explicitly identify a mistake and affirm the author’s answer. The conservative adjustment adds roughly 8.8 percentage points to give the published 73.6% objective-item estimate. Subtracting 191 from the 546 released questions would imply about 65.0%, so the initial percentage here follows the paper’s reported figure.",
      "page": 8,
      "ref": "§3.1 · Table 4, disagreement categories",
      "figure": {
        "label": "Question accounting",
        "kind": "bars",
        "names": [
          "Initial %",
          "Added pts",
          "Adjusted %"
        ],
        "frames": [
          [64.8, 0, 64.8],
          [64.8, 8.8, 73.6],
          [64.8, 11.6, 76.4]
        ],
        "captions": [
          "The 64.8% initial agreement uses unrevised answers.",
          "Add 8.8 points for clear corrected mistakes.",
          "A wider review criterion adds 11.6 points instead."
        ],
        "note": "Measured agreement counts and review-based estimates from Table 4."
      },
      "after": "Counting demonstrations of understanding as well brings the reported estimate to 76.4%. Neither is another independent first-pass expert score."
    }
  ]
}
