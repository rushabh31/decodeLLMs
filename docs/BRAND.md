# decodeLLMs brand and campaign assets

Use [the brand kit](https://decodellms.com/branding) to download artwork, [the launch page](https://decodellms.com/launch) to present the wordmark animation, and [the marketing page](https://decodellms.com/marketing) to introduce the library to new readers.

## Identity

Write **decodeLLMs** with a lowercase d. Keep the ink stem, upright violet suffix and golden blank together. Leave at least one blank tile of space around the wordmark. Use the light lettering variant on dark surfaces. At very small sizes use the stacked paper icon. The reading fox belongs in illustrations where it has enough space for the book and glasses to remain legible.

The blank comes from the original course sentence “The cat sat on the ___”. In the introduction, the answer arrives before the tiles separate and reveal the name. The six tokens, curved lines and nine letter movements recall the old course. The visual language uses the library’s DM Sans, Caveat, violet, warm gold and mint. The animation runs once. Readers can replay it, and a reduced-motion preference reveals the final illustration immediately. The SVG is self-contained and has a matching poster.

## Publishing

- For link previews, use the wide 1200 × 630 PNG. For feeds, export a square 1080 × 1080 or portrait 1080 × 1350 PNG from the kit.
- Describe the approachable idea behind a specific paper and give the reader something to try. Link to the guide or the interactive marketing page. Label invented examples.
- The built HTML files embed their own styles, scripts, artwork and fonts. They can be opened separately. Library and paper links lead to the public site. A local file may show a manual copy prompt if the browser blocks clipboard access.
- For paper layout, illustration semantics and source verification, follow [the illustrated paper design system](DESIGN-SYSTEM.md).

## Updating the artwork

Run `npm run build`. The builder writes the three HTMLs, logo, animation, poster, social preview and asset ZIP into `dist/`. Source artwork and animation are in `src/identity.mjs` and `src/identity.css`. The campaign and asset downloads are in `src/studio.mjs`, `src/studio.css` and `src/studio.js`. The fox comes from `src/home.mjs`.

The exported SVGs use letter outlines so they look the same without installed fonts. To change the letter outlines, install Python packages `fonttools` and `brotli`, edit the word list if needed, then run `python3 tools/lettering.py`. The source fonts are licensed under the SIL Open Font License.

After a change to the wide artwork, run `npm run build`, then `python3 qa/brand.py dist --write-share` to refresh `src/share.png`. Run `npm test` before publishing from a clean checkout.
