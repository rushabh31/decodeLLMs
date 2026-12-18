export default {
  "reading": {
    "title": "Scale Labs · Instruction-following evaluation",
    "url": "https://labs.scale.com/leaderboard/instruction_following",
    "lesson": "Compare the chart of prompt categories in this benchmark with IFEval’s verifiable types. Ask which conditions could be reduced to a deterministic checker and which require a person to judge the answer."
  },
  "sections": [
    {
      "heading": "Let two loose checks pass on different edits",
      "text": "An invented response has three lines, “Notice,” “FRIDAY,” and “Thanks all.” It is asked to use exactly three words and end with FRIDAY. Advance through the unchanged response and three line-removal variants. The official loose evaluator can count a success for each instruction separately even when no single variant satisfies both.\nAt the second setting, “FRIDAY” is not the last line, but the word count is three. At the third setting, it is the end, and the count is two. The loose implementation can credit the two conditions through distinct variants without locating one that satisfies both simultaneously.",
      "page": 4,
      "ref": "§2.2 · Equation 2 and released evaluation code",
      "figure": {
        "label": "Response version",
        "alt": "Displayed lines disappear and the count and ending status change independently.",
        "note": "The original loose evaluator tests each instruction over all variants before combining prompt-level flags.",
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
      "after": "The count passes after dropping the first line. The ending passes after dropping the last line. IFEval’s loose full-prompt result combines those per-instruction flags. Removing both outer lines still preserves the correct ending, but only one word remains. The counts illustrate why a full-prompt loose pass can be more permissive than a single cleaned response."
    },
    {
      "heading": "A long prompt has more ways to lose credit",
      "text": "Suppose a toy test has one prompt with one instruction and a second prompt with three. The first passes. Two instructions pass on the second. Prompt accuracy is one of two, while instruction accuracy is three of four. Fix one remaining check and prompt accuracy jumps by 50 percentage points even though only one condition changed.\nUse the count after the fix in both fractions. The instruction score gains one because one additional check passes. If the repaired response now passes its last unmet constraint, prompt score gains a full success too. Otherwise its all-or-nothing outcome stays the same.",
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
          "Counting only the first response, one of one prompts and instructions pass.",
          "The prompt rate is 1/2 and the individual-instruction rate is 3/4.",
          "Fixing the last condition moves both scores to 100%."
        ],
        "note": "Each row tracks its own denominator across the three frames.",
        "rows": [
          "Prompt",
          "Instr."
        ]
      },
      "after": "The strict and loose variants both use a prompt-level all-instructions rule. Which aggregate you read depends on whether partial success is valuable for the use case."
    },
    {
      "heading": "Test what happens when phrasing misleads",
      "text": "“Use three bullet points” and “Put the notice into a trio of bullets” designate the same count. If a toy model meets the former and misses the latter, the checker should apply the same three-bullet condition. The authors intentionally rephrase prompts and then review them, because variation in request wording is part of the behavior being measured.\nThe same checker applies to the direct and reworded request, even if the model follows one more often. A useful rephrasing test preserves exactly how many bullets are required. If the rewrite accidentally changes the condition, the difference no longer measures sensitivity to wording alone.",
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
          "Attach the same three-bullet instruction to a meaningful base request.",
          "Change “three” to “a trio” while preserving the requested count.",
          "Both phrasings still use the same deterministic count test."
        ],
        "note": "The question and paraphrase are invented."
      },
      "after": "A valid paraphrase preserves the underlying constraint. Manual review helps prevent the rewrite stage from changing what the benchmark intended to ask."
    },
    {
      "heading": "See how a checker’s convenience can hide an error",
      "text": "A requirement forbids commas. A toy response contains one comma only in the opening greeting. Under the strict checker it fails. Under the loose checker dropping the first line can make it pass, even though the delivered text still contains the forbidden punctuation. The paper notes a similar problem for word limits after dropping a line.\nA genuinely forbidden comma can be discarded by the transformation that removes the greeting. That makes the loose grade less reliable if downstream software receives the original response and rejects any comma. Compare failures in both modes for demanding output protocols.",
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
          "A comma appears on the invented opening line alone.",
          "The strict form retains that line and violates the requirement.",
          "One loose variant drops the greeting and returns a pass."
        ],
        "note": "A passing conditional variant does not modify the actual delivered response."
      },
      "after": "A client requiring parseable literal output would still experience the original failure. A loose result describes what recognizable formatting changes could rescue."
    },
    {
      "heading": "Survey checks with genuinely different operations",
      "text": "Citation-style formatting, keyword presence, and output language illustrate different kinds of requirement. In IFEval some checks are as local as finding an ending string. Others count structure, parse JSON, or verify language. In a toy notice, the correct closing phrase can coexist with too many bullets. A valid JSON answer can also be missing a required word.\nParsing JSON can fail due to one missing quote, even though humans understand the intended structure. Keyword matching might succeed on that same text. An evaluator that records the individual checks can identify why a response is unusable without collapsing errors with distinct causes into one diagnosis.",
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
          "The notice has the closing phrase but the wrong list length.",
          "Another response parses as JSON and omits a requested keyword.",
          "Fixing the notice layout affects only its bullet check."
        ],
        "note": "Blank means the condition was not requested. All checker outputs are invented.",
        "rows": [
          "Notice",
          "Data"
        ]
      },
      "after": "An aggregate score should be accompanied by a per-type breakdown when a deployment relies on a specific kind of instruction. Figure 3 of the paper provides a more detailed breakdown."
    }
  ]
}
