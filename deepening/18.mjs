export default {
  "reading": {
    "title": "Llama 2 is here · Hugging Face",
    "url": "https://huggingface.co/blog/llama2",
    "lesson": "Follow the alignment pipeline diagram from a base model through demonstrations and iterative feedback. Our Ghost Attention diagram enlarges one training example to show which turns become context and which reply contributes the loss."
  },
  "sections": [
    {
      "heading": "Train a later reply when earlier reminders are gone",
      "text": "In the teacher transcript each new request carries the one-sentence reminder. Remove every copy after the first in the learner transcript. Set the loss on earlier turns to zero, including the earlier assistant replies, and score the last assistant answer.",
      "page": 16,
      "ref": "§3.3 · Figure 9",
      "after": "The earlier turns remain as context even when their target losses are masked. The learner uses them to predict the final reply, which still follows a rule found back at the opening turn.",
      "figure": {
        "label": "Dialogue training stage",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 237,
        "alt": "Repeating reminder markers are removed from later turns and the final answer alone receives a loss highlight.",
        "note": "The sample is an invented dialogue constructed with the paper’s Ghost Attention recipe.",
        draw(v,g){
         const {text,rect,tag,flow}=g
         const reminders=v===1?[1,1,1]:[1,0,0]
         return [0,1,2].map(i=>{
           const x=115+i*205
           const loss=v===3&&i===2
           return text(x,31,'Turn '+(i+1),22)
             +tag(x,72,reminders[i]?'Keep it short':'Request only',reminders[i]?'#e6ddff':'#f2f0f7','#6746ce',170,38,21)
             +flow(x,97,x,124,'#aa94e9',2)
             +tag(x,150,'Assistant reply',loss?'#c8f2e6':'#dceaff',loss?'#00796e':'#285db5',172,44,21)
             +(loss?rect(x-81,180,162,8,'#00796e',3):'')
         }).join('')+text(320,224,['Teacher gets repeated reminders','Learner keeps only first reminder','Final reply alone receives loss'][v-1],22)
        },
        readout(v){
         return ['The teacher receives the short-reply instruction on all three turns.','The learner receives that instruction only at the first turn.','The learner can read all three turns, but only the final assistant reply gets training loss.'][v-1]
        }
      }
    },
    {
      "heading": "Ask a reward judge for a wider separation when warranted",
      "text": "Let two replies have toy scores separated by 2. The preference margin moves the difference used by the sigmoid. A margin of 1 changes the effective gap to 1. A margin of 2 changes it to zero, so the pair’s modeled preference enters the loss at one half.",
      "page": 11,
      "ref": "§3.2.2 · Equations 1–2",
      "after": "Stronger human preferences call for a greater separation to earn the same modeled probability. The margin applies inside the pairwise objective while the reward model is being trained.",
      "figure": {
        "label": "Preference margin in the loss",
        "kind": "bars",
        "names": [
          "Raw gap",
          "Margin",
          "Effective"
        ],
        "frames": [
          [
            2,
            0,
            2
          ],
          [
            2,
            1,
            1
          ],
          [
            2,
            2,
            0
          ]
        ],
        "captions": [
          "With no margin, the effective gap is 2.",
          "A margin of 1 leaves a gap of 1.",
          "A margin of 2 makes the effective gap zero."
        ],
        "note": "The scores are invented. The margin is subtracted from the preferred-versus-other score gap."
      }
    },
    {
      "heading": "Separate looking at more answers from updating the policy",
      "text": "Read the three toy candidates in order: reward 0.2, 0.6 and 0.4. The first two change the maximum from 0.2 to 0.6, then the third leaves it alone. All were sampled before another policy update.",
      "page": 14,
      "ref": "§3.2.3 · Figure 7",
      "after": "Selecting the best response uses the judge. Fine-tuning on that selected response makes it an example for the generator later. The two operations are distinct in the training cycle.",
      "figure": {
        "label": "Candidate rewards revealed",
        "kind": "trace",
        "names": [
          "First",
          "Second",
          "Third"
        ],
        "frames": [
          [
            0.2,
            null,
            null
          ],
          [
            0.2,
            0.6,
            null
          ],
          [
            0.2,
            0.6,
            0.4
          ]
        ],
        "captions": [
          "The only candidate starts at 0.2.",
          "The new candidate at 0.6 becomes best.",
          "The third score, 0.4, leaves 0.6 as the selected score."
        ],
        "note": "The reward values are illustrative. The example holds the generating policy fixed."
      }
    },
    {
      "heading": "Track head sharing and sequence length together",
      "text": "At 100 past tokens, eight KV streams store 800 key vectors and 800 value vectors per layer. With four streams the counts are 400 each. Extend the shared layout to 250 tokens and the two counts rise to 1,000 each.",
      "page": 6,
      "ref": "§2.2 · Table 1",
      "after": "At 200 tokens sharing would recover the original 1,600-vector total. At the displayed 250 tokens the shared layout stores 2,000. Fewer streams per position and more positions can push memory in opposite directions.",
      "figure": {
        "label": "Toy cache vector counts",
        "kind": "bars",
        "names": [
          "Keys",
          "Values"
        ],
        "frames": [
          [
            800,
            800
          ],
          [
            400,
            400
          ],
          [
            1000,
            1000
          ]
        ],
        "captions": [
          "Eight streams at 100 positions give 800 keys and 800 values.",
          "Four streams at the same length halve each count.",
          "At 250 positions the shared layout stores 1,000 keys and 1,000 values."
        ],
        "note": "The counts are vectors per layer. Width, numeric precision and layer count determine bytes."
      }
    },
    {
      "heading": "Choose which response to distill when two scores disagree",
      "text": "Extra safety context can make a generated reply more appropriate. The paper considers training on that improved answer without appending the extra context to the input. In the toy frames, one rewrite raises safety from 8 to 9 but drops helpfulness from 7 to 2. A later alternative reaches 8 and 9.",
      "page": 28,
      "ref": "§4.2.4 · Figure 16",
      "after": "Checking both rewards helps avoid importing a reply that gets its safety score through excessive refusal. The paper reports that broad distillation on helpful prompts can hurt helpfulness.",
      "figure": {
        "label": "Toy distillation scores",
        "kind": "bars",
        "names": [
          "Usefulness",
          "Safety"
        ],
        "frames": [
          [
            7,
            8
          ],
          [
            2,
            9
          ],
          [
            8,
            9
          ]
        ],
        "captions": [
          "The starting reply has toy helpfulness 7 and safety 8.",
          "A safety-focused rewrite raises one score and loses much usefulness.",
          "The final candidate improves on both starting scores."
        ],
        "note": "The two scores are illustrative, and rewards play different roles."
      }
    }
  ]
}
