# Architecture and illustration in decodeLLMs

[Approved visual guide](proposals/decodeLLMs/Architecture-guide.pdf) · [Interactive examples](proposals/decodeLLMs/Architecture-guide.html) · [Author manual](DESIGN-SYSTEM.pdf) · [Review register](proposals/decodeLLMs/Review-register.csv)

A reader should be able to follow an input to an outcome, open the part they find difficult and return to the same diagram. The library retains its reading fox and original animated covers. The brand kit includes a separate still version of each overview diagram.

## Begin with a problem the reader can solve

Start with [one small example](../beginner/attention.json). Give the reader all the clues, walk through a decision and name the idea the decision illustrates. Change a clue and invite a prediction. A reader can reveal the answer by keyboard or touch. See [the paper brief](PAPER-BRIEF.md) for the fields.

[The opening](../src/beginner.mjs) precedes the main lesson. The three labels link to the corresponding paragraphs. Choose **First illustration** to reach the first cue, **Full map** for the overview or **See the evidence** to inspect the supporting result. The first and last shortcuts have return links. The evidence destination repeats the finding when linked directly. Each main section has one prompt above its primary picture. Keep the source credit directly beside its figure.

[The glossary renderer](../src/terms.mjs) marks up to two distinct terms in each section’s prose. It matches longer phrases first and reuses one native popover per definition per page. Readers can dismiss a definition with Escape or Close even with page scripts disabled.

The overview sits between the walkthrough and the detailed evidence. A reader who starts at the top learns what each part does before meeting the complete diagram. Keep the controls, worked calculations and final transfer question available by their existing anchors.

## From a paper to a drawing

1. Find a specific diagram, algorithm, comparison or argument in the cited edition. Identify what enters, what changes and what leaves. Record where the simplified drawing departs from the source.
2. Choose the arrangement by the relationship it needs to show. In a comparison, align the two conditions. Connect them only when something really passes between them. A training loop needs a labeled return to the correct operation.
3. Give each block a short name and a concrete detail. Use the values or objects readers will meet in the destination section. Numbering establishes reading order. In a branch, it need not imply execution order.
4. Ask a question above the drawing. Use the caption for the important relationship or omission. Read the full diagram as prose, including any bypasses. Follow each link and use the return control to locate the block again.
5. Open one operation. A mask needs visible and withheld cells. A sum needs its terms, their units and a result. A sample comparison needs the same denominator or a clear account of how it changed. Let readers predict an outcome before revealing it.
6. Return the intermediate value to the original task. Give the primary evidence, the comparison it permits and one limitation. Ask a new question that uses the same mechanism.

## A worked layout

[The Transformer](../architecture/attention.json) first shows the English and German stacks. English encoder states supply keys and values to decoder cross-attention. The decoder’s masked prefix supplies its query. A violet dashed line opens a different operation, the encoder’s self-attention for “make”. The caption names the omitted residual and normalization paths and links to their explanation.

In the four-position calculation the key for “difficult” gives a scaled score of 2. A softmax over 0, 1, 0.5 and 2 gives about 57.9% to that position. Multiplying its value [2, 0] gives a contribution near [1.16, 0]. Including the other three contributions brings the output to [1.24, 0.43]. This distinction between one contribution and the row sum matters in the [brand kit illustration](../src/feature.mjs) as well as the lesson.

The [launch artwork](../src/identity.mjs) asks a smaller question about “Birds fly”. Both words supply information to the encoder row for “fly”. The launch artwork makes no claim about their relative weights. Redraw the arrows vertically for a portrait export. Keep both inputs, the operation and its output visible.

## Drawing rules

| Element | Treatment |
| --- | --- |
| Type | Public Sans 400 and 700 for reading and labels. IBM Plex Mono 500 for numbers and readouts. Use Caveat 600 in purple for the handwritten prompts and transitions. Use the local font files and include their licenses. |
| Structure | Ink `#202437` on white, secondary text `#555F75`, annotations and focus `#4F40B8`. Use 1.65-unit outlines and 5-unit corners for overview blocks. |
| Roles | Input `#DCEBFF`, model `#E6E1FF`, operation `#FFEBB8`, result `#C9F1E6`, added or removed element `#FFD8CF`. Repeat each role in words or shape. |
| Connections | Solid arrows show direction. Dot a real junction. Keep independent comparisons disconnected. Reserve dashed violet for enlarging a detail. |
| Layout | Use an 840-unit desktop view and a 470-unit mobile view. At 710 CSS pixels or below, reflow while retaining relationships. Give wide diagrams room to scroll in an enlarged view. |
| Evidence | Distinguish an illustration, a calculation using reported numbers and a reported result. Keep metric, units, version and page near the claim. |

