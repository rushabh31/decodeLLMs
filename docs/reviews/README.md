# The illustrated library review

[Review register](../proposals/decodeLLMs/Review-register.csv) · [Astra’s shared review](astra/shared.md) · [Design specification](../ARCHITECTURE.md) · [Source figures](../FIGURE-MAP.md)

## Reading the paper for the first time

The first round of everyday examples left a gap. A reader could solve the example and still struggle to say what the researchers had done. Each guide now explains why the problem matters, walks through one decision, asks the reader to make a prediction and gives the actual contribution and its limits. The evidence link leads to the supporting comparison. For example, the Transformer guide goes directly to the last chart so readers can compare 26.36 and 28.4.

The two Sol writers and the coordinating editor revisited the same three groups of guides listed below. [Astra’s independent second reading](astra/first-read.md) records all 145 checks. Follow the last column of the register for the relevant note. This was a review from a beginner’s perspective. No teenagers participated in a comprehension study.

- All 670 main illustrations have individual prompts in purple Caveat. The 77-entry [glossary](../../src/terms.json) supplies 1,821 links to definitions across the 145 guides. The wider definition of a gradient covers both image processing and learning.
- Chromium exercised all 145 introductions at 320 pixels with scripts disabled, 768 pixels in dark mode and 1280 pixels in light mode. The checks covered the predictions, prompt placement, font, glossary, keyboard interactions and destinations. The desktop check followed the picture and evidence shortcuts in both directions. All 10,032 local references resolved across 150 HTML pages, including 8,127 fragments.
- WebKit emulated an iPhone 13 and an iPad. Both profiles opened an answer and opened and closed a definition by touch in every guide. They also exercised the map, zoom and return links.
- A first browser pass caught four illustrations separated from their source credit by a new return link. The return now follows the complete section. The font check waits for the fox’s SVG lettering to load. All browser checks passed after these fixes, including 14,038 slider settings. The original fox, 145 animated titles and their 145 stills match the reference build byte for byte.

## Starting from scratch

[Astra’s beginner review](astra/beginner.md) covers 145 of 145 guides. The beginner lesson and review columns link each opening to its first review. The first Sol writer revised 001–057, the second revised 058–104 and the coordinating editor revised 105–145. Each guide opens with a problem, a three-step illustration and a change the reader can predict. The main walkthrough explains the vocabulary before the overview and optional deeper reading.

The comparison with the previous illustrated edition (asset version `faa2298a3de2`) preserved all 2,394 figures and 2,240 sliders. The original library hero, 145 title animations and 145 posters match the originals from `03a5931` byte for byte. Across 150 built pages, all 9,452 local references resolved, including 7,547 fragment links. The review covers editorial and technical checks. A usability study with first-time learners remains open.

### Checks on the beginner edition

- Chromium opened every example at 320, 768 and 1280 pixels, checked the three labels and their destinations, opened each answer with the keyboard and checked the order of the main walkthrough, overview and deeper reading. The phone run disabled scripts.
- WebKit emulated an iPhone 13 and a seventh-generation iPad. Both profiles passed the 145 question reveals and the diagram, zoom and return checks. Touch navigation through all three example links and the overview shortcut was sampled on Attention, Diffusion, ColPali, GPTQ, Lottery and ARC.
- The browser exercised 14,038 slider settings. The script-free, doubled-text, dark tablet and print layout checks cover the guide components. Physical hardware and full-document print pagination were outside these checks.

## Earlier illustrated edition

### How to read the register

Look up a guide by title or catalog ID. The paths in the CSV start at the repository root. Each row lists the source, main lesson, extended material, exercises, diagrams, illustration counts and review evidence. The numbers in the report filenames refer to the row order in the register, starting at 001 for the Transformer. They differ from the numbers used in the Top 100 collection.

Two Sol agents worked in parallel. One took guides 001–057 and 140–145. The other took 058–139. The coordinating editor wrote the closer looks and shared illustrations, revised the first group’s everyday explanations and wrote the extended sections for 031–046. Astra checked both sets against the source material, reported discrepancies to the writers and checked the fixes.

Astra’s first pass through 001–057 preceded the final extended chapters. For these rows the “Astra review of final deeper sections” column points to the additional review at the end of the corresponding report. For 058–145 the main and extended chapters were reviewed together. A review records source comparisons, calculations and the checks the reviewer performed. It does not imply that the authors’ experiments were rerun.

### What changed during review

- [The Transformer and PPO](astra/001-006.md) show the difference between one value’s contribution and a full attention output, and between clipping a training objective and limiting the policy itself.
- [Dartmouth and Flamingo](astra/039-046.md) preserve discrepancies within the sources. Check the competing totals against their components before citing one number.
- [GraphRAG](astra/104-107.md) separates graph-based configurations from a text-summarization baseline that had inflated the reported graph ranges.
- [Random forests](astra/001-006.md) links directly to the graph for Figure 6 on sheet 21. Its heading is on the preceding sheet. This accounts for the one split caption among the 1,069 inventoried source figures.

