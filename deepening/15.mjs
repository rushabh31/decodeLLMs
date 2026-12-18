export default {
  "reading": {
    "title": "The Unpredictable Abilities Emerging From Large AI Models · Quanta Magazine",
    "url": "https://www.quantamagazine.org/the-unpredictable-abilities-emerging-from-large-ai-models-20230316/",
    "lesson": "Read the illustrated discussion of arithmetic, few-shot examples and the sudden appearance of new scores in The Emergence of Emergence. Then apply the paper’s two scoring rules to the same answer probabilities below and compare where their curves start changing."
  },
  "sections": [
    {
      "heading": "Cross a multiple-choice boundary without a jump in belief",
      "text": "A toy model chooses between two answers to the same question. You control its probability for the correct one. Above 50 percent, the top answer is correct and the exact score becomes one. The Brier score measures probability error by squaring the gap from the correct outcome, using the binary convention here. It improves on both sides of the cutoff as the probability moves toward one.",
      "page": 7,
      "ref": "§4 · Figure 6",
      "after": "Observe what happens from 49 to 51 percent. The decision changes abruptly even though the probabilities and squared error barely move. Figure 6 uses this distinction to examine selected published multiple-choice curves.\n\nAt slightly below half, the model would choose the wrong answer if it must pick one, while a probability scorer can still see that it nearly favors the right one. A tiny change in that preference flips the top choice. The graded loss continues to respond smoothly.",
      "figure": {
        "label": "Chance of correct (%)",
        "min": 39,
        "max": 69,
        "step": 5,
        "value": 54,
        "h": 239,
        "alt": "A probability marker crosses the halfway threshold while its squared probability error is shown on a separate bar.",
        "note": "The teaching Brier score is binary, (1 − p) squared. Multiclass conventions often sum over all options and can use a different scale.",
        draw(v,g){
         const {text,line,rect,circle}=g,p=v/100,b=(1-p)**2, x=n=>78+4.84*n
         return text(320,28,'Probability of the correct option',24)
           +line(x(0),72,x(100),72,'#d2cce5',3)+line(x(50),50,x(50),98,'#b52e62',2)
           +circle(x(v),72,10,'#6746ce')+text(x(50),123,'50% cutoff',21,'#b52e62')
           +text(28,169,'Exact grade',21,'#202238',650,'start')
           +rect(182,146,146,31,v>50?'#c8f2e6':'#ffdeeb',5)+text(254,169,v>50?'1 · correct':'0 · wrong',21)
           +text(28,214,'Brier error',21,'#202238',650,'start')
           +rect(182,190,311,31,'#e6ddff',5)+rect(182,190,311*b,31,'#6746ce',5)
           +text(562,214,b.toFixed(3),22,'#6746ce')
        },
        readout(v){
         return `Correct-option probability ${v}%. Exact grade is ${v>50?1:0} and binary Brier error is ${(1-v/100)**2<.001?'near zero':((1-v/100)**2).toFixed(3)}.`
        }
      }
    },
    {
      "heading": "Estimate how many zero scores can happen by chance",
      "text": "If one answer per hundred is correct and test examples are independent, the probability of no full successes in ten trials is 0.99 raised to the tenth power, about 90.4 percent. In 100 trials this falls to 36.6 percent and in 300 to about 4.9 percent. A low but nonzero score is easy to miss in a small evaluation.",
      "page": 4,
      "ref": "§2 · App. A.1",
      "after": "The authors increase the amount of test data for their arithmetic tests. A finer measurement can separate “no observed successes” from true zero capability for a specific measured task.\n\nA zero in the first frame is less surprising because the test made only ten attempts. The same observed zero in 300 comparable attempts is stronger evidence that the assumed one-percent success rate may be too generous. Sample size changes the strength of the conclusion.",
      "figure": {
        "label": "Chance all answers miss",
        "kind": "trace",
        "names": [
          "10 trials",
          "100 trials",
          "300 trials"
        ],
        "frames": [
          [
            90.4,
            null,
            null
          ],
          [
            90.4,
            36.6,
            null
          ],
          [
            90.4,
            36.6,
            4.9
          ]
        ],
        "captions": [
          "With ten trials even a one-percent model almost always appears to score zero.",
          "With one hundred trials the zero-success probability is still over one third.",
          "At three hundred trials the model almost always produces at least one success."
        ],
        "note": "The curve is a binomial calculation, in percentage units, using independent trials with equal success probability."
      }
    },
    {
      "heading": "Stretch a target while keeping each digit equally hard",
      "text": "Imagine the model gets each digit right with probability 0.8 and mistakes are independent. Exact success for a one-digit answer is 0.8, three simultaneous hits have probability 0.512, and five reach 0.32768. The expected number of wrong digits is simply 0.2 multiplied by length. One metric compounds the failures while the other adds them.",
      "page": 4,
      "ref": "§2 · App. A.2–A.3",
      "after": "The edit-distance approximation in the paper is more nuanced because edits can include insertions and deletions. The digit toy shows the difference cleanly when errors are substitutions in fixed positions.\n\nAnother useful test holds the scoring rule and prediction quality fixed while changing target length. A two-digit output has fewer chances to contain an error than a nine-digit one. That can create very different exact rates even when the same model achieves similar per-position performance.",
      "figure": {
        "label": "Exact and graded success",
        "kind": "bars",
        "names": [
          "Whole answer",
          "Digits"
        ],
        "frames": [
          [
            80,
            80
          ],
          [
            51.2,
            80
          ],
          [
            32.8,
            80
          ]
        ],
        "captions": [
          "A one-digit target has the same expected exact and per-digit accuracy.",
          "At three digits the full answer is correct about half the time.",
          "At five digits it is correct about one third of the time even though the digit rate is unchanged."
        ],
        "note": "Here the graded view reports percentage of digits correct. The expected wrong-digit count is 0.2, 0.6 and 1.0 across the shown lengths."
      }
    },
    {
      "heading": "Read the two prevalence analyses separately",
      "text": "The authors first compute an emergence score across task, model family and metric combinations in BIG-Bench. That numerical screen flags at most five of the 39 preferred metrics. Separately they examine hand-annotated cases from earlier work, where emergence appears under four metrics. In the annotated set, Multiple Choice Grade and Exact String Match together account for more than 92 percent.",
      "page": 7,
      "ref": "§4 · Figure 5",
      "after": "A numerical detector and an annotated corpus define their cases differently. The common conclusion is that the claims cluster under a small set of scoring choices in this analysis.\n\nKeep “five preferred metrics flagged” apart from “over 92 percent of annotated cases.” One counts metric names and the other counts combinations that were judged to show emergence. Switching those denominators would turn a statement about where reports cluster into a claim about all tasks.",
      "figure": {
        "label": "How claims cluster",
        "kind": "bars",
        "names": [
          "Preferred",
          "Possible",
          "Annotated"
        ],
        "frames": [
          [
            39,
            0,
            0
          ],
          [
            39,
            5,
            0
          ],
          [
            39,
            5,
            4
          ]
        ],
        "captions": [
          "Start with 39 preferred BIG-Bench metrics.",
          "The computed emergence score flags at most five metrics.",
          "The hand-annotated cases occur with four of the preferred metrics."
        ],
        "note": "These bars count kinds of metric. The 92-percent result is a share of annotated cases, which has a different denominator."
      }
    },
    {
      "heading": "Create a threshold in a reconstruction test",
      "text": "Consider a toy image model whose mean pixel error falls from 0.30 to 0.24 to 0.18 as its hidden layer grows. A rule that declares successful reconstruction only below 0.20 sees no successes at the first two widths and success at the third. The authors induce an analogous measurement effect in nonlinear autoencoders using thresholds on the error.",
      "page": 8,
      "ref": "§5 · Figure 7",
      "after": "The threshold gives a practical statement when a certain reconstruction quality is required. The underlying error curve helps decide whether the model changed gradually before it crossed the line.\n\nAt the middle checkpoint, the reconstruction might already be noticeably sharper. A pass/fail rule cannot express how much better the image looks while its error remains above the cutoff. Trace the raw curve as well before saying the system learned to reconstruct only at the last width.",
      "figure": {
        "label": "Raw error and cutoff",
        "kind": "trace",
        "names": [
          "Small",
          "Medium",
          "Large"
        ],
        "frames": [
          [
            0.3,
            null,
            null
          ],
          [
            0.3,
            0.24,
            null
          ],
          [
            0.3,
            0.24,
            0.18
          ]
        ],
        "captions": [
          "The small model misses the intended precision cutoff.",
          "The middle width improves reconstruction but remains above the cutoff.",
          "The largest width falls below 0.20 and is the first declared success."
        ],
        "note": "The raw errors are invented. The paper’s vision experiments show that scoring-induced jumps are not restricted to language tasks."
      }
    }
  ]
}
