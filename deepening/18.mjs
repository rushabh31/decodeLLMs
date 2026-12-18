export default {
  "reading": {
    "title": "Llama 2 is here · Hugging Face",
    "url": "https://huggingface.co/blog/llama2",
    "lesson": "Follow the alignment pipeline diagram from a base model through demonstrations and iterative feedback. Our Ghost Attention diagram enlarges one training example to show which turns become context and which reply contributes the loss."
  },
  "sections": [
    {
      "heading": "Train a later reply when earlier reminders are gone",
      "text": "Tell a toy library chatbot to give suggestions in one sentence. In the teacher’s synthetic dialogue, repeat that constraint at every user turn to elicit compliant replies. Then remove all reminders except the first from the learner’s transcript. The paper sets loss to zero for tokens from all preceding turns, including preceding assistant replies, so the last assistant reply is the scored target.",
      "page": 16,
      "ref": "§3.3 · Figure 9",
      "after": "The earlier messages stay visible as context even when their loss weight is zero. This lets the learner practice recovering the early constraint while answering a new turn, rather than being taught mismatched synthetic targets at every historical step.\n\nFollow the same rule from the first turn to the last. It is physically absent from later input fields in the second frame, yet the final exemplar still obeys it. In the loss frame, only that final response tells the learner where to change its predictions.",
      "figure": {
        "label": "Dialogue training stage",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 237,
        "alt": "Repeating reminder markers are removed from later turns and the final answer alone receives a loss highlight.",
        "note": "The method uses synthetic constraints. Its evaluation estimates persistence within the supported context length and measured settings.",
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
      "text": "Two librarians may agree that response A is better than B, but one comparison may be a close call and a second may be decisive. Llama 2 uses a preference rating to set a margin. If the model predicts a score difference of one and the assigned margin is one, the effective difference inside the training sigmoid is zero. The model is asked to separate the strong preference more widely.",
      "page": 11,
      "ref": "§3.2.2 · Equations 1–2",
      "after": "A larger margin means the same raw score gap produces higher loss. The actual assigned margin is a discrete function of the rating strength.\n\nA small preference margin can accept a modest score gap, as when both drafts are reasonable. A stronger reviewer preference asks for larger separation. Within the toy arithmetic, subtracting two from a two-point gap leaves zero for the ranking sigmoid to work with.",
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
          "A toy raw gap of two is unadjusted when margin is zero.",
          "A margin of one reduces the gap inside the sigmoid to one.",
          "A margin of two uses up the entire raw gap, so training pushes for more separation."
        ],
        "note": "The illustrative nonnegative gaps keep the arithmetic visible. A margin can even make the effective gap negative."
      }
    },
    {
      "heading": "Separate looking at more answers from updating the policy",
      "text": "Suppose a model draws answers with reward scores 0.2, 0.6 and 0.4. With one candidate the best of the batch is 0.2. When the second appears the maximum becomes 0.6, and the third still leaves it there. Rejection sampling can increase the best recorded score while holding the model fixed. Fine-tuning on the selected reply is the separate step that changes later probabilities.",
      "page": 14,
      "ref": "§3.2.3 · Figure 7",
      "after": "The paper compares the maximum with the median over many training prompts. That gap gives a view of what a stronger chosen sample could offer within the tested settings.\n\nThe maximum stays at 0.6 even when the third reward arrives, because the second answer remains the selected target. That plateau illustrates why more generation can eventually buy little. Training on the selected first set and doing a new draw would be a different experiment.",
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
          "Only the first answer is available, so it wins despite a score of 0.2.",
          "The second becomes the new best with a score of 0.6.",
          "The third raises the sample count without changing the winner."
        ],
        "note": "These scores are invented, and real reward judges can pick an answer that people prefer less."
      }
    },
    {
      "heading": "Track head sharing and sequence length together",
      "text": "A key and value cache stores two vectors for each key-value head and old token at each attention layer. In a toy model with eight heads and 100 old positions, that is 1,600 vectors. Changing to four shared streams brings it to 800, and extending the context to 200 restores the count to 1,600. Counting vector coordinates and bytes is the next step toward memory cost.",
      "page": 6,
      "ref": "§2.2 · Table 1",
      "after": "This illustrates why a longer context and grouped-query attention can coexist. The growth from extra tokens and the savings from sharing occur in separate factors.\n\nAt the shared setting, work out keys and values separately. Halving each count cuts the combined total in half. With enough extra positions the reduced stream count can still store more vectors than the original model did at a shorter context.",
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
          "Eight streams across 100 positions give 800 key vectors and 800 values.",
          "Sharing two queries per stream halves the number stored at each position.",
          "At 250 positions, the shared layout now exceeds the initial cache count."
        ],
        "note": "The vector count omits numerical format, width and number of layers, all of which matter for total memory."
      }
    },
    {
      "heading": "Choose which response to distill when two scores disagree",
      "text": "The researchers sometimes generate a response with extra safety context, then consider using that response as a training target without the extra context. A targeted safety prompt may improve a response in one situation and turn sensible answers into unnecessary refusals in another. The paper uses reward-score checks and reports that distilling across helpful prompts can harm usefulness.",
      "page": 28,
      "ref": "§4.2.4 · Figure 16",
      "after": "For a toy bookkeeping assistant, score a generic refusal and a useful answer separately. The safer default reply should still satisfy an allowed request on which no extra protection is needed.\n\nPractice asking the scorer about a particular case. If a reader wants publicly available opening hours, a refusal may look safe but loses the task’s benefit. Targeting only examples where an added reminder actually improves the response keeps the method from teaching that every requested detail should be withheld.",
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
          "The original allowed reply is fairly useful and safe in this toy setup.",
          "A blanket refusal raises a narrow safety score while reducing usefulness.",
          "A response tailored to the benign request preserves both signals."
        ],
        "note": "The paper’s scores and thresholds depend on the selected safety category. The displayed 0–10 numbers are invented."
      }
    }
  ]
}
