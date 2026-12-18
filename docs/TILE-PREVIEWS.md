# Illustrating a paper on its library tile

Pick one idea a reader can follow without opening the guide. A good preview lets the reader predict what happens next. In Random Forests, the same apple goes to three different trees. Two vote to keep it. The last frame leaves all three votes visible so a reader can check the count.

## Plan three stages

| Time | Question | Example |
| --- | --- | --- |
| 0 to 1.6 s | What are we looking at? | A pronoun needs a clue. Keep the sentence visible. |
| 1.6 to 3.2 s | What changes? | Trace connections with widths that reflect the example weights. |
| 3.2 to 4.8 s | What can the reader conclude? | Highlight the word receiving the largest share. Show its percentage. |

Use the guide’s own examples, artwork and palette. Keep numbers simple and identify illustrative data. Check any reported measurement against the paper. Use one short active caption per stage, ideally under 32 characters. Each new drawing must explain something even with its caption covered. Begin and end on a readable image. A reader with reduced motion sees the final state immediately.

## Draw and register the scene

1. Create the static cover in `covers.mjs`. The library keeps it while the preview loads, when a request fails and when JavaScript is unavailable.
2. Add an entry to a scene module under `src/previews/` using the exact catalog ID. Return an array containing the SVG artwork and three plain text captions. The [first ten examples](../src/previews/first.mjs) show the format. Register any new module in `src/previews/index.mjs`.
3. Draw in the top 440 × 150 units of the 440 × 200 viewBox. The compiler supplies the cover background, progress line and caption strip. Keep text near 20 to 24 units, with room on both sides. Use the shared primitives in `coverArt`. Avoid embedded scripts, external URLs and unscoped IDs.
4. Use `step(n, art)` for one stage and `show(n, art)` to keep a change visible. Stages start at 1. Use `pop(t, art)`, `trace(t, duration, path)` and `move(t, duration, dx, dy, art)` for individual actions. Times are absolute seconds from playback start. Translate an object to show where it goes or trace the connection a reader should follow.
5. Run `npm run build` then `python3 qa/previews.py`. Inspect the animation at phone and desktop widths in both themes. Verify the title, guide link and bookmark remain usable and that the final state holds. Check re-entry, keyboard focus, Escape, the touch preview button and reduced motion.

The build produces one versioned SVG per guide. The client loads a drawing only on intent, reuses it on repeat visits to that tile and plays one preview at a time. Captions are also available as the link’s accessible description.
