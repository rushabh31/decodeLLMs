# Scaling Laws for Neural Language Models

[Kaplan, McCandlish et al., arXiv 2001.08361v1](https://arxiv.org/pdf/2001.08361v1), 23 January 2020, 30 sheets. N counts non-embedding parameters. Dataset size and tokens processed can differ. Test loss is next-token cross-entropy in nats. Source locations below refer to this edition. The figures in the guide are original diagrams or calculations from the equations. No data were digitized.

## Numerical checks

- §§2–3, pp. 6–9. 20.3M WebText2 documents, 22.9B tokens before the 0.66B held-out allocation. Vocabulary 50,257. Typical context 1,024. Table 1 motivates 6NBS by using a 2N forward approximation and twice that work for gradients.
- The cup, probabilities and run sizes are invented. At 25%, −ln(0.25) = 1.386 nats. Our training rectangle covers 6 × 10⁸ × 10⁹ = 6 × 10¹⁷ FLOPs. The three model shapes give 12nd² = 50,331,648 each. Lookup sizes equal 51,281d.
- Tables 2, 3 and 5 are separate fits. Use (8.8 × 10¹³/N)⁰·⁰⁷⁶ for size alone. For early-stopped finite data use [(6.4 × 10¹³/N)^(0.076/0.103) + 1.8 × 10¹³/D]^0.103. At N = 100M the latter predicts 2.957 for D = 1B and 2.775 for D = 20B.
- Table 3 gives an adjusted step target of 2,100 / [3.1 − (6.5 × 10¹³/N)^0.077]^(1/0.76). It falls from about 10,366 to 3,158 between 100M and 900M parameters. That does not imply lower work per update.
- The fixed-batch and corrected intercepts differ across Figure 13, §3 and Table 5. The comparative diagrams use ratios, eliminating the intercepts. Table 6 gives 0.27 for the token exponent, while Equation 6.7 prints 0.26 with a different scale. The guide uses Table 6 for calculations and calls the extrapolation approximate.
- Equations B.16–17 at relative size r give relative updates [1 + 10(1 − r^−0.076)]^(−1/0.76). Multiply by r to get relative compute. At r = 2.2, the estimates are 0.55× updates and 1.20× work. Figure 12 is the relevant drawing despite the placeholder cross-references on p. 22.
- §6.3 and Appendix C distinguish an inconsistent extrapolation from a measured entropy limit. For the later re-evaluation see [Hoffmann et al., §§2–3](https://arxiv.org/pdf/2203.15556v1#page=4).

## Figure review

| Figure · sheet | Guide topic | What the reader should see |
| --- | --- | --- |
| 1 · 3 | 1 | Compare model, data and compute powers under different constraints. The exercise shows adjusted compute. |
| 2 · 4 | 7 | Larger models cross a horizontal target with fewer updates. |
| 3 · 4 | 8 | Split nine orders of work into model, batch and step growth. |
| 4 · 5 | 5, 7 | Left varies distinct data, right follows learning curves. The constants come from different fits. |
| 5 · 8 | 2 | Vary shape while preserving approximate layer count in parameters. The feed-forward ratio and head dimension comparisons also concern shape. |
| 6 · 8 | 2 | Include and exclude lookups when comparing widths. |
| 7 · 9 | 3 | The loss gap across architectures is more visible later in context. The source labels this figure without a descriptive caption. |
| 8 · 10 | 4 | Compare transfer by size and by source performance. The 0.35-nat offset is illustrative. |
| 9 · 11 | 5 | The joint curve levels off with fixed D. Normalizing by the infinite-data limit reveals the shared penalty. |
| 10 · 12 | 6 | A changing loss target shifts the critical batch, compared with gradient noise estimates. |
| 11 · 14 | 8 | Equal work and equal updates are different comparisons. |
| 12 · 15 | 8 | The left and right panels show excess work and relative steps, respectively. |
| 13 · 15 | 8 | Compare fixed and corrected batch slopes. |
| 14 · 16 | 8 | Model size rises quickly while minimum steps rise slowly. |
| 15 · 17 | 9 | Illustrative starting losses of 3 and 2.45 nats expose the contradiction. |
| 16 · 23 | 5, 7 | A schematic held-out minimum and the step lower bound differ from a training gap. |
| 17 · 24 | 2 | Repeated use changes work without requiring new stored weights. |
| 18 · 24 | 6 | Normalize the two scans by their critical batches. |
| 19 · 24 | 7 | Distinguish minimum steps and sample efficiency at fixed loss. |
| 20 · 25 | 3 | Separate position and training stage when comparing token loss. |
| 21 · 25 | 3 | Eight-token training can favor early positions. |
| 22 · 26 | 7 | Compare schematic decay shapes. The 3M runs kept a nonzero endpoint. |
| 23 · 26 | 1 | The constructed logarithmic alternative matches only the first doubling. |
| 24 · 27 | 4 | Compare depths after conditioning on source loss. Note the Internet Books exception. |
