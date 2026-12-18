# decodeLLMs · The illustrated paper design system

**Astra’s field guide for authors, illustrators and reviewers**

After reading, a learner should be able to trace one input to its result, change something and predict the consequence, then tell a friend what the paper actually established. Design the page around those three acts.

Use this alongside the [guide-by-guide review](REVIEW.md), [source notes](../research/) and the [working Transformer module](../papers/attention.mjs). The same principles apply to a classic proof, a trained system, a benchmark and a documentation proposal.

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

### What to borrow from a strong explanation

Jay Alammar’s [The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/) starts with translation, opens the encoder and decoder, follows vectors, works through attention on individual positions and then expands to matrices, heads and decoding. A reader who gets lost in a dot product can still say where it belongs.

Use that progression with original writing, examples and artwork. Follow one example longer than feels necessary. Add a way to test a prediction. Keep primary evidence beside each result. The teaching reference helps us decide **how to explain**. The original paper determines **what we can claim**.

## 2. Plan the reading experience

Give each section one question. Its last observation should make the next question natural. Combine or split sections to suit the idea. The following sequence is a storyboard, with the corresponding fields in a standard guide.

| Reader’s question | What the author puts on the page |
| --- | --- |
| What are we trying to do? | A concrete puzzle in `intro`. A first figure showing the whole route from input to outcome. |
| Where does the difficult part happen? | Highlight one part of the first drawing. Reuse its name, color and position in the next view. |
| How does that part work? | Expand one example far enough to reproduce a decision or a calculation with a pencil. Define terms at first use. |
| What if I change this? | Invite a prediction above a control. The drawing and `readout` explain the consequence. |
| Where does the result go? | Rejoin the larger diagram. Trace one prediction, update or downstream choice. Explain what stays fixed. |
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
| Library | White canvas, 1120 px maximum content width. Three, two or one columns as space permits. A 2.2 to 1 cover introduces the example. |
| Reader | A centered column up to 710 px wide, ordinarily 90% of the viewport. Keep paragraphs in this column even when art needs more room. |
| Text | Local DM Sans, 400 for prose, 600 for emphasis and controls, 800 for headings. Desktop prose is 19 px with 1.67 line height. Lead text is 21 px. |
| Headings | H1 scales from 38 to 55 px on larger screens and 30 to 44 px on mobile. H2 scales around 29–35 px on desktop. Use one lavender marker stroke in the title. |
| Annotations | Local Caveat, exposed as `Pen`, weight 600. Use a brief human cue or the transfer question heading. Keep data labels in DM Sans. |
| Figures | Standard art up to 680 px wide, with about 34 px vertical space. Caption up to 610 px. Controls up to 585 px. Leave breathing room for the readout to wrap. |
| Deeper notes | Native `details` and `summary`, a soft tint, 17 px desktop prose and a wrapping math line. Keep reference text short. |

### Color by role

| Meaning | Ink | Light surface |
| --- | --- | --- |
| Main text and structure | `#202238` | `#ffffff` |
| Supporting text and separators | `#61667a` | `#f6f5fb` |
| Focus, selected item, learned operation | `#6141c8` | `#e6ddff` |
| Observed input or source | `#235cb4` | `#dceaff` |
| Known target or preserved signal | `#00796e` | `#c8f2e6` |
| Error, perturbation or discarded item | `#ba3863` | `#ffdeeb` |

These are starting roles. Check each actual foreground and background pairing, especially when placing small text on tints. Darken the ink or place the label on white if needed. Use neutral encodings for demographic groups. An error color belongs on the measurement, never on a group of people.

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
| `catalog.mjs` | Stable ID, short name, human headline, year, category and library order. |
| `papers/<id>.mjs` | Default export with metadata, prose, figure functions, explanatory notes, takeaway and check. |
| `covers.mjs` | Original 2.2 to 1 art. Show the article’s object or operation without requiring a caption to identify it. |
| `src/article.mjs` | Shared header, category link, heading, numbered section anchors, outline, figures, optional details, transfer check and source. |
| `src/graphics.js` | Shared drawing primitives available as `g` inside a figure. |
| `src/reader.js` | Range input, pause preference, saved guides, responsive magnification and return navigation. |
| `src/article.css` | Reading measure, colors, responsive type, diagram controls, motion and print styles. |
| `pilot/` | The diffusion guide has its own HTML, canvas figures, sampler and recorded trajectories. Preserve its separate verification path. |
| `build.mjs` | Assembles the website, writes versioned assets and generates `coverage.json`. Treat generated pages as build output. |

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
            g.rect(205, y - 14, 80 * x / 2, 28, '#6141c8', 5) +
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
- A static figure needs `alt`, `h` and `draw`. The validator also requires a useful caption in `note`. For an interactive one add `label`, `min`, `max`, `step`, `value` and a human-readable `readout`. Choose a default that falls exactly on a step.
- The builder renders the default SVG, then serializes the interactive functions for the browser. Define helpers inside the functions. A variable captured from the module may work at build time and fail on first input. Avoid network requests, unseeded randomness and mutable global state.
- Prose fields accept plain text, paragraph breaks and simple `**bold**` emphasis where the renderer supports it. Supply `heading`, `text`, `figure`, then optional `after` and `aside`. The **In this guide** outline uses the rendered section headings, so keep each one distinct. Use `aside.ref` to identify the precise paper location. Place one closing sentence in `takeaway` before the transfer question.

## 8. Review and hand off

From the repository root, use Node 22+ for the fast guide validation. Run `npm run validate -- attention` while editing the Transformer, substituting the relevant ID for another guide. Run `npm run validate` to check the full catalog. Validation exercises serialized controls at their endpoints and defaults. The browser suite requires Python Playwright and Chromium. See the [project instructions](../README.md) for setup.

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
- [ ] **Navigation.** Search for the original paper title, apply category and year filters, open the card, save it, return and follow the source link. Verify the preserved filter state.
- [ ] **Teaching.** Ask a fresh reader to predict the transfer case before opening the answer. If they can only repeat a definition, revise the worked example.

**Handoff.** Give the next reviewer the ID, learner question, primary source locations, toy inputs, one checked calculation, relevant breakpoints, test outcomes and unresolved limitations. Include an image of the most complex figure at its narrowest useful width. Say which checks remain unperformed.

## 9. Read the whole paper

Keep one example moving through the illustrated introduction. Give readers a direct route from there to **Inside the paper** and the transfer question. In the longer section, use the same example to explain assumptions, intermediate calculations, experimental design, controls, important counterexamples and what the data cannot establish. For theory papers, trace the argument and its conditions. For documentation proposals, show who uses each decision and when the record must change.

For numerical comparisons, identify the dataset, denominator, split, metric direction and what changed between rows. Preserve disagreements between text and tables. Mark constructed examples clearly. Cite the audited PDF edition and record the page number from the first sheet. The [paper map](PAPER-MAP.md) and [Transformer audit](TRANSFORMER-AUDIT.md) show the expected level of detail.

### Theme and identity

Set decodeLLMs upright throughout. Use violet for LLMs and gold for the prediction tile. The dark theme uses a deep indigo surface, pale text and lighter violet links. Keep diagram ink and paper together to preserve the meaning of each color. Preview both themes on mobile and desktop. Provide keyboard controls for wide tables, diagrams, the theme and motion.
