export default {
  "reading": {
    "title": "The Annotated S4 · illustrated state-space background",
    "url": "https://srush.github.io/annotated-s4/",
    "lesson": "Follow the recurrent diagram from the stored state into the next update. Our Mamba example adds the missing ingredient for selection by changing the effective step length with the input."
  },
  "sections": [
    {
      "heading": "Give an old clue a longer or shorter half-life",
      "text": "In the scalar gating case take A = −1 and B = 1. Start with gate feature 7 and new input 2. At step Δ, the retained share is exp(−Δ). The new state is exp(−Δ) × 7 plus (1 − exp(−Δ)) × 2.",
      "page": 8,
      "ref": "§3.5.1 · Theorem 1",
      "figure": {
        "label": "Effective step length",
        "alt": "A two-part horizontal bar shows how much the old state and new input contribute at different effective step lengths.",
        "note": "The two feature values and scalar transition form a teaching case from the paper’s gating interpretation.",
        "min": 1,
        "max": 9,
        "step": 2,
        "value": 5,
        "h": 250,
        draw(v,{text,rect,tag}){
          const a=Math.exp(-v/10),old=7*a,fresh=2*(1-a);
          return text(320,30,'Keep old clue or write new input?',24)+
            tag(155,86,'Old state = 7','#dceaff','#235cb4',251,45,23)+tag(485,86,'New input = 2','#c8f2e6','#00796e',251,45,23)+
            rect(63,130,514*a,26,'#235cb4',6)+rect(63+514*a,130,514*(1-a),26,'#00796e',6)+
            text(162,192,old.toFixed(2)+' from old',23,'#235cb4')+text(481,192,fresh.toFixed(2)+' from new',23,'#00796e')+
            text(320,236,'New state '+(old+fresh).toFixed(2),25);
        },
        readout(v){const a=Math.exp(-v/10);return 'Delta '+(v/10).toFixed(1)+' keeps '+Math.round(100*a)+'% of the old-state weight. The new state is '+(7*a+2*(1-a)).toFixed(2)+'.';}
      },
      "after": "For small Δ, the first term dominates. Increase Δ and the second term matters more. The full model learns many coefficients and the single number illustrates one case of selective updating."
    },
    {
      "heading": "Read an earlier token by following a retrieval cue",
      "text": "Read “B7 train weather map B7.” The repeated cue asks for the token that followed its previous occurrence, which was “train.” In its induction-head test the paper trains at 256 positions and evaluates up to 1,048,576 positions.",
      "page": 11,
      "ref": "§4.1.2 · Table 2",
      "figure": {
        "label": "Follow the repeated cue",
        "kind": "tokens",
        "names": [
          "B7",
          "train",
          "weather",
          "map",
          "B7",
          "train?"
        ],
        "frames": [
          [
            2,
            4,
            0,
            0,
            0,
            0
          ],
          [
            2,
            4,
            3,
            3,
            2,
            0
          ],
          [
            2,
            4,
            3,
            3,
            2,
            2
          ]
        ],
        "captions": [
          "Record that the first B7 is followed by “train.”",
          "Past distractors, the cue B7 appears again.",
          "The correct continuation retrieves “train” from that older association."
        ],
        "note": "The six-token arrangement is an invented instance of the reported induction task."
      },
      "after": "Recency alone would favor “map,” the wrong continuation. The task tests whether a stored cue-to-continuation association can survive intervening material."
    },
    {
      "heading": "Change one selective parameter at a time",
      "text": "Start with B, C and Δ fixed, giving validation perplexity 10.93. Vary only B for 10.15, only C for 9.98 or only Δ for 9.81. Make all three selective and the score becomes 8.71.",
      "page": 16,
      "ref": "§4.6.2 · Table 7",
      "figure": {
        "label": "Add selective controls",
        "kind": "trace",
        "names": [
          "None",
          "Only B",
          "Only C",
          "Only delta",
          "All three"
        ],
        "frames": [
          [
            10.93,
            null,
            null,
            null,
            null
          ],
          [
            10.93,
            10.15,
            9.98,
            9.81,
            null
          ],
          [
            10.93,
            10.15,
            9.98,
            9.81,
            8.71
          ]
        ],
        "captions": [
          "All three fixed gives 10.93.",
          "Single-coefficient changes give 10.15, 9.98 and 9.81.",
          "Making all three selective lowers the value to 8.71."
        ],
        "note": "The five values reproduce the paper’s validation perplexity ablation."
      },
      "after": "Lower perplexity indicates more probability on held-out text. The one-at-a-time changes support comparing the modeled role of each selective coefficient under this training setup."
    },
    {
      "heading": "Compose recurrence steps without reversing them",
      "text": "Begin at h = 4. Halving and adding 2 gives 4; quartering that and adding 1 gives 2. Reverse the maps: quarter and add 1 first to get 2, then halve and add 2 to get 3.",
      "page": 7,
      "ref": "§3.3.2 · Parallel scan",
      "figure": {
        "label": "Inspect the recurrence order",
        "kind": "trace",
        "names": [
          "Start",
          "After first",
          "After second"
        ],
        "frames": [
          [
            4,
            null,
            null
          ],
          [
            4,
            4,
            2
          ],
          [
            4,
            2,
            3
          ]
        ],
        "captions": [
          "Both sequences start at 4.",
          "Apply A and then B for states 4 and 2.",
          "Apply B and then A for states 2 and 3."
        ],
        "note": "The two toy affine transformations are the same in both traces."
      },
      "after": "A scan combines adjacent operations without losing their order. Associativity says grouping the same ordered maps is legal. The two different outputs here show why swapping maps is another matter."
    },
    {
      "heading": "Combine the scanned branch with a token gate",
      "text": "One path in the Mamba block uses a convolution and selective SSM. Another generates a nonlinear gate. Give the scan a toy output coordinate of 0.8 and the gate 0.25, then multiply to get 0.20 before the final projection.",
      "page": 8,
      "ref": "§3.4 · Figure 3",
      "figure": {
        "label": "Change the output gate",
        "kind": "bars",
        "names": [
          "Scan output",
          "Gate",
          "Product"
        ],
        "frames": [
          [
            0.8,
            0.25,
            0.2
          ],
          [
            0.8,
            0.5,
            0.4
          ],
          [
            0.8,
            1,
            0.8
          ]
        ],
        "captions": [
          "Gate 0.25 passes a product of 0.20.",
          "Gate 0.5 passes 0.40.",
          "Gate 1 passes the full 0.8 coordinate."
        ],
        "note": "The scalar outputs illustrate multiplication before the final projection."
      },
      "after": "The state can preserve information that the block suppresses at its output. Moving the gate toward one transmits more of 0.8 without requiring the recurrent branch to write a new value."
    }
  ]
};
