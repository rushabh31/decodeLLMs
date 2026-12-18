export default {
  "reading": {
    "title": "Hugging Face · MMLU evaluation implementations",
    "url": "https://huggingface.co/blog/open-llm-leaderboard-mmlu",
    "lesson": "Compare the illustrated prompts and scoring paths for the same MMLU item. The exercise below shows why the selected letter can differ from the most likely unrestricted next token."
  },
  "sections": [
    {
      "heading": "Score answer letters separately from other next tokens",
      "text": "A scored model receives the question followed by an answer cue. For a toy item, its next-token probabilities for A, B, C, and D total just 50%, with the remaining half going to text that starts another style of response. Move among three possible probability assignments to see which answer is selected by the original GPT-3 procedure.\nEach choice probability belongs to one token after the answer cue. The other half of model probability can be distributed over text such as “I think.” Restricting the decision to the four choice letters selects the largest probability in that subset. An open-ended procedure that reads a generated paragraph gives a different evaluation.",
      "page": 6,
      "ref": "§4.1 · Few-shot prompt and Figure 6",
      "figure": {
        "label": "Model response",
        "alt": "Four answer probabilities and the selected choice visibly change.",
        "note": "The vertical guide marks 50%. The four candidate letters together carry 50% of all next-token probability.",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 234,
        draw(v, PI) {
          const cases=[[7,20,14,9],[13,10,21,6],[24,8,7,11]]
          const scores=cases[v-1]
          const max=Math.max(...scores)
          let svg=PI.text(320,29,'Candidate letter probability (%)')
          scores.forEach((p,i)=>{
            const y=62+43*i
            svg+=PI.text(66,y+6,'ABCD'[i],24)
            svg+=PI.rect(111,y-15,410,29,'#f1edf7',6)
            svg+=PI.rect(111,y-15,410*p/50,29,p===max?'#c7eadf':'#e4d8fa',6)
            svg+=PI.text(560,y+7,`${p}%`,22)
          })
          svg+=PI.path('M521 44v164','#9a81e5',3)
          return svg
        },
        readout(v) {
          const cases=[[7,20,14,9],[13,10,21,6],[24,8,7,11]]
          const scores=cases[v-1], max=Math.max(...scores)
          return `Case ${v}: choose ${'ABCD'[scores.indexOf(max)]} at ${max}% raw token probability. The four choices sum to 50%.`
        }
      },
      "after": "Restricting the selection to answer letters makes accuracy easy to grade. Different evaluations use different output formats and should state their settings. At the first setting B is the most probable valid answer even though its raw probability is one fifth. The other formatting options matter only if the scoring rule allows them."
    },
    {
      "heading": "Measure the gap between confidence and success",
      "text": "In ten invented questions, a model reports 80% confidence in every selected answer. It gets six correct. Average confidence is 80% and accuracy is 60%, making the reported confidence 20 percentage points too high for this group. A different group can have matching averages or the opposite mismatch.\nKeep the correctness count at six. Changing reported confidence from 80% to 60% improves calibration in this group without changing any selected letter. To see where the model needs help, collect separate confidence ranges and subjects rather than relying only on a model-wide average.",
      "page": 7,
      "ref": "§4.2 · Figure 8, zero-shot calibration",
      "figure": {
        "label": "Group comparison",
        "kind": "bars",
        "names": [
          "Confidence %",
          "Accuracy %"
        ],
        "frames": [
          [
            80,
            60
          ],
          [
            60,
            60
          ],
          [
            40,
            60
          ]
        ],
        "captions": [
          "The first group predicts eight successes but observes six.",
          "Group averages match when the reported confidence also equals 60%.",
          "The third group is underconfident by twenty percentage points."
        ],
        "note": "Accuracy matches across these invented groups, while confidence varies."
      },
      "after": "MMLU’s confidence plots compare accuracy and confidence by subject. Agreement on a group average can hide errors for individual confidence ranges."
    },
    {
      "heading": "Read the paper’s few-shot calibration result",
      "text": "Appendix A gives a maximum subject-level confidence gap up to 14% in the few-shot setting, compared with up to 24% in zero shot. The reported correlation between average confidence and accuracy is 0.81 versus 0.63. Correlation rewards similar ordering between subjects and can still be high with systematic overconfidence.\nA model can rank subjects by difficulty fairly well even if every confidence estimate is too high. Correlation reflects that ordering relationship. A maximum absolute gap highlights the largest mismatch and may be influenced by the hardest or least stable subject.",
      "page": 13,
      "ref": "Appendix A · Figures 10 and 11",
      "figure": {
        "label": "Calibration evidence",
        "kind": "bars",
        "names": [
          "Zero shot",
          "Few shot"
        ],
        "frames": [
          [
            24,
            14
          ],
          [
            63,
            81
          ],
          [
            19.4,
            0
          ]
        ],
        "captions": [
          "Maximum reported gap falls from 24 percentage points to 14.",
          "Confidence and accuracy correlation rises from 0.63 to 0.81, plotted on a 100-point scale.",
          "The paper separately reports 19.4% zero-shot RMS calibration error for Elementary Mathematics."
        ],
        "note": "Each frame has a different statistic. The final blank-value condition is a zero bar."
      },
      "after": "The two measures answer different questions. A model can order its better and worse subjects well while needing its reported probabilities recalibrated."
    },
    {
      "heading": "Separate recognizing a rule from carrying it out",
      "text": "A model correctly expands PEMDAS into its familiar arithmetic order mnemonic. Give it the invented expression 3 + 4 × 2 and see whether it evaluates multiplication first. Adding first gives 14, while multiplying first gives 11. The paper’s Figure 7 illustrates an analogous difference between recognizing a rule and reliably applying it.\nCarry out the multiplication of four and two before the addition. Compare the resulting eleven to what you get from adding the first two numbers first. The two possible answers show how a single missed instruction can produce an apparently reasonable option.",
      "page": 7,
      "ref": "§4.2 · Figure 7, procedural knowledge",
      "figure": {
        "label": "Apply arithmetic",
        "kind": "tokens",
        "names": [
          "3",
          "+",
          "4",
          "×",
          "2",
          "11"
        ],
        "frames": [
          [
            0,
            0,
            0,
            0,
            0,
            0
          ],
          [
            0,
            0,
            1,
            4,
            1,
            0
          ],
          [
            2,
            2,
            0,
            0,
            0,
            4
          ]
        ],
        "captions": [
          "Read the expression without assuming the first printed operation comes first.",
          "Evaluate the multiplication, four times two, to get eight.",
          "Add three to eight for the correct total of eleven."
        ],
        "note": "The sample expression is invented. The rule-versus-procedure contrast comes from Figure 7."
      },
      "after": "Two question types can probe different parts of the same subject. A single correct fact response does not show reliable execution of the corresponding procedure."
    },
    {
      "heading": "Compare scaling without treating size as a given cause",
      "text": "Table 1 gives average weighted scores of 25.9%, 24.9%, 26.0%, and 43.9% for GPT-3 Small, Medium, Large and X-Large in the paper’s few-shot setting. In a thought experiment a smooth trend fitted to only the first three would miss the last jump. This particular tested family supplies four observations, with both task and model factors still in play.\nThe four observed sizes describe a historical model family. Seeing a jump between the third and fourth points suggests an empirical trend worth testing, but the table cannot tell whether another architecture or training mixture would jump at the same size. Compare the actual tested conditions with the new one.",
      "page": 5,
      "ref": "§4.1 · Table 1, weighted accuracy",
      "figure": {
        "label": "Model sizes revealed",
        "kind": "trace",
        "names": [
          "Small",
          "Medium",
          "Large",
          "X-Large"
        ],
        "frames": [
          [
            25.9,
            24.9,
            null,
            null
          ],
          [
            25.9,
            24.9,
            26.0,
            null
          ],
          [
            25.9,
            24.9,
            26.0,
            43.9
          ]
        ],
        "captions": [
          "The first two sizes score near the four-way chance rate.",
          "GPT-3 Large reaches 26% in the reported few-shot comparison.",
          "X-Large reaches 43.9%, an increase of 17.9 points over Large."
        ],
        "note": "Values are weighted percentages from Table 1."
      },
      "after": "The table records a sharp change in this comparison. It does not guarantee the same pattern at an untested size or under a different protocol."
    }
  ]
}
