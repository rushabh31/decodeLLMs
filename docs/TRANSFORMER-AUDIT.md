# Attention Is All You Need · Source and teaching audit

**Astra · decodeLLMs**

The opening guide explains how a translation is produced. The second part now asks why the architecture was chosen, what was trained, how the authors tested it, and which claims survive a closer look at the evidence. Each of the 12 original sections keeps its number. The 12 new sections add five teaching figures, four interactive controls and nine tables.

## Source and scope

The reference edition is [Vaswani et al., arXiv 1706.03762v5, December 2017](https://arxiv.org/pdf/1706.03762v5). Page numbers below count PDF sheets from one. The article links to this edition because pagination changes in [v7](https://arxiv.org/pdf/1706.03762v7). For example, Table 4 moves from page 9 to page 10. The 2017 publication year stays unchanged.

I compared the guide with the text, equations, tables, footnotes and appendix of the 15-page paper. I inspected the original table layouts and the attention visualizations to check row groupings, head labels and the distinction between an author observation and a teaching example. I also checked the conflicting French score against v7.

**Reading key.** S1–S12 refer to the opening sections in [papers/attention.mjs](../papers/attention.mjs), with HTML anchors `#step-1` through `#step-12`. D1–D12 refer to [Inside the paper](../depth/attention.mjs), anchored at `#paper-1` through `#paper-12`. The mapping covers the paper’s scientific content. It does not reproduce the bibliography, authorship notes, or every numerical cell. The guide’s examples and drawings are original teaching aids.

## What needed repair

| Finding in the previous guide | Resolution |
| --- | --- |
| The reader saw a working translation before learning the bottleneck earlier systems faced. | D1 compares information routes and parallel depth separately from total work. It distinguishes the earlier uses of attention from the Transformer’s contribution. |
| The first position control added a hand-designed linear offset. | S2 now calculates the actual first sine and cosine pair, converting word number to zero-based index. D5 adds a second frequency and the offset identity. |
| A head’s weighted sum could be mistaken for the entire updated token row. | S6 labels the result as a single head output. D3 traces the shapes through projection, concatenation and the three uses of attention. |
| The second shortcut drawing ran into the outgoing path. Normalization and feed-forward operations were named but left unworked. | S8 separates the incoming branch and outgoing arrow. D4 computes a two-layer example and its subsequent addition and normalization. |
| The output example implicitly encouraged maximal confidence in the reference token. | S11 introduces the paper’s softened target. D7 compares actual losses under a toy smoothing rule and connects this to Table 3(D). |
| The German test result carried nearly the entire empirical argument. | D6–D11 add data, optimization, regularization, inference, both translation tasks, ablations and parsing, distinguishing training, development and test conditions. |
| Attention diagrams could be read as proof of a learned grammatical rule. | S3 distinguishes the invented arcs and the shorter score exercise. D12 returns to Figures 3–5 and explains what a weight cannot establish on its own. |

## Source-to-guide map

### Motivation and architecture

| Primary location | Guide | What the learner should be able to explain |
| --- | --- | --- |
| Abstract and §1, pp. 1–2 | S1, D1, D9, D11 | The sequence-to-sequence task, the within-example dependency chain and the two kinds of empirical evaluation. |
| §2, p. 2 | D1 | Earlier attention, recurrent memory, local convolutions and dilated paths. Why direct access to distant positions changes the learning problem. |
| §3 overview and Figure 1, pp. 2–3 | S1, S8–S11 | How source rows become encoder outputs and how the decoder conditions on a growing prefix. |
| §3.1, p. 3 | S8–S10, D3–D4 | Six layers in each translation stack, two encoder and three decoder sublayers, post-add normalization, shifted labels and masking. |
| §3.2, p. 3 | S3–S6 | A score chooses how strongly to weight a value. The value determines what is actually contributed. |
| §3.2.1, Figure 2 left, Equation 1 and note 4, p. 4 | S4–S7, D2 | Query–key products, scaling by √dₖ, softmax by row, multiplication by V, the independent-component variance argument and additive attention. |
| §3.2.2, Figure 2 right, pp. 4–5 | S7, D3 | Separate projections, eight 64-wide heads, concatenation, output projection and a comparable overall representation width. |
| §3.2.3, p. 5 | S9–S10, D3 | Which rows provide Q, K and V. The 6 × 6 encoder map, 4 × 4 masked map and 4 × 6 cross-attention map in the exercise. |
| §3.3, Equation 2, p. 5 | S8, D4 | Two learned transformations and a ReLU, shared across positions with different weights across layers. Distinguish the FFN output from the residual sum. |
| §3.4, p. 5 | S2, S11, D5 | Shared source and target embeddings and vocabulary projection. Input multiplication by √d_model. Token probabilities and attention weights sum over different things. |
| §3.5, pp. 5–6 | S2, D5, D10 | Paired sinusoidal coordinates, geometric spacing, relative offset intuition, the learned alternative and the limits of the claimed extrapolation benefit. |
| §4 and Table 1, pp. 6–7 | S12, D1, D12 | Work, sequential operations and maximum path length for four mechanisms. Contiguous, dilated and separable convolutions. The cost of restricting attention. |

### Training and evaluation

| Primary location | Guide | What to check |
| --- | --- | --- |
| §5.1, p. 7 | D6 | WMT data sizes, different subword vocabularies, length grouping and approximate source and target token counts per batch. |
| §5.2, p. 7 | D9 | Eight P100s, update times, totals and elapsed training. A training-cost estimate cannot determine serving latency. |
| §5.3 and Equation 3, p. 7 | D6 | Adam settings, the two branches of the learning-rate rule, the 4,000-step crossover and the factor-of-two decline by step 16,000. |
| §5.4, pp. 7–8 | S11, D7, D9 | Dropout on sublayer outputs and embedding-plus-position sums. Smoothing and the difference between reference-token surprise and translation quality. |
| §6.1 and Table 2, p. 8 | S12, D8–D9 | Beam width, length adjustment, maximum output length, early stopping, checkpoint averaging, all reported BLEU pairs, selected costs and the French dropout exception. |
| §6.2 and Table 3, pp. 8–9 | D7, D10 | The development split and lack of checkpoint averaging. All A–E settings and BLEU results, plus key perplexity and model size comparisons. |
| §6.3 and Table 4, pp. 9–10 | D11 | A bracketed tree, labeled phrase F1, WSJ training versus extra data, vocabulary changes, tuning on section 22 and testing on section 23. The table includes each parser row. |
| §7, p. 10 | D1, D12 | The study’s scope and the authors’ open problems around new media, restricted attention and sequential generation. |
| References, pp. 10–12 | D1, D2, D8–D11 | Antecedents and comparisons are identified by method or author. The linked paper supplies its full bibliography. |
| Attention visualizations, Figures 3–5, pp. 13–15 | S3, D12 | Long-range links from “making,” the “its” query in heads 5 and 6, and two further patterns from encoder layer five. The plots show examples, without a causal intervention. |

## Interpret the evidence carefully

**English-to-French BLEU.** The abstract and Table 2 say 41.8. Section 6.1 says 41.0. Both readings occur in v5 and v7. The guide transcribes 41.8 in the table and gives the alternative in the following paragraph. Both exceed 40.56 for the strongest earlier single system listed. Only 41.8 exceeds 41.29 for the earlier ConvS2S ensemble. There is no basis here for silently choosing one as a corrected score.

**Constituency parsing.** The prose on page 10 singles out a recurrent neural network grammar as the exception to the Transformer’s lead. Table 4 lists both 93.0 for the multi-task model and 93.3 for the generative parser, above 92.7 for the semi-supervised Transformer. D11 retains those comparison categories. The WSJ-only Transformer also trails the WSJ-only Dyer entry, 91.3 versus 91.7.

**Ablations.** The 25.8 base score in Table 3 uses newstest2013 with no checkpoint averaging. The 27.3 in Table 2 uses newstest2014 with checkpoint averaging. Group A varies head count and width together. Group B narrows the key and query comparison while keeping value width fixed. Groups C–E cover depth and widths, dropout and smoothing, then learned positions. The big row changes multiple variables. These differences cannot isolate one universal best design.

**Counting work.** Table 1’s attention term describes pairwise mixing. It excludes other parts of the block. Table 2’s FLOP estimates use elapsed time, GPU count and an assumed sustained throughput. Neither establishes an exact runtime for a new device or sequence length.

## Numerical checks and handoff

| Exercise | Expected result |
| --- | --- |
| Token number 3 | Index 2 gives approximately [0.91, −0.42]. Add [0.8, 0.4] to obtain [1.71, −0.02]. |
| Four allowed positions | With scores [0, 1, 0.5, 2], the head output rounds to [1.24, 0.43]. With final score 0 it becomes [0.47, 0.85]. |
| Clock pair 64 | 10000 raised to 128/512 is 10. The angular step is 0.1 radians and its period is about 62.83 positions. |
| Base learning rate | About 0.0006988 at step 4,000 and 0.0003494 at step 16,000. |
| Smoothed loss | For target [0.90, 0.05, 0.05], the two example predictions yield approximately 0.394 and 0.539 natural-log units. |
| Beam exercise | 0.60 × 0.40 equals 0.24. The alternative ties when 0.40 × 0.60 equals 0.24 and leads at 0.40 × 0.75. |
| Reported estimates | Base training takes an estimated 43,200 × 8 × 9.5 × 10¹² ≈ 3.3 × 10¹⁸ operations. German BLEU improves by 28.4 − 26.36 = 2.04 points. |

Use `npm run validate -- attention` for the module checks and `npm test` for the integrated build. For the editorial pass, the rendered guide was checked in Chromium at 320, 390, 768 and 1280 px. The SVG checks exercised 141 slider settings at each width, including the opening guide and the new figures. The nine tables fit their containers. These checks cover rendering and arithmetic examples. No translation model was retrained or benchmark reproduced.
