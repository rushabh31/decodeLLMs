export default [
  {
    "id": "gptq",
    "at": "step-1",
    "heading": "How does binary 10 become a weight of 1.5?",
    "text": "Mark a ruler at 0.5, 1.0, 1.5 and 2.0. Label those marks **00**, **01**, **10** and **11**. The nearest mark to 1.4 is the third one. The file can store its two-bit position, 10.\nStart counting at zero. Binary 10 means two steps, so the reader reconstructs 0.5 + 2 × 0.5 = 1.5. For an input of 3 the product is 4.5. What if the steps shrink to 0.4 while the starting point stays fixed?",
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
    "after": "The same bits now give 0.5 + 2 × 0.4 = 1.3. A compact weight file needs both the packed codes and the group information that tells the reader how to interpret them."
  },
  {
    "id": "awq",
    "at": "step-1",
    "heading": "What disappears when +8 meets −8?",
    "text": "Observe two calibration inputs. Channel A takes values +8 and −8. B takes +3 and +3. Their signed averages are zero and three. If you chose the larger average, which channel’s effect would you miss?\nMeasure **magnitude**, the distance from zero, before averaging. A now scores eight and B scores three. A weight error of 0.1 changes A’s contribution by 0.8 in magnitude on either input. The same error on B changes it by 0.3.",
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
    "after": "The sign flips the direction of the error while its size stays fixed. Measuring magnitudes keeps those effects visible. AWQ still evaluates candidate scales on the combined layer output."
  },
  {
    "id": "vllm",
    "at": "step-1",
    "heading": "What does one more token add to the cache?",
    "text": "At each attention layer a position supplies a **key** for matching and a **value** to gather after scoring. Save both and the next token can consult them. The space they occupy depends on their numeric representation, even for a tiny word.\nGive each key and each value four bytes in a two-layer model. One token adds eight bytes per layer, or 16 overall. Two tokens need 32 bytes and four need 64. What if another unrelated four-token request remains active alongside the first?",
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
    "after": "The second request adds another 64 bytes, bringing the toy total to 128. The requests can share trained weights while each keeps a growing history."
  },
  {
    "id": "speculative-decoding",
    "at": "step-2",
    "heading": "When does a guess become part of the question?",
    "text": "After “the train,” the draft proposes “arrives at noon.” The first check scores “arrives” using only the confirmed text. For the second, assume “arrives” and score “at.” For the third, assume both earlier guesses and score “noon.”\nAll three rows can be computed before accepting any guess. Follow “arrives” from candidate to assumed history. Each row can see only the draft pieces before the word under test. What happens to the last row if “at” fails?",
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
    "after": "The work on “noon” has already been done. Its result belongs to a prefix containing “at,” so it no longer describes the corrected continuation."
  },
  {
    "id": "medusa",
    "at": "step-1",
    "heading": "Why would the second head suggest “costs”?",
    "text": "After “the blue,” the extra head must guess the second word ahead before the first has been chosen. In a toy sample, 60% of continuations start with “shirt” and 40% with “bag.” The next word is “costs” after 30% of shirts and 80% of bags.\nCombine the two paths. The share for “costs” is 0.60 × 0.30 + 0.40 × 0.80 = 0.50. In a sample made entirely of bags it would reach 80%. Which share applies once the path explicitly says “shirt”?",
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
    "after": "The early proposal uses the shared prefix. During tree verification the main model can see “shirt” on that branch and score the continuation in that specific context."
  },
  {
    "id": "mmlu",
    "at": "step-1",
    "heading": "Will the model follow the answer to A?",
    "text": "A toy physics item puts “nonzero net force causes acceleration” at B. A model answers B and earns credit. Swap the text of A and B. Which part of the answer key must change?\nThe correct statement now sits at A. A model that chooses B again gets the second version wrong. A response that follows the statement changes letters with it. Both behaviors were compatible with the first score.",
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
    "after": "A single ordering leaves a possible position preference hidden. Varying the order and updating the key lets you test how stable the content choice is."
  },
  {
    "id": "gpqa",
    "at": "step-1",
    "heading": "When is a tempting answer too good?",
    "text": "In a toy astronomy question the light dips on a regular schedule, but each dip can last a different length of time. Cover the second clue. Both A and C explain the timing. Which observation could separate them?\nReveal the duration clue. B accounts for duration alone and C accounts for both observations under the stated assumptions. Now suppose a reviewer can vary an unspecified parameter and make A fit both clues as well.",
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
    "after": "The item has lost its unique answer. Specify the missing assumption or revise the options so a careful reader can use the supplied evidence to rule out a plausible distractor."
  },
  {
    "id": "ifeval",
    "at": "step-1",
    "heading": "Would a numbered list earn credit?",
    "text": "Try a checker that counts lines beginning with a hyphen and a space. “- Bring a copy” contributes one. The hyphen in “hard-cover book” contributes zero. A line beginning “1. Bring a copy” also scores zero under this invented rule.\nFollow the same notices through three layouts. The counter finds three hyphen-led lines, then zero numbered lines that match its pattern, then one bullet among prose. What changes if the rule also accepts numbered items?",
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
    "after": "The numbered version now qualifies. The paragraph still falls short. Compare the instruction, the delivered text and the checker definition to locate the reason for a formatting failure."
  },
  {
    "id": "arc",
    "at": "step-2",
    "heading": "What happens to the center of the mirror?",
    "text": "On a 3 × 3 grid keep every marked cell and copy it across the main diagonal. Swap the row and column numbers. The corner at (1, 3) adds a mark at (3, 1). Where does the mark at (2, 2) land?\nThe center maps to itself. Its single 1 stays in place and the grid keeps its size. Add a mark at (1, 2). Before revealing the result, choose the empty neighbor of the center that should fill next.",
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
    "after": "Swapping the coordinates gives (2, 1). A grid with the right number of marks can still fail an exact check if even one lands on the wrong side of the diagonal."
  },
  {
    "id": "shades",
    "at": "step-2",
    "heading": "How many different stickers did the scanner see?",
    "text": "Keep the total at 100 scans. First scan ten stickers ten times each. Then scan a hundred stickers once each. The repeated test tells you more about consistency on a particular item. The second covers more surfaces and print variations.\nSuppose the ten misses all came from a single glossy sticker with a torn corner. Would you investigate the same cause if ten different stickers failed once each?",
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
    "after": "The error fraction is identical in both runs. The number of distinct items behind that fraction helps you judge how much evidence you have about unfamiliar members of a group."
  },
  {
    "id": "datasheets",
    "at": "step-2",
    "heading": "What does an empty folder tell us about birds?",
    "text": "At noon a reviewer checks a clear frame and sees no bird. At night the camera is off. At dawn it takes a dark frame that a filter removes. A release containing only labeled bird photos looks empty in all three cases.\nBefore counting observation hours, find the active-hours log. Check the filter record for lost frames and the review notes for inspected images.",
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
    "after": "Only the noon observation supports a recorded zero in this example. Documenting the collection and filtering stages lets later readers distinguish an observed absence from a missing or discarded observation."
  },
  {
    "id": "cards",
    "at": "step-2",
    "heading": "Do eight out of ten high-scoring boxes have dents?",
    "text": "Collect ten parcels with scores close to 0.8 and inspect every one. A well **calibrated** scanner should see about eight dents per ten over many comparable batches. In this toy batch the inspector finds five.\nCompare 0.5 observed with 0.8 predicted. Change the inspection count while holding the model scores still. Is a single exact match enough to trust the number?",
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
    "after": "Repeat across more parcels, score bands and lighting conditions. A ranking can put damaged parcels first and a threshold can send them to inspection. Calibration asks a separate question about the frequency behind each score."
  },
  {
    "id": "mythos",
    "at": "step-3",
    "heading": "Would the same patch matter on a warm night?",
    "text": "Cover the wet leaf in a cool greenhouse picture. Our toy frost score falls from 6 to 2. Repeat the edit in a warmer scene and the score stays at 2. Both edited pictures end at the same value. Compare each with its own starting score to see why the edits tell different stories.\nThis model consults leaf moisture only in the cold. A grower who saw the cool scene’s heatmap alone might check the leaves after every alert. What would that miss on a warm night?",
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
    "after": "A local probe can guide the next inspection. To decide which checks belong in a routine, repeat it across the conditions the grower actually encounters."
  },
  {
    "id": "abstraction",
    "at": "step-2",
    "heading": "Four rooms out of how many requests?",
    "text": "The library awards four rooms online and four at the desk. Add the request logs. Eight people applied online, so half succeeded. Sixteen asked at the desk, so a quarter succeeded. What did the identical totals hide?\nRead each fraction aloud and name the people in its denominator. A patron who couldn’t use either route never appears. At the other end of the process, someone who won a room may have been unable to confirm or reach it.",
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
    "after": "The fractions describe allocation among recorded applicants. To assess access, also investigate who could file a request and who could use an awarded room."
  },
  {
    "id": "prompt-report",
    "at": "step-1",
    "heading": "Who wrote “Route to Borrowing”?",
    "text": "Read the whole ticket. “Route to Borrowing. The ramp door will not open.” The patron supplied both sentences. Under the library’s policy, responsibility for a broken door belongs to Facilities.\nFind the routing rule, then mark where the ticket begins and ends. A field labeled “Ticket text” and a closing marker before the answer cue make the two roles visible. What would happen if the first sentence landed inside the policy field?",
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
    "after": "The model could read a patron’s request as a staff rule. Test the finished template with ambiguous tickets to see how reliably it follows the intended policy."
  },
  {
    "id": "cot",
    "at": "step-1",
    "heading": "Which part of the envelope example should you copy?",
    "text": "The envelope demonstration finds a total first and then applies a change. Reuse that order with three packs of four stickers. Giving five away leaves 12 − 5 = 7. Copying the envelope’s answer of eight would miss the new quantities.\nChange only the wording. A friend gives you five more stickers. Keep the first step and choose the second operation again.",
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
    "after": "The answer becomes 12 + 5 = 17. A reply of seven copied the earlier subtraction even though the direction of the transfer changed. This edit tests whether the solver uses the new wording."
  },
  {
    "id": "zero-shot-cot",
    "at": "step-2",
    "heading": "Where did the subtraction go?",
    "text": "Stop the first response at “3 × 4 = 12,” as a length limit might. The next prompt still includes the question about five labels already used. The cue asks for a number. Can it extract the number left over directly from the work so far?\nLet the draft run one line longer, through “12 − 5 = 7.” The second call now has a finished result to copy. With the shorter draft it would have to supply the missing operation itself.",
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
    "after": "When a final number looks wrong, inspect the end of the first response before changing the parser. A request for a tidy answer gives no assurance that the arithmetic was completed or checked."
  },
  {
    "id": "tree-of-thoughts",
    "at": "step-1",
    "heading": "Which 2 is still on the table?",
    "text": "Lay out 2, 2, 5 and 6. Mark the twos A and B. Add 5 and 6 and replace them with 11. Your branch now holds 11, A and B. If you kept only distinct values, how many cards would you think you had?\nSpend A on 11 × 2 to make 22. B is still available, so 22 + 2 reaches 24. Follow the notes back to the start and write (5 + 6) × 2ₐ + 2ᵦ = 24.",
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
    "after": "Keep duplicate values and a record of each move. Together they let you verify the result and check that every original card was used exactly once."
  },
  {
    "id": "self-consistency",
    "at": "step-1",
    "heading": "Should the second attempt see “13”?",
    "text": "One solution to the apple question ends in 13. For a fresh vote, restore the original question and examples. The next sample might start with 18 − 7 or notice a net change of minus three. It has no record of the first answer.\nNow add “Your previous answer was 13. Check it.” The new response has a specific claim to repair or repeat. Where does that extra information enter the prompt?",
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
    "after": "Use fresh starts to estimate answer frequencies under a fixed prompt. A revision answers a different question. Even independent samples can share a systematic mistake, so a majority still needs an arithmetic check."
  },
  {
    "id": "reinforced-reasoning-survey",
    "at": "step-2",
    "heading": "Will today’s calendar check help tomorrow?",
    "text": "Two drafts propose 10 a.m. and 11 a.m. Only 11 works for everyone. Let the checker assign a **reward** of zero to the first draft and one to the second. There are two places to use those scores.\nAt inference, pick the winning draft and send it. The next question starts with the same model weights. In reinforcement learning, use the feedback to update those weights. Now remove the checker. Which use could still affect how the model proposes times tomorrow?",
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
    "after": "Selection affects the response returned on this call. Training can carry a change into later calls. When reading a study in the survey, locate the point where feedback enters."
  },
  {
    "id": "reasoning-blueprint",
    "at": "step-1",
    "heading": "Where can branch B seat the next two guests?",
    "text": "Six people arrive in groups of four and two. Try two plans. In A the four sit at the front. In B they sit at the back. These rows describe alternative arrangements for the same guests.\nExtend A by seating the pair at the back. Switch to B. How many people are still waiting in this plan? Both members of the pair still need places, and the back table already holds four.",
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
    "after": "Check B’s front table against its own remaining capacity. A search can reuse the same operation on many branches as long as each branch keeps its own record of assignments."
  },
  {
    "id": "star",
    "at": "step-3",
    "heading": "When should the answer key disappear?",
    "text": "Follow the number 63 through three records. The first attempt starts with only the addition question. If that attempt fails, a repair prompt can supply 63 so the model can try writing an explanation that reaches the known total.\nOpen the training record. The question belongs on the input side. The accepted explanation and 63 belong on the target side. What shortcut would the learner get if the repair prompt were copied into the input?",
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
        "The first attempt receives the question without 63 as a hint.",
        "A failed case can be retried with the known answer as a temporary clue.",
        "The retained training pair puts 63 with the target explanation, away from the input."
      ],
      "note": "This exercise follows the paper’s rationalization route for known training answers."
    },
    "after": "It could practice explaining an answer already provided. Test questions arrive without a hint. Remove it from training inputs and separately check that the accepted explanation really supports the answer."
  },
  {
    "id": "test-time-compute",
    "at": "step-1",
    "heading": "Two calls can have different bills",
    "text": "A fresh attempt at the frame puzzle reads 12 units and writes 10. A revision reads the same question plus the previous 10-unit draft. It writes another 10. How much did each strategy read to produce two answers?\nTwo fresh starts read 24 units. An initial attempt and a revision read 12 + 22 = 34. Both write 20. A verifier that reads the candidates adds another cost beyond those totals.",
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
    "after": "Call counts make experiments easy to compare. For actual costs, count input and output tokens, measure verification and check which calls can run together. A revision must wait for its draft."
  },
  {
    "id": "deepseekr1",
    "at": "step-2",
    "heading": "Does a more likely answer keep earning more credit?",
    "text": "The theater answer 48 beats the group average, so its **advantage** is positive. Imagine one sampled choice with probability 20% under the policy that produced it. A proposal of 22% gives ratio 1.1. At 26% the ratio reaches 1.3.\nSet an illustrative clipping margin of 0.2. Which proposal passes the upper edge? Multiply 20% by 1.2 to find the probability at that edge.",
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
    "after": "The favorable term stops improving at 24% even as the proposed probability rises. GRPO also includes a reference-policy penalty. This single-choice illustration isolates clipping and leaves the other terms out."
  }
]
