# Adding a guided experiment to the reading list

Use the [YaRN lesson](../collection/81.json), [clock experiment](../experiments/81.mjs) and [finished guide](https://decodellms.com/papers/yarn) together. The JSON describes the lesson. The JavaScript draws the experiment and computes its results. The shared reader supplies controls, captions, bookmarks, dark mode, magnification and keyboard behavior.

## Identify the publication

1. Compare the list entry with the primary publication. Record the published title, author credit, year and the exact edition you read. Save the source URL, PDF sheet count and the numbers and sheets of the figures used in the lesson in [the list snapshot](../research/llm-top-100.json). A sheet count starts at one on the cover. Keep the original list label searchable.
2. If the paper already has a guide, use its existing ID. That preserves links and saved papers. New guides use the list number as their filename and a stable slug as their ID. The public link is determined by the slug.
3. Check the short badge and category in [the catalog adapter](../src/collection.mjs). Sort order in the collection follows the source list. A guide can appear under its original subject and the subject from the second list.

## Teach one idea per illustration

Give the introduction a specific question. Write three short sections that follow the same concrete example. Add at least four deeper sections to explain the mechanism, a technical detail, the evidence and a limitation. Each row of `sections` contains these fields in order.

| Field | What to supply |
| --- | --- |
| Heading | A concrete question or task the outline can link to |
| Explanation | Define the unfamiliar idea in terms of the current example |
| Figure note | What the reader may conclude and where the illustration simplifies the source |
| Diagram | Choose a visual operation in [story.js](../src/story.js) or draw a new one |
| Labels | Three short labels that fit the image at 320 pixels |
| Captions | Three distinct sentences. Each names the visible change and what it means |
| PDF sheet and source location | Include both on each deeper row. For a web essay, cite the original section heading and use sheet 1 internally |

Add the `evidence` table to support the penultimate deeper section. Label the metric, direction, data and comparison conditions. Keep the numbers in the table and the drawing consistent. Explain any discrepancy between reported values and your arithmetic. In `aside`, walk through one calculation. End with a takeaway, an everyday example, and a question that changes an assumption.

Match each source figure you discuss to its caption and sheet. The selected figures appear in [the figure map](FIGURE-MAP.md). A shared teaching diagram can explain more than one numbered panel. Cite the primary paper even if a related tutorial helped with the explanation. In [comparisons.mjs](../src/comparisons.mjs), give the reader a specific detail to look for in the linked diagram. A dash chooses the primary source. Other keys select a companion tutorial from [visual readings](../research/visual-readings.json).

## Draw the experiment

Export a default section with a heading, text, figure and interpretation. The experiment follows the introductory sections. Use the [shared illustration primitives](../src/graphics.js), a 640-unit viewBox and at least three reachable settings. The draw and readout functions are serialized separately. Keep all variables inside those functions or pass them in through the arguments. Test the numbers independently before drawing.

The reader plays once on entry. Each checkpoint lasts 3.6 seconds. Use the minimum, an interior default and the maximum. The midpoint is used when the default is an endpoint. Two-state widgets in existing guides compare both results at the third checkpoint. The active caption describes the target while the slider moves. Pause or drag to see the current value. Manual exploration stops automatic playback. For an original static SVG, provide a three-entry `tour` with each entry shaped like `[[x,y,width,height], caption]`. Check each highlighted area at phone size.

For the last example, use the same three objects and captions as the [tile animation](TILE-PREVIEWS.md). Give each of the three labels a concrete object in [the collection artwork](../src/previews/collection.mjs). Keep the final state readable by itself. The text and numbered controls must work without motion.

## Before release

Run `npm run validate`, `npm run build`, `python3 qa/design-pdf.py` and `npm test` in a clean checkout. Compare the new entries in the generated indexes to the source list. Inspect all three checkpoints in light and dark themes, test reduced motion, and verify a direct link to the example and the original source. See [the deployment guide](../DEPLOYMENT.md).
