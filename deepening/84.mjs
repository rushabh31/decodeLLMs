export default {
  "reading": {
    "title": "Context Rot · Needle-in-a-haystack setup",
    "url": "https://www.trychroma.com/research/context-rot",
    "lesson": "Compare Chroma’s diagram of one inserted needle with the list exercise below. The first asks where an answer is written. The second asks what state follows from several distant edits."
  },
  "sections": [
    {
      "heading": "Follow the latent list through harmless edits",
      "text": "Start with a list containing 4 and 7. The invented transcript first appends 3, reverses twice, then removes 7. Move through it and predict the final list. A pair of reversals changes the intermediate arrangement but contributes no net change to the final query.\nUse a counter to separate the two kinds of change. Appending and removing change which values are present at the end. Reversing twice changes positions during the transcript, then restores their previous order. Predict the sum as well as the last displayed list. You should get 4 + 3 = 7.",
      "page": 5,
      "ref": "§2.1 · Latent List example",
      "figure": {
        "label": "Transcript step",
        "alt": "List values move after reversals and disappear on removal.",
        "note": "The toy operations illustrate distractors that cancel locally.",
        "min": 0,
        "max": 4,
        "step": 1,
        "value": 2,
        "h": 224,
        draw(v, PI) {
          const labels = ['Start with [4, 7]', 'Append 3', 'Reverse once', 'Reverse again', 'Remove 7']
          const lists = [[4,7],[4,7,3],[3,7,4],[4,7,3],[4,3]]
          let svg = PI.text(320,35,labels[v],26)
          lists[v].forEach((x,i) => {
            const cx = 320 + 130 * (i - (lists[v].length - 1)/2)
            svg += PI.tag(cx,105,String(x),x === 3 ? '#c7eadf' : '#e5dafa','#403070',104,64,27)
          })
          for(let i=0;i<5;i++) svg += PI.circle(180+70*i,189,i === v ? 13 : 8,i <= v ? '#7152dc' : '#ddd8eb')
          return svg
        },
        readout(v) {
          const lists = ['4, 7','4, 7, 3','3, 7, 4','4, 7, 3','4, 3']
          return `Step ${v} leaves [${lists[v]}]. ${v===4 ? 'Their sum is 7.' : 'Continue to the final query.'}`
        }
      },
      "after": "The two reversals consume context and must be interpreted in the right order. The relevant append and remove determine the final state. Compare step one with step three. Both have the same list even though the intervening step has different entries at the ends. Looking only at the last operation before the query can miss this cancellation."
    },
    {
      "heading": "Separate input length from the number of updates",
      "text": "A longer context can contain more relevant operations, more distractors, or both. Take a toy 20-operation transcript with five relevant updates. First insert 20 canceling operations. Then keep total length at 40 and make 15 operations relevant. The first change tests reading farther for the same computation. The second asks the solver to do more state tracking within the same size of input.\nWhen comparing the first two settings, both readers must carry five meaningful updates forward. The larger transcript only increases the amount of unrelated text to scan. The third setting asks for more updates at the same length. Holding one factor steady makes it easier to tell whether search or state tracking is failing.",
      "page": 4,
      "ref": "§2.1 · Relevant operations and distractors",
      "figure": {
        "label": "Transcript design",
        "kind": "shares",
        "names": [
          "Relevant",
          "Distractors"
        ],
        "frames": [
          [
            5,
            15
          ],
          [
            5,
            35
          ],
          [
            15,
            25
          ]
        ],
        "captions": [
          "Five relevant operations are spread through 20 total operations.",
          "Five relevant operations now compete with 35 distractors.",
          "A fixed length of 40 operations now contains 15 relevant updates."
        ],
        "note": "Operation counts in this experiment are invented. The strips show relative proportions."
      },
      "after": "Length and reasoning complexity can be adjusted independently. The paper’s predefined levels use 1, 5, and 20 relevant operations."
    },
    {
      "heading": "A missing answer calls for a complete search",
      "text": "A reading-room transcript names Monday and Wednesday repair slots. The question asks for a Friday slot, and the room’s schedule in this transcript contains no Friday entry. Matching two out of three day names offers no evidence for Friday. In an answerable variant, adding one explicit Friday slot changes the valid response entirely.\nA useful check is to ask what evidence would change your response. Finding a Friday entry would let you quote it. Finding another Monday entry adds no direct evidence. In the absent case the model must resist inventing a plausible time simply because a question presupposes one.",
      "page": 10,
      "ref": "§3.1.3 · IDK as a missing key",
      "figure": {
        "label": "Schedule version",
        "kind": "tokens",
        "names": [
          "Monday",
          "Wednesday",
          "Friday",
          "Answer"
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
            3,
            4
          ],
          [
            2,
            2,
            2,
            2
          ]
        ],
        "captions": [
          "The two named slots establish what can be retrieved.",
          "When Friday is queried and absent, say the transcript gives no Friday slot.",
          "Add Friday to the schedule and copy its actual value."
        ],
        "note": "This toy schedule models IDK’s absent-key case, not a measured benchmark sample."
      },
      "after": "An error can be over-answering a missing key or abstaining on a real one. Testing both cases exposes different ways to fail."
    },
    {
      "heading": "Read a numeric near miss differently from a printed list",
      "text": "Under the paper’s Latent List scoring, a printed list must match exactly. For integer queries, the score instead drops as absolute error grows relative to the true answer, and bottoms out at zero. If a toy list sums to 20, answers 20, 19, and 0 receive approximately 1, 0.95, and 0. The same closeness notion is absent when the requested result is a literal list.\nThe printed-list rule is sensitive to exact reproduction even when the reader recognizes the intended values. The sum rule instead treats a small numerical miss as evidence of partial success. A score of 0.95 does not identify where an earlier update went wrong. It identifies how close the reported result came to this particular target.",
      "page": 5,
      "ref": "§2.1 · Latent List scoring function",
      "figure": {
        "label": "Sum prediction",
        "kind": "bars",
        "names": [
          "True value",
          "Prediction",
          "Score ×100"
        ],
        "frames": [
          [
            20,
            20,
            100
          ],
          [
            20,
            19,
            95
          ],
          [
            20,
            0,
            0
          ]
        ],
        "captions": [
          "A sum of 20 exactly matches the result and earns full credit.",
          "An error of one relative to 20 lowers the score to roughly 95%.",
          "A prediction of zero misses the target by its full magnitude and scores near zero."
        ],
        "note": "Percent-like score bars represent scaled scores. The sums are toy integers."
      },
      "after": "Performance numbers depend on what the grader rewards. A numerically close sum can conceal a much larger mistake on an individual list element."
    },
    {
      "heading": "Explain how two matching keys can still be ambiguous",
      "text": "Imagine an earlier transcript contains a rain poem, a snow poem, a rain recipe, and finally another rain poem. The request asks for the second rain poem. Topic alone leaves three candidates. Adding format leaves two, and rank identifies the later poem. A solver that finds one good-looking match may have skipped the exact condition under test.\nTrace the order of the ruled-out items. The snow poem fails the first key, while the rain recipe passes that key and fails the next one. If you changed the recipe to a rain poem, it would enter the ordered list and potentially shift which candidate receives the rank second.",
      "page": 10,
      "ref": "§3.1.2 · MRCR nested dictionary",
      "figure": {
        "label": "Retrieval constraint",
        "kind": "tokens",
        "names": [
          "Rain poem",
          "Snow poem",
          "Rain food",
          "Rain rhyme"
        ],
        "frames": [
          [
            2,
            3,
            2,
            2
          ],
          [
            2,
            0,
            3,
            2
          ],
          [
            3,
            0,
            0,
            4
          ]
        ],
        "captions": [
          "Topic filtering keeps both rain poems and one rain recipe.",
          "Format removes the recipe and leaves two candidates in original order.",
          "Ordinal selection chooses the second matching poem."
        ],
        "note": "The four transcript fragments are invented and shortened for display."
      },
      "after": "The two keys pick an ordered list of candidates. The final selector refers to a position within that list instead of the exact global turn number."
    }
  ]
}
