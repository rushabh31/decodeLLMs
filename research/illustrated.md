# The Illustrated Transformer · Reading companion

Jay Alammar, [27 June 2018](https://jalammar.github.io/illustrated-transformer/). This is a teaching essay with unnumbered images, including a July 2020 positional-encoding update and later course and book notices. The single document is recorded as one web page. The guide uses original wording, artwork, a different translation and independent calculations. It does not present the essay as a new empirical study.

| Essay section and illustration group | Where to look in the companion |
| --- | --- |
| A High-Level Look, translator, stacks and sublayers | Step 1 and topic 1. Separate complete source access from sequential output. |
| Bringing The Tensors Into The Picture and Now We’re Encoding!, embedding strips and paths | Step 2 and topic 1. A shared feed-forward function operates independently across rows. |
| Self-Attention at a High Level, pronoun links | Steps 3–4 and topic 3. The animal example motivates our invented Rosa sentence. |
| Self-Attention in Detail, projections, scores, scaling, values and sum | Steps 3–4 and topic 2. A self-link need not be largest. |
| Matrix Calculation of Self-Attention, projections and product | Topic 2. Compare (3,1) with (1,3) and normalize by row. |
| The Beast With Many Heads, separate projections, concatenation, output projection and superimposed heads | Topic 3. The base width is eight times 64. Two toy heads illustrate independent matches. |
| Representing The Order of The Sequence Using Positional Encoding, two heatmaps and update | Step 2 and topic 4. Compare channel order holding frequencies fixed. |
| The Residuals, addition and layer normalization | Topic 5. Ignore epsilon, learned scale and shift for the displayed calculation. |
| The Decoder Side, two animated generation stages | Steps 1 and 5, topic 6. Separate shifted input from reference. |
| The Final Linear and Softmax Layer and Recap Of Training, vocabulary and one-hot illustrations | Step 5 and topic 7. Three candidates instead of the essay’s six-token training example. |
| The Loss Function, target distributions, trained probabilities and search | Topics 7–8. Distinguish scalar cross-entropy from its logit gradient. |

For the base architecture and fixed sinusoidal formula see [Vaswani et al., §§3.1–3.5](https://arxiv.org/pdf/1706.03762v5#page=3). The numerical games here are independent. Position i adds [sin i, cos i] to [1, 0]. For eight channels the denominators are 1, 10, 100 and 1000. Softmax of [ln 2, 0, 0, 0] gives [0.4, 0.2, 0.2, 0.2], so [3, 0], [0, 1], [1, 1], [0, 2] mix to [1.4, 0.8]. The other attention rows and the second head are invented. The toy output softmax gives e/(e+2) ≈ 57.6%. For “su tren” to beat “el tren” requires 0.6p > 0.4 × 0.9, or p > 0.6. Neither decoder exercise is a measurement of translation quality.
