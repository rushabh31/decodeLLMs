# decodeLLMs · The illustrated paper design system

**Astra’s field guide for authors, illustrators and reviewers**

After reading, a learner should be able to trace one input to its result, change something and predict the consequence, then tell a friend what the paper actually established. Design the page around those three acts.

Use this alongside the [145-guide review](reviews/README.md), [source notes](../research/) and the [working Transformer module](../papers/attention.mjs). The same principles apply to a classic proof, a trained system, a benchmark and a documentation proposal.

## 1. Start with a question someone can answer

Write down the learner’s task before drawing. “Explain attention” leaves the learner’s job undefined. “Which English words can help a translator interpret *make*, and what changes when one match gets stronger?” gives us a sentence to draw, a number to vary and an outcome to check.

An effective introduction lets the reader try something immediately. Show the exact sentence, box, paper, photo or decision in question. If a novice needs a definition to understand the first line, introduce the object through an everyday action first.

### A brief to fill in before writing

| Decision | Example from the translation guide |
| --- | --- |
| Who is reading? | Someone who can read percentages and has never multiplied two matrices. |
| What is puzzling? | The word *make* needs a clue several words away. |
| What stays visible? | The six English positions, with *make* marked throughout. |
| What changes? | One match score. Keep the other scores and all the values fixed. |
| What can the reader predict? | The other words’ shares shrink even though their scores stay the same. |
| What could they misunderstand? | A large share proves neither grammatical understanding nor causation. |
| Where is the evidence? | Vaswani et al., Equation 1, Figure 3 and Table 2, each serving a different purpose. |

### Choose a visual reference for this guide

Jay Alammar’s [The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/) starts with translation, opens the encoder and decoder, follows vectors, works through attention on individual positions and then expands to matrices, heads and decoding. A reader who gets lost in a dot product can still say where it belongs.

For each new guide find and read an illustrated explanation of that paper. If only the method has a useful diagram, name the exact operation it explains. Identify the step a novice could miss. Build a fresh worked example in the decodeLLMs palette, with original artwork, wording and controls. Link to the source beside the exercise. Never embed a screenshot, crop or borrowed diagram.

Follow one example longer than feels necessary. Add a way to test a prediction. Keep primary evidence beside each result. The teaching reference helps us decide **how to explain**. The original paper determines **what we can claim**.

## 2. Plan the reading experience

Assume no prior knowledge. Can a reader tell what “it” means in “Jo dropped the glass because it was slippery”? Show how “slippery” supplies a clue. Then name the idea of attention. Change the ending to “because she tripped” and let the reader try again.

| Reader’s question | What the author puts on the page |
| --- | --- |
| What are we trying to do? | Open with a familiar puzzle, three linked steps and a prediction. Use `intro` to connect it to the paper. |
| Where does the difficult part happen? | Highlight one part of the first drawing. Reuse its name, color and position in the next view. |
| How does that part work? | Expand one example far enough to reproduce a decision or a calculation with a pencil. Define terms at first use. |
| What if I change this? | Invite a prediction above a control. The drawing and `readout` explain the consequence. |
| Where does the result go? | After the main lesson, follow one route through the [linked overview](ARCHITECTURE.md). |
| How do we know? | Give the paper’s setting, comparison, metric, result and a boundary on the claim. Cite the specific evidence. |
| Could I use the idea elsewhere? | Close the original question in `takeaway`. Change one condition in `check.question` and explain the reasoning in `check.answer`. |

**Keep the main path complete.** A learner leaving every disclosure closed still sees the mechanism, an actual consequence and the evidence. Use `aside` for derivations, assumptions, proof sketches, less common variants and implementation costs. A formula becomes approachable when the reader already recognizes its parts.

### Choose a structure that fits the research

- **Algorithm.** Trace an input through one operation. Give the objective, the signal used to learn and a second pass after an update. Indicate which parameters stay fixed at inference.
- **Theory.** State assumptions, work a tiny case, try a boundary case and then state the general result. Separate an achievable construction from a bound. A code using three repeats cannot establish channel capacity.
- **Empirical audit.** Start with the deployment question. Show who or what entered the sample, the available labels and denominators, the comparison and the limits of extrapolation.
- **Reporting proposal.** Follow one record through a decision. Fill out a small excerpt, mark an unknown explicitly, then show how the next user’s decision changes. Cite the authors’ proposal and their example independently.

