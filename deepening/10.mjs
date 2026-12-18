export default {
  "reading": {
    "title": "Comparison of Calibration of Classifiers · scikit-learn (method-level)",
    "url": "https://scikit-learn.org/stable/auto_examples/calibration/plot_compare_calibration.html",
    "lesson": "Find the diagonal in the calibration plot and match the confidence bins to their histograms. Our scoring ledger shows how predictions with equal accuracy can carry very different probability errors."
  },
  "sections": [
    {
      "heading": "Keep accuracy constant while confidence changes",
      "text": "A toy collection has ten exam questions. The chosen top answer is correct for seven, whatever confidence we attach to it. Assign one confidence level to all ten answers and move it from 60 to 100 percent. The line at 70 percent stays fixed, and a second marker moves with confidence. Probability calibration asks whether events called likely happen that often.",
      "page": 12,
      "ref": "§5.1 · Figure 8",
      "after": "At 90 percent confidence, accuracy remains 70 percent, but the confidence gap is 20 percentage points. The report says post-training reduced calibration on its MMLU subset. This is separate from the proportion of top choices judged correct.\n\nThink of the green marker as the historical frequency of right answers and the ring as what the system claims. Moving the ring by ten points changes nothing about the model’s selected options in this example. It changes how reliable its probability claims are.",
      "figure": {
        "label": "Stated confidence (%)",
        "min": 60,
        "max": 100,
        "step": 10,
        "value": 80,
        "h": 236,
        "alt": "A fixed marker represents 70 percent observed accuracy and a moving marker indicates the selected stated confidence.",
        "note": "The report’s plot uses groups of confidence values. A single group of ten is useful for arithmetic, with considerable statistical uncertainty in an actual evaluation.",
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
      "text": "The report fits a power law in compute with an irreducible term to forecast code-domain validation loss. Take a toy situation with a loss floor of 1.0 and an excess of 0.8 at one compute unit. With an exponent of minus one half, four times the compute halves the excess to 0.4. Sixteen units reduce the excess again to 0.2, so total loss becomes 1.2.",
      "page": 2,
      "ref": "§3.1 · Loss Prediction",
      "after": "The report does not publish a universal loss floor. These numbers trace the form of the fit and show why reaching the floor takes increasingly large compute increments.\n\nFour times more compute reduces the modeled excess of 0.8 to 0.4 here, making the total 1.4. Another fourfold jump produces only 0.2 improvement in total. The savings slow because the remaining excess has shrunk, even though the assumed proportional rule remains the same.",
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
          "At one unit of compute, add 0.8 excess loss to the fixed floor.",
          "At four units of compute, square root scaling halves the excess.",
          "At sixteen units, the same excess halves again and the total approaches the floor."
        ],
        "note": "These numbers are invented. GPT-4’s Figure 1 plots the fitted forecast and final observed codebase loss."
      }
    },
    {
      "heading": "See why log pass rates favor steady gains",
      "text": "GPT-4’s code forecast uses a mean of log pass rates over a subset of problems. Suppose solution probability is 0.9 on a simple function and 0.1 on a harder function. The plain mean is 0.5, while the exponentiated mean log rate is the geometric mean, 0.3. Raise the weaker rate to 0.4 and the geometric mean rises to 0.6.",
      "page": 3,
      "ref": "§3.2 · Figure 2",
      "after": "A hard case with a tiny pass probability has a large negative logarithm. A smooth mean can still conceal a nonmonotonic change on an individual problem.\n\nThe geometric mean cannot be read as a typical question’s chance of passing. It is obtained by doing the averaging in logarithmic space and then turning the result back into a common numerical scale. One hard case has more leverage than it would under an ordinary mean.",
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
          "A success rate of ten on problem B drags the geometric mean down to 30 percent.",
          "Improve problem B and the geometric mean doubles to 60 percent.",
          "Problem A can decline even while the new geometric mean exceeds the first trial’s value."
        ],
        "note": "All values are invented percentages. The geometric mean here is obtained by first averaging the two logarithms."
      }
    },
    {
      "heading": "Compare a benchmark within the stated trial",
      "text": "Table 2 reports GPT-4 and GPT-3.5 on groups of tasks with different k-shot settings. Five example questions precede each MMLU query in the reported five-shot setup. HellaSwag uses ten shots and tests a different continuation task. A high accuracy on one says very little about whether the model has solved the other’s problems, because the inputs and judgment criteria differ.",
      "page": 7,
      "ref": "§4 · Table 2",
      "after": "A between-model gap on one row addresses a narrower question than a comparison across different rows. Record the model version, shot count and how the answer is graded.\n\nStart by reading each row’s prompt count and task definition, then compare the two bars. HellaSwag and MMLU use different questions and answer conditions, which can change the absolute heights. The between-version gap has a clearer interpretation within each reported setup.",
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
          "MMLU uses five-shot prompts and reports subject-test accuracy.",
          "HellaSwag uses ten-shot continuation selection.",
          "ARC Challenge uses a distinct 25-shot setup."
        ],
        "note": "The first two rows reproduce Table 2. Its ARC Challenge row gives the separate science-question comparison."
      }
    },
    {
      "heading": "Ground a visual answer in observable steps",
      "text": "A user pairs a photograph with a question about an object at its lower left. A strong answer requires at least three operations: locate the relevant region, describe the visible object, then determine whether it supports the requested conclusion. Table 3 demonstrates an image prompt with a textual question and explanation. The model’s response is still an ordinary text answer.",
      "page": 9,
      "ref": "§4 · Table 3",
      "after": "If one operation fails, a fluent result can appear confident. The illustration highlights which intermediate observation a reviewer would need to check in a harmless toy example.\n\nPractice splitting a proposed answer into a direct observation and an inference. An image can show a shadow or a bright line on a fitting. Deciding that the line is a break in the metal may require another viewpoint. That is where better evidence matters more than fluent wording.",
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
          "Locate the lower-left region mentioned in the prompt.",
          "Identify the object using details that are actually visible.",
          "Only then infer what the object supports in the user’s question."
        ],
        "note": "The paper gives interface examples. It does not disclose how image representations enter the model."
      }
    }
  ]
}
