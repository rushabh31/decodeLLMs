# decodeLLMs

[Open the library](https://decodellms.com/) · [Paper inventory and sources](coverage.json) · [Deployment](DEPLOYMENT.md)

[Brand kit](https://decodellms.com/branding) · [Interactive introduction](https://decodellms.com/marketing) · [Animated logo](https://decodellms.com/launch) · [Asset guide](docs/BRAND.md)

Explore AI research through animated illustrations, step-by-step explanations, optional math and hands-on examples. Search by topic, title or author, combine category and year filters, or save guides in the current browser. Motion follows the device preference and can be paused in each guide. No videos, remote fonts, sign-in or application database are needed.

The reading fox welcomes you to the library. Each guide starts with a familiar problem you can solve before learning the technical vocabulary. Follow the three short links, predict what happens when one detail changes and open the question to check your reasoning. Read what the authors tried, what they found and how far the result goes. **See the evidence** jumps to the comparison or explanation behind it.

Choose **First illustration** to go straight to the first animation. Follow the purple handwritten prompt above each picture. Tap a dotted word to check its meaning, then close the note or press Escape to keep reading.

The overview diagram follows the main lesson. Jump to it with **Full map** and select any numbered block to read that part of the explanation. Follow the return link to see where it fits. A text version and a source link sit beside the diagram. On a narrow screen, select **Enlarge diagram** to inspect the full-width layout. With scripts off, expand a figure’s settings to read its values. The diffusion walkthrough uses saved frames and worked examples.

Hover over a paper or focus its link to see a three-step visual explanation. On mobile, pause scrolling to play the nearest fully readable cover. Only one plays at a time. Use the button next to the bookmark to stop or replay it. Tapping the drawing opens the guide. Reduced motion disables autoplay and shows a completed diagram on request.

[Browse by subject](https://decodellms.com/#library) across 145 distinct guides. Five groups organize 23 subjects. Start with [Model Architecture](https://decodellms.com/?category=Model+Architecture#library), [Long Context](https://decodellms.com/?category=Long+Context#library) or [AI Agents](https://decodellms.com/?category=AI+Agents#library). Filters work with year, search and saved guides.

The library opens with 10 guides per page. Jump to a page above the results or use the numbered links below them. Choose 20, 50 or [Show all](https://decodellms.com/?size=all#library) for a longer list. The address records your page, filters and sort order, so you can bookmark [page two](https://decodellms.com/?page=2#library) or return to the same results after reading. With JavaScript disabled, the full catalog stays available.

As each illustration comes into view, three captioned steps explain the change. Use Pause, Resume or Replay, jump to a step or explore individual values with the slider. Leaving the viewport freezes playback. A manual pause or selection stays put when you return.

Use **Everyday example** near the top of a guide to jump to a short story. When the drawing comes into view it plays once, one caption at a time. Pause, resume, replay or choose a numbered step to study it. The steps work with a keyboard and without JavaScript. Reduced motion keeps the drawing still until you choose to play it.

The library follows your device theme. The sun or moon control remembers an override in this browser. Each guide has a short illustrated route, an expandable outline and a longer “Inside the paper” section. [Browse the questions and page citations](docs/PAPER-MAP.md) or [read the Transformer audit](docs/TRANSFORMER-AUDIT.md).

## Run locally

Use Node.js 22 or later. The builder uses only Node built-ins.

```sh
npm run build
python3 -m http.server 8080 --directory dist
```

Open http://localhost:8080/. For a production release, use a clean checkout. The builder writes a machine-readable inventory to `coverage.json` and the static website to `dist/`. Published covers live in `dist/assets/<version>/`. The source directory `assets/` also holds preview art and fonts.

## Following an original figure

Open **Inside the paper** and choose **Find a figure from the paper**. Follow a numbered entry to its animation and compare the original PDF using the links below the drawing. The [figure map](docs/FIGURE-MAP.md) lists these links across the entire library. One animation may compare several related panels. The [visual review](docs/VISUAL-REVIEW.md) records the learning questions behind this pass.

Each guide pairs an exercise with an illustrated explanation. Some comparisons focus on one shared technique. [Browse those explanations by guide](docs/VISUAL-SOURCES.md), [see the review of 88 expanded guides](docs/GUIDE-REVIEW.md) or [read the original concept review](docs/CONCEPT-REVIEW.md). The notes beside the drawings explain which part of the example to compare. Previous and next buttons move each standard diagram one step. Returning to the top or the contents follows the reader’s motion preference.

## Writing and reviewing a guide

See the [approved visual direction](docs/proposals/decodeLLMs/Architecture-guide.pdf), [production diagrams](docs/ARCHITECTURE.md) and [guide review register](docs/proposals/decodeLLMs/Review-register.csv). [Independent reviews and verification](docs/reviews/README.md) cover the 145-guide rewrite.

Start with [Astra’s illustrated paper design system](docs/DESIGN-SYSTEM.md) or its [printable edition](docs/DESIGN-SYSTEM.pdf). Copy the [paper brief](docs/PAPER-BRIEF.md) to plan the learner’s question, a worked example, evidence and a transfer question. The [34-guide review](docs/REVIEW.md) records what was missing in each original explanation and what a good revision should let readers do. A [printable review](docs/REVIEW.pdf) is also available.

Follow [the Transformer guide](papers/attention.mjs) from translation to one numerical attention row and back. Keep the original paper, worked calculations and invented examples clearly distinguished. The page automatically builds an outline from each section heading. Give each interactive figure a readout and include a short takeaway before the final question.

The indented question in each guide’s outline opens a [closer look](https://decodellms.com/papers/attention#closer-look) at a step that can trip up a first-time reader. The [paper map](docs/PAPER-MAP.md) links to each one.

Run `npm run validate -- attention` to check one module, replacing `attention` with its catalog ID. Run `npm run validate` for the full library and `npm test` for the browser suite.

### Source files

- The [Top 100 index](docs/LLM-TOP-100.md) maps the second reading list. The new lessons pair `collection/<number>.json` with `experiments/<number>.mjs` and `deepening/<number>.mjs`. The [collection format](docs/COLLECTION.md) explains content, diagram states, source sheets and tests.

- Assign each guide to a subject and reading order in [the subject registry](src/subjects.mjs). Edit the concept badge (`concept`), headline and year in `catalog.mjs` or the collection adapter. The guide’s `title` supplies its visible heading and hover text. Keep `name` as a searchable short name.
- Write the first lesson in `beginner/<id>.json` using [the paper brief](docs/PAPER-BRIEF.md). [The Transformer opening](beginner/attention.json) and [Astra’s review notes](docs/reviews/astra/first-read.md) show the intended level. A new reader should be able to answer the first question using just the example.
- Build a small worked example in [src/previews](src/previews/). Use the objects in the everyday example. The static poster depicts the paper’s mechanism. Write a matching everyday question, situation and conclusion in `src/everyday.mjs`. See [the tile instructions](docs/TILE-PREVIEWS.md) for timing and checks.
- Guides in `papers/` contain the text and diagram functions. See `papers/attention.mjs` for a complete example. Cite the primary paper and distinguish examples from measured results. Add source notes to `research/`.
- Write the follow-up sections in `depth/<id>.mjs`. Each section needs a question or heading, explanatory text, a source reference and a one-based PDF page. Include at least one table per guide. The build regenerates `docs/PAPER-MAP.md` and `coverage.json` from the same content.
- For the original guides, add a [worked example](practice/) using the guide ID and the one-based number of the deeper topic that explains the method. The [renderer](src/practice.mjs) links back to that source. Start with a question, keep the units and labels stable across three captioned states, and show how to interpret the answer. Mark invented data explicitly. The first example is reachable at `#worked`. See [the data diagram format](docs/COLLECTION.md#work-through-the-hard-parts).
- Add a [clarification](clarify/) for a step where a new reader might get stuck. Use the stable guide ID and the section anchor in `at`. Write a concrete question, walk through the missing reasoning in `text`, supply a three-step `figure` in the worked example format and use `after` to interpret the result. Check the preceding and following examples for changes in notation or units. [The renderer](src/clarify.mjs) places the explanation at the end of that section and adds a direct outline link.
- Read a visual explanation of the paper or a specific technique. Add its title, URL, lesson and matching interactive control label to `research/visual-readings.json`. The build will check the match and rebuild the illustrated reading index.
- Inventory all original figures and appendix panels using [the paper brief](docs/PAPER-BRIEF.md). Add a record in `research/figures.json` and an animation array in `visuals/<id>.mjs`. Chapters 10 and 11 of the [author guide](docs/DESIGN-SYSTEM.md) include the source mapping format, a complete animation and publication checks. Rebuild the indexes instead of editing them by hand.
- The diffusion guide in `pilot/` uses a tiny illustrative sampler. Its precomputed states are checked in so builds do not need an ML runtime.
- `architecture/<id>.json` supplies the guide diagram, section links and 440 × 200 brand kit diagram via `src/architecture.mjs`. Shared layout, accessibility controls and illustration primitives live in `src/`.
- If adding subjects, keep old URLs working through aliases and update category coverage tests. Rebuild and commit the refreshed `coverage.json` with the source.

## Test

Install Python Playwright and Chromium in a development environment.

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
npm test
python3 qa/home-screen.py
```

To regenerate the printable manual after changing the design instructions, run `npm run build`, install Python Markdown with `python3 -m pip install Markdown` and run `python3 qa/design-pdf.py`. The script renders current artwork from the built articles and checks the page boundaries before saving the PDF.

The tests start local HTTP servers. The gallery and article checks use a larger request queue to load all 145 covers at once. They exercise the paper filters, browser history, saved papers, keyboard navigation, small screens, diagrams and slider states. Set `SHOTS=1` when running `python3 qa/verify.py` for sample article screenshots.

## Sources and credits

[LLM Must-Read Top 100 Papers](https://github.com/johnsonlee/llm.johnsonlee.io/blob/387f2f4b42541af0c11d06c002f9daad61fc3491/llm-must-read-top-100-papers.md) by Johnson Lee supplies the order and links for the [Top 100 collection](docs/LLM-TOP-100.md). The snapshot in `research/llm-top-100.json` preserves the listed aliases and primary sources. The 88 new guides include two web essays. They use author-created diagrams and link to selected figures, tables and sections in the cited editions.

The [coverage index](docs/UPSTREAM.md) maps all 58 reading-list entries to 57 distinct guides across the 11 categories in [Awesome AI Research Papers](https://github.com/awelist/awesome-ai-research-papers) by awelist and contributors. The source index adapts the list's categories and years under its [CC BY-SA 4.0 license](https://creativecommons.org/licenses/by-sa/4.0/). That adapted catalog is provided under the same license. Years sometimes reflect the first preprint. The two entries pointing to the same 1986 Nature article both find the backpropagation guide. The companion to The Illustrated Transformer cites the web essay. The guide to The Elements of Statistical Learning uses the first publication year and follows all 18 chapters of the corrected second edition.

When the list changes, update the pinned commit and entries in `research/upstream.json`. The build verifies the links between the catalog and the snapshot, generates `docs/UPSTREAM.md` and indexes alternate titles. The home test searches for every listed title.

The drawings use original artwork. The fox sampler compares noisy states with clean estimates to explain Ho, Jain and Abbeel’s Figure 6. The VAE guide uses a hand-designed stroke to explain latent traversal in Kingma and Welling’s Figure 4b. Each links to the original for comparison. The guides use Public Sans for prose, purple Caveat for handwritten prompts and IBM Plex Mono for numerical readouts. Earlier assets also use DM Sans. These fonts use the SIL Open Font License. License texts accompany the local fonts in `assets/`.