### Write for a reader moving between words and pictures

Use short paragraphs, concrete verbs and descriptive headings. “How does one vote become a prediction?” works in a collapsed contents list. “Step three” loses the subject. Introduce a technical term after the action it names. Bold a new term once. Define symbols next to the operation where they first matter.

Before the figure, ask the reader to look for one change. In the caption, supply provenance and one way to interpret the figure. After it, state what the observation lets us do next. Avoid repeating the same sentence three times. Read the guide without the pictures, then scan only the pictures and captions. Each pass should reveal the same sequence.

## 3. Worked example · Open one Transformer head

This is an original teaching exercise for [Attention Is All You Need](https://arxiv.org/abs/1706.03762). Its numbers are invented and small enough to verify by hand. Different illustrative values can teach the same operation.

### Frame 1 · Show the whole translation

Write **New laws make voting more difficult** above an encoder. Connect its output to a decoder writing **Neue Gesetze machen das Wählen schwieriger**. Keep the English row visible. Draw a caret just after *machen*. Ask which information is available while predicting *das*.

Separate the paths. The decoder may inspect the encoded source and the target prefix already available. Its masked self-attention cannot read future target words. A model being trained can process shifted target positions in parallel under a causal mask. At generation time it feeds its output back in, one token at a time.

### Frame 2 · Open the encoder at “make”

We use whole words as stand-ins for tokens. Each position begins with a learned embedding plus position information. Draw each as a short row of numbers. Pick the row for *make*. Three learned projections produce a query for finding matches, a key other queries can compare with, and a value carrying information to be mixed.

Show one dot product. With a toy query `[2, 0]` and the key for *difficult* equal to `[√2, 1]`, multiply corresponding entries and add. The sum is `2 × √2 + 0 × 1 = 2√2`. Divide by `√2`, the square root of the key width, to obtain a scaled score of 2. The base paper uses 64 key dimensions per head, giving a divisor of 8.

### Frame 3 · Turn scores into an output

For this separate exercise, keep only the last four source positions and **renormalize over those four**. The full encoder can attend to all six. A shortened illustration has different weights. Each toy value has two coordinates. Keep their order fixed.

| Position | Scaled score and share | Value → contribution |
| --- | --- | --- |
| make | 0 → 7.8% | `[1, 0] → [0.08, 0]` |
| voting | 1 → 21.3% | `[0, 2] → [0, 0.43]` |
| more | 0.5 → 12.9% | `[0, 0] → [0, 0]` |
| difficult | 2 → 57.9% | `[2, 0] → [1.16, 0]` |

Exponentiate each score and divide by the sum of those exponentials. For *difficult*, that gives `exp(2) / (1 + exp(1) + exp(0.5) + exp(2))`. Multiply both coordinates of its value by that share. Add the four contributions coordinate by coordinate using unrounded shares. The output row is approximately **[1.24, 0.43]**. Displayed percentages add to 99.9% after rounding.

**Predict first.** If the score for *difficult* falls from 2 to 0 and we hold the values still, what happens to *more*? Its score stays 0.5, but its share rises from about 12.9% to 25.9%. Both its value coordinates are zero, so its contribution stays zero. A weight alone cannot explain a model’s decision.

The first slider changes the shares. The next table starts again at score 2 and lets the reader change the contributions. Ask the reader to calculate the alternative row at score 0 before trying it. The result is approximately **[0.47, 0.85]**. Check the row by adding the unrounded contributions before rounding each coordinate.

### Frame 4 · Put the row back

Other query positions do the same calculation. Stack the rows to obtain `softmax(QKᵀ / √dₖ)V`, with softmax applied across each query’s allowed keys. A second head has its own projections. Draw the head outputs side by side, concatenate them and project them back to the model width. The base architecture uses eight heads and a width of 512.

Follow that result along the original architecture’s residual addition and layer normalization, through its position-wise feed-forward network and the next residual addition and normalization. Show the return path to the stack. The paper uses six encoder and six decoder layers. Identical layer structure does not imply shared weights.

### Frame 5 · Finish the sentence and evaluate it

Decoder self-attention looks at the prefix. In cross-attention, the query comes from the decoder and the keys and values come from the encoder output. The final decoder representation is projected to vocabulary scores. A softmax gives a distribution over next tokens. A decoding procedure chooses a continuation. Move the caret and repeat until an end token or length limit stops the process.

Answer the original question. *Make* can receive information from *difficult* within one self-attention layer. A particular toy weight cannot establish why the real system produced the translation.

Use the paper’s Figure 1 for the architecture, Equation 1 for the calculation and Figure 3 for the authors’ attention visualization. Table 2 reports **28.4 BLEU** for the big Transformer and **26.36** for the ConvS2S ensemble on WMT 2014 English-to-German. BLEU measures overlap with reference translations at corpus level. This comparison cannot isolate the effect of a single head.

**Transfer question.** Two allowed positions have equal scores. Must they contribute equally to the output? Their weights are equal, but different values give different contributions. Ask the reader to prove this by returning to the first and last rows with the slider at zero.

## 4. Draw a readable chain of reasoning

Use a white, uninterrupted reading surface. Let the paper’s objects provide the color. A drawing can do a job that a paragraph cannot do as quickly, such as showing which cells interact, how a branch rejoins a path, or where two distributions overlap.

### Composition

- Place the important input first in reading order. Leave room between the object and its transformation. Use an arrow when direction carries meaning. Label what crosses the arrow.
- Keep familiar objects recognizable across figures. When zooming from a sentence to a row, repeat the selected word. When changing scale, label the new units. When simplifying a graph, say which edges disappeared.
- Use stable axes, line widths and object positions across states. For quantitative bars, use a shared zero baseline. For a detail shown on a truncated axis, use points with visible ticks and units. A larger dot should mean something.
- Distinguish observation, model output and answer key. A dashed boundary, shape, label or pattern should carry the distinction even in grayscale. Keep irrelevant paths quiet.
- For a comparison, align the two conditions. For a process, keep the direction consistent. For a feedback loop, show where the output re-enters. A looping animation alone cannot explain recurrence.

### Layout and type

| Element | Working specification |
| --- | --- |
| Library | Keep the reading fox and original animated paper covers. Fit one to three columns within 1120 px. Each cover is 2.2 to 1. |
| Reader | A centered column up to 720 px wide, ordinarily 90% of the viewport. Keep paragraphs in this column even when art needs more room. |
| Text | Local Public Sans at 400 and 700. Use 1.5 line spacing in the reader and 18–20 px lead text. |
| Headings | Use upright Public Sans. Article titles scale from 32 to 46 px. Section headings scale from 25 to 32 px. |
| Annotations | Use purple Caveat 600 (local name `Pen`) for handwritten prompts, dividers and diagram notes. Keep block numbers and readouts in IBM Plex Mono 500. |
| Figures | Overview up to 840 px wide. Reflow below 711 px and provide enlargement. Caption up to 610 px. Controls up to 585 px. Leave breathing room for the readout to wrap. |
| Deeper notes | Native `details` and `summary`, a soft tint, 17 px desktop prose and a wrapping math line. Keep reference text short. |

### Color by role

| Meaning | Ink | Light surface |
| --- | --- | --- |
| Main text and structure | `#202437` | `#ffffff` |
| Supporting text and separators | `#555F75` | `#F2F4FA` |
| Focus and model blocks | `#4F40B8` | `#E6E1FF` |
| Observed input or source | `#235cb4` | `#DCEBFF` |
| Output or returned value | `#00796e` | `#C9F1E6` |
| Additional or discarded item | `#ba3863` | `#FFD8CF` |

Use `#FFEBB8` for the operation. Write labels in ink inside every block. Check each actual foreground and background pairing, especially when placing small text on tints. Darken the ink or place the label on white if needed. Use neutral encodings for demographic groups. An error color belongs on the measurement, never on a group of people.

## 5. Make interaction explain a cause

A reader should be able to say what the control changes, what stays fixed and why the result moved. A meaningful default lets someone read the page without touching it. Give the control a natural unit and a name that makes sense away from the picture.

| Purpose | Example | Check |
| --- | --- | --- |
| Change one input | Move a parcel review threshold. | Both false flags and misses update from the same test set. |
| Reveal a sequence | Move the decoder caret. | Future target words remain hidden at every earlier step. |
| Compare alternatives | Vary the number of sample neighbors. | The population stays fixed, and the chosen sample is identifiable. |
| Inspect evidence | Move across an attributed figure. | The crop, row number and source remain synchronized. |

Use integer steps for counts, years and named states. Label categorical settings in words. A continuous control needs a meaningful scale. Preserve the learner’s chosen value on focus or input. Independent widgets should restate their starting assumptions. Never imply that two drawings share state unless the implementation actually connects them.

### Motion and stillness

Animate an operation the reader might otherwise have to imagine. An arrow can carry a message to the next node. A mask can reveal one token. Keep the before and after states understandable with motion paused. Avoid pulsating every edge of a graph at once.

Plan three visible checkpoints for every figure. At each one, name what changed and why. Use a setting at each end of the range and a meaningful interior value. For binary controls, compare the two actual results side by side at step three. For a static diagram, specify three regions and captions in drawing coordinates. Keep the labels legible in the enlarged view.

Use the shared reader for demonstrations and pause state. Do not add independent timers or an autoplay loop inside a figure. A user who requests reduced motion or pauses the page can still operate every control. Keep the explanation and control output accurate at the initial frame, during movement and after manual input.

### Accessible by construction

- Supply descriptive `alt` text for the diagram’s stable meaning. Put changing values and their interpretation in the visible `readout`. A score that changes with a slider cannot live only in the initial alternative text.
- Preserve native range semantics, labels, outputs, disclosures, links and visible focus. Test keyboard-only navigation, arrow keys and Home/End. Do not require hover, dragging or rapid timing.
- Aim for 44 px touch targets. Check at least 4.5 to 1 contrast for regular text, 3 to 1 for large text and meaningful non-text graphics. Recheck against the actual tint in use.
- At 320 px, inspect the drawing at its real rendered size. A 24-unit label on a 640-unit drawing displayed at 300 px is only 11.25 px high by nominal font size. Shorten labels, split the scene or enlarge the figure. Keep the conclusion available in HTML.
- Test **Enlarge diagram** and **Fit diagram to screen** on mobile where available. Check that Escape returns keyboard focus to the control from inside the expanded frame. Magnification should preserve the chosen state and leave a clear route back to the paragraph. Also check browser zoom at 200%, reduced motion and a printed page.

## 6. Distinguish the paper from the illustration

Use a primary paper, including its appendix when relevant. Match the version to the equation, table and year. Record any difference between the catalog year, preprint and conference appearance. Read the setup, implementation details, metric definitions, table notes and limitations before writing the result.

### Keep three kinds of statement separate

| Kind | Wording pattern |
| --- | --- |
| Reported finding | “On WMT 2014 English-to-German, Table 2 reports 28.4 BLEU for the big Transformer.” |
| Calculation from reported values | “Subtracting the ensemble’s 26.36 from 28.4 gives a difference of 2.04 BLEU points.” |
| Invented teaching example | “In this four-position example, we chose a score of 2 to make the change easy to see.” |

For every plotted quantity, record the dataset, split, metric, unit, direction of improvement, model variant and comparator. Preserve uncertainty bars and aggregation conventions when they matter. Report a change from 12% to 10% as two percentage points. A different training corpus, hardware budget, number of shots or prompt format can confound a comparison.

For proofs, state the assumptions and exactly what follows. For fairness work, name the annotation scheme, population and date, and distinguish benchmark categories from personal identity. For reporting frameworks, identify recommendations as proposals. Do not imply a user study, deployment outcome or causal mechanism where the authors supply only an example.

### A reproducible source note

Add a short entry in `research/` with the primary URL and version, the page or section, the figure, table or equation, and the exact claim it supports. Include enough arithmetic to check derived values. Identify every invented input, simplification and mismatch between the demonstration and the paper. Mark reproduced artwork with authorship, figure number, source link and rights information. Prefer an original drawing for a mechanism.

For the worked example, [the foundations notes](../research/foundations.md) locate the original results. The four teaching scores and values come from this guide. Rounding happens after the full calculation. This separation lets another author change a toy number without accidentally changing a research result.

## 7. Build with the actual components

### Source ownership

| File | Responsibility |
| --- | --- |
| `catalog.mjs` | Guide ID, name, badge, headline and year. Assign subjects in `src/subjects.mjs`. |
| `beginner/<id>.json` | First example with `start`, `change`, `idea`, three labels in `visual`, `question` and `answer`. |
| `papers/<id>.mjs` | Default export with metadata, prose, figure functions, explanatory notes, takeaway and check. |
| `depth/<id>.mjs` | Follow-up topics with references, tables and additional explanations. |
| `visuals/<id>.mjs` | Animated redraws and teaching exercises linked to deeper topics. |
| `research/figures.json` | Original figure IDs and PDF sheets checked by the builder. |
| `architecture/<id>.json` | [Overview, kit artwork and section links](ARCHITECTURE.md). Keep branches and feedback intact. |
| `src/everyday.mjs` | A familiar question, a short story and the lesson behind the three-step tile illustration. |
| `src/article.mjs` | Shared header, category link, heading, numbered section anchors, outline, figures, optional details, transfer check and source. |
| `src/graphics.js` | Shared drawing primitives available as `g` inside a figure. |
| `src/reader.js` | Range input, pause preference, saved guides, responsive magnification and return navigation. |
| `src/article.css` | Reading measure, colors, responsive type, diagram controls, motion and print styles. |
| `pilot/` | The diffusion guide has its own HTML, canvas figures, sampler and recorded trajectories. Preserve its separate verification path. |
| `build.mjs` | Assembles the website, writes versioned assets and generates `coverage.json`. Treat generated pages as build output. |

The [collection format](COLLECTION.md) pairs `collection/N.json` with `experiments/N.mjs` and `deepening/N.mjs`. Check the paper and an illustrated explanation. Add five worked examples with animated steps, including a custom diagram. Verify each calculation. Keep reading-list credits in the source notes.

### A guide module in miniature

This excerpt shows one complete section and the surrounding fields. A full guide needs the rest of its explanation, figures, evidence and check. See [the complete module](../papers/attention.mjs) before authoring.

```js
export default {
  id: 'attention',
  title: 'Attention Is All You Need',
  authors: 'Ashish Vaswani et al.',
  source: 'https://arxiv.org/abs/1706.03762',
  year: 2017,
  intro: 'Which words can help a translator interpret “make”?',
  sections: [
    // First show the translation and open one encoder row.
    {
      heading: 'How much does one word contribute?',
      text: 'Keep two scores equal. What if one value doubles?',
      figure: {
        alt: 'Two equal shares multiply different values. ' +
          'The bars show each contribution on a common scale.',
        h: 154,
        label: 'Second value',
        min: 0, max: 8, step: 1, value: 4,
        draw: (v, g) => {
          const row = (y, x) =>
            g.text(116, y + 8, '0.5 × ' + x, 26) +
            g.rect(205, y - 14, 80 * x / 2, 28, '#4F40B8', 5) +
            g.text(570, y + 8, x / 2, 26)
          return row(45, 2) + row(109, v)
        },
        readout: v => 'The two contributions add to ' + (1 + v / 2),
        note: 'Toy values. Both positions keep half the weight.'
      },
      after: 'Equal weights can carry different amounts.',
      aside: {
        title: 'Why are the shares equal?',
        formula: 'exp(s) / (exp(s) + exp(s)) = ½',
        body: 'The same score s appears twice in the denominator.',
        ref: 'Equation 1'
      }
    }
    // Rejoin the heads, decode a token and inspect the evidence.
  ],
  takeaway: 'Each position mixes information from allowed positions.',
  check: {
    question: 'Could a large weight contribute zero in one coordinate?',
    answer: 'Yes. Multiplying a zero value by any weight gives zero.'
  }
}
```

### Figure implementation

- Return SVG contents from `draw(v, g)`. The renderer supplies a `640 × h` viewBox, accessible name, controls and caption. Use `g.text` for escaped labels. Its coordinates are on the text baseline. `g.rect` uses the upper left, while `g.tag` uses the center.
- Use `g.circle`, `g.line`, `g.path`, `g.arrow` and `g.flow` to draw the actual subject. Leave padding around arrowheads. Use a unique prefix for any gradient, mask or clip-path IDs on the same page.
- A supporting static figure needs `alt`, `h` and `draw`. The validator also requires a useful caption in `note`. For an interactive one add `label`, `min`, `max`, `step`, `value` and a human-readable `readout`. Choose a default that falls exactly on a step.
- The builder renders the default SVG, then serializes the interactive functions for the browser. Define helpers inside the functions. A variable captured from the module may work at build time and fail on first input. Avoid network requests, unseeded randomness and mutable global state.
- Prose fields accept plain text, paragraph breaks and simple `**bold**` emphasis where the renderer supports it. Supply `heading`, `text`, `figure`, then optional `after` and `aside`. The **In this guide** outline uses the rendered section headings, so keep each one distinct. Use `aside.ref` to identify the precise paper location. Place one closing sentence in `takeaway` before the transfer question.

## 8. Review and hand off

From the repository root, use Node 22+ for the fast guide validation. Run `npm run validate -- attention` while editing the Transformer, substituting the relevant ID for another guide. Run `npm run validate` to check the full catalog. Validation checks serialized walkthrough controls at their endpoints and defaults, and all steps of companion animations. The browser suite requires Python Playwright and Chromium. See the [project instructions](../README.md) for setup.

```sh
npm run build
npm test
SHOTS=1 python3 qa/verify.py
python3 qa/home-screen.py
```

The coverage inventory records sources, figure counts and control counts. It cannot tell whether a learner can follow a mechanism. Have a second reader perform the following checks.

### Acceptance checklist

- [ ] **Story.** With disclosures shut and motion paused, trace one input to its outcome. Locate where a new assumption is introduced.
- [ ] **Arithmetic.** Recompute one displayed result independently. Check signs, units, rounding and edge cases such as a zero contribution, a tied vote or a terminal state.
- [ ] **Evidence.** Locate every measured claim in the specified version. Identify the baseline, evaluation condition and one reason the result may not generalize.
- [ ] **Interaction.** Test the minimum, default, maximum and one meaningful transition. Confirm that the illustration, control output, readout and words all agree.
- [ ] **Accessibility.** Try the outline, anchors, controls, notes, magnification and check by keyboard. Confirm focus and readout behavior with a screen reader. Test reduced motion and manual pause.
- [ ] **Layout.** Inspect at 320, 390, 768 and 1280 px, including expanded notes. Check transformed SVG labels, long formulas, scales and z-order by eye. Automated bounding boxes miss some of these.
- [ ] **Navigation.** Search by full title and concept badge, apply category and year filters, open the card, save it, return and follow the source link. Verify the preserved filter state.
- [ ] **Teaching.** Ask a fresh reader to predict the transfer case before opening the answer. If they can only repeat a definition, revise the worked example.

**Handoff.** Give the next reviewer the ID, learner question, primary source locations, toy inputs, one checked calculation, relevant breakpoints, test outcomes and unresolved limitations. Include an image of the most complex figure at its narrowest useful width. Say which checks remain unperformed.

## 9. Read the whole paper

Keep one example moving through the illustrated introduction. Give readers a direct route from there to **Inside the paper** and the transfer question. In the longer section, use the same example to explain assumptions, intermediate calculations, experimental design, controls, important counterexamples and what the data cannot establish. For theory papers, trace the argument and its conditions. For documentation proposals, show who uses each decision and when the record must change.

For numerical comparisons, identify the dataset, denominator, split, metric direction and what changed between rows. Preserve disagreements between text and tables. Mark constructed examples clearly. Cite the audited PDF edition and record the page number from the first sheet. The [paper map](PAPER-MAP.md) and [Transformer audit](TRANSFORMER-AUDIT.md) show the expected level of detail.

### Theme and identity

Set decodeLLMs upright throughout. Use violet for LLMs and pale yellow for the front tile. The dark theme uses a deep indigo surface, pale text and lighter violet links. Keep diagram ink and paper together to preserve the meaning of each color. Preview both themes on mobile and desktop. Provide keyboard controls for wide tables, diagrams, the theme and motion.

## 10. Turn a paper figure into a lesson

Start with a specific edition. Read the abstract, argument, footnotes, figures, tables, limitations and appendices. Write a one-line answer to “What would I misunderstand if I skipped this panel?” for **every** diagram. Mark the objects, relation, controls, units and conclusion directly against the original. Check scans visually. Caption extraction can miss labels inside images, duplicate references from the body or include a second article.

In [the paper brief](PAPER-BRIEF.md), make one row per original figure. Include lettered panels in the notes. Record the first PDF sheet containing the relevant figure, counting from one. Preserve identifiers such as G.14. A repeated axis across panels can become one control if each setting has an identifiable interpretation. Separate panels that test different hypotheses. Cover unnumbered illustrations in the appropriate topic and name their source location in the caption.

For a paper with no figures, use its equations, records, proof steps or experimental comparisons. Keep the original figure inventory empty. A drawing made for teaching still needs a caption explaining which values are invented. Do not assign a fictional source number.

### Choose the visual operation

| Source material | What to move | What must stay visible |
| --- | --- | --- |
| Architecture | Trace one token or message through each route. | Input, current position, destination and any bypass. |
| Equation or proof | Change one term and carry its effect to the output. | Assumptions, zero, units and one boundary case. |
| Learning curve | Trace a checkpoint across methods. | Same horizontal budget, axis scale and uncertainty. |
| Ablation | Switch a single design choice. | Baseline, fixed conditions and direction of improvement. |
| Sample sheet | Select a seed, mask or source condition. | What is observed, generated or merely illustrative. |
| Audit or dataset | Move one item across a threshold or population. | Numerator, denominator and what the labels mean. |

**Try the three attention routes.** Start with the same six source words. A self-attention query can read them all. Switch to the decoder and count the visible prefix. Cross-attention opens the source again. The learner should be able to explain why the two masks differ. Compare [the animation](https://decodellms.com/papers/attention#visual-3-1) with [Figure 1](https://arxiv.org/pdf/1706.03762v5#page=3).

### Make a faithful redraw

Draw the idea with the library’s own shapes. Keep the original order of operations, direction of information, signs, labels, scale conventions and exceptions. If the figure is too dense, offer a controlled view of one row, head or dataset. State exactly what was selected and what remains in the PDF. Avoid passing an illustrative thumbnail off as a generated sample.

**Choose an evidence level before drawing.** Replot reported table values when possible. For measurements read from curves, state that positions are approximate and record how you read them. For a schematic, remove misleading ticks and describe the trend only. For a toy calculation, show the inputs and formula. Do not smooth between measurements in a way that implies unobserved results.

**Example.** In the [diffusion rate exercise](https://decodellms.com/papers/diffusion#visual-7-1), the horizontal control advances one hundred reverse steps at a time. At 900 and 1,000 steps the rate rises from 0.11994 to 1.77581 bits per dimension. Error drops from 12.02 to 0.95. Two bars use separate scales. The caption identifies Table 4, the source behind Figure 5. This measures theoretical information cost. The paper did not produce a working file compressor.

## 11. Author a new guide end to end

Use a short lowercase ID throughout. Work in a clean checkout and pair each new file with the corresponding Transformer example. Read [the annotated review](VISUAL-REVIEW.md) for examples across other fields.

1. Add an entry in `catalog.mjs`. Include `id`, short `name`, `concept`, numeric `year` and a headline. Assign one subject in `src/subjects.mjs`. Use a searchable badge like RAG or Random Forest. In `covers.mjs`, call `save(id, background, artwork)` for the library poster and preview background. The overview in `architecture/<id>.json` supplies a separate 440 × 200 kit illustration.
2. Prepare the first lesson in `beginner/<id>.json`. Write `papers/<id>.mjs` as in Chapter 7. Match the ID and year. Use a stable HTTPS source and pin the paper version. Give every opening concept its own interactive diagram. Include at least three walkthrough figures, a math or evidence aside, a takeaway and a transfer question with an answer.
3. Add `depth/<id>.mjs`. Export an array of at least four substantial, uniquely headed topics. Cover the full argument even when this needs many more sections. Include at least one comparison table with a header and consistent columns.
4. Add a source note under `research/`. Register the edition’s sheet count and all its original figure numbers in `research/figures.json`. For example, an eight-page paper with two figures might use `"example": {"pages": 8, "figures": {"1": 2, "2": 6}}`.
5. Export the new animations from `visuals/<id>.mjs`. Every deeper topic needs a working interactive visual. Map every registered figure to an animation. When a topic has two distinct operations, give each space to be read separately.
6. Add an entry keyed by guide ID in `research/visual-readings.json`. Use `title`, the verified HTTPS `url`, the exact unique slider `label` and a short `lesson` telling readers what to compare. Open the link, check the artwork and anchor, then verify that the new drawing teaches the comparison. See the [examples](VISUAL-SOURCES.md).
7. Create a [tile preview](TILE-PREVIEWS.md) in `src/previews/`. Use the everyday example to show one input, a change and its result in three 1.6-second stages. The last drawing must also work alone with reduced motion. Add a matching everyday story in `src/everyday.mjs` before the transfer question. Check the three stages on scroll and in the guide. See the [authoring recipe](TILE-PREVIEWS.md#turn-the-preview-into-an-everyday-example).

### Wire a deeper topic to a drawing

This excerpt adapts the overlap calculation in a toy set. The two references below are fictitious. Substitute the real topic number, source figure and PDF page. The section number is the **one-based position** in the depth array. Its page is the source for the prose. A drawing may cite another page.

```js
// One entry in depth/<id>.mjs
{
  heading: 'How many cases belong to both groups?',
  ref: 'Section 2 · Set overlap', page: 2,
  text: 'Keep five cases fixed. Mark two as shared.',
  table: [['Shared', 'Fraction'], ['2 of 5', '40%']],
  after: 'Would two still be 40% in a group of ten?'
}
```

A deep topic can also use `figure` for an additional illustration. The shared renderer places it after the explanatory text. Companion animations follow in array order, then the table and `after` text. Keep each experiment beside the claim it explains. The same files feed the guide, figure lookup and reference maps.

A single original produces `refs: [['1', 2]]`. Two related originals might use `refs: [['1', 2], ['2', 6]]`. A teaching exercise with no directly adapted drawing uses `refs: []`. When you reorder the topics, update the section numbers and check every link in the regenerated maps.

### A complete animated example

```js
// visuals/<id>.mjs · teaching example for topic 1
export default [{
  section: 1, refs: [], h: 168,
  label: 'Shared cases', min: 0, max: 5, step: 1, value: 2,
  alt: 'Five boxes stay in place. A check marks each shared case.',
  draw(v, g) {
    let svg = g.text(320, 33, 'Five cases', 24)
    for (let i = 0; i < 5; i++) {
      const x = 50 + 112 * i
      svg += g.rect(x, 60, 88, 76,
        i < v ? '#C9F1E6' : '#E6E1FF', 12)
      if (i < v) svg += g.path(
        'M' + (x + 20) + ' 99l16 16 31 -34', '#00796e', 6)
    }
    return svg
  },
  readout(v) {
    return v + ' of 5 cases overlap. That is ' + v * 20 + '%.'
  },
  note: 'Invented cases. Only the numerator changes.'
}]
```

Recompute the three key frames independently. At zero, all boxes are empty. At two, exactly two marks appear and the readout says 40%. At five, every box has a check. An implementation changing only the percentage, with no visual change to the boxes, fails the teaching test.

### Playback and verification

Give the everyday example three seconds per step. Sync the caption, drawing and selected number. Play once on entry, pause offscreen and hold the final picture. Keep Pause, Resume and Replay within reach. Choosing a number stops playback at that step. Test the [shared controls](TILE-PREVIEWS.md#playback-inside-the-guide) with reduced motion and a keyboard.

The standard reader renders the default frame before JavaScript, then demonstrates the deeper animation once when visible. Use three 3.6-second checkpoints. On long ranges the slider travels between them. Replay starts at the low end. A manual input stops playback and reveals the exact readout. Test Pause, Resume, Replay, focus, hidden tabs and scroll away with `python3 qa/illustrations.py` and `python3 qa/playback.py`. Avoid separate clocks. Use meaningful native units, whole steps for categories, and align the default and endpoints with the step size. Keep the dynamic result legible when the animation stops.

Run the following from the repository root after replacing `attention` with the catalog ID. Use Node 22 or later and Python with Playwright, Chromium and Markdown installed.

```sh
npm run validate -- attention
npm test
python3 qa/design-pdf.py
```

- Open the built page with a local web server. Find a source figure from the index, jump to its control, then open the PDF. Verify the caption and page by eye. Count lettered panels separately in the review.
- Check clipping at 320, 390, 768 and 1280 px in both themes. Check each step and replay with a keyboard. Return to the contents, including with reduced motion. Check that the text below a playing figure stays in place. Enlarge the drawing on a phone. Verify reduced motion, focus and an explanation usable without animation.
- Recheck [visual sources](VISUAL-SOURCES.md), the [paper map](PAPER-MAP.md), [figure map](FIGURE-MAP.md) and `coverage.json`. Commit the source, tests and generated indexes. Rebuild the guide PDF when the instructions change. Use [the deployment guide](../DEPLOYMENT.md) to verify the release.

A passing test establishes structure and behavior. It takes a reader to catch a misleading axis, a wrong unit or a missing argument. Have a second reader explain the example without the paper, then compare that explanation with the authors’ actual claim.
