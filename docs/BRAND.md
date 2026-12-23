# decodeLLMs brand and campaign assets

Use [the brand kit](https://decodellms.com/branding) to download artwork, [the launch page](https://decodellms.com/launch) to present the wordmark animation, and [the marketing page](https://decodellms.com/marketing) to introduce the library to new readers.

## Identity

Write **decodeLLMs** with a lowercase d and upright letters throughout. Keep the ink “decode”, iris “LLMs” and three overlapping tokens together. Leave at least one pale yellow token of clear space around the wordmark. Use the dark-background artwork with light lettering on dark surfaces. At favicon sizes use the three tokens alone. Use Public Sans for prose and headings and IBM Plex Mono for numerical readouts. Keep Caveat at weight 600 for handwritten prompts, section dividers and diagram notes. Use iris (#6141C8) on light backgrounds and light violet (#C1ADFF) in dark mode. Place the mark beside the lesson’s actual architecture.

In the header, a pale yellow token opens into three layers over 1.6 seconds. The letters stay still. The motion plays once on load and can replay on hover or keyboard focus. In the introduction, the two words in “Birds fly” feed a self-attention block that produces the row for “fly.” The final credit enters after 2.15 seconds. Both animations show the finished artwork immediately when reduced motion is enabled.

The [downloadable kit](https://decodellms.com/decodeLLMs-brand.zip) contains still and animated SVGs for the wordmark and icon. Choose the default artwork for light surfaces or the `-dark` variant for dark surfaces. Files ending in `-motion.svg` animate once. The kit also includes the intro, its still poster, the worked attention diagram, social artwork, color values, web fonts and their licenses. The `covers/` folder contains one SVG per guide. Find the matching question and public URL in `covers/index.txt`. The `fonts/` folder includes both Public Sans weights, IBM Plex Mono and Caveat (`pen.woff2`).

## Handwriting in a guide

Use Caveat for a short instruction a teacher could write beside a picture. Put one purple question above the main drawing in each step. Point to a named word, bar or value with the curved arrow. Keep long explanations in Public Sans and use a dotted underline to identify a word with a definition. In dark mode, check the violet lettering and arrows against the page background. Keep the fox and animated title illustrations independent of the lesson typography.

## Publishing

- For link previews, use the wide 1200 × 630 PNG. For feeds, export a square 1080 × 1080 or portrait 1080 × 1350 PNG from the kit.
- Describe the approachable idea behind a specific paper and give the reader something to try. Link to the guide or the interactive marketing page. Label invented examples.
- The built HTML files embed their own styles, scripts, artwork and fonts. They can be opened separately. Library and paper links lead to the public site. A local file may show a manual copy prompt if the browser blocks clipboard access.
- For paper layout, illustration semantics and source verification, follow [the architecture specification](ARCHITECTURE.md) and [the illustrated paper design system](DESIGN-SYSTEM.md).

## Updating the artwork

Run `npm run build`. The builder writes the three HTMLs, logo, animation, poster, social preview and asset ZIP into `dist/`. The artwork is in `src/identity.mjs`. Keep token animation in `src/stack.css` so the website and exported SVGs use identical timing. Header sizing and replay live in `src/identity.css` and `src/identity.js`. The campaign and asset downloads are in `src/studio.mjs`, `src/studio.css` and `src/studio.js`. The attention demo and closing logo use `src/marketing.css` and `src/marketing.js`. The library and marketing page share the [reading fox](../src/fox.mjs) and its [animation](../src/fox.css). Preserve both when editing lesson text. The downloadable kit includes a separate [numerical attention example](../src/feature.mjs). The 57.9% belongs to the four-position teaching example. The [two-word introduction](../src/identity.mjs) illustrates access and makes no numerical claim.

The exported wordmarks and social posts use letter outlines so they look the same without installed fonts. To change the letter outlines, install Python packages `fonttools` and `brotli`, edit the word list if needed, then run `python3 tools/lettering.py`. The source fonts are licensed under the SIL Open Font License.

After a change to the wide artwork, run `npm run build`, then `python3 qa/brand.py dist --write-share` to refresh `src/share.png`. Run `npm test` before publishing from a clean checkout.
