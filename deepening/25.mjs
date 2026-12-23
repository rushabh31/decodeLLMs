export default {
  "reading": {
    "title": "Qwen3 · Think Deeper, Act Faster",
    "url": "https://qwenlm.github.io/blog/qwen3/",
    "lesson": "Inspect the author team’s thinking-budget plot and mode example. Our controls separate turn-by-turn mode selection from the numerical benefit of later training stages."
  },
  "sections": [
    {
      "heading": "Which instruction controls the next turn?",
      "text": "Use the soft switch to set /think on the rota and /no_think on the maps question. On the next turn with no new flag, the most recent setting remains /no_think. Supply /think again when another scheduling calculation needs intermediate work.",
      "page": 11,
      "ref": "§4.3 · Table 9 and chat template",
      "figure": {
        "label": "Conversation turn",
        "alt": "The latest mode flag is highlighted while the answer route switches between visible working and an empty thinking section.",
        "note": "The sample is an invented conversation in the paper’s soft-switch setting.",
        "min": 1,
        "max": 4,
        "step": 1,
        "value": 2,
        "h": 263,
        draw(v,{text,tag,flow,rect}){
          const turns=['/think','/no_think','No new flag','/think'],winner=[0,1,1,3][v-1],think=winner!==1;
          let art=text(320,30,'Find the most recent flag',24);
          for(let i=0;i<4;i++){
            const x=87+155*i;
            art+=tag(x,85,i<v?turns[i]:'Future turn',i===winner?'#c8f2e6':i<v?'#e5dcfa':'#f4f0f7',i===winner?'#00796e':'#6141c8',141,45,20);
          }
          art+=flow(87+155*winner,111,320,155,'#00796e');
          art+=rect(68,160,504,45,think?'#e5dcfa':'#f1edf7',8);
          if(think)for(let i=0;i<6;i++)art+=rect(91+i*78,175,66,15,'#6141c8',4);
          return art+text(320,238,think?'Visible work before the reply':'Empty thinking section, then the reply',23);
        },
        readout(v){return ['Turn 1 asks for visible thinking.','Turn 2 supersedes the first flag and turns visible thinking off.','Turn 3 supplies no flag, so the earlier non-thinking instruction still applies.','Turn 4 supplies the latest flag and turns visible thinking back on.'][v-1];}
      },
      "after": "The chat template carries earlier user messages in the current context. The model can therefore read the latest qualifying flag even when the final message contains none."
    },
    {
      "heading": "Check whether mode fusion costs instruction following",
      "text": "Table 22 reports strict IFEval prompt scores of 73.0 for the reasoning checkpoint, 78.4 in either mode after fusion, and 85.0 thinking / 83.2 non-thinking after general RL. The displayed path follows the reasoning-to-thinking branch.",
      "page": 21,
      "ref": "§4.7 · Table 22",
      "figure": {
        "label": "Follow the training stages",
        "kind": "trace",
        "names": [
          "Reasoning RL",
          "Mode fusion",
          "General RL"
        ],
        "frames": [
          [
            73,
            null,
            null
          ],
          [
            73,
            78.4,
            null
          ],
          [
            73,
            78.4,
            85
          ]
        ],
        "captions": [
          "The reasoning checkpoint begins at 73.0.",
          "Mode fusion gives 78.4 in both modes.",
          "General RL reaches 85.0 in thinking mode."
        ],
        "note": "The first two checkpoints and the final thinking score are shown in the chart."
      },
      "after": "A format-sensitive benchmark can fail a reply for omitting one required detail. Correct subject knowledge alone does not satisfy every instruction in a prompt."
    },
    {
      "heading": "Measure how many attempts find an answer vs how often one does",
      "text": "One correct answer in a set of 64 earns success at 64 even when many samples are wrong. The 8B baseline gets 55.0 pass at one and 90.0 pass at 64. RL raises the first to 67.6 with the latter 90.0 unchanged. On-policy distillation gives 74.4 and 93.3.",
      "page": 21,
      "ref": "§4.7 · Table 21",
      "figure": {
        "label": "Choose training route",
        "kind": "bars",
        "names": [
          "Pass at 1",
          "Pass at 64"
        ],
        "frames": [
          [
            55,
            90
          ],
          [
            67.6,
            90
          ],
          [
            74.4,
            93.3
          ]
        ],
        "captions": [
          "The starting pair is 55.0 and 90.0.",
          "RL raises pass at one while pass at 64 stays at 90.0.",
          "On-policy distillation lifts both to 74.4 and 93.3."
        ],
        "note": "Both percentages refer to AIME 2024 under the report’s protocols."
      },
      "after": "A larger pass-at-64 value says the correct answer is in the set more often. Choosing that answer for a user still requires a selection rule."
    },
    {
      "heading": "Separate a larger reading window from more reasoning tokens",
      "text": "RULER varies input context length and asks for long-context skills such as retrieval. In the Qwen3-32B 4K condition, non-thinking scores 98.4 and thinking 94.7. The displayed later conditions reach 94.4/92.5 and 91.8/90.0, with the final comparison at 64K.",
      "page": 23,
      "ref": "Appendix A.1.1 · Table 23",
      "figure": {
        "label": "Choose the test input length",
        "kind": "bars",
        "names": [
          "Non-thinking",
          "Thinking"
        ],
        "frames": [
          [
            98.4,
            94.7
          ],
          [
            94.4,
            92.5
          ],
          [
            91.8,
            90
          ]
        ],
        "captions": [
          "At 4K the two modes score 98.4 and 94.7.",
          "At 32K the two scores are 94.4 and 92.5.",
          "At 64K the scores are 91.8 and 90.0."
        ],
        "note": "The paired scores preserve the non-thinking, thinking order."
      },
      "after": "A longer input can use much of the context before the first scratch token is generated. Use the RULER test for reading length, and the budget test for the effect of allowed reasoning output."
    },
    {
      "heading": "Teach a student after it takes its own wrong turn",
      "text": "Suppose the student writes Mia into the rota before checking her Tuesday availability. An off-policy example can show a teacher’s correct opening. At this actual student prefix, an on-policy teacher can instead place higher probability on checking the availability condition next.",
      "page": 12,
      "ref": "§4.5 · Strong-to-Weak Distillation",
      "figure": {
        "label": "Choose the training prefix",
        "kind": "bars",
        "names": [
          "Check first",
          "Continue",
          "Reassign"
        ],
        "frames": [
          [
            0.3,
            0.5,
            0.2
          ],
          [
            0.8,
            0.1,
            0.1
          ],
          [
            0.7,
            0.15,
            0.15
          ]
        ],
        "captions": [
          "Read the student’s probabilities at its existing draft.",
          "Teacher guidance raises the check-availability option.",
          "The updated student moves its mass toward that correction."
        ],
        "note": "The distributions are invented. A phrase does not necessarily correspond to one token."
      },
      "after": "The student’s update responds to guidance at a state it reached under its own generation policy. The toy bars use actions as stand-ins for next-token alternatives."
    }
  ]
};
