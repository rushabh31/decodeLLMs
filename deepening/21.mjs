export default {
  "reading": {
    "title": "Mixture of Experts Explained · Hugging Face (method-level)",
    "url": "https://huggingface.co/blog/moe",
    "lesson": "Compare the Switch Transformer routing graphic with the expert-parallelism diagram. Mixtral chooses a pair per token, so our setup follows two-token assignments and counts their shared work."
  },
  "sections": [
    {
      "heading": "Compare the two route sets for neighboring tokens",
      "text": "Hold token one’s route fixed at experts A and B. Token two can select C and D, B and D, or A and B. The first pair shares no expert with the first token, the second shares B alone, and the third repeats the whole pair. Mixtral’s researchers count first-choice repetitions separately from overlap in either of the two choices.",
      "page": 8,
      "ref": "§5 · Table 5 and Figure 8",
      "after": "Two neighboring tokens sharing one expert can still differ in both first choice and weighting. Routing locality can help a scheduler reuse weights while also risking a burst of requests to the same device.\n\nInspect the shared highlight before treating one repeated route as identical work. Both tokens can select expert B and still have different partners and weights. A repeated first expert is a stronger kind of repetition than simply finding one overlap among the two choices.",
      "figure": {
        "label": "Next token route",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 241,
        "alt": "Two colored rows show the expert selections for adjacent tokens and selected experts receive an overlap highlight.",
        "note": "These are invented assignments. Table 5 reports how often the actual routing repeats under multiple dataset domains and layers.",
        draw(v,g){
         const {text,rect,tag}=g
         const next=[['C','D'],['B','D'],['A','B']][v-1]
         const first=['A','B']
         const letters='ABCD'
         let art=text(25,30,'Consecutive token routes',24,'#202238',650,'start')
         for(const [i,choices] of [first,next].entries()){
           const y=76+i*60
           art+=text(25,y+8,'Token '+(i+1),22,'#202238',650,'start')
           art+=Array.from(letters,(c,j)=>{
             const selected=choices.includes(c), shared=selected&&first.includes(c)&&next.includes(c)
             return tag(199+j*109,y,c,shared?'#c8f2e6':selected?'#e6ddff':'#f2f0f7',shared?'#00796e':selected?'#6746ce':'#61667a',88,42,23)
           }).join('')
         }
         return art+text(320,211,`Experts shared: ${v-1}`,24,'#00796e')
        },
        readout(v){
         return ['Token one uses A and B. Token two uses C and D, so no expert is shared.','Token two uses B and D, so only B is shared.','Both tokens use A and B, and the first choice repeats.'][v-1]
        }
      }
    },
    {
      "heading": "Calculate what random routing would already repeat",
      "text": "If each token uniformly chooses one of eight experts, the next token matches the first choice with probability one eighth, or 12.5 percent. For top-two routing, fix one ordered pair. A second pair avoids both first experts with probability six eighths times five sevenths, around 53.6 percent. Its complement, about 46.4 percent, already has at least one shared expert by chance.",
      "page": 8,
      "ref": "§5 · Table 5",
      "after": "Observed locality is easier to interpret against the right reference. Table 5 reports much higher matching rates than these chance values at some deeper layers.\n\nRandom overlap between two pairs is larger than 12.5 percent because there are more ways to share any one expert. Compare a first-choice measurement only with its own chance line and a pair-overlap measurement with the other. The deeper layer rises above both references in the cited row.",
      "figure": {
        "label": "Random and observed repeats",
        "kind": "bars",
        "names": [
          "First choice",
          "Any in two"
        ],
        "frames": [
          [
            12.5,
            46.4
          ],
          [
            14.9,
            49.9
          ],
          [
            28.1,
            66.9
          ]
        ],
        "captions": [
          "The independent uniform rule gives the two different chance rates.",
          "On GitHub text layer zero shows relatively small increases over chance.",
          "Layer fifteen has substantially more overlap on GitHub text."
        ],
        "note": "The first frame is computed chance. The latter two reproduce the GitHub row in Table 5."
      }
    },
    {
      "heading": "Keep shared parameters in the active count",
      "text": "Suppose one toy expert layer has sixteen million parameters spread across eight equally sized experts, and it uses two. Four million expert parameters then run per token. If two million shared parameters also run for attention and other common operations, the active budget is six million and the stored model has eighteen million. That is larger than simply two eighths of eighteen million.",
      "page": 4,
      "ref": "§3 · Figure 3 and parameter discussion",
      "after": "Mixtral’s roughly 47B total and 13B active similarly include a component that all tokens use. Device placement depends on total weights, while activated weights are closer to arithmetic cost.\n\nAt the three-expert setting, another two million learned weights become active but the stored roster stays the same. Comparing those quantities answers separate budget questions. You may afford the stored model and still need fewer expert calls per token to meet your speed target.",
      "figure": {
        "label": "Which parameters run?",
        "kind": "shares",
        "names": [
          "Shared",
          "Chosen",
          "Other"
        ],
        "frames": [
          [
            2,
            4,
            12
          ],
          [
            2,
            2,
            14
          ],
          [
            2,
            6,
            10
          ]
        ],
        "captions": [
          "Two active experts contribute four million parameters on top of the common path.",
          "A one-expert toy variant would run even fewer parameters per token.",
          "A hypothetical three-expert variant would activate another two million parameters."
        ],
        "note": "These invented numbers hold total storage fixed. Mixtral’s published router normally uses exactly two experts."
      }
    },
    {
      "heading": "Read multilingual benchmarks within each language",
      "text": "Table 4 presents ARC Challenge, HellaSwag and MMLU for four languages. On French MMLU, Mixtral reports 70.9 percent while Llama 2 70B reports 64.3 percent. On German MMLU those become 71.5 and 64.2. Spanish MMLU gives 72.5 and 66.0. The multilingual comparison reflects the benchmark’s translations, evaluation procedures and training mixtures.",
      "page": 5,
      "ref": "§3.1 · Table 4",
      "after": "An improvement across these language tests does not measure assistants’ performance in every language or domain. It gives reproducible comparisons for the slices shown.\n\nLook at the score gap within French first, then check whether it recurs within German and Spanish. The benchmark translation can affect absolute scores between languages, so the within-language comparison is the more direct way to read the model differences in the table.",
      "figure": {
        "label": "Reported multilingual MMLU",
        "kind": "bars",
        "names": [
          "Mixtral",
          "Llama 2 70B"
        ],
        "frames": [
          [
            70.9,
            64.3
          ],
          [
            71.5,
            64.2
          ],
          [
            72.5,
            66.0
          ]
        ],
        "captions": [
          "French MMLU gives a gap of 6.6 percentage points.",
          "German MMLU gives a gap of 7.3 points.",
          "Spanish MMLU gives a gap of 6.5 points."
        ],
        "note": "All three frames reproduce the MMLU columns of Table 4."
      }
    },
    {
      "heading": "Test a different demand than finding a passkey",
      "text": "The reported passkey assay asks the model to retrieve a particular short string placed in a long context. A toy case says “the gate key is blue seven”. Recovery of blue seven is straightforward to grade exactly. A second case includes a replacement notice saying the gate key was changed. A model then has to choose which passage covers the time asked about, beyond simple retrieval.",
      "page": 5,
      "ref": "§3.2 · Figure 4",
      "after": "Figure 4 varies the context length and the placement of the key. It also reports proof-pile perplexity as a different test of how useful more context can be.\n\nAdd a date to the question and allow both phrases to be genuinely present in the prompt. Now direct copying is not enough. The reader must determine which clause is effective at that time, making it possible to diagnose a reasoning error separately from failure to find the text.",
      "figure": {
        "label": "Toy context challenge",
        "kind": "tokens",
        "names": [
          "Old key",
          "New key",
          "Time",
          "Reply"
        ],
        "frames": [
          [
            2,
            0,
            0,
            4
          ],
          [
            2,
            2,
            0,
            4
          ],
          [
            1,
            2,
            4,
            2
          ]
        ],
        "captions": [
          "With one planted key, a retrieval query specifies an unambiguous target.",
          "Two passages can now contain plausible keys.",
          "A time condition decides which passage the reader has to use."
        ],
        "note": "The revisions are invented harder tasks, separate from Mixtral’s measured passkey test."
      }
    }
  ]
}
