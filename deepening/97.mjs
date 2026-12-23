export default {
  "reading": {
    "title": "Hugging Face · MMLU evaluation implementations",
    "url": "https://huggingface.co/blog/open-llm-leaderboard-mmlu",
    "lesson": "Compare the illustrated prompts and scoring paths for the same MMLU item. The exercise below shows why the selected letter can differ from the most likely unrestricted next token."
  },
  "sections": [
    {
      "heading": "Score answer letters separately from other next tokens",
      "text": "After the answer cue, suppose the four choices get probabilities A = 0.07, B = 0.20, C = 0.14 and D = 0.09. They sum to 0.50. The other 0.50 can go to tokens that start a paragraph or a different format. The highest permitted candidate is B. Move to another distribution and see which letter the same rule selects.",
      "page": 6,
      "ref": "§4.1 · Few-shot prompt and Figure 6",
      "figure": {
        "label": "Model response",
        "alt": "Four answer probabilities and the selected choice visibly change.",
        "note": "Invented option probabilities. The graph leaves probability mass for all other tokens.",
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
      "after": "The original procedure grades a next-token ranking. A protocol that lets the model generate an explanation and reads its last letter could behave differently."
    },
    {
      "heading": "Measure the gap between confidence and success",
      "text": "Read ten chosen letters with confidence 0.80 for each. The key marks six correct, so group accuracy is 0.60. Lower the confidence label to 0.60 while leaving the choices unchanged. Then confidence agrees with the empirical rate and the accuracy stays at six out of ten.",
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
          "80% confidence overstates observed accuracy by 20 points.",
          "60% confidence matches six successes among ten.",
          "40% understates the same success rate by 20 points."
        ],
        "note": "Toy confidence with six correct in every setting."
      },
      "after": "One group mean can match even when some confidence bands are poorly calibrated. More data per subject and band give a better comparison."
    },
    {
      "heading": "Read the paper’s few-shot calibration result",
      "text": "The few-shot maximum subject gap between average confidence and accuracy is 14 percentage points, versus 24 zero-shot. Their correlations are 0.81 and 0.63, respectively. Consistently raising confidence across all subjects can preserve a correlation while changing every gap.",
      "page": 13,
      "ref": "Appendix A · Figures 10 and 11",
      "figure": {
        "label": "Calibration evidence",
        "kind": "grid",
        "names": ["Zero shot", "Few shot"],
        "rows": ["Max gap (pp)", "Correlation × 100", "Math RMS %"],
        "frames": [
          [[24, 14], [null, null], [null, null]],
          [[24, 14], [63, 81], [null, null]],
          [[24, 14], [63, 81], [19.4, null]]
        ],
        "captions": [
          "The maximum observed gap falls from 24 points to 14.",
          "Correlation rises from 0.63 to 0.81.",
          "Read the elementary mathematics RMS result on its own."
        ],
        "note": "Appendix A, Figure 11 reports the gap and correlations. §4.2 (PDF p. 7) reports Elementary Mathematics RMS in the zero-shot setting."
      },
      "after": "The paper separately reports a 19.4% zero-shot RMS calibration error for elementary mathematics. That statistic is a different summary from the maximum subject-level gap."
    },
    {
      "heading": "Separate recognizing a rule from carrying it out",
      "text": "Knowing what PEMDAS stands for does not evaluate 3 + 4 × 2. If you add first you get 7 × 2 = 14. Multiplication first gives 8, followed by 3 + 8 = 11. One exercise tests recognition of a convention. The other tests whether the model uses it at the right point in a calculation.",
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
          "Identify both operations before choosing one.",
          "Compute 4 × 2 = 8 first.",
          "Add the remaining 3 to get 11."
        ],
        "note": "Invented expression illustrating the order-of-operations distinction."
      },
      "after": "Figure 7 contrasts facts and operations in this way. Correctly recalling one rule definition is weaker evidence than applying it across a range of questions."
    },
    {
      "heading": "Compare scaling without treating size as a given cause",
      "text": "Read four few-shot scores for GPT-3 sizes in Table 1. Small gets 25.9%, Medium 24.9% and Large 26.0%. The jump to 43.9% comes at X-Large. A fit based on the first three would be a poor prediction for that final row.",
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
          "Small and Medium are near 25% chance.",
          "Large reaches 26.0%.",
          "X-Large improves 17.9 points over Large."
        ],
        "note": "Exact weighted accuracy estimates from Table 1."
      },
      "after": "The four results measure one family on one benchmark. They cannot fix the location of a gain under arbitrary architectures, data or evaluation formats."
    }
  ]
}
