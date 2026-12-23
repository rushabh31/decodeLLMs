export default {
  "reading": {
    "title": "Context Rot · Needle-in-a-haystack setup",
    "url": "https://www.trychroma.com/research/context-rot",
    "lesson": "Compare Chroma’s diagram of one inserted needle with the list exercise below. The first asks where an answer is written. The second asks what state follows from several distant edits."
  },
  "sections": [
    {
      "heading": "Follow the latent list through harmless edits",
      "text": "Begin at [4, 7]. Append 3 for [4, 7, 3]. The first reversal gives [3, 7, 4] and the second restores [4, 7, 3]. Removing 7 leaves [4, 3], so the final sum is 7.",
      "page": 5,
      "ref": "§2.1 · Latent List example",
      "figure": {
        "label": "Transcript step",
        "alt": "List values move after reversals and disappear on removal.",
        "note": "These toy updates use the paper’s Latent List setup.",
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
      "after": "A distractor can change intermediate state even when it cancels out later. The final output still depends on executing the relevant updates in order."
    },
    {
      "heading": "Separate input length from the number of updates",
      "text": "A 20-operation toy transcript has five relevant updates. Add 20 irrelevant operations without adding work to the latent list itself. Then keep the full length at 40 and make 15 of the operations relevant. The second change stresses tracking as well as search.",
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
          "Five relevant updates appear among 20 operations.",
          "Forty total operations retain the same five relevant updates.",
          "Forty operations now include 15 relevant ones."
        ],
        "note": "The operation counts are invented."
      },
      "after": "A longer transcript can become harder even at fixed state updates, and a fixed-length transcript can become harder when it contains more relevant changes."
    },
    {
      "heading": "A missing answer calls for a complete search",
      "text": "A reading-room repair schedule names Monday and Wednesday. A Friday query asks for a missing item, so copying Wednesday would supply an unsupported value. Add a named Friday slot and the place to report a specific answer comes into evidence.",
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
          "Read the existing Monday and Wednesday repair slots.",
          "With Friday absent, state that the transcript gives no Friday slot.",
          "With Friday added, copy the newly provided time."
        ],
        "note": "The repair schedule illustrates the paper’s IDK task."
      },
      "after": "The negative case requires recognizing absence after inspecting the relevant source, rather than simply failing to find a known string."
    },
    {
      "heading": "Read a numeric near miss differently from a printed list",
      "text": "For Latent List, a requested printed list needs an exact match. The paper scores integer answers with a normalized absolute error that approaches zero credit as the error grows. For toy answer 20, predictions 20, 19, and 0 earn approximately 1, 0.95, and 0.",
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
          "Answer 20 gives full credit.",
          "Answer 19 gives about 0.95.",
          "Answer 0 scores near zero."
        ],
        "note": "The example values are invented and the closeness score is rounded."
      },
      "after": "A miss of one in an integer and changing one list entry can be scored differently by design. Describe the output type before comparing error rates."
    },
    {
      "heading": "Explain how two matching keys can still be ambiguous",
      "text": "Find three rain requests: a poem, a recipe, and a second poem. Remove the recipe by checking the form. Then select the later of the two remaining poems. The snow poem supplies the right form and the wrong topic, so it also drops out.",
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
          "Rain matches two poems and one recipe.",
          "Poem form leaves two candidates in order.",
          "Keep the second poem and copy its reply."
        ],
        "note": "The example transcript is invented."
      },
      "after": "Both keys are needed before applying the ordinal. Matching one salient phrase can leave several plausible replies."
    }
  ]
}