### What the comparison found

The previous edition is commit `03a5931`. Its first full run passed structural validation, then failed at keyboard pagination. The revised library handles the arrow keys in the page selector and lets readers move back to the same results. The browser suite checks that path alongside search, sorting, filtering and saved guides.

| Area | Result |
| --- | --- |
| Explanations | All 145 introductions, 671 main sections and 1,207 deeper sections changed. The deeper count includes 504 worked sections. The diffusion recap is part of its main route. |
| Coverage | The same 145 works, 23 subjects, 199 comparison tables, 2,394 HTML figures and 2,240 sliders remain. The new overviews sit outside the HTML figure count. |
| Navigation | All 7,357 original element IDs remain. Across the 150 built pages, 8,584 local references resolve, including 6,678 fragment links. |
| Sources | All 1,069 inventoried figure references remain. Of 1,640 external destinations counted once per guide, six previous PDF page destinations were replaced by more precise links to the same publications. The table below lists every changed deeper-section link, including those whose earlier page remains linked elsewhere. |
| Publication files | An isolated build using the tracked files and new source files produced the same site as the workspace build. The author manual has 24 pages and 49 links. The approved proposal has 18 pages and 35 links. |

The comparison looks at explanation paragraphs, including the final check. Some source credits, further-reading notes and captions describing retained figures intentionally remain the same. A local link check verifies the generated destinations. External pages can change independently.

## Browser and package results

The review register resolves all 145 guides to rechecked entries in 29 reports. Astra also reviewed the shared components separately. The checks below cover local build `faa2298a3de2`.

| Check | Result |
| --- | --- |
| Catalog | Search, saved guides, sorting, history, 85 subject and year combinations, and 30 viewport widths from 320 to 1,920 pixels passed. Each of the 145 previews has three distinct stages. |
| Controls | The browser exercised 11,507 settings on 2,232 standard SVG sliders and 2,531 settings on eight custom sliders. There were 14,038 settings in total. |
| Playback | All 2,252 captioned illustrations passed the three-stage checks. All 145 everyday examples passed scroll activation, caption changes, completion and replay. These counts overlap with the control inventory. |
| Overviews | All 145 guides passed the cover, label, destination, return, keyboard and enlargement checks, including a script-free phone, doubled text, dark tablet and print layouts. WebKit touch checks passed with emulated iPhone 13 and iPad profiles. |
| Downloads | The 166 files in the brand archive include 145 covers identical to the site copies. The browser exported wide, square and portrait PNGs. A fresh manual render matched the 24 PDF pages in both text and pixels. |

