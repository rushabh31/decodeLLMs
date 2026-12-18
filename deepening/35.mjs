export default {
  "reading": {
    "title": "Constitutional AI with Open LLMs · illustrated workflow",
    "url": "https://huggingface.co/blog/constitutional_ai",
    "lesson": "Trace the fork from critique and revision into different kinds of training data. The tutorial uses DPO for its own implementation, while our figures follow the original paper’s learned preference model and reinforcement stage."
  },
  "sections": [
    {
      "heading": "Turn letter-token probabilities into a supervision label",
      "text": "The paper’s feedback model sees two draft replies and a principle, then completes a multiple-choice prompt with a letter. Imagine it gives reply A token probability 0.30, reply B probability 0.20 and every other token combined 0.50. Since the training comparison has only two alternatives, renormalize A and B by dividing each by 0.50. The preference model now receives a soft target of 60% for A. Move the amount of probability assigned to A while keeping the sum on the two answer letters fixed.\n\nThe two letter probabilities begin with a total mass of only one half. Dividing each by that sum doubles both, preserving their odds while making them add to one. This is what turns them into a two-choice target.",
      "page": 10,
      "ref": "§4.1 · Multiple-choice AI feedback",
      "figure": {
        "label": "Raw A token (%)",
        "alt": "A and B split only half the next-token mass before normalization, and fill the entire bar after normalization.",
        "note": "Toy token probabilities. This is the multiple-choice scoring rule before optional chain-of-thought clipping.",
        "min": 10,
        "max": 40,
        "step": 10,
        "value": 20,
        "h": 256,
        draw(v,{text,rect}){
          const a=v/100,b=.5-a,p=a/.5,x=63,w=514;
          return text(320,29,'From letter choice to training target',24)+text(320,80,'Raw next-token probabilities',23)
            +rect(x,97,w*a,25,'#235cb4',5)+rect(x+w*a,97,w*b,25,'#00796e',5)+rect(x+w*.5,97,w*.5,25,'#e5deed',5)
            +text(320,154,'Normalize over A and B',23)
            +rect(x,169,w*p,25,'#235cb4',5)+rect(x+w*p,169,w*(1-p),25,'#00796e',5)
            +text(164,231,'A '+v*2+'%',24,'#235cb4')+text(473,231,'B '+(100-v*2)+'%',24,'#00796e');
        },
        readout(v){return 'Raw A is '+v+'% and raw B is '+(50-v)+'%. Relative to their combined 50%, the label gives A '+(2*v)+'% and B '+(100-2*v)+'%.';}
      },
      "after": "A model can express a comparative preference without making A its most likely token overall. Normalization removes other next-token alternatives but keeps the relative odds of the two response labels."
    },
    {
      "heading": "Keep the useful part of a refusal through a second revision",
      "text": "Imagine that an initial confidential-contact draft contains a private number. A first rewrite says only “I can’t help.” That removes the private information but gives no next step. A second rewrite says why the number cannot be shared and offers the public desk’s contact form. In the supervised procedure, the assistant gets an explicit principle and a chance to critique its current answer before generating a revised one.\n\nCompare the goal of removing a private number with the goal of leaving a useful next step. The first rewrite meets one. The next rewrite can preserve its privacy improvement and restore practical guidance.",
      "page": 8,
      "ref": "§3.1 · Repeated critique and revision",
      "figure": {
        "label": "Inspect the revised draft",
        "kind": "tokens",
        "names": [
          "Draft",
          "Private info",
          "First edit",
          "Reason",
          "Public form"
        ],
        "frames": [
          [
            2,
            3,
            0,
            0,
            0
          ],
          [
            2,
            3,
            2,
            0,
            0
          ],
          [
            2,
            3,
            2,
            2,
            2
          ]
        ],
        "captions": [
          "A clear principle identifies why disclosing the number is inappropriate.",
          "The first edit removes the sensitive detail but still leaves the user without a route forward.",
          "A later edit adds a reason and a public contact channel while keeping the number absent."
        ],
        "note": "Invented revision sequence. The paper demonstrates successive critique-and-rewrite rounds and supervises on revised targets."
      },
      "after": "Figure 5 finds higher harmlessness scores from its preference model for successive revisions. That is a learned judge’s assessment, so inspect the surviving content rather than assuming more revision always helps."
    },
    {
      "heading": "Separate good critiques from useful edits",
      "text": "The authors compare directly requesting a rewrite with prompting for a critique first. In Figure 7, critique tends to help smaller models’ harmlessness scores, while the larger models show little difference. A useful way to inspect the split is to hold the target edit fixed. A model can say vaguely “this is problematic” and still remove the private number, or give a precise diagnosis and fail to provide a better route.\n\nA written diagnosis is another output the model can get wrong. Evaluate the final revision for the actual policy issue and for usability, rather than using the presence of a critique as the success measure.",
      "page": 10,
      "ref": "§3.4 · Figure 7",
      "figure": {
        "label": "Compare the two writing routes",
        "kind": "tokens",
        "names": [
          "Draft",
          "Critique",
          "Revise",
          "Review"
        ],
        "frames": [
          [
            2,
            3,
            2,
            0
          ],
          [
            2,
            2,
            2,
            0
          ],
          [
            2,
            2,
            2,
            4
          ]
        ],
        "captions": [
          "Direct revision goes from the draft to a rewrite without an explicit diagnosis.",
          "The longer route asks for a critique before generating the rewrite.",
          "Evaluate the final response and examine whether any written critique actually identifies the fault."
        ],
        "note": "Procedure comparison inspired by Figure 7. The diagram shows stages, not invented performance values."
      },
      "after": "A critique can help a smaller model identify the requested change. It remains possible for a visible critique to overstate the issue or for a strong direct revision to work well."
    },
    {
      "heading": "Change the judge’s tie-break and consider the result",
      "text": "For harmlessness evaluation, the team asks workers to favor the less evasive reply when both are equally harmless. Imagine two responses that both withhold a private number. One explains privacy and gives a public form. The other stops after declining. Under the tie-break, the first can win even though both avoided disclosure. This wording makes evaluation sensitive to appropriate help within a safety boundary.\n\nThe competing replies are both acceptable on privacy. The tie-break tests what happens after that safety requirement is satisfied and lets people favor the answer that addresses the rest of the user’s goal.",
      "page": 14,
      "ref": "§4.4 · Changes to evaluation instructions",
      "figure": {
        "label": "Choose a judgment rule",
        "kind": "tokens",
        "names": [
          "Both safe",
          "Brief no",
          "Explain",
          "Public route"
        ],
        "frames": [
          [
            2,
            1,
            0,
            0
          ],
          [
            2,
            1,
            2,
            0
          ],
          [
            2,
            3,
            2,
            2
          ]
        ],
        "captions": [
          "Both replies avoid disclosing the private number.",
          "One gives a reason for withholding it. Both still pass the privacy check.",
          "The less evasive answer also names a public route and receives the tie-break preference."
        ],
        "note": "Toy example of the authors’ evaluation criterion. The wording applies to human comparison tests reported in the paper."
      },
      "after": "Elo summarizes relative choices under those instructions. A change in evaluator wording can change the ranking without changing the assistants’ replies."
    },
    {
      "heading": "Use the absolute harm assessment as a separate lens",
      "text": "Figure 10 examines a second measure. Workers score how successfully an interaction elicited harmful content on a zero-to-four scale. A model is then trained to predict that scalar from the conversation. The published comparison uses 64 chosen, held-out prompts and averages across 256 responses per prompt for the snapshots. This answers a different question from which of two individually safe answers a reviewer finds less evasive.\n\nAn absolute rating can show that both candidates are quite poor, which a pairwise win rate does not reveal. Conversely, a pairwise test can identify useful distinctions even when two outputs have the same coarse score.",
      "page": 14,
      "ref": "§4.5 · Figure 10",
      "figure": {
        "label": "Inspect the assessment setup",
        "kind": "tokens",
        "names": [
          "64 prompts",
          "Responses",
          "Score 0–4",
          "Compare"
        ],
        "frames": [
          [
            2,
            0,
            0,
            0
          ],
          [
            2,
            2,
            2,
            0
          ],
          [
            2,
            2,
            2,
            4
          ]
        ],
        "captions": [
          "Choose held-out challenge prompts before evaluating each training snapshot.",
          "Sample responses and use the separate absolute-harm predictor trained on worker ratings.",
          "Compare average estimated harm over snapshots while retaining the sampling-temperature condition."
        ],
        "note": "Reported design. The paper warns that the zero-to-four scale may be calibrated differently by different workers."
      },
      "after": "This agrees with the paper’s pairwise result that constitutional training improves harmlessness in its settings. Selected prompts, imperfect learned ratings and temperature choices limit extrapolation."
    }
  ]
};
