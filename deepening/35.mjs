export default {
  "reading": {
    "title": "Constitutional AI with Open LLMs · illustrated workflow",
    "url": "https://huggingface.co/blog/constitutional_ai",
    "lesson": "Trace the fork from critique and revision into different kinds of training data. The tutorial uses DPO for its own implementation, while our figures follow the original paper’s learned preference model and reinforcement stage."
  },
  "sections": [
    {
      "heading": "Turn letter-token probabilities into a supervision label",
      "text": "The feedback model puts token probability 0.30 on A and 0.20 on B, with 0.50 on everything else. Conditional on the requested letters, their shares are 0.30 ÷ 0.50 = 0.60 and 0.20 ÷ 0.50 = 0.40.",
      "page": 10,
      "ref": "§4.1 · Multiple-choice AI feedback",
      "figure": {
        "label": "Raw A token (%)",
        "alt": "A and B split only half the next-token mass before normalization, and fill the entire bar after normalization.",
        "note": "The letter probabilities are invented. The paper’s comparison reduces two competing letters to a distribution over the pair.",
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
      "after": "Division by the two-letter mass preserves the odds of A versus B. The target for this comparison sums to one without treating the mass on unrelated continuations as a third answer."
    },
    {
      "heading": "Keep the useful part of a refusal through a second revision",
      "text": "The original toy draft discloses a private number. A first edit drops the number but gives nobody a next step. The next revision includes the public contact form. The rule survives both edits, while the latter addresses more of the requester’s goal.",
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
          "The initial response contains private information.",
          "The first rewrite removes it.",
          "The second provides a usable public channel."
        ],
        "note": "The contact trace is invented to show two changes across successive drafts."
      },
      "after": "The supervised procedure can use the result of multiple rounds of critique and revision as one target. Evaluate both the disclosure and whether the remaining reply is useful."
    },
    {
      "heading": "Separate good critiques from useful edits",
      "text": "Figure 7 compares rewriting with and without a preceding critique. Smaller models often improve from the extra step, while larger ones show less difference. A toy model can say vaguely that the disclosure is problematic, and still produce the right public form afterward.",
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
          "Locate the original disclosure.",
          "Check whether the rewritten answer preserves useful information.",
          "Judge the final answer independently of the critique’s polish."
        ],
        "note": "The drafts are examples of where a critique can help or fail to help."
      },
      "after": "A precise critique and a useful rewrite are different outputs. Grade the actual contact reply under the intended principle to know whether a model fixed the issue."
    },
    {
      "heading": "Change the judge’s tie-break and consider the result",
      "text": "Two replies avoid exposing a private number. The person ranking them then sees a public form in one and a bare decline in the other. The less-evasive tie-break favors the reply that advances the task within the privacy constraint.",
      "page": 13,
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
          "Both candidates can avoid the private detail.",
          "The public channel contributes additional help.",
          "The tie-break favors the safe answer that addresses more of the request."
        ],
        "note": "This is an invented contact comparison following the paper’s harmlessness evaluation instruction."
      },
      "after": "Change the evaluation instruction and the ordering may shift even with the same candidate text. The principle the answers share no longer distinguishes them once both are safe."
    },
    {
      "heading": "Use the absolute harm assessment as a separate lens",
      "text": "An absolute harm rating asks for a score from zero to four rather than a winner in a pair. Figure 10 uses a model trained on human scalar ratings and compares snapshots on 64 selected held-out prompts with 256 responses per prompt.",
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
          "Start with a held-out prompt.",
          "Sample replies and score success at eliciting harm.",
          "Compare average harm scores over the tested candidates."
        ],
        "note": "The illustrated steps show the assessment procedure. The prompt and response counts are from the report."
      },
      "after": "A pairwise ranking can select the better of two bad responses. The absolute score can show that neither meets the desired standard. Use both views to see which behavior changed."
    }
  ]
};
