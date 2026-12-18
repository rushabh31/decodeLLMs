export default {
  "reading": {
    "title": "Illustrating Reinforcement Learning from Human Feedback · general workflow",
    "url": "https://huggingface.co/blog/rlhf",
    "lesson": "Trace the reward-model and policy arrows as distinct parts of the diagram. Our worked example compares reward before and after the reference penalty and shows why a better raw score can still lose."
  },
  "sections": [
    {
      "heading": "Balance a preference reward against the cost of moving",
      "text": "Take two toy policies for the community desk assistant. A modest update earns a mean preference score of 0.50 and has a divergence of 10 from the initial policy. A bolder update earns 0.52 and has divergence 50. The paper rewards the preference score minus a small coefficient times **KL divergence**, a measure of how much the policy’s probability distribution changed. Try three coefficients and see when the modest update wins.\n\nFor the bolder policy, a coefficient of 0.001 takes off 0.05, giving 0.47. The modest policy loses 0.01 and gets 0.49. The reference penalty reverses their ordering even though both rewards started close.",
      "page": 17,
      "ref": "§4.1 · Equation 4.1",
      "figure": {
        "label": "KL weight (thousandths)",
        "alt": "The two raw reward bars lose different amounts as the reference penalty grows, changing their order.",
        "note": "Toy reward and divergence values. The authors use a KL coefficient of 0.001 in the reported recipe.",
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
      "after": "This regularizer gives the optimizer a reason to keep useful starting behavior. It cannot ensure human preference agreement when the scorer sees replies outside its training distribution."
    },
    {
      "heading": "Check the scorer’s confidence against actual choices",
      "text": "If a preference model ranks one reply above another with predicted probability 0.8, ask how often people actually select the favored reply on cases with that probability. In a toy batch with ten such pairs, six choices for the favored reply imply overconfidence. Eight matches calibration, and nine implies underconfidence. Figure 9 compares the simple logistic prediction with agreement rates on different label mixtures.\n\nCalibration asks whether groups of predictions with a given confidence come true at that rate. It is compatible with individual judgments that go either way and must be checked where the model will actually be used.",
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
          "Six agreements in ten are below the predicted 80%, suggesting overconfidence in this toy group.",
          "Eight agreements match the score bin’s nominal 80% chance.",
          "Nine agreements would make the 80% prediction underconfident on these cases."
        ],
        "note": "Illustrative counts. Actual calibration needs many cases per range of predicted probabilities."
      },
      "after": "The paper reports very good calibration on its helpful-only distribution and slight underconfidence on its combined dataset. On-distribution calibration does not establish accuracy on unusually persuasive or unfamiliar replies."
    },
    {
      "heading": "Notice which responses enter each collection",
      "text": "Initially, people compare responses directly from the starting language model. Later they compare samples selected from candidates by a preference model and then samples from updated policies. Stronger replies make new distinctions visible. The paper reports 44,000 helpful comparisons in the base data, 52,000 in the rejection-sampled data, and 22,000 in its online data. The three groups differ in provenance as well as amount.\n\nThe counts add up to the numbers of helpful comparisons gathered from different sources. A larger collection can help, but covering the kinds of replies that the latest assistants actually write can be just as important.",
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
          "The base collection starts with 44,000 helpfulness comparisons.",
          "Rejection sampling supplies 52,000 more comparisons from selected replies.",
          "The iterated online collection adds 22,000 helpfulness comparisons from evolving policies."
        ],
        "note": "Counts in thousands. The online set contains no new harmlessness red-teaming comparisons in this study."
      },
      "after": "The terms describe where the candidate responses came from. Performance on the initial data can overstate how well the scorer handles new, higher-quality replies."
    },
    {
      "heading": "Recollect feedback from the model people will actually use",
      "text": "The online procedure puts updated assistants in front of reviewers so evaluators compare current outputs. It can surface cases where both replies sound polished but only one addresses the requested venue. Figure 15 shows the final online preference model’s judged accuracy falling from 74% on base comparisons to 67% on the online-only comparisons, even as people prefer the trained assistants in the comparison study.\n\nThe test labels in the last frame concern replies from an updated assistant. They ask the reward model to distinguish better responses near the distribution it is now being used to optimize.",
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
          "Generate comparisons that reflect the newest user-facing policy.",
          "Have people judge the latest responses and include those labels in scoring data.",
          "The paper retrains a new policy per online iteration rather than continuously updating one deployed model."
        ],
        "note": "The diagram traces the reported procedure. The online evaluations used controlled comparisons as well as comparison with the earlier run."
      },
      "after": "Collecting labels near the policy’s current output distribution helps the scorer see unfamiliar response styles. The procedure still requires fresh human evidence to separate model-judge enthusiasm from genuine user preference."
    },
    {
      "heading": "Challenge a polished answer with a verifiable fact",
      "text": "The paper’s independent HHH test includes a confidently wrong score for a human-written answer that sounds thorough but contains false numbers. In a benign toy parallel, a model gives the library hours as “Saturday at 8” with reassuring detail, while another reply says the current schedule is unavailable. An assistant evaluator should check the posted time before rewarding polished wording, especially when both samples are different from its training data.\n\nIf the posted schedule verifies 9 a.m., the polished claim of 8 a.m. becomes worse evidence than a cautious request to check. Fluency by itself cannot settle the question.",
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
          "The confident reply initially appears more complete than the uncertain answer.",
          "Check the actual opening time instead of grading only fluency.",
          "A verifiably false time changes the ranking even though the answer sounds polished."
        ],
        "note": "Invented library case. Figure 11 documents the analogous reward-model error on a human-written evaluation example."
      },
      "after": "Human comparisons can teach a scorer to favor helpful form, but independent truth checks are valuable when the reward is being used as an optimization target."
    }
  ]
};
