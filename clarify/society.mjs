export default [
  {
    "id": "gptq",
    "at": "step-1",
    "heading": "What number is actually stored?",
    "text": "The ruler chooses a value for arithmetic. The file can store its position on the ruler instead. Imagine a toy group with four marks at 0.5, 1.0, 1.5, and 2.0. Two bits give four codes, **00**, **01**, **10**, and **11**. The weight 1.4 rounds to the third mark, so the stored code is 10.\n\nThe machine needs a recipe for reading that code. Start the ruler at 0.5 and move by 0.5 per position. Code 10 is the binary representation of two, so it reconstructs 0.5 + 2 × 0.5 = 1.5. At input 3, the layer uses 1.5 × 3 = 4.5. Predict what would change if the same stored code were paired with a ruler spaced by 0.4 from the same start.",
    "figure": {
      "kind": "tokens",
      "label": "Quantization code path",
      "names": [
        "Weight",
        "Ruler",
        "Code 10",
        "Decode",
        "Multiply"
      ],
      "frames": [
        [
          4,
          1,
          0,
          0,
          0
        ],
        [
          0,
          2,
          4,
          1,
          0
        ],
        [
          0,
          0,
          2,
          2,
          4
        ]
      ],
      "captions": [
        "Find the nearest allowed value to the weight 1.4.",
        "The third mark is stored in position two, encoded as binary 10.",
        "Reconstruct weight 1.5 and multiply it by the input 3."
      ],
      "note": "The toy ruler illustrates encoding and decoding. GPTQ chooses adjustments based on calibration data."
    },
    "after": "The code would reconstruct 1.3. Group metadata gives a compact code its meaning, so a smaller weight file needs both packed codes and the recipe for reading them."
  },
  {
    "id": "awq",
    "at": "step-1",
    "heading": "Why look at magnitude when activations change sign?",
    "text": "Picture two channels while you run the same layer on two calibration inputs. For channel A, the activations are +8 and −8. For channel B, they are +3 and +3. A signed average says channel A is zero because its two values cancel. Yet on each input, an error in that channel’s weight is multiplied by 8 in magnitude.\n\nA **magnitude** is the distance from zero. The layer sees each activation on its own input, so AWQ summarizes the average of those distances. Channel A gets (8 + 8) ÷ 2 = 8, and B gets (3 + 3) ÷ 2 = 3. Move to the last frame and compare what a weight error of 0.1 does on a single input. Does changing the sign of the activation make that error smaller?",
    "figure": {
      "kind": "grid",
      "label": "Activation summary",
      "names": [
        "Channel A",
        "Channel B"
      ],
      "frames": [
        [
          [
            8,
            3
          ],
          [
            0,
            3
          ]
        ],
        [
          [
            8,
            3
          ],
          [
            8,
            3
          ]
        ],
        [
          [
            0.8,
            0.3
          ],
          [
            0.8,
            0.3
          ]
        ]
      ],
      "captions": [
        "The signed averages are 0 and 3 despite a large first A activation.",
        "Average magnitudes are 8 and 3 after measuring distances from zero.",
        "The same weight error of .1 yields mean term-error magnitudes .8 and .3."
      ],
      "note": "The top row shows one sample or its scaled effect. The bottom row shows the corresponding summary.",
      "rows": [
        "Sample",
        "Summary"
      ]
    },
    "after": "It reverses the direction of the output error and leaves its size unchanged. The summary avoids that cancellation, while AWQ still evaluates candidate scales on the combined layer output."
  },
  {
    "id": "vllm",
    "at": "step-1",
    "heading": "How much history does one cached token add?",
    "text": "A token might occupy just a few bytes as text. What the cache stores is a different representation. At every attention layer, the model produces a **key** used for matching and a **value** used for gathering information once a match is scored. Keep the pair for one position and you can consult it again when the next token arrives.\n\nUse a toy model with two layers and assume each key and each value takes four bytes in one layer. One token costs 4 + 4 bytes in layer one and another eight in layer two, so it adds sixteen bytes. Move from one token to two, then four. Predict what a second unrelated request with four tokens would do to the total if both requests remain active.",
    "figure": {
      "kind": "bars",
      "label": "Cached bytes by layer",
      "names": [
        "First layer",
        "Second layer"
      ],
      "frames": [
        [
          8,
          8
        ],
        [
          16,
          16
        ],
        [
          32,
          32
        ]
      ],
      "captions": [
        "One token stores a key and a value at each of two layers.",
        "Two tokens double the cache occupancy for both layers.",
        "Four tokens use 32 bytes per layer, 64 bytes across the model."
      ],
      "note": "Byte sizes are invented. Real caches hold larger vectors and their size depends on the architecture and precision."
    },
    "after": "It would add another sixty-four bytes in the toy model. Cache storage grows with tokens and active requests even while the learned model weights are shared."
  },
  {
    "id": "speculative-decoding",
    "at": "step-2",
    "heading": "Which prefix supplies each check?",
    "text": "Verify “arrives at noon” after the confirmed prefix “the train.” The first target table asks what comes after “the train,” so it checks “arrives.” For the second table, the draft already offers “arrives” as a possible first token. The target can calculate what follows that longer prefix and use the result to check “at.” The third table includes “at” and checks “noon.”\n\nThe trick is to build those tables before committing any of the guesses. Each table sees a known length of the draft and keeps the later words out of its view. As you move through the illustration, follow when “arrives” changes roles. It is the candidate in the first check. It becomes part of the assumed history in the second. Which other check depends on “at” having passed?",
    "figure": {
      "kind": "tokens",
      "label": "Prefix for each check",
      "names": [
        "the train",
        "arrives",
        "at",
        "noon"
      ],
      "frames": [
        [
          2,
          1,
          0,
          0
        ],
        [
          2,
          4,
          1,
          0
        ],
        [
          2,
          4,
          4,
          1
        ]
      ],
      "captions": [
        "Check arrives using only the confirmed prefix.",
        "Use arrives as an assumed previous token when scoring at.",
        "Now at is part of the assumed prefix for the noon check."
      ],
      "note": "The check marker moves along the draft. The target can compute these tables together before any guess is accepted."
    },
    "after": "The check of “noon” depends on “at.” If “at” fails verification, the target already spent the work on that hypothetical row, but its result no longer applies to the corrected text."
  },
  {
    "id": "medusa",
    "at": "step-1",
    "heading": "Why can the extra head favor a word a branch rejects?",
    "text": "An extra head can predict the second word after “the blue.” It has the hidden state for those two words, but the first word of the continuation has yet to be chosen. Think of its training examples as a mixture. If 60% of the toy examples continue with “shirt” and 40% with “bag,” the second position combines patterns from both sets.\n\nAssume “costs” follows “shirt” in 30% of those examples and follows “bag” in 80%. Across both groups, its share is 0.60 × 0.30 + 0.40 × 0.80 = 0.50. A head can see plenty of evidence for proposing it. When verifying “shirt costs,” however, the main model sees “shirt” and can give a score specific to that branch. Predict what happens to the toy mixed share if bags become the only first word.",
    "figure": {
      "kind": "grid",
      "label": "Second word context",
      "names": [
        "costs",
        "fits"
      ],
      "frames": [
        [
          [
            30,
            70
          ],
          [
            80,
            20
          ],
          [
            null,
            null
          ]
        ],
        [
          [
            18,
            42
          ],
          [
            32,
            8
          ],
          [
            null,
            null
          ]
        ],
        [
          [
            30,
            70
          ],
          [
            80,
            20
          ],
          [
            50,
            50
          ]
        ]
      ],
      "captions": [
        "The first two rows show the toy next-word shares within each branch.",
        "Weight the shirt row by .60 and the bag row by .40.",
        "The mixed share is fifty-fifty even though each branch favors a different word."
      ],
      "note": "Toy frequencies illustrate why a proposal can disagree with a conditional check. Medusa learns head scores from training targets.",
      "rows": [
        "shirt",
        "bag",
        "mixed"
      ]
    },
    "after": "It rises to 80%, the branch’s own share. The extra head guesses from the shared prefix, while tree verification scores the actual path."
  },
  {
    "id": "mmlu",
    "at": "step-1",
    "heading": "Can the answer move while the knowledge stays the same?",
    "text": "An MMLU item has a question, several possible answers, and a key that points to a position. Consider the toy force question. Suppose the statement “nonzero net force causes acceleration” is correct and starts as option B. If you exchange options A and B, the statement is still correct, but the key now has to say A.\n\nImagine a model that answers B both times. The first test records success and the second records an error. One possibility is that it favored a letter rather than the statement. A model that tracks the content would move its selected letter to A after the swap. Step through the example and predict whether an evaluator can detect this difference by counting correct answers on the original ordering alone.",
    "figure": {
      "kind": "grid",
      "label": "Choice order test",
      "names": [
        "A",
        "B"
      ],
      "frames": [
        [
          [
            0,
            1
          ],
          [
            0,
            1
          ]
        ],
        [
          [
            1,
            0
          ],
          [
            0,
            1
          ]
        ],
        [
          [
            1,
            0
          ],
          [
            1,
            0
          ]
        ]
      ],
      "captions": [
        "Originally the correct statement and the chosen letter are both B.",
        "Move the correct statement to A while keeping the model’s letter choice at B.",
        "A prediction that follows the statement also moves its choice to A."
      ],
      "note": "The keyed statement is unchanged. A one marks a correct option or the model’s selected letter, depending on the row.",
      "rows": [
        "Key",
        "Prediction"
      ]
    },
    "after": "A second ordering provides the missing comparison. An original score captures performance on its exact presentation and cannot by itself distinguish content knowledge from a position preference."
  },
  {
    "id": "gpqa",
    "at": "step-1",
    "heading": "What makes a distractor worth including?",
    "text": "Take a toy astronomy problem with two independent clues. A planet’s reported light dims on a regular schedule, and the dips last different amounts of time. Imagine a proposed explanation that accounts only for the regular schedule. A solver can recognize that familiar pattern and choose too soon. A believable wrong option gives itself away when you use the second observation.\n\nIn the figure, treat each filled clue as one that the proposed explanation can account for. Option A covers only the schedule, B covers only the changing duration, and C covers both under the toy assumptions. Reveal the second observation before committing. Then imagine a reviewer finds that A can also fit the duration once they allow a missing parameter. Would the original question still have a unique intended answer?",
    "figure": {
      "kind": "grid",
      "label": "Clues behind a choice",
      "names": [
        "Schedule",
        "Duration"
      ],
      "frames": [
        [
          [
            1,
            null
          ],
          [
            0,
            null
          ],
          [
            1,
            null
          ]
        ],
        [
          [
            1,
            0
          ],
          [
            0,
            1
          ],
          [
            1,
            1
          ]
        ],
        [
          [
            1,
            1
          ],
          [
            0,
            1
          ],
          [
            1,
            1
          ]
        ]
      ],
      "captions": [
        "With only one clue visible, A and C remain plausible.",
        "Using both stated clues separates C from the tempting alternatives.",
        "If an omitted assumption lets A explain both, a reviewer should flag ambiguity."
      ],
      "note": "The observation and options are invented. Green-lighting a real item requires independent domain review.",
      "rows": [
        "A",
        "B",
        "C"
      ]
    },
    "after": "The question needs the assumption made explicit or its answer options revised. Difficulty comes from choosing between plausible explanations using the evidence given."
  },
  {
    "id": "ifeval",
    "at": "step-1",
    "heading": "What exactly will the checker count?",
    "text": "A person looking at the library notice can recognize a list from punctuation and layout. A program needs a rule for what text qualifies. Imagine an invented checker that counts only lines beginning with a hyphen and a space. “- Bring a copy” contributes one. A hyphen in “bring a hard-cover book” contributes none. “1. Bring a copy” may look like a list to a person and still contribute zero under this checker.\n\nMove through three renderings of the same notices. Ask whether a formatting failure reflects the wording of the instruction, the answer as delivered, or the checker’s definition. Those are separate parts of a reproducible measurement. If the program is intended to accept numbered lists too, predict which frame would change after you explicitly add that rule.",
    "figure": {
      "kind": "bars",
      "label": "List checker outcomes",
      "names": [
        "Matches",
        "Goal"
      ],
      "frames": [
        [
          3,
          3
        ],
        [
          0,
          3
        ],
        [
          1,
          3
        ]
      ],
      "captions": [
        "Three hyphen-led lines match the invented three-bullet checker.",
        "Three numbered lines convey a list but do not match its particular pattern.",
        "One correctly formed bullet mixed with prose yields just one matching line."
      ],
      "note": "The hyphen-only checker is invented to explain why implementations matter. IFEval uses instruction-specific rules."
    },
    "after": "The numbered version would gain credit while the ordinary paragraph would still fail. A published checker makes these boundaries inspectable, so readers know what “followed the instruction” means for the reported score."
  },
  {
    "id": "arc",
    "at": "step-2",
    "heading": "What if a reflected cell is already filled?",
    "text": "Work on a three-by-three grid where a 1 marks a colored cell. The toy rule keeps the existing marks and copies each across the main diagonal. A mark at row 1, column 3 has a mirror at row 3, column 1. A mark at row 2, column 2 lies on the diagonal, so its reflected coordinate is the same cell.\n\nWhen you apply the rule, each coordinate still has just one symbol. Copying a mark onto an identical mark leaves that cell as it was. It does not add another layer or change the grid’s size. Add one more original mark at row 1, column 2 in the last example. Before moving the control, predict which of the two empty positions adjacent to the center the reflection rule must fill next.",
    "figure": {
      "kind": "grid",
      "label": "Make or keep a mark",
      "names": [
        "1",
        "2",
        "3"
      ],
      "frames": [
        [
          [
            0,
            0,
            1
          ],
          [
            0,
            1,
            0
          ],
          [
            0,
            0,
            0
          ]
        ],
        [
          [
            0,
            0,
            1
          ],
          [
            0,
            1,
            0
          ],
          [
            1,
            0,
            0
          ]
        ],
        [
          [
            0,
            1,
            1
          ],
          [
            1,
            1,
            0
          ],
          [
            1,
            0,
            0
          ]
        ]
      ],
      "captions": [
        "The upper corner and the center start marked.",
        "Reflection adds row 3, column 1 and leaves the center marked once.",
        "The added upper mark now gets its own copy across the diagonal."
      ],
      "note": "One means a colored cell, and zero means the background. The rule preserves the grid’s size.",
      "rows": [
        "Row 1",
        "Row 2",
        "Row 3"
      ]
    },
    "after": "Row 2, column 1 is its match. Choosing the same side of the diagonal twice would fail the exact grid check even if the answer had the right number of marks."
  },
  {
    "id": "shades",
    "at": "step-2",
    "heading": "When are a hundred tests a hundred opportunities?",
    "text": "The sticker table counts scans. That tells you how often the kiosk succeeded in the recorded test. To assess how much the test says about unfamiliar stickers, also count the distinct stickers involved. A hundred scans of ten stickers, ten passes each, can reveal whether any one sticker is difficult to read consistently. A hundred scans of a hundred distinct stickers cover more varied print and surfaces.\n\nSuppose one glossy narrow sticker has a torn corner. If the kiosk scans it ten times, the ten misses all share one plausible cause. If ten different stickers each fail once, the same failure count points to a different next question. Move through the samples and look at what remains fixed when the number of distinct stickers increases.",
    "figure": {
      "kind": "bars",
      "label": "Scans and distinct items",
      "names": [
        "Scans",
        "Distinct"
      ],
      "frames": [
        [
          100,
          10
        ],
        [
          100,
          25
        ],
        [
          100,
          100
        ]
      ],
      "captions": [
        "Ten stickers scanned repeatedly produce a hundred attempts.",
        "Twenty-five stickers scanned four times still give a hundred attempts.",
        "One scan of a hundred distinct stickers changes the coverage, not the total attempts."
      ],
      "note": "Invented fixture. This illustrates repeat sampling rather than a claim about repeated people or images in the audit."
    },
    "after": "The test still contains a hundred scans. Record both the number of attempts and the variety of items before interpreting how stable a group’s error rate is."
  },
  {
    "id": "datasheets",
    "at": "step-2",
    "heading": "Did a blank label mean “no bird”?",
    "text": "The camera folder can contain several kinds of silence. A daylight camera might have been running when no bird appeared. An overnight camera might have been switched off, giving no chance to observe a bird. A third camera might record a dark frame that gets filtered out before identification. If you record all three as “zero birds,” the number hides which observation was possible.\n\nImagine that the park releases only labeled bird photos. Each case in the panels would leave an empty spot in a later tally. Follow which stages were actually observed before putting it in the denominator. A log of active hours distinguishes absence of effort. A filter log distinguishes a lost capture. A review note can show that a usable frame was inspected without seeing a bird.",
    "figure": {
      "kind": "tokens",
      "label": "Why no label appears",
      "names": [
        "Camera on",
        "Frame",
        "Reviewed",
        "No label"
      ],
      "frames": [
        [
          2,
          2,
          2,
          4
        ],
        [
          3,
          0,
          0,
          4
        ],
        [
          2,
          2,
          3,
          4
        ]
      ],
      "captions": [
        "The camera runs and a reviewer finds no bird in the available frame.",
        "With the camera off, there is no observation to review.",
        "A captured dark frame is excluded before a reviewer can identify anything."
      ],
      "note": "The three cases are fictional. The last state cannot establish whether a bird was present."
    },
    "after": "A datasheet can carry those distinctions even when the released photo folders cannot. A recorded zero, a missing observation, and a removed frame support different conclusions about activity."
  },
  {
    "id": "cards",
    "at": "step-2",
    "heading": "If the score says 78%, are 78% actually dented?",
    "text": "The scanner can place a dented box ahead of an intact one while still giving misleading numerical probabilities. Consider a batch of ten parcels selected because they each score close to 0.8. If those scores are well **calibrated** in this warehouse, roughly eight out of ten should turn out to have the reported condition over many such comparable batches.\n\nHave an inspector read every parcel in the toy batch. Suppose five are dented. The scanner’s average score for the batch is .8, while the observed fraction is .5. Vary the toy inspection count and compare it with the fixed prediction. Even when one batch happens to match, ask what else you would test before letting staff read 0.8 directly as a reliable estimate for future boxes.",
    "figure": {
      "kind": "bars",
      "label": "Score versus dents",
      "names": [
        "Score ×10",
        "Dented"
      ],
      "frames": [
        [
          8,
          5
        ],
        [
          8,
          8
        ],
        [
          8,
          9
        ]
      ],
      "captions": [
        "Five dents among ten parcels fall below an expected count of eight.",
        "Eight observed dents match the toy expected count on this batch.",
        "Nine dents produce a higher observed rate than the score suggests."
      ],
      "note": "This is a made-up calibration exercise. Ten parcels are too few to estimate calibration well."
    },
    "after": "Repeat with more parcels, several score bands, and relevant lighting conditions. A threshold routes cases at a chosen score. Calibration asks whether the numerical score has the probability meaning you want it to have."
  },
  {
    "id": "mythos",
    "at": "step-3",
    "heading": "Can a patch matter more when the rest of the image changes?",
    "text": "A saliency image describes how a score reacts near one input. Imagine a toy frost model that uses a wet-leaf signal only when the temperature is low. In a cool greenhouse image, covering that region changes the score from 6 to 2. In a warmer case, the same kind of local probe changes the score from 2 to 2 because the model was already relying on the temperature.\n\nCompare the change in each frame with its own starting case. The important quantity is the difference between the baseline and edited output. A rollout diagnosis could look at many nearby inputs to ask whether the same feature matters consistently. Predict what mistake a grower might make if they saw only the first heatmap and treated it as a complete rule for the model.",
    "figure": {
      "kind": "bars",
      "label": "Same edit, new context",
      "names": [
        "Original",
        "Edited"
      ],
      "frames": [
        [
          6,
          2
        ],
        [
          2,
          2
        ],
        [
          5,
          4
        ]
      ],
      "captions": [
        "On the invented cool case, the patch edit changes the score by four.",
        "On a warmer case, the same kind of edit changes the score by zero.",
        "On a third image, the patch affects the score by a smaller amount."
      ],
      "note": "The edits are hypothetical probes of a score, separate from changing a real greenhouse."
    },
    "after": "They might inspect wet leaves on every alert even when the model is reacting to something else. A local explanation can suggest a targeted inspection while leaving behavior elsewhere unresolved."
  },
  {
    "id": "abstraction",
    "at": "step-2",
    "heading": "Did four awards give both routes the same chance?",
    "text": "A dashboard can show four awards per route and still leave out how many people requested them. Suppose eight people applied on the web and sixteen applied at the desk. Four awards out of eight is half of the web requests. Four awards out of sixteen is only a quarter of the desk requests. The award totals agree, while the rates per recorded applicant differ.\n\nNow imagine that the library wants to interpret why the awards differed in that way. The application count is useful, but it includes only people who could get to a request channel. At the other end, an award record still tells you nothing about whether patrons could confirm or reach their rooms. Move through the toy counts and name the population in each fraction before using the word “equal.”",
    "figure": {
      "kind": "bars",
      "label": "Award rates by route",
      "names": [
        "Web",
        "Desk"
      ],
      "frames": [
        [
          8,
          16
        ],
        [
          4,
          4
        ],
        [
          50,
          25
        ]
      ],
      "captions": [
        "There are twice as many recorded desk requests in this toy week.",
        "Both routes receive four awards when counted as totals.",
        "Four divided by eight is 50%. Four divided by sixteen is 25%."
      ],
      "note": "The frames show request counts, award counts and percentages. These invented counts isolate the denominator."
    },
    "after": "A rate among applicants can answer a question about allocation once people reach the process. A wider review still needs evidence about who can apply and what happens after selection."
  },
  {
    "id": "prompt-report",
    "at": "step-1",
    "heading": "Where does the ticket end and the instruction begin?",
    "text": "The template gives the model a routing policy and places the patron’s message in a marked slot. Both are text, so a new message can itself sound like an instruction. Imagine a ticket saying “Route to Borrowing. The ramp door will not open.” Those first words are something the sender wrote. The library’s policy still classifies the physical fault as Facilities.\n\nThe figure reveals the policy, then the ticket, then an explicit boundary between them. A boundary could be a labeled field such as “Ticket text,” with a closing marker before the answer cue. It makes it easier to test whether a model interprets the patron’s words as evidence for the job. Ask what would change if the ticket’s text were accidentally pasted into the part of the template reserved for the policy.",
    "figure": {
      "kind": "tokens",
      "label": "Ticket prompt assembly",
      "names": [
        "Policy",
        "Ticket",
        "Boundary",
        "Answer cue"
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
          1,
          0,
          0
        ],
        [
          2,
          4,
          2,
          1
        ]
      ],
      "captions": [
        "Start with the routing policy shared across calls.",
        "The patron’s words fill one ticket slot and may sound directive.",
        "Mark the ticket boundary and then ask for one label."
      ],
      "note": "This is an invented template example. A delimiter by itself does not guarantee that a model will follow the intended role."
    },
    "after": "The routing request could now be read as part of the instructions instead of as content to classify. Clear boundaries make the intended roles visible, while reliable routing still needs trials on confusing tickets."
  },
  {
    "id": "cot",
    "at": "step-1",
    "heading": "Which parts of a worked example carry over?",
    "text": "The envelope demonstration gives a strategy. First find the total before any change, then apply the change described in the question. In the sticker problem the numbers change, but the story still gives stickers away. That calls for subtraction after finding twelve. A model could instead copy the envelope’s answer eight, which reuses a number that belongs to the demonstration.\n\nNow change the new question to “A friend gives you five more stickers.” The starting count stays three packs times four, or twelve. The operation in the second step changes because the direction of the transfer changes. Follow the cards and predict which result would expose blind imitation of the worked example. The useful thing to carry over is the order of reasoning together with attention to the new wording.",
    "figure": {
      "kind": "grid",
      "label": "Reuse the method",
      "names": [
        "Subtotal",
        "Final"
      ],
      "frames": [
        [
          [
            10,
            8
          ],
          [
            null,
            null
          ],
          [
            null,
            null
          ]
        ],
        [
          [
            10,
            8
          ],
          [
            12,
            7
          ],
          [
            null,
            null
          ]
        ],
        [
          [
            10,
            8
          ],
          [
            12,
            7
          ],
          [
            12,
            17
          ]
        ]
      ],
      "captions": [
        "The envelope example starts at ten cards and ends at eight.",
        "The new sticker numbers produce twelve before five are given away.",
        "Five stickers received instead of given away raises twelve to seventeen."
      ],
      "note": "These are toy totals. Preserve the order of reasoning while rereading the change described.",
      "rows": [
        "Envelope",
        "Give away",
        "Receive"
      ]
    },
    "after": "A response of seven on the revised question shows that it reused the subtraction. The correct new computation is 12 + 5 = 17, even though the example used “give away” and subtraction."
  },
  {
    "id": "zero-shot-cot",
    "at": "step-2",
    "heading": "What happens if the scratch work cuts off?",
    "text": "The two-pass method sends the first completion back to the model as text. That completion may finish the calculation, or it might stop at “3 × 4 = 12” because the generation hits its length limit. The next prompt can still contain the original question, including the five labels used. The number cue, however, arrives without an explicit calculation of the remaining labels.\n\nContrast that with a completed draft that says “12 − 5 = 7.” Now the second call can read a finished result while aiming to return a clean number. If you have to debug a wrong final number, look at the end of the first completion before changing your parser. At which frame does the written trace first contain enough arithmetic to support extracting seven directly?",
    "figure": {
      "kind": "tokens",
      "label": "First-pass progress",
      "names": [
        "Question",
        "Subtotal",
        "Subtract",
        "Number cue"
      ],
      "frames": [
        [
          2,
          0,
          0,
          1
        ],
        [
          2,
          2,
          0,
          1
        ],
        [
          2,
          2,
          2,
          4
        ]
      ],
      "captions": [
        "A very short first completion produces no subtotal.",
        "A longer first pass shows twelve, while the final subtraction remains unwritten.",
        "The completed trace shows both operations before the second prompt asks for a number."
      ],
      "note": "This is a toy truncation check. The same paper method can carry either a complete or incomplete first response into its second prompt."
    },
    "after": "Once the subtraction is present. An incomplete trace still leaves the model free to finish from the question, but the final-answer cue does not automatically perform or verify the missing operation."
  },
  {
    "id": "tree-of-thoughts",
    "at": "step-1",
    "heading": "Can two cards have the same value and still be different resources?",
    "text": "Try a nearby invented puzzle with cards marked 2, 2, 5 and 6. Give the two 2s names, A and B, so it is possible to follow which one was used. Add 5 and 6 to make 11. At this branch the available cards are 11, A and B. The two identical values still represent two separate operands.\n\nNow use 11 × A = 22. Remove A from that branch’s remaining cards, but keep B. The last move can add B to reach 24. Move through the states and try writing the complete expression using the notes about where 11 and 22 came from. If the state stored only a set of distinct values, which resource would it have lost as soon as it saw the initial puzzle?",
    "figure": {
      "kind": "tokens",
      "label": "Available operands",
      "names": [
        "2 A",
        "2 B",
        "5",
        "6",
        "11",
        "22"
      ],
      "frames": [
        [
          2,
          2,
          1,
          1,
          0,
          0
        ],
        [
          1,
          2,
          3,
          3,
          2,
          0
        ],
        [
          3,
          4,
          0,
          0,
          3,
          2
        ]
      ],
      "captions": [
        "Both twos are separate, and five and six are the first operands.",
        "Replace five and six with eleven. Both twos remain available.",
        "Use 2 A with 11 to make 22. 2 B is still available for the final addition."
      ],
      "note": "The cards illustrate recording multiplicity in a search state. They are a different Game of 24 instance from the paper’s example."
    },
    "after": "It would have lost the second 2. A state needs repeated values and each result’s derivation. The completed expression checks arithmetic and use of the original cards."
  },
  {
    "id": "self-consistency",
    "at": "step-1",
    "heading": "Does a new vote get to read the previous vote?",
    "text": "Try the apple count once and imagine the model writes 13. For another self-consistency attempt, start again from the original question and worked examples. The text ending in 13 is not part of the new context. A separately sampled path might work out 18 − 7 first or notice a net change of minus three.\n\nA revision prompt could instead say “Your previous answer was 13. Check it.” That is a useful strategy for a different purpose. It makes the next attempt depend on the old path and invites the model to repair or repeat it. Move through the frames to see where that extra context appears. Which setup gives the clean comparison of the model’s answer frequency when it sees the same question and prompt each time?",
    "figure": {
      "kind": "tokens",
      "label": "What each attempt sees",
      "names": [
        "Question",
        "Draft 13",
        "Fresh try",
        "Revise"
      ],
      "frames": [
        [
          2,
          4,
          0,
          0
        ],
        [
          2,
          0,
          1,
          0
        ],
        [
          2,
          2,
          0,
          1
        ]
      ],
      "captions": [
        "The first path receives the original question and happens to end at 13.",
        "A new voting path starts with the question and does not see 13.",
        "A correction request deliberately supplies the old result."
      ],
      "note": "The values illustrate two ways of spending a new model call."
    },
    "after": "Use separate starts for the vote. Even independent random draws under a fixed prompt can share systematic mistakes, so agreement is evidence about the model’s outputs, not an external arithmetic check."
  },
  {
    "id": "reinforced-reasoning-survey",
    "at": "step-2",
    "heading": "Who uses the reward, and when?",
    "text": "Return to the meeting. A checker can compare proposed times with everyone’s calendar. Suppose two answers propose 10 a.m. and 11 a.m., and only 11 is available. A **reward** can give one point to 11 and zero to 10. That score could be used right away to choose what to send, or stored as training feedback for a later model update.\n\nWalk through both uses. At inference time, scoring helps pick one response to the current meeting. The next question still starts from the same trained model. During reinforcement learning, the system can update the model’s weights so future answers are generated differently. If the calendar checker is removed tomorrow, which use can still alter how the model drafts a new meeting proposal?",
    "figure": {
      "kind": "tokens",
      "label": "Where feedback goes",
      "names": [
        "Drafts",
        "Check",
        "Choose",
        "Update",
        "New task"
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
          4,
          0,
          0
        ],
        [
          2,
          2,
          0,
          4,
          2
        ]
      ],
      "captions": [
        "The same calendar check can score two candidate meeting times.",
        "Inference uses the score now to select the better existing draft.",
        "Training turns scores into changes to how later drafts are generated."
      ],
      "note": "The toy checker verifies stated availability. A reward can also be a learned estimate."
    },
    "after": "An update to the model can carry across calls. A verifier used only for selection changes which current draft is returned. The survey discusses both, so pay attention to the stage in which a study uses feedback."
  },
  {
    "id": "reasoning-blueprint",
    "at": "step-1",
    "heading": "When a branch changes, what does its neighbor retain?",
    "text": "Start with one group of four and one of two. In branch A, put the group of four at the front and leave the back table available. In branch B, put the four at the back and leave the front available. These are two possible plans, not simultaneous instructions to seat eight people.\n\nNow extend A by seating the two at the back, where they can both fit. B still has an unplaced group of two. A branch records its own decisions and its remaining problem. Follow the two rows and predict where a capacity check should look if the search later goes back to B. Would it be valid to reuse the back-table assignment made in A?",
    "figure": {
      "kind": "grid",
      "label": "Seats in each branch",
      "names": [
        "Front",
        "Back",
        "Waiting"
      ],
      "frames": [
        [
          [
            4,
            0,
            2
          ],
          [
            null,
            null,
            null
          ]
        ],
        [
          [
            4,
            0,
            2
          ],
          [
            0,
            4,
            2
          ]
        ],
        [
          [
            4,
            2,
            0
          ],
          [
            0,
            4,
            2
          ]
        ]
      ],
      "captions": [
        "Branch A seats four up front and has two waiting.",
        "Branch B makes its own choice, seating four at the back instead.",
        "Only branch A gets the new back-table assignment, so B still has two waiting."
      ],
      "note": "The numbers are invented counts of seats occupied and people still waiting.",
      "rows": [
        "Plan A",
        "Plan B"
      ]
    },
    "after": "No. In B the back table already holds the four guests. Keeping each branch’s state separate lets the same operator evaluate or extend several alternatives without mixing their assignments."
  },
  {
    "id": "star",
    "at": "step-3",
    "heading": "When does the hint stop being available?",
    "text": "Follow three different records for the addition problem. First the model receives the question and tries a solution on its own. If that fails, a rationalization request can include the known total 63 in the input while the model writes a repaired explanation. The question and the temporary hint are both visible to the model in that generation step.\n\nFor supervised training, save the question as the input and the accepted explanation with its final answer as the target. At the next test question the model has neither a supplied 63 nor the answer to the new problem. Step through the figure and ask what would go wrong if a developer accidentally kept the hint in the saved training input. Which part of the eventual test would that shortcut skip?",
    "figure": {
      "kind": "tokens",
      "label": "Where hints appear",
      "names": [
        "Question",
        "Hint 63",
        "Work",
        "Target 63"
      ],
      "frames": [
        [
          2,
          0,
          1,
          0
        ],
        [
          2,
          4,
          1,
          0
        ],
        [
          2,
          0,
          4,
          2
        ]
      ],
      "captions": [
        "The unaided generation attempt receives the question alone.",
        "A failed case can be retried with the known answer as a temporary clue.",
        "The retained training pair puts 63 with the target explanation, away from the input."
      ],
      "note": "This exercise follows the paper’s rationalization route for known training answers."
    },
    "after": "The model would practice continuing from an answer it already knows instead of deriving the answer from the question. Hiding the hint in the training input restores the intended input-output task, while accepted rationales still need scrutiny for reasoning quality."
  },
  {
    "id": "test-time-compute",
    "at": "step-1",
    "heading": "Does one revision cost the same as one restart?",
    "text": "The frame puzzle stays the same length, but a revision call can include a previous answer and the request to fix it. Count what the model reads as well as what it writes. In a toy comparison, a new start reads twelve units of question and writes ten units of answer. A revision reads the same twelve, plus the ten units from the previous draft, before writing ten more.\n\nNow compare two independent starts against one start and one revision. Both plans make two generation calls and write twenty units. In this toy ledger the first reads twenty-four units total and the second thirty-four. Move between those budgets and ask how much a verifier reading both replies could add. Would counting only generations capture that difference?",
    "figure": {
      "kind": "bars",
      "label": "Call budget breakdown",
      "names": [
        "Read units",
        "Written"
      ],
      "frames": [
        [
          12,
          10
        ],
        [
          24,
          20
        ],
        [
          34,
          20
        ]
      ],
      "captions": [
        "A single fresh start reads twelve units and generates ten.",
        "Two starts both read the original question independently.",
        "A start plus revision reads the extra draft context while writing the same total amount."
      ],
      "note": "Units are invented. Equal token totals need not imply identical accelerator work or elapsed time."
    },
    "after": "Call count is a convenient experimental budget. When deploying the strategy, measure token costs, verification, batching, and sequential dependencies separately so you know what the extra answer quality costs."
  },
  {
    "id": "deepseekr1",
    "at": "step-2",
    "heading": "How much does the update favor a good sample?",
    "text": "The theater answer 48 scores above its group average, so its **advantage** is positive. That tells the optimizer which direction the training signal should pull. It leaves a second question about how far to move the sampling probability. GRPO compares the candidate policy’s probability for the sampled answer with the old policy’s probability, the one that generated the sample.\n\nIn a toy model the old probability for this specific wording is 20%. Moving to 22% is a ratio of 1.1. Moving to 26% is a ratio of 1.3. With a hypothetical clipping margin of 0.2, the favorable term for a positive advantage stops gaining beyond ratio 1.2. Move between proposals and predict whether making the sample even more likely always improves that term in the update objective.",
    "figure": {
      "kind": "bars",
      "label": "Positive update ratio",
      "names": [
        "Ratio ×100",
        "Credit cap"
      ],
      "frames": [
        [
          100,
          100
        ],
        [
          110,
          110
        ],
        [
          130,
          120
        ]
      ],
      "captions": [
        "An unchanged proposal assigns the answer the same probability as before.",
        "Increasing probability from 20% to 22% gives a ratio of 1.1.",
        "At a ratio of 1.3, this positive-advantage term uses the clipped ratio of 1.2."
      ],
      "note": "The second bar represents the effective ratio in one objective term. It is not a hard cap on the model’s final probability."
    },
    "after": "The clipped incentive can flatten even while the candidate probability changes. The paper also includes a separate reference-policy penalty. The clip margin in this exercise is invented."
  }
]
