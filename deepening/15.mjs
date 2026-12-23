export default {
  "reading": {
    "title": "The Unpredictable Abilities Emerging From Large AI Models · Quanta Magazine",
    "url": "https://www.quantamagazine.org/the-unpredictable-abilities-emerging-from-large-ai-models-20230316/",
    "lesson": "Read the illustrated discussion of arithmetic, few-shot examples and the sudden appearance of new scores in The Emergence of Emergence. Then apply the paper’s two scoring rules to the same answer probabilities below and compare where their curves start changing."
  },
  "sections": [
    {
      "heading": "Cross a multiple-choice boundary without a jump in belief",
      "text": "Increase the assigned probability for the correct answer in a two-option question. The top choice switches when that probability exceeds one half. The toy binary Brier score is (1 − p)², so as p rises it starts falling before the selected answer changes.",
      "page": 7,
      "ref": "§4 · Figure 6",
      "after": "At p = 0.40 the score is 0.36. At p = 0.60 it is 0.16. The model’s exact grade makes one discrete move between these settings, while the squared error can distinguish any two probabilities in that interval.",
      "figure": {
        "label": "Chance of correct (%)",
        "min": 39,
        "max": 69,
        "step": 5,
        "value": 54,
        "h": 239,
        "alt": "A probability marker crosses the halfway threshold while its squared probability error is shown on a separate bar.",
        "note": "The exercise uses the binary Brier convention, giving probability error rather than a full multiclass sum.",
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
      "text": "A rare success probability of 0.01 gives a single-case miss probability of 0.99. Ten independent misses have probability 0.99¹⁰. Repeat the same calculation at 100 and 300 examples to see how strongly the test size affects the frequency of a zero count.",
      "page": 4,
      "ref": "§2 · App. A.1",
      "after": "A zero observed count can be reasonable evidence when there are many opportunities to succeed, and much weaker evidence with very few. The calculation assumes independent, equally hard trials.",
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
          "Ten trials miss every time about 90.4% of the time.",
          "At 100 trials the probability of all misses is 36.6%.",
          "At 300 trials it falls to 4.9%."
        ],
        "note": "The displayed values are probabilities of no successes, in percent."
      }
    },
    {
      "heading": "Stretch a target while keeping each digit equally hard",
      "text": "Keep independent per-digit success at 0.8. Exact success is 0.8 for one digit, 0.512 for three and about 0.328 for five. The expected percentage of correct digits stays at 80%. Expected wrong digits grow from 0.2 to 0.6 to 1.0.",
      "page": 4,
      "ref": "§2 · App. A.2–A.3",
      "after": "The percent-correct line stays flat because it divides the correct count by length. Exact match asks for a whole sequence of successful positions. Real answer digits may be dependent, so the compound multiplication describes the invented case.",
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
          "One digit gives both metrics 80%.",
          "Three digits give 51.2% exact success while per-digit accuracy stays at 80%.",
          "At five digits the exact grade falls to 32.8% on the same per-digit assumption."
        ],
        "note": "Both bars show percentages. Whole-answer accuracy and per-digit accuracy have different denominators."
      }
    },
    {
      "heading": "Read the two prevalence analyses separately",
      "text": "Start with the 39 preferred metrics. The computed analysis screens task–model-family–metric combinations and finds at most five metrics. The hand annotations from earlier work use four types. Multiple Choice Grade and Exact String Match account for more than 92% of those annotated cases.",
      "page": 7,
      "ref": "§4 · Figure 5",
      "after": "The first two totals count metric types. The last percentage counts occurrences among annotated examples, so dividing two by four cannot recover it.",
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
          "The denominator has 39 preferred scoring rules.",
          "The numerical screen identifies at most five types.",
          "The separate hand annotation identifies four types."
        ],
        "note": "The frames count types of metric. Case prevalence needs the separately reported annotation totals."
      }
    },
    {
      "heading": "Create a threshold in a reconstruction test",
      "text": "In the toy reconstruction sequence, error moves from 0.30 to 0.24 to 0.18. The absolute improvement is 0.06 each time. A success rule using error below 0.20 gives the first two widths zero and the final width one.",
      "page": 8,
      "ref": "§5 · Figure 7",
      "after": "The last improvement looks large only after switching from continuous error to pass/fail. Figures 7 and 8 use actual vision models to test how measurement choices can create such transitions.",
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
          "Error 0.30 lies above the 0.20 threshold.",
          "Error 0.24 is lower but still does not pass.",
          "Error 0.18 crosses the threshold and receives credit."
        ],
        "note": "The raw errors and cutoff are invented to illustrate the rule."
      }
    }
  ]
}
