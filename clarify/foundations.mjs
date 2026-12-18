export default [
  {
    "id": "shannon",
    "at": "step-2",
    "heading": "Why can’t every forecast have a one-bit code?",
    "text": "Imagine writing down all eight strings of length three, from 000 through 111. Assign “clear” the one-bit word 0. Four of those strings now start with a complete report, so none of them can be assigned as a whole new word. The receiver would have already announced clear when it reached that first zero.\n\nNow assign cloudy the word 10. That reserves 100 and 101. Rain and snow can take the only two slots left, 110 and 111. The bars count how many of the eight endings each assigned word reserves.\n\nTry shortening snow to 1 while leaving the other words alone. What would the receiver do after the first bit of 110? Then swap the old clear and snow codes. The space budget can work again, even though the rare and common reports would have traded places.",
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
    "after": "A shorter codeword reduces the bits needed for that report by taking up more of the available prefix space. If you redesign the code for different report frequencies, check that every word can still be read unambiguously."
  },
  {
    "id": "dartmouth",
    "at": "step-2",
    "heading": "Can the helper run a language rule backward?",
    "text": "Suppose the library states that every ordinary book it owns can be loaned. The helper sees a book in that eligible collection and can infer “loan item.” In this direction, the rule gives it a new fact to work with. The machine can answer a request for a loan item even if the request never says “book.”\n\nNow try the opposite direction. The helper is told only that there is a loan item on the desk. That fact leaves both a book and a map in play. A map provides a simple counterexample to “every loan item is a book.” To identify the object, the helper needs another fact, such as seeing printed pages bound together.\n\nMove through the three cases. Predict what the assistant can say about a new object marked lendable before checking its type.",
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
    "after": "A usable word needs rules precise enough to say which inferences are licensed. In a library with reference-only books, the original rule itself needs to specify which collection it covers."
  },
  {
    "id": "perceptron",
    "at": "step-2",
    "heading": "How can a lit sensor make a unit less active?",
    "text": "Imagine a third sensor next to the two that normally light the first association unit. The first two send excitatory signals, meaning that each adds one to that unit’s input. The third sends an inhibitory signal, which subtracts one when its sensor is on. All three sensors can still report just zero or one. The sign of the effect comes from the connection.\n\nKeep the toy threshold at two. With one excitatory light on, the unit receives one and stays quiet. Switch on the second excitatory light and the sum reaches two, so the unit fires. When both of those lights stay on and the inhibitory light joins them, the net input falls back to one.\n\nPredict whether switching off the inhibitory light alone will restore the response.",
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
    "after": "The circuit can favor a specific pattern of lit and unlit sensors. Counting how many flash points are bright would miss that difference."
  },
  {
    "id": "backprop",
    "at": "step-3",
    "heading": "What makes the gradient point the other way?",
    "text": "Hold the toy network’s guess at 0.50. The output sees the same value in both trials. Try changing which label the answer key supplies. If it wants 1, the prediction is 0.50 too low. A small increase in the guess closes that gap. If it wants 0, the prediction is 0.50 too high, and the same increase makes the gap worse.\n\nFor half-squared error, the slope with respect to the guess is the guess minus the label. With a target of 1 it is −0.50. With a target of 0 it is +0.50. At the starting settings in the mirror-light example, the later factors together multiply that slope by 0.125. The slope at the weight inherits its sign.\n\nImagine changing only the rightmost light so the answer key changes. In this teaching comparison the guess and its local factors are held fixed to show exactly which part of the backward calculation changes.",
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
    "after": "The starting errors have equal size for labels one and zero. Their opposite signs explain how two training patterns can call for opposite weight changes even when their squared losses are equal."
  },
  {
    "id": "lottery",
    "at": "step-2",
    "heading": "Does a large weight always do more work?",
    "text": "Imagine a digit reader with two simple paths. On path A, multiply the positive input 1 by 0.2, then multiply that output by 5. Path B starts with a weight of 0.4 and ends with 2.5. Each path contributes 1 to the final score. The small first weight on A is followed by a large second one.\n\nNow multiply the first weight on A by three and divide its second weight by three. Its overall effect is unchanged, but its first weight has grown from 0.2 to 0.6. Before that rescaling, a cut of the smallest weight would remove the first connection on A. After it, the same rule would remove the first connection on B.\n\nCompare the weights and the path scores at each stage. When a path is broken, its contribution becomes zero.",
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
    "after": "The paper uses weight magnitude as a practical way to search for a mask. Its success is tested by retraining the survivors. A large number alone cannot establish how much signal a connection contributes."
  },
  {
    "id": "esl",
    "at": "step-1",
    "heading": "What if the shop rents every bike it has?",
    "text": "Suppose a Saturday row records 18 bikes rented. If the shop had 25 bikes ready, seven were still available at closing time and we observed demand of 18 in this simple example. If the shop had only 18, the same rental count could hide customers who arrived after the last bicycle left.\n\nIn the illustration, keep the stock at 18 and turn up the number of people wanting a bike. Once demand reaches 18, the recorded rental count stops rising. By the final setting, 23 people want a bike, but the row still says 18. The shop has observed a lower bound on demand. Data with this kind of limit are called **censored**.\n\nWhat should the owner write down on a sold-out day if the real task is to predict demand for a larger shop?",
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
    "after": "Record inventory and, if possible, unfilled requests alongside rentals. With only the rental records, a model may learn the old inventory cap and underestimate how many bikes customers would rent with more stock."
  },
  {
    "id": "svm",
    "at": "step-1",
    "heading": "Which ruler measures the gap?",
    "text": "Add a color difference to the two closest grains in the tray. In an invented plot, the healthy grain is at weight 4 and color 2. The damaged grain is at weight 6 and color 6. A vertical separator halfway between them has a nearest distance of 1 on the weight ruler. A horizontal separator halfway up has a distance of 2 on the color ruler.\n\nNow report color with a number four times smaller, without changing the grains. The color values are 0.5 and 1.5. Both lines can still separate the classes. The horizontal candidate’s measured margin falls from 2 to 0.5, so the vertical candidate now has a wider margin in the plotted coordinates.\n\nBefore switching the bars, predict whether changing the weight unit too could move the comparison in the opposite direction.",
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
    "after": "An SVM uses distances in the feature coordinates it receives. Putting weight and color on comparable scales before fitting helps keep a change of measurement units from making the choice for you."
  },
  {
    "id": "forest",
    "at": "step-2",
    "heading": "Does a repeated apple get repeated votes?",
    "text": "Look at a leaf that receives three different training apples from a larger basket. One is marked keep and two are marked reject. If each appears once, reject wins that leaf by two to one. Now let a new tree’s bootstrap draw put three copies of the keep apple in the leaf, with one copy of each reject apple. During training, all five rows count. This time the leaf learns to predict keep by three to two.\n\nWhen a new apple drops into that leaf, the tree has one answer ready. It sends one keep vote to the forest. The repeated keep apple influenced what this tree came to say, but it cannot send three votes on behalf of the tree.\n\nPredict what happens if two other trees say reject. The larger training count in this tree still leaves it outvoted by the two different trees.",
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
    "after": "Sampling with replacement changes the training evidence separately for each tree. Final voting gives every classification tree one vote, even when one of its leaves was trained on more rows than another."
  },
  {
    "id": "xgboost",
    "at": "step-5",
    "heading": "Where can a sorted search put a split?",
    "text": "Suppose four deliveries have a recorded bridge delay of 2, 4, 4 or 7 minutes, available in their feature column. We want a split whose left branch takes readings less than or equal to a cutoff. Reading the sorted column makes the first sensible split easy to see. Put the cutoff between 2 and 4 and only the 2-minute trip goes left.\n\nNow advance past the first 4. The second 4 is a different order with its own prediction error, but this feature gives both orders the same value. A cutoff alone cannot send them to different branches. Add both orders’ contributions to the left total before scoring the next split, which puts the cutoff between 4 and 7.\n\nPredict what happens if one more order also measures 4 minutes. There is another contribution to the split calculation, and still only the two candidate boundaries.",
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
    "after": "Sorted search reuses running sums of the rows’ learning signals. Grouping tied values before scoring keeps the proposed training split consistent with what the tree could do for a new order."
  },
  {
    "id": "dqn",
    "at": "step-2",
    "heading": "Four pictures and one decision use different clocks",
    "text": "Imagine the robot has just chosen to move right. If the game redraws the corridor four times while the move is being carried out, the picture can change four times without the robot choosing again. DQN used **frame skipping** in its Atari experiments. In most games the agent chose a move every fourth emulator frame and repeated the chosen move in between. The emulator continued to advance.\n\nSlide through a toy timeline. At frame one, the agent chooses to move right. Frames two, three and four still use right. At frame five a new decision can change the move to left. The stacks in the previous picture serve another job. At a decision, the network receives several recent preprocessed observations so it can spot changes between them, such as the direction an object is traveling.",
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
    "after": "If a warning flashes during a skipped frame, it can go unseen in that sampled input. Ask two separate questions when reading a timeline. When does the agent get to act again, and what history can it use at that decision?"
  },
  {
    "id": "a3c",
    "at": "step-3",
    "heading": "A good delivery can get a negative update",
    "text": "Suppose the warehouse robot brings a package home and its return for that trip is 3. The actor asks whether the chosen turn did better than expected at the fork. The critic supplies the expectation using the state before the turn. That estimate is a **baseline**. Subtract it from the return to find the **advantage**, the quantity that gives the actor's update its direction for this sample.\n\nKeep the trip fixed and move the critic's estimate. With a baseline of 2, the advantage is 3 − 2 = +1. The update favors the chosen turn. With a baseline of 3, this sample supplies zero advantage. With a baseline of 4, the advantage is −1. The delivery still earned the same return, but the chosen turn came in below what the critic expected at the fork.",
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
    "after": "A single negative advantage can reflect a slow route, an unlucky trip or an overly optimistic critic. The robot uses many attempts. The entropy term and other samples can still move the policy even when this sample has zero advantage."
  },
  {
    "id": "ppo",
    "at": "step-3",
    "heading": "The same four points can be a very different ratio",
    "text": "The cart used to choose the recorded right nudge 40 times per 100 equally situated decisions. The proposed policy would choose it 44 times. The increase is four **percentage points**. PPO divides the new probability by the old probability to ask a different question. How many times as likely is this recorded action under the proposal? Here 44 ÷ 40 is 1.10, or one tenth more likely.\n\nMove the slider and keep the absolute increase at four points. A rise from 4 to 8 doubles the chance of a formerly rare turn, so the ratio is 2. A rise from 20 to 24 multiplies the chance by 1.20. The same four points added to 40 gives 1.10. Imagine that all three recorded turns have positive estimated advantage. With a clipping setting of 0.2, the first increase reaches well past the favorable contribution allowed by the clipped objective. The final increase stays inside it.",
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
    "after": "Think of the denominator as the scale of the change. Clipping adjusts what the training objective rewards for a sampled action. An actual policy update can still end up outside this interval, since its parameters affect many actions and states together."
  },
  {
    "id": "alphago",
    "at": "step-4",
    "heading": "Whose chances does the plus sign describe?",
    "text": "Black tries a move in the search tree. The position reached after the move now belongs to White to play. Suppose the value network gives +0.6 from White's point of view. From Black's point of view the same estimate is −0.6. The position and assessment stay the same while the point of view changes. To update Black's move, we need Black's score.\n\nThe simulated finish also needs a named player. Suppose the rollout finishes with a Black win. From Black's view that outcome is +1. With equal weights in this toy example, the estimate for the move made by Black is (−0.6 + 1) ÷ 2 = +0.2. If you average the leaf's +0.6 with Black's +1, you get +0.8 by accidentally adding two different players' prospects.",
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
    "after": "At an earlier edge where White chose the move, a +0.2 score for Black becomes −0.2 for White. Keeping the sign's owner explicit prevents the search from treating an opponent's promising position as its own."
  },
  {
    "id": "dreamer",
    "at": "step-3",
    "heading": "An average landing can describe a landing that never happens",
    "text": "The robot imagines a push toward a narrow tray centered 8 cm away. In a toy outcome distribution, the cup slides 6 cm half the time and 10 cm the other half. Both pushes miss the tray. The average stopping position is 8 cm, right on target, but no sampled outcome lands there. This is why the learning procedure predicts reward from individual imagined outcomes before combining information across trajectories.\n\nDreamer's learned model samples possible next latent states. A **latent state** is the model's internal description of the scene. It uses that description to predict reward. The diagram shows imagined distances as if we could read them directly from a latent state. Slide to include the second outcome and then the average. A reward model that scores only the average position would favor this push even though every possible landing in the example misses.",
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
    "after": "One sample can miss an important possibility too. Across imagined trajectories the actor learns from the returns produced by the sampled outcomes. Its estimate is only as useful as the model's representation of possible consequences."
  },
  {
    "id": "matching",
    "at": "step-2",
    "heading": "Cosine can stay the same when an embedding grows",
    "text": "Suppose the museum's query photo becomes the two-number embedding [1, 0]. Its first Reed reference becomes [3, 4]. The dot product with the query is 3, since the second component of the query is zero. The reference vector has length 5, and the query has length 1. **Cosine similarity** divides the dot product by the product of those lengths. The score is 3 ÷ 5 = 0.60.\n\nNow double both reference components. The new reference [6, 8] points in the same direction. The dot product grows to 6 and the length grows to 10. The score stays 0.60. Change the reference to [8, 6] and the vector still has length 10, but it points closer to [1, 0]. Now the score is 0.80. The direction in embedding space helps determine which labeled references get the weight in the next section.",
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
    "after": "If a second support image produces an embedding four times as long in exactly the same direction, the cosine comparison will tie. A larger vector norm on its own gives the matching rule no reason to favor that image."
  },
  {
    "id": "proto",
    "at": "step-2",
    "heading": "The prototype can hide how spread out a class is",
    "text": "Take three labeled fan shells with positions 0, 2 and 4. The mean is 2. A second set of fan shells lands at 1, 2 and 3, and its mean is also 2. The examples are closer together in the second set. A **prototype** stores their mean position, so that change in spread is invisible to the next step of the classifier.\n\nSuppose a query fan lands at 4, and the spiral class center stays fixed at 5. The query is two units from the fan prototype and just one unit from the spiral prototype. The distance rule chooses spiral in both cases. In the first set of examples, a fan shell sat at the exact query position. Even that match has no special vote once the method replaces the support set with its mean. Collapse all three fan points to 2 and the prediction still stays the same.",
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
    "after": "During training the learned encoder can make same-class photographs easier to summarize with one center. If a category still forms several isolated groups, a central point can discard a clue that would help identify a fresh member."
  },
  {
    "id": "maml",
    "at": "step-3",
    "heading": "A perfect fit on the practice reading can fail the next reading",
    "text": "At a toy harbor the tide's usual peak is 4 meters. You arrive with a model that predicts 3 meters. A single support reading of 7 meters was distorted by a wave, but your model has no way to know that from the one reading. Contrast an update that closes one quarter of the gap with one that moves all the way to the observed 7.\n\nOne quarter of the gap is 1 meter, giving a new guess of 4. Its **squared error** on the support reading is (7 − 4)² = 9. A full correction to 7 drives that support error to zero. Now ask both adjusted models to predict a fresh query reading at the same peak phase of the tide. Suppose this reading is 4 meters. The cautious adjustment has zero error on the fresh reading. The full adjustment is off by 3 meters and has squared error 9.",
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
    "after": "MAML uses losses after adaptation on separate examples to judge the shared start during training. This toy changes the size of the inner update to expose the reason for that check. On a new harbor, query answers stay hidden when adapting."
  },
  {
    "id": "l2l",
    "at": "step-3",
    "heading": "What a new problem keeps from the last one",
    "text": "The learned optimizer has two kinds of state to keep straight. The parameters of its recurrent network specify the **update rule**, a recipe learned across practice problems. Its private memory records what has happened during the current optimization run. For a new picture, start a fresh memory. The trained recipe still knows how to react when a sequence of gradients suggests a pattern, even before it has seen that pattern on the new picture.\n\nImagine a toy rule that takes a small step when it first sees a gradient of −2 and a bigger step after seeing that sign twice in a row. Finish on the first picture after two such gradients. When the second picture's first gradient also reads −2, the new run takes the small step. Keeping the old run's memory would incorrectly tell this toy rule that the second picture had already produced a string of matching gradients.",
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
    "after": "Continuing to optimize the first picture would keep its memory and its current pixels. Starting another picture keeps the trained rule, which can build a history from that new picture's gradients."
  },
  {
    "id": "meta-lstm",
    "at": "step-3",
    "heading": "A flat loss can still leave a smaller weight",
    "text": "Imagine the leaf classifier has weight 0.8 for a cue. The support photo gives that coordinate a gradient of zero. Ordinary gradient descent would keep the old value, because multiplying zero by any step size still gives zero. The adapted LSTM in this paper also multiplies the old weight by its own retention gate. A lower retention setting can shrink that weight even if the support photo supplies no gradient correction.\n\nIn the diagram, full retention keeps all 0.8 when the gradient is zero. Keep just three quarters and the retained amount becomes 0.6. Now let the support gradient become −0.6 and the gradient gate become one half. The correction adds +0.3 to the retained 0.6, producing 0.9. These two multipliers do separate jobs. Their values need not sum to one for the arithmetic to work.",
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
    "after": "Watch for a smaller weight after the update. It could mean that the gradient asked the learner to reduce the weight. It could also come from the rule shedding part of that earlier weight before any correction arrived."
  },
  {
    "id": "patchy-san",
    "at": "step-3",
    "heading": "An empty slot and a zero reading can look alike",
    "text": "Our patch around a switch has three places. The switch carries a signal of 1, and its one neighbor also carries 1. The third place is empty. PATCHY-SAN can fill a short patch with a dummy node whose features are zero. A filter that reads this particular feature sees [1, 1, 0]. Now add a real second neighbor which happens to have feature value zero. The patch stays [1, 1, 0] even though the cable map gained a device.\n\nUse a toy filter with weights 2, 1 and −1 for the three places. Its score is 2 × 1 + 1 × 1 − 1 × 0 = 3 whether the last place holds a dummy or a real zero. Turn the real neighbor's feature on and the score falls to 2. The filter can respond when the numbers in the patch change.",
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
    "after": "If the presence of a quiet device matters to an application, you could supply an extra feature that says whether a place holds a real node. A filter can only distinguish what its input representation exposes."
  },
  {
    "id": "gcn",
    "at": "step-3",
    "heading": "A degree-scaled sum is different from an average",
    "text": "Suppose Sensors, Roots and Lenses each report the same feature value of 1. If Sensors simply averaged all three, its new value would be 1 regardless of how widely its neighbors are cited. In this GCN each contribution is scaled using the degree at both ends of its edge. Keep Sensors at degree 3. At first let Roots and Lenses also have degree 3, so the weights are all 1 ÷ 3. The sum is 1 before the learned weights act.\n\nGive Roots an extra link to a different paper. The multiplier on its message to Sensors falls to about 0.289, so Sensors sums to about 0.955 with the other two contributions unchanged. Now remove one of Lenses' other links. The multiplier from Lenses rises to about 0.408. Sensors then sums to about 1.030 even though all three original readings remain 1.",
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
    "after": "These weights capture information about the surrounding graph. Since they can sum above or below one, it helps to think of the operation as a **degree-scaled sum**. The next learned transformation receives that sum."
  },
  {
    "id": "sage",
    "at": "step-3",
    "heading": "A new sample can change a decision on the same post",
    "text": "Keep the new forum post and its three links fixed. Two neighbors say “running” and Wet roots has no running cue. Now sample two distinct neighbors uniformly. Three pairs are possible. Two pairs include Wet roots, so their mean is 0.50. The pair with the two running posts has mean 1.00. These are three different samples of the very same neighborhood.\n\nImagine a toy decision rule that predicts a running forum only when the mean exceeds 0.60. The sampler gives that answer once out of the three possible pairs. Use all three neighbors at once and the mean becomes two thirds, so the same rule always predicts running. The **average of the sampled means** is also two thirds. Applying a threshold to that average gives a different answer from averaging the three yes-or-no decisions after thresholding.",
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
    "after": "GraphSAGE learns how to use the sampled features along with the post's own clues. Sampling introduces variation even with fixed model weights. Increasing the sample can stabilize the estimate at the cost of reading more neighbors."
  },
  {
    "id": "gat",
    "at": "step-3",
    "heading": "An unlinked station has no share to normalize",
    "text": "Central sees reports from North, West and itself. Suppose it gives all three reports a raw score of 0. Exponentiating each score gives 1. The **softmax denominator** adds these three ones, so each report gets a share of one third. East might have a severe delay, but Central cannot directly hear East when the map has no link between them.\n\nThis puts the link check before the denominator. Assigning East a raw score of zero would still give it e⁰ = 1 and leave the other stations with one fourth each. Omitting the unlinked station leaves their shares at one third. Now add a link and suppose East receives raw score ln(3), so its exponential is 3. The new denominator is 1 + 1 + 1 + 3 = 6. East gets half and each earlier station gets one sixth.",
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
    "after": "A later layer could hear about East through a station that has an edge to both places. Each layer still normalizes the reports over the connections it can read in that single update."
  },
  {
    "id": "gin",
    "at": "step-3",
    "heading": "A count can hide which device is the hub",
    "text": "A hub of type A links to one device of type B. Using the type slots from the previous diagram, the hub contributes [1, 0] and the neighbor contributes [0, 1]. With ε = 0, their sum is [1, 1]. Now swap their jobs. A hub of type B links to a device of type A. Their sum is still [1, 1]. The filter gets a useful count of types, but no indication of the hub's identity.\n\nRaise epsilon to 1 so the hub counts twice. For the A hub, [2, 0] + [0, 1] gives [2, 1]. For the B hub, [0, 2] + [1, 0] gives [1, 2]. Now the learned transformation receives two different inputs. It can tell the cases apart if the training objective calls for different predictions.",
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
    "after": "The paper also evaluates a variant with ε fixed at zero. A method can work well on a graph benchmark even when one layer cannot distinguish these two rooted neighborhoods. Doubling solved this example, and richer neighborhoods can make different distinctions necessary."
  }
]
