# Inside the papers

Start with an illustrated guide or jump to a specific question. Each question has a companion source link. The page numbers count PDF sheets from the first page of the cited edition. Some PDF readers ignore the page link, so the section or figure label is included too.

34 papers · 196 deeper sections · 59 tables · 471 illustrations · 366 controls

An [index of the original figures](FIGURE-MAP.md) pairs each PDF page with its interactive illustration. The [visual review](VISUAL-REVIEW.md) explains the teaching goals.

These are teaching guides. Worked examples illustrate the methods. Experimental results come from the cited publications. See the [Transformer audit](TRANSFORMER-AUDIT.md) for a section-by-section comparison.

## Foundational Papers

### [Attention Is All You Need](https://decodellms.com/papers/attention)

Ashish Vaswani et al. · 2017 · [Original paper](https://arxiv.org/abs/1706.03762v5)

- [What did attention replace?](https://decodellms.com/papers/attention#paper-1) — [§§1–2, 4 · Table 1 · PDF p. 6](https://arxiv.org/pdf/1706.03762v5#page=6)
- [Why divide by eight before mixing?](https://decodellms.com/papers/attention#paper-2) — [§3.2.1 · Figure 2, Equation 1, note 4 · PDF p. 4](https://arxiv.org/pdf/1706.03762v5#page=4)
- [Where do all eight heads fit?](https://decodellms.com/papers/attention#paper-3) — [§§3.1–3.2.3 · Figures 1–2 · PDF p. 5](https://arxiv.org/pdf/1706.03762v5#page=5)
- [What happens inside the other half of the block?](https://decodellms.com/papers/attention#paper-4) — [§§3.1, 3.3 · Equation 2 · PDF p. 5](https://arxiv.org/pdf/1706.03762v5#page=5)
- [How can a word keep track of its position?](https://decodellms.com/papers/attention#paper-5) — [§§3.4–3.5 · Position equations · PDF p. 6](https://arxiv.org/pdf/1706.03762v5#page=6)
- [How did they train on millions of sentences?](https://decodellms.com/papers/attention#paper-6) — [§§5.1–5.3 · Equation 3 · PDF p. 7](https://arxiv.org/pdf/1706.03762v5#page=7)
- [Why train the model to leave room for doubt?](https://decodellms.com/papers/attention#paper-7) — [§§5.2, 5.4 · Table 3(D) · PDF p. 7](https://arxiv.org/pdf/1706.03762v5#page=7)
- [Can the second choice become the best translation?](https://decodellms.com/papers/attention#paper-8) — [§6.1 · Inference settings · PDF p. 8](https://arxiv.org/pdf/1706.03762v5#page=8)
- [How much computation bought that improvement?](https://decodellms.com/papers/attention#paper-9) — [§§5.2, 6.1 · Table 2, note 5 · PDF p. 8](https://arxiv.org/pdf/1706.03762v5#page=8)
- [Was eight the right number of heads?](https://decodellms.com/papers/attention#paper-10) — [§6.2 · Table 3, groups A–E · PDF p. 9](https://arxiv.org/pdf/1706.03762v5#page=9)
- [Could the decoder write a tree?](https://decodellms.com/papers/attention#paper-11) — [§6.3 · Table 4 · PDF p. 9](https://arxiv.org/pdf/1706.03762v5#page=9)
- [What do the colored lines actually show?](https://decodellms.com/papers/attention#paper-12) — [Appendix · Figures 3–5, §7 · PDF p. 13](https://arxiv.org/pdf/1706.03762v5#page=13)

### [A Mathematical Theory of Communication](https://decodellms.com/papers/shannon)

Claude E. Shannon · 1948 · [Original paper](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf)

- [Why do long blocks compress better?](https://decodellms.com/papers/shannon#paper-1) — [§7 · Theorems 3–4 · PDF p. 13](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf#page=13)
- [The channel can have a speed limit even without noise](https://decodellms.com/papers/shannon#paper-2) — [§§1, 8–9 · Theorems 1, 8 and 9 · PDF p. 16](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf#page=16)
- [Define information by what the receiver learns](https://decodellms.com/papers/shannon#paper-3) — [§§12–16 · Theorems 10–11 · PDF p. 20](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf#page=20)
- [Correct a flip without repeating every bit](https://decodellms.com/papers/shannon#paper-4) — [§17 · Hamming’s seven-symbol example · PDF p. 28](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf#page=28)
- [What changes when signals are continuous?](https://decodellms.com/papers/shannon#paper-5) — [§§19–24 · Table I · Theorem 16 · PDF p. 40](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf#page=40)
- [How much can a noisy analog radio carry?](https://decodellms.com/papers/shannon#paper-6) — [§§24–26 · Theorems 16–17 and 19–20 · PDF p. 43](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf#page=43)
- [How many bits buy an acceptable reconstruction?](https://decodellms.com/papers/shannon#paper-7) — [§§27–29 · Theorems 21–23 · PDF p. 50](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf#page=50)

### [Learning Representations by Back-Propagating Errors](https://decodellms.com/papers/backprop)

David E. Rumelhart, Geoffrey E. Hinton & Ronald J. Williams · 1986 · [Original paper](https://www.cs.toronto.edu/~hinton/absps/naturebp.pdf)

- [Why does a hidden unit make symmetry possible?](https://decodellms.com/papers/backprop#paper-1) — [Figure 1 · discussion on p. 535 · PDF p. 3](https://www.cs.toronto.edu/~hinton/absps/naturebp.pdf#page=3)
- [Add the slopes when a unit has two downstream effects](https://decodellms.com/papers/backprop#paper-2) — [Equations 5–7 · PDF p. 3](https://www.cs.toronto.edu/~hinton/absps/naturebp.pdf#page=3)
- [Why start with different weights, and why use momentum?](https://decodellms.com/papers/backprop#paper-3) — [Equations 8–9 · Figure 1 · PDF p. 3](https://www.cs.toronto.edu/~hinton/absps/naturebp.pdf#page=3)
- [Read the family-tree experiment as a generalization test](https://decodellms.com/papers/backprop#paper-4) — [Figures 2–4 · PDF p. 3](https://www.cs.toronto.edu/~hinton/absps/naturebp.pdf#page=3)
- [Reuse one weight over several time steps](https://decodellms.com/papers/backprop#paper-5) — [Figure 5 · Equations 5–7 · PDF p. 3](https://www.cs.toronto.edu/~hinton/absps/naturebp.pdf#page=3)

## Generative and Multimodal AI

### [Denoising Diffusion Probabilistic Models](https://decodellms.com/papers/diffusion)

Jonathan Ho, Ajay Jain and Pieter Abbeel · 2020 · [Original paper](https://arxiv.org/abs/2006.11239v2)

- [Why the training target is available](https://decodellms.com/papers/diffusion#paper-1) — [§2 · Equations 1–7 · PDF p. 3](https://arxiv.org/pdf/2006.11239v2#page=3)
- [A likelihood bound with three kinds of cost](https://decodellms.com/papers/diffusion#paper-2) — [§§2–3.1 · Equation 5 · PDF p. 3](https://arxiv.org/pdf/2006.11239v2#page=3)
- [Turn one noise prediction into a sample](https://decodellms.com/papers/diffusion#paper-3) — [§3.2 · Equation 11 and Algorithm 2 · PDF p. 4](https://arxiv.org/pdf/2006.11239v2#page=4)
- [Why denoising resembles following a slope](https://decodellms.com/papers/diffusion#paper-4) — [§§3.2–3.4 · Equations 12–14 · PDF p. 4](https://arxiv.org/pdf/2006.11239v2#page=4)
- [Which change actually improved the samples?](https://decodellms.com/papers/diffusion#paper-5) — [Tables 1–2 · CIFAR-10 · PDF p. 5](https://arxiv.org/pdf/2006.11239v2#page=5)
- [How one network handles a thousand times](https://decodellms.com/papers/diffusion#paper-6) — [Appendix B · Architecture and training · PDF p. 14](https://arxiv.org/pdf/2006.11239v2#page=14)
- [How many bits buy the last details?](https://decodellms.com/papers/diffusion#paper-7) — [§4.3 · Table 4 · PDF p. 13](https://arxiv.org/pdf/2006.11239v2#page=13)
- [What can two faces and a bedroom tell us?](https://decodellms.com/papers/diffusion#paper-8) — [§4.4 · Figure 8 and Table 3 · PDF p. 8](https://arxiv.org/pdf/2006.11239v2#page=8)

### [Auto-Encoding Variational Bayes](https://decodellms.com/papers/vae)

Diederik P. Kingma and Max Welling · 2013 · [Original paper](https://arxiv.org/abs/1312.6114v11)

- [Which way does the model run?](https://decodellms.com/papers/vae#paper-1) — [§2.1 · Figure 1 · PDF p. 2](https://arxiv.org/pdf/1312.6114v11#page=2)
- [Two KL divergences do different jobs](https://decodellms.com/papers/vae#paper-2) — [§2.2 · Equations 1–3 · PDF p. 3](https://arxiv.org/pdf/1312.6114v11#page=3)
- [How to differentiate a random draw](https://decodellms.com/papers/vae#paper-3) — [§§2.3–2.4 · Algorithm 1 · PDF p. 4](https://arxiv.org/pdf/1312.6114v11#page=4)
- [What does the decoder predict?](https://decodellms.com/papers/vae#paper-4) — [§3 · Appendix C · PDF p. 11](https://arxiv.org/pdf/1312.6114v11#page=11)
- [What did the wake-sleep comparison test?](https://decodellms.com/papers/vae#paper-5) — [§5 · Figure 2 · PDF p. 7](https://arxiv.org/pdf/1312.6114v11#page=7)
- [A second experiment checks the bound](https://decodellms.com/papers/vae#paper-6) — [Figure 3 · Appendices D–F · PDF p. 8](https://arxiv.org/pdf/1312.6114v11#page=8)

### [Learning Transferable Visual Models From Natural Language Supervision](https://decodellms.com/papers/clip)

Alec Radford et al. · 2021 · [Original paper](https://arxiv.org/abs/2103.00020v1)

- [Why match captions instead of writing them?](https://decodellms.com/papers/clip#paper-1) — [§§2.2–2.3 · Figure 2 · PDF p. 3](https://arxiv.org/pdf/2103.00020v1#page=3)
- [How one batch produces a billion comparisons](https://decodellms.com/papers/clip#paper-2) — [Figure 3 · §§2.4–2.5 · PDF p. 4](https://arxiv.org/pdf/2103.00020v1#page=4)
- [What is trained and what can be reused?](https://decodellms.com/papers/clip#paper-3) — [§§2.4–2.5 · Training · PDF p. 5](https://arxiv.org/pdf/2103.00020v1#page=5)
- [Can a sentence make a better classifier?](https://decodellms.com/papers/clip#paper-4) — [§3.1 · Figures 4–5 · PDF p. 8](https://arxiv.org/pdf/2103.00020v1#page=8)
- [Will the accuracy travel to new photos?](https://decodellms.com/papers/clip#paper-5) — [§3.3 · Figures 14–15 · PDF p. 15](https://arxiv.org/pdf/2103.00020v1#page=15)
- [What did the evaluation rule out?](https://decodellms.com/papers/clip#paper-6) — [§4 · Table 2 and §5 · PDF p. 17](https://arxiv.org/pdf/2103.00020v1#page=17)
- [How a label list changes who gets hurt](https://decodellms.com/papers/clip#paper-7) — [§7 · Table 7 · PDF p. 22](https://arxiv.org/pdf/2103.00020v1#page=22)

### [High-Resolution Image Synthesis with Latent Diffusion Models](https://decodellms.com/papers/latent)

Robin Rombach et al. · 2021 · [Original paper](https://arxiv.org/abs/2112.10752v2)

- [Which details survive compression?](https://decodellms.com/papers/latent#paper-1) — [§3.1 · Perceptual image compression · PDF p. 3](https://arxiv.org/pdf/2112.10752v2#page=3)
- [What gets updated during denoising?](https://decodellms.com/papers/latent#paper-2) — [§§3.2–3.3 · Equations 2–3 and Figure 3 · PDF p. 4](https://arxiv.org/pdf/2112.10752v2#page=4)
- [How small should the grid be?](https://decodellms.com/papers/latent#paper-3) — [§4.1 · Figures 6–7 · PDF p. 6](https://arxiv.org/pdf/2112.10752v2#page=6)
- [How strongly should a prompt steer the picture?](https://decodellms.com/papers/latent#paper-4) — [§4.3 · Table 2 · PDF p. 6](https://arxiv.org/pdf/2112.10752v2#page=6)
- [Which pictures disappear when scores improve?](https://decodellms.com/papers/latent#paper-5) — [Tables 1 and 3 · ImageNet · PDF p. 7](https://arxiv.org/pdf/2112.10752v2#page=7)
- [What does it mean to restore an image?](https://decodellms.com/papers/latent#paper-6) — [§§4.4–4.5 · Tables 4–6 · PDF p. 8](https://arxiv.org/pdf/2112.10752v2#page=8)
- [When does the first stage become a liability?](https://decodellms.com/papers/latent#paper-7) — [Table 7 · Limitations and societal impact · PDF p. 9](https://arxiv.org/pdf/2112.10752v2#page=9)

## Machine Learning

### [Random Forests](https://decodellms.com/papers/forest)

Leo Breiman · 2001 · [Original paper](https://www.stat.berkeley.edu/~breiman/randomforest2001.pdf)

- [How does a tree compare two splits?](https://decodellms.com/papers/forest#paper-1) — [§§3–4 · Forest-RI · PDF p. 9](https://www.stat.berkeley.edu/~breiman/randomforest2001.pdf#page=9)
- [What changes as the forest grows?](https://decodellms.com/papers/forest#paper-2) — [§§2.1–2.2 · Theorems 1.2 and 2.3 · PDF p. 6](https://www.stat.berkeley.edu/~breiman/randomforest2001.pdf#page=6)
- [Use out-of-bag votes to choose a feature budget](https://decodellms.com/papers/forest#paper-3) — [§§3.1, 4 and 6 · Figure 1 · Table 2 · PDF p. 10](https://www.stat.berkeley.edu/~breiman/randomforest2001.pdf#page=10)
- [What if inputs are weak or training labels are wrong?](https://decodellms.com/papers/forest#paper-4) — [§§7–9 · Table 4 · PDF p. 16](https://www.stat.berkeley.edu/~breiman/randomforest2001.pdf#page=16)
- [What does shuffling one column tell us?](https://decodellms.com/papers/forest#paper-5) — [§10 · Figures 4–6 · PDF p. 19](https://www.stat.berkeley.edu/~breiman/randomforest2001.pdf#page=19)
- [Predict a number by averaging the trees](https://decodellms.com/papers/forest#paper-6) — [§§11–12 · Theorems 11.1–11.2 · Table 6 · PDF p. 23](https://www.stat.berkeley.edu/~breiman/randomforest2001.pdf#page=23)

### [Support-Vector Networks](https://decodellms.com/papers/svm)

Corinna Cortes & Vladimir Vapnik · 1995 · [Original paper](https://link.springer.com/content/pdf/10.1007/BF00994018.pdf)

- [Why does a wider margin mean smaller weights?](https://decodellms.com/papers/svm#paper-1) — [§2.1 · Equations 6–14 · Figure 2 · PDF p. 5](https://link.springer.com/content/pdf/10.1007/BF00994018.pdf#page=5)
- [How much does a mistake cost?](https://decodellms.com/papers/svm#paper-2) — [§3 · Equations 21–24 · PDF p. 8](https://link.springer.com/content/pdf/10.1007/BF00994018.pdf#page=8)
- [How do support vectors become the prediction rule?](https://decodellms.com/papers/svm#paper-3) — [§§2.1–2.2 and 5.1 · Figures 3–4 · PDF p. 6](https://link.springer.com/content/pdf/10.1007/BF00994018.pdf#page=6)
- [Compute an expanded dot product without expanding the points](https://decodellms.com/papers/svm#paper-4) — [§§4–5.2 · Equation 39 · PDF p. 13](https://link.springer.com/content/pdf/10.1007/BF00994018.pdf#page=13)
- [What did the digit studies establish?](https://decodellms.com/papers/svm#paper-5) — [§§5.3, 6.2.1 and 6.2.2 · Tables 2–3 · Figure 9 · PDF p. 16](https://link.springer.com/content/pdf/10.1007/BF00994018.pdf#page=16)

### [XGBoost: A Scalable Tree Boosting System](https://decodellms.com/papers/xgboost)

Tianqi Chen & Carlos Guestrin · 2016 · [Original paper](https://arxiv.org/abs/1603.02754v3)

- [Fit a correction to the shape of the loss](https://decodellms.com/papers/xgboost#paper-1) — [§2.2 · Equations 2–5 · PDF p. 2](https://arxiv.org/pdf/1603.02754v3#page=2)
- [Check one split using the aggregated derivatives](https://decodellms.com/papers/xgboost#paper-2) — [§2.2 · Equations 4–7 · Figure 2 · PDF p. 3](https://arxiv.org/pdf/1603.02754v3#page=3)
- [Make many small changes and sometimes use fewer features](https://decodellms.com/papers/xgboost#paper-3) — [§2.3 · Table 3 · PDF p. 3](https://arxiv.org/pdf/1603.02754v3#page=3)
- [Choose candidate cutoffs by weighted rank](https://decodellms.com/papers/xgboost#paper-4) — [§§3.1–3.3 · Algorithms 1–2 · Figure 3 · PDF p. 4](https://arxiv.org/pdf/1603.02754v3#page=4)
- [Make the scans fit the hardware](https://decodellms.com/papers/xgboost#paper-5) — [§§3.4, 4.1–4.3 · Figures 4–9 · PDF p. 5](https://arxiv.org/pdf/1603.02754v3#page=5)
- [What did the benchmarks measure?](https://decodellms.com/papers/xgboost#paper-6) — [§§6.2–6.6 · Tables 2–4 · Figures 11–13 · PDF p. 8](https://arxiv.org/pdf/1603.02754v3#page=8)

## Large Language Models and Foundation Models

### [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://decodellms.com/papers/rag)

Patrick Lewis et al. · 2020 · [Original paper](https://arxiv.org/abs/2005.11401v4)

- [Build the library before a query arrives](https://decodellms.com/papers/rag#paper-1) — [§§2.2–2.3, 3 · Figure 1 · PDF p. 4](https://arxiv.org/pdf/2005.11401v4#page=4)
- [The correct answer gives credit to a helpful source](https://decodellms.com/papers/rag#paper-2) — [§§2.1, 2.4 · Figure 2 · PDF p. 3](https://arxiv.org/pdf/2005.11401v4#page=3)
- [Find an answer without enumerating every sentence](https://decodellms.com/papers/rag#paper-3) — [§2.5 · Appendix A · PDF p. 4](https://arxiv.org/pdf/2005.11401v4#page=4)
- [Compare open questions, generated clues and verification](https://decodellms.com/papers/rag#paper-4) — [§§3.1–4.4 · Tables 1–4 · PDF p. 6](https://arxiv.org/pdf/2005.11401v4#page=6)
- [Does learning retrieval help every kind of query?](https://decodellms.com/papers/rag#paper-5) — [§4.5 · Tables 5–6 and Figure 3 · PDF p. 8](https://arxiv.org/pdf/2005.11401v4#page=8)
- [Can you update an answer by changing the index?](https://decodellms.com/papers/rag#paper-6) — [§4.5 · Index hot-swapping · PDF p. 8](https://arxiv.org/pdf/2005.11401v4#page=8)

### [LoRA: Low-Rank Adaptation of Large Language Models](https://decodellms.com/papers/lora)

Edward J. Hu et al. · 2021 · [Original paper](https://arxiv.org/abs/2106.09685v2)

- [Why start one factor at zero and the other at random?](https://decodellms.com/papers/lora#paper-1) — [§4.1 · Figure 1 and Equation 3 · PDF p. 4](https://arxiv.org/pdf/2106.09685v2#page=4)
- [Where to spend one budget across the attention layer](https://decodellms.com/papers/lora#paper-2) — [§§4.2, 7.1–7.2 · Tables 5–6 · PDF p. 10](https://arxiv.org/pdf/2106.09685v2#page=10)
- [Optimizer memory, stored changes and latency differ](https://decodellms.com/papers/lora#paper-3) — [§§3, 4.1–4.2 · Table 1 and footnotes 4–5 · PDF p. 5](https://arxiv.org/pdf/2106.09685v2#page=5)
- [How the comparisons span classification and generation](https://decodellms.com/papers/lora#paper-4) — [§§5.1–5.5 · Tables 2–4 and Figure 2 · PDF p. 8](https://arxiv.org/pdf/2106.09685v2#page=8)
- [Which directions does a small correction recover?](https://decodellms.com/papers/lora#paper-5) — [§§7.2–7.3 · Figures 3–4 and Table 7 · PDF p. 11](https://arxiv.org/pdf/2106.09685v2#page=11)

### [Language Models are Few-Shot Learners](https://decodellms.com/papers/gpt3)

Tom B. Brown et al. · 2020 · [Original paper](https://arxiv.org/abs/2005.14165v4)

- [What actually scaled from the smallest model to 175B?](https://decodellms.com/papers/gpt3#paper-1) — [§§2.1, 2.3 · Table 2.1 and Figures 2.2, 3.1 · PDF p. 8](https://arxiv.org/pdf/2005.14165v4#page=8)
- [How the training mix sampled 300 billion tokens](https://decodellms.com/papers/gpt3#paper-2) — [§2.2 · Table 2.2 and Appendix A · PDF p. 9](https://arxiv.org/pdf/2005.14165v4#page=9)
- [How were prompts and answers scored?](https://decodellms.com/papers/gpt3#paper-3) — [§2.4 · Figure 2.1 and Appendix G · PDF p. 10](https://arxiv.org/pdf/2005.14165v4#page=10)
- [Examples helped on several tasks and barely moved others](https://decodellms.com/papers/gpt3#paper-4) — [§§3.1–3.8 · Tables 3.1–3.8 · PDF p. 19](https://arxiv.org/pdf/2005.14165v4#page=19)
- [Synthetic tasks probe what a prompt can teach on the spot](https://decodellms.com/papers/gpt3#paper-5) — [§§3.9.1–3.9.3 · Tables 3.9–3.10 and Figure 3.12 · PDF p. 23](https://arxiv.org/pdf/2005.14165v4#page=23)
- [A convincing continuation can still change the facts](https://decodellms.com/papers/gpt3#paper-6) — [§§3.9.4–3.9.6 · Tables 3.11–3.12 and Figure 3.17 · PDF p. 27](https://arxiv.org/pdf/2005.14165v4#page=27)
- [Audit what was already in the training set](https://decodellms.com/papers/gpt3#paper-7) — [§§4–5 · Figures 4.1–4.2 and Appendix C · PDF p. 32](https://arxiv.org/pdf/2005.14165v4#page=32)
- [Scale leaves questions about bias, misuse and cost](https://decodellms.com/papers/gpt3#paper-8) — [§§6.1–6.3 · Figure 6.1 and Tables 6.1–6.2 · PDF p. 39](https://arxiv.org/pdf/2005.14165v4#page=39)

## Computer Vision

### [You Only Look Once: Unified, Real-Time Object Detection](https://decodellms.com/papers/yolo)

Joseph Redmon et al. · 2016 · [Original paper](https://arxiv.org/abs/1506.02640v5)

- [Where the single-pass detector gets its features](https://decodellms.com/papers/yolo#paper-1) — [§2.1–2.2 · Figure 3 · PDF p. 3](https://arxiv.org/pdf/1506.02640v5#page=3)
- [Decode all thirty numbers in each cell](https://decodellms.com/papers/yolo#paper-2) — [§2 · Figure 2 · PDF p. 2](https://arxiv.org/pdf/1506.02640v5#page=2)
- [Learn from the winning box and lightly penalize empty boxes](https://decodellms.com/papers/yolo#paper-3) — [§2.2 · Equation 3 · PDF p. 4](https://arxiv.org/pdf/1506.02640v5#page=4)
- [Count what went wrong at a fixed cutoff](https://decodellms.com/papers/yolo#paper-4) — [§4.2 · Figure 4 · PDF p. 6](https://arxiv.org/pdf/1506.02640v5#page=6)
- [Combine complementary detectors and test outside photos](https://decodellms.com/papers/yolo#paper-5) — [§4.3–4.5 · Tables 2–3 · Figure 5 · PDF p. 6](https://arxiv.org/pdf/1506.02640v5#page=6)

### [NeRF: Representing Scenes as Neural Radiance Fields for View Synthesis](https://decodellms.com/papers/nerf)

Ben Mildenhall et al. · 2020 · [Original paper](https://arxiv.org/abs/2003.08934v2)

- [One position, different looks](https://decodellms.com/papers/nerf#paper-1) — [§3 · Figures 2–3 · Appendix A, Figure 7 · PDF p. 5](https://arxiv.org/pdf/2003.08934v2#page=5)
- [Derive the color weights along a camera ray](https://decodellms.com/papers/nerf#paper-2) — [§4 · Equations 1–3 · PDF p. 6](https://arxiv.org/pdf/2003.08934v2#page=6)
- [Give the network coordinates at several scales](https://decodellms.com/papers/nerf#paper-3) — [§5.1 · Equation 4 · Figure 4 · PDF p. 7](https://arxiv.org/pdf/2003.08934v2#page=7)
- [Train both passes, then render with the fine pass](https://decodellms.com/papers/nerf#paper-4) — [§5.2–5.3 · Equations 5–6 · PDF p. 9](https://arxiv.org/pdf/2003.08934v2#page=9)
- [Check what each component contributed](https://decodellms.com/papers/nerf#paper-5) — [§6.4 · Table 2 · PDF p. 14](https://arxiv.org/pdf/2003.08934v2#page=14)
- [Understand which views the test actually holds out](https://decodellms.com/papers/nerf#paper-6) — [§6.1–6.3 · Table 1 · Appendix A · PDF p. 10](https://arxiv.org/pdf/2003.08934v2#page=10)

### [An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale](https://decodellms.com/papers/vit)

Alexey Dosovitskiy et al. · 2020 · [Original paper](https://arxiv.org/abs/2010.11929v2)

- [Follow one turn through a ViT encoder block](https://decodellms.com/papers/vit#paper-1) — [§3.1 · Equations 1–4 · Appendix A · PDF p. 3](https://arxiv.org/pdf/2010.11929v2#page=3)
- [Change the resolution while preserving the patch rule](https://decodellms.com/papers/vit#paper-2) — [§3.2 · Appendix B.1 · PDF p. 4](https://arxiv.org/pdf/2010.11929v2#page=4)
- [Measure how scale changes the useful model size](https://decodellms.com/papers/vit#paper-3) — [§4.1 and §4.3 · Figures 3–4 · Appendix D.1, Table 5 · PDF p. 15](https://arxiv.org/pdf/2010.11929v2#page=15)
- [Compare pure, hybrid, and convolutional models](https://decodellms.com/papers/vit#paper-4) — [§4.2 and §4.4 · Tables 1–2 · Figure 5 · PDF p. 7](https://arxiv.org/pdf/2010.11929v2#page=7)
- [Inspect what the model learned about flat images](https://decodellms.com/papers/vit#paper-5) — [§4.5 · Figures 6–7 · Appendix D.3–D.4 · PDF p. 8](https://arxiv.org/pdf/2010.11929v2#page=8)

## Reinforcement Learning

### [Proximal Policy Optimization Algorithms](https://decodellms.com/papers/ppo)

John Schulman et al. · 2017 · [Original paper](https://arxiv.org/abs/1707.06347v2)

- [Why does the ratio refer to the policy that collected the data?](https://decodellms.com/papers/ppo#paper-1) — [§2–3 · Equations 1–7 · PDF p. 3](https://arxiv.org/pdf/1707.06347v2#page=3)
- [How does PPO estimate an advantage from a short trajectory?](https://decodellms.com/papers/ppo#paper-2) — [§5 · Equations 9–12 and Algorithm 1 · PDF p. 5](https://arxiv.org/pdf/1707.06347v2#page=5)
- [What does optimizing the policy also involve?](https://decodellms.com/papers/ppo#paper-3) — [§3 and §5 · Equation 9 and Algorithm 1 · PDF p. 5](https://arxiv.org/pdf/1707.06347v2#page=5)
- [What if you penalize overall change instead?](https://decodellms.com/papers/ppo#paper-4) — [§2.2 and §4 · Equations 3–5 and 8 · PDF p. 4](https://arxiv.org/pdf/1707.06347v2#page=4)
- [What changes when success means learning sooner?](https://decodellms.com/papers/ppo#paper-5) — [§6.2–6.4 · Figures 3–4 and Table 2 · PDF p. 8](https://arxiv.org/pdf/1707.06347v2#page=8)

### [Playing Atari with Deep Reinforcement Learning](https://decodellms.com/papers/dqn)

Volodymyr Mnih et al. · 2013 · [Original paper](https://arxiv.org/abs/1312.5602v1)

- [What counts as the same situation?](https://decodellms.com/papers/dqn#paper-1) — [§2 and §4.1 · PDF p. 5](https://arxiv.org/pdf/1312.5602v1#page=5)
- [Why does the target use the best next move?](https://decodellms.com/papers/dqn#paper-2) — [§2 · Equations 1–3 · PDF p. 3](https://arxiv.org/pdf/1312.5602v1#page=3)
- [Who tried the move and who gets credit?](https://decodellms.com/papers/dqn#paper-3) — [§4 · Algorithm 1 · PDF p. 5](https://arxiv.org/pdf/1312.5602v1#page=5)
- [What made the seven-game experiment comparable?](https://decodellms.com/papers/dqn#paper-4) — [§5–5.2 · Figures 2–3 · PDF p. 6](https://arxiv.org/pdf/1312.5602v1#page=6)
- [How much did the result vary by game?](https://decodellms.com/papers/dqn#paper-5) — [§5.3 · Table 1 · PDF p. 8](https://arxiv.org/pdf/1312.5602v1#page=8)

### [Dream to Control: Learning Behaviors by Latent Imagination](https://decodellms.com/papers/dreamer)

Danijar Hafner et al. · 2019 · [Original paper](https://arxiv.org/abs/1912.01603v3)

- [What does the world model remember?](https://decodellms.com/papers/dreamer#paper-1) — [§2 and §4 · Equations 1 and 9–10 · PDF p. 6](https://arxiv.org/pdf/1912.01603v3#page=6)
- [What does the critic add to an imagined return?](https://decodellms.com/papers/dreamer#paper-2) — [§3 · Equations 4–6 and Figure 4 · PDF p. 4](https://arxiv.org/pdf/1912.01603v3#page=4)
- [How can a future imagined reward change an early push?](https://decodellms.com/papers/dreamer#paper-3) — [§3 · Equations 3 and 7–8 · PDF p. 5](https://arxiv.org/pdf/1912.01603v3#page=5)
- [Why learn an actor if the model can already plan?](https://decodellms.com/papers/dreamer#paper-4) — [§2–3, §6 and Appendix D · Figures 4 and 10 · PDF p. 17](https://arxiv.org/pdf/1912.01603v3#page=17)
- [Which parts of the evidence concern experience, compute or representation?](https://decodellms.com/papers/dreamer#paper-5) — [§6 · Figures 6 and 8 · PDF p. 8](https://arxiv.org/pdf/1912.01603v3#page=8)

## Deep Learning

### [Deep Residual Learning for Image Recognition](https://decodellms.com/papers/resnet)

Kaiming He et al. · 2015 · [Original paper](https://arxiv.org/abs/1512.03385v1)

- [Why did the deeper plain network train worse?](https://decodellms.com/papers/resnet#paper-1) — [§1 · Figure 1 · §4.1 · Figure 4 · PDF p. 5](https://arxiv.org/pdf/1512.03385v1#page=5)
- [What does a shortcut contribute during backpropagation?](https://decodellms.com/papers/resnet#paper-2) — [§3.1–3.2 · Equations 1–2 · Figure 2 · PDF p. 3](https://arxiv.org/pdf/1512.03385v1#page=3)
- [Follow the feature map through the image network](https://decodellms.com/papers/resnet#paper-3) — [§3.3–3.4 · Figure 3 · Table 1 · PDF p. 4](https://arxiv.org/pdf/1512.03385v1#page=4)
- [Make room for more layers with a bottleneck](https://decodellms.com/papers/resnet#paper-4) — [§4.1 · Figure 5 · Tables 1 and 3 · PDF p. 6](https://arxiv.org/pdf/1512.03385v1#page=6)
- [When did an extra thousand layers stop helping?](https://decodellms.com/papers/resnet#paper-5) — [§4.2 · Table 6 · Figures 6–7 · PDF p. 7](https://arxiv.org/pdf/1512.03385v1#page=7)
- [Reuse the learned visual features for detection](https://decodellms.com/papers/resnet#paper-6) — [§4.3 · Tables 7–8 · Appendix A · PDF p. 8](https://arxiv.org/pdf/1512.03385v1#page=8)

### [Generative Adversarial Nets](https://decodellms.com/papers/gan)

Ian Goodfellow et al. · 2014 · [Original paper](https://arxiv.org/abs/1406.2661v1)

- [Write the game as two measurable goals](https://decodellms.com/papers/gan#paper-1) — [§3 · Equation 1 · Algorithm 1 · PDF p. 3](https://arxiv.org/pdf/1406.2661v1#page=3)
- [Why did the generator need a stronger signal?](https://decodellms.com/papers/gan#paper-2) — [§3 · Equation 1 and following discussion · PDF p. 3](https://arxiv.org/pdf/1406.2661v1#page=3)
- [Why does a perfect discriminator settle on fifty-fifty?](https://decodellms.com/papers/gan#paper-3) — [§4.1 · Proposition 1 · Theorem 1 · Equations 2–6 · PDF p. 4](https://arxiv.org/pdf/1406.2661v1#page=4)
- [Check fidelity and variety with the experiments](https://decodellms.com/papers/gan#paper-4) — [§5 · Table 1 · Figures 2–3 · PDF p. 6](https://arxiv.org/pdf/1406.2661v1#page=6)
- [What the method makes easy, and what it leaves hard](https://decodellms.com/papers/gan#paper-5) — [§6 · Table 2 · §7 · PDF p. 7](https://arxiv.org/pdf/1406.2661v1#page=7)

### [BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding](https://decodellms.com/papers/bert)

Jacob Devlin et al. · 2018 · [Original paper](https://arxiv.org/abs/1810.04805v2)

- [Pack both sides of a task into one sequence](https://decodellms.com/papers/bert#paper-1) — [§3 · Figure 2 · Appendix A.5 · PDF p. 5](https://arxiv.org/pdf/1810.04805v2#page=5)
- [What exactly does pre-training optimize?](https://decodellms.com/papers/bert#paper-2) — [§3.1 · Appendix A.1–A.2 · PDF p. 13](https://arxiv.org/pdf/1810.04805v2#page=13)
- [Test what bidirectionality and next-sentence prediction add](https://decodellms.com/papers/bert#paper-3) — [§5.1 · Table 5 · PDF p. 8](https://arxiv.org/pdf/1810.04805v2#page=8)
- [Teach the reader to withhold an answer](https://decodellms.com/papers/bert#paper-4) — [§4.2–4.3 · Tables 2–3 · PDF p. 7](https://arxiv.org/pdf/1810.04805v2#page=7)
- [How broadly did the same encoder transfer?](https://decodellms.com/papers/bert#paper-5) — [§4.1 and §4.4 · Tables 1 and 4 · PDF p. 6](https://arxiv.org/pdf/1810.04805v2#page=6)
- [Choose between updating the encoder and freezing it](https://decodellms.com/papers/bert#paper-6) — [§5.2–5.3 · Tables 6–7 · PDF p. 9](https://arxiv.org/pdf/1810.04805v2#page=9)

## Natural Language Processing (NLP)

### [Efficient Estimation of Word Representations in Vector Space](https://decodellms.com/papers/word2vec)

Tomas Mikolov et al. · 2013 · [Original paper](https://arxiv.org/abs/1301.3781v3)

- [What did the authors remove from a language model?](https://decodellms.com/papers/word2vec#paper-1) — [§§2.1–3.2 · Equations 2–5 · PDF p. 3](https://arxiv.org/pdf/1301.3781v3#page=3)
- [A tree scores the word without visiting every word](https://decodellms.com/papers/word2vec#paper-2) — [§2.1 · Hierarchical softmax · PDF p. 3](https://arxiv.org/pdf/1301.3781v3#page=3)
- [Distant words get fewer chances to teach](https://decodellms.com/papers/word2vec#paper-3) — [§3.2 · Figure 1 · PDF p. 4](https://arxiv.org/pdf/1301.3781v3#page=4)
- [Where did extra training time pay off?](https://decodellms.com/papers/word2vec#paper-4) — [§4.2–4.4 · Tables 2, 5 and 6 · PDF p. 8](https://arxiv.org/pdf/1301.3781v3#page=8)
- [Analogy and sentence completion test different skills](https://decodellms.com/papers/word2vec#paper-5) — [§§4.1, 4.5, 5 · Tables 1, 7 and 8 · PDF p. 9](https://arxiv.org/pdf/1301.3781v3#page=9)

### [GloVe: Global Vectors for Word Representation](https://decodellms.com/papers/glove)

Jeffrey Pennington et al. · 2014 · [Original paper](https://aclanthology.org/D14-1162/)

- [Why does a difference between vectors encode a ratio?](https://decodellms.com/papers/glove#paper-1) — [§3 · Equations 3–8 and Table 1 · PDF p. 3](https://aclanthology.org/D14-1162.pdf#page=3)
- [Why train on pairs that were actually seen?](https://decodellms.com/papers/glove#paper-2) — [§3 · Equations 7–9 and Figure 1 · PDF p. 4](https://aclanthology.org/D14-1162.pdf#page=4)
- [What changes when counts are collected first?](https://decodellms.com/papers/glove#paper-3) — [§§3.1–3.2 · Equations 10–21 · PDF p. 5](https://aclanthology.org/D14-1162.pdf#page=5)
- [Corpus, window and width move different scores](https://decodellms.com/papers/glove#paper-4) — [§§4.2, 4.4–4.7 · Figures 2–4 and Table 2 · PDF p. 9](https://aclanthology.org/D14-1162.pdf#page=9)
- [Similar words and useful features are separate tests](https://decodellms.com/papers/glove#paper-5) — [§§4.1–4.3 · Tables 3–4 · PDF p. 8](https://aclanthology.org/D14-1162.pdf#page=8)

### [Deep Contextualized Word Representations](https://decodellms.com/papers/elmo)

Matthew E. Peters et al. · 2018 · [Original paper](https://arxiv.org/abs/1802.05365v2)

- [What travels through the two language models?](https://decodellms.com/papers/elmo#paper-1) — [§§3.1–3.4 · Appendix A · PDF p. 4](https://arxiv.org/pdf/1802.05365v2#page=4)
- [Learn a mix, a scale and a place to insert it](https://decodellms.com/papers/elmo#paper-2) — [§§3.2–3.3, 5.1–5.2 · Equation 1 and Tables 2–3 · PDF p. 6](https://arxiv.org/pdf/1802.05365v2#page=6)
- [How do you test what a layer knows?](https://decodellms.com/papers/elmo#paper-3) — [§5.3 · Tables 4–6 · PDF p. 7](https://arxiv.org/pdf/1802.05365v2#page=7)
- [Pretraining changes how much labeled data you need](https://decodellms.com/papers/elmo#paper-4) — [§§3.4, 5.4–5.5 · Figures 1–2 and Appendix Table 7 · PDF p. 8](https://arxiv.org/pdf/1802.05365v2#page=8)
- [Read the six task scores in their own units](https://decodellms.com/papers/elmo#paper-5) — [§4 · Table 1 · PDF p. 5](https://arxiv.org/pdf/1802.05365v2#page=5)

## AI Ethics and Fairness

### [Gender Shades: Intersectional Accuracy Disparities in Commercial Gender Classification](https://decodellms.com/papers/shades)

Joy Buolamwini and Timnit Gebru · 2018 · [Original paper](https://proceedings.mlr.press/v81/buolamwini18a.html)

- [The benchmark was built for an audit](https://decodellms.com/papers/shades#paper-1) — [§3.1–3.5 · Tables 1–3 · Figure 3 · PDF p. 7](https://proceedings.mlr.press/v81/buolamwini18a/buolamwini18a.pdf#page=7)
- [Follow the denominator through the audit](https://decodellms.com/papers/shades#paper-2) — [§4.2–4.4 · Table 4 · Supplement Tables 1–2 · PDF p. 9](https://proceedings.mlr.press/v81/buolamwini18a/buolamwini18a.pdf#page=9)
- [The three products showed different error patterns](https://decodellms.com/papers/shades#paper-3) — [§4.4–4.5 · Table 4 · PDF p. 9](https://proceedings.mlr.press/v81/buolamwini18a/buolamwini18a.pdf#page=9)
- [What did the more consistent photos test?](https://decodellms.com/papers/shades#paper-4) — [§4.4, §4.7 · Table 5 · PDF p. 10](https://proceedings.mlr.press/v81/buolamwini18a/buolamwini18a.pdf#page=10)
- [What a confidence score could and could not reveal](https://decodellms.com/papers/shades#paper-5) — [§4.6–5 · Figure 4 · PDF p. 11](https://proceedings.mlr.press/v81/buolamwini18a/buolamwini18a.pdf#page=11)

### [Datasheets for Datasets](https://decodellms.com/papers/datasheets)

Timnit Gebru et al. · 2018 · [Original paper](https://arxiv.org/abs/1803.09010v8)

- [Start the questions before collecting the first file](https://decodellms.com/papers/datasheets#paper-1) — [§1–3 · Development process and workflow · PDF p. 3](https://arxiv.org/pdf/1803.09010v8#page=3)
- [Design the composition and collection records together](https://decodellms.com/papers/datasheets#paper-2) — [§3.1–3.3 · Motivation, composition and collection · PDF p. 5](https://arxiv.org/pdf/1803.09010v8#page=5)
- [Reconstruct the movie-review example](https://decodellms.com/papers/datasheets#paper-3) — [Appendix · Figures 1–3 · PDF p. 17](https://arxiv.org/pdf/1803.09010v8#page=17)
- [Distribution and maintenance matter after publication](https://decodellms.com/papers/datasheets#paper-4) — [§3.6–3.7 · Appendix, Figures 3–4 · PDF p. 9](https://arxiv.org/pdf/1803.09010v8#page=9)
- [Use unknowns to improve the next release](https://decodellms.com/papers/datasheets#paper-5) — [§3.5, §4 · Impact and challenges · PDF p. 10](https://arxiv.org/pdf/1803.09010v8#page=10)

### [Model Cards for Model Reporting](https://decodellms.com/papers/cards)

Margaret Mitchell et al. · 2018 · [Original paper](https://arxiv.org/abs/1810.03993v2)

- [Build a card that another team can use](https://decodellms.com/papers/cards#paper-1) — [§4.1–4.3, §4.5–4.9 · Figure 1 · PDF p. 3](https://arxiv.org/pdf/1810.03993v2#page=3)
- [The same four cells answer four different questions](https://decodellms.com/papers/cards#paper-2) — [§4.4.1 · Classification systems · PDF p. 5](https://arxiv.org/pdf/1810.03993v2#page=5)
- [How much evidence is there for a difference?](https://decodellms.com/papers/cards#paper-3) — [§4.4.3, §4.7, §5.1 · Figure 2 · PDF p. 7](https://arxiv.org/pdf/1810.03993v2#page=7)
- [A rating curve can test separation without choosing a threshold](https://decodellms.com/papers/cards#paper-4) — [§4.4.2, §5.2 · Figure 3 · PDF p. 8](https://arxiv.org/pdf/1810.03993v2#page=8)
- [Make room for missing evidence and ethical questions](https://decodellms.com/papers/cards#paper-5) — [§4.3–4.9, §6 · PDF p. 6](https://arxiv.org/pdf/1810.03993v2#page=6)

## Meta-Learning and Few-Shot Learning

### [Matching Networks for One Shot Learning](https://decodellms.com/papers/matching)

Oriol Vinyals et al. · 2016 · [Original paper](https://arxiv.org/abs/1606.04080v2)

- [Which part is learned and which part comes from the examples?](https://decodellms.com/papers/matching#paper-1) — [§2.1–2.1.1 · Equation 1 and Figure 1 · PDF p. 2](https://arxiv.org/pdf/1606.04080v2#page=2)
- [How can a reference set change what the model notices?](https://decodellms.com/papers/matching#paper-2) — [§2.1.2 and Appendix A · Equations 3–6 · PDF p. 10](https://arxiv.org/pdf/1606.04080v2#page=10)
- [What exactly does a training episode optimize?](https://decodellms.com/papers/matching#paper-3) — [§2.2 · Equation 2 · PDF p. 4](https://arxiv.org/pdf/1606.04080v2#page=4)
- [When did full context and more examples help?](https://decodellms.com/papers/matching#paper-4) — [§4.1.1–4.1.2 · Tables 1–3 · PDF p. 7](https://arxiv.org/pdf/1606.04080v2#page=7)
- [Does the same scheme work when the examples are sentences?](https://decodellms.com/papers/matching#paper-5) — [§4.1.3 · One-shot language modeling · PDF p. 8](https://arxiv.org/pdf/1606.04080v2#page=8)

### [Model-Agnostic Meta-Learning for Fast Adaptation of Deep Networks](https://decodellms.com/papers/maml)

Chelsea Finn et al. · 2017 · [Original paper](https://arxiv.org/abs/1703.03400v3)

- [What is a training example at the outer level?](https://decodellms.com/papers/maml#paper-1) — [§2.1–2.2 · Figure 1 and Algorithm 1 · PDF p. 2](https://arxiv.org/pdf/1703.03400v3#page=2)
- [What changes when you differentiate through the inner step?](https://decodellms.com/papers/maml#paper-2) — [§2.2–3.1 · Equation 1 and Algorithm 2 · PDF p. 3](https://arxiv.org/pdf/1703.03400v3#page=3)
- [What does the sine-wave trial actually test?](https://decodellms.com/papers/maml#paper-3) — [§5.1 · Figures 2–3 and Appendix C Table 2 · PDF p. 6](https://arxiv.org/pdf/1703.03400v3#page=6)
- [How does fast adaptation show up in image recognition?](https://decodellms.com/papers/maml#paper-4) — [§5.2 · Table 1 · PDF p. 7](https://arxiv.org/pdf/1703.03400v3#page=7)
- [What replaces the support examples for a controller?](https://decodellms.com/papers/maml#paper-5) — [§3.2 and §5.3 · Algorithm 3 and Figures 4–5 · PDF p. 8](https://arxiv.org/pdf/1703.03400v3#page=8)

### [Prototypical Networks for Few-shot Learning](https://decodellms.com/papers/proto)

Jake Snell et al. · 2017 · [Original paper](https://arxiv.org/abs/1703.05175v2)

- [Why does averaging work with squared distance?](https://decodellms.com/papers/proto#paper-1) — [§2.2–2.3 · Equations 1–6 · PDF p. 3](https://arxiv.org/pdf/1703.05175v2#page=3)
- [How does a distance rule become a linear classifier?](https://decodellms.com/papers/proto#paper-2) — [§2.4 · Equations 7–8 · PDF p. 4](https://arxiv.org/pdf/1703.05175v2#page=4)
- [What does a training episode change?](https://decodellms.com/papers/proto#paper-3) — [§2.2 and §2.5–2.6 · Algorithm 1 · PDF p. 3](https://arxiv.org/pdf/1703.05175v2#page=3)
- [Why can training with more choices help a five-way test?](https://decodellms.com/papers/proto#paper-4) — [§3.1–3.2 and Appendix B · Figure 2 and Table 5 · PDF p. 13](https://arxiv.org/pdf/1703.05175v2#page=13)
- [Where does a prototype come from with zero labeled photographs?](https://decodellms.com/papers/proto#paper-5) — [§2.7 and §3.3 · Figure 1 and Table 3 · PDF p. 7](https://arxiv.org/pdf/1703.05175v2#page=7)

## Graph Neural Networks

### [Semi-Supervised Classification with Graph Convolutional Networks](https://decodellms.com/papers/gcn)

Thomas N. Kipf and Max Welling · 2016 · [Original paper](https://arxiv.org/abs/1609.02907v4)

- [Why call it a convolution?](https://decodellms.com/papers/gcn#paper-1) — [§2.1–2.2 · Equations 3–8 · PDF p. 2](https://arxiv.org/pdf/1609.02907v4#page=2)
- [What can the network learn from two labels?](https://decodellms.com/papers/gcn#paper-2) — [§3.1 · Equations 9–10 · PDF p. 4](https://arxiv.org/pdf/1609.02907v4#page=4)
- [How did the authors test different kinds of links?](https://decodellms.com/papers/gcn#paper-3) — [§5.1–5.2 · Table 1 · PDF p. 5](https://arxiv.org/pdf/1609.02907v4#page=5)
- [What did the graph and renormalization each add?](https://decodellms.com/papers/gcn#paper-4) — [§6.1–6.2 · Tables 2–3 · PDF p. 7](https://arxiv.org/pdf/1609.02907v4#page=7)
- [Sparse computation can still run out of memory](https://decodellms.com/papers/gcn#paper-5) — [§6.3–7.2 · Figure 2 · Appendix B · PDF p. 8](https://arxiv.org/pdf/1609.02907v4#page=8)

### [Inductive Representation Learning on Large Graphs](https://decodellms.com/papers/sage)

William L. Hamilton et al. · 2017 · [Original paper](https://arxiv.org/abs/1706.02216v4)

- [Follow the computation in a real batch](https://decodellms.com/papers/sage#paper-1) — [§3.1 · Algorithm 1 · Appendix A, Algorithm 2 · PDF p. 12](https://arxiv.org/pdf/1706.02216v4#page=12)
- [What can max pooling pick up that a mean dilutes?](https://decodellms.com/papers/sage#paper-2) — [§3.3 · Equations 2–3 · PDF p. 5](https://arxiv.org/pdf/1706.02216v4#page=5)
- [Learn the recipe even without community labels](https://decodellms.com/papers/sage#paper-3) — [§3.2 · Equation 1 · PDF p. 5](https://arxiv.org/pdf/1706.02216v4#page=5)
- [Test both later nodes and wholly new graphs](https://decodellms.com/papers/sage#paper-4) — [§4.1–4.2 · Table 1 · PDF p. 7](https://arxiv.org/pdf/1706.02216v4#page=7)
- [How far should the model look?](https://decodellms.com/papers/sage#paper-5) — [§4.3–5 · Figure 2 · Theorem 1 · PDF p. 8](https://arxiv.org/pdf/1706.02216v4#page=8)

### [Graph Attention Networks](https://decodellms.com/papers/gat)

Petar Veličković et al. · 2017 · [Original paper](https://arxiv.org/abs/1710.10903v3)

- [Open up the pair-scoring rule](https://decodellms.com/papers/gat#paper-1) — [§2.1 · Equations 1–4 · PDF p. 3](https://arxiv.org/pdf/1710.10903v3#page=3)
- [Compare graph attention with equal shares](https://decodellms.com/papers/gat#paper-2) — [§2.1–2.2 · Equations 2, 4–6 · Figure 1 · PDF p. 4](https://arxiv.org/pdf/1710.10903v3#page=4)
- [Why use softmax for papers and sigmoid for proteins?](https://decodellms.com/papers/gat#paper-3) — [§3.1, §3.3 · Table 1 · PDF p. 6](https://arxiv.org/pdf/1710.10903v3#page=6)
- [Read the citation and protein results together](https://decodellms.com/papers/gat#paper-4) — [§3.4 · Tables 2–3 · PDF p. 8](https://arxiv.org/pdf/1710.10903v3#page=8)
- [What does the picture of attention show?](https://decodellms.com/papers/gat#paper-5) — [§3.4 · Figure 2 · §4 · PDF p. 9](https://arxiv.org/pdf/1710.10903v3#page=9)
