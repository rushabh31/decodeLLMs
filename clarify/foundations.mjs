export default [
  {
    "id": "shannon",
    "at": "step-2",
    "heading": "How much space does a single 0 reserve?",
    "text": "List the eight three-bit strings from 000 through 111. Tell the receiver that 0 means clear. It can announce clear on the very first bit. Cross out all four strings beginning with 0. Each already starts with a complete forecast.\nGive cloudy the word 10. It uses the two slots 100 and 101. Only 110 and 111 remain for rain and snow. Shorten snow to 1 and try reading 110 again. The receiver announces snow before it can recognize rain.",
    "figure": {
      "kind": "bars",
      "label": "Reserved code slots",
      "names": [
        "Clear",
        "Cloudy",
        "Rain",
        "Snow",
        "Total"
      ],
      "frames": [
        [
          4,
          2,
          1,
          1,
          8
        ],
        [
          4,
          2,
          1,
          4,
          11
        ],
        [
          1,
          2,
          1,
          4,
          8
        ]
      ],
      "captions": [
        "The current forecast code uses exactly eight slots, with none shared.",
        "Giving snow the word 1 reserves four slots, including ones already assigned to cloudy and rain.",
        "Swapping clear and snow restores eight separate reservations. The average code length now depends on how often those reports occur."
      ],
      "note": "Eight slots come from looking three bits ahead. A word of length one reserves four of those slots."
    },
    "after": "Swap the original words for clear and snow instead. The code still fits, yet clear now costs three bits. To reduce average length, reserve the shortest unambiguous words for frequent reports."
  },
  {
    "id": "dartmouth",
    "at": "step-2",
    "heading": "What can a loan label tell you?",
    "text": "A green book from the lending shelves lands on the desk. Every book on those shelves can go out on loan. Even if a reader asks only for something to borrow, the helper now knows that the book qualifies.\nCover the object and leave its loan label showing. Is it a book? A folded map can carry exactly the same label. Look for a second clue, such as a spine holding pages together. In each scene, decide which description the helper can justify before revealing the object.",
    "figure": {
      "kind": "tokens",
      "label": "Direction of the rule",
      "names": [
        "Book",
        "Loan item",
        "Map"
      ],
      "frames": [
        [
          2,
          1,
          0
        ],
        [
          0,
          2,
          0
        ],
        [
          3,
          2,
          4
        ]
      ],
      "captions": [
        "An eligible book gives the helper enough information to label it a loan item.",
        "Knowing only that the object is lendable leaves its kind open.",
        "A lendable map is a counterexample to treating every loan item as a book."
      ],
      "note": "The cross marks a failed inference, while the map supplies the counterexample in this toy library."
    },
    "after": "The map rules out the reverse inference. A reference book raises a different problem. The helper must know which shelves the original rule covers."
  },
  {
    "id": "perceptron",
    "at": "step-2",
    "heading": "The third light switches the unit off",
    "text": "Two sensors each add one when lit. A third subtracts one. All three report the same binary signal. The connection determines whether that signal excites or inhibits the receiving unit.\nSet the threshold to two and turn the lights on in order. The total climbs from one to two and the unit fires. Light the third sensor and the total drops back to one. What happens if you switch off just that sensor?",
    "figure": {
      "kind": "bars",
      "label": "Excitation and inhibition",
      "names": [
        "Positive",
        "Negative",
        "Net",
        "Threshold"
      ],
      "frames": [
        [
          1,
          0,
          1,
          2
        ],
        [
          2,
          0,
          2,
          2
        ],
        [
          2,
          1,
          1,
          2
        ]
      ],
      "captions": [
        "One excitatory light gives an input of one, below the two-unit threshold.",
        "The two excitatory signals add to two and activate the unit.",
        "An added inhibitory connection subtracts one. The net input falls to one and activity switches off."
      ],
      "note": "The negative bar shows the size of the quantity to subtract. All values are invented."
    },
    "after": "Removing the subtraction restores the response. This circuit recognizes a pattern of lights and gaps that a simple tally of bright points would miss."
  },
  {
    "id": "backprop",
    "at": "step-3",
    "heading": "Can equal losses call for opposite updates?",
    "text": "Freeze the mirror network’s prediction at 0.50. Flip only the target light. With a target of 1 a small increase in the prediction helps. With 0 it hurts. In both trials the half-squared loss is 0.125.\nTrace the sign backward. The slope is prediction minus target, giving −0.50 or +0.50. Hold the other factors in this example at a combined 0.125 and multiply again.",
    "figure": {
      "kind": "trace",
      "label": "Which target is used?",
      "names": [
        "Target 1",
        "Halfway",
        "Target 0"
      ],
      "frames": [
        [
          -0.0625,
          null,
          null
        ],
        [
          -0.0625,
          0,
          null
        ],
        [
          -0.0625,
          0,
          0.0625
        ]
      ],
      "captions": [
        "Target one gives a negative weight slope, so a small increase in the weight helps.",
        "A hypothetical target equal to the guess gives zero slope at this setting.",
        "Target zero gives a positive weight slope. A small decrease in the weight now helps."
      ],
      "note": "The halfway target is an arithmetic illustration. The original mirror task uses binary labels."
    },
    "after": "The weight slopes are −0.0625 and +0.0625. A downhill step raises the weight in the first trial and lowers it in the second. Squaring concealed the direction that the derivative recovers."
  },
  {
    "id": "lottery",
    "at": "step-2",
    "heading": "A different cut with the same score",
    "text": "Feed a 1 into each path. On A, 0.2 × 5 gives 1. On B, 0.4 × 2.5 also gives 1. If you cut the smallest weight, A loses its first connection and contributes zero.\nRewind. Triple the first weight on A and divide the second by three. The path still contributes 1, but its first weight is now 0.6. Which connection will the same pruning rule cut? At 0.4, B now has the smallest weight. Watch the two path scores as you apply the cut.",
    "figure": {
      "kind": "bars",
      "label": "Weights versus path effects",
      "names": [
        "A first",
        "B first",
        "A effect",
        "B effect"
      ],
      "frames": [
        [
          0.2,
          0.4,
          1,
          1
        ],
        [
          0.6,
          0.4,
          1,
          1
        ],
        [
          0.6,
          0,
          1,
          0
        ]
      ],
      "captions": [
        "Both paths contribute one even though their first weights differ.",
        "Rescale the two A weights in opposite directions. The path effects stay unchanged, and B now has the smallest weight.",
        "Pruning the smallest weight breaks path B and removes its contribution."
      ],
      "note": "Toy positive inputs and linear paths isolate the effect of rescaling consecutive weights."
    },
    "after": "Weight magnitude helps the authors choose connections to keep. The decisive experiment comes afterward, when they reset and retrain the surviving network."
  },
  {
    "id": "esl",
    "at": "step-1",
    "heading": "How many riders did the sales log miss?",
    "text": "The shop rented 18 bikes on Saturday. With 25 available and seven left, those 18 rentals capture all demand in this example. With only 18 in stock, the same row leaves a question open. How many people came after the last bike went out?\nFix stock at 18 and raise demand to 23. The rental count flattens at 18, hiding five requests. On a sold-out day the observed number is a lower bound on demand. Statisticians call this kind of observation **censored**.\nWhat records would help the owner forecast demand after expanding the shop?",
    "figure": {
      "kind": "bars",
      "label": "Rental record under a cap",
      "names": [
        "Stock",
        "Wanted",
        "Rented",
        "Missed"
      ],
      "frames": [
        [
          18,
          14,
          14,
          0
        ],
        [
          18,
          18,
          18,
          0
        ],
        [
          18,
          23,
          18,
          5
        ]
      ],
      "captions": [
        "Four bikes stay idle. The rental record shows all fourteen requests.",
        "The shop rents all eighteen bikes. These counts alone cannot tell whether anyone was turned away.",
        "Five people are turned away. The rental record stays at eighteen even though demand climbed."
      ],
      "note": "The diagram includes actual demand as a teaching aid. The owner would need an independent count to observe it during a stockout."
    },
    "after": "Save starting inventory and unfilled requests alongside rentals. Otherwise the forecast may reproduce the old stock limit even after customers can rent more bikes."
  },
  {
    "id": "svm",
    "at": "step-1",
    "heading": "Can changing units reverse the margin comparison?",
    "text": "Plot a healthy grain at (4, 2) and a damaged one at (6, 6). Read weight across and color up. A vertical line at weight 5 clears both by 1. A horizontal line at color 4 clears both by 2.\nMeasure color in units four times as large. The grains now sit at heights 0.5 and 1.5. The horizontal separator moves to height 1 and its clearance falls to 0.5. The vertical margin stays 1.",
    "figure": {
      "kind": "bars",
      "label": "Margins under new units",
      "names": [
        "Weight rule",
        "Color rule"
      ],
      "frames": [
        [
          1,
          2
        ],
        [
          1,
          0.5
        ],
        [
          0.25,
          0.5
        ]
      ],
      "captions": [
        "Using the first pair of rulers, color gives the larger gap for these two candidates.",
        "Dividing the color scale by four shrinks only the color gap. Weight now gives the larger gap.",
        "Dividing the weight scale by four as well restores the color candidate’s relative advantage."
      ],
      "note": "The bars compare two proposed rules. A tilted separator is also possible in the complete two-feature problem."
    },
    "after": "The wider of these two candidates has changed even though the grains haven’t. Try rescaling weight too. An SVM measures distance in the coordinates you give it, so choose feature scales before interpreting a margin."
  },
  {
    "id": "forest",
    "at": "step-2",
    "heading": "How many votes can one leaf send?",
    "text": "Three training apples reach a leaf. One is marked keep and two are marked reject. Record the winning label. Now draw with replacement so that the keep apple appears three times and each reject apple once. Count the rows again.\nThat leaf switches from 1–2 against keeping the fruit to 3–2 in favor. Send one fresh apple down the tree and watch what leaves the last box.",
    "figure": {
      "kind": "bars",
      "label": "Rows in a leaf or votes?",
      "names": [
        "Keep",
        "Reject"
      ],
      "frames": [
        [
          1,
          2
        ],
        [
          3,
          2
        ],
        [
          1,
          0
        ]
      ],
      "captions": [
        "Three different training apples give a reject majority if they each occur once.",
        "Repeating the keep apple in a bootstrap sample changes the leaf’s majority.",
        "When a test apple reaches this leaf, its tree sends one keep vote to the forest."
      ],
      "note": "The first two frames show training rows inside one leaf. The third shows that tree’s single prediction vote."
    },
    "after": "The tree casts one keep vote. If two other trees vote reject, the forest rejects the apple 2–1. Repetition changes the evidence a tree learns from. Every tree still has one vote at prediction time."
  },
  {
    "id": "xgboost",
    "at": "step-5",
    "heading": "Can a tree split two identical delays?",
    "text": "Sort the bridge delays into 2, 4, 4 and 7 minutes. Send every value at or below a cutoff to the left. A cutoff of 3 sends just one trip left. Now advance the scan by one row. Can any cutoff send only the first 4 left?\nThose two orders have separate errors but identical readings. Add both contributions to the running totals before scoring the next boundary, between 4 and 7.",
    "figure": {
      "kind": "tokens",
      "label": "Move the sorted cutoff",
      "names": [
        "2 min",
        "4 min A",
        "4 min B",
        "7 min"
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
          3,
          4,
          0
        ],
        [
          2,
          2,
          2,
          0
        ]
      ],
      "captions": [
        "A cutoff after 2 sends just that first row left.",
        "Trying to divide the two 4-minute rows is invalid. The split rule cannot distinguish equal values.",
        "After both 4-minute readings, the left side contains three rows, with 7 on the right."
      ],
      "note": "Letters A and B label different orders within one tied feature value. Checked boxes go to the left branch."
    },
    "after": "Insert a third four-minute order. It changes the totals used to score a split and leaves the same two boundaries. Grouping ties keeps the search faithful to the rule a new delivery will encounter."
  },
  {
    "id": "dqn",
    "at": "step-2",
    "heading": "When does the robot get to change its mind?",
    "text": "At frame 1 the robot chooses right. Watch frames 2 through 4. The corridor keeps moving while the emulator repeats the same command. Frame 5 is the next chance to choose left. Most Atari games in the paper used this four-frame decision interval, called **frame skipping**.\nNow look at the pictures the agent receives at a decision. Stacking recent processed observations helps it infer motion, such as which way an object travels.",
    "figure": {
      "kind": "tokens",
      "label": "Step the game clock",
      "names": [
        "Frame 1",
        "Frame 2",
        "Frame 3",
        "Frame 4",
        "Frame 5",
        "Frame 6"
      ],
      "frames": [
        [
          4,
          0,
          0,
          0,
          0,
          0
        ],
        [
          4,
          2,
          2,
          2,
          0,
          0
        ],
        [
          4,
          2,
          2,
          2,
          4,
          2
        ]
      ],
      "captions": [
        "At frame one, the agent chooses right.",
        "The emulator advances for three more frames while the agent holds right.",
        "At frame five the agent chooses left. Frame six repeats left."
      ],
      "note": "A dot marks a new choice, a check marks a repeated move and a plain chip marks a future frame."
    },
    "after": "A warning that flashes between observations can escape the sampled history. Read the command row to find when the agent acts. Read the stack to find what history informed that action."
  },
  {
    "id": "a3c",
    "at": "step-3",
    "heading": "Why penalize a successful delivery?",
    "text": "The robot gets home with a return of 3. At the fork, the critic had predicted a return of 2. Treat that prediction as the **baseline**. The actor uses the surprise, 3 − 2 = +1, to favor the turn it took. That difference is the sample’s **advantage**.\nReplay the trip without changing the delivery. Set the prediction to 3 and the advantage vanishes. Raise it to 4 and the same trip falls one point short. Which way should the actor adjust the chance of taking this turn?",
    "figure": {
      "kind": "trace",
      "label": "Change the critic expectation",
      "names": [
        "Trip return",
        "Critic guess",
        "Advantage"
      ],
      "frames": [
        [
          3,
          2,
          1
        ],
        [
          3,
          3,
          0
        ],
        [
          3,
          4,
          -1
        ]
      ],
      "captions": [
        "The same trip exceeds a baseline of 2 by one point.",
        "Return matches the critic's prediction. The advantage is zero.",
        "The trip earns 3 and falls one point short of the estimate of 4."
      ],
      "note": "Toy returns in points. A negative advantage falls below zero."
    },
    "after": "One disappointing trip could mean a slow route, bad luck or an optimistic critic. Other trips and the entropy term can still change the policy when this trip contributes zero advantage."
  },
  {
    "id": "ppo",
    "at": "step-3",
    "heading": "How far does a four-point increase move the policy?",
    "text": "On three trips the cart nudged right. Imagine each nudge had positive advantage. The proposed policy raises the probability of that action by four percentage points in every case. Which trip will hit the clipping threshold first?\nRead each pair as new probability divided by old. A move from 4% to 8% doubles the chance. From 20% to 24% the ratio is 1.20. From 40% to 44% it’s only 1.10.",
    "figure": {
      "kind": "bars",
      "label": "Keep the increase at four points",
      "names": [
        "Old chance",
        "New chance"
      ],
      "frames": [
        [
          4,
          8
        ],
        [
          20,
          24
        ],
        [
          40,
          44
        ]
      ],
      "captions": [
        "A formerly rare turn doubles in probability. Its ratio is 2.",
        "Twenty becomes twenty-four. Its ratio is 1.20, right at the example's upper edge.",
        "Forty becomes forty-four. Its ratio is 1.10, inside the example's clipped interval."
      ],
      "note": "Toy probabilities in percent for the same recorded action at a given state."
    },
    "after": "With a clip setting of 0.2, the first ratio passes the upper edge, the second lands on it and the third stays inside. Above that edge this favorable sample earns no extra credit. Other samples can still move the shared parameters and push the actual probability farther."
  },
  {
    "id": "alphago",
    "at": "step-4",
    "heading": "Which player owns the plus sign?",
    "text": "Black plays a move. It’s White’s turn at the new position. The value network gives White +0.6, so write −0.6 in Black’s column. The rollout ends in a Black win, worth +1 in that same column.\nGive these estimates equal weight. Black’s score is (−0.6 + 1) ÷ 2 = +0.2. If you got +0.8, check whose sign you used for the leaf.",
    "figure": {
      "kind": "trace",
      "label": "Align both estimates to Black",
      "names": [
        "Leaf value",
        "Black value",
        "Black finish",
        "Black mix"
      ],
      "frames": [
        [
          0.6,
          null,
          null,
          null
        ],
        [
          0.6,
          -0.6,
          null,
          null
        ],
        [
          0.6,
          -0.6,
          1,
          0.2
        ]
      ],
      "captions": [
        "White is to play at the leaf, so the positive network value favors White.",
        "Express the network estimate in Black's units before adding the rollout.",
        "The rollout favors Black. Its score and Black's network value average to +0.2."
      ],
      "note": "Invented values on the −1 to +1 scale. Only the first position on the trace uses White's view."
    },
    "after": "Carry the result to an earlier edge chosen by White and flip the sign to −0.2. Naming the player at each edge keeps a promising position for the opponent from counting as a gain for you."
  },
  {
    "id": "dreamer",
    "at": "step-3",
    "heading": "Can the average push hit a tray that every push misses?",
    "text": "The narrow tray sits 8 cm away. Imagine a cup that slides 6 cm half the time and 10 cm otherwise. Both landings miss. Average the distances first and you get 8 cm, a landing that never happens.\nDreamer samples a **latent state**, its internal description of a possible next scene, and predicts reward from that state. The drawing makes these invented outcomes visible as distances. Score the two landings before averaging their rewards.",
    "figure": {
      "kind": "bars",
      "label": "Compare possible landings",
      "names": [
        "Short slide",
        "Long slide",
        "Mean landing"
      ],
      "frames": [
        [
          6,
          0,
          0
        ],
        [
          6,
          10,
          0
        ],
        [
          6,
          10,
          8
        ]
      ],
      "captions": [
        "One imagined outcome falls short of the tray.",
        "A second equally likely landing slides beyond the tray.",
        "The mean is at the tray even though neither possible slide lands there."
      ],
      "note": "Toy distances in centimeters. A zero bar means this quantity has yet to be revealed. The tray is centered at 8 cm."
    },
    "after": "Both earn a miss. A reward assigned to the mean position would have favored this push. One sample can also miss a possibility. What the actor learns from imagined returns depends on the outcomes its model can represent."
  },
  {
    "id": "matching",
    "at": "step-2",
    "heading": "Will doubling a reference make it a better match?",
    "text": "Use [1, 0] for the museum photo and [3, 4] for the Reed reference. Their dot product is 3 and their lengths are 1 and 5. **Cosine similarity** divides 3 by 1 × 5, giving 0.60.\nStretch Reed to [6, 8]. Its dot product doubles to 6 and its length doubles to 10. Now exchange the entries. What happens when the length stays 10 but the direction changes?",
    "figure": {
      "kind": "bars",
      "label": "Change the reference embedding",
      "names": [
        "Dot product",
        "Ref length"
      ],
      "frames": [
        [
          3,
          5
        ],
        [
          6,
          10
        ],
        [
          8,
          10
        ]
      ],
      "captions": [
        "The first reference gives a dot product of 3 and a length of 5.",
        "Doubling the vector doubles both parts of the ratio. Similarity remains 0.60.",
        "Turning the vector toward the query brings similarity to 0.80."
      ],
      "note": "Toy embedding components. The query length stays 1 in every frame."
    },
    "after": "The stretched reference still earns 0.60. The rotated [8, 6] earns 0.80. Two references pointing the same way tie on this measure, even if one is four times longer. Direction helps determine their eventual voting weights."
  },
  {
    "id": "proto",
    "at": "step-2",
    "heading": "Where did the shell at position 4 go?",
    "text": "Plot the fan shells at 0, 2 and 4. Replace the three points by their mean, 2. Move the outside examples inward to 1 and 3, then put all three at 2. The **prototype** never moves.\nPlace a mystery fan at 4. The fan center is two units away and the spiral center at 5 is just one away.",
    "figure": {
      "kind": "bars",
      "label": "Change the fan class spread",
      "names": [
        "Fan 1",
        "Fan 2",
        "Fan 3",
        "Fan center"
      ],
      "frames": [
        [
          0,
          2,
          4,
          2
        ],
        [
          1,
          2,
          3,
          2
        ],
        [
          2,
          2,
          2,
          2
        ]
      ],
      "captions": [
        "Three fan points span 0 to 4. Their average is 2.",
        "Bring the two outer shells inward. The average remains 2.",
        "Even if every fan example sits on the same spot, the rule receives the same center."
      ],
      "note": "Toy positions on one feature axis. The query stays at 4 and the spiral center stays at 5."
    },
    "after": "Spiral wins every time, even when the first set contained an exact fan match. Training can bring related images together, but replacing several clusters with one center can erase their spread."
  },
  {
    "id": "maml",
    "at": "step-3",
    "heading": "Can fitting the tide reading perfectly hurt the next prediction?",
    "text": "A harbor model predicts a 3 m peak. A passing wave pushes the only support reading to 7 m. Close one quarter of the gap and the prediction becomes 4 m. Close the whole gap and it becomes 7 m. Their squared errors on that observation are 9 and 0.\nNow reveal a fresh reading at the same tide phase. It’s 4 m. Which update wins on this query?",
    "figure": {
      "kind": "bars",
      "label": "Fit the noisy tide reading",
      "names": [
        "Peak guess",
        "Support loss",
        "Query loss"
      ],
      "frames": [
        [
          4,
          9,
          0
        ],
        [
          5,
          4,
          1
        ],
        [
          7,
          0,
          9
        ]
      ],
      "captions": [
        "A quarter correction reaches 4. The large support error coexists with zero query error.",
        "A half correction reduces support error to 4 but increases query error to 1.",
        "A full correction fits the support example exactly. Its query error rises to 9."
      ],
      "note": "Invented peak readings in meters and squared errors in square meters, shown side by side."
    },
    "after": "The errors swap to 0 and 9. This example varies the update size to show why fresh evidence matters. MAML judges a shared starting point by the loss after adapting on separate support examples. A new harbor’s query answers stay hidden during adaptation."
  },
  {
    "id": "l2l",
    "at": "step-3",
    "heading": "When does a run start over?",
    "text": "Try a rule that takes a small step on the first gradient of −2 and a larger one if the sign repeats. Give it two such gradients on the first picture. Then load a second picture whose first gradient is also −2. How large should that first move be?\nThe recurrent network’s trained parameters store its **update rule**. A separate memory records the current run. Clear that memory for the new picture and the rule takes a small step. Carry the memory over and it will act as if it has already seen several gradients on this picture.",
    "figure": {
      "kind": "grid",
      "label": "Start a fresh optimization run",
      "names": [
        "Picture",
        "Sign count",
        "Step"
      ],
      "frames": [
        [
          [
            null,
            null,
            null
          ],
          [
            1,
            1,
            1
          ]
        ],
        [
          [
            1,
            1,
            1
          ],
          [
            1,
            2,
            3
          ]
        ],
        [
          [
            1,
            2,
            3
          ],
          [
            2,
            1,
            1
          ]
        ]
      ],
      "captions": [
        "The first negative gradient produces a small step on the first picture.",
        "A second negative gradient in the same run produces a larger step.",
        "The next picture starts a fresh run. Its first gradient again gets a small step."
      ],
      "note": "An invented rule. The table labels the picture, counts same-sign observations and reports step size in toy units.",
      "rows": [
        "Earlier",
        "Now"
      ]
    },
    "after": "To keep improving the old picture, keep its current pixels and memory. To start a new one, reuse the trained rule and let the new gradients supply its history."
  },
  {
    "id": "meta-lstm",
    "at": "step-3",
    "heading": "Why did a weight move at zero gradient?",
    "text": "A leaf cue starts at 0.8. Its gradient on the support photo is zero, so ordinary gradient descent leaves it at 0.8 for any step size. The adapted LSTM can still shrink the weight. Its retention gate decides how much of the old value survives.\nStart at full retention, then keep just three quarters. The weight falls to 0.6. Now set the gradient to −0.6 and its gate to one half. Subtracting half that gradient adds 0.3, so the new value is 0.9.",
    "figure": {
      "kind": "bars",
      "label": "Isolate the retention gate",
      "names": [
        "Retained",
        "Correction",
        "New weight"
      ],
      "frames": [
        [
          0.8,
          0,
          0.8
        ],
        [
          0.6,
          0,
          0.6
        ],
        [
          0.6,
          0.3,
          0.9
        ]
      ],
      "captions": [
        "Full retention and zero gradient keep the old weight.",
        "The gradient is still zero. Retaining three quarters shrinks 0.8 to 0.6.",
        "A negative gradient adds 0.3, on top of the retained 0.6."
      ],
      "note": "Toy gate settings. Full retention is shown as a limiting case."
    },
    "after": "Trace a smaller weight back through both gates. It could come from reduced retention or from the gradient correction. The two multipliers needn’t add to one."
  },
  {
    "id": "patchy-san",
    "at": "step-3",
    "heading": "Is the last device missing or switched off?",
    "text": "A patch has three positions. The switch and its neighbor each read 1. PATCHY-SAN fills the empty position with a dummy node whose features are zero. Connect a real device with a reading of zero. What changes in the feature row [1, 1, 0]?\nApply weights 2, 1 and −1. In both cases the filter gets 2 × 1 + 1 × 1 − 1 × 0 = 3. Turn on the last device and the score drops to 2. The wire changed the graph before the reading changed the score.",
    "figure": {
      "kind": "grid",
      "label": "Fill the last patch slot",
      "names": [
        "Center",
        "Slot 2",
        "Slot 3",
        "Score"
      ],
      "frames": [
        [
          [
            1,
            1,
            0,
            3
          ],
          [
            1,
            1,
            0,
            null
          ]
        ],
        [
          [
            1,
            1,
            0,
            3
          ],
          [
            1,
            1,
            1,
            null
          ]
        ],
        [
          [
            1,
            1,
            1,
            2
          ],
          [
            1,
            1,
            1,
            null
          ]
        ]
      ],
      "captions": [
        "The last slot is padding. The zero there contributes nothing.",
        "A real device takes the last slot. Its zero gives the same score as padding.",
        "The device reports a one. The last filter weight now lowers the score by one."
      ],
      "note": "Toy features and filter. The second row describes occupancy and is hidden from this filter.",
      "rows": [
        "Features",
        "Real node"
      ]
    },
    "after": "If a quiet device matters, add a feature that marks which positions hold real nodes. The filter needs a visible difference in its inputs to distinguish these cases."
  },
  {
    "id": "gcn",
    "at": "step-3",
    "heading": "Can three messages of 1 add up to more than 1?",
    "text": "Give Sensors, Roots and Lenses degree 3 including self-links. Each sends 1 to Sensors with multiplier 1 ÷ √(3 × 3). The sum is 1.\nAdd a link elsewhere to Roots. Its multiplier becomes 1 ÷ √12 ≈ 0.289 and the sum drops to about 0.955. Now remove one of Lenses’ other links, raising its contribution to 1 ÷ √6 ≈ 0.408.",
    "figure": {
      "kind": "bars",
      "label": "Change degrees beyond Sensors",
      "names": [
        "Sensors",
        "Roots",
        "Lenses"
      ],
      "frames": [
        [
          0.333,
          0.333,
          0.333
        ],
        [
          0.333,
          0.289,
          0.333
        ],
        [
          0.333,
          0.289,
          0.408
        ]
      ],
      "captions": [
        "With all three degrees equal, three one-third contributions add to one.",
        "Roots gains a link elsewhere. Its smaller multiplier lowers the total.",
        "Lenses loses a link elsewhere. Its larger multiplier pushes the total above one."
      ],
      "note": "Rounded contributions for one toy feature held at 1. Sensors counts its self-loop among its three links."
    },
    "after": "The sum reaches about 1.030. All three inputs stayed 1. The learned transformation receives a **degree-scaled sum** whose weights depend on both ends of each edge and can add to more or less than one."
  },
  {
    "id": "sage",
    "at": "step-3",
    "heading": "Why can the same post get a different tag?",
    "text": "Two linked posts mention running. “Wet roots” doesn’t. Draw two distinct neighbors uniformly from these three. Two possible pairs include Wet roots and average 0.50. The remaining pair averages 1.\nPredict running above 0.60. Only one pair passes. Now take all three neighbors and apply the same cutoff to their mean of two thirds.",
    "figure": {
      "kind": "tokens",
      "label": "Choose a two-post sample",
      "names": [
        "Run post A",
        "Run post B",
        "Wet roots"
      ],
      "frames": [
        [
          2,
          0,
          2
        ],
        [
          0,
          2,
          2
        ],
        [
          2,
          2,
          0
        ]
      ],
      "captions": [
        "The first running thread and Wet roots give mean 0.50.",
        "The other running thread and Wet roots also give mean 0.50.",
        "The two running threads give mean 1.00 and pass the toy decision rule."
      ],
      "note": "Checks mark sampled posts. This example draws two distinct threads uniformly from three and uses an invented threshold."
    },
    "after": "The full neighborhood passes. The sampled means also average two thirds, but thresholding them individually yielded only one yes in three. GraphSAGE combines sampled features with the post itself. Reading more neighbors can stabilize the estimate at extra cost."
  },
  {
    "id": "gat",
    "at": "step-3",
    "heading": "Should an absent link get a score of zero?",
    "text": "Central can hear North, West and itself. Each raw score is zero. Exponentiation turns each into 1, giving a **softmax denominator** of 3. An unlinked East contributes nothing to this calculation.\nAccidentally include East at score zero and each share falls to a quarter. Now add a real edge to East with score ln(3). Its weight before normalization is 3.",
    "figure": {
      "kind": "shares",
      "label": "Decide who enters softmax",
      "names": [
        "North",
        "West",
        "Central",
        "East"
      ],
      "frames": [
        [
          1,
          1,
          1,
          0
        ],
        [
          1,
          1,
          1,
          1
        ],
        [
          1,
          1,
          1,
          3
        ]
      ],
      "captions": [
        "East has no edge, so each eligible report gets a third.",
        "A mistaken zero raw score for unlinked East would give it a quarter.",
        "If East actually joins the neighborhood with exponential score 3, it takes half."
      ],
      "note": "Toy exponentials before dividing by their sum. A zero share represents an omitted station. The middle frame shows a mistake."
    },
    "after": "Divide by 6. East gets half and each original station gets one sixth. A report from an unlinked station could arrive through another layer, but each update normalizes only over its own eligible links."
  },
  {
    "id": "gin",
    "at": "step-3",
    "heading": "Which end of the edge is the center?",
    "text": "Put A at the center and B next door. Their type vectors add to [1, 0] + [0, 1] = [1, 1]. Swap the two devices. At ε = 0 the sum stays the same, so the next layer receives identical counts for two different centers.\nSet ε to 1. The center now contributes twice. With A in the middle the input becomes [2, 1]. Predict the other input before swapping back. B gets the extra vote, giving [1, 2]. A learned function can now assign the two cases different outputs.",
    "figure": {
      "kind": "grid",
      "label": "Swap the hub and neighbor roles",
      "names": [
        "A slot",
        "B slot"
      ],
      "frames": [
        [
          [
            1,
            1
          ],
          [
            null,
            null
          ]
        ],
        [
          [
            1,
            1
          ],
          [
            1,
            1
          ]
        ],
        [
          [
            2,
            1
          ],
          [
            1,
            2
          ]
        ]
      ],
      "captions": [
        "The A hub and B neighbor give one count in each slot.",
        "Swap the jobs. At epsilon zero, the summary still says one of each type.",
        "Double the hub contribution and the two cases produce different summaries."
      ],
      "note": "Toy inputs to the learned transformation. The first two frames use epsilon 0 and the third uses epsilon 1.",
      "rows": [
        "A hub",
        "B hub"
      ]
    },
    "after": "This example isolates one ambiguity. Doubling the center’s weight needn’t resolve every collision. The paper also tests a fixed ε of zero, which can still work well on benchmark graphs."
  }
]
