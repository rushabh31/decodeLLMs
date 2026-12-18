# Language paper research

## Word2Vec

- Tomas Mikolov, Kai Chen, Greg Corrado, and Jeffrey Dean, *Efficient Estimation of Word Representations in Vector Space*, 2013. Downloaded the authors’ [arXiv v3 PDF](https://arxiv.org/pdf/1301.3781v3) and extracted it with `pdftotext -layout`.
- Sections 3.1–3.2 and Figure 1, PDF pages 4–5, show the CBOW and skip-gram flows. CBOW averages context projections. Skip-gram classifies surrounding words given the center, and randomly varies the window so distant words are sampled less. The guide’s sentence and two window widths are illustrative.
- Section 4 and Table 1, PDF pages 5–6, explain cosine-nearest analogy inference, five semantic and nine syntactic categories, 8,869 semantic and 10,675 syntactic questions, and exact expected-word scoring. Table 8, PDF page 10, gives `Paris − France + Italy = Rome` as an example. The guide uses the inverse country-pair direction and an invented two-dimensional cosine sketch.
- Table 3, PDF page 7, compares models trained on the same data with 640-dimensional vectors. CBOW semantic/syntactic accuracy was 24%/64%, and skip-gram was 55%/59%. The comparison uses the semantic-syntactic test columns. The table’s third data column is a separate MSR test.

## GloVe

- Jeffrey Pennington, Richard Socher, and Christopher D. Manning, *GloVe: Global Vectors for Word Representation*, EMNLP 2014, pp. 1532–1543. The repository’s Stanford PDF returned HTTP 503. Downloaded the same published paper from the [ACL Anthology](https://aclanthology.org/D14-1162.pdf).
- Section 3 and Table 1, PDF pages 2–3 (pp. 1533–1534), define word-context counts and their row normalization. On the six-billion-token corpus, the printed ice/steam ratios are 8.9 for solid, 0.085 for gas, 1.36 for water, and 0.96 for fashion. Use printed ratios because probabilities are rounded independently. The sentence windows and count grid in the guide are invented.
- Equations 7–9 and Figure 1, PDF page 4 (p. 1535), define weighted log-count regression. The published error weight is `(x / 100)^0.75` below a count of 100 and 1 above. The two roles each have a learned vector and bias. Section 4.2, PDF page 8 (p. 1539), discusses summing the target and context vectors for the final representation.
- Table 2, PDF page 6 (p. 1537), compares 300-dimensional runs on six billion tokens. GloVe 71.7% overall, authors’ skip-gram run 69.1%, authors’ CBOW run 65.7%. These are table rows with the same corpus size and vector dimension. The guide uses the authors’ analogy convention of a vector difference added to a new starting word.

## ELMo

- Matthew E. Peters, Mark Neumann, Mohit Iyyer, Matt Gardner, Christopher Clark, Kenton Lee, and Luke Zettlemoyer, *Deep Contextualized Word Representations*, NAACL 2018. Used [arXiv v2](https://arxiv.org/pdf/1802.05365v2).
- Sections 3.1–3.4 and Equation 1, PDF pages 2–4, describe separate left-to-right and right-to-left LSTMs, character-based token encoding, two contextual layers, a normalized task-specific layer mix and overall scale gamma. For supervised use the pretrained biLM is frozen, though Section 3.4 also discusses domain adaptation before task training. Sentence map and feature mix in the guide are illustrative.
- Table 4 and Section 5.3, PDF page 7, compare the GloVe neighbors of “play” to contextual matches from baseball and theater sentences. Tables 5 and 6, PDF page 7, probe word-sense disambiguation and part-of-speech tagging. Figure 2, PDF page 8, visualizes genuine learned layer weights for downstream tasks. The lower contextual layer does better on the part-of-speech probe and the upper on word senses.
- Table 1, PDF page 5, compares each author baseline with its ELMo enhancement. SQuAD test word-overlap F1 was 81.1 to 85.8. SNLI test accuracy was 88.0 to 88.7. These are single-model scores and the metrics differ across tasks.

## RAG

- Patrick Lewis, Ethan Perez, Aleksandra Piktus et al., *Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks*, NeurIPS 2020. Used [arXiv v4 PDF](https://arxiv.org/pdf/2005.11401v4), revised 2021. The guide uses the repository’s 2020 paper year.
- Figure 1 and Sections 2.1–2.4, PDF pages 2–4, give the retriever and generator design, dot product ranking, top-k truncation, passage-conditioned prediction and marginalization. The retriever is initialized from DPR, uses separately encoded queries and documents, and keeps the document encoder frozen during RAG fine-tuning. The BART-large generator receives a query concatenated with one passage at a time.
- The paper’s Figure 2, PDF page 7, visualizes RAG-Token’s changing document posteriors using a Hemingway example. Figure 3, PDF page 8, compares performance and retrieval recall as more documents are retrieved. The Titan snippets, rankings, priors and next-word probabilities are invented. In the toy RAG-Token calculation the mixes are `0.6 × 0.9 + 0.4 × 0.2 = 0.62` and `0.6 × 0.2 + 0.4 × 0.9 = 0.48`.
- Table 1 and Section 4.1, PDF pages 5–6, show Natural Questions test exact match of 36.6% for closed-book T5-11B+SSM, 41.5% for DPR, 44.1% for RAG-Token and 44.5% for RAG-Sequence. Section 3.1 specifies exact match. Reference normalization is the standard open-QA metric used in the DPR evaluation cited by the paper.

## LoRA

- Edward J. Hu, Yelong Shen, Phillip Wallis et al., *LoRA: Low-Rank Adaptation of Large Language Models*, [arXiv v2 PDF](https://arxiv.org/pdf/2106.09685v2), 2021. Later ICLR publication in 2022. The guide uses the repository’s 2021 paper year.
- Figure 1 and Section 4.1, PDF pages 1 and 4–5, give the frozen base, update `BA`, inner dimension r, Gaussian start for A and a zero start for B, scaling by `alpha / r`, and weight merging. The factors hold `r(d + k)` entries. The 6×6 diagram and role-specific help-desk branches are invented. The rank limit constrains the number of independent output directions of the update.
- Section 4.2, PDF page 5, discusses specializing attention projection matrices and warns of the limits of mixing adapters in a batch when weights have been merged. Section 5.5, Table 4 and Figure 2, PDF page 8, compare GPT-3 175B adaptation methods.
- Table 4 reports full fine-tuning at 175,255.8 million trainable parameters and SAMSum ROUGE-L 44.5, versus the 37.7 million LoRA row at 45.1. The 4.7 million LoRA row is a separate run. Table 4 lists typical SAMSum ROUGE-L fluctuations of about ±0.1 across random seeds.

## GPT-3

- Tom B. Brown, Benjamin Mann, Nick Ryder et al., *Language Models are Few-Shot Learners*, NeurIPS 2020. Used the authors’ [arXiv v4 PDF](https://arxiv.org/pdf/2005.14165v4).
- Figures 1.1 and 2.1, PDF pages 3 and 7, contrast pretraining with in-context task learning and show zero-, one- and few-shot formats. Section 2 states few-shot prompts typically used 10–100 demonstrations within a 2,048-token context. Table 2.1, PDF page 8, describes all eight sizes from 125 million through 175 billion parameters. Figure G.21, PDF page 56, shows an authentic LAMBADA test prompt. The shorter demonstration in the guide is invented.
- Table 3.2 and Figure 3.2, PDF page 12, show LAMBADA 175B accuracies 76.2%, 72.5%, and 86.4% for zero-, one-, and few-shot. Section 3.1.2 explains the zero-shot versus blank-based prompt-format change. Appendix Table H.1, PDF page 63, gives LAMBADA 125M accuracies 42.7%, 22.0%, and 22.0%, and 2.7B accuracies 67.1%, 61.1%, and 78.1%. The few-shot K column is 15. Table 3.2 also reports 78.9% zero-shot and 79.3% few-shot on HellaSwag, versus 85.6% previous best.
- Section 4 and Figure 4.2, PDF pages 31–33, discuss potential contamination and the effect of filtering. Appendix Table C.1 on PDF page 45 gives LAMBADA few-shot full 86.4%, overlap-flagged 86.9% and clean 86.0%. The authors observed likely genuine overlap and noted that filtering might also change the example distribution.
