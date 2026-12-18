# Training Compute-Optimal Large Language Models

Hoffmann, Borgeaud, Mensch et al., [arXiv 2203.15556v1](https://arxiv.org/pdf/2203.15556v1), 29 March 2022. The footer has a later copyright date. The source inventory uses the 36 PDF sheets, including seven numbered appendix figures. All teaching graphics are original. No empirical curve coordinates were inferred.

## What the examples assume

- §§1–3, pp. 1–8. For a dense next-token model, compare smoothed final training loss under the same operation budget. Less than one corpus pass motivates its use as a test-loss proxy for the fitting runs. Method 1 smooths and interpolates trajectories. Method 2 fits separate parabolas at nine costs. Method 3 fits a robust loss surface. These methods reuse data, so they are not three independent replications.
- The opening rectangle uses 70B × 1.4T × 6 = 5.88 × 10²³ operations. Dividing by 6 × 280B gives 350B tokens. Table 1 lists Gopher at 300B, giving 5.04 × 10²³ by the shortcut. Figure 2 uses a 5.76 × 10²³ reference. Appendix F discusses 6.3 × 10²³ compared with 5.76 × 10²³. Preserve the authors’ compute-matched description and keep these estimates separate.
- The “door” sentence, the five-point valley, the 1B × 20B starting rectangle and the three crossing curves are constructed examples. For the latter, losses in arbitrary units are 1 + 0.8/(1+t/2), 0.45 + 2.25/(1+t/2) and 4.8/(1+t/2). The best curve changes between settings 3–4 and 9–10.
- Equation 10, p. 25. At 10⁹ parameters and 2 × 10¹⁰ tokens, 1.69 + 406.4/N^0.34 + 410.7/D^0.28 ≈ 2.580 nats. The rounded exponents imply size power 0.28/0.62 ≈ 0.452. Use Table 2 for the reported coefficient 0.46 and its printed resampling range. Do not force the rounded equation to reproduce it.
- Table 3 gives 3.7T tokens for a 175B model and 5.9T for 280B. Nearby prose gives over 4.2T and 6.8T respectively. Table A3 gives separate projections by method. The guide names the approach and table rather than combining the estimates.
- §4.1 and Appendices A, F, G and J. Gopher and Chinchilla differ in size, training duration, tokenizer, data mixture, precision and optimizer. At 1.4T tokens Table A1 records repeated use of two subsets, even though the complete corpus is larger. Table A9 lists configurations from 44M to 16,183M. The text’s 70M to 10B range describes the first analysis.
- §§4.2.3–4.2.7 and Appendices H–I. Use exact match on the named QA split, the given prompt size and zero-shot accuracy for the pronoun audit. Table 8 shows a PIQA tie at 81.8%. The unconditional Perspective API scores on p. 15 do not establish safety in prompted use. See the multi-sheet model card on pp. 31–34.

## Figure review

| Figure · PDF sheet | Topic | Reading key |
| --- | --- | --- |
| 1 · 2 | 6 | Compare predictions across methods using a fixed-size slice. The opening growth exercise compares the earlier slope. |
| 2 · 5 | 3 | The left panel selects the lowest observed curve. The other panels project size and training tokens from those winners. |
| 3 · 6 | 4 | Schematic valleys show where a size estimate comes from. The fitted exponents describe growth across the minima. |
| 4 · 7 | 5 | A fixed-cost slice through the fitted surface has a minimum. The controls use Equation 10. |
| 5 · 10 | 9 | Recompute all 19 decreases in bits per byte from Table A5, p. 30. Lower is better. |
| 6 · 12 | 10 | Inspect each of 57 five-shot MMLU subjects from Table A6, p. 31. |
| 7 · 13 | 10 | Inspect all 62 BIG-bench tasks from Table A7, p. 35. |
| A1 · 23 | 2 | Six cycle choices at two horizons. Illustrate the post-warmup rate with 0.55 + 0.45 cos(π / cycle multiple). |
| A2 · 23 | 4 | Four equal-cost profiles for each of C4 and GitHub. Table A2 supplies both exponents. |
| A3 · 26 | 6 | Read the 10B comparison using Tables 3 and A3. The near-equal powers can yield distinct levels. |
| A4 · 27 | 7 | Compare 2.80B with 4.74B. Counts follow 10²¹/(6N) and 500,000-token batches. The final ordering comes from the figure. |
| A5 · 28 | 6 | A schematic bend changes extrapolation when only the first, middle or final third is used. |
| A6 · 29 | 8 | The 680M comparison tests four combinations of optimizer and weight copy. It includes training, WikiText-103 and C4 metrics. |
| A7 · 29 | 8 | Schematic crossing for Adam and AdamW near 80% progress, using footnote 8. The 417M and 1.4B comparisons also include WikiText-103 and LAMBADA. |

## Rechecking the benchmark plots

The arrays in [the illustration module](../visuals/chinchilla.mjs) preserve task identifiers and the two printed scores. Both accuracy plots use **percentage points** instead of the paper’s relative improvement axis. The Pile subtracts Chinchilla from Gopher because lower is better. The task selector follows printed rows across the two columns, while the overview sorts by gain.

| Printed scores | Chinchilla mean | Gopher mean | Chinchilla wins / ties / losses |
| --- | --- | --- | --- |
| Table A6, 57 rows | 67.64386 | 60.61228 | 51 / 2 / 4 |
| Table A7, 62 rows | 64.52419 | 54.39516 | 58 / 0 / 4 |

These are arithmetic means of the displayed accuracies with equal weight per task. Table 6 reports 67.6 and 60.0 on MMLU. Section 4.2.4 reports 65.1 and 54.4 on BIG-bench. The guide preserves the headline values and identifies the nonmatching means without guessing why they differ.
