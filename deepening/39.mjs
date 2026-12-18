export default {
  "reading": {
    "title": "DAPO · author project overview",
    "url": "https://dapo-sia.github.io/",
    "lesson": "Inspect the cumulative AIME results and read how the mixed-group filter was introduced. Our experiment opens a single input buffer so you can count discarded groups and kept responses separately."
  },
  "sections": [
    {
      "heading": "Fill a batch with comparisons that can teach",
      "text": "Imagine a buffer targeting two usable prompts. A sampler produces four replies per prompt and checks their answers. First it finds a question with four correct samples, then a question with one correct and three wrong, then one with all wrong, then one with two correct and two wrong. DAPO rejects the uniform groups and keeps all samples from the two mixed groups. Move the control to inspect what the buffer contains after each prompt.\n\nThe second group stays intact even though three of its replies are wrong. Those wrong answers give the policy something to compare with its one success. Dropping all failures would also remove that contrast.",
      "page": 7,
      "ref": "§3.2 and Algorithm 1 · Dynamic sampling",
      "figure": {
        "label": "Groups checked",
        "alt": "Four rows display each checked group and retain the correct and incorrect samples only when both kinds are present.",
        "note": "Invented groups of four. The actual rollout setting reports sixteen responses for each sampled prompt.",
        "min": 1,
        "max": 4,
        "step": 1,
        "value": 2,
        "h": 287,
        draw(v,{text,tag,circle}){
          const right=[4,1,0,2];let kept=0,art=text(320,28,'Does the group contain a comparison?',24);
          for(let i=0;i<4;i++){
            const y=66+i*42,seen=i<v,use=seen&&right[i]>0&&right[i]<4;
            if(use)kept++;
            art+=text(27,y+6,'Group '+(i+1),21,'#292540',650,'start');
            for(let j=0;j<4;j++)art+=circle(178+j*61,y,13,!seen?'#eee9f6':j<right[i]?'#00796e':'#ba3863');
            art+=tag(521,y,seen?(use?'Keep all four':'Discard group'):'Waiting',use?'#c8f2e6':'#f2edf7',use?'#00796e':'#686982',195,33,20);
          }
          return art+text(320,264,kept+' of 2 needed groups · '+(4*kept)+' replies kept',23);
        },
        readout(v){return ['All four are correct, so there is no relative correctness signal.','Group two has one success and three misses. Keep all four replies.','Group three has four misses, so the buffer still has only one group.','The second mixed group brings the buffer to eight usable replies across two prompts.'][v-1];}
      },
      "after": "Dynamic sampling increases the amount of raw generation needed when many prompts tie. The paper’s Figure 6 checks actual convergence so the sampling cost is weighed against wasted optimizer steps."
    },
    {
      "heading": "Check how much influence a long reply gains",
      "text": "In a toy group, one completion has two tokens and another has eight. A per-reply average gives all of the short reply 50% of the group contribution, so each token has weight 25%. An average over all tokens gives that reply only 20%, and each of its tokens gets 10%. This difference changes how strongly the optimizer reacts to the many tokens within a long completion.\n\nThe fraction of the objective assigned to a reply now follows its number of tokens in the group. This can give a long, high-quality explanation useful weight and also penalize repeated weak patterns in long attempts.",
      "page": 6,
      "ref": "§3.3 · Equation 12",
      "figure": {
        "label": "Switch the averaging rule",
        "kind": "shares",
        "names": [
          "Short reply",
          "Long reply"
        ],
        "frames": [
          [
            50,
            50
          ],
          [
            20,
            80
          ],
          [
            10,
            90
          ]
        ],
        "captions": [
          "A per-reply mean gives each complete response half of the total weight.",
          "With DAPO’s token mean, a two-token reply and an eight-token reply contribute 20% and 80%.",
          "If lengths change to one and nine, the same rule contributes 10% and 90%."
        ],
        "note": "Invented token-count groups. Advantages and clipping determine the value of each token’s loss contribution."
      },
      "after": "When individual tokens repeat in a long response, their aggregate effect depends on the reduction rule. This is distinct from adding a numerical penalty to the response’s reward itself."
    },
    {
      "heading": "Raise only the profitable upper boundary",
      "text": "With positive advantage one, a clipped update whose probability ratio rose from 1 to 1.25 contributes a value of 1.20 under symmetric clipping at 0.20. Move the upper bound to 1.28, and it contributes 1.25 instead. A ratio of 1.40 stops gaining at 1.28. The lower boundary remains 0.80, preserving its role for moves that lower probabilities.\n\nRatios above the upper cutoff can still occur. Read the chart as a cap on the profitable contribution to the training rule, rather than an instruction that clips the probability of the token itself.",
      "page": 5,
      "ref": "§3.1 · Equation 10 and Figure 3",
      "figure": {
        "label": "Try favorable ratio increases",
        "kind": "bars",
        "names": [
          "Symmetric",
          "Clip-Higher"
        ],
        "frames": [
          [
            1.15,
            1.15
          ],
          [
            1.2,
            1.25
          ],
          [
            1.2,
            1.28
          ]
        ],
        "captions": [
          "Neither rule caps the gain at a ratio of 1.15.",
          "At 1.25, the symmetric rule stops at 1.20 and Clip-Higher preserves the increase.",
          "At 1.40, both cap the gain, with Clip-Higher reaching 1.28."
        ],
        "note": "Toy policy terms for a positive advantage of one. The bounds match the reported training settings."
      },
      "after": "Clip-Higher can keep useful but rare token choices from being suppressed too quickly. It opens the upper profitable range instead of eliminating the whole clipping mechanism."
    },
    {
      "heading": "Preserve comparable probabilities without a frozen KL penalty",
      "text": "DAPO removes the additional KL-to-reference term used in the original GRPO objective. It still compares each token probability with the snapshot that sampled the current completions, which supplies the importance ratio for clipping. For example, a token moves from 0.20 in the sampler to 0.24 in the live policy, producing ratio 1.20. That local comparison remains even after dropping the separate long-term regularizer.\n\nThe sampling snapshot answers how likely this token was when the attempt was made. A frozen initial reference asks how far the current system has moved overall. DAPO removes the latter comparison while retaining the former.",
      "page": 3,
      "ref": "§2.3 · Removing KL divergence",
      "figure": {
        "label": "Inspect the two policy roles",
        "kind": "tokens",
        "names": [
          "Sampler",
          "Live",
          "Clip ratio",
          "Ref. KL"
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
            4,
            1
          ],
          [
            2,
            2,
            4,
            3
          ]
        ],
        "captions": [
          "A sampling policy supplies the old token probabilities for the generated batch.",
          "The current-to-sampler ratio supplies the clipping calculation.",
          "DAPO excludes the separate reference KL term while keeping the ratio."
        ],
        "note": "Schematic objective components. The original long reasoning setting permits more drift from the initial distribution."
      },
      "after": "An objective without a reference KL can still control how much improvement it credits within an update. The authors motivate removal because long reasoning behavior can differ greatly from the base model’s outputs."
    },
    {
      "heading": "Rewrite the question so automatic checking can be precise",
      "text": "The report builds DAPO-Math-17K by selecting or reformulating questions so their answers are integers. For a toy radical problem, the original solution might be 4 + √5/2 with a stipulated representation a + √b/c with integer a, square-free b and positive integer c. A rewritten question gives a unique representation convention and asks for a + b + c. The checker receives 11 and can verify that integer directly. The reasoning still has to recover the underlying expression.\n\nThe reformulation makes it easier to score successful work because the extracted result has a fixed form. A clear question still has to state which representation determines a, b and c so several correct derivations agree.",
      "page": 8,
      "ref": "§3.5 · Dataset transformation",
      "figure": {
        "label": "Follow an integer verifier",
        "kind": "tokens",
        "names": [
          "Expression",
          "a = 4",
          "b = 5",
          "c = 2",
          "Sum 11"
        ],
        "frames": [
          [
            2,
            0,
            0,
            0,
            0
          ],
          [
            2,
            2,
            2,
            2,
            0
          ],
          [
            2,
            2,
            2,
            2,
            4
          ]
        ],
        "captions": [
          "Start with a problem whose solution has a stated standard form.",
          "Recover the coefficients from that form using the question’s chosen representation.",
          "Return the integer 11 for a simpler final-answer check."
        ],
        "note": "Invented checkable exercise. Real transformed questions must specify a unique target answer."
      },
      "after": "An easier parser reduces false reward from mismatched formatting. It changes the task distribution and still checks only the final outcome, so intermediate steps remain outside that grading rule."
    }
  ]
};
