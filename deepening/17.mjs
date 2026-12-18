export default {
  "reading": {
    "title": "Inside RoPE: Rotary Magic into Position Embeddings · LearnOpenCV (method-level)",
    "url": "https://learnopencv.com/rope-position-embeddings/",
    "lesson": "Start with the paired-dimension drawing and inspect the angular spacing in its fast-clock and slow-clock plots. Our two-arrow figure holds the query fixed and shows exactly how relative rotation changes one component of an attention comparison."
  },
  "sections": [
    {
      "heading": "Make the dot product respond to distance",
      "text": "Imagine a two-coordinate query and key that both start as [1, 0]. Hold the query’s position at zero. Give each extra position a teaching rotation of 30 degrees. At a gap of one, the key turns 30 degrees and the dot product falls to about 0.87. At a gap of three, the key turns 90 degrees, giving a dot product of zero for that pair.",
      "page": 3,
      "ref": "§2.2 · Rotary Embeddings",
      "after": "RoPE rotates both query and key vectors in many coordinate pairs, each at its assigned rate. If both positions advance together by the same offset, their angle difference stays unchanged for a given pair, so the dot product stays unchanged.\n\nThe arrows represent two features together, allowing one coordinate to rotate into the other. At a relative right angle the dot product for these particular arrows is zero. That does not erase the word from the larger attention computation, because many other coordinate pairs contribute to the score.",
      "figure": {
        "label": "Position gap",
        "min": 0,
        "max": 4,
        "step": 1,
        "value": 2,
        "h": 241,
        "alt": "A rotating key arrow moves around a fixed query arrow and a displayed score updates with their relative angle.",
        "note": "This 30-degree rate is chosen for the drawing. Real RoPE uses many frequency bands and content vectors determine their initial directions.",
        draw(v,g){
         const {text,circle,arrow,line}=g
         const a=v*Math.PI/6,x=232,y=127,r=67,q=r-7
         return text(222,30,'One rotary coordinate pair',23)+circle(x,y,r,'none','#d2cce5',2)
           +line(x-r-14,y,x+r+14,y,'#d2cce5',2)+line(x,y-r-12,x,y+r+12,'#d2cce5',2)
           +arrow(x,y,x+q,y,'#285db5',4)+arrow(x,y,x+r*Math.cos(a),y-r*Math.sin(a),'#6746ce',3)
           +text(500,80,`Gap ${v}`,25)
           +text(500,125,`Angle ${30*v}°`,23,'#6746ce')
           +text(500,169,`Dot ${Math.cos(a).toFixed(2)}`,23,'#00796e')
           +text(241,223,'Blue query · purple key',21)
        },
        readout(v){
         return `With a gap of ${v}, the key rotates ${v*30} degrees relative to the query. The dot product is ${Math.cos(v*Math.PI/6).toFixed(2)}.`
        }
      }
    },
    {
      "heading": "Normalize a vector without centering it",
      "text": "An incoming activation can have large values, which make subsequent processing sensitive to scale. RMSNorm divides each coordinate by the root mean square of the vector, with a small stabilizer and learned per-coordinate scaling in the actual layer. Ignoring those extras in a toy pair [3, 4], the denominator is the square root of 12.5, about 3.54. The result is about [0.85, 1.13].",
      "page": 3,
      "ref": "§2.2 · Pre-normalization",
      "after": "The original layers put this normalization before attention and before each feed-forward sublayer. In the toy example it preserves the direction while taming the scale.\n\nThe denominator is shared by the two coordinates. Both numbers therefore shrink by the same factor, keeping the larger second coordinate larger. Rescaling is distinct from subtracting an average to center the vector. The toy ignores extra learned scales to show this shared part of the operation.",
      "figure": {
        "label": "Two coordinates through RMS",
        "kind": "bars",
        "names": [
          "First",
          "Second"
        ],
        "frames": [
          [
            3,
            4
          ],
          [
            9,
            16
          ],
          [
            0.85,
            1.13
          ]
        ],
        "captions": [
          "Start with each coordinate of the activation pair.",
          "Square the coordinates and average their values to get 12.5.",
          "Divide the original coordinates by the square root of that average."
        ],
        "note": "The middle frame shows squared terms. The final frame ignores the learned scaling and tiny stabilizing term."
      }
    },
    {
      "heading": "Use a gate to shape a feed-forward update",
      "text": "LLaMA replaces a simple rectifier with SwiGLU. One learned projection supplies a value for each channel. Another passes through the smooth SiLU function and gates the value by multiplication. Imagine one projected value of three and a positive gate output of 0.8. The gated result is 2.4. In a different context that channel can be mostly suppressed if the other projection yields a gate near zero.",
      "page": 3,
      "ref": "§2.2 · SwiGLU activation",
      "after": "A second linear map then mixes the gated features back into the model’s width. Different positions can activate different channels using the same weights.\n\nLook at the extracted value of three across all three frames. Only its gate changes, so it is easy to see which operation controls the output. The full feed-forward layer performs many such combined operations in parallel and mixes them back into the model representation.",
      "figure": {
        "label": "Gated update components",
        "kind": "bars",
        "names": [
          "Projected",
          "Gate",
          "Output"
        ],
        "frames": [
          [
            3,
            0,
            0
          ],
          [
            3,
            0.8,
            2.4
          ],
          [
            3,
            0.2,
            0.6
          ]
        ],
        "captions": [
          "With a zero gate, no update from this channel gets through.",
          "A gate of 0.8 passes a contribution of 2.4.",
          "In a context with a smaller gate, the update becomes 0.6."
        ],
        "note": "These invented numbers depict positive gate outputs. SiLU can also yield negative values."
      }
    },
    {
      "heading": "Normalize choice likelihood by answer length",
      "text": "The authors score multiple-choice completions with the language model. On many tasks they normalize the likelihood by the length of the completion using a character-based convention and apply a different context-based normalization on selected datasets. In an illustrative log-space version, a longer answer totals minus six over 12 characters, and a shorter answer totals minus four over four. The mean scores of minus 0.5 and minus one reverse the total ordering.",
      "page": 4,
      "ref": "§3 · Evaluation setup",
      "after": "The appropriate comparison depends on the reported rule. This example distinguishes accumulated log probability from a per-character value.\n\nWhen comparing the long and short answer, say the unit of normalization aloud. The toy divides the accumulated score by written characters. A different benchmark might divide by tokens or use a background probability as a reference. The ranking depends on this choice.",
      "figure": {
        "label": "Completion scores in log space",
        "kind": "trace",
        "names": [
          "Short total",
          "Long total",
          "Short mean",
          "Long mean"
        ],
        "frames": [
          [
            -4,
            -6,
            null,
            null
          ],
          [
            -4,
            -6,
            -1,
            null
          ],
          [
            -4,
            -6,
            -1,
            -0.5
          ]
        ],
        "captions": [
          "Totals favor the short answer because it accumulates fewer log terms.",
          "The short answer averages minus one per character in this toy comparison.",
          "The long answer averages minus one half per character, which gives it the higher normalized score."
        ],
        "note": "The point sequence contrasts two score definitions. It does not indicate time or training progress."
      }
    },
    {
      "heading": "Measure a base model and its instruction-tuned sibling",
      "text": "The original study reports 63.4 average five-shot MMLU for its 65B base model and 68.9 for the 65B instruction-tuned LLaMA-I. The parameter count is the same, so the 5.5-point gap is associated with how the variants were trained and evaluated. The paper describes this as a preliminary instruction-tuning experiment and compares against other tuned models at nearby sizes.",
      "page": 7,
      "ref": "§4 · Tables 9–10",
      "after": "Keep the suffix when quoting the score. The metric covers subject questions, so it cannot answer whether the model will hold a useful conversation in any setting.\n\nThe base model and the instruction-tuned model store the same number of parameters here. The change is that the latter trained further using instruction examples. This helps explain how a model family can contain checkpoints of equal size whose answers serve different goals.",
      "figure": {
        "label": "Ways to compare 65B results",
        "kind": "bars",
        "names": [
          "Base 65B",
          "LLaMA-I 65B",
          "Gap"
        ],
        "frames": [
          [
            63.4,
            0,
            0
          ],
          [
            63.4,
            68.9,
            0
          ],
          [
            63.4,
            68.9,
            5.5
          ]
        ],
        "captions": [
          "The unadapted 65B model reaches 63.4 on five-shot MMLU.",
          "The instruction-tuned model of the same size reaches 68.9.",
          "Subtract the two reported means to get 5.5 points."
        ],
        "note": "The third value compares scores in percentage points. The model scores are percentages."
      }
    }
  ]
}
