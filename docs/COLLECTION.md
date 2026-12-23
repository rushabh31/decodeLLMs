# Adding a guided experiment to the reading list

Use the [YaRN lesson](../collection/81.json), [clock experiment](../experiments/81.mjs), [worked examples](../deepening/81.mjs) and [finished guide](https://decodellms.com/papers/yarn) together. The JSON describes the lesson. The JavaScript draws the experiment and computes its results. The shared reader supplies controls, captions, bookmarks, dark mode, magnification and keyboard behavior.

## Identify the publication

1. Compare the list entry with the primary publication. Record the published title, author credit, year and the exact edition you read. Save the source URL, PDF sheet count and the numbers and sheets of the figures used in the lesson in [the list snapshot](../research/llm-top-100.json). A sheet count starts at one on the cover. Keep the original list label searchable.
2. If the paper already has a guide, use its existing ID. That preserves links and saved papers. New guides use the list number as their filename and a stable slug as their ID. The public link is determined by the slug.
3. Check the badge in [the catalog adapter](../src/collection.mjs) and choose one subject in [the registry](../src/subjects.mjs). Order each subject from introductions to advanced applications. Its neighbors appear under “Keep exploring”. Preserve aliases for older subject links. Keep source-list credits in the repository.

Write [the first lesson](PAPER-BRIEF.md#first-lesson) in `beginner/<id>.json` using the stable slug. Keep the teaching text and the first experiment consistent with that opening.

Create [the overview and section links](ARCHITECTURE.md) in `architecture/<id>.json`. The overview uses the stable slug. A three-step section drawing in [mechanisms.js](../src/mechanisms.js) uses the list number and one-based section number. If you move a section, check the drawing key, source page, worked links and captions together.

## Teach one idea per illustration

Start with a question someone could ask before knowing the paper’s name. The first paragraph of `intro` doubles as the page description. If you add a second paragraph, use it to introduce the decision or constraint the reader will explore. Separate paragraphs with a newline.

Develop the example across three sections. Start with a situation the reader can picture, explain how the method changes it and let the reader predict what happens when one condition changes. Name each technical idea after showing what job it does. For example, multiply the two matching pairs of numbers and add the products before asking someone to reason about a dot product. Explain why a step is useful as well as how to do it.

Give each diagram enough surrounding prose that someone who pauses the animation can still follow the reasoning. Point out a specific label or quantity to watch. After the experiment, interpret the result and explain how a plausible alternative would differ. Use separate paragraphs for a new inference or a change of example. Check the guide on a narrow phone with formulas collapsed. A reader following only the main path should be able to explain the central idea in their own words.

Add at least four deeper sections to explain the mechanism, a technical detail, the evidence and a limitation. Each row of `sections` contains these fields in order.

| Field | What to supply |
| --- | --- |
| Heading | A concrete question or task the outline can link to |
| Explanation | Define the unfamiliar idea in terms of the current example |
| Figure note | What the reader may conclude and where the illustration simplifies the source |
| Diagram | Choose a visual operation in [story.js](../src/story.js) or draw a new one |
| Labels | Three short labels that fit the image at 320 pixels |
| Captions | Three distinct sentences. Each names the visible change and what it means |
| PDF sheet and source location | Include both on each deeper row. For a web essay, cite the original section heading and use sheet 1 internally |

Add the `evidence` table to support the penultimate deeper section. Label the metric, direction, data and comparison conditions. Keep the numbers in the table and the drawing consistent. Explain any discrepancy between reported values and your arithmetic. In `aside`, walk through one calculation. For each number, tell readers what it counts, where it came from and whether a larger value helps. Distinguish the small teaching example from the paper’s measurements. End with a takeaway, an everyday example and a question that changes an assumption. In the answer, walk through the changed case and explain why a tempting shortcut would fail.

Match each source figure you discuss to its caption and sheet. The selected figures appear in [the figure map](FIGURE-MAP.md). A shared teaching diagram can explain more than one numbered panel. Cite the primary paper even if a related tutorial helped with the explanation.

## Work through the hard parts

Read the paper alongside a strong illustrated explanation. Prefer an author walkthrough or an independent visual essay that deals directly with the mechanism. If only a related method has a good visual explanation, identify the overlap precisely and point out where it ends. Record which paper section you verified and which diagram helped you explain it. Redraw the mechanism using original artwork. A tutorial may guide how we teach. The specific paper edition supplies the reported values and claims.

Export `{reading, sections}` in `deepening/N.mjs`. Give the reading a `title`, an HTTPS `url` and a `lesson` that asks the reader to compare one concrete feature across the two diagrams. The comparison appears beside the first worked example unless `reading.label` selects another control. Check that the source is public, that its illustration loads and that the prompt names something a reader can actually locate.

Each guide needs at least five worked sections. Begin with a paper-specific calculation or mechanism that merits a custom drawing. Use the remaining sections to expose hidden assumptions, show an intermediate state, work through a tradeoff, trace a failure or explain how to interpret the reported evidence. Give each a `heading`, `text`, `ref`, one-based `page`, a `figure` and an optional `after` paragraph. For an essay use page 1 and name the section. A figure named in `ref` also needs its own caption sheet in the source index. A range such as “Figures 6.2–6.4” links each numbered caption separately.

For a measurement or discrete decision you can use [the data renderer](../src/data-art.js). Each step supplies the same ordered labels and one distinct snapshot. Keep units and scale fixed. Mark invented data, specify what each color represents and make the captions useful without the colors. A blank cell means hidden or unavailable. Use a numeric zero for a measurement of zero.

```js
{
  kind: 'shares',
  label: 'Attention mass out of 100',
  names: ['Clue', 'Others'],
  frames: [[88.1,11.9], [45.1,54.9], [59.8,40.2]],
  captions: [
    'With one competitor the clue takes 88.1% of the weight.',
    'Nine competitors together now claim the majority.',
    'Scaling the scores lifts the clue back above half.'
  ],
  note: 'Illustrative scores with one leading key and equally weak competitors.'
}
```

Choose `bars` for magnitudes, `shares` for parts of a whole, `tiles` for counts up to sixteen, `trace` for ordered observations and `grid` for rows of related measurements. For grids supply `rows` and one matrix per frame. Use `null` for unrevealed trace points or grid cells. For token sequences, `tokens` marks each item as idle (0), focused (1), accepted (2), rejected (3) or highlighted (4). Check the captions against each snapshot, including the last one displayed when motion is disabled.

## Draw the experiment

Export a default section with a heading, text, figure and interpretation. The experiment follows the introductory sections. Use the [shared illustration primitives](../src/graphics.js), a 640-unit viewBox and at least three reachable settings. The draw and readout functions are serialized separately. Keep all variables inside those functions or pass them in through the arguments. Test the numbers independently before drawing.

The reader plays once on entry. Each checkpoint lasts 3.6 seconds. Use the minimum, an interior default and the maximum. The midpoint is used when the default is an endpoint. Two-state widgets in existing guides compare both results at the third checkpoint. The active caption describes the target while the slider moves. Pause or drag to see the current value. Manual exploration stops automatic playback. For an original static SVG, provide a three-entry `tour` with each entry shaped like `[[x,y,width,height], caption]`. Check each highlighted area at phone size.

For the last example, check the three objects and captions together. Existing [library previews](TILE-PREVIEWS.md) have independent captions so revising a lesson preserves the original animation. Give each of the three labels a concrete object in [the collection artwork](../src/previews/collection.mjs). Keep the final state readable by itself. The text and numbered controls must work without motion.

## Before release

Run `npm run validate`, `npm run build`, `python3 qa/design-pdf.py` and `npm test` in a clean checkout. Compare the new entries in the generated indexes to the source list. Inspect all three checkpoints in light and dark themes, test reduced motion, and verify a direct link to the example and the original source. See [the deployment guide](../DEPLOYMENT.md).
