export default {
  "reading": {
    "title": "Comparison of Calibration of Classifiers · scikit-learn (method-level)",
    "url": "https://scikit-learn.org/stable/auto_examples/calibration/plot_compare_calibration.html",
    "lesson": "Find the diagonal in the calibration plot and match the confidence bins to their histograms. Our scoring ledger shows how predictions with equal accuracy can carry very different probability errors."
  },
  "sections": [
    {
      "heading": "Keep accuracy constant while confidence changes",
      "text": "Suppose a toy exam set has seven correct top answers out of ten. Leave those chosen options untouched and move the common confidence. If the model claims 60%, its observed accuracy is 10 points higher. If it claims 90%, its actual 70% accuracy is 20 points lower.",
      "page": 12,
      "ref": "§5 · Figure 8",
      "after": "The chosen options and the observed accuracy remain the same as the marker moves. Calibration is about the agreement of the two percentages. In Figure 8 the reported post-training process reduces calibration on the examined MMLU subset under the study’s procedure.",
      "figure": {
        "label": "Stated confidence (%)",
        "min": 60,
        "max": 100,
        "step": 10,
        "value": 80,
        "h": 236,
        "alt": "A fixed marker represents 70 percent observed accuracy and a moving marker indicates the selected stated confidence.",
        "note": "The set of ten responses is invented. A filled marker tracks observed accuracy and a ring tracks assigned confidence.",
        draw(v,g){
          const {text,line,circle,rect}=g
          const x=n=>84+(n-50)*9.2, y=111, fixed=x(70), current=x(v)
          const left=Math.min(fixed,current),w=Math.abs(fixed-current)
          return text(320,31,'Seven correct answers out of ten',24)
            +line(x(50),y,x(100),y,'#d2cce5',3)+rect(left,y-5,w,10,'#ffdeeb',4)
            +[50,60,70,80,90,100].map(n=>line(x(n),116,x(n),125,'#aa94e9',2)+text(x(n),156,n+'%',21)).join('')
            +circle(fixed,y,9,'#00796e')+circle(current,y,14,'none','#6746ce',4)
            +text(171,196,'Observed: 70%',21,'#00796e')
            +text(463,196,`Stated: ${v}%`,21,'#6746ce')
            +text(320,225,`Gap ${Math.abs(v-70)} percentage points`,23)
        },
        readout(v){
          return `Seven of ten answers are correct. At ${v}% stated confidence, the gap is ${Math.abs(v-70)} percentage points.`
        }
      }
    },
    {
      "heading": "Forecast loss above its fitted floor",
      "text": "At compute 1 the toy loss is 1.0 + 0.8. Four units of compute shrink the excess 0.8 by a factor of one half under the chosen exponent. The predicted total is 1.4. At 16 units the excess halves again to 0.2 and the total is 1.2.",
      "page": 2,
      "ref": "§3.1 · Loss Prediction",
      "after": "Compare the absolute change from 1.8 to 1.4 with the change from 1.4 to 1.2. Each increase in compute is fourfold, but the drop in total loss shrinks as the reducible part gets smaller. This is how the formula approaches a floor while leaving it fixed.",
      "figure": {
        "label": "Loss above a floor",
        "kind": "bars",
        "names": [
          "Floor",
          "Excess",
          "Total"
        ],
        "frames": [
          [
            1,
            0.8,
            1.8
          ],
          [
            1,
            0.4,
            1.4
          ],
          [
            1,
            0.2,
            1.2
          ]
        ],
        "captions": [
          "One compute unit gives 1.0 floor plus 0.8 excess.",
          "At four units, total loss is 1.4.",
          "At sixteen units, half the previous excess remains and total loss is 1.2."
        ],
        "note": "The loss floor, initial excess and exponent are illustrative values. Figure 1 reports its own bits-per-word fit."
      }
    },
    {
      "heading": "See why log pass rates favor steady gains",
      "text": "Give two coding tasks solution probabilities of 0.9 and 0.1. Their ordinary mean is 0.5. To undo an average taken on the log scale, exponentiate it, which yields the geometric mean √(0.9 × 0.1) = 0.3. When the hard task rises to 0.4, the geometric mean becomes √0.36 = 0.6.",
      "page": 3,
      "ref": "§3.2 · Figure 2",
      "after": "Advance to the case where the easier task falls to 0.7. The geometric mean falls to about 52.9%, while the weaker task still sits at 40%. The report’s plotted quantity takes the negative of the averaged logs. The geometric mean here shows how a low probability matters strongly before that summary is taken.",
      "figure": {
        "label": "Toy pass rates and means",
        "kind": "bars",
        "names": [
          "Problem A",
          "Problem B",
          "Plain mean",
          "Geo mean"
        ],
        "frames": [
          [
            90,
            10,
            50,
            30
          ],
          [
            90,
            40,
            65,
            60
          ],
          [
            70,
            40,
            55,
            52.9
          ]
        ],
        "captions": [
          "90% and 10% average to 50% directly or 30% geometrically.",
          "Raising the weaker task to 40% raises the geometric mean to 60%.",
          "At 70% and 40%, the geometric mean is about 52.9%."
        ],
        "note": "All three frames use invented pass percentages. The geometric mean is the exponentiated mean of the natural log rates."
      }
    },
    {
      "heading": "Compare a benchmark within the stated trial",
      "text": "An MMLU question is preceded by five example questions in the reported trial. HellaSwag is a continuation-selection task reported at ten shots. ARC Challenge asks science questions with a 25-shot setup. “Shot” counts the demonstrations in the prompt. A number from each row therefore describes a model’s behavior under its row’s own test procedure.",
      "page": 7,
      "ref": "§4 · Table 2",
      "after": "Compare GPT-4 to GPT-3.5 directly on the five-shot MMLU row. The difference is 16.4 percentage points under that setup. Moving to HellaSwag changes both the task and examples. The height of that second row cannot identify the effect of adding five shots.",
      "figure": {
        "label": "Reported benchmark rows",
        "kind": "bars",
        "names": [
          "GPT-4",
          "GPT-3.5"
        ],
        "frames": [
          [
            86.4,
            70.0
          ],
          [
            95.3,
            85.5
          ],
          [
            96.3,
            85.2
          ]
        ],
        "captions": [
          "Five-shot MMLU gives 86.4% for GPT-4 and 70.0% for GPT-3.5.",
          "Ten-shot HellaSwag reports 95.3% and 85.5%.",
          "Twenty-five-shot ARC Challenge reports 96.3% and 85.2%."
        ],
        "note": "Each step shows a reported pair of model accuracies from Table 2, under the specified prompt conditions."
      }
    },
    {
      "heading": "Ground a visual answer in observable steps",
      "text": "The photo question points to a fitting in the lower left. Find that area, look for the mark, then decide whether the mark looks like damage or glare. These steps describe what a reviewer can verify in the answer. Table 3’s image-and-text demonstration produces a written explanation, which can likewise be checked against features in its input.",
      "page": 9,
      "ref": "§4 · Table 3",
      "after": "A bright edge can be directly visible. Calling it a crack is a further inference. If another view changes the way the bright line moves, that supplies evidence the original answer lacked. Keep the observable steps separate so the place to check a claim is apparent.",
      "figure": {
        "label": "Inspect a visual claim",
        "kind": "tokens",
        "names": [
          "Image",
          "Region",
          "Object",
          "Inference"
        ],
        "frames": [
          [
            1,
            2,
            0,
            0
          ],
          [
            1,
            2,
            4,
            0
          ],
          [
            1,
            2,
            4,
            2
          ]
        ],
        "captions": [
          "Locate the region named in the question.",
          "Identify the fitting or visible mark before drawing a conclusion.",
          "Judge whether that mark gives enough evidence for the proposed claim."
        ],
        "note": "The sequence shows how to review an invented image claim. It does not specify the model’s internal image architecture."
      }
    }
  ]
}
