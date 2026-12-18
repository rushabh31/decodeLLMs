export default {
  "reading": {
    "title": "Prompt Engineering Guide · Tree of Thoughts",
    "url": "https://www.promptingguide.ai/techniques/tot",
    "lesson": "Find the 24-game diagram and follow one candidate from generation to evaluation. The exercise here keeps the mathematical task small and makes changes to the active tree explicit."
  },
  "sections": [
    {
      "heading": "Update the tree after a verified completion",
      "text": "Three attempts descend from an invented two-branch search tree. A successful completion adds a value of one, a failure adds zero. Move through the attempts and keep the mean success score at every visited ancestor. This simple averaging illustration isolates the update operator described in the blueprint.\nWrite down which path was used before updating either branch. A rollout through A can affect the root and A but teaches nothing directly about the unvisited B. An ancestor’s updated mean can influence a later choice even when no text has changed in the reasoning nodes.",
      "page": 10,
      "ref": "§4.3.3 · Update operators",
      "figure": {
        "label": "Rollout observed",
        "alt": "The root and visited branch values update after successful and failed completions.",
        "note": "This toy uses empirical means. The paper’s x1 algorithm uses its own weighted update.",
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
      "after": "The traversal chooses a path. The update propagates information back along that path. A later selection can use the changed estimates. The third result changes the root average and the estimate for branch B. Branch A keeps its previous value because the search took a different route."
    },
    {
      "heading": "Combine two lines of reasoning into one node",
      "text": "One branch checks that a garden path is 4 meters wide. A second adds that it is 9 meters long. If the next node contains both facts and multiplies them, it has two parents. The blueprint calls this an aggregate operator. Combining compatible conclusions lets a search share work across paths, and the result can be represented as a directed acyclic graph.\nAt the merge, identify why the two facts are compatible. Both describe the same garden path and use meters. Multiplication turns lengths into square meters. If one branch reports feet or a dimension of a different path, merging still produces a node, but its conclusion needs to be checked.",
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
          "A first branch records a four-meter width.",
          "A second branch supplies the nine-meter length to the same join.",
          "Merged facts give a 36 square-meter area."
        ],
        "note": "The measurements and the path are invented."
      },
      "after": "A join needs compatible assumptions. If the width and length describe different paths, even a valid multiplication produces an invalid conclusion."
    },
    {
      "heading": "Take the answer key out at deployment",
      "text": "The x1 algorithm can blend a learned Q-value with the estimated success of rollouts checked against a golden answer during training. With a toy learned estimate 0.4 and verified rollout estimate 0.8, mixing them equally gives 0.6. During deployment the mixing weight for the golden-answer signal is set to zero, leaving the learned value to guide search.\nA Q-value is a prediction of future benefit conditional on a choice. The search can compare it to checked outcomes during training, when an answer key is available. At deployment, “no rollout reward” means it is missing as a signal, so a low learned estimate and a missing answer key should be kept distinct.",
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
          "A full rollout weight would use the toy oracle score of 0.8.",
          "Equal weights put the blended estimate at 0.6.",
          "At deployment the oracle contributes zero and the learned estimate is 0.4."
        ],
        "note": "Zero on the rollout row in the last view means the signal is unavailable."
      },
      "after": "A solution cannot usually be checked against a hidden reference during deployment. A learned value can guide search and may still make mistakes."
    },
    {
      "heading": "Flatten a search tree into a training trace",
      "text": "A toy route planner starts by trying a shortcut, sees a blocked door, and returns to choose the longer walk. As a tree, shortcut and walk are sibling moves. A training example can write those events in order as a chain, with explicit words marking the reversal. The blueprint names both the restructure operation and the backtrack traversal.\nImagine learning from the sentence “The shortcut is blocked, so return to the fork and try the longer path.” That records both the observation and the intended change of direction. A trace that omits “return to the fork” could instead imply the walker keeps following the blocked route.",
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
          "A search starts with a plausible shortcut candidate.",
          "Evidence of a blocked door pushes the traversal to revisit its earlier decision.",
          "A flattened training trace can preserve the reversal before the longer walk."
        ],
        "note": "The path example illustrates structure versus traversal."
      },
      "after": "Flattening records the chronology for a sequential model. It should keep enough context to identify the point that the planner revisits."
    },
    {
      "heading": "Train a next-step predictor and a value model separately",
      "text": "In a toy x1-style training example a question and its partial solution are the input. The policy sees a target next line and trains to predict those completion tokens. The value model sees a resulting partial trajectory with a scalar training target estimated from later success. The same question therefore generates two examples with different outputs and purposes.\nSeparate the input that has already been written from the target that training evaluates. Completion-only tuning measures loss on the next reasoning line. A high-quality line can still begin an unlucky route, which is why learning to propose readable steps and learning to rank unfinished paths can require distinct examples.",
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
          "Both datasets can contain the original question and partial answer.",
          "Completion-only policy tuning supplies a target wording for the next reasoning step.",
          "Value training instead supplies a scalar or class label about the trajectory."
        ],
        "note": "The exact target depends on the reward design."
      },
      "after": "A generation target tells the policy what to say next. A value target measures how promising the resulting trajectory appears under the way labels were generated."
    }
  ]
}
