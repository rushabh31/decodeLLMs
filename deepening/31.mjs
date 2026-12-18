export default {
  "reading": {
    "title": "The Annotated S4 · illustrated state-space background",
    "url": "https://srush.github.io/annotated-s4/",
    "lesson": "Follow the recurrent diagram from the stored state into the next update. Our Mamba example adds the missing ingredient for selection by changing the effective step length with the input."
  },
  "sections": [
    {
      "heading": "Give an old clue a longer or shorter half-life",
      "text": "In the paper’s scalar gating special case, a stored feature and a new input trade off. Let the stored gate feature be 7 and the next token contribute 2. With A = −1 and B = 1, a step length delta turns into a retention of exp(−delta). The new state is retention × 7 plus the remaining share × 2. Try small and large deltas before deciding how strongly the gate feature should move.\n\nTry delta near the lower end and look at the portion of the bar contributed by the old state. Since exp(−delta) starts near one, the new input gets little weight. Larger steps give the incoming feature more influence.",
      "page": 8,
      "ref": "§3.5.1 · Theorem 1",
      "figure": {
        "label": "Effective step length",
        "alt": "A two-part horizontal bar shows how much the old state and new input contribute at different effective step lengths.",
        "note": "Toy scalar special case with A = −1 and B = 1. Delta values are represented in tenths.",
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
      "after": "Mamba learns the input-to-delta calculation alongside the write and read projections. The scalar example isolates the connection between step length and gating. A full selective layer has many state coordinates and weights."
    },
    {
      "heading": "Read an earlier token by following a retrieval cue",
      "text": "The induction-heads toy task asks a model to complete a repeated cue. In the small sequence “B7 train weather map B7,” the model should continue with “train” because that token followed the earlier B7. Distractors can intervene. The paper’s test trains on length 256 and evaluates at lengths up to 1,048,576. Compare cue repetition with copying the most recently seen distractor.\n\nThe target is “train” because it followed the earlier B7, not because it was the most recent meaningful word. Copying the last thing seen would miss the cue-to-continuation association the experiment is designed to probe.",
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
          "The first B7 is followed by train, establishing the association.",
          "Distractors arrive and the cue B7 appears again.",
          "The task rewards retrieving train at the repeated cue rather than repeating a distractor."
        ],
        "note": "Simplified invented sequence. The study used synthetic symbolic sequences and varied the length."
      },
      "after": "The paper reports that the selective state-space layer solves the synthetic induction task even at the longest tested lengths. That is evidence about this specific retrieval rule, separate from open-ended long-context question answering."
    },
    {
      "heading": "Change one selective parameter at a time",
      "text": "The paper’s ablation asks whether choosing what to read, what to write or how quickly to update is sufficient. When all three are fixed, the model’s validation perplexity is 10.93. Making only delta input-dependent reduces it to 9.81. Making only B or C selective gives 10.15 and 9.98. When delta, B and C all depend on the input, perplexity falls further to 8.71.\n\nPerplexity measures how surprising held-out text is to the language model. Lower values mean the model assigns more probability to the observed continuations. The comparison uses that measure to ask how much making coefficients input-dependent helped.",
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
          "A fixed recurrence gives perplexity of 10.93.",
          "Each selective ingredient helps on its own, with delta strongest in this ablation.",
          "Combining all three gives the lowest reported perplexity, 8.71."
        ],
        "note": "Validation perplexity for the ablation’s language-model setting. Lower is better."
      },
      "after": "The individual differences need not add linearly. The experiment measures the combined model and budget, and supports selection of multiple parameters for that use case."
    },
    {
      "heading": "Compose recurrence steps without reversing them",
      "text": "Parallel scans can group adjacent updates, but the earlier update must still run first. Start from state 4. Apply map A, which halves the state and adds 2, then map B, which quarters it and adds 1. The intermediate state is 4 and the final state is 2. Reverse A and B, and the intermediate state is 2 while the final state is 3. Grouping is allowed even when reordering is not.\n\nYou can verify by applying the two operations to the same starting state in both orders. A scan can group them as one function, but the functions’ order is part of that group’s definition.",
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
          "Begin each two-step recurrence with the same scalar state.",
          "Map A then map B leaves a final state of 2.",
          "Map B then map A leaves a final state of 3."
        ],
        "note": "Invented affine maps. The scan’s associative combination preserves token order."
      },
      "after": "Parallelism combines step summaries in a tree, shortening the dependency chain across positions while retaining their temporal order. During generation only the next recurrence step is needed."
    },
    {
      "heading": "Combine the scanned branch with a token gate",
      "text": "The Mamba block creates two streams from an input representation. One goes through a short convolution and selective SSM. The other applies a nonlinear gate. Their product goes through an output projection. In a toy scalar coordinate, if the scan gives 0.8 and the gate gives 0.25, the product is only 0.20. The scan can carry a useful feature over time while a gate adjusts how much reaches the block’s output.\n\nA zero output from the gate would hide this coordinate from the next block even if the state had retained it. That is different from forgetting the coordinate inside the recurrence.",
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
          "A gate of 0.25 passes one quarter of the scanned feature.",
          "A gate of 0.5 makes the delivered feature 0.4.",
          "A gate value of 1 leaves the scanned coordinate unchanged before projection."
        ],
        "note": "Toy activations. The actual gate is a learned nonlinear stream rather than a literal probability."
      },
      "after": "Keep the two controls separate. Delta shapes how the recurrence updates its stored state. The block-level gate multiplies the branch response after that recurrence."
    }
  ]
};
