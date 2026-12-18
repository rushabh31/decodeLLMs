export default {
  "reading": {
    "title": "Qwen3 · Think Deeper, Act Faster",
    "url": "https://qwenlm.github.io/blog/qwen3/",
    "lesson": "Inspect the author team’s thinking-budget plot and mode example. Our controls separate turn-by-turn mode selection from the numerical benefit of later training stages."
  },
  "sections": [
    {
      "heading": "Which instruction controls the next turn?",
      "text": "With soft switching enabled, the assistant follows the last mode flag in the conversation. Suppose a library user initially asks for a worked rota with **/think**, then sends **/no_think** for a quick location question. A third message asking for a longer calculation can switch it back. In the paper’s chat template, non-thinking examples preserve an empty thinking wrapper before the reply. Inspect which flag is most recent at each turn.\n\nThe turn with no new flag is a practical test of persistence. A chat template still includes earlier turns, and under the soft-switch rule the latest qualifying flag can therefore come from a previous user message.",
      "page": 11,
      "ref": "§4.3 · Table 9 and chat template",
      "figure": {
        "label": "Conversation turn",
        "alt": "The latest mode flag is highlighted while the answer route switches between visible working and an empty thinking section.",
        "note": "Toy turns. The pattern assumes the soft-switch setting that permits a later flag to change modes.",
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
      "after": "The template signal selects a behavior learned by shared weights. A separate deployment switch can disable thinking outright. A thinking-token budget, in contrast, closes a thinking section once it has started."
    },
    {
      "heading": "Check whether mode fusion costs instruction following",
      "text": "Table 22 compares the same Qwen3-32B at three training stages. On the strict prompt-following measure of Instruction-Following Evaluation, or IFEval, the reasoning checkpoint scores 73.0. After fusion, its thinking and non-thinking settings both score 78.4. General reinforcement learning raises them to 85.0 and 83.2, respectively. This check separates the ability to honor a response mode from the ability to follow the instructions inside the prompt.\n\nA strict instruction-following score can drop because the response misses exactly one required constraint. This makes it useful for checking whether training improved format fidelity even when the model already knows the subject matter.",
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
          "The reasoning-only checkpoint starts at 73.0 on strict instruction following.",
          "Its thinking-mode score reaches 78.4 after fusion. The new non-thinking setting also scores 78.4.",
          "Final thinking mode reaches 85.0 and non-thinking mode reaches 83.2."
        ],
        "note": "IFEval strict prompt scores for the thinking setting. Captions give the paired score where reported."
      },
      "after": "This is a stage comparison on one model and one metric. The framework’s reason for adding general RL is that reliably matching instructions and modes is more than answering verifiable arithmetic questions."
    },
    {
      "heading": "Measure how many attempts find an answer vs how often one does",
      "text": "Qwen3’s distillation comparison reports both pass@1 and pass@64 on AIME 2024. Pass@1 measures the chance that one sampled answer is correct. Pass@64 measures whether the 64-answer set contains a correct answer. Starting from the same off-policy student, additional reinforcement learning raised pass@1 from 55.0 to 67.6 without changing the reported 90.0 pass@64. On-policy distillation raised both to 74.4 and 93.3.\n\nIf a model gets one of 64 attempts correct, the set contains a valid answer even when 63 attempts are wrong. A high coverage number therefore motivates looking for a good selection rule in addition to sampling more.",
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
          "The shared starting checkpoint finds many more solutions across 64 attempts than in one.",
          "Reinforcement learning improves one-shot accuracy. The reported 64-attempt coverage stays at 90.0.",
          "On-policy distillation improves first-attempt accuracy and 64-attempt coverage in this comparison."
        ],
        "note": "AIME 2024 percentages for Qwen3-8B. The two metrics use different inference budgets."
      },
      "after": "The student receiving teacher probabilities during its own attempts found valid answers to some additional problems with a larger search budget. Coverage of a sample set is separate from the model’s ability to identify the right member of that set."
    },
    {
      "heading": "Separate a larger reading window from more reasoning tokens",
      "text": "The thinking budget limits generated work. Context length measures how much input can be read. The RULER benchmark tests long-context skills such as retrieving and aggregating information from supplied text. The authors vary input lengths and record scores for both mode settings. For Qwen3-32B at 4K, non-thinking scores 98.4 and thinking scores 94.7. At 64K, the two score 91.8 and 90.0, respectively. Those conditions add reading length while the scores are still separated by mode.\n\nA long input can consume many words of the available context before the model writes the first scratch token. The budget test elsewhere changes how much reasoning is generated. RULER here changes how far back the useful clue may lie.",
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
          "At 4K both modes score highly, with the non-thinking mode ahead.",
          "At 32K the same model scores 94.4 versus 92.5.",
          "At 64K scores fall in both modes, still giving the direct setting a small edge."
        ],
        "note": "RULER scores for Qwen3-32B. The table reports the tested lengths and modes separately."
      },
      "after": "More visible reasoning does not necessarily help with finding the right information in a long input. The result is specific to RULER tasks and does not reverse the math budget trend in Figure 2."
    },
    {
      "heading": "Teach a student after it takes its own wrong turn",
      "text": "Off-policy distillation gives a student a teacher-written solution from the beginning. On-policy distillation lets the student write a prefix first, then asks the teacher to score the possible continuations at that prefix. If the student’s rota begins by tentatively assigning someone who is unavailable, the teacher can make “check availability” more probable at that point. The student can learn responses to situations it actually enters during generation.\n\nThe probability bars describe a next step after a particular student mistake. They illustrate that supervision follows the student’s route. They do not assert that “check availability” is a whole token in the production model.",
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
          "Toy student odds after a premature assignment favor continuing as planned.",
          "The teacher’s distribution on exactly that prefix favors checking availability.",
          "A successful student update moves prediction mass toward checking."
        ],
        "note": "Invented probability distributions. The report’s on-policy method distills teacher logits on sampled student rollouts."
      },
      "after": "The teacher can shape multiple alternatives at each prefix rather than merely labeling the final rota acceptable or unacceptable. The example models a local change that might prevent a later wrong assignment."
    }
  ]
};
