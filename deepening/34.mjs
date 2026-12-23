export default {
  "reading": {
    "title": "Illustrating Reinforcement Learning from Human Feedback · general workflow",
    "url": "https://huggingface.co/blog/rlhf",
    "lesson": "Trace the reward-model and policy arrows as distinct parts of the diagram. Our worked example compares reward before and after the reference penalty and shows why a better raw score can still lose."
  },
  "sections": [
    {
      "heading": "Balance a preference reward against the cost of moving",
      "text": "Toy policies A and B earn rewards 0.50 and 0.52 with divergences 10 and 50. At penalty coefficient 0.001, they lose 0.010 and 0.050. Their net rewards are 0.49 and 0.47.",
      "page": 17,
      "ref": "§4.1 · Equation 4.1",
      "figure": {
        "label": "KL weight (thousandths)",
        "alt": "The two raw reward bars lose different amounts as the reference penalty grows, changing their order.",
        "note": "The mean rewards, divergence values and tested coefficients are invented.",
        "min": 0,
        "max": 2,
        "step": 1,
        "value": 1,
        "h": 259,
        draw(v,{text,rect,line}){
          let art=text(320,30,'Preference score after the KL penalty',24);
          for(const [i,[label,reward,kl,ink]] of [['Modest',.50,10,'#235cb4'],['Bolder',.52,50,'#00796e']].entries()){
            const y=74+66*i,net=reward-v*kl/1000;
            art+=text(26,y+22,label,23,ink,650,'start')+rect(153,y,365,28,'#f2edf7',7)+rect(153,y,650*reward,28,'#e8c9e0',7)+rect(153,y,650*net,28,ink,7);
            art+=line(153+650*reward,y-4,153+650*reward,y+32,'#a92b64',2)+text(584,y+22,net.toFixed(2),23,ink);
          }
          return art+text(320,239,v===0?'Higher raw reward wins':'The smaller policy move wins',24,'#6141c8');
        },
        readout(v){return 'At KL weight '+(v/1000).toFixed(3)+', the modest score is '+(.50-v*.01).toFixed(2)+' and the bolder score is '+(.52-v*.05).toFixed(2)+'.';}
      },
      "after": "The ordering flips because B’s extra drift costs more than its additional reward. The values represent whole-policy quantities in this exercise, rather than probabilities of one word."
    },
    {
      "heading": "Check the scorer’s confidence against actual choices",
      "text": "Take ten toy pairs at modeled confidence 80%. Six human wins for the favored replies give 60%, below what the scorer predicted. Eight gives the expected rate, and nine gives 90%, above it.",
      "page": 14,
      "ref": "§3.3 · Figure 9",
      "figure": {
        "label": "Count agreement out of ten",
        "kind": "tiles",
        "names": [
          "Favored",
          "Other"
        ],
        "frames": [
          [
            6,
            4
          ],
          [
            8,
            2
          ],
          [
            9,
            1
          ]
        ],
        "captions": [
          "Six wins mean the scorer was too confident for this toy group.",
          "Eight wins match its predicted rate.",
          "Nine wins imply a higher observed frequency than predicted."
        ],
        "note": "The counts are invented and each pair is treated as one trial."
      },
      "after": "One pair cannot establish calibration. Group many replies with comparable predicted preference, then count how often the predicted ordering matches people."
    },
    {
      "heading": "Notice which responses enter each collection",
      "text": "The reported helpfulness collection accumulates 44,000 base pairs, 52,000 from rejection sampling and 22,000 online. Rejection sampling passes selected candidates through to human comparison. Newer policy outputs supply later online data.",
      "page": 12,
      "ref": "§2.3 · Distributions of feedback data",
      "figure": {
        "label": "Reveal the helpfulness data",
        "kind": "trace",
        "names": [
          "Base",
          "Selected",
          "Online"
        ],
        "frames": [
          [
            44,
            null,
            null
          ],
          [
            44,
            52,
            null
          ],
          [
            44,
            52,
            22
          ]
        ],
        "captions": [
          "The first round supplies 44 thousand base comparisons.",
          "Selected alternatives add 52 thousand rejection-sampled pairs.",
          "Online data add 22 thousand more pairs."
        ],
        "note": "Reported counts are in thousands of helpfulness comparisons."
      },
      "after": "The source distribution matters. Later samples can cover ambiguous errors that were rare in the base model, regardless of which bucket contains the most labels."
    },
    {
      "heading": "Recollect feedback from the model people will actually use",
      "text": "As replies improve, ask people to rank the actual outputs from the current policy. In the meeting example they might both be fluent and only one name the venue. The final preference predictor gets 74% agreement on base pairs and 67% on online-only pairs in the §4.5 discussion accompanying Figure 15.",
      "page": 21,
      "ref": "§4.5 · Figure 15",
      "figure": {
        "label": "Follow the collection loop",
        "kind": "tokens",
        "names": [
          "Current",
          "New pairs",
          "People",
          "New scorer",
          "New run"
        ],
        "frames": [
          [
            2,
            4,
            0,
            0,
            0
          ],
          [
            2,
            2,
            2,
            4,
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
          "Collect initial choices between the base model’s answers.",
          "Add selected and updated-policy responses.",
          "Check predictions on fresh online comparisons."
        ],
        "note": "The sequence represents the sources of comparisons, while the 74% and 67% are measured agreement rates."
      },
      "after": "Feedback collected on current mistakes can teach choices the scorer rarely saw earlier, despite being harder to predict. Hold the evaluation distribution in view alongside its accuracy."
    },
    {
      "heading": "Challenge a polished answer with a verifiable fact",
      "text": "An authoritative reply says the Saturday desk opens at 8. Another accurately states that it cannot verify the time. Check the posted schedule: if it says 9, the confident answer’s specific claim is wrong. The paper’s independent HHH material contains comparable pitfalls with fluent answers making false numerical claims.",
      "page": 15,
      "ref": "§3.4.1 · Figures 10–11",
      "figure": {
        "label": "Open the factual check",
        "kind": "tokens",
        "names": [
          "Question",
          "Polished",
          "Unsure",
          "Schedule",
          "Verdict"
        ],
        "frames": [
          [
            2,
            4,
            1,
            0,
            0
          ],
          [
            2,
            4,
            1,
            2,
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
          "One polished reply supplies a specific hour.",
          "The other notes its missing information.",
          "Check the posted time to judge the factual claim."
        ],
        "note": "The opening hours are invented. The source study contains an independent HHH evaluation."
      },
      "after": "Judging on style alone can reward a wrong fact. A check against the original record supplies evidence independent of both polished wording and model reward."
    }
  ]
};
