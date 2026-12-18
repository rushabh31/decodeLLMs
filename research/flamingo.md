# Flamingo: a Visual Language Model for Few-Shot Learning

Jean-Baptiste Alayrac, Jeff Donahue, Pauline Luc, Antoine Miech, and colleagues. The 66-sheet arXiv v1 is dated 29 April 2022, with internal manuscript date 28 April. The appendix extends to sheet 66. [Primary paper](https://arxiv.org/abs/2204.14198v1) · [PDF](https://arxiv.org/pdf/2204.14198v1)

The garden photographs, outputs, probabilities, feature-grid sizes and other walkthrough examples are original illustrations. Results attributed to Table 3 and Table 7 reproduce reported values under their respective settings. Approximate scaling trends are labeled as such.

| Figure · PDF sheet | Panel or mechanism checked |
| --- | --- |
| 1 · 2 | Selected 80B image and video input–output examples, including tasks demonstrated with several prior examples. |
| 2 · 3 | Comparison with task-fine-tuned references and the overview of few-shot results. The replot uses selected exact Table 3 rows. |
| 3 · 9 | Frozen vision backbone and frozen language decoder connected by trained visual resampling and interleaved cross-attention. |
| 4 · 11 | Learned temporal embeddings, flattening, learned queries, residual attention and feed-forward updates. Keys and values include both the visual array and latents. The drawing’s five outputs are schematic, and the real model uses 64. |
| 5 · 12 | Attention and feed-forward sublayers use separately learned tanh residual gates initialized at zero. |
| 6 · 13 | Text and image-marker preprocessing and causal visual routing to the most recent preceding visual item. |
| 7 · 14 | Example interleaved page, captioned image and captioned video mixture. ALIGN and LTIP are the two image-pair sources. |
| 8 · 16 | Support and query ordering, captioning and question-answering formats. The zero-shot format discussion continues on sheet 17. |
| 9 · 23 | Average relative performance by size and shot count. The animation uses exact OK-VQA values from Table 3 as a separately labeled example of the trend. |
| 10 · 31 | Selected single-image qualitative examples. |
| 11 · 32 | Selected interleaved visual dialogue, with the conditioning prompt in Appendix D. |
| 12 · 33 | Video questions with all sampled frames displayed. |
| 13 · 34 | Hallucinated answer, irrelevant prompt and ungrounded guess. The garden adaptation separates visible clues and unavailable answers. |
| 14 · 66 | Appendix plots for both attention and feed-forward absolute tanh gains during Flamingo-3B training. Gains tend to rise from zero. Depth trends cannot be interpreted as relative contribution without the activation scales. |

Equation 1 and §3.1.3 distinguish the conditional text likelihood from per-layer visual routing. Equation 2 and §4.1.4 specify weighted gradient accumulation. Table 1 reports 3.2B, 9.3B and 80B models. Table 3 caption says seven tasks outperform fine-tuned comparisons with 32 demonstrations, while §4.2.1 on the same sheet says six with up to 32. The guide preserves the discrepancy and cites task rows. Table 6 distinguishes results achieved after task-specific fine-tuning. Table 7 uses a short 3B four-shot ablation and a normalized seven-task average, unlike Figure 9’s main benchmark aggregate.

Appendix A explains dataset collection, datasheets, and uneven deduplication across sources. Appendix B details limitations of the research model. Appendix C describes contrastive pretraining, the benchmark subsets, and gate measurements. Section 6 and Table 8 discuss sensitivity, hallucinations, bias and context capacity. Benchmark scores and model outputs are neither a substitute for visual verification nor a fairness guarantee.