## Implementation

Create one record in `architecture/<id>.json` for each catalog ID. [The renderer](../src/architecture.mjs) supplies the inline SVG, keyboard links, text alternative, return links and 440 × 200 brand kit illustration. The [edition stylesheet](../src/edition.css) controls type, focus, layout and printing.

| Field | Meaning |
| --- | --- |
| `title`, `caption` | One question and the explanation needed to interpret the diagram. |
| `labels`, `details` | Four names and four examples or values, paired by position. |
| `steps` | Four destinations. A positive integer selects a main section. A string like `paper-3` selects a deeper section. The diffusion guide also has named anchors. Repeat an anchor when one section explains two blocks. |
| `kind` | Use `chain` for a sequence, `join` for two inputs, `fork` for parallel routes that meet, `choice` for alternatives using one route at a time, `compare` for two conditions, `transfer` for linked stages, `loop` for a return from 3 to 2, or `update` for a return from 4 to 2. BERT span selection and adversarial training have dedicated layouts. |
| `bridge` | Describe what crosses a transfer or return path. Check the meaning in both orientations. |
| `extra` | A third branch in a fork, with its own `label`, `detail` and `step`, as in [random forests](../architecture/forest.json). |
| `page` | One-based source sheet. Omit for an unpaginated source and link to the work. |

For a new topology, update the full drawing, phone drawing, cover, color roles and written walkthrough together. The diagram links to `#step-N` and `#paper-N` anchors that also appear in the outline. Keep these IDs stable.

[Larger system views](../src/systems.mjs) show a relationship that a compact cover would hide. For example, GQA connects two pairs of stored vectors to four different query heads. ViT marks one square in a 14 × 14 grid, then shows where the class token joins. Make each labeled component a keyboard link. Return its section number and label in the target map so each destination can send the reader back. Name the assumption that makes each toy calculation possible, and link the figure in the cited edition.

For collection sections, [story.js](../src/story.js) draws the shared patterns. [mechanisms.js](../src/mechanisms.js) draws specific details by list number and section. Its three states must agree with all three captions in the collection record. Validate any new examples independently. The [collection manual](COLLECTION.md) covers experiments and worked examples. Original guides retain their own section drawings and source-linked visuals.

With scripts disabled, [static-reading.mjs](../src/static-reading.mjs) uses the same readout functions to publish the complete sequence of settings. Diffusion uses selected recorded frames, calculations and explanations for its custom controls. Check photo pairs at phone widths. The architecture links and enlargement checkbox work independently of the player.

## Review

Use `npm run validate` and `npm run build`, then `python3 qa/architecture.py attention gqa diffusion` to check selected pages. Omit the IDs to test the whole library. Run `npm test` for the full browser suite. After a manual change, regenerate the printable author manual with `python3 qa/design-pdf.py`.

[Browser checks](../qa/architecture.py) open the generated covers and articles on disk. They check the opening paragraphs, three label destinations, keyboard answer reveal, handwriting, evidence destinations, return links, glossary controls and reading order. They compare diagram labels, section destinations and return links, exercise keyboard and zoom controls, check print styles and inspect the script-free view on a 320-pixel phone. At 390 pixels the test doubles the reading text, including captions and headings, and expands the optional text. The diagram enlargement control is tested separately. For a playback check, let the fonts load and wait for the diffusion checkpoint slider to expose its value. Its asynchronous controls change the position of later illustrations. The [diffusion check](../qa/pilot.js) sweeps every setting of all eight custom controls in the browser and checks the calculations, images and readouts.

For optional touch checks, install WebKit with `python3 -m playwright install webkit` and run `python3 qa/touch.py`. Pass one or more catalog IDs to limit the run. This uses Playwright’s emulated iPhone 13 and iPad profiles, opens the library and diagrams from disk, opens the question and a word definition, switches between both diagram sizes and taps the last block and its return link. It does not run on physical devices.

To compare this rewrite with the previous edition, build commit `03a5931` in a separate directory, then run `node qa/continuity.mjs /path/to/previous-build --rewrite` in the new checkout. This checks previous anchor IDs, links, source figure identifiers, per-guide counts and changes to section prose. It prints obsolete page fragments when the underlying PDF remains linked. Inspect those destinations against the source. A changed paragraph can still be incorrect.

Open the [register](proposals/decodeLLMs/Review-register.csv) to locate the source files, scope and evidence for a guide. Read [Astra’s reports](reviews/astra/) for the independent checks and corrections. The reports distinguish source inspection from browser tests. Neither establishes how a new reader would perform in a learning study.
