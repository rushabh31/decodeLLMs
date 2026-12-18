export default {
  "reading": {
    "title": "Learning to Reason with LLMs · GPQA Diamond evaluation",
    "url": "https://openai.com/index/learning-to-reason-with-llms/#evals",
    "lesson": "Compare the GPQA Diamond pass@1 bar with its 64-response consensus region. The guide’s validation panels distinguish changes in model inference budget from changes to the questions admitted to a subset."
  },
  "sections": [
    {
      "heading": "Credit a clear post-hoc correction cautiously",
      "text": "An invented item gets two incorrect nonexpert answers and one correct one. The first domain expert gets it right. The second initially chooses another option, then reads the author’s solution and explains exactly where their calculation went wrong. Move through the review to see how the paper’s exception can move such a question from main-only to Diamond.\nDistinguish an unambiguous error from mere change of mind. If the reviewer can identify a specific missed assumption and show how it supports the keyed option, that supplies more evidence about the problem than accepting the key without explanation. The paper’s exception depends on that stronger form of review.",
      "page": 8,
      "ref": "§3.1 · Table 4, expert-validator disagreement analysis",
      "figure": {
        "label": "Review stage",
        "alt": "A dissenting second expert signal turns into a credited correction and the subset marker changes.",
        "note": "The question and votes are invented. The paper reports both initial accuracy and post-hoc agreement.",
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
      "after": "A clear correction can rescue a good question even when an expert makes a mistake. Subjective review is part of the final subset construction, so raw vote counts alone are incomplete."
    },
    {
      "heading": "Use a backoff after search abstains",
      "text": "GPT-4 with search abstains on 37.2% of main questions, versus 4.0% for few-shot chain-of-thought GPT-4. In an invented set of 100 questions, let search abstain on 37. A fallback answers 33 of those and also abstains on four. The final system makes an answer attempt on 96, though its accuracy requires a separate count.\nIn the search comparison, give the fallback only the questions search left unanswered. To learn whether coverage improved accuracy, count how many new attempts hit the key as well as how many questions are still blank. A wrong fallback increases coverage without earning a point.",
      "page": 10,
      "ref": "§4 · Table 5 and Appendix Table 7",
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
          "The scaled toy population starts with 12 search attempts and seven abstentions.",
          "A fallback can answer five of the initially unattempted seven.",
          "One more fallback answer leaves a single unattempted question."
        ],
        "note": "The picture scales down the numerical example so readers can count each dot."
      },
      "after": "Reducing abstention changes coverage. It helps accuracy only when the fallback obtains correct answers on previously unanswered items."
    },
    {
      "heading": "Read a domain heatmap across two axes",
      "text": "A physicist and a chemist can each act as an expert on one question domain and a nonexpert on the other. In a toy table the physicist answers 7 of 10 physics and 3 of 10 chemistry questions correctly. The chemist answers 4 of 10 physics and 8 of 10 chemistry questions correctly. The diagonal measures in-domain evaluation.\nLook at the rows as question subjects and at the columns as validator backgrounds. In-domain counts sit on the matching diagonal. A scientist answering a field close to their own may still draw on overlapping knowledge, so an off-diagonal answer is evidence about that domain pairing, rather than about all nonspecialists.",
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
          "Reveal the diagonal where validator and question domains match.",
          "The full table shows both directions of out-of-domain testing.",
          "Off-diagonal answers give the nonexpert results under this particular pairing."
        ],
        "note": "The counts are invented and each cell represents ten attempts.",
        "rows": [
          "Physics",
          "Chemistry"
        ]
      },
      "after": "The off-diagonal measures a mismatch between validator and question domain. Expertise in an adjacent subfield may still make some out-of-domain questions easier."
    },
    {
      "heading": "Compare a random choice with an abstention",
      "text": "With four equally plausible choices, uniform guessing gets an expected 25 correct answers out of 100. If an imagined system knows ten answers and abstains on 90, it scores 10% overall and 100% among its attempted questions. Adding guesses on the remaining items would raise expected overall accuracy to 32.5% and lower accuracy among attempted responses.\nAccuracy among attempted questions can make an abstaining system look very strong. Read it alongside coverage, which measures how often it answers at all. If it answers ten known cases and leaves ninety blank, an overall evaluation counts ten points even though it was perfect on the answered subset.",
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
          "Uniform random guesses attempt 100 items and expect 25 correct.",
          "A selective system answers only ten made-up known items and gets all ten right.",
          "Guessing the remaining 90 adds 22.5 expected correct answers."
        ],
        "note": "All three frames use an invented sample of 100 questions."
      },
      "after": "Report who or what could abstain, how abstentions were scored, and the denominator. Conditional answer accuracy is useful only when coverage is also visible."
    },
    {
      "heading": "Rebuild the authors’ objectivity estimate",
      "text": "GPQA Extended has 546 questions. The second expert answered 191 differently from the author’s key. Among those disagreements, about 25.1% explicitly identify a mistake while affirming the key. The authors’ conservative adjustment raises the estimate from the measured 64.8% validation accuracy to 73.6% likely objective questions.\nStart from the raw validation figure and see what the added points represent. They are cases adjudicated as likely objective after reviewing explanations, rather than additional initial answers that the expert got correct. The more generous estimate depends on which kinds of demonstrated agreement count.",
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
          "Start with the reported 64.8% second-expert accuracy before adjudication.",
          "A conservative adjustment increases the objectivity estimate to 73.6%.",
          "Credit also demonstrated understanding of the explanation and reach an estimate of 76.4%."
        ],
        "note": "Added points are differences between the percentages reported by the paper."
      },
      "after": "Counting reviewers who demonstrate understanding as well raises the estimate to 76.4%. Both adjustments rely on interpretation of expert feedback and can include false positives."
    }
  ]
}
