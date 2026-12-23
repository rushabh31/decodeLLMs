# Illustrating a paper on its library tile

Pick one idea a reader can follow without opening the guide. A good preview lets the reader predict what happens next. In Random Forests, the same apple goes to three different trees. Two vote to keep it. The last frame leaves all three votes visible so a reader can check the count.

## Plan three stages

| Time | Question | Example |
| --- | --- | --- |
| 0 to 1.6 s | What are we looking at? | A pronoun needs a clue. Keep the sentence visible. |
| 1.6 to 3.2 s | What changes? | Trace connections with widths that reflect the example weights. |
| 3.2 to 4.8 s | What can the reader conclude? | Highlight the word receiving the largest share. Show its percentage. |

Use the guide’s own examples, artwork and palette. Keep numbers simple and identify illustrative data. Check any reported measurement against the paper. Use one short active caption per stage, ideally under 32 characters. Each new drawing must explain something even with its caption covered. Begin and end on a readable image. A reader with reduced motion can request the final state without waiting for an animation.

## Draw and register the scene

1. Create the static cover in `covers.mjs`. The library keeps it while the preview loads, when a request fails and when JavaScript is unavailable.
2. Add an entry to a scene module under `src/previews/` using the exact catalog ID. Return an array containing the SVG artwork and three plain text captions. The [first ten examples](../src/previews/first.mjs) show the format. Register any new module in `src/previews/index.mjs`.
3. Draw in the top 440 × 150 units of the 440 × 200 viewBox. The compiler supplies the cover background, progress line and caption strip. Keep text near 20 to 24 units, with room on both sides. Use the shared primitives in `coverArt`. Avoid embedded scripts, external URLs and unscoped IDs.
4. Use `step(n, art)` for one stage and `show(n, art)` to keep a change visible. Stages start at 1. Use `pop(t, art)`, `trace(t, duration, path)` and `move(t, duration, dx, dy, art)` for individual actions. Times are absolute seconds from playback start. Translate an object to show where it goes or trace the connection a reader should follow.
5. Run `npm run build` then `python3 qa/previews.py`. Inspect the animation at phone and desktop widths in both themes. Verify the title, guide link and bookmark remain usable and that the final state holds. Check re-entry, keyboard focus, Escape, the touch preview button and reduced motion.

The build writes the library poster as `<id>.svg`, the title animation as `<id>.preview.svg` and the separate brand kit diagram as `<id>.map.svg`. [The preview registry](../src/previews/index.mjs) keeps the original library cards separate from the everyday figures inside guides. Existing collection cards use [their saved labels and captions](../src/previews/library.json). When editing a lesson, preserve the library artwork, caption timing and poster. The client loads the selected drawing on demand, reuses it on repeat visits to that tile and plays one preview at a time. Captions are also available as the link’s accessible description.

## Mobile playback

On a touch-first device or a viewport up to 740 CSS pixels wide, let scrolling settle for 180 ms. Among covers with at least 70% of their width and height in view, choose the one nearest the screen center. Exclude the area behind sticky controls. On ties, keep the current choice or use library order. Release the old drawing when it falls below the threshold. A manual stop holds while that cover remains selected. Honor the device and reading preferences for reduced motion.

Keep the guide link and the stop or replay button separate. Test a quick swipe, scrolling back, tapping stop, opening a guide and revisiting the Saved list. Check that a delayed download cannot replace a newer selection.

## Turn the preview into an everyday example

Before **Try it yourself**, give the reader one last chance to follow the idea from start to finish. The library tile introduces the picture. The guide lets readers inspect it one step at a time. Keep all objects and values consistent within each sequence. A guide may use a longer example with different numbers. Explain its assumptions on the page.

Add an entry under the guide ID in `src/everyday.mjs`. Its three strings have distinct jobs.

1. **Ask a familiar question.** Could someone answer it without knowing the paper’s title? For Random Forests, ask whether a fruit sorter should keep an apple.
2. **Give the relevant clues.** Describe the people, objects and choices. Show how two sorters can vote to keep the apple while one votes against it.
3. **Explain the outcome.** Give the answer and identify the part of the method that produced it. Two votes decide the outcome. Each tree learns its questions from a different sample. State the limit of the comparison if a reader might mistake an invented number for a reported measurement.

Keep the whole story visible and readable without motion. The question appears in the guide outline and in the [paper map](PAPER-MAP.md).

### Playback inside the guide

Use the shared reader in `src/reader.js`. It plays the guide’s SVG once when at least 60% of the drawing is visible below the header. Each caption gets three seconds. Finish the visual change within the first 2.2 seconds and hold the result for the remaining 0.8 seconds. Keep the caption and numbered step in sync. Leave the third drawing visible when playback ends.

When a direct link jumps to a figure, the browser can report several visibility changes together. Use the last observation to decide whether to play. This applies to both everyday examples and the main illustrations.

Pause holds the current frame. Resume continues from it, and Replay starts at step one. A numbered step holds its finished drawing until the reader chooses another action. Scrolling away or hiding the tab freezes playback. A deliberate pause must survive scrolling back. Respect reduced motion and the guide's motion setting. Keep the native step controls usable without JavaScript and show the final drawing in print.

Check the `#everyday` link at phone width. Run `python3 qa/everyday.py` to verify the playback sequence and `python3 qa/reading.py` to check all three steps with motion paused.