The first gallery run reported connection resets when the local test server received a burst of requests. The server now queues those requests. A playback test also scrolled before the diffusion sampler inserted its controls. That action could land above the requested figure. The [timing recheck](astra/shared.md#playback-readiness-recheck) documents the 1,280-pixel shift under delayed decoding and the stable result after the sampler reported readiness. The test now waits for readiness before scrolling. The sampler still loads asynchronously.

These results cover browser emulation and local files. They exclude physical-device testing, public deployment, a reader study and reproduction of the papers’ training runs.

## Reproducing the checks

Build with Node.js 22 or later. Install Python Playwright and Chromium as described in the [project README](../../README.md#test). Run `npm test` and compare the generated edition with an earlier build using the [comparison instructions](../ARCHITECTURE.md#review). Use the source notes to check what the numbers mean. The browser checks exercise the pages. Assessing how much a new reader learns would require a separate study.

## Source page corrections

The table lists changes to links from deeper sections in the previous edition. Sheet numbers count from the first PDF page. Several older links remain elsewhere in the same guide because they document different claims.

| Guide | Section | Old sheet | New sheet | Evidence |
| --- | --- | --- | --- | --- |
| CLIP | paper-2 | 4 | [5](https://arxiv.org/pdf/2103.00020v1#page=5) | Figure 3 · §§2.4–2.5 |
| CLIP | paper-8 | 4 | [5](https://arxiv.org/pdf/2103.00020v1#page=5) | Method · Figure 3 · §§2.4–2.5 |
| Gender Shades | paper-4 | 10 | [9](https://proceedings.mlr.press/v81/buolamwini18a/buolamwini18a.pdf#page=9) | §4.4, §4.7 · Table 5 |
| Codex | paper-9 | 9 | [10](https://arxiv.org/pdf/2107.03374v2#page=10) | §5 · Back-translation and Codex-D |
| DeepSeek-R1 | paper-2 | 7 | [6](https://arxiv.org/pdf/2501.12948v2#page=6) | §3.1, with reward objectives in §§3.1–3.2, Equations 5–7 |
| DeepSeek-R1 | paper-9 | 7 | [6](https://arxiv.org/pdf/2501.12948v2#page=6) | §3.1 · Response scope for helpfulness and safety rewards |
| Constitutional AI | paper-8 | 14 | [13](https://arxiv.org/pdf/2212.08073v1#page=13) | §4.4 · Changes to evaluation instructions |
| GRPO | paper-3 | 15 | [12](https://arxiv.org/pdf/2402.03300v3#page=12) | §4.2, Table 5 on p. 12 and abstract on p. 1 |
| SPIN | paper-2 | 7 | [6](https://arxiv.org/pdf/2401.01335v3#page=6) | §5, Theorem 5.2 |
| SPIN | paper-5 | 7 | [6](https://arxiv.org/pdf/2401.01335v3#page=6) | §5 · Theorem 5.4 |
| DeepSeek-Coder | paper-1 | 5 | [4](https://arxiv.org/pdf/2401.14196v2#page=4) | §2.2, Algorithm 1 |
| LLaVA | paper-7 | 3 | [4](https://arxiv.org/pdf/2304.08485v2#page=4) | §3 · Dataset composition |
| Reasoning Blueprint | paper-2 | 10 | [11](https://arxiv.org/pdf/2501.11223v5#page=11) | §4.4, Models |
| Reasoning Blueprint | paper-4 | 20 | [22](https://arxiv.org/pdf/2501.11223v5#page=22) | §9.3, Design trade-offs |
| Long Chain of Thought | paper-8 | 8 | [7](https://arxiv.org/pdf/2502.03373v1#page=7) | §5.2 · WebInstruct filtering and verifiers |
| GPQA | paper-6 | 10 | [20](https://arxiv.org/pdf/2311.12022v1#page=20) | Appendix · Table 7, abstention rates |

## Independent reports

The first and last guide names identify each batch. Open the range to read the source checks, examples and findings.

| Report | First guide | Last guide | Rechecked |
| --- | --- | --- | --- |
| [001-006](astra/001-006.md) | The Transformer | PPO | 6 of 6 |
| [007-014](astra/007-014.md) | Information theory | Word2Vec | 8 of 8 |
| [015-022](astra/015-022.md) | GloVe | CLIP | 8 of 8 |
| [023-030](astra/023-030.md) | Latent diffusion | MAML | 8 of 8 |
| [031-038](astra/031-038.md) | Prototypical networks | Chain-of-thought prompting | 8 of 8 |
| [039-046](astra/039-046.md) | The Dartmouth proposal | Chinchilla | 8 of 8 |
| [047-052](astra/047-052.md) | Asynchronous reinforcement learning | ReAct | 6 of 6 |
| [053-057](astra/053-057.md) | Language model scaling laws | Statistical learning | 5 of 5 |
| [058-063](astra/058-063.md) | GPT-1 | GPT-4 | 6 of 6 |
| [064-067](astra/064-067.md) | Deliberative Alignment | Data-Constrained Scaling | 4 of 4 |
| [068-071](astra/068-071.md) | LLaMA | Mistral 7B | 4 of 4 |
| [072-075](astra/072-075.md) | Mixtral | DeepSeek-R1 | 4 of 4 |
| [076-079](astra/076-079.md) | Qwen3 | FlashAttention-2 | 4 of 4 |
| [080-083](astra/080-083.md) | Grouped-Query Attention | Ring Attention | 4 of 4 |
| [084-087](astra/084-087.md) | ModernBERT | GRPO | 4 of 4 |
| [088-091](astra/088-091.md) | SPIN | Zero-Shot CoT | 4 of 4 |
| [092-095](astra/092-095.md) | Tree of Thoughts | Scaling Test-Time Compute | 4 of 4 |
| [096-099](astra/096-099.md) | STaR | Prefix-Tuning | 4 of 4 |
| [100-103](astra/100-103.md) | A Guide to PEFT | ColBERT | 4 of 4 |
| [104-107](astra/104-107.md) | GraphRAG | Extrinsic Hallucinations | 4 of 4 |
| [108-111](astra/108-111.md) | Toolformer | SWE-bench | 4 of 4 |
| [112-115](astra/112-115.md) | SWE-agent | StarCoder | 4 of 4 |
| [116-119](astra/116-119.md) | DeepSeek-Coder | AlphaCodium | 4 of 4 |
| [120-123](astra/120-123.md) | LLaVA | Pixtral 12B | 4 of 4 |
| [124-127](astra/124-127.md) | Molmo | LongBench v2 | 4 of 4 |
| [128-131](astra/128-131.md) | Self-Route | Reasoning Blueprint | 4 of 4 |
| [132-135](astra/132-135.md) | s1 | Long Chain of Thought | 4 of 4 |
| [136-139](astra/136-139.md) | GPTQ | Speculative Decoding | 4 of 4 |
| [140-145](astra/140-145.md) | Medusa | On the Measure of Intelligence | 6 of 6 |
