export default {
  "reading": {
    "title": "Scale Labs · Instruction-following evaluation",
    "url": "https://labs.scale.com/leaderboard/instruction_following",
    "lesson": "Compare the chart of prompt categories in this benchmark with IFEval’s verifiable types. Ask which conditions could be reduced to a deterministic checker and which require a person to judge the answer."
  },
  "sections": [
    {
      "heading": "Let two loose checks pass on different edits",
      "text": "The response lines are “Notice,” “FRIDAY,” and “Thanks all.” It must have exactly three words and end with FRIDAY. Drop the first line to get three words with the wrong ending. Drop the last line to get the right ending with two words. The released loose scorer can satisfy each checker on a different variant, then combine those successes at prompt level.",
      "page": 4,
      "ref": "§2.2 · Equation 2 and released evaluation code",
      "figure": {
        "label": "Response version",
        "alt": "Displayed lines disappear and the count and ending status change independently.",
        "note": "Invented response. Follow both word count and ending as each line is removed.",
        "min": 1,
        "max": 4,
        "step": 1,
        "value": 2,
        "h": 223,
        draw(v, PI) {
          const inputs=[['Notice','FRIDAY','Thanks all'],['FRIDAY','Thanks all'],['Notice','FRIDAY'],['FRIDAY']]
          const lines=inputs[v-1],count=lines.join(' ').split(' ').length
          let svg=PI.text(173,32,'Candidate response',23)+PI.text(478,32,'Check result',23)
          lines.forEach((line,i)=>svg+=PI.tag(175,77+55*i,line,'#e4d8fa','#403070',264,43,22))
          const ending=lines.at(-1)==='FRIDAY'
          svg+=PI.tag(475,88,`3 words · ${count===3?'yes':'no'}`,count===3?'#c7eadf':'#f4dce6','#403070',272,48,22)
          svg+=PI.tag(475,151,`End · ${ending?'yes':'no'}`,ending?'#c7eadf':'#f4dce6','#403070',272,48,22)
          return svg
        },
        readout(v) {
          return ['Raw response: four words and the wrong ending.','Drop opening line: three words pass, but the ending fails.','Drop final line: the ending passes, but there are two words.','Drop both lines: the ending passes, but only one word remains.'][v-1]
        }
      },
      "after": "Dropping both outer lines leaves one word. The two original constraints are never satisfied together by one of the displayed repairs."
    },
    {
      "heading": "A long prompt has more ways to lose credit",
      "text": "A first answer meets its sole requirement. A second passes two of its three. Instruction accuracy is 3/4 and prompt accuracy is 1/2. At the last setting repair only the failing check. This adds one to either numerator, while their denominators differ.",
      "page": 5,
      "ref": "§3 · Four aggregate metrics",
      "figure": {
        "label": "Count the outcomes",
        "kind": "grid",
        "names": [
          "Successes",
          "Total"
        ],
        "frames": [
          [[1, 1], [1, 1]],
          [[1, 2], [3, 4]],
          [[2, 2], [4, 4]]
        ],
        "captions": [
          "One answer has one condition and passes.",
          "After the second answer, three of four checks and one of two prompts pass.",
          "Fixing the last failed instruction makes both scores 100%."
        ],
        "note": "Invented nested counts. The rows use different denominators.",
        "rows": [
          "Prompt",
          "Instr."
        ]
      },
      "after": "The final condition changes the entire second answer from failing to passing. Repairing an intermediate check while a third still failed would only raise instruction accuracy."
    },
    {
      "heading": "Test what happens when phrasing misleads",
      "text": "“Make three bullet points” can be rephrased as “Use a trio of bullets.” The same count belongs in the checker in both cases. During prompt synthesis the authors rephrase requests and manually review them. If the revision had called for three sentences, it would change the instruction and make a failure harder to attribute to phrasing.",
      "page": 4,
      "ref": "§2.1 · Prompt synthesis and manual review",
      "figure": {
        "label": "Check the paraphrase",
        "kind": "tokens",
        "names": [
          "Base task",
          "3 bullets",
          "Rephrase",
          "Recheck"
        ],
        "frames": [
          [
            2,
            2,
            0,
            0
          ],
          [
            2,
            2,
            4,
            0
          ],
          [
            0,
            2,
            2,
            4
          ]
        ],
        "captions": [
          "Write a base request and attach the count.",
          "Rephrase how the count is requested.",
          "Verify that the literal condition still asks for three bullets."
        ],
        "note": "Invented wording for §2.1’s prompt creation."
      },
      "after": "A paraphrase test keeps the objectively scored requirement fixed while changing what the model reads."
    },
    {
      "heading": "See how a checker’s convenience can hide an error",
      "text": "A notice begins “Hi, team” and has no other comma. The request forbids commas. The original text fails; under loose scoring dropping the first line makes the comma disappear. This shows why the paper treats loose scoring as a convention, with both helpful recoveries and possible false positives.",
      "page": 5,
      "ref": "§2.2 · False positives under loose verification",
      "figure": {
        "label": "Evaluate the output",
        "kind": "tokens",
        "names": [
          "Hi, team",
          "Opening",
          "Body",
          "Strict",
          "Loose"
        ],
        "frames": [
          [
            1,
            2,
            2,
            0,
            0
          ],
          [
            3,
            2,
            2,
            3,
            0
          ],
          [
            0,
            3,
            2,
            3,
            4
          ]
        ],
        "captions": [
          "The opening greeting contains a comma.",
          "A strict check on the original sees the violation.",
          "Removing the first line fixes this checker’s input only."
        ],
        "note": "Illustrated no-comma violation; line removal is one of the official loose operations."
      },
      "after": "If the unmodified draft is sent to software that cannot accept a comma, the original violation still matters."
    },
    {
      "heading": "Survey checks with genuinely different operations",
      "text": "An ending check compares text, a bullet check counts structure, a JSON check parses a complete representation, and a keyword check looks for specified content. A missing closing quote can break parsing while leaving every required word visible. The toy responses show which checks succeed independently.",
      "page": 3,
      "ref": "§2 · Table 1, verifiable instruction types",
      "figure": {
        "label": "Checker type",
        "kind": "grid",
        "names": [
          "Ending",
          "Bullets",
          "JSON",
          "Keyword"
        ],
        "frames": [
          [
            [
              1,
              0,
              null,
              null
            ],
            [
              null,
              null,
              null,
              null
            ]
          ],
          [
            [
              1,
              0,
              null,
              null
            ],
            [
              null,
              null,
              1,
              0
            ]
          ],
          [
            [
              1,
              1,
              null,
              null
            ],
            [
              null,
              null,
              1,
              0
            ]
          ]
        ],
        "captions": [
          "The notice has the required ending but the wrong bullet count.",
          "The separate JSON response parses and lacks a keyword.",
          "Fixing the notice’s bullet count does not repair the JSON content."
        ],
        "note": "Invented passes and failures for selected checker types in Table 1.",
        "rows": [
          "Notice",
          "Data"
        ]
      },
      "after": "The paper’s Figure 3 breaks down outcomes by instruction type. It helps distinguish common protocol failures from strengths elsewhere in the overall score."
    }
  ]
}
