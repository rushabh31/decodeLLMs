export default {
  "reading": {
    "title": "Prompt Engineering Guide · Tree of Thoughts",
    "url": "https://www.promptingguide.ai/techniques/tot",
    "lesson": "Find the 24-game diagram and follow one candidate from generation to evaluation. The exercise here keeps the mathematical task small and makes changes to the active tree explicit."
  },
  "sections": [
    {
      "heading": "Update the tree after a verified completion",
      "text": "The first rollout goes through A and passes. The root and A are both 1/1. Another A rollout fails and both become 1/2. The third rollout goes through B and passes, giving root 2/3 and B 1/1. A stays 1/2 because the third result did not visit it.",
      "page": 10,
      "ref": "§4.3.3 · Update operators",
      "figure": {
        "label": "Rollout observed",
        "alt": "The root and visited branch values update after successful and failed completions.",
        "note": "The printed ratios are empirical means for the toy tree. x1 uses its weighted update rule.",
        "min": 1,
        "max": 3,
        "step": 1,
        "value": 2,
        "h": 248,
        draw(v, PI) {
          const wins=[1,0,1], branches=[0,0,1]
          const histories=[[],[]]
          for(let i=0;i<v;i++) histories[branches[i]].push(wins[i])
          const label=a=>a.length ? `${a.reduce((x,y)=>x+y,0)}/${a.length}` : 'Unvisited'
          const branch=branches[v-1]
          let svg=PI.tag(320,45,'Root · '+label(wins.slice(0,v)),'#e6dcfa','#403070',232,47)
          histories.forEach((a,i)=>{
            const cx=i ? 476:164
            svg+=PI.line(320,69,cx,130,i===branch ? '#7152dc':'#c4bdd4',i===branch?5:2)
            svg+=PI.tag(cx,155,'Branch '+(i?'B':'A')+' · '+label(a),i===branch?'#c7eadf':'#efedf5','#403070',252,48,22)
          })
          for(let i=0;i<v;i++) svg+=PI.circle(297+23*i,192,7,wins[i]?'#4c9180':'#b66786')
          svg+=PI.text(320,225,wins[v-1] ? 'Verified success' : 'Verified failure',22)
          return svg
        },
        readout(v) {
          return ['One success visits A. Root 1/1, A 1/1, B unvisited.','A failure visits A. Root 1/2, A 1/2, B unvisited.','A success visits B. Root 2/3, A 1/2, B 1/1.'][v-1]
        }
      },
      "after": "The update changes ancestor values while leaving their reasoning text intact. Later selection can respond to the new observations."
    },
    {
      "heading": "Combine two lines of reasoning into one node",
      "text": "One path verifies width 4 m and another verifies length 9 m. An aggregate operator can combine both facts in a single child with two parents. Once they are known to describe the same rectangular object, the child computes 4 × 9 = 36 m².",
      "page": 9,
      "ref": "§4.3.1 · Aggregate",
      "figure": {
        "label": "Reasoning graph",
        "kind": "tokens",
        "names": [
          "Width",
          "Length",
          "Combine",
          "Area"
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
            1,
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
          "One branch establishes a 4 m width.",
          "The other supplies the 9 m length.",
          "The merged facts yield 36 m²."
        ],
        "note": "The dimensions and area problem are invented."
      },
      "after": "A directed acyclic graph can express the dependence of a merged conclusion on both earlier paths."
    },
    {
      "heading": "Take the answer key out at deployment",
      "text": "During training a golden answer can score sampled continuations. Mix an invented rollout estimate of 0.8 half and half with a learned value of 0.4 to get 0.6. At inference set the golden-answer fraction to zero, so only 0.4 guides the search.",
      "page": 43,
      "ref": "Appendix C.1 · Algorithm 1",
      "figure": {
        "label": "Search setting",
        "kind": "bars",
        "names": [
          "Learned",
          "Rollout",
          "Blended"
        ],
        "frames": [
          [
            0.4,
            0.8,
            0.8
          ],
          [
            0.4,
            0.8,
            0.6
          ],
          [
            0.4,
            0,
            0.4
          ]
        ],
        "captions": [
          "An all-rollout score would be 0.8.",
          "Equal weights produce 0.6.",
          "Removing the training-time oracle leaves 0.4."
        ],
        "note": "The scores are toy numbers for the mixture described in x1."
      },
      "after": "Training-specific verification can improve the value model. At deployment the search must operate with evidence actually available then."
    },
    {
      "heading": "Flatten a search tree into a training trace",
      "text": "Take a shortcut and encounter a blocked door. Return to the earlier decision and choose the longer route. In the tree the longer walk is a sibling alternative. A flattened trace can preserve the chronological failure and reversal before recording the second route.",
      "page": 9,
      "ref": "§4.3.1 · Restructure and §4.3.2 on page 10",
      "figure": {
        "label": "Serialize reasoning",
        "kind": "tokens",
        "names": [
          "Start",
          "Shortcut",
          "Blocked",
          "Backtrack",
          "Walk"
        ],
        "frames": [
          [
            2,
            1,
            0,
            0,
            0
          ],
          [
            2,
            2,
            3,
            4,
            0
          ],
          [
            2,
            2,
            3,
            2,
            4
          ]
        ],
        "captions": [
          "Begin with the shortcut proposal.",
          "Find the door is blocked and return to the earlier decision.",
          "Record that reversal and the alternative in sequence."
        ],
        "note": "The blocked-door story illustrates backtracking and restructuring."
      },
      "after": "A training trace can teach recognition and recovery by retaining the reason a route was abandoned."
    },
    {
      "heading": "Train a next-step predictor and a value model separately",
      "text": "The same question and partial plan can yield two training items. For the policy, supply a target next statement and score the completion tokens. For the value model, attach a scalar target informed by later outcomes. The policy predicts text while the value model ranks or scores available trajectories.",
      "page": 43,
      "ref": "Appendix C.2.2–C.2.3 · Phase 1 training",
      "figure": {
        "label": "Training example type",
        "kind": "tokens",
        "names": [
          "Question",
          "Prefix",
          "Next line",
          "Value"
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
            0
          ],
          [
            2,
            2,
            0,
            4
          ]
        ],
        "captions": [
          "Both inputs contain the problem and partial work.",
          "Policy training supplies the next reasoning text.",
          "Value training supplies a target about the trajectory."
        ],
        "note": "The training items illustrate x1’s division of responsibilities."
      },
      "after": "Inspect the intended output and target construction for each component, especially if a policy produces strong moves that the value model prunes."
    }
  ]
}
