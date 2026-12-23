export default {
  "reading": {
    "title": "Inside RoPE: Rotary Magic into Position Embeddings · LearnOpenCV (method-level)",
    "url": "https://learnopencv.com/rope-position-embeddings/",
    "lesson": "Start with the paired-dimension drawing and inspect the angular spacing in its fast-clock and slow-clock plots. Our two-arrow figure holds the query fixed and shows exactly how relative rotation changes one component of an attention comparison."
  },
  "sections": [
    {
      "heading": "Make the dot product respond to distance",
      "text": "Set both content vectors to [1, 0]. Choose the query position as the relative origin and look back to an earlier key. Rotating the key by −30 degrees per position of lookback puts it at about [0.87, −0.50] for a gap of one. At gap three it is [0, −1], giving a dot product of zero.",
      "page": 3,
      "ref": "§2.2 · Rotary Embeddings",
      "after": "The query is unchanged, so its dot product reads the first coordinate of the key. Real rotary attention uses multiple coordinate pairs at different frequencies, which keeps the effect of relative position richer than this single-angle example.",
      "figure": {
        "label": "Position gap",
        "min": 0,
        "max": 4,
        "step": 1,
        "value": 2,
        "h": 241,
        "alt": "A rotating key arrow moves around a fixed query arrow and a displayed score updates with their relative angle.",
        "note": "The single rotational frequency and vectors are invented.",
        draw(v,g){
         const {text,circle,arrow,line}=g
         const a=v*Math.PI/6,x=232,y=127,r=67,q=r-7
         return text(222,30,'One rotary coordinate pair',23)+circle(x,y,r,'none','#d2cce5',2)
           +line(x-r-14,y,x+r+14,y,'#d2cce5',2)+line(x,y-r-12,x,y+r+12,'#d2cce5',2)
           +arrow(x,y,x+q,y,'#285db5',4)+arrow(x,y,x+r*Math.cos(a),y+r*Math.sin(a),'#6746ce',3)
           +text(500,80,`Gap ${v}`,25)
           +text(500,125,`Angle ${30*v}°`,23,'#6746ce')
           +text(500,169,`Dot ${Math.cos(a).toFixed(2)}`,23,'#00796e')
           +text(241,223,'Blue query · purple key',21)
        },
        readout(v){
         return `With a gap of ${v}, the earlier key rotates ${v*30} degrees clockwise relative to the query. The dot product is ${Math.cos(v*Math.PI/6).toFixed(2)}.`
        }
      }
    },
    {
      "heading": "Normalize a vector without centering it",
      "text": "Square 3 and 4 to get 9 and 16. Their mean is 12.5, whose square root is about 3.54. Divide the original coordinates by that positive scale to get approximately [0.85, 1.13].",
      "page": 3,
      "ref": "§2.2 · Pre-normalization",
      "after": "Both outputs remain positive because you divided by a common scale without subtracting the vector mean. In the learned layer, an epsilon stabilizes that divisor and learned scales multiply individual coordinates.",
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
          "The input is [3, 4].",
          "The intermediate squares are [9, 16].",
          "The normalized coordinates are approximately [0.85, 1.13]."
        ],
        "note": "The calculation omits the epsilon and learned per-coordinate factors."
      }
    },
    {
      "heading": "Use a gate to shape a feed-forward update",
      "text": "Take a channel whose value projection is 3. The other projection passes through SiLU and produces a toy gate of 0.8. Multiply to get 2.4. In another context, a gate of 0.2 gives 0.6 with the same value projection.",
      "page": 3,
      "ref": "§2.2 · SwiGLU activation",
      "after": "The gate’s value varies with the input. A value channel that would have stayed large under a direct pass can contribute little when its companion projection supplies a small multiplier.",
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
          "Start by revealing a value projection of 3.",
          "The gate 0.8 transmits an update of 2.4.",
          "A gate of 0.2 leaves an update of 0.6."
        ],
        "note": "The two positive gate outputs are illustrative. SiLU outputs need not be confined to zero through one."
      }
    },
    {
      "heading": "Normalize choice likelihood by answer length",
      "text": "The short candidate has total log probability −4 over four characters. The longer one gives −6 over twelve. Raw totals rank the short candidate higher. Normalize by the character counts and compare −1 with −0.5.",
      "page": 4,
      "ref": "§3 · Evaluation setup",
      "after": "The longer answer now has a higher average log score per character. In the paper some tasks use this convention and others specified context-based normalization. The metric should travel with the comparison.",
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
          "The short answer has the larger total log score.",
          "Divide −4 by four to get −1 per character.",
          "Dividing −6 by twelve gives −0.5, which outranks −1."
        ],
        "note": "The worked scores are invented and indicate total versus length-normalized log scores."
      }
    },
    {
      "heading": "Measure a base model and its instruction-tuned sibling",
      "text": "The paper’s five-shot MMLU average is 63.4 for base LLaMA-65B and 68.9 for instruction-tuned LLaMA-I at the same size. Subtraction gives 5.5 points. This preliminary experiment changes training after pretraining while keeping size fixed.",
      "page": 7,
      "ref": "§4 · Tables 9–10",
      "after": "The MMLU result measures this task aggregate under the paper’s format. A later dialogue benchmark could respond differently to the same post-training recipe.",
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
          "The base model scores 63.4.",
          "Its instruction-tuned sibling scores 68.9.",
          "The reported scores differ by 5.5 points."
        ],
        "note": "The bars give the two reported values and their point difference."
      }
    }
  ]
}
