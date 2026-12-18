# Inside the papers

Start with an illustrated guide or jump to a specific question. Each question has a companion source link. The page numbers count PDF sheets from the first page of the cited edition. Some PDF readers ignore the page link, so the section or figure label is included too.

145 guides · 703 deeper sections · 199 tables · 1745 illustrations · 1591 sliders · 145 everyday examples

An [index of the original figures](FIGURE-MAP.md) pairs each PDF page with its interactive illustration. The [visual review](VISUAL-REVIEW.md) explains the teaching goals.

These are teaching guides. Worked examples illustrate the methods. Experimental results come from the cited publications. See the [Transformer audit](TRANSFORMER-AUDIT.md) for a section-by-section comparison.

## Foundational Papers

### [Attention Is All You Need](https://decodellms.com/papers/attention)

Ashish Vaswani et al. · 2017 · [Original source](https://arxiv.org/abs/1706.03762v5)

Everyday example · [Whose tail is it?](https://decodellms.com/papers/attention#everyday)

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

Claude E. Shannon · 1948 · [Original source](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf)

Everyday example · [How can a weather station send shorter reports?](https://decodellms.com/papers/shannon#everyday)

- [Why do long blocks compress better?](https://decodellms.com/papers/shannon#paper-1) — [§7 · Theorems 3–4 · PDF p. 13](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf#page=13)
- [The channel can have a speed limit even without noise](https://decodellms.com/papers/shannon#paper-2) — [§§1, 8–9 · Theorems 1, 8 and 9 · PDF p. 16](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf#page=16)
- [Define information by what the receiver learns](https://decodellms.com/papers/shannon#paper-3) — [§§12–16 · Theorems 10–11 · PDF p. 20](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf#page=20)
- [Correct a flip without repeating every bit](https://decodellms.com/papers/shannon#paper-4) — [§17 · Hamming’s seven-symbol example · PDF p. 28](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf#page=28)
- [What changes when signals are continuous?](https://decodellms.com/papers/shannon#paper-5) — [§§19–24 · Table I · Theorem 16 · PDF p. 40](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf#page=40)
- [How much can a noisy analog radio carry?](https://decodellms.com/papers/shannon#paper-6) — [§§24–26 · Theorems 16–17 and 19–20 · PDF p. 43](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf#page=43)
- [How many bits buy an acceptable reconstruction?](https://decodellms.com/papers/shannon#paper-7) — [§§27–29 · Theorems 21–23 · PDF p. 50](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf#page=50)

### [Learning Representations by Back-Propagating Errors](https://decodellms.com/papers/backprop)

David E. Rumelhart, Geoffrey E. Hinton & Ronald J. Williams · 1986 · [Original source](https://www.cs.toronto.edu/~hinton/absps/naturebp.pdf)

Everyday example · [Which knob should you turn?](https://decodellms.com/papers/backprop#everyday)

- [Why does a hidden unit make symmetry possible?](https://decodellms.com/papers/backprop#paper-1) — [Figure 1 · discussion on p. 535 · PDF p. 3](https://www.cs.toronto.edu/~hinton/absps/naturebp.pdf#page=3)
- [Add the slopes when a unit has two downstream effects](https://decodellms.com/papers/backprop#paper-2) — [Equations 5–7 · PDF p. 3](https://www.cs.toronto.edu/~hinton/absps/naturebp.pdf#page=3)
- [Why start with different weights, and why use momentum?](https://decodellms.com/papers/backprop#paper-3) — [Equations 8–9 · Figure 1 · PDF p. 3](https://www.cs.toronto.edu/~hinton/absps/naturebp.pdf#page=3)
- [Read the family-tree experiment as a generalization test](https://decodellms.com/papers/backprop#paper-4) — [Figures 2–4 · PDF p. 3](https://www.cs.toronto.edu/~hinton/absps/naturebp.pdf#page=3)
- [Reuse one weight over several time steps](https://decodellms.com/papers/backprop#paper-5) — [Figure 5 · Equations 5–7 · PDF p. 3](https://www.cs.toronto.edu/~hinton/absps/naturebp.pdf#page=3)

### [A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence](https://decodellms.com/papers/dartmouth)

John McCarthy, Marvin L. Minsky, Nathaniel Rochester and Claude E. Shannon · 1955 · [Original source](https://raysolomonoff.com/dartmouth/boxa/dart564props.pdf)

Everyday example · [Could a machine fetch your library book?](https://decodellms.com/papers/dartmouth#everyday)

- [How does a conjecture become a summer research plan?](https://decodellms.com/papers/dartmouth#paper-1) — [August 31, 1955 · opening and organization · PDF p. 2](https://raysolomonoff.com/dartmouth/boxa/dart564props.pdf#page=2)
- [Separate the program from the machine that runs it](https://decodellms.com/papers/dartmouth#paper-2) — [Topics 1 and 4 · computers and calculation · PDF p. 2](https://raysolomonoff.com/dartmouth/boxa/dart564props.pdf#page=2)
- [Connect words, sensory evidence and rules](https://decodellms.com/papers/dartmouth#paper-3) — [Topics 2, 3 and 6 · language, neuron nets and abstraction · PDF p. 3](https://raysolomonoff.com/dartmouth/boxa/dart564props.pdf#page=3)
- [Compare the four proposed investigations](https://decodellms.com/papers/dartmouth#paper-4) — [Individual research statements · PDF sheets 8–19 · PDF p. 8](https://raysolomonoff.com/dartmouth/boxa/dart564props.pdf#page=8)
- [What would count as a successful improvement?](https://decodellms.com/papers/dartmouth#paper-5) — [Topics 5–7 · self-improvement, abstractions and randomness · PDF p. 4](https://raysolomonoff.com/dartmouth/boxa/dart564props.pdf#page=4)
- [Read the budget as part of the proposed research design](https://decodellms.com/papers/dartmouth#paper-6) — [Estimated Expenses · original proposal · PDF p. 7](https://raysolomonoff.com/dartmouth/boxa/dart564props.pdf#page=7)

### [The Perceptron: A Probabilistic Model for Information Storage and Organization in the Brain](https://decodellms.com/papers/perceptron)

Frank Rosenblatt · 1958 · [Original source](https://archive.org/download/sim_psychological-review_1958-11_65_6/sim_psychological-review_1958-11_65_6.pdf)

Everyday example · [Should you pack an umbrella?](https://decodellms.com/papers/perceptron#everyday)

- [How does the paper turn a memory hypothesis into a circuit?](https://decodellms.com/papers/perceptron#paper-1) — [Organization of a perceptron · Figures 1–3 · PDF p. 71](https://archive.org/download/sim_psychological-review_1958-11_65_6/sim_psychological-review_1958-11_65_6.pdf#page=71)
- [Compare three ways to distribute reinforcement](https://decodellms.com/papers/perceptron#paper-2) — [Table 1 · alpha, beta and gamma systems · PDF p. 73](https://archive.org/download/sim_psychological-review_1958-11_65_6/sim_psychological-review_1958-11_65_6.pdf#page=73)
- [Why does overlap matter more than an exact bitmap?](https://decodellms.com/papers/perceptron#paper-3) — [Fixed thresholds · Equations 1–2 · Figures 4–6 · PDF p. 75](https://archive.org/download/sim_psychological-review_1958-11_65_6/sim_psychological-review_1958-11_65_6.pdf#page=75)
- [Can it remember arbitrary flashes without learning a category?](https://decodellms.com/papers/perceptron#paper-4) — [Ideal environment · Figures 7–10 · PDF p. 79](https://archive.org/download/sim_psychological-review_1958-11_65_6/sim_psychological-review_1958-11_65_6.pdf#page=79)
- [When can classification carry over to new shapes?](https://decodellms.com/papers/perceptron#paper-5) — [Differentiated environment · Equations 9–11 · Figure 11 · PDF p. 83](https://archive.org/download/sim_psychological-review_1958-11_65_6/sim_psychological-review_1958-11_65_6.pdf#page=83)
- [How could a response encode more than one property?](https://decodellms.com/papers/perceptron#paper-6) — [Bivalent systems · Figure 12 · conclusions on PDF pp. 86–87 · PDF p. 85](https://archive.org/download/sim_psychological-review_1958-11_65_6/sim_psychological-review_1958-11_65_6.pdf#page=85)

## Generative and Multimodal AI

### [Denoising Diffusion Probabilistic Models](https://decodellms.com/papers/diffusion)

Jonathan Ho, Ajay Jain and Pieter Abbeel · 2020 · [Original source](https://arxiv.org/abs/2006.11239v2)

Everyday example · [Could you draw a fox from static?](https://decodellms.com/papers/diffusion#everyday)

- [Why the training target is available](https://decodellms.com/papers/diffusion#paper-1) — [§2 · Equations 1–7 · PDF p. 3](https://arxiv.org/pdf/2006.11239v2#page=3)
- [A likelihood bound with three kinds of cost](https://decodellms.com/papers/diffusion#paper-2) — [§§2–3.1 · Equation 5 · PDF p. 3](https://arxiv.org/pdf/2006.11239v2#page=3)
- [Turn one noise prediction into a sample](https://decodellms.com/papers/diffusion#paper-3) — [§3.2 · Equation 11 and Algorithm 2 · PDF p. 4](https://arxiv.org/pdf/2006.11239v2#page=4)
- [Why denoising resembles following a slope](https://decodellms.com/papers/diffusion#paper-4) — [§§3.2–3.4 · Equations 12–14 · PDF p. 4](https://arxiv.org/pdf/2006.11239v2#page=4)
- [Which change actually improved the samples?](https://decodellms.com/papers/diffusion#paper-5) — [Tables 1–2 · CIFAR-10 · PDF p. 5](https://arxiv.org/pdf/2006.11239v2#page=5)
- [How one network handles a thousand times](https://decodellms.com/papers/diffusion#paper-6) — [Appendix B · Architecture and training · PDF p. 14](https://arxiv.org/pdf/2006.11239v2#page=14)
- [How many bits buy the last details?](https://decodellms.com/papers/diffusion#paper-7) — [§4.3 · Table 4 · PDF p. 13](https://arxiv.org/pdf/2006.11239v2#page=13)
- [What can two faces and a bedroom tell us?](https://decodellms.com/papers/diffusion#paper-8) — [§4.4 · Figure 8 and Table 3 · PDF p. 8](https://arxiv.org/pdf/2006.11239v2#page=8)

### [Auto-Encoding Variational Bayes](https://decodellms.com/papers/vae)

Diederik P. Kingma and Max Welling · 2013 · [Original source](https://arxiv.org/abs/1312.6114v11)

Everyday example · [Why do two handwritten zeros look different?](https://decodellms.com/papers/vae#everyday)

- [Which way does the model run?](https://decodellms.com/papers/vae#paper-1) — [§2.1 · Figure 1 · PDF p. 2](https://arxiv.org/pdf/1312.6114v11#page=2)
- [Two KL divergences do different jobs](https://decodellms.com/papers/vae#paper-2) — [§2.2 · Equations 1–3 · PDF p. 3](https://arxiv.org/pdf/1312.6114v11#page=3)
- [How to differentiate a random draw](https://decodellms.com/papers/vae#paper-3) — [§§2.3–2.4 · Algorithm 1 · PDF p. 4](https://arxiv.org/pdf/1312.6114v11#page=4)
- [What does the decoder predict?](https://decodellms.com/papers/vae#paper-4) — [§3 · Appendix C · PDF p. 11](https://arxiv.org/pdf/1312.6114v11#page=11)
- [What did the wake-sleep comparison test?](https://decodellms.com/papers/vae#paper-5) — [§5 · Figure 2 · PDF p. 7](https://arxiv.org/pdf/1312.6114v11#page=7)
- [A second experiment checks the bound](https://decodellms.com/papers/vae#paper-6) — [Figure 3 · Appendices D–F · PDF p. 8](https://arxiv.org/pdf/1312.6114v11#page=8)

### [Learning Transferable Visual Models From Natural Language Supervision](https://decodellms.com/papers/clip)

Alec Radford et al. · 2021 · [Original source](https://arxiv.org/abs/2103.00020v1)

Everyday example · [Which caption belongs in the photo album?](https://decodellms.com/papers/clip#everyday)

- [Why match captions instead of writing them?](https://decodellms.com/papers/clip#paper-1) — [§§2.2–2.3 · Figure 2 · PDF p. 3](https://arxiv.org/pdf/2103.00020v1#page=3)
- [How one batch produces a billion comparisons](https://decodellms.com/papers/clip#paper-2) — [Figure 3 · §§2.4–2.5 · PDF p. 4](https://arxiv.org/pdf/2103.00020v1#page=4)
- [What is trained and what can be reused?](https://decodellms.com/papers/clip#paper-3) — [§§2.4–2.5 · Training · PDF p. 5](https://arxiv.org/pdf/2103.00020v1#page=5)
- [Can a sentence make a better classifier?](https://decodellms.com/papers/clip#paper-4) — [§3.1 · Figures 4–5 · PDF p. 8](https://arxiv.org/pdf/2103.00020v1#page=8)
- [Will the accuracy travel to new photos?](https://decodellms.com/papers/clip#paper-5) — [§3.3 · Figures 14–15 · PDF p. 15](https://arxiv.org/pdf/2103.00020v1#page=15)
- [What did the evaluation rule out?](https://decodellms.com/papers/clip#paper-6) — [§4 · Table 2 and §5 · PDF p. 17](https://arxiv.org/pdf/2103.00020v1#page=17)
- [How a label list changes who gets hurt](https://decodellms.com/papers/clip#paper-7) — [§7 · Table 7 · PDF p. 22](https://arxiv.org/pdf/2103.00020v1#page=22)

### [High-Resolution Image Synthesis with Latent Diffusion Models](https://decodellms.com/papers/latent)

Robin Rombach et al. · 2021 · [Original source](https://arxiv.org/abs/2112.10752v2)

Everyday example · [Why start a mural with a small sketch?](https://decodellms.com/papers/latent#everyday)

- [Which details survive compression?](https://decodellms.com/papers/latent#paper-1) — [§3.1 · Perceptual image compression · PDF p. 3](https://arxiv.org/pdf/2112.10752v2#page=3)
- [What gets updated during denoising?](https://decodellms.com/papers/latent#paper-2) — [§§3.2–3.3 · Equations 2–3 and Figure 3 · PDF p. 4](https://arxiv.org/pdf/2112.10752v2#page=4)
- [How small should the grid be?](https://decodellms.com/papers/latent#paper-3) — [§4.1 · Figures 6–7 · PDF p. 6](https://arxiv.org/pdf/2112.10752v2#page=6)
- [How strongly should a prompt steer the picture?](https://decodellms.com/papers/latent#paper-4) — [§4.3 · Table 2 · PDF p. 6](https://arxiv.org/pdf/2112.10752v2#page=6)
- [Which pictures disappear when scores improve?](https://decodellms.com/papers/latent#paper-5) — [Tables 1 and 3 · ImageNet · PDF p. 7](https://arxiv.org/pdf/2112.10752v2#page=7)
- [What does it mean to restore an image?](https://decodellms.com/papers/latent#paper-6) — [§§4.4–4.5 · Tables 4–6 · PDF p. 8](https://arxiv.org/pdf/2112.10752v2#page=8)
- [When does the first stage become a liability?](https://decodellms.com/papers/latent#paper-7) — [Table 7 · Limitations and societal impact · PDF p. 9](https://arxiv.org/pdf/2112.10752v2#page=9)

### [Flamingo: a Visual Language Model for Few-Shot Learning](https://decodellms.com/papers/flamingo)

Jean-Baptiste Alayrac et al. · 2022 · [Original source](https://arxiv.org/abs/2204.14198v1)

Everyday example · [What fills the gap under a photo?](https://decodellms.com/papers/flamingo#everyday)

- [Reuse a visual encoder and a text decoder](https://decodellms.com/papers/flamingo#paper-1) — [§3.1 · Figure 3 · Table 1 · PDF p. 9](https://arxiv.org/pdf/2204.14198v1#page=9)
- [Resample space and time with learned queries](https://decodellms.com/papers/flamingo#paper-2) — [§3.1.1 · Figure 4 · PDF p. 11](https://arxiv.org/pdf/2204.14198v1#page=11)
- [Make the new route initially behave like zero](https://decodellms.com/papers/flamingo#paper-3) — [§3.1.2 · Figure 5 · Appendix C.4, Figure 14 · PDF p. 12](https://arxiv.org/pdf/2204.14198v1#page=12)
- [Trace the visual mask through an interleaved prompt](https://decodellms.com/papers/flamingo#paper-4) — [§3 · Equation 1 · §3.1.3 · Figure 6 · PDF p. 13](https://arxiv.org/pdf/2204.14198v1#page=13)
- [Mix web pages, captioned images and captioned clips](https://decodellms.com/papers/flamingo#paper-5) — [§3.2 · Figure 7 · Equation 2 · Appendix A · PDF p. 14](https://arxiv.org/pdf/2204.14198v1#page=14)
- [Format examples, choose support, and score only the answer](https://decodellms.com/papers/flamingo#paper-6) — [§3.3 · Figures 1 and 8 · §4.1.3 · PDF p. 16](https://arxiv.org/pdf/2204.14198v1#page=16)
- [Interpret the benchmarks and architecture ablations](https://decodellms.com/papers/flamingo#paper-7) — [§4.1–4.4 · Figures 2 and 9 · Tables 3, 6 and 7 · PDF p. 22](https://arxiv.org/pdf/2204.14198v1#page=22)
- [Check what the answer actually comes from](https://decodellms.com/papers/flamingo#paper-8) — [§5–6 · Figures 10–13 · Table 8 · Appendix B · PDF p. 34](https://arxiv.org/pdf/2204.14198v1#page=34)

## Machine Learning

### [Random Forests](https://decodellms.com/papers/forest)

Leo Breiman · 2001 · [Original source](https://www.stat.berkeley.edu/~breiman/randomforest2001.pdf)

Everyday example · [Would you keep this apple?](https://decodellms.com/papers/forest#everyday)

- [How does a tree compare two splits?](https://decodellms.com/papers/forest#paper-1) — [§§3–4 · Forest-RI · PDF p. 9](https://www.stat.berkeley.edu/~breiman/randomforest2001.pdf#page=9)
- [What changes as the forest grows?](https://decodellms.com/papers/forest#paper-2) — [§§2.1–2.2 · Theorems 1.2 and 2.3 · PDF p. 6](https://www.stat.berkeley.edu/~breiman/randomforest2001.pdf#page=6)
- [Use out-of-bag votes to choose a feature budget](https://decodellms.com/papers/forest#paper-3) — [§§3.1, 4 and 6 · Figure 1 · Table 2 · PDF p. 10](https://www.stat.berkeley.edu/~breiman/randomforest2001.pdf#page=10)
- [What if inputs are weak or training labels are wrong?](https://decodellms.com/papers/forest#paper-4) — [§§7–9 · Table 4 · PDF p. 16](https://www.stat.berkeley.edu/~breiman/randomforest2001.pdf#page=16)
- [What does shuffling one column tell us?](https://decodellms.com/papers/forest#paper-5) — [§10 · Figures 4–6 · PDF p. 19](https://www.stat.berkeley.edu/~breiman/randomforest2001.pdf#page=19)
- [Predict a number by averaging the trees](https://decodellms.com/papers/forest#paper-6) — [§§11–12 · Theorems 11.1–11.2 · Table 6 · PDF p. 23](https://www.stat.berkeley.edu/~breiman/randomforest2001.pdf#page=23)

### [Support-Vector Networks](https://decodellms.com/papers/svm)

Corinna Cortes & Vladimir Vapnik · 1995 · [Original source](https://link.springer.com/content/pdf/10.1007/BF00994018.pdf)

Everyday example · [Where would you paint a dividing line?](https://decodellms.com/papers/svm#everyday)

- [Why does a wider margin mean smaller weights?](https://decodellms.com/papers/svm#paper-1) — [§2.1 · Equations 6–14 · Figure 2 · PDF p. 5](https://link.springer.com/content/pdf/10.1007/BF00994018.pdf#page=5)
- [How much does a mistake cost?](https://decodellms.com/papers/svm#paper-2) — [§3 · Equations 21–24 · PDF p. 8](https://link.springer.com/content/pdf/10.1007/BF00994018.pdf#page=8)
- [How do support vectors become the prediction rule?](https://decodellms.com/papers/svm#paper-3) — [§§2.1–2.2 and 5.1 · Figures 3–4 · PDF p. 6](https://link.springer.com/content/pdf/10.1007/BF00994018.pdf#page=6)
- [Compute an expanded dot product without expanding the points](https://decodellms.com/papers/svm#paper-4) — [§§4–5.2 · Equation 39 · PDF p. 13](https://link.springer.com/content/pdf/10.1007/BF00994018.pdf#page=13)
- [What did the digit studies establish?](https://decodellms.com/papers/svm#paper-5) — [§§5.3, 6.2.1 and 6.2.2 · Tables 2–3 · Figure 9 · PDF p. 16](https://link.springer.com/content/pdf/10.1007/BF00994018.pdf#page=16)

### [XGBoost: A Scalable Tree Boosting System](https://decodellms.com/papers/xgboost)

Tianqi Chen & Carlos Guestrin · 2016 · [Original source](https://arxiv.org/abs/1603.02754v3)

Everyday example · [Why did the delivery estimate change twice?](https://decodellms.com/papers/xgboost#everyday)

- [Fit a correction to the shape of the loss](https://decodellms.com/papers/xgboost#paper-1) — [§2.2 · Equations 2–5 · PDF p. 2](https://arxiv.org/pdf/1603.02754v3#page=2)
- [Check one split using the aggregated derivatives](https://decodellms.com/papers/xgboost#paper-2) — [§2.2 · Equations 4–7 · Figure 2 · PDF p. 3](https://arxiv.org/pdf/1603.02754v3#page=3)
- [Make many small changes and sometimes use fewer features](https://decodellms.com/papers/xgboost#paper-3) — [§2.3 · Table 3 · PDF p. 3](https://arxiv.org/pdf/1603.02754v3#page=3)
- [Choose candidate cutoffs by weighted rank](https://decodellms.com/papers/xgboost#paper-4) — [§§3.1–3.3 · Algorithms 1–2 · Figure 3 · PDF p. 4](https://arxiv.org/pdf/1603.02754v3#page=4)
- [Make the scans fit the hardware](https://decodellms.com/papers/xgboost#paper-5) — [§§3.4, 4.1–4.3 · Figures 4–9 · PDF p. 5](https://arxiv.org/pdf/1603.02754v3#page=5)
- [What did the benchmarks measure?](https://decodellms.com/papers/xgboost#paper-6) — [§§6.2–6.6 · Tables 2–4 · Figures 11–13 · PDF p. 8](https://arxiv.org/pdf/1603.02754v3#page=8)

### [The Lottery Ticket Hypothesis: Finding Sparse, Trainable Neural Networks](https://decodellms.com/papers/lottery)

Jonathan Frankle and Michael Carbin · 2019 · [Original source](https://arxiv.org/abs/1803.03635v5)

Everyday example · [Could a smaller band learn the same song?](https://decodellms.com/papers/lottery#everyday)

- [What is the hypothesis actually quantifying?](https://decodellms.com/papers/lottery#paper-1) — [Section 1 · Figures 1–2 · PDF p. 2](https://arxiv.org/pdf/1803.03635v5#page=2)
- [How does the mask get chosen, and how do we score training?](https://decodellms.com/papers/lottery#paper-2) — [Section 2 · Figures 3–4 and Appendices B–D · PDF p. 4](https://arxiv.org/pdf/1803.03635v5#page=4)
- [What changes across convolutional models and dropout?](https://decodellms.com/papers/lottery#paper-3) — [Section 3 · Figures 5–6 · Appendices D and H · PDF p. 6](https://arxiv.org/pdf/1803.03635v5#page=6)
- [What do the surviving numbers look like before and after training?](https://decodellms.com/papers/lottery#paper-4) — [Appendix F · Figures 15–25 · PDF p. 20](https://arxiv.org/pdf/1803.03635v5#page=20)
- [Which knobs affect the result in the smaller networks?](https://decodellms.com/papers/lottery#paper-5) — [Appendices G–H · Figures 26–37 · PDF p. 25](https://arxiv.org/pdf/1803.03635v5#page=25)
- [Why did deeper networks need a modified training schedule?](https://decodellms.com/papers/lottery#paper-6) — [Section 4 and Appendix I · Figures 7–8 and 38–45 · PDF p. 8](https://arxiv.org/pdf/1803.03635v5#page=8)
- [Count the cost of finding the ticket separately](https://decodellms.com/papers/lottery#paper-7) — [Sections 5–6 · Appendix E, Figure 14 · PDF p. 9](https://arxiv.org/pdf/1803.03635v5#page=9)

### [The Elements of Statistical Learning](https://decodellms.com/papers/esl)

Trevor Hastie, Robert Tibshirani and Jerome Friedman · 2001 · [Original source](https://hastie.su.domains/ElemStatLearn/)

Everyday example · [How many bikes should the shop prepare?](https://decodellms.com/papers/esl#everyday)

- [What counts as one observation?](https://decodellms.com/papers/esl#paper-1) — [Chapter 1 · Introduction · PDF p. 20](https://drive.google.com/uc?export=download&id=1--Wo5Hcl2y_v3DL-tGgcJHRPdtjiVYjS#page=20)
- [Which prediction would win with unlimited data?](https://decodellms.com/papers/esl#paper-2) — [Chapter 2 · Overview of Supervised Learning · PDF p. 28](https://drive.google.com/uc?export=download&id=1--Wo5Hcl2y_v3DL-tGgcJHRPdtjiVYjS#page=28)
- [How much should a coefficient move?](https://decodellms.com/papers/esl#paper-3) — [Chapter 3 · Linear Methods for Regression · PDF p. 62](https://drive.google.com/uc?export=download&id=1--Wo5Hcl2y_v3DL-tGgcJHRPdtjiVYjS#page=62)
- [When does a score turn into a decision?](https://decodellms.com/papers/esl#paper-4) — [Chapter 4 · Linear Methods for Classification · PDF p. 120](https://drive.google.com/uc?export=download&id=1--Wo5Hcl2y_v3DL-tGgcJHRPdtjiVYjS#page=120)
- [How can a linear model turn a corner?](https://decodellms.com/papers/esl#paper-5) — [Chapter 5 · Basis Expansions and Regularization · PDF p. 158](https://drive.google.com/uc?export=download&id=1--Wo5Hcl2y_v3DL-tGgcJHRPdtjiVYjS#page=158)
- [How far should a neighbor reach?](https://decodellms.com/papers/esl#paper-6) — [Chapter 6 · Kernel Smoothing Methods · PDF p. 210](https://drive.google.com/uc?export=download&id=1--Wo5Hcl2y_v3DL-tGgcJHRPdtjiVYjS#page=210)
- [What belongs inside a validation fold?](https://decodellms.com/papers/esl#paper-7) — [Chapter 7 · Model Assessment and Selection · PDF p. 238](https://drive.google.com/uc?export=download&id=1--Wo5Hcl2y_v3DL-tGgcJHRPdtjiVYjS#page=238)
- [How sure are we about the fitted line?](https://decodellms.com/papers/esl#paper-8) — [Chapter 8 · Model Inference and Averaging · PDF p. 280](https://drive.google.com/uc?export=download&id=1--Wo5Hcl2y_v3DL-tGgcJHRPdtjiVYjS#page=280)
- [Does rain change what temperature means?](https://decodellms.com/papers/esl#paper-9) — [Chapter 9 · Additive Models, Trees, and Related Methods · PDF p. 314](https://drive.google.com/uc?export=download&id=1--Wo5Hcl2y_v3DL-tGgcJHRPdtjiVYjS#page=314)
- [What should the next tree learn?](https://decodellms.com/papers/esl#paper-10) — [Chapter 10 · Boosting and Additive Trees · PDF p. 356](https://drive.google.com/uc?export=download&id=1--Wo5Hcl2y_v3DL-tGgcJHRPdtjiVYjS#page=356)
- [Why reuse a detector across an image?](https://decodellms.com/papers/esl#paper-11) — [Chapter 11 · Neural Networks · PDF p. 408](https://drive.google.com/uc?export=download&id=1--Wo5Hcl2y_v3DL-tGgcJHRPdtjiVYjS#page=408)
- [Which points hold the boundary in place?](https://decodellms.com/papers/esl#paper-12) — [Chapter 12 · Support Vector Machines and Flexible Discriminants · PDF p. 436](https://drive.google.com/uc?export=download&id=1--Wo5Hcl2y_v3DL-tGgcJHRPdtjiVYjS#page=436)
- [How should we measure resemblance?](https://decodellms.com/papers/esl#paper-13) — [Chapter 13 · Prototype Methods and Nearest-Neighbors · PDF p. 478](https://drive.google.com/uc?export=download&id=1--Wo5Hcl2y_v3DL-tGgcJHRPdtjiVYjS#page=478)
- [What could we learn without rental counts?](https://decodellms.com/papers/esl#paper-14) — [Chapter 14 · Unsupervised Learning · PDF p. 504](https://drive.google.com/uc?export=download&id=1--Wo5Hcl2y_v3DL-tGgcJHRPdtjiVYjS#page=504)
- [Why hide useful features from a tree?](https://decodellms.com/papers/esl#paper-15) — [Chapter 15 · Random Forests · PDF p. 606](https://drive.google.com/uc?export=download&id=1--Wo5Hcl2y_v3DL-tGgcJHRPdtjiVYjS#page=606)
- [Should every model get a vote?](https://decodellms.com/papers/esl#paper-16) — [Chapter 16 · Ensemble Learning · PDF p. 624](https://drive.google.com/uc?export=download&id=1--Wo5Hcl2y_v3DL-tGgcJHRPdtjiVYjS#page=624)
- [Can two signals become independent?](https://decodellms.com/papers/esl#paper-17) — [Chapter 17 · Undirected Graphical Models · PDF p. 644](https://drive.google.com/uc?export=download&id=1--Wo5Hcl2y_v3DL-tGgcJHRPdtjiVYjS#page=644)
- [What if we have more sensors than days?](https://decodellms.com/papers/esl#paper-18) — [Chapter 18 · High-Dimensional Problems · PDF p. 668](https://drive.google.com/uc?export=download&id=1--Wo5Hcl2y_v3DL-tGgcJHRPdtjiVYjS#page=668)

## Large Language Models and Foundation Models

### [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://decodellms.com/papers/rag)

Patrick Lewis et al. · 2020 · [Original source](https://arxiv.org/abs/2005.11401v4)

Everyday example · [Which planet has a moon with methane lakes?](https://decodellms.com/papers/rag#everyday)

- [Build the library before a query arrives](https://decodellms.com/papers/rag#paper-1) — [§§2.2–2.3, 3 · Figure 1 · PDF p. 4](https://arxiv.org/pdf/2005.11401v4#page=4)
- [The correct answer gives credit to a helpful source](https://decodellms.com/papers/rag#paper-2) — [§§2.1, 2.4 · Figure 2 · PDF p. 3](https://arxiv.org/pdf/2005.11401v4#page=3)
- [Find an answer without enumerating every sentence](https://decodellms.com/papers/rag#paper-3) — [§2.5 · Appendix A · PDF p. 4](https://arxiv.org/pdf/2005.11401v4#page=4)
- [Compare open questions, generated clues and verification](https://decodellms.com/papers/rag#paper-4) — [§§3.1–4.4 · Tables 1–4 · PDF p. 6](https://arxiv.org/pdf/2005.11401v4#page=6)
- [Does learning retrieval help every kind of query?](https://decodellms.com/papers/rag#paper-5) — [§4.5 · Tables 5–6 and Figure 3 · PDF p. 8](https://arxiv.org/pdf/2005.11401v4#page=8)
- [Can you update an answer by changing the index?](https://decodellms.com/papers/rag#paper-6) — [§4.5 · Index hot-swapping · PDF p. 8](https://arxiv.org/pdf/2005.11401v4#page=8)

### [LoRA: Low-Rank Adaptation of Large Language Models](https://decodellms.com/papers/lora)

Edward J. Hu et al. · 2021 · [Original source](https://arxiv.org/abs/2106.09685v2)

Everyday example · [Can you customize a cookbook without reprinting it?](https://decodellms.com/papers/lora#everyday)

- [Why start one factor at zero and the other at random?](https://decodellms.com/papers/lora#paper-1) — [§4.1 · Figure 1 and Equation 3 · PDF p. 4](https://arxiv.org/pdf/2106.09685v2#page=4)
- [Where to spend one budget across the attention layer](https://decodellms.com/papers/lora#paper-2) — [§§4.2, 7.1–7.2 · Tables 5–6 · PDF p. 10](https://arxiv.org/pdf/2106.09685v2#page=10)
- [Optimizer memory, stored changes and latency differ](https://decodellms.com/papers/lora#paper-3) — [§§3, 4.1–4.2 · Table 1 and footnotes 4–5 · PDF p. 5](https://arxiv.org/pdf/2106.09685v2#page=5)
- [How the comparisons span classification and generation](https://decodellms.com/papers/lora#paper-4) — [§§5.1–5.5 · Tables 2–4 and Figure 2 · PDF p. 8](https://arxiv.org/pdf/2106.09685v2#page=8)
- [Which directions does a small correction recover?](https://decodellms.com/papers/lora#paper-5) — [§§7.2–7.3 · Figures 3–4 and Table 7 · PDF p. 11](https://arxiv.org/pdf/2106.09685v2#page=11)

### [Language Models are Few-Shot Learners](https://decodellms.com/papers/gpt3)

Tom B. Brown et al. · 2020 · [Original source](https://arxiv.org/abs/2005.14165v4)

Everyday example · [What belongs after “fox”?](https://decodellms.com/papers/gpt3#everyday)

- [What actually scaled from the smallest model to 175B?](https://decodellms.com/papers/gpt3#paper-1) — [§§2.1, 2.3 · Table 2.1 and Figures 2.2, 3.1 · PDF p. 8](https://arxiv.org/pdf/2005.14165v4#page=8)
- [How the training mix sampled 300 billion tokens](https://decodellms.com/papers/gpt3#paper-2) — [§2.2 · Table 2.2 and Appendix A · PDF p. 9](https://arxiv.org/pdf/2005.14165v4#page=9)
- [How were prompts and answers scored?](https://decodellms.com/papers/gpt3#paper-3) — [§2.4 · Figure 2.1 and Appendix G · PDF p. 10](https://arxiv.org/pdf/2005.14165v4#page=10)
- [Examples helped on several tasks and barely moved others](https://decodellms.com/papers/gpt3#paper-4) — [§§3.1–3.8 · Tables 3.1–3.8 · PDF p. 19](https://arxiv.org/pdf/2005.14165v4#page=19)
- [Synthetic tasks probe what a prompt can teach on the spot](https://decodellms.com/papers/gpt3#paper-5) — [§§3.9.1–3.9.3 · Tables 3.9–3.10 and Figure 3.12 · PDF p. 23](https://arxiv.org/pdf/2005.14165v4#page=23)
- [A convincing continuation can still change the facts](https://decodellms.com/papers/gpt3#paper-6) — [§§3.9.4–3.9.6 · Tables 3.11–3.12 and Figure 3.17 · PDF p. 27](https://arxiv.org/pdf/2005.14165v4#page=27)
- [Audit what was already in the training set](https://decodellms.com/papers/gpt3#paper-7) — [§§4–5 · Figures 4.1–4.2 and Appendix C · PDF p. 32](https://arxiv.org/pdf/2005.14165v4#page=32)
- [Scale leaves questions about bias, misuse and cost](https://decodellms.com/papers/gpt3#paper-8) — [§§6.1–6.3 · Figure 6.1 and Tables 6.1–6.2 · PDF p. 39](https://arxiv.org/pdf/2005.14165v4#page=39)

### [Direct Preference Optimization: Your Language Model is Secretly a Reward Model](https://decodellms.com/papers/dpo)

Rafael Rafailov et al. · 2023 · [Original source](https://arxiv.org/abs/2305.18290v3)

Everyday example · [Which help-desk reply would you rather receive?](https://decodellms.com/papers/dpo#everyday)

- [Which stages remain when you learn directly from preferences?](https://decodellms.com/papers/dpo#paper-1) — [§§3–4 · Figure 1 · PDF p. 2](https://arxiv.org/pdf/2305.18290v3#page=2)
- [Why the unknown normalization drops out](https://decodellms.com/papers/dpo#paper-2) — [§4 · Equations 3–7 and Appendix A · PDF p. 4](https://arxiv.org/pdf/2305.18290v3#page=4)
- [Follow the training signal for one pair](https://decodellms.com/papers/dpo#paper-3) — [§4 · Equation 7 and the gradient in §4 · PDF p. 5](https://arxiv.org/pdf/2305.18290v3#page=5)
- [Separate the controlled reward test from judged text quality](https://decodellms.com/papers/dpo#paper-4) — [§6 · Figures 2–3 and Appendix Figure 4 · PDF p. 7](https://arxiv.org/pdf/2305.18290v3#page=7)
- [Does the evaluator favor the same writing as people?](https://decodellms.com/papers/dpo#paper-5) — [§6.4 · Table 2 and Appendix Figure 5 · PDF p. 10](https://arxiv.org/pdf/2305.18290v3#page=10)

### [Chain-of-Thought Prompting Elicits Reasoning in Large Language Models](https://decodellms.com/papers/cot)

Jason Wei et al. · 2022 · [Original source](https://arxiv.org/abs/2201.11903v6)

Everyday example · [How many cupcakes should you pack?](https://decodellms.com/papers/cot#everyday)

- [What belongs to the example and what belongs to the test?](https://decodellms.com/papers/cot#paper-1) — [§§2–3.1 · Figures 1, 3 and Appendix G · PDF p. 4](https://arxiv.org/pdf/2201.11903v6#page=4)
- [Read the scaling result within each model family](https://decodellms.com/papers/cot#paper-2) — [§3.2 · Figures 2, 4 and Appendix Tables 1–3 · PDF p. 5](https://arxiv.org/pdf/2201.11903v6#page=5)
- [Test whether the steps, length or style carry the gain](https://decodellms.com/papers/cot#paper-3) — [§§3.3–3.4 · Figures 5–6 and Appendix Figure 11 · PDF p. 6](https://arxiv.org/pdf/2201.11903v6#page=6)
- [Extend a worked procedure beyond the demonstration length](https://decodellms.com/papers/cot#paper-4) — [§§4–5 · Figures 7–8 and Tables 4–5 · PDF p. 8](https://arxiv.org/pdf/2201.11903v6#page=8)
- [Audit skipped steps, misunderstood questions and lucky answers](https://decodellms.com/papers/cot#paper-5) — [Appendices B and D · Figures 9–10 and Tables 8–11 · PDF p. 16](https://arxiv.org/pdf/2201.11903v6#page=16)

### [Training Compute-Optimal Large Language Models](https://decodellms.com/papers/chinchilla)

Jordan Hoffmann, Sebastian Borgeaud, Arthur Mensch et al. · 2022 · [Original source](https://arxiv.org/abs/2203.15556v1)

Everyday example · [How would you spend a fixed study budget?](https://decodellms.com/papers/chinchilla#everyday)

- [Which costs belong in the comparison?](https://decodellms.com/papers/chinchilla#paper-1) — [§§1–2, Table 1 · Appendix F, Table A4 · PDF p. 3](https://arxiv.org/pdf/2203.15556v1#page=3)
- [Why can an early checkpoint mislead?](https://decodellms.com/papers/chinchilla#paper-2) — [§2 · Appendices B and D.1 · PDF p. 23](https://arxiv.org/pdf/2203.15556v1#page=23)
- [Method one · Which training run wins at each cost?](https://decodellms.com/papers/chinchilla#paper-3) — [§3.1 · Figure 2 · Appendices D.1 and J · PDF p. 5](https://arxiv.org/pdf/2203.15556v1#page=5)
- [Method two · Where does equal-cost loss turn upward?](https://decodellms.com/papers/chinchilla#paper-4) — [§3.2 · Figure 3 · Appendix C, Table A2 · PDF p. 6](https://arxiv.org/pdf/2203.15556v1#page=6)
- [Method three · Can we predict loss from both inputs?](https://decodellms.com/papers/chinchilla#paper-5) — [§3.3, Equations 2–4 · Appendix D.2, Equation 10 · PDF p. 6](https://arxiv.org/pdf/2203.15556v1#page=6)
- [Why do three similar slopes suggest different sizes?](https://decodellms.com/papers/chinchilla#paper-6) — [§3.4, Tables 2–3 · Appendices D.3 and E · PDF p. 8](https://arxiv.org/pdf/2203.15556v1#page=8)
- [Did they test the competing recommendations directly?](https://decodellms.com/papers/chinchilla#paper-7) — [Appendix D.4 · Figure A4 · PDF p. 27](https://arxiv.org/pdf/2203.15556v1#page=27)
- [What changed besides parameter count?](https://decodellms.com/papers/chinchilla#paper-8) — [§4.1, Table 4 · Appendices A, G and J · PDF p. 9](https://arxiv.org/pdf/2203.15556v1#page=9)
- [How can we compare predictions with different tokenizers?](https://decodellms.com/papers/chinchilla#paper-9) — [§4.2.1 · Figure 5 · Appendix H.1, Table A5 · PDF p. 10](https://arxiv.org/pdf/2203.15556v1#page=10)
- [Do the averages hide tasks that got worse?](https://decodellms.com/papers/chinchilla#paper-10) — [§§4.2.2 and 4.2.4 · Figures 6–7 · Tables A6–A7 · PDF p. 11](https://arxiv.org/pdf/2203.15556v1#page=11)
- [What makes two question-answering scores comparable?](https://decodellms.com/papers/chinchilla#paper-11) — [§§4.2.3–4.2.6 · Tables 7–9 · PDF p. 13](https://arxiv.org/pdf/2203.15556v1#page=13)
- [What risks remain after a lower loss?](https://decodellms.com/papers/chinchilla#paper-12) — [§4.2.7, Table 10 · §5 · Appendices H.3 and I · PDF p. 15](https://arxiv.org/pdf/2203.15556v1#page=15)

### [ReAct: Synergizing Reasoning and Acting in Language Models](https://decodellms.com/papers/react)

Shunyu Yao et al. · 2022 · [Original source](https://arxiv.org/abs/2210.03629v3)

Everyday example · [What happens when the library shelf is empty?](https://decodellms.com/papers/react#everyday)

- [Separate the actions from the notes and observations](https://decodellms.com/papers/react#paper-1) — [§§2–3.2 · Figure 1 · PDF p. 4](https://arxiv.org/pdf/2210.03629v3#page=4)
- [Choose a fallback when retrieval or agreement is weak](https://decodellms.com/papers/react#paper-2) — [§§3.2–3.3 · Figure 2 and Table 1 · PDF p. 5](https://arxiv.org/pdf/2210.03629v3#page=5)
- [What changed when the model learned from trajectories?](https://decodellms.com/papers/react#paper-3) — [§3.3 · Figure 3 and Appendix B.1 · PDF p. 7](https://arxiv.org/pdf/2210.03629v3#page=7)
- [Check the provenance of an answer and of its label](https://decodellms.com/papers/react#paper-4) — [§3.3 · Table 2 and Appendix Figure 4 · PDF p. 14](https://arxiv.org/pdf/2210.03629v3#page=14)
- [Track subgoals in simulated houses and storefronts](https://decodellms.com/papers/react#paper-5) — [§4 · Tables 3–4 and Appendix Figure 5 · PDF p. 8](https://arxiv.org/pdf/2210.03629v3#page=8)

### [Scaling Laws for Neural Language Models](https://decodellms.com/papers/scaling)

Jared Kaplan, Sam McCandlish et al. · 2020 · [Original source](https://arxiv.org/abs/2001.08361v1)

Everyday example · [Is another hour of practice worth it?](https://decodellms.com/papers/scaling#everyday)

- [Which experiment does each slope describe?](https://decodellms.com/papers/scaling#paper-1) — [§§1.2, 2.3, 3 · Appendix A, Tables 4–5 · PDF p. 4](https://arxiv.org/pdf/2001.08361v1#page=4)
- [Why leave embeddings out of the parameter count?](https://decodellms.com/papers/scaling#paper-2) — [§§2.1, 3.1–3.2.1 · Table 1 · Appendix D · PDF p. 8](https://arxiv.org/pdf/2001.08361v1#page=8)
- [Where in a sentence did larger models improve?](https://decodellms.com/papers/scaling#paper-3) — [§3.2.1 · Appendix D.5, Figures 20–21 · PDF p. 25](https://arxiv.org/pdf/2001.08361v1#page=25)
- [Will improvement carry to a different collection?](https://decodellms.com/papers/scaling#paper-4) — [§3.2.2 · Appendix D.8 · PDF p. 10](https://arxiv.org/pdf/2001.08361v1#page=10)
- [When does more capacity run into the data limit?](https://decodellms.com/papers/scaling#paper-5) — [§4, Equations 4.1–4.3 · Table 2 · §5.3 · PDF p. 11](https://arxiv.org/pdf/2001.08361v1#page=11)
- [How many tokens should go into one update?](https://decodellms.com/papers/scaling#paper-6) — [§5.1, Equations 5.1–5.5 · Appendix D · PDF p. 13](https://arxiv.org/pdf/2001.08361v1#page=13)
- [Why can a larger model need fewer updates?](https://decodellms.com/papers/scaling#paper-7) — [§§5.2–5.3, Equation 5.6 · Table 3 · Appendix D.6 · PDF p. 14](https://arxiv.org/pdf/2001.08361v1#page=14)
- [Where is the best use of a fixed budget?](https://decodellms.com/papers/scaling#paper-8) — [§§6.1–6.2 · Appendix B, Equations B.3–B.17 · PDF p. 16](https://arxiv.org/pdf/2001.08361v1#page=16)
- [Can these curves both keep falling?](https://decodellms.com/papers/scaling#paper-9) — [§6.3, Equations 6.6–6.8 · §§7–8 · Appendix C · PDF p. 17](https://arxiv.org/pdf/2001.08361v1#page=17)

## Computer Vision

### [You Only Look Once: Unified, Real-Time Object Detection](https://decodellms.com/papers/yolo)

Joseph Redmon et al. · 2016 · [Original source](https://arxiv.org/abs/1506.02640v5)

Everyday example · [Can you spot the bike and the tree at once?](https://decodellms.com/papers/yolo#everyday)

- [Where the single-pass detector gets its features](https://decodellms.com/papers/yolo#paper-1) — [§2.1–2.2 · Figure 3 · PDF p. 3](https://arxiv.org/pdf/1506.02640v5#page=3)
- [Decode all thirty numbers in each cell](https://decodellms.com/papers/yolo#paper-2) — [§2 · Figure 2 · PDF p. 2](https://arxiv.org/pdf/1506.02640v5#page=2)
- [Learn from the winning box and lightly penalize empty boxes](https://decodellms.com/papers/yolo#paper-3) — [§2.2 · Equation 3 · PDF p. 4](https://arxiv.org/pdf/1506.02640v5#page=4)
- [Count what went wrong at a fixed cutoff](https://decodellms.com/papers/yolo#paper-4) — [§4.2 · Figure 4 · PDF p. 6](https://arxiv.org/pdf/1506.02640v5#page=6)
- [Combine complementary detectors and test outside photos](https://decodellms.com/papers/yolo#paper-5) — [§4.3–4.5 · Tables 2–3 · Figure 5 · PDF p. 6](https://arxiv.org/pdf/1506.02640v5#page=6)

### [NeRF: Representing Scenes as Neural Radiance Fields for View Synthesis](https://decodellms.com/papers/nerf)

Ben Mildenhall et al. · 2020 · [Original source](https://arxiv.org/abs/2003.08934v2)

Everyday example · [What would the mug look like from the other side?](https://decodellms.com/papers/nerf#everyday)

- [One position, different looks](https://decodellms.com/papers/nerf#paper-1) — [§3 · Figures 2–3 · Appendix A, Figure 7 · PDF p. 5](https://arxiv.org/pdf/2003.08934v2#page=5)
- [Derive the color weights along a camera ray](https://decodellms.com/papers/nerf#paper-2) — [§4 · Equations 1–3 · PDF p. 6](https://arxiv.org/pdf/2003.08934v2#page=6)
- [Give the network coordinates at several scales](https://decodellms.com/papers/nerf#paper-3) — [§5.1 · Equation 4 · Figure 4 · PDF p. 7](https://arxiv.org/pdf/2003.08934v2#page=7)
- [Train both passes, then render with the fine pass](https://decodellms.com/papers/nerf#paper-4) — [§5.2–5.3 · Equations 5–6 · PDF p. 9](https://arxiv.org/pdf/2003.08934v2#page=9)
- [Check what each component contributed](https://decodellms.com/papers/nerf#paper-5) — [§6.4 · Table 2 · PDF p. 14](https://arxiv.org/pdf/2003.08934v2#page=14)
- [Understand which views the test actually holds out](https://decodellms.com/papers/nerf#paper-6) — [§6.1–6.3 · Table 1 · Appendix A · PDF p. 10](https://arxiv.org/pdf/2003.08934v2#page=10)

### [An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale](https://decodellms.com/papers/vit)

Alexey Dosovitskiy et al. · 2020 · [Original source](https://arxiv.org/abs/2010.11929v2)

Everyday example · [Can you recognize a bird from puzzle pieces?](https://decodellms.com/papers/vit#everyday)

- [Follow one turn through a ViT encoder block](https://decodellms.com/papers/vit#paper-1) — [§3.1 · Equations 1–4 · Appendix A · PDF p. 3](https://arxiv.org/pdf/2010.11929v2#page=3)
- [Change the resolution while preserving the patch rule](https://decodellms.com/papers/vit#paper-2) — [§3.2 · Appendix B.1 · PDF p. 4](https://arxiv.org/pdf/2010.11929v2#page=4)
- [Measure how scale changes the useful model size](https://decodellms.com/papers/vit#paper-3) — [§4.1 and §4.3 · Figures 3–4 · Appendix D.1, Table 5 · PDF p. 15](https://arxiv.org/pdf/2010.11929v2#page=15)
- [Compare pure, hybrid, and convolutional models](https://decodellms.com/papers/vit#paper-4) — [§4.2 and §4.4 · Tables 1–2 · Figure 5 · PDF p. 7](https://arxiv.org/pdf/2010.11929v2#page=7)
- [Inspect what the model learned about flat images](https://decodellms.com/papers/vit#paper-5) — [§4.5 · Figures 6–7 · Appendix D.3–D.4 · PDF p. 8](https://arxiv.org/pdf/2010.11929v2#page=8)

### [Histograms of Oriented Gradients for Human Detection](https://decodellms.com/papers/hog)

Navneet Dalal and Bill Triggs · 2005 · [Original source](https://lear.inrialpes.fr/people/triggs/pubs/Dalal-cvpr05.pdf)

Everyday example · [Can you recognize a walker in a silhouette?](https://decodellms.com/papers/hog#everyday)

- [Follow the full feature extraction route](https://decodellms.com/papers/hog#paper-1) — [§3 · Figure 1 · PDF p. 2](https://lear.inrialpes.fr/people/triggs/pubs/Dalal-cvpr05.pdf#page=2)
- [Keep the orientation while moving an edge between cells](https://decodellms.com/papers/hog#paper-2) — [§6.2–6.3 · Figure 4a–b · PDF p. 5](https://lear.inrialpes.fr/people/triggs/pubs/Dalal-cvpr05.pdf#page=5)
- [Choose how much neighborhood one block captures](https://decodellms.com/papers/hog#paper-3) — [§6.4 · Figures 4c–d and 5 · PDF p. 5](https://lear.inrialpes.fr/people/triggs/pubs/Dalal-cvpr05.pdf#page=5)
- [Train on false positives before measuring recall](https://decodellms.com/papers/hog#paper-4) — [§4 · Figure 2 · PDF p. 3](https://lear.inrialpes.fr/people/triggs/pubs/Dalal-cvpr05.pdf#page=3)
- [Read the error curves and the learned weights](https://decodellms.com/papers/hog#paper-5) — [§5–6.7 · Figures 3 and 6 · PDF p. 4](https://lear.inrialpes.fr/people/triggs/pubs/Dalal-cvpr05.pdf#page=4)

### [Faster R-CNN: Towards Real-Time Object Detection with Region Proposal Networks](https://decodellms.com/papers/faster-rcnn)

Shaoqing Ren et al. · 2015 · [Original source](https://arxiv.org/abs/1506.01497v3)

Everyday example · [Where should you look for the sun?](https://decodellms.com/papers/faster-rcnn#everyday)

- [Move proposals onto the detector’s feature grid](https://decodellms.com/papers/faster-rcnn#paper-1) — [§3 · Figure 2 · PDF p. 3](https://arxiv.org/pdf/1506.01497v3#page=3)
- [Compare three ways to cover size and shape](https://decodellms.com/papers/faster-rcnn#paper-2) — [§3.1.1 · Figure 1 · Table 8 · PDF p. 4](https://arxiv.org/pdf/1506.01497v3#page=4)
- [Write the anchor loss and decode one proposal](https://decodellms.com/papers/faster-rcnn#paper-3) — [§3.1.2–3.1.3 · Figure 3 · Equations 1–2 · PDF p. 5](https://arxiv.org/pdf/1506.01497v3#page=5)
- [Bring the two stages onto a common backbone](https://decodellms.com/papers/faster-rcnn#paper-4) — [§3.2–3.3 · 4-step alternating training · PDF p. 6](https://arxiv.org/pdf/1506.01497v3#page=6)
- [Determine whether the shortlist still reaches the objects](https://decodellms.com/papers/faster-rcnn#paper-5) — [§4.1 · Figure 4 · Tables 2 and 10 · PDF p. 10](https://arxiv.org/pdf/1506.01497v3#page=10)
- [Separate speed, dataset scale and detection accuracy](https://decodellms.com/papers/faster-rcnn#paper-6) — [§4.1–4.3 · Figures 5–6 · Tables 5 and 11 · PDF p. 8](https://arxiv.org/pdf/1506.01497v3#page=8)

## Reinforcement Learning

### [Proximal Policy Optimization Algorithms](https://decodellms.com/papers/ppo)

John Schulman et al. · 2017 · [Original source](https://arxiv.org/abs/1707.06347v2)

Everyday example · [How much should one good catch change your game?](https://decodellms.com/papers/ppo#everyday)

- [Why does the ratio refer to the policy that collected the data?](https://decodellms.com/papers/ppo#paper-1) — [§2–3 · Equations 1–7 · PDF p. 3](https://arxiv.org/pdf/1707.06347v2#page=3)
- [How does PPO estimate an advantage from a short trajectory?](https://decodellms.com/papers/ppo#paper-2) — [§5 · Equations 9–12 and Algorithm 1 · PDF p. 5](https://arxiv.org/pdf/1707.06347v2#page=5)
- [What does optimizing the policy also involve?](https://decodellms.com/papers/ppo#paper-3) — [§3 and §5 · Equation 9 and Algorithm 1 · PDF p. 5](https://arxiv.org/pdf/1707.06347v2#page=5)
- [What if you penalize overall change instead?](https://decodellms.com/papers/ppo#paper-4) — [§2.2 and §4 · Equations 3–5 and 8 · PDF p. 4](https://arxiv.org/pdf/1707.06347v2#page=4)
- [What changes when success means learning sooner?](https://decodellms.com/papers/ppo#paper-5) — [§6.2–6.4 · Figures 3–4 and Table 2 · PDF p. 8](https://arxiv.org/pdf/1707.06347v2#page=8)

### [Playing Atari with Deep Reinforcement Learning](https://decodellms.com/papers/dqn)

Volodymyr Mnih et al. · 2013 · [Original source](https://arxiv.org/abs/1312.5602v1)

Everyday example · [Which turn should the delivery robot take?](https://decodellms.com/papers/dqn#everyday)

- [What counts as the same situation?](https://decodellms.com/papers/dqn#paper-1) — [§2 and §4.1 · PDF p. 5](https://arxiv.org/pdf/1312.5602v1#page=5)
- [Why does the target use the best next move?](https://decodellms.com/papers/dqn#paper-2) — [§2 · Equations 1–3 · PDF p. 3](https://arxiv.org/pdf/1312.5602v1#page=3)
- [Who tried the move and who gets credit?](https://decodellms.com/papers/dqn#paper-3) — [§4 · Algorithm 1 · PDF p. 5](https://arxiv.org/pdf/1312.5602v1#page=5)
- [What made the seven-game experiment comparable?](https://decodellms.com/papers/dqn#paper-4) — [§5–5.2 · Figures 2–3 · PDF p. 6](https://arxiv.org/pdf/1312.5602v1#page=6)
- [How much did the result vary by game?](https://decodellms.com/papers/dqn#paper-5) — [§5.3 · Table 1 · PDF p. 8](https://arxiv.org/pdf/1312.5602v1#page=8)

### [Dream to Control: Learning Behaviors by Latent Imagination](https://decodellms.com/papers/dreamer)

Danijar Hafner et al. · 2019 · [Original source](https://arxiv.org/abs/1912.01603v3)

Everyday example · [Can a robot practice without moving?](https://decodellms.com/papers/dreamer#everyday)

- [What does the world model remember?](https://decodellms.com/papers/dreamer#paper-1) — [§2 and §4 · Equations 1 and 9–10 · PDF p. 6](https://arxiv.org/pdf/1912.01603v3#page=6)
- [What does the critic add to an imagined return?](https://decodellms.com/papers/dreamer#paper-2) — [§3 · Equations 4–6 and Figure 4 · PDF p. 4](https://arxiv.org/pdf/1912.01603v3#page=4)
- [How can a future imagined reward change an early push?](https://decodellms.com/papers/dreamer#paper-3) — [§3 · Equations 3 and 7–8 · PDF p. 5](https://arxiv.org/pdf/1912.01603v3#page=5)
- [Why learn an actor if the model can already plan?](https://decodellms.com/papers/dreamer#paper-4) — [§2–3, §6 and Appendix D · Figures 4 and 10 · PDF p. 17](https://arxiv.org/pdf/1912.01603v3#page=17)
- [Which parts of the evidence concern experience, compute or representation?](https://decodellms.com/papers/dreamer#paper-5) — [§6 · Figures 6 and 8 · PDF p. 8](https://arxiv.org/pdf/1912.01603v3#page=8)

### [Mastering the game of Go with deep neural networks and tree search](https://decodellms.com/papers/alphago)

David Silver, Aja Huang et al. · 2016 · [Original source](https://storage.googleapis.com/deepmind-media/alphago/AlphaGoNaturePaper.pdf)

Everyday example · [Which move deserves a closer look?](https://decodellms.com/papers/alphago#everyday)

- [What makes a good starting point for search?](https://decodellms.com/papers/alphago#paper-1) — [Main text · Figure 1 and Extended Data Tables 2–4 · PDF p. 2](https://storage.googleapis.com/deepmind-media/alphago/AlphaGoNaturePaper.pdf#page=2)
- [Why train three different move-related components?](https://decodellms.com/papers/alphago#paper-2) — [Main text · Figures 1–2 · PDF p. 2](https://storage.googleapis.com/deepmind-media/alphago/AlphaGoNaturePaper.pdf#page=2)
- [What exactly does one search simulation do?](https://decodellms.com/papers/alphago#paper-3) — [Figure 3 · Methods, Search algorithm · PDF p. 7](https://storage.googleapis.com/deepmind-media/alphago/AlphaGoNaturePaper.pdf#page=7)
- [How do asynchronous search and hardware work together?](https://decodellms.com/papers/alphago#paper-4) — [Methods · Figure 4c and Extended Data Tables 8, 10–11 · PDF p. 7](https://storage.googleapis.com/deepmind-media/alphago/AlphaGoNaturePaper.pdf#page=7)
- [What does a move analysis reveal that a match score cannot?](https://decodellms.com/papers/alphago#paper-5) — [Figures 4a–b and 5 · Extended Data Tables 6–7 · PDF p. 4](https://storage.googleapis.com/deepmind-media/alphago/AlphaGoNaturePaper.pdf#page=4)
- [Which matches support the headline result?](https://decodellms.com/papers/alphago#paper-6) — [Figure 6 and Extended Data Table 1 · PDF p. 10](https://storage.googleapis.com/deepmind-media/alphago/AlphaGoNaturePaper.pdf#page=10)

### [Asynchronous Methods for Deep Reinforcement Learning](https://decodellms.com/papers/a3c)

Volodymyr Mnih et al. · 2016 · [Original source](https://arxiv.org/abs/1602.01783v2)

Everyday example · [Can three couriers teach each other on the go?](https://decodellms.com/papers/a3c#everyday)

- [What problem did parallel experience address?](https://decodellms.com/papers/a3c#paper-1) — [Sections 1–4 · Parallel actor-learners · PDF p. 3](https://arxiv.org/pdf/1602.01783v2#page=3)
- [How do the four asynchronous algorithms learn?](https://decodellms.com/papers/a3c#paper-2) — [Section 4 and Supplementary Algorithms S1–S3 · PDF p. 14](https://arxiv.org/pdf/1602.01783v2#page=14)
- [What helps many workers share one optimizer?](https://decodellms.com/papers/a3c#paper-3) — [Section 4 and Supplementary Section 7 · Figures 2, S5, S11 · PDF p. 11](https://arxiv.org/pdf/1602.01783v2#page=11)
- [Did more workers save steps or only time?](https://decodellms.com/papers/a3c#paper-4) — [Section 5.5 · Table 2 · Figures 3–4 and S9–S10 · PDF p. 8](https://arxiv.org/pdf/1602.01783v2#page=8)
- [Where did the benchmark evidence travel?](https://decodellms.com/papers/a3c#paper-5) — [Sections 5.1–5.4 · Table 1 and Figures S6–S8 · PDF p. 5](https://arxiv.org/pdf/1602.01783v2#page=5)

## Deep Learning

### [Deep Residual Learning for Image Recognition](https://decodellms.com/papers/resnet)

Kaiming He et al. · 2015 · [Original source](https://arxiv.org/abs/1512.03385v1)

Everyday example · [Would you rewrite the whole shopping list?](https://decodellms.com/papers/resnet#everyday)

- [Why did the deeper plain network train worse?](https://decodellms.com/papers/resnet#paper-1) — [§1 · Figure 1 · §4.1 · Figure 4 · PDF p. 5](https://arxiv.org/pdf/1512.03385v1#page=5)
- [What does a shortcut contribute during backpropagation?](https://decodellms.com/papers/resnet#paper-2) — [§3.1–3.2 · Equations 1–2 · Figure 2 · PDF p. 3](https://arxiv.org/pdf/1512.03385v1#page=3)
- [Follow the feature map through the image network](https://decodellms.com/papers/resnet#paper-3) — [§3.3–3.4 · Figure 3 · Table 1 · PDF p. 4](https://arxiv.org/pdf/1512.03385v1#page=4)
- [Make room for more layers with a bottleneck](https://decodellms.com/papers/resnet#paper-4) — [§4.1 · Figure 5 · Tables 1 and 3 · PDF p. 6](https://arxiv.org/pdf/1512.03385v1#page=6)
- [When did an extra thousand layers stop helping?](https://decodellms.com/papers/resnet#paper-5) — [§4.2 · Table 6 · Figures 6–7 · PDF p. 7](https://arxiv.org/pdf/1512.03385v1#page=7)
- [Reuse the learned visual features for detection](https://decodellms.com/papers/resnet#paper-6) — [§4.3 · Tables 7–8 · Appendix A · PDF p. 8](https://arxiv.org/pdf/1512.03385v1#page=8)

### [Generative Adversarial Nets](https://decodellms.com/papers/gan)

Ian Goodfellow et al. · 2014 · [Original source](https://arxiv.org/abs/1406.2661v1)

Everyday example · [Could a handwriting game teach someone to draw?](https://decodellms.com/papers/gan#everyday)

- [Write the game as two measurable goals](https://decodellms.com/papers/gan#paper-1) — [§3 · Equation 1 · Algorithm 1 · PDF p. 3](https://arxiv.org/pdf/1406.2661v1#page=3)
- [Why did the generator need a stronger signal?](https://decodellms.com/papers/gan#paper-2) — [§3 · Equation 1 and following discussion · PDF p. 3](https://arxiv.org/pdf/1406.2661v1#page=3)
- [Why does a perfect discriminator settle on fifty-fifty?](https://decodellms.com/papers/gan#paper-3) — [§4.1 · Proposition 1 · Theorem 1 · Equations 2–6 · PDF p. 4](https://arxiv.org/pdf/1406.2661v1#page=4)
- [Check fidelity and variety with the experiments](https://decodellms.com/papers/gan#paper-4) — [§5 · Table 1 · Figures 2–3 · PDF p. 6](https://arxiv.org/pdf/1406.2661v1#page=6)
- [What the method makes easy, and what it leaves hard](https://decodellms.com/papers/gan#paper-5) — [§6 · Table 2 · §7 · PDF p. 7](https://arxiv.org/pdf/1406.2661v1#page=7)

### [BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding](https://decodellms.com/papers/bert)

Jacob Devlin et al. · 2018 · [Original source](https://arxiv.org/abs/1810.04805v2)

Everyday example · [What word did the rain wash away?](https://decodellms.com/papers/bert#everyday)

- [Pack both sides of a task into one sequence](https://decodellms.com/papers/bert#paper-1) — [§3 · Figure 2 · Appendix A.5 · PDF p. 5](https://arxiv.org/pdf/1810.04805v2#page=5)
- [What exactly does pre-training optimize?](https://decodellms.com/papers/bert#paper-2) — [§3.1 · Appendix A.1–A.2 · PDF p. 13](https://arxiv.org/pdf/1810.04805v2#page=13)
- [Test what bidirectionality and next-sentence prediction add](https://decodellms.com/papers/bert#paper-3) — [§5.1 · Table 5 · PDF p. 8](https://arxiv.org/pdf/1810.04805v2#page=8)
- [Teach the reader to withhold an answer](https://decodellms.com/papers/bert#paper-4) — [§4.2–4.3 · Tables 2–3 · PDF p. 7](https://arxiv.org/pdf/1810.04805v2#page=7)
- [How broadly did the same encoder transfer?](https://decodellms.com/papers/bert#paper-5) — [§4.1 and §4.4 · Tables 1 and 4 · PDF p. 6](https://arxiv.org/pdf/1810.04805v2#page=6)
- [Choose between updating the encoder and freezing it](https://decodellms.com/papers/bert#paper-6) — [§5.2–5.3 · Tables 6–7 · PDF p. 9](https://arxiv.org/pdf/1810.04805v2#page=9)

### [ImageNet Classification with Deep Convolutional Neural Networks](https://decodellms.com/papers/alexnet)

Alex Krizhevsky, Ilya Sutskever and Geoffrey E. Hinton · 2012 · [Original source](https://papers.nips.cc/paper_files/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf)

Everyday example · [How do little lines turn into a landscape?](https://decodellms.com/papers/alexnet#everyday)

- [Why did a faster activation make a larger experiment practical?](https://decodellms.com/papers/alexnet#paper-1) — [Section 3.1 · Figure 1 · PDF p. 3](https://papers.nips.cc/paper_files/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf#page=3)
- [Trace the architecture and its two-GPU connections](https://decodellms.com/papers/alexnet#paper-2) — [Sections 3.2 and 3.5 · Figure 2 · PDF p. 5](https://papers.nips.cc/paper_files/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf#page=5)
- [Create more views and make hidden units share the load](https://decodellms.com/papers/alexnet#paper-3) — [Sections 4.1–4.2 · augmentation and dropout · PDF p. 6](https://papers.nips.cc/paper_files/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf#page=6)
- [See what the first filters learned](https://decodellms.com/papers/alexnet#paper-4) — [Sections 5 and 6.1 · Figure 3 · PDF p. 6](https://papers.nips.cc/paper_files/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf#page=6)
- [Read predictions and neighbors as different tests](https://decodellms.com/papers/alexnet#paper-5) — [Section 6.1 · Figure 4 · PDF p. 8](https://papers.nips.cc/paper_files/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf#page=8)
- [Separate years, splits and model counts when reading the scores](https://decodellms.com/papers/alexnet#paper-6) — [Section 6 · Tables 1–2 · PDF p. 7](https://papers.nips.cc/paper_files/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf#page=7)

## Natural Language Processing (NLP)

### [Efficient Estimation of Word Representations in Vector Space](https://decodellms.com/papers/word2vec)

Tomas Mikolov et al. · 2013 · [Original source](https://arxiv.org/abs/1301.3781v3)

Everyday example · [Could you learn two words without a dictionary?](https://decodellms.com/papers/word2vec#everyday)

- [What did the authors remove from a language model?](https://decodellms.com/papers/word2vec#paper-1) — [§§2.1–3.2 · Equations 2–5 · PDF p. 3](https://arxiv.org/pdf/1301.3781v3#page=3)
- [A tree scores the word without visiting every word](https://decodellms.com/papers/word2vec#paper-2) — [§2.1 · Hierarchical softmax · PDF p. 3](https://arxiv.org/pdf/1301.3781v3#page=3)
- [Distant words get fewer chances to teach](https://decodellms.com/papers/word2vec#paper-3) — [§3.2 · Figure 1 · PDF p. 4](https://arxiv.org/pdf/1301.3781v3#page=4)
- [Where did extra training time pay off?](https://decodellms.com/papers/word2vec#paper-4) — [§4.2–4.4 · Tables 2, 5 and 6 · PDF p. 8](https://arxiv.org/pdf/1301.3781v3#page=8)
- [Analogy and sentence completion test different skills](https://decodellms.com/papers/word2vec#paper-5) — [§§4.1, 4.5, 5 · Tables 1, 7 and 8 · PDF p. 9](https://arxiv.org/pdf/1301.3781v3#page=9)

### [GloVe: Global Vectors for Word Representation](https://decodellms.com/papers/glove)

Jeffrey Pennington et al. · 2014 · [Original source](https://aclanthology.org/D14-1162/)

Everyday example · [Why does “solid” help distinguish ice from steam?](https://decodellms.com/papers/glove#everyday)

- [Why does a difference between vectors encode a ratio?](https://decodellms.com/papers/glove#paper-1) — [§3 · Equations 3–8 and Table 1 · PDF p. 3](https://aclanthology.org/D14-1162.pdf#page=3)
- [Why train on pairs that were actually seen?](https://decodellms.com/papers/glove#paper-2) — [§3 · Equations 7–9 and Figure 1 · PDF p. 4](https://aclanthology.org/D14-1162.pdf#page=4)
- [What changes when counts are collected first?](https://decodellms.com/papers/glove#paper-3) — [§§3.1–3.2 · Equations 10–21 · PDF p. 5](https://aclanthology.org/D14-1162.pdf#page=5)
- [Corpus, window and width move different scores](https://decodellms.com/papers/glove#paper-4) — [§§4.2, 4.4–4.7 · Figures 2–4 and Table 2 · PDF p. 9](https://aclanthology.org/D14-1162.pdf#page=9)
- [Similar words and useful features are separate tests](https://decodellms.com/papers/glove#paper-5) — [§§4.1–4.3 · Tables 3–4 · PDF p. 8](https://aclanthology.org/D14-1162.pdf#page=8)

### [Deep Contextualized Word Representations](https://decodellms.com/papers/elmo)

Matthew E. Peters et al. · 2018 · [Original source](https://arxiv.org/abs/1802.05365v2)

Everyday example · [What does “play” mean tonight?](https://decodellms.com/papers/elmo#everyday)

- [What travels through the two language models?](https://decodellms.com/papers/elmo#paper-1) — [§§3.1–3.4 · Appendix A · PDF p. 4](https://arxiv.org/pdf/1802.05365v2#page=4)
- [Learn a mix, a scale and a place to insert it](https://decodellms.com/papers/elmo#paper-2) — [§§3.2–3.3, 5.1–5.2 · Equation 1 and Tables 2–3 · PDF p. 6](https://arxiv.org/pdf/1802.05365v2#page=6)
- [How do you test what a layer knows?](https://decodellms.com/papers/elmo#paper-3) — [§5.3 · Tables 4–6 · PDF p. 7](https://arxiv.org/pdf/1802.05365v2#page=7)
- [Pretraining changes how much labeled data you need](https://decodellms.com/papers/elmo#paper-4) — [§§3.4, 5.4–5.5 · Figures 1–2 and Appendix Table 7 · PDF p. 8](https://arxiv.org/pdf/1802.05365v2#page=8)
- [Read the six task scores in their own units](https://decodellms.com/papers/elmo#paper-5) — [§4 · Table 1 · PDF p. 5](https://arxiv.org/pdf/1802.05365v2#page=5)

### [Language Models are Unsupervised Multitask Learners](https://decodellms.com/papers/gpt2)

Alec Radford et al. · 2019 · [Original source](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf)

Everyday example · [How does a phone finish a sentence?](https://decodellms.com/papers/gpt2#everyday)

- [How much did model size matter across tasks?](https://decodellms.com/papers/gpt2#paper-1) — [§§2.3–3.1 · Tables 2–3 and Figure 1 · PDF p. 5](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf#page=5)
- [Where did WebText and its vocabulary come from?](https://decodellms.com/papers/gpt2#paper-2) — [§§2.1–2.2 · Table 1 · PDF p. 3](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf#page=3)
- [Why is filling in a blank different from continuing a passage?](https://decodellms.com/papers/gpt2#paper-3) — [§§3.2–3.5 · Figures 2–3 · PDF p. 6](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf#page=6)
- [What transfers poorly even with useful prompts?](https://decodellms.com/papers/gpt2#paper-4) — [§§3.6–3.8, 4 · Tables 4–5 and Figure 4 · PDF p. 7](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf#page=7)
- [How did the authors look for repeated text?](https://decodellms.com/papers/gpt2#paper-5) — [§4 · Table 6 and Appendix A Figure 5 · PDF p. 13](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf#page=13)

### [The Illustrated Transformer](https://decodellms.com/papers/illustrated)

Jay Alammar · 2018 · [Original source](https://jalammar.github.io/illustrated-transformer/)

Everyday example · [Why ask two readers about the same word?](https://decodellms.com/papers/illustrated#everyday)

- [Which operations let words talk to each other?](https://decodellms.com/papers/illustrated#paper-1) — [Bringing The Tensors Into The Picture · Now We’re Encoding!](https://jalammar.github.io/illustrated-transformer/#now-were-encoding)
- [How does one question become a whole matrix?](https://decodellms.com/papers/illustrated#paper-2) — [Self-Attention in Detail · Matrix Calculation of Self-Attention](https://jalammar.github.io/illustrated-transformer/#matrix-calculation-of-self-attention)
- [Can two heads disagree about the same pronoun?](https://decodellms.com/papers/illustrated#paper-3) — [Self-Attention at a High Level · The Beast With Many Heads](https://jalammar.github.io/illustrated-transformer/#the-beast-with-many-heads)
- [Why are there two different striped pictures?](https://decodellms.com/papers/illustrated#paper-4) — [Representing The Order of The Sequence Using Positional Encoding](https://jalammar.github.io/illustrated-transformer/#representing-the-order-of-the-sequence-using-positional-encoding)
- [What does the shortcut preserve?](https://decodellms.com/papers/illustrated#paper-5) — [The Residuals](https://jalammar.github.io/illustrated-transformer/#the-residuals)
- [When is the answer visible to the decoder?](https://decodellms.com/papers/illustrated#paper-6) — [The Decoder Side · The Final Linear and Softmax Layer](https://jalammar.github.io/illustrated-transformer/#the-decoder-side)
- [What signal moves the weights during training?](https://decodellms.com/papers/illustrated#paper-7) — [Recap Of Training · The Loss Function](https://jalammar.github.io/illustrated-transformer/#the-loss-function)
- [What if the best first word leads to a weak ending?](https://decodellms.com/papers/illustrated#paper-8) — [The Loss Function · Go Forth And Transform](https://jalammar.github.io/illustrated-transformer/#the-loss-function)

## AI Ethics and Fairness

### [Gender Shades: Intersectional Accuracy Disparities in Commercial Gender Classification](https://decodellms.com/papers/shades)

Joy Buolamwini and Timnit Gebru · 2018 · [Original source](https://proceedings.mlr.press/v81/buolamwini18a.html)

Everyday example · [Can a 90% success rate hide a problem?](https://decodellms.com/papers/shades#everyday)

- [The benchmark was built for an audit](https://decodellms.com/papers/shades#paper-1) — [§3.1–3.5 · Tables 1–3 · Figure 3 · PDF p. 7](https://proceedings.mlr.press/v81/buolamwini18a/buolamwini18a.pdf#page=7)
- [Follow the denominator through the audit](https://decodellms.com/papers/shades#paper-2) — [§4.2–4.4 · Table 4 · Supplement Tables 1–2 · PDF p. 9](https://proceedings.mlr.press/v81/buolamwini18a/buolamwini18a.pdf#page=9)
- [The three products showed different error patterns](https://decodellms.com/papers/shades#paper-3) — [§4.4–4.5 · Table 4 · PDF p. 9](https://proceedings.mlr.press/v81/buolamwini18a/buolamwini18a.pdf#page=9)
- [What did the more consistent photos test?](https://decodellms.com/papers/shades#paper-4) — [§4.4, §4.7 · Table 5 · PDF p. 10](https://proceedings.mlr.press/v81/buolamwini18a/buolamwini18a.pdf#page=10)
- [What a confidence score could and could not reveal](https://decodellms.com/papers/shades#paper-5) — [§4.6–5 · Figure 4 · PDF p. 11](https://proceedings.mlr.press/v81/buolamwini18a/buolamwini18a.pdf#page=11)

### [Datasheets for Datasets](https://decodellms.com/papers/datasheets)

Timnit Gebru et al. · 2018 · [Original source](https://arxiv.org/abs/1803.09010v8)

Everyday example · [Where did all the owls go?](https://decodellms.com/papers/datasheets#everyday)

- [Start the questions before collecting the first file](https://decodellms.com/papers/datasheets#paper-1) — [§1–3 · Development process and workflow · PDF p. 3](https://arxiv.org/pdf/1803.09010v8#page=3)
- [Design the composition and collection records together](https://decodellms.com/papers/datasheets#paper-2) — [§3.1–3.3 · Motivation, composition and collection · PDF p. 5](https://arxiv.org/pdf/1803.09010v8#page=5)
- [Reconstruct the movie-review example](https://decodellms.com/papers/datasheets#paper-3) — [Appendix · Figures 1–3 · PDF p. 17](https://arxiv.org/pdf/1803.09010v8#page=17)
- [Distribution and maintenance matter after publication](https://decodellms.com/papers/datasheets#paper-4) — [§3.6–3.7 · Appendix, Figures 3–4 · PDF p. 9](https://arxiv.org/pdf/1803.09010v8#page=9)
- [Use unknowns to improve the next release](https://decodellms.com/papers/datasheets#paper-5) — [§3.5, §4 · Impact and challenges · PDF p. 10](https://arxiv.org/pdf/1803.09010v8#page=10)

### [Model Cards for Model Reporting](https://decodellms.com/papers/cards)

Margaret Mitchell et al. · 2018 · [Original source](https://arxiv.org/abs/1810.03993v2)

Everyday example · [Would this parcel scanner work on the night shift?](https://decodellms.com/papers/cards#everyday)

- [Build a card that another team can use](https://decodellms.com/papers/cards#paper-1) — [§4.1–4.3, §4.5–4.9 · Figure 1 · PDF p. 3](https://arxiv.org/pdf/1810.03993v2#page=3)
- [The same four cells answer four different questions](https://decodellms.com/papers/cards#paper-2) — [§4.4.1 · Classification systems · PDF p. 5](https://arxiv.org/pdf/1810.03993v2#page=5)
- [How much evidence is there for a difference?](https://decodellms.com/papers/cards#paper-3) — [§4.4.3, §4.7, §5.1 · Figure 2 · PDF p. 7](https://arxiv.org/pdf/1810.03993v2#page=7)
- [A rating curve can test separation without choosing a threshold](https://decodellms.com/papers/cards#paper-4) — [§4.4.2, §5.2 · Figure 3 · PDF p. 8](https://arxiv.org/pdf/1810.03993v2#page=8)
- [Make room for missing evidence and ethical questions](https://decodellms.com/papers/cards#paper-5) — [§4.3–4.9, §6 · PDF p. 6](https://arxiv.org/pdf/1810.03993v2#page=6)

### [The Mythos of Model Interpretability](https://decodellms.com/papers/mythos)

Zachary C. Lipton · 2017 · [Original source](https://arxiv.org/abs/1606.03490v3)

Everyday example · [Should you trust a frost warning?](https://decodellms.com/papers/mythos#everyday)

- [What is missing from an accuracy score?](https://decodellms.com/papers/mythos#paper-1) — [§1–2 · Figure 1 · PDF p. 2](https://arxiv.org/pdf/1606.03490v3#page=2)
- [Three properties can make a model transparent](https://decodellms.com/papers/mythos#paper-2) — [§3.1.1–3.1.3 · PDF p. 4](https://arxiv.org/pdf/1606.03490v3#page=4)
- [An explanation may be informative without replaying the model](https://decodellms.com/papers/mythos#paper-3) — [§3.2.1–3.2.4 · Figure 2 · PDF p. 6](https://arxiv.org/pdf/1606.03490v3#page=6)
- [An association can break when someone acts on it](https://decodellms.com/papers/mythos#paper-4) — [§2.2–2.3 · PDF p. 3](https://arxiv.org/pdf/1606.03490v3#page=3)
- [Make a claim someone can check](https://decodellms.com/papers/mythos#paper-5) — [§4.1–4.3 · PDF p. 7](https://arxiv.org/pdf/1606.03490v3#page=7)

### [Fairness and Abstraction in Sociotechnical Systems](https://decodellms.com/papers/abstraction)

Andrew D. Selbst et al. · 2018 · [Original source](https://sorelle.friedler.net/papers/sts_fat2019.pdf)

Everyday example · [Do equal room bookings mean equal access?](https://decodellms.com/papers/abstraction#everyday)

- [A boundary is a choice about what counts](https://decodellms.com/papers/abstraction#paper-1) — [§2.1 and §3.1 · PDF p. 2](https://sorelle.friedler.net/papers/sts_fat2019.pdf#page=2)
- [Test assumptions before moving a rule](https://decodellms.com/papers/abstraction#paper-2) — [§2.2 and §3.2 · PDF p. 3](https://sorelle.friedler.net/papers/sts_fat2019.pdf#page=3)
- [Keep disagreement about values visible](https://decodellms.com/papers/abstraction#paper-3) — [§2.3 and §3.3 · PDF p. 3](https://sorelle.friedler.net/papers/sts_fat2019.pdf#page=3)
- [Measure what changes after deployment](https://decodellms.com/papers/abstraction#paper-4) — [§2.4 and §3.4 · PDF p. 4](https://sorelle.friedler.net/papers/sts_fat2019.pdf#page=4)
- [Compare the model with changes to the institution](https://decodellms.com/papers/abstraction#paper-5) — [§2.5, §3.5 and proposed process · PDF p. 8](https://sorelle.friedler.net/papers/sts_fat2019.pdf#page=8)

## Meta-Learning and Few-Shot Learning

### [Matching Networks for One Shot Learning](https://decodellms.com/papers/matching)

Oriol Vinyals et al. · 2016 · [Original source](https://arxiv.org/abs/1606.04080v2)

Everyday example · [Which workshop made the mystery tile?](https://decodellms.com/papers/matching#everyday)

- [Which part is learned and which part comes from the examples?](https://decodellms.com/papers/matching#paper-1) — [§2.1–2.1.1 · Equation 1 and Figure 1 · PDF p. 2](https://arxiv.org/pdf/1606.04080v2#page=2)
- [How can a reference set change what the model notices?](https://decodellms.com/papers/matching#paper-2) — [§2.1.2 and Appendix A · Equations 3–6 · PDF p. 10](https://arxiv.org/pdf/1606.04080v2#page=10)
- [What exactly does a training episode optimize?](https://decodellms.com/papers/matching#paper-3) — [§2.2 · Equation 2 · PDF p. 4](https://arxiv.org/pdf/1606.04080v2#page=4)
- [When did full context and more examples help?](https://decodellms.com/papers/matching#paper-4) — [§4.1.1–4.1.2 · Tables 1–3 · PDF p. 7](https://arxiv.org/pdf/1606.04080v2#page=7)
- [Does the same scheme work when the examples are sentences?](https://decodellms.com/papers/matching#paper-5) — [§4.1.3 · One-shot language modeling · PDF p. 8](https://arxiv.org/pdf/1606.04080v2#page=8)

### [Model-Agnostic Meta-Learning for Fast Adaptation of Deep Networks](https://decodellms.com/papers/maml)

Chelsea Finn et al. · 2017 · [Original source](https://arxiv.org/abs/1703.03400v3)

Everyday example · [Where should a sailing school keep its boat?](https://decodellms.com/papers/maml#everyday)

- [What is a training example at the outer level?](https://decodellms.com/papers/maml#paper-1) — [§2.1–2.2 · Figure 1 and Algorithm 1 · PDF p. 2](https://arxiv.org/pdf/1703.03400v3#page=2)
- [What changes when you differentiate through the inner step?](https://decodellms.com/papers/maml#paper-2) — [§2.2–3.1 · Equation 1 and Algorithm 2 · PDF p. 3](https://arxiv.org/pdf/1703.03400v3#page=3)
- [What does the sine-wave trial actually test?](https://decodellms.com/papers/maml#paper-3) — [§5.1 · Figures 2–3 and Appendix C Table 2 · PDF p. 6](https://arxiv.org/pdf/1703.03400v3#page=6)
- [How does fast adaptation show up in image recognition?](https://decodellms.com/papers/maml#paper-4) — [§5.2 · Table 1 · PDF p. 7](https://arxiv.org/pdf/1703.03400v3#page=7)
- [What replaces the support examples for a controller?](https://decodellms.com/papers/maml#paper-5) — [§3.2 and §5.3 · Algorithm 3 and Figures 4–5 · PDF p. 8](https://arxiv.org/pdf/1703.03400v3#page=8)

### [Prototypical Networks for Few-shot Learning](https://decodellms.com/papers/proto)

Jake Snell et al. · 2017 · [Original source](https://arxiv.org/abs/1703.05175v2)

Everyday example · [Which family does this seashell belong to?](https://decodellms.com/papers/proto#everyday)

- [Why does averaging work with squared distance?](https://decodellms.com/papers/proto#paper-1) — [§2.2–2.3 · Equations 1–6 · PDF p. 3](https://arxiv.org/pdf/1703.05175v2#page=3)
- [How does a distance rule become a linear classifier?](https://decodellms.com/papers/proto#paper-2) — [§2.4 · Equations 7–8 · PDF p. 4](https://arxiv.org/pdf/1703.05175v2#page=4)
- [What does a training episode change?](https://decodellms.com/papers/proto#paper-3) — [§2.2 and §2.5–2.6 · Algorithm 1 · PDF p. 3](https://arxiv.org/pdf/1703.05175v2#page=3)
- [Why can training with more choices help a five-way test?](https://decodellms.com/papers/proto#paper-4) — [§3.1–3.2 and Appendix B · Figure 2 and Table 5 · PDF p. 13](https://arxiv.org/pdf/1703.05175v2#page=13)
- [Where does a prototype come from with zero labeled photographs?](https://decodellms.com/papers/proto#paper-5) — [§2.7 and §3.3 · Figure 1 and Table 3 · PDF p. 7](https://arxiv.org/pdf/1703.05175v2#page=7)

### [Learning to learn by gradient descent by gradient descent](https://decodellms.com/papers/l2l)

Marcin Andrychowicz et al. · 2016 · [Original source](https://arxiv.org/abs/1606.04474v2)

Everyday example · [How far should you turn the brightness dial?](https://decodellms.com/papers/l2l#everyday)

- [What makes an update rule a learning problem?](https://decodellms.com/papers/l2l#paper-1) — [Sections 1–2 · Equations 1–3 and Figure 1 · PDF p. 3](https://arxiv.org/pdf/1606.04474v2#page=3)
- [Which arrows carry the outer gradient?](https://decodellms.com/papers/l2l#paper-2) — [Section 2 · Figure 2 · PDF p. 4](https://arxiv.org/pdf/1606.04474v2#page=4)
- [How does the rule scale from one dial to many?](https://decodellms.com/papers/l2l#paper-3) — [Section 2.1 and Appendix A · Figure 3 · PDF p. 4](https://arxiv.org/pdf/1606.04474v2#page=4)
- [What transferred, and where did it fall short?](https://decodellms.com/papers/l2l#paper-4) — [Sections 3.1–3.3 · Figures 4–7 · PDF p. 6](https://arxiv.org/pdf/1606.04474v2#page=6)
- [What do the image experiments reveal about the learned updates?](https://decodellms.com/papers/l2l#paper-5) — [Section 3.4 and Appendix B · Figures 8–13 · PDF p. 8](https://arxiv.org/pdf/1606.04474v2#page=8)
- [How could a learned rule couple coordinates?](https://decodellms.com/papers/l2l#paper-6) — [Appendices D–E · Figures 14–15 · PDF p. 16](https://arxiv.org/pdf/1606.04474v2#page=16)

### [Optimization as a Model for Few-Shot Learning](https://decodellms.com/papers/meta-lstm)

Sachin Ravi and Hugo Larochelle · 2017 · [Original source](https://arquivo.pt/noFrame/replay/20251224102050id_/https://openreview.net/pdf?id=rJY0-Kcll)

Everyday example · [What should you remember after seeing two leaves?](https://decodellms.com/papers/meta-lstm#everyday)

- [How does one set of classes become a training task?](https://decodellms.com/papers/meta-lstm#paper-1) — [Section 2 · Figure 1 · PDF p. 3](https://arquivo.pt/noFrame/replay/20251224102050id_/https://openreview.net/pdf?id=rJY0-Kcll#page=3)
- [Why store the classifier weights in an LSTM?](https://decodellms.com/papers/meta-lstm#paper-2) — [Section 3.1 · Equations 1–2 · PDF p. 3](https://arquivo.pt/noFrame/replay/20251224102050id_/https://openreview.net/pdf?id=rJY0-Kcll#page=3)
- [Which paths train the optimizer?](https://decodellms.com/papers/meta-lstm#paper-3) — [Sections 3.2–3.3 · Figure 2 and Algorithm 1 · PDF p. 5](https://arquivo.pt/noFrame/replay/20251224102050id_/https://openreview.net/pdf?id=rJY0-Kcll#page=5)
- [Which statistics can a new episode use?](https://decodellms.com/papers/meta-lstm#paper-4) — [Section 3.4 · Batch normalization · PDF p. 5](https://arquivo.pt/noFrame/replay/20251224102050id_/https://openreview.net/pdf?id=rJY0-Kcll#page=5)
- [How did performance change with the adaptation budget?](https://decodellms.com/papers/meta-lstm#paper-5) — [Section 5.1 · Table 1 · PDF p. 8](https://arquivo.pt/noFrame/replay/20251224102050id_/https://openreview.net/pdf?id=rJY0-Kcll#page=8)
- [What did the learned gates actually do?](https://decodellms.com/papers/meta-lstm#paper-6) — [Section 5.2 · Figure 3 · PDF p. 9](https://arquivo.pt/noFrame/replay/20251224102050id_/https://openreview.net/pdf?id=rJY0-Kcll#page=9)

## Graph Neural Networks

### [Semi-Supervised Classification with Graph Convolutional Networks](https://decodellms.com/papers/gcn)

Thomas N. Kipf and Max Welling · 2016 · [Original source](https://arxiv.org/abs/1609.02907v4)

Everyday example · [Can a neighboring paper help you sort a reading list?](https://decodellms.com/papers/gcn#everyday)

- [Why call it a convolution?](https://decodellms.com/papers/gcn#paper-1) — [§2.1–2.2 · Equations 3–8 · PDF p. 2](https://arxiv.org/pdf/1609.02907v4#page=2)
- [What can the network learn from two labels?](https://decodellms.com/papers/gcn#paper-2) — [§3.1 · Equations 9–10 · PDF p. 4](https://arxiv.org/pdf/1609.02907v4#page=4)
- [How did the authors test different kinds of links?](https://decodellms.com/papers/gcn#paper-3) — [§5.1–5.2 · Table 1 · PDF p. 5](https://arxiv.org/pdf/1609.02907v4#page=5)
- [What did the graph and renormalization each add?](https://decodellms.com/papers/gcn#paper-4) — [§6.1–6.2 · Tables 2–3 · PDF p. 7](https://arxiv.org/pdf/1609.02907v4#page=7)
- [Sparse computation can still run out of memory](https://decodellms.com/papers/gcn#paper-5) — [§6.3–7.2 · Figure 2 · Appendix B · PDF p. 8](https://arxiv.org/pdf/1609.02907v4#page=8)

### [Inductive Representation Learning on Large Graphs](https://decodellms.com/papers/sage)

William L. Hamilton et al. · 2017 · [Original source](https://arxiv.org/abs/1706.02216v4)

Everyday example · [How would you tag a brand-new post?](https://decodellms.com/papers/sage#everyday)

- [Follow the computation in a real batch](https://decodellms.com/papers/sage#paper-1) — [§3.1 · Algorithm 1 · Appendix A, Algorithm 2 · PDF p. 12](https://arxiv.org/pdf/1706.02216v4#page=12)
- [What can max pooling pick up that a mean dilutes?](https://decodellms.com/papers/sage#paper-2) — [§3.3 · Equations 2–3 · PDF p. 5](https://arxiv.org/pdf/1706.02216v4#page=5)
- [Learn the recipe even without community labels](https://decodellms.com/papers/sage#paper-3) — [§3.2 · Equation 1 · PDF p. 5](https://arxiv.org/pdf/1706.02216v4#page=5)
- [Test both later nodes and wholly new graphs](https://decodellms.com/papers/sage#paper-4) — [§4.1–4.2 · Table 1 · PDF p. 7](https://arxiv.org/pdf/1706.02216v4#page=7)
- [How far should the model look?](https://decodellms.com/papers/sage#paper-5) — [§4.3–5 · Figure 2 · Theorem 1 · PDF p. 8](https://arxiv.org/pdf/1706.02216v4#page=8)

### [Graph Attention Networks](https://decodellms.com/papers/gat)

Petar Veličković et al. · 2017 · [Original source](https://arxiv.org/abs/1710.10903v3)

Everyday example · [Which delay matters most for your train?](https://decodellms.com/papers/gat#everyday)

- [Open up the pair-scoring rule](https://decodellms.com/papers/gat#paper-1) — [§2.1 · Equations 1–4 · PDF p. 3](https://arxiv.org/pdf/1710.10903v3#page=3)
- [Compare graph attention with equal shares](https://decodellms.com/papers/gat#paper-2) — [§2.1–2.2 · Equations 2, 4–6 · Figure 1 · PDF p. 4](https://arxiv.org/pdf/1710.10903v3#page=4)
- [Why use softmax for papers and sigmoid for proteins?](https://decodellms.com/papers/gat#paper-3) — [§3.1, §3.3 · Table 1 · PDF p. 6](https://arxiv.org/pdf/1710.10903v3#page=6)
- [Read the citation and protein results together](https://decodellms.com/papers/gat#paper-4) — [§3.4 · Tables 2–3 · PDF p. 8](https://arxiv.org/pdf/1710.10903v3#page=8)
- [What does the picture of attention show?](https://decodellms.com/papers/gat#paper-5) — [§3.4 · Figure 2 · §4 · PDF p. 9](https://arxiv.org/pdf/1710.10903v3#page=9)

### [How Powerful are Graph Neural Networks?](https://decodellms.com/papers/gin)

Keyulu Xu et al. · 2018 · [Original source](https://arxiv.org/abs/1810.00826v3)

Everyday example · [How many people brought a chair?](https://decodellms.com/papers/gin#everyday)

- [Why graph identity becomes a comparison of bags](https://decodellms.com/papers/gin#paper-1) — [§2–3 · Figure 1 · Lemma 2 · PDF p. 3](https://arxiv.org/pdf/1810.00826v3#page=3)
- [What the one-dimensional WL comparison proves](https://decodellms.com/papers/gin#paper-2) — [§4 · Lemma 2 · Theorem 3 · Appendices A–C · PDF p. 4](https://arxiv.org/pdf/1810.00826v3#page=4)
- [Construct a count-preserving sum](https://decodellms.com/papers/gin#paper-3) — [§4.1 · Lemma 5 and Corollary 6 · Appendix D · PDF p. 5](https://arxiv.org/pdf/1810.00826v3#page=5)
- [Choose what information the summary retains](https://decodellms.com/papers/gin#paper-4) — [§5.1–5.4 · Figures 2–3 · Appendices F–H · PDF p. 6](https://arxiv.org/pdf/1810.00826v3#page=6)
- [Read training curves beside test scores](https://decodellms.com/papers/gin#paper-5) — [§4.2, §7–7.1 · Figure 4 · Table 1 · PDF p. 9](https://arxiv.org/pdf/1810.00826v3#page=9)

### [Learning Convolutional Neural Networks for Graphs](https://decodellms.com/papers/patchy-san)

Mathias Niepert et al. · 2016 · [Original source](https://arxiv.org/abs/1605.05273v4)

Everyday example · [How can you compare two different street maps?](https://decodellms.com/papers/patchy-san#everyday)

- [Turn a spatial filter into a graph filter](https://decodellms.com/papers/patchy-san#paper-1) — [§1, §4.4 · Figures 1–2 · PDF p. 1](https://arxiv.org/pdf/1605.05273v4#page=1)
- [Selecting centers is a separate decision from ordering neighbors](https://decodellms.com/papers/patchy-san#paper-2) — [§4.1–4.3 · Algorithms 1–4 · Figures 2–3 · PDF p. 4](https://arxiv.org/pdf/1605.05273v4#page=4)
- [Why use a labeling heuristic and canonicalization?](https://decodellms.com/papers/patchy-san#paper-3) — [§4.3 · Theorems 1–2 · Figure 3 · PDF p. 5](https://arxiv.org/pdf/1605.05273v4#page=5)
- [What makes field construction fast or slow?](https://decodellms.com/papers/patchy-san#paper-4) — [§5–6.1 · Figure 4 · PDF p. 6](https://arxiv.org/pdf/1605.05273v4#page=6)
- [What do the learned field patterns show?](https://decodellms.com/papers/patchy-san#paper-5) — [§6.2–6.3 · Figure 5 · Tables 1–2 · PDF p. 7](https://arxiv.org/pdf/1605.05273v4#page=7)

## Transformer Foundations

### [Improving Language Understanding by Generative Pre-Training](https://decodellms.com/papers/gpt1)

Alec Radford, Karthik Narasimhan, Tim Salimans and Ilya Sutskever · 2018 · [Original source](https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf)

Everyday example · [Could a new dispatcher train with old timetables?](https://decodellms.com/papers/gpt1#everyday)

- [Preserve order and prevent looking ahead](https://decodellms.com/papers/gpt1#paper-1) — [Figure 1 and §3.3 · PDF p. 4](https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf#page=4)
- [Keep practicing prediction during the new task](https://decodellms.com/papers/gpt1#paper-2) — [§3.2, Equations 3–4 · PDF p. 3](https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf#page=3)
- [Check which tasks benefited](https://decodellms.com/papers/gpt1#paper-3) — [Table 2 and §4.2 · PDF p. 6](https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf#page=6)
- [Separate the role of training from the model design](https://decodellms.com/papers/gpt1#paper-4) — [Figure 2 and §5 · PDF p. 7](https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf#page=7)

### [Exploring the Limits of Transfer Learning with a Unified Text-to-Text Transformer](https://decodellms.com/papers/t5)

Colin Raffel et al. · 2019 · [Original source](https://arxiv.org/abs/1910.10683v4)

Everyday example · [Could one repair form serve different jobs?](https://decodellms.com/papers/t5#everyday)

- [See which words each side can read](https://decodellms.com/papers/t5#paper-1) — [§3.2.1, Figure 3 · PDF p. 16](https://arxiv.org/pdf/1910.10683v4#page=16)
- [Vary the amount of missing text](https://decodellms.com/papers/t5#paper-2) — [§3.3.4, Table 7 · PDF p. 24](https://arxiv.org/pdf/1910.10683v4#page=24)
- [Read the big model’s task scores](https://decodellms.com/papers/t5#paper-3) — [§3.7.2, Tables 14–15 · PDF p. 39](https://arxiv.org/pdf/1910.10683v4#page=39)
- [Keep data quantity separate from relevance](https://decodellms.com/papers/t5#paper-4) — [§3.4, Tables 8–9 · PDF p. 27](https://arxiv.org/pdf/1910.10683v4#page=27)

### [RoBERTa: A Robustly Optimized BERT Pretraining Approach](https://decodellms.com/papers/roberta)

Yinhan Liu et al. · 2019 · [Original source](https://arxiv.org/abs/1907.11692v1)

Everyday example · [Could you make one map useful for many quizzes?](https://decodellms.com/papers/roberta#everyday)

- [Compare input formats before making a conclusion](https://decodellms.com/papers/roberta#paper-1) — [§4.2, Table 2 · PDF p. 5](https://arxiv.org/pdf/1907.11692v1#page=5)
- [Relate update count to examples actually seen](https://decodellms.com/papers/roberta#paper-2) — [§4.3, Table 3 · PDF p. 6](https://arxiv.org/pdf/1907.11692v1#page=6)
- [Read the benchmark with the training recipe in view](https://decodellms.com/papers/roberta#paper-3) — [§5.1, Table 5 · PDF p. 8](https://arxiv.org/pdf/1907.11692v1#page=8)
- [Explain why byte encoding matters for the same sentence](https://decodellms.com/papers/roberta#paper-4) — [§4.4, Text Encoding · PDF p. 6](https://arxiv.org/pdf/1907.11692v1#page=6)

## The GPT Lineage

### [Evaluating Large Language Models Trained on Code](https://decodellms.com/papers/codex)

Mark Chen et al. · 2021 · [Original source](https://arxiv.org/abs/2107.03374v2)

Everyday example · [Could two clerks sort receipts differently and both succeed?](https://decodellms.com/papers/codex#everyday)

- [Estimate pass at k from a larger batch](https://decodellms.com/papers/codex#paper-1) — [§2.1, Figure 3 · PDF p. 3](https://arxiv.org/pdf/2107.03374v2#page=3)
- [Adjust how varied the sampled programs are](https://decodellms.com/papers/codex#paper-2) — [§4, Figures 5–6 · PDF p. 5](https://arxiv.org/pdf/2107.03374v2#page=5)
- [Keep the model variant and sample count visible](https://decodellms.com/papers/codex#paper-3) — [Table 1 · PDF p. 7](https://arxiv.org/pdf/2107.03374v2#page=7)
- [Inspect which specifications are hard for the model](https://decodellms.com/papers/codex#paper-4) — [§7, Figure 11 · PDF p. 10](https://arxiv.org/pdf/2107.03374v2#page=10)

### [Training language models to follow instructions with human feedback](https://decodellms.com/papers/instructgpt)

Long Ouyang et al. · 2022 · [Original source](https://arxiv.org/abs/2203.02155v1)

Everyday example · [How would you coach a colleague to write minutes?](https://decodellms.com/papers/instructgpt#everyday)

- [Turn a ranked list into training comparisons](https://decodellms.com/papers/instructgpt#paper-1) — [§3.5, Reward Modeling · PDF p. 9](https://arxiv.org/pdf/2203.02155v1#page=9)
- [Constrain updates and preserve other skills](https://decodellms.com/papers/instructgpt#paper-2) — [§3.5, Equation 2 · PDF p. 9](https://arxiv.org/pdf/2203.02155v1#page=9)
- [Compare the small model against a much larger one](https://decodellms.com/papers/instructgpt#paper-3) — [Figure 1 and §1 · PDF p. 2](https://arxiv.org/pdf/2203.02155v1#page=2)
- [Ask whose feedback becomes the target](https://decodellms.com/papers/instructgpt#paper-4) — [Figure 3 and §4.1 · PDF p. 11](https://arxiv.org/pdf/2203.02155v1#page=11)

### [GPT-4 Technical Report](https://decodellms.com/papers/gpt4)

OpenAI · 2023 · [Original source](https://arxiv.org/abs/2303.08774v6)

Everyday example · [Could trial batches predict baking progress?](https://decodellms.com/papers/gpt4#everyday)

- [Track how the forecast changes with the metric](https://decodellms.com/papers/gpt4#paper-1) — [§3, Figures 1–2 · PDF p. 3](https://arxiv.org/pdf/2303.08774v6#page=3)
- [Give confidence its own test](https://decodellms.com/papers/gpt4#paper-2) — [§5.1, Figure 8 · PDF p. 12](https://arxiv.org/pdf/2303.08774v6#page=12)
- [Read exam results as tests with a protocol](https://decodellms.com/papers/gpt4#paper-3) — [Table 2, with exam protocol in Table 1 on p. 5 · PDF p. 7](https://arxiv.org/pdf/2303.08774v6#page=7)
- [Look for confidently invented details](https://decodellms.com/papers/gpt4#paper-4) — [§5.1, Table 4 and Figure 7 · PDF p. 11](https://arxiv.org/pdf/2303.08774v6#page=11)

### [Deliberative Alignment: Reasoning Enables Safer Language Models](https://decodellms.com/papers/deliberative-alignment)

Melody Y. Guan et al. · 2024 · [Original source](https://arxiv.org/abs/2412.16339v2)

Everyday example · [Could two visitors carry the same-sized box for different reasons?](https://decodellms.com/papers/deliberative-alignment#everyday)

- [Give the learner feedback after it practices](https://decodellms.com/papers/deliberative-alignment#paper-1) — [§3, Figure 3 · PDF p. 5](https://arxiv.org/pdf/2412.16339v2#page=5)
- [Check policy recall as a separate event](https://decodellms.com/papers/deliberative-alignment#paper-2) — [Table 2 and §5, with ablations in Figure 14 on p. 16 · PDF p. 17](https://arxiv.org/pdf/2412.16339v2#page=17)
- [Measure unnecessary refusals as well as safety](https://decodellms.com/papers/deliberative-alignment#paper-3) — [§4.2, Figures 2 and 12 · PDF p. 14](https://arxiv.org/pdf/2412.16339v2#page=14)
- [Hold out some situations and check adaptation](https://decodellms.com/papers/deliberative-alignment#paper-4) — [§5, Table 3 · PDF p. 18](https://arxiv.org/pdf/2412.16339v2#page=18)

## Scaling Laws & Training Theory

### [Emergent Abilities of Large Language Models](https://decodellms.com/papers/emergent-abilities)

Jason Wei et al. · 2022 · [Original source](https://arxiv.org/abs/2206.07682v2)

Everyday example · [When does a violin student pass the whole piece?](https://decodellms.com/papers/emergent-abilities#everyday)

- [Choose an axis for the comparison](https://decodellms.com/papers/emergent-abilities#paper-1) — [§5, Figure 4 · PDF p. 9](https://arxiv.org/pdf/2206.07682v2#page=9)
- [Read several task curves as separate observations](https://decodellms.com/papers/emergent-abilities#paper-2) — [§3, Figure 2 · PDF p. 4](https://arxiv.org/pdf/2206.07682v2#page=4)
- [Use measured scales without turning them into laws](https://decodellms.com/papers/emergent-abilities#paper-3) — [Table 1 · PDF p. 6](https://arxiv.org/pdf/2206.07682v2#page=6)
- [Check what exact answers hide](https://decodellms.com/papers/emergent-abilities#paper-4) — [Appendix A, Figure 5 · PDF p. 20](https://arxiv.org/pdf/2206.07682v2#page=20)

### [Are Emergent Abilities of Large Language Models a Mirage?](https://decodellms.com/papers/emergence-mirage)

Rylan Schaeffer, Brando Miranda and Sanmi Koyejo · 2023 · [Original source](https://arxiv.org/abs/2304.15004v2)

Everyday example · [Does one wrong seat number spoil an usher’s quiz?](https://decodellms.com/papers/emergence-mirage#everyday)

- [Compare scores on the same generated numbers](https://decodellms.com/papers/emergence-mirage#paper-1) — [§3, Figures 3–4 · PDF p. 5](https://arxiv.org/pdf/2304.15004v2#page=5)
- [Check the effect beyond large language models](https://decodellms.com/papers/emergence-mirage#paper-2) — [§5, Figures 7–8 · PDF p. 8](https://arxiv.org/pdf/2304.15004v2#page=8)
- [Read the frequency counts with their denominator](https://decodellms.com/papers/emergence-mirage#paper-3) — [§4, Figures 5–6 · PDF p. 7](https://arxiv.org/pdf/2304.15004v2#page=7)
- [Keep both views when the decision needs both](https://decodellms.com/papers/emergence-mirage#paper-4) — [§6, Discussion · PDF p. 9](https://arxiv.org/pdf/2304.15004v2#page=9)

### [Scaling Data-Constrained Language Models](https://decodellms.com/papers/data-constrained-scaling)

Niklas Muennighoff et al. · 2023 · [Original source](https://arxiv.org/abs/2305.16264v5)

Everyday example · [Should a language student reread the same shelf?](https://decodellms.com/papers/data-constrained-scaling#everyday)

- [Discount repeated words in the scaling formula](https://decodellms.com/papers/data-constrained-scaling#paper-1) — [§3.1, Equation 5 · PDF p. 4](https://arxiv.org/pdf/2305.16264v5#page=4)
- [Find where loss changes at the same quality level](https://decodellms.com/papers/data-constrained-scaling#paper-2) — [§5, Figure 3 · PDF p. 5](https://arxiv.org/pdf/2305.16264v5#page=5)
- [Read the cost of four passes in context](https://decodellms.com/papers/data-constrained-scaling#paper-3) — [§6, Figure 5 · PDF p. 7](https://arxiv.org/pdf/2305.16264v5#page=7)
- [Compare filtered and mixed shelves with downstream tests](https://decodellms.com/papers/data-constrained-scaling#paper-4) — [§7, Figure 6 · PDF p. 8](https://arxiv.org/pdf/2305.16264v5#page=8)

## Open-Source LLM Milestones

### [LLaMA: Open and Efficient Foundation Language Models](https://decodellms.com/papers/llama)

Hugo Touvron et al. · 2023 · [Original source](https://arxiv.org/abs/2302.13971v1)

Everyday example · [Should a library rehearse a smaller reference desk?](https://decodellms.com/papers/llama#everyday)

- [Follow a token through the chosen decoder](https://decodellms.com/papers/llama#paper-1) — [§2.2 and Table 2 · PDF p. 3](https://arxiv.org/pdf/2302.13971v1#page=3)
- [Watch training loss fall with more visits](https://decodellms.com/papers/llama#paper-2) — [§2 and Figure 1 · PDF p. 3](https://arxiv.org/pdf/2302.13971v1#page=3)
- [Check natural questions at several model sizes](https://decodellms.com/papers/llama#paper-3) — [§3.2, Table 4 · PDF p. 4](https://arxiv.org/pdf/2302.13971v1#page=4)
- [Look beyond the task list to risk measurements](https://decodellms.com/papers/llama#paper-4) — [§4, Tables 13–14 · PDF p. 10](https://arxiv.org/pdf/2302.13971v1#page=10)

### [Llama 2: Open Foundation and Fine-Tuned Chat Models](https://decodellms.com/papers/llama2)

Hugo Touvron et al. · 2023 · [Original source](https://arxiv.org/abs/2307.09288v2)

Everyday example · [Can a receptionist remember a rule through a call?](https://decodellms.com/papers/llama2#everyday)

- [Pack more context without duplicating every memory](https://decodellms.com/papers/llama2#paper-1) — [§2.2, Table 1 and Appendix A.2.1 · PDF p. 6](https://arxiv.org/pdf/2307.09288v2#page=6)
- [Teach an early instruction to matter on later turns](https://decodellms.com/papers/llama2#paper-2) — [§3.3, Figure 9 · PDF p. 16](https://arxiv.org/pdf/2307.09288v2#page=16)
- [Read the base benchmark before the chat ranking](https://decodellms.com/papers/llama2#paper-3) — [§2.3, Table 3 · PDF p. 8](https://arxiv.org/pdf/2307.09288v2#page=8)
- [Follow what changed after a new round of feedback](https://decodellms.com/papers/llama2#paper-4) — [§3.4, Figure 11 · PDF p. 18](https://arxiv.org/pdf/2307.09288v2#page=18)

### [The Llama 3 Herd of Models](https://decodellms.com/papers/llama3)

Llama Team at AI, Meta · 2024 · [Original source](https://arxiv.org/abs/2407.21783v3)

Everyday example · [How do archivists learn to compare distant records?](https://decodellms.com/papers/llama3#everyday)

- [Use smaller runs to pick a flagship size](https://decodellms.com/papers/llama3#paper-1) — [§3.2, Figures 2–3 · PDF p. 8](https://arxiv.org/pdf/2407.21783v3#page=8)
- [Split training work along four dimensions](https://decodellms.com/papers/llama3#paper-2) — [§3.3, Figure 5 · PDF p. 11](https://arxiv.org/pdf/2407.21783v3#page=11)
- [Compare instruction models under the same format](https://decodellms.com/papers/llama3#paper-3) — [Table 2 · PDF p. 3](https://arxiv.org/pdf/2407.21783v3#page=3)
- [Keep the language release distinct from adapters](https://decodellms.com/papers/llama3#paper-4) — [§2 and Figure 1 · PDF p. 4](https://arxiv.org/pdf/2407.21783v3#page=4)

### [Mistral 7B](https://decodellms.com/papers/mistral7b)

Albert Q. Jiang et al. · 2023 · [Original source](https://arxiv.org/abs/2310.06825v1)

Everyday example · [Could a dispatcher handle a logbook with four slots?](https://decodellms.com/papers/mistral7b#everyday)

- [Make prefill work on chunks of a long prompt](https://decodellms.com/papers/mistral7b#paper-1) — [§2, Figure 3 · PDF p. 3](https://arxiv.org/pdf/2310.06825v1#page=3)
- [Share stored keys and values between query heads](https://decodellms.com/papers/mistral7b#paper-2) — [§2, Table 1 and Figure 1 · PDF p. 2](https://arxiv.org/pdf/2310.06825v1#page=2)
- [Check advantages one benchmark at a time](https://decodellms.com/papers/mistral7b#paper-3) — [§3, Table 2 · PDF p. 4](https://arxiv.org/pdf/2310.06825v1#page=4)
- [Separate theoretical reach from demonstrated performance](https://decodellms.com/papers/mistral7b#paper-4) — [§2, Figure 1 and Table 1 · PDF p. 2](https://arxiv.org/pdf/2310.06825v1#page=2)

### [Mixtral of Experts](https://decodellms.com/papers/mixtral)

Albert Q. Jiang et al. · 2024 · [Original source](https://arxiv.org/abs/2401.04088v1)

Everyday example · [Must every technician inspect each repair ticket?](https://decodellms.com/papers/mixtral#everyday)

- [Read where the softmax goes in the router](https://decodellms.com/papers/mixtral#paper-1) — [§2.1, Figure 1 and Equations 1–3 · PDF p. 2](https://arxiv.org/pdf/2401.04088v1#page=2)
- [Track a route across nearby tokens](https://decodellms.com/papers/mixtral#paper-2) — [§5, Figure 8 and Table 5 · PDF p. 8](https://arxiv.org/pdf/2401.04088v1#page=8)
- [Compare MMLU and practical code tests separately](https://decodellms.com/papers/mixtral#paper-3) — [§3, Table 2 · PDF p. 4](https://arxiv.org/pdf/2401.04088v1#page=4)
- [Check memory reach with a deliberately simple test](https://decodellms.com/papers/mixtral#paper-4) — [§3.2, Figure 4 · PDF p. 5](https://arxiv.org/pdf/2401.04088v1#page=5)

### [DeepSeek-V2: A Strong, Economical, and Efficient Mixture-of-Experts Language Model](https://decodellms.com/papers/deepseek-v2)

DeepSeek-AI · 2024 · [Original source](https://arxiv.org/abs/2405.04434v5)

Everyday example · [Can a law office file one digest per page?](https://decodellms.com/papers/deepseek-v2#everyday)

- [Move the reconstruction into the comparison](https://decodellms.com/papers/deepseek-v2#paper-1) — [§2.1.2–2.1.3, Figure 3 · PDF p. 7](https://arxiv.org/pdf/2405.04434v5#page=7)
- [Limit which devices a token visits](https://decodellms.com/papers/deepseek-v2#paper-2) — [§2.2.2–2.2.3 · PDF p. 10](https://arxiv.org/pdf/2405.04434v5#page=10)
- [Separate reported savings from general promises](https://decodellms.com/papers/deepseek-v2#paper-3) — [§3.3, Table 2 and §3.4 inference comparison on p. 16 · PDF p. 15](https://arxiv.org/pdf/2405.04434v5#page=15)
- [Extend the context and test one kind of retrieval](https://decodellms.com/papers/deepseek-v2#paper-4) — [§3.2.3, Figure 4 · PDF p. 13](https://arxiv.org/pdf/2405.04434v5#page=13)

### [DeepSeek-V3 Technical Report](https://decodellms.com/papers/deepseek-v3)

DeepSeek-AI · 2024 · [Original source](https://arxiv.org/abs/2412.19437v2)

Everyday example · [How could a warehouse prevent two stations from clogging?](https://decodellms.com/papers/deepseek-v3#everyday)

- [Check how balancing changes selection and weights](https://decodellms.com/papers/deepseek-v3#paper-1) — [§2.1.2, Equations 16–19 · PDF p. 9](https://arxiv.org/pdf/2412.19437v2#page=9)
- [Overlap communication and use numerical formats selectively](https://decodellms.com/papers/deepseek-v3#paper-2) — [§3.2.1, Figure 5 and §3.3, Figure 6 on p. 15 · PDF p. 13](https://arxiv.org/pdf/2412.19437v2#page=13)
- [Read benchmark quality and compute with their labels](https://decodellms.com/papers/deepseek-v3#paper-3) — [Table 1, with chat benchmark results in Table 6 on p. 31 · PDF p. 5](https://arxiv.org/pdf/2412.19437v2#page=5)
- [Isolate the extra prediction objective with smaller runs](https://decodellms.com/papers/deepseek-v3#paper-4) — [§4.5, Table 4 · PDF p. 26](https://arxiv.org/pdf/2412.19437v2#page=26)

### [DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning](https://decodellms.com/papers/deepseekr1)

DeepSeek-AI · 2025 · [Original source](https://arxiv.org/abs/2501.12948v2)

Everyday example · [Can a theater volunteer learn by checking counts?](https://decodellms.com/papers/deepseekr1#everyday)

- [Add examples for readable work](https://decodellms.com/papers/deepseekr1#paper-1) — [§3, Figure 2 · PDF p. 6](https://arxiv.org/pdf/2501.12948v2#page=6)
- [Match the reward to the task](https://decodellms.com/papers/deepseekr1#paper-2) — [§§3.1–3.2, Equations 5–7 · PDF p. 7](https://arxiv.org/pdf/2501.12948v2#page=7)
- [Read what changed across stages](https://decodellms.com/papers/deepseekr1#paper-3) — [§3, Table 3 · PDF p. 9](https://arxiv.org/pdf/2501.12948v2#page=9)
- [Teach a smaller model with selected solutions](https://decodellms.com/papers/deepseekr1#paper-4) — [Supplement D, performance of distilled models · PDF p. 61](https://arxiv.org/pdf/2501.12948v2#page=61)

### [Qwen3 Technical Report](https://decodellms.com/papers/qwen3)

Qwen Team · 2025 · [Original source](https://arxiv.org/abs/2505.09388v1)

Everyday example · [Do all library requests need scratch paper?](https://decodellms.com/papers/qwen3#everyday)

- [Build the two behaviors in stages](https://decodellms.com/papers/qwen3#paper-1) — [§4, Figure 1 · PDF p. 9](https://arxiv.org/pdf/2505.09388v1#page=9)
- [Let the student create the practice prefixes](https://decodellms.com/papers/qwen3#paper-2) — [§4.5, Strong-to-Weak Distillation · PDF p. 12](https://arxiv.org/pdf/2505.09388v1#page=12)
- [Compare follow-up training from the same checkpoint](https://decodellms.com/papers/qwen3#paper-3) — [§4.7, Table 21 · PDF p. 21](https://arxiv.org/pdf/2505.09388v1#page=21)
- [Inspect a budget curve, not one anecdote](https://decodellms.com/papers/qwen3#paper-4) — [§4.7, Figure 2 · PDF p. 20](https://arxiv.org/pdf/2505.09388v1#page=20)

### [Gemma 2: Improving Open Language Models at a Practical Size](https://decodellms.com/papers/gemma2)

Gemma Team, Google DeepMind · 2024 · [Original source](https://arxiv.org/abs/2408.00118v3)

Everyday example · [How can a tutor grade a fill-in-the-blank?](https://decodellms.com/papers/gemma2#everyday)

- [Limit extreme scores smoothly](https://decodellms.com/papers/gemma2#paper-1) — [§2, Table 1 and logit soft-capping · PDF p. 2](https://arxiv.org/pdf/2408.00118v3#page=2)
- [Train the published sizes from different amounts of text](https://decodellms.com/papers/gemma2#paper-2) — [§§3.1–3.2, Table 3 · PDF p. 3](https://arxiv.org/pdf/2408.00118v3#page=3)
- [Compare a student trained with and without a teacher](https://decodellms.com/papers/gemma2#paper-3) — [§5, Tables 6–7 · PDF p. 5](https://arxiv.org/pdf/2408.00118v3#page=5)
- [Turn a base predictor into a chat model](https://decodellms.com/papers/gemma2#paper-4) — [§4, Table 5 · PDF p. 4](https://arxiv.org/pdf/2408.00118v3#page=4)

## Efficient Attention & Architecture Innovations

### [FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness](https://decodellms.com/papers/flashattention)

Tri Dao et al. · 2022 · [Original source](https://arxiv.org/abs/2205.14135v2)

Everyday example · [Can a cashier total a long receipt without keeping every line?](https://decodellms.com/papers/flashattention#everyday)

- [Change the scale when a larger score arrives](https://decodellms.com/papers/flashattention#paper-1) — [§3.1, Algorithm 1 · PDF p. 5](https://arxiv.org/pdf/2205.14135v2#page=5)
- [Rebuild the temporary probabilities during training](https://decodellms.com/papers/flashattention#paper-2) — [Appendix B, Algorithm 4 · PDF p. 21](https://arxiv.org/pdf/2205.14135v2#page=21)
- [Time both implementations at the same task](https://decodellms.com/papers/flashattention#paper-3) — [§4.1, Table 2 · PDF p. 8](https://arxiv.org/pdf/2205.14135v2#page=8)
- [Separate exact tiling from leaving pairs out](https://decodellms.com/papers/flashattention#paper-4) — [§3.3, Figure 2 · PDF p. 6](https://arxiv.org/pdf/2205.14135v2#page=6)

### [FlashAttention-2: Faster Attention with Better Parallelism and Work Partitioning](https://decodellms.com/papers/flashattention2)

Tri Dao · 2023 · [Original source](https://arxiv.org/abs/2307.08691v1)

Everyday example · [Which crew should total the stockroom?](https://decodellms.com/papers/flashattention2#everyday)

- [Rotate the work partition in backward](https://decodellms.com/papers/flashattention2#paper-1) — [§3.2, Figure 2 · PDF p. 8](https://arxiv.org/pdf/2307.08691v1#page=8)
- [Leave future tiles unread where possible](https://decodellms.com/papers/flashattention2#paper-2) — [§3.1.1, Algorithm 1 and causal masking · PDF p. 6](https://arxiv.org/pdf/2307.08691v1#page=6)
- [Measure improvement during model training](https://decodellms.com/papers/flashattention2#paper-3) — [§4, Table 1 · PDF p. 12](https://arxiv.org/pdf/2307.08691v1#page=12)
- [Tune tiles to the actual hardware](https://decodellms.com/papers/flashattention2#paper-4) — [§3.3, Figure 3 · PDF p. 9](https://arxiv.org/pdf/2307.08691v1#page=9)

### [GQA: Training Generalized Multi-Query Transformer Models from Multi-Head Checkpoints](https://decodellms.com/papers/gqa)

Joshua Ainslie et al. · 2023 · [Original source](https://arxiv.org/abs/2305.13245v3)

Everyday example · [Can editors share copies of the same archive?](https://decodellms.com/papers/gqa#everyday)

- [Place grouped attention between its two endpoints](https://decodellms.com/papers/gqa#paper-1) — [§2.2, Figure 2 · PDF p. 2](https://arxiv.org/pdf/2305.13245v3#page=2)
- [Adapt the structure with a short extra run](https://decodellms.com/papers/gqa#paper-2) — [§§2.1, 3.3, Figures 4–5 · PDF p. 4](https://arxiv.org/pdf/2305.13245v3#page=4)
- [Compare measured time with answer quality](https://decodellms.com/papers/gqa#paper-3) — [§3.2, Table 1 and Figure 3 · PDF p. 3](https://arxiv.org/pdf/2305.13245v3#page=3)
- [Count replicated memory across devices too](https://decodellms.com/papers/gqa#paper-4) — [§2.2, hardware trade-offs · PDF p. 2](https://arxiv.org/pdf/2305.13245v3#page=2)

### [RoFormer: Enhanced Transformer with Rotary Position Embedding](https://decodellms.com/papers/rope)

Jianlin Su et al. · 2021 · [Original source](https://arxiv.org/abs/2104.09864v5)

Everyday example · [Can two clocks keep the same difference?](https://decodellms.com/papers/rope#everyday)

- [Use a bank of different rotation rates](https://decodellms.com/papers/rope#paper-1) — [§3.2.2, Equation 15 and Figure 1 · PDF p. 5](https://arxiv.org/pdf/2104.09864v5#page=5)
- [See exactly where the offset enters](https://decodellms.com/papers/rope#paper-2) — [§3.2.2, Equations 15–16 · PDF p. 5](https://arxiv.org/pdf/2104.09864v5#page=5)
- [Compare two lengths on a legal task](https://decodellms.com/papers/rope#paper-3) — [§4.5.4, Table 5 · PDF p. 12](https://arxiv.org/pdf/2104.09864v5#page=12)
- [Read the long-distance argument in aggregate](https://decodellms.com/papers/rope#paper-4) — [§3.3, Figure 2 · PDF p. 8](https://arxiv.org/pdf/2104.09864v5#page=8)

### [Mamba: Linear-Time Sequence Modeling with Selective State Spaces](https://decodellms.com/papers/mamba)

Albert Gu and Tri Dao · 2023 · [Original source](https://arxiv.org/abs/2312.00752v2)

Everyday example · [What should you write down during a station announcement?](https://decodellms.com/papers/mamba#everyday)

- [Compute selective coefficients from the input](https://decodellms.com/papers/mamba#paper-1) — [§3.2, Algorithm 2 and Figure 2 · PDF p. 6](https://arxiv.org/pdf/2312.00752v2#page=6)
- [Combine neighboring updates for parallel training](https://decodellms.com/papers/mamba#paper-2) — [§3.3.2, hardware-aware state expansion · PDF p. 7](https://arxiv.org/pdf/2312.00752v2#page=7)
- [Remove selection and try the same copying test](https://decodellms.com/papers/mamba#paper-3) — [§4.1, Table 1 · PDF p. 11](https://arxiv.org/pdf/2312.00752v2#page=11)
- [Account for work as the sequence grows](https://decodellms.com/papers/mamba#paper-4) — [§4.5, Figure 8 · PDF p. 15](https://arxiv.org/pdf/2312.00752v2#page=15)

### [Ring Attention with Blockwise Transformers for Near-Infinite Context](https://decodellms.com/papers/ringattention)

Hao Liu, Matei Zaharia and Pieter Abbeel · 2023 · [Original source](https://arxiv.org/abs/2310.01889v4)

Everyday example · [Can three proofreaders share one book?](https://decodellms.com/papers/ringattention#everyday)

- [Keep one softmax across the whole ring](https://decodellms.com/papers/ringattention#paper-1) — [§3, Figure 2 · PDF p. 4](https://arxiv.org/pdf/2310.01889v4#page=4)
- [Estimate when the communication can hide](https://decodellms.com/papers/ringattention#paper-2) — [§3, arithmetic intensity analysis · PDF p. 4](https://arxiv.org/pdf/2310.01889v4#page=4)
- [Ask how much prompt fits on one setup](https://decodellms.com/papers/ringattention#paper-3) — [§4.1, Table 3 · PDF p. 7](https://arxiv.org/pdf/2310.01889v4#page=7)
- [Separate storing the sequence from scoring it](https://decodellms.com/papers/ringattention#paper-4) — [§3, Algorithm 1 · PDF p. 6](https://arxiv.org/pdf/2310.01889v4#page=6)

### [Smarter, Better, Faster, Longer: A Modern Bidirectional Encoder for Fast, Memory Efficient, and Long Context Finetuning and Inference](https://decodellms.com/papers/modernbert)

Benjamin Warner et al. · 2024 · [Original source](https://arxiv.org/abs/2412.13663v2)

Everyday example · [How do you scan a long troubleshooting booklet?](https://decodellms.com/papers/modernbert#everyday)

- [Tell global and local layers apart by scale](https://decodellms.com/papers/modernbert#paper-1) — [§§2.1.1–2.1.2, alternating attention · PDF p. 2](https://arxiv.org/pdf/2412.13663v2#page=2)
- [Extend context late in pretraining](https://decodellms.com/papers/modernbert#paper-2) — [§2.2.3, context extension and decay · PDF p. 4](https://arxiv.org/pdf/2412.13663v2#page=4)
- [Measure the long-document throughput](https://decodellms.com/papers/modernbert#paper-3) — [§4.2, Table 2 discussion · PDF p. 8](https://arxiv.org/pdf/2412.13663v2#page=8)
- [Choose a retrieval representation to match the task](https://decodellms.com/papers/modernbert#paper-4) — [§3.1.3 and Table 1 · PDF p. 6](https://arxiv.org/pdf/2412.13663v2#page=6)

## Alignment & Safety

### [Training a Helpful and Harmless Assistant with Reinforcement Learning from Human Feedback](https://decodellms.com/papers/hh-rlhf)

Yuntao Bai et al. · 2022 · [Original source](https://arxiv.org/abs/2204.05862v1)

Everyday example · [How would you train a community information desk?](https://decodellms.com/papers/hh-rlhf#everyday)

- [Give the two judgments different contexts](https://decodellms.com/papers/hh-rlhf#paper-1) — [§5.1, competing objectives · PDF p. 24](https://arxiv.org/pdf/2204.05862v1#page=24)
- [Check the reward with a second model](https://decodellms.com/papers/hh-rlhf#paper-2) — [§4.2, Figure 4 · PDF p. 7](https://arxiv.org/pdf/2204.05862v1#page=7)
- [Return to people as the replies improve](https://decodellms.com/papers/hh-rlhf#paper-3) — [§4.5, Figure 15 and discussion · PDF p. 21](https://arxiv.org/pdf/2204.05862v1#page=21)
- [Compare behavior and general capabilities separately](https://decodellms.com/papers/hh-rlhf#paper-4) — [§1.1, Figure 3 · PDF p. 6](https://arxiv.org/pdf/2204.05862v1#page=6)

### [Constitutional AI: Harmlessness from AI Feedback](https://decodellms.com/papers/constitutional-ai)

Yuntao Bai et al. · 2022 · [Original source](https://arxiv.org/abs/2212.08073v1)

Everyday example · [Can a privacy checklist improve a desk reply?](https://decodellms.com/papers/constitutional-ai#everyday)

- [Separate writing a rule from labeling every answer](https://decodellms.com/papers/constitutional-ai#paper-1) — [§1, Figure 1 · PDF p. 2](https://arxiv.org/pdf/2212.08073v1#page=2)
- [Make a confident written choice less absolute](https://decodellms.com/papers/constitutional-ai#paper-2) — [§4.1, Chain-of-Thought Prompting · PDF p. 11](https://arxiv.org/pdf/2212.08073v1#page=11)
- [Measure both sides with human comparisons](https://decodellms.com/papers/constitutional-ai#paper-3) — [§1.1, Figure 2 · PDF p. 3](https://arxiv.org/pdf/2212.08073v1#page=3)
- [Count how many direct labels the method uses](https://decodellms.com/papers/constitutional-ai#paper-4) — [§4.2, Datasets and Training · PDF p. 11](https://arxiv.org/pdf/2212.08073v1#page=11)

### [DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models](https://decodellms.com/papers/grpo)

Zhihong Shao et al. · 2024 · [Original source](https://arxiv.org/abs/2402.03300v3)

Everyday example · [Can a coach grade drills relative to each other?](https://decodellms.com/papers/grpo#everyday)

- [Remove one large learned baseline](https://decodellms.com/papers/grpo#paper-1) — [§4.1.1, Figure 4 and Equation 3 · PDF p. 13](https://arxiv.org/pdf/2402.03300v3#page=13)
- [Place reward at steps as well as endings](https://decodellms.com/papers/grpo#paper-2) — [§§4.1.2–4.1.3, outcome and process supervision · PDF p. 14](https://arxiv.org/pdf/2402.03300v3#page=14)
- [Check the change on held-out math problems](https://decodellms.com/papers/grpo#paper-3) — [§4.2, Table 5 discussion · PDF p. 15](https://arxiv.org/pdf/2402.03300v3#page=15)
- [Keep the scorer useful as the policy changes](https://decodellms.com/papers/grpo#paper-4) — [§4.1.4, Algorithm 1 · PDF p. 14](https://arxiv.org/pdf/2402.03300v3#page=14)

### [Self-Play Fine-Tuning Converts Weak Language Models to Strong Language Models](https://decodellms.com/papers/spin)

Zixiang Chen et al. · 2024 · [Original source](https://arxiv.org/abs/2401.01335v3)

Everyday example · [How can a tutor reuse one model answer?](https://decodellms.com/papers/spin#everyday)

- [Track how each reply’s likelihood changed](https://decodellms.com/papers/spin#paper-1) — [§4.1, Equations 4.3–4.8 · PDF p. 5](https://arxiv.org/pdf/2401.01335v3#page=5)
- [Read the fixed-point argument with its assumptions](https://decodellms.com/papers/spin#paper-2) — [§5, Theorem 5.2 · PDF p. 7](https://arxiv.org/pdf/2401.01335v3#page=7)
- [Compare averages and individual tasks](https://decodellms.com/papers/spin#paper-3) — [Appendix B, Table 4 · PDF p. 17](https://arxiv.org/pdf/2401.01335v3#page=17)
- [Compare against simply repeating demonstrations](https://decodellms.com/papers/spin#paper-4) — [Appendix B, Tables 4–5 · PDF p. 17](https://arxiv.org/pdf/2401.01335v3#page=17)

### [DAPO: An Open-Source LLM Reinforcement Learning System at Scale](https://decodellms.com/papers/dapo)

ByteDance Seed, Tsinghua AIR, The University of Hong Kong and SIA-Lab · 2025 · [Original source](https://arxiv.org/abs/2503.14476v2)

Everyday example · [Which practice drills give a useful comparison?](https://decodellms.com/papers/dapo#everyday)

- [Average over tokens rather than whole answers](https://decodellms.com/papers/dapo#paper-1) — [§3.3, Equation 12 and Figure 4 · PDF p. 6](https://arxiv.org/pdf/2503.14476v2#page=6)
- [Match the reward implementation to the math data](https://decodellms.com/papers/dapo#paper-2) — [§§3.5, 4.1, training details · PDF p. 8](https://arxiv.org/pdf/2503.14476v2#page=8)
- [Follow the successive changes on AIME](https://decodellms.com/papers/dapo#paper-3) — [§4.2, Table 1 · PDF p. 9](https://arxiv.org/pdf/2503.14476v2#page=9)
- [Check exploration with training traces](https://decodellms.com/papers/dapo#paper-4) — [§§3.1–3.2, Figure 3 · PDF p. 5](https://arxiv.org/pdf/2503.14476v2#page=5)

### [Let’s Verify Step by Step](https://decodellms.com/papers/verify-step-by-step)

Hunter Lightman et al. · 2023 · [Original source](https://arxiv.org/abs/2305.20050v1)

Everyday example · [Would you audit a receipt by looking only at the total?](https://decodellms.com/papers/verify-step-by-step#everyday)

- [Train the model to stop and score at boundaries](https://decodellms.com/papers/verify-step-by-step#paper-1) — [§2.5, Figure 2 and PRM scoring · PDF p. 6](https://arxiv.org/pdf/2305.20050v1#page=6)
- [Spend annotation time on plausible mistakes](https://decodellms.com/papers/verify-step-by-step#paper-2) — [§2.4, active learning · PDF p. 5](https://arxiv.org/pdf/2305.20050v1#page=5)
- [Compare graders at a fixed generation budget](https://decodellms.com/papers/verify-step-by-step#paper-3) — [§3, Figure 3 · PDF p. 7](https://arxiv.org/pdf/2305.20050v1#page=7)
- [Separate label quality from label granularity](https://decodellms.com/papers/verify-step-by-step#paper-4) — [§4.2, controlled supervision comparisons · PDF p. 9](https://arxiv.org/pdf/2305.20050v1#page=9)

## Prompting & Reasoning Strategies

### [Large Language Models are Zero-Shot Reasoners](https://decodellms.com/papers/zero-shot-cot)

Takeshi Kojima et al. · 2022 · [Original source](https://arxiv.org/abs/2205.11916v4)

Everyday example · [Can a librarian ask for scratch work without giving an example?](https://decodellms.com/papers/zero-shot-cot#everyday)

- [Distinguish a demonstration from an instruction](https://decodellms.com/papers/zero-shot-cot#paper-1) — [§3, Figure 2 · PDF p. 4](https://arxiv.org/pdf/2205.11916v4#page=4)
- [Separate reasoning gains from extraction choices](https://decodellms.com/papers/zero-shot-cot#paper-2) — [§4, Table 1 · PDF p. 6](https://arxiv.org/pdf/2205.11916v4#page=6)
- [Check where the cue helped or hurt](https://decodellms.com/papers/zero-shot-cot#paper-3) — [§4, Tables 1–2 · PDF p. 6](https://arxiv.org/pdf/2205.11916v4#page=6)
- [Vary the wording and inspect wrong answers](https://decodellms.com/papers/zero-shot-cot#paper-4) — [§5, Table 4 · PDF p. 8](https://arxiv.org/pdf/2205.11916v4#page=8)

### [Tree of Thoughts: Deliberate Problem Solving with Large Language Models](https://decodellms.com/papers/tree-of-thoughts)

Shunyu Yao et al. · 2023 · [Original source](https://arxiv.org/abs/2305.10601v2)

Everyday example · [How would you plan a rainy picnic?](https://decodellms.com/papers/tree-of-thoughts#everyday)

- [A state includes the earlier choices](https://decodellms.com/papers/tree-of-thoughts#paper-1) — [§3, with Figure 1 on p. 2 · PDF p. 3](https://arxiv.org/pdf/2305.10601v2#page=3)
- [Keep several candidates alive](https://decodellms.com/papers/tree-of-thoughts#paper-2) — [§4.1, Figure 2 · PDF p. 5](https://arxiv.org/pdf/2305.10601v2#page=5)
- [Compare search width on the same puzzles](https://decodellms.com/papers/tree-of-thoughts#paper-3) — [§4.1, Table 2 and Figure 3 · PDF p. 6](https://arxiv.org/pdf/2305.10601v2#page=6)
- [What should count as a thought?](https://decodellms.com/papers/tree-of-thoughts#paper-4) — [§4.3, Figure 6 · PDF p. 8](https://arxiv.org/pdf/2305.10601v2#page=8)

### [Self-Consistency Improves Chain of Thought Reasoning in Language Models](https://decodellms.com/papers/self-consistency)

Xuezhi Wang et al. · 2022 · [Original source](https://arxiv.org/abs/2203.11171v4)

Everyday example · [Can two grocery counts confirm the total?](https://decodellms.com/papers/self-consistency#everyday)

- [Why count answers instead of explanations?](https://decodellms.com/papers/self-consistency#paper-1) — [§2, Table 1 · PDF p. 3](https://arxiv.org/pdf/2203.11171v4#page=3)
- [Separate sampling from ranking](https://decodellms.com/papers/self-consistency#paper-2) — [§3.4, Figure 3 and Table 6 · PDF p. 7](https://arxiv.org/pdf/2203.11171v4#page=7)
- [How large were the measured gains?](https://decodellms.com/papers/self-consistency#paper-3) — [§3.2, Table 2 · PDF p. 5](https://arxiv.org/pdf/2203.11171v4#page=5)
- [What does confidence from agreement tell you?](https://decodellms.com/papers/self-consistency#paper-4) — [§3.5, Figure 5 · PDF p. 8](https://arxiv.org/pdf/2203.11171v4#page=8)

### [The Prompt Report: A Systematic Survey of Prompt Engineering Techniques](https://decodellms.com/papers/prompt-report)

Sander Schulhoff et al. · 2024 · [Original source](https://arxiv.org/abs/2406.06608v6)

Everyday example · [How do two clerks use the same script?](https://decodellms.com/papers/prompt-report#everyday)

- [How the taxonomy separates design choices](https://decodellms.com/papers/prompt-report#paper-1) — [§2.2, Figure 2.2 · PDF p. 9](https://arxiv.org/pdf/2406.06608v6#page=9)
- [Why answer engineering has its own name](https://decodellms.com/papers/prompt-report#paper-2) — [§2.5, Figure 2.13 · PDF p. 18](https://arxiv.org/pdf/2406.06608v6#page=18)
- [What the systematic review measures](https://decodellms.com/papers/prompt-report#paper-3) — [§2.1, Figure 2.1 · PDF p. 8](https://arxiv.org/pdf/2406.06608v6#page=8)
- [Tune on one set and measure on another](https://decodellms.com/papers/prompt-report#paper-4) — [§1.3, Figure 1.4 · PDF p. 7](https://arxiv.org/pdf/2406.06608v6#page=7)

### [Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters](https://decodellms.com/papers/test-time-compute)

Charlie Snell et al. · 2024 · [Original source](https://arxiv.org/abs/2408.03314v1)

Everyday example · [Would you ask for a rewrite or a new sketch?](https://decodellms.com/papers/test-time-compute#everyday)

- [How difficulty changes the recipe](https://decodellms.com/papers/test-time-compute#paper-1) — [§3.1–3.2 · PDF p. 6](https://arxiv.org/pdf/2408.03314v1#page=6)
- [When search spends its budget unwisely](https://decodellms.com/papers/test-time-compute#paper-2) — [§5, Figure 2 · PDF p. 8](https://arxiv.org/pdf/2408.03314v1#page=8)
- [How much compute did allocation save?](https://decodellms.com/papers/test-time-compute#paper-3) — [Figure 1 · PDF p. 2](https://arxiv.org/pdf/2408.03314v1#page=2)
- [When is a bigger model the better purchase?](https://decodellms.com/papers/test-time-compute#paper-4) — [§7, Tying Training and Test-Time Compute · PDF p. 14](https://arxiv.org/pdf/2408.03314v1#page=14)

### [STaR: Self-Taught Reasoner Bootstrapping Reasoning With Reasoning](https://decodellms.com/papers/star)

Eric Zelikman et al. · 2022 · [Original source](https://arxiv.org/abs/2203.14465v2)

Everyday example · [Can an answer key help build a study sheet?](https://decodellms.com/papers/star#everyday)

- [Refresh the data every round](https://decodellms.com/papers/star#paper-1) — [§3.2–3.3, Algorithm 1 · PDF p. 4](https://arxiv.org/pdf/2203.14465v2#page=4)
- [Why a solved problem can still be noisy](https://decodellms.com/papers/star#paper-2) — [§4.4 · PDF p. 7](https://arxiv.org/pdf/2203.14465v2#page=7)
- [Compare the GPT-J training variants](https://decodellms.com/papers/star#paper-3) — [§4.4, Table 1 · PDF p. 7](https://arxiv.org/pdf/2203.14465v2#page=7)
- [Can practice reach harder sums?](https://decodellms.com/papers/star#paper-4) — [§4.3, Figure 4 · PDF p. 6](https://arxiv.org/pdf/2203.14465v2#page=6)

## Parameter-Efficient Fine-Tuning

### [QLoRA: Efficient Finetuning of Quantized LLMs](https://decodellms.com/papers/qlora)

Tim Dettmers et al. · 2023 · [Original source](https://arxiv.org/abs/2305.14314v1)

Everyday example · [Can you carry a heavy manual to every repair?](https://decodellms.com/papers/qlora#everyday)

- [Why the codes crowd around zero](https://decodellms.com/papers/qlora#paper-1) — [§3, NormalFloat Quantization · PDF p. 4](https://arxiv.org/pdf/2305.14314v1#page=4)
- [Why scale values are compressed too](https://decodellms.com/papers/qlora#paper-2) — [§3, Double Quantization and Paged Optimizers · PDF p. 5](https://arxiv.org/pdf/2305.14314v1#page=5)
- [What did the held-out tests show?](https://decodellms.com/papers/qlora#paper-3) — [§4, Tables 2–3 · PDF p. 7](https://arxiv.org/pdf/2305.14314v1#page=7)
- [Where does training still need memory](https://decodellms.com/papers/qlora#paper-4) — [Figure 1 · PDF p. 3](https://arxiv.org/pdf/2305.14314v1#page=3)

### [DoRA: Weight-Decomposed Low-Rank Adaptation](https://decodellms.com/papers/dora)

Shih-Yang Liu et al. · 2024 · [Original source](https://arxiv.org/abs/2402.09353v6)

Everyday example · [Can you change a flashlight’s reach without turning it?](https://decodellms.com/papers/dora#everyday)

- [What the geometry probe measured](https://decodellms.com/papers/dora#paper-1) — [§4.1, Figure 2 · PDF p. 4](https://arxiv.org/pdf/2402.09353v6#page=4)
- [How the direction is made trainable](https://decodellms.com/papers/dora#paper-2) — [§4.2, Equations 4–6 · PDF p. 5](https://arxiv.org/pdf/2402.09353v6#page=5)
- [Compare accuracy at similar parameter budgets](https://decodellms.com/papers/dora#paper-3) — [§5.1, Table 1 · PDF p. 6](https://arxiv.org/pdf/2402.09353v6#page=6)
- [When might a smaller rank still work?](https://decodellms.com/papers/dora#paper-4) — [§5.5, Figure 5 · PDF p. 8](https://arxiv.org/pdf/2402.09353v6#page=8)

### [Prefix-Tuning: Optimizing Continuous Prompts for Generation](https://decodellms.com/papers/prefix-tuning)

Xiang Lisa Li and Percy Liang · 2021 · [Original source](https://arxiv.org/abs/2101.00190v1)

Everyday example · [Can an editor switch house styles without relearning grammar?](https://decodellms.com/papers/prefix-tuning#everyday)

- [Why every layer gets context](https://decodellms.com/papers/prefix-tuning#paper-1) — [§4, Figure 2 · PDF p. 4](https://arxiv.org/pdf/2101.00190v1#page=4)
- [How training stabilizes those vectors](https://decodellms.com/papers/prefix-tuning#paper-2) — [§4.3 · PDF p. 5](https://arxiv.org/pdf/2101.00190v1#page=5)
- [When did the small prefix compare well?](https://decodellms.com/papers/prefix-tuning#paper-3) — [§6, Tables 1–2 · PDF p. 7](https://arxiv.org/pdf/2101.00190v1#page=7)
- [What does extrapolation add to the test?](https://decodellms.com/papers/prefix-tuning#paper-4) — [§6.3, Table 3 · PDF p. 7](https://arxiv.org/pdf/2101.00190v1#page=7)

### [Scaling Down to Scale Up: A Guide to Parameter-Efficient Fine-Tuning](https://decodellms.com/papers/peft-guide)

Vladislav Lialin et al. · 2022 · [Original source](https://arxiv.org/abs/2303.15647v2)

Everyday example · [How would you tailor a shared form for different desks?](https://decodellms.com/papers/peft-guide#everyday)

- [Three families and a hybrid](https://decodellms.com/papers/peft-guide#paper-1) — [§3, Figure 2 · PDF p. 4](https://arxiv.org/pdf/2303.15647v2#page=4)
- [Count an actual rank budget](https://decodellms.com/papers/peft-guide#paper-2) — [§9.2, LoRA · PDF p. 16](https://arxiv.org/pdf/2303.15647v2#page=16)
- [What did the survey's own comparison find?](https://decodellms.com/papers/peft-guide#paper-3) — [§11, Tables 3–4 · PDF p. 29](https://arxiv.org/pdf/2303.15647v2#page=29)
- [Why combining components changes the budget](https://decodellms.com/papers/peft-guide#paper-4) — [§4, Table 1 · PDF p. 7](https://arxiv.org/pdf/2303.15647v2#page=7)

### [LLaMAFACTORY: Unified Efficient Fine-Tuning of 100+ Language Models](https://decodellms.com/papers/llamafactory)

Yaowei Zheng et al. · 2024 · [Original source](https://arxiv.org/abs/2403.13372v4)

Everyday example · [Why do two kitchens weigh ingredients first?](https://decodellms.com/papers/llamafactory#everyday)

- [Separate model, data and method](https://decodellms.com/papers/llamafactory#paper-1) — [§3, Figure 1 · PDF p. 3](https://arxiv.org/pdf/2403.13372v4#page=3)
- [Why preference data is different](https://decodellms.com/papers/llamafactory#paper-2) — [§3, Table 3 · PDF p. 4](https://arxiv.org/pdf/2403.13372v4#page=4)
- [Where did memory savings trade against speed?](https://decodellms.com/papers/llamafactory#paper-3) — [§4, Table 4 · PDF p. 6](https://arxiv.org/pdf/2403.13372v4#page=6)
- [Check quality as well as fit](https://decodellms.com/papers/llamafactory#paper-4) — [§4, Table 5 · PDF p. 7](https://arxiv.org/pdf/2403.13372v4#page=7)

## Retrieval-Augmented Generation

### [MTEB: Massive Text Embedding Benchmark](https://decodellms.com/papers/mteb)

Niklas Muennighoff et al. · 2022 · [Original source](https://arxiv.org/abs/2210.07316v3)

Everyday example · [Should one ruler measure every job in the archive?](https://decodellms.com/papers/mteb#everyday)

- [Cover different shapes of text](https://decodellms.com/papers/mteb#paper-1) — [§3, Figure 1 · PDF p. 3](https://arxiv.org/pdf/2210.07316v3#page=3)
- [Match procedures before comparing models](https://decodellms.com/papers/mteb#paper-2) — [§3.2 · PDF p. 4](https://arxiv.org/pdf/2210.07316v3#page=4)
- [How one strong metric can hide another](https://decodellms.com/papers/mteb#paper-3) — [Table 1 · PDF p. 5](https://arxiv.org/pdf/2210.07316v3#page=5)
- [Check inference and storage too](https://decodellms.com/papers/mteb#paper-4) — [§4.3, Figure 4 · PDF p. 7](https://arxiv.org/pdf/2210.07316v3#page=7)

### [ColBERT: Efficient and Effective Passage Search via Contextualized Late Interaction over BERT](https://decodellms.com/papers/colbert)

Omar Khatab and Matei Zaharia · 2020 · [Original source](https://arxiv.org/abs/2004.12832v2)

Everyday example · [Can a repair-shop assistant track three clues?](https://decodellms.com/papers/colbert#everyday)

- [How a query vector reaches the index](https://decodellms.com/papers/colbert#paper-1) — [§3.2, Figure 3 · PDF p. 3](https://arxiv.org/pdf/2004.12832v2#page=3)
- [Why nearest neighbors can supply candidates](https://decodellms.com/papers/colbert#paper-2) — [§3.5, End-to-End Retrieval · PDF p. 6](https://arxiv.org/pdf/2004.12832v2#page=6)
- [How much work did re-ranking save?](https://decodellms.com/papers/colbert#paper-3) — [§4.2, Tables 1–2 · PDF p. 7](https://arxiv.org/pdf/2004.12832v2#page=7)
- [What efficiency costs remain?](https://decodellms.com/papers/colbert#paper-4) — [§4.5, Table 4 · PDF p. 9](https://arxiv.org/pdf/2004.12832v2#page=9)

### [From Local to Global: A GraphRAG Approach to Query-Focused Summarization](https://decodellms.com/papers/graphrag)

Darren Edge et al. · 2024 · [Original source](https://arxiv.org/abs/2404.16130v2)

Everyday example · [How do you brief a new neighborhood volunteer?](https://decodellms.com/papers/graphrag#everyday)

- [Where the community graph comes from](https://decodellms.com/papers/graphrag#paper-1) — [§3.1, Figure 1 · PDF p. 4](https://arxiv.org/pdf/2404.16130v2#page=4)
- [Pick the granularity for the question](https://decodellms.com/papers/graphrag#paper-2) — [§3.1, Community Summaries and Global Answer · PDF p. 6](https://arxiv.org/pdf/2404.16130v2#page=6)
- [What did the head-to-head study find?](https://decodellms.com/papers/graphrag#paper-3) — [§4, Figure 2 and Table 2 · PDF p. 10](https://arxiv.org/pdf/2404.16130v2#page=10)
- [What do the baselines separate?](https://decodellms.com/papers/graphrag#paper-4) — [§4.3, Results · PDF p. 9](https://arxiv.org/pdf/2404.16130v2#page=9)

### [Ragas: Automated Evaluation of Retrieval Augmented Generation](https://decodellms.com/papers/ragas)

Shahul Es et al. · 2023 · [Original source](https://arxiv.org/abs/2309.15217v2)

Everyday example · [How would you check a bulletin-board answer?](https://decodellms.com/papers/ragas#everyday)

- [What makes question reconstruction a proxy?](https://decodellms.com/papers/ragas#paper-1) — [§3, Answer relevance and Equation 1 · PDF p. 3](https://arxiv.org/pdf/2309.15217v2#page=3)
- [Construct close errors on purpose](https://decodellms.com/papers/ragas#paper-2) — [§4, WikiEval · PDF p. 4](https://arxiv.org/pdf/2309.15217v2#page=4)
- [How well did the metrics match humans?](https://decodellms.com/papers/ragas#paper-3) — [§5, Table 1 · PDF p. 5](https://arxiv.org/pdf/2309.15217v2#page=5)
- [Which component should you inspect first?](https://decodellms.com/papers/ragas#paper-4) — [Appendix, Tables 2–4 · PDF p. 8](https://arxiv.org/pdf/2309.15217v2#page=8)

### [Self-RAG: Learning to Retrieve, Generate, and Critique through Self-Reflection](https://decodellms.com/papers/self-rag)

Akari Asai et al. · 2023 · [Original source](https://arxiv.org/abs/2310.11511v1)

Everyday example · [Would a ferry clerk look up every sentence?](https://decodellms.com/papers/self-rag#everyday)

- [How the generator learns to critique](https://decodellms.com/papers/self-rag#paper-1) — [§3.2, Figure 2 · PDF p. 5](https://arxiv.org/pdf/2310.11511v1#page=5)
- [How scores change a beam search](https://decodellms.com/papers/self-rag#paper-2) — [§3.3, Equations 3–4 · PDF p. 6](https://arxiv.org/pdf/2310.11511v1#page=6)
- [Where do citations and correctness improve?](https://decodellms.com/papers/self-rag#paper-3) — [§5.1, Table 2 · PDF p. 8](https://arxiv.org/pdf/2310.11511v1#page=8)
- [What happens when search is compulsory?](https://decodellms.com/papers/self-rag#paper-4) — [§5.2, Figure 3 · PDF p. 9](https://arxiv.org/pdf/2310.11511v1#page=9)

### [Extrinsic Hallucinations in LLMs](https://decodellms.com/papers/extrinsic-hallucinations)

Lilian Weng · 2024 · [Original source](https://lilianweng.github.io/posts/2024-07-07-hallucination/)

Everyday example · [How would you verify a plaque draft?](https://decodellms.com/papers/extrinsic-hallucinations#everyday)

- [What retrieval offers a fact checker](https://decodellms.com/papers/extrinsic-hallucinations#paper-1) — [Retrieval-Augmented Evaluation](https://lilianweng.github.io/posts/2024-07-07-hallucination/)
- [Why tuning can create more false claims](https://decodellms.com/papers/extrinsic-hallucinations#paper-2) — [Fine-tuning New Knowledge](https://lilianweng.github.io/posts/2024-07-07-hallucination/)
- [How can a study test when to abstain?](https://decodellms.com/papers/extrinsic-hallucinations#paper-3) — [Calibration of Unknown Knowledge](https://lilianweng.github.io/posts/2024-07-07-hallucination/)
- [Can a draft be repaired after generation?](https://decodellms.com/papers/extrinsic-hallucinations#paper-4) — [RAG → Edits and Attribution](https://lilianweng.github.io/posts/2024-07-07-hallucination/)

## Agents & Tool Use

### [Toolformer: Language Models Can Teach Themselves to Use Tools](https://decodellms.com/papers/toolformer)

Timo Schick et al. · 2023 · [Original source](https://arxiv.org/abs/2302.04761v1)

Everyday example · [Would you interrupt a stock count to use a calculator?](https://decodellms.com/papers/toolformer#everyday)

- [What is the exact filtering test?](https://decodellms.com/papers/toolformer#paper-1) — [§2, Filtering API Calls · PDF p. 3](https://arxiv.org/pdf/2302.04761v1#page=3)
- [How inference resumes after the result](https://decodellms.com/papers/toolformer#paper-2) — [§4.2, Downstream Tasks · PDF p. 6](https://arxiv.org/pdf/2302.04761v1#page=6)
- [Where did tools help most clearly?](https://decodellms.com/papers/toolformer#paper-3) — [§4.2.2, Table 4 · PDF p. 6](https://arxiv.org/pdf/2302.04761v1#page=6)
- [When does more capable tool use emerge?](https://decodellms.com/papers/toolformer#paper-4) — [§4.4, Figure 4 · PDF p. 9](https://arxiv.org/pdf/2302.04761v1#page=9)

### [VOYAGER: An Open-Ended Embodied Agent with Large Language Models](https://decodellms.com/papers/voyager)

Guanzhi Wang et al. · 2023 · [Original source](https://arxiv.org/abs/2305.16291v2)

Everyday example · [What can you carry into a new kitchen?](https://decodellms.com/papers/voyager#everyday)

- [Separate open-ended task choice from execution](https://decodellms.com/papers/voyager#paper-1) — [§2.1, Figure 3 · PDF p. 3](https://arxiv.org/pdf/2305.16291v2#page=3)
- [Retrieve code through its description](https://decodellms.com/papers/voyager#paper-2) — [§2.2, Figure 4 · PDF p. 4](https://arxiv.org/pdf/2305.16291v2#page=4)
- [Compare exploration on a fixed trial budget](https://decodellms.com/papers/voyager#paper-3) — [§3.3, Table 1 and Figure 7 · PDF p. 7](https://arxiv.org/pdf/2305.16291v2#page=7)
- [Take skills into an unfamiliar world](https://decodellms.com/papers/voyager#paper-4) — [§3.3, Table 2 and Figure 8 · PDF p. 8](https://arxiv.org/pdf/2305.16291v2#page=8)

### [MemGPT: Towards LLMs as Operating Systems](https://decodellms.com/papers/memgpt)

Charles Packer et al. · 2023 · [Original source](https://arxiv.org/abs/2310.08560v2)

Everyday example · [How does a small desk handle a large project?](https://decodellms.com/papers/memgpt#everyday)

- [Lay out the levels of memory](https://decodellms.com/papers/memgpt#paper-1) — [§2, Figure 3 · PDF p. 3](https://arxiv.org/pdf/2310.08560v2#page=3)
- [Handle a context warning and continue](https://decodellms.com/papers/memgpt#paper-2) — [§2, Figure 3 · PDF p. 3](https://arxiv.org/pdf/2310.08560v2#page=3)
- [Measure whether an old detail comes back](https://decodellms.com/papers/memgpt#paper-3) — [§3.1.1, Table 2 · PDF p. 5](https://arxiv.org/pdf/2310.08560v2#page=5)
- [Follow a chain of information across records](https://decodellms.com/papers/memgpt#paper-4) — [§3.2, Figures 7–8 · PDF p. 7](https://arxiv.org/pdf/2310.08560v2#page=7)

### [SWE-bench: Can Language Models Resolve Real-World GitHub Issues?](https://decodellms.com/papers/swe-bench)

Carlos E. Jimenez et al. · 2023 · [Original source](https://arxiv.org/abs/2310.06770v3)

Everyday example · [How would you verify a repaired appliance?](https://decodellms.com/papers/swe-bench#everyday)

- [Build tasks from issue-linked changes](https://decodellms.com/papers/swe-bench#paper-1) — [§2.1, Figure 2 · PDF p. 2](https://arxiv.org/pdf/2310.06770v3#page=2)
- [Read the oracle comparison carefully](https://decodellms.com/papers/swe-bench#paper-2) — [§4.1, Tables 2–3 · PDF p. 5](https://arxiv.org/pdf/2310.06770v3#page=5)
- [Explain why a clean patch is not enough](https://decodellms.com/papers/swe-bench#paper-3) — [§5, Table 5 · PDF p. 6](https://arxiv.org/pdf/2310.06770v3#page=6)
- [Understand what the benchmark measures](https://decodellms.com/papers/swe-bench#paper-4) — [§7, Discussion · PDF p. 10](https://arxiv.org/pdf/2310.06770v3#page=10)

### [SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering](https://decodellms.com/papers/swe-agent)

John Yang et al. · 2024 · [Original source](https://arxiv.org/abs/2405.15793v3)

Everyday example · [Would clearer directions help you fix a cabinet?](https://decodellms.com/papers/swe-agent#everyday)

- [Build an interface around concise observations](https://decodellms.com/papers/swe-agent#paper-1) — [§3, Figure 3 · PDF p. 4](https://arxiv.org/pdf/2405.15793v3#page=4)
- [Reduce one feature and test the effect](https://decodellms.com/papers/swe-agent#paper-2) — [§5.1, Figures 5–6 and Table 3 · PDF p. 7](https://arxiv.org/pdf/2405.15793v3#page=7)
- [Separate better tools from larger budgets](https://decodellms.com/papers/swe-agent#paper-3) — [§5, Table 1 · PDF p. 6](https://arxiv.org/pdf/2405.15793v3#page=6)
- [Recognize failures after localization](https://decodellms.com/papers/swe-agent#paper-4) — [§5.2, Figures 7–8 · PDF p. 8](https://arxiv.org/pdf/2405.15793v3#page=8)

### [Building Effective Agents](https://decodellms.com/papers/effective-agents)

Erik Schluntz and Barry Zhang · 2024 · [Original source](https://www.anthropic.com/research/building-effective-agents)

Everyday example · [Who should handle a missing grocery item?](https://decodellms.com/papers/effective-agents#everyday)

- [Choose between fixed chaining and feedback loops](https://decodellms.com/papers/effective-agents#paper-1) — [Workflow: Prompt chaining and Workflow: Evaluator-optimizer](https://www.anthropic.com/research/building-effective-agents)
- [Decide who splits the work](https://decodellms.com/papers/effective-agents#paper-2) — [Workflow: Parallelization and Workflow: Orchestrator-workers](https://www.anthropic.com/research/building-effective-agents)
- [Compare designs with observable checks](https://decodellms.com/papers/effective-agents#paper-3) — [Summary and Appendix 1: Agents in practice](https://www.anthropic.com/research/building-effective-agents)
- [Treat tools and stopping as part of the design](https://decodellms.com/papers/effective-agents#paper-4) — [Agents and Appendix 2: Prompt engineering your tools](https://www.anthropic.com/research/building-effective-agents)

### [Generative Agents: Interactive Simulacra of Human Behavior](https://decodellms.com/papers/generative-agents)

Joon Sung Park et al. · 2023 · [Original source](https://arxiv.org/abs/2304.03442v2)

Everyday example · [How do you remember a plan made last week?](https://decodellms.com/papers/generative-agents#everyday)

- [Distill related memories into reflections](https://decodellms.com/papers/generative-agents#paper-1) — [§4.2, Figure 7 · PDF p. 10](https://arxiv.org/pdf/2304.03442v2#page=10)
- [Use plans to connect intention and motion](https://decodellms.com/papers/generative-agents#paper-2) — [§4.3.1–4.3.2 · PDF p. 11](https://arxiv.org/pdf/2304.03442v2#page=11)
- [Ask readers which behavior is more believable](https://decodellms.com/papers/generative-agents#paper-3) — [§6.4–6.5, Figure 8 · PDF p. 14](https://arxiv.org/pdf/2304.03442v2#page=14)
- [Watch one invitation spread through town](https://decodellms.com/papers/generative-agents#paper-4) — [§7.1.2, Figure 9 · PDF p. 16](https://arxiv.org/pdf/2304.03442v2#page=16)

## Code Generation

### [StarCoder: may the source be with you!](https://decodellms.com/papers/starcoder)

Raymond Li et al. · 2023 · [Original source](https://arxiv.org/abs/2305.06161v2)

Everyday example · [Can you fill a recipe's missing instruction?](https://decodellms.com/papers/starcoder#everyday)

- [Format an infilling example for causal prediction](https://decodellms.com/papers/starcoder#paper-1) — [§5.1, Table 10 · PDF p. 16](https://arxiv.org/pdf/2305.06161v2#page=16)
- [Curate code and flag potential private information](https://decodellms.com/papers/starcoder#paper-2) — [§4, Figure 1 · PDF p. 11](https://arxiv.org/pdf/2305.06161v2#page=11)
- [Measure Python completions with two test suites](https://decodellms.com/papers/starcoder#paper-3) — [§6.1.1, Table 12 · PDF p. 18](https://arxiv.org/pdf/2305.06161v2#page=18)
- [Understand long inputs and costs](https://decodellms.com/papers/starcoder#paper-4) — [§5.4, Table 11 · PDF p. 17](https://arxiv.org/pdf/2305.06161v2#page=17)

### [DeepSeek-Coder: When the Large Language Model Meets Programming - The Rise of Code Intelligence](https://decodellms.com/papers/deepseek-coder)

Daya Guo et al. · 2024 · [Original source](https://arxiv.org/abs/2401.14196v2)

Everyday example · [Where would you find a shop's tax rules?](https://decodellms.com/papers/deepseek-coder#everyday)

- [Order related files using imports](https://decodellms.com/papers/deepseek-coder#paper-1) — [§2.2, Algorithm 1 · PDF p. 5](https://arxiv.org/pdf/2401.14196v2#page=5)
- [Balance fill-in-the-middle with normal prediction](https://decodellms.com/papers/deepseek-coder#paper-2) — [§3.1, Figure 3 · PDF p. 7](https://arxiv.org/pdf/2401.14196v2#page=7)
- [Test the effect of repository context](https://decodellms.com/papers/deepseek-coder#paper-3) — [§4.3, Table 7 · PDF p. 14](https://arxiv.org/pdf/2401.14196v2#page=14)
- [Separate generation, infilling, and repository evaluation](https://decodellms.com/papers/deepseek-coder#paper-4) — [§4.2–4.3, Tables 5–7 · PDF p. 13](https://arxiv.org/pdf/2401.14196v2#page=13)

### [Competition-Level Code Generation with AlphaCode](https://decodellms.com/papers/alphacode)

Yujia Li et al. · 2022 · [Original source](https://arxiv.org/abs/2203.07814v1)

Everyday example · [Which recipes should enter the bake-off?](https://decodellms.com/papers/alphacode#everyday)

- [Pretrain on code and specialize for contests](https://decodellms.com/papers/alphacode#paper-1) — [§4, Figure 4 · PDF p. 9](https://arxiv.org/pdf/2203.07814v1#page=9)
- [Distinguish samples from allowed submissions](https://decodellms.com/papers/alphacode#paper-2) — [§§4.5–4.6, Filtering and clustering · PDF p. 13](https://arxiv.org/pdf/2203.07814v1#page=13)
- [Compare contest rank and held-out solve rate](https://decodellms.com/papers/alphacode#paper-3) — [§5.1, Table 4 · PDF p. 14](https://arxiv.org/pdf/2203.07814v1#page=14)
- [Understand the scale and limits of search](https://decodellms.com/papers/alphacode#paper-4) — [§5.3, Figure 6 · PDF p. 16](https://arxiv.org/pdf/2203.07814v1#page=16)

### [Qwen2.5-Coder Technical Report](https://decodellms.com/papers/qwen25-coder)

Binyuan Hui et al. · 2024 · [Original source](https://arxiv.org/abs/2409.12186v3)

Everyday example · [How do you finish an instruction in a binder?](https://decodellms.com/papers/qwen25-coder#everyday)

- [Change the training unit over time](https://decodellms.com/papers/qwen25-coder#paper-1) — [§3.2, Figures 2–3 · PDF p. 6](https://arxiv.org/pdf/2409.12186v3#page=6)
- [Construct and verify instruction examples](https://decodellms.com/papers/qwen25-coder#paper-2) — [§4.1, Instruction data recipe · PDF p. 7](https://arxiv.org/pdf/2409.12186v3#page=7)
- [Compare exact matches when another file matters](https://decodellms.com/papers/qwen25-coder#paper-3) — [§6.2, Table 8 · PDF p. 14](https://arxiv.org/pdf/2409.12186v3#page=14)
- [Tell history retrieval from long reasoning](https://decodellms.com/papers/qwen25-coder#paper-4) — [§6.6, Figure 6 · PDF p. 17](https://arxiv.org/pdf/2409.12186v3#page=17)

### [Code Generation with AlphaCodium: From Prompt Engineering to Flow Engineering](https://decodellms.com/papers/alphacodium)

Tal Ridnik et al. · 2024 · [Original source](https://arxiv.org/abs/2401.08500v1)

Everyday example · [How do you adjust a new cake recipe?](https://decodellms.com/papers/alphacodium#everyday)

- [Keep enough structure to use intermediate answers](https://decodellms.com/papers/alphacodium#paper-1) — [§4, Figure 3 · PDF p. 6](https://arxiv.org/pdf/2401.08500v1#page=6)
- [Use test anchors to avoid circular repair](https://decodellms.com/papers/alphacodium#paper-2) — [§4, Iterate on AI-generated tests · PDF p. 6](https://arxiv.org/pdf/2401.08500v1#page=6)
- [Compare a flow with direct prompting](https://decodellms.com/papers/alphacodium#paper-3) — [§5.1, Table 1 · PDF p. 7](https://arxiv.org/pdf/2401.08500v1#page=7)
- [Compare methods only after checking the budget](https://decodellms.com/papers/alphacodium#paper-4) — [§5.2, Table 2 · PDF p. 7](https://arxiv.org/pdf/2401.08500v1#page=7)

## Multimodal Models

### [Visual Instruction Tuning](https://decodellms.com/papers/llava)

Haotian Liu et al. · 2023 · [Original source](https://arxiv.org/abs/2304.08485v2)

Everyday example · [How could a cycling instructor quiz a learner?](https://decodellms.com/papers/llava#everyday)

- [Separate alignment from instruction tuning](https://decodellms.com/papers/llava#paper-1) — [§4.1–4.2, Figure 1 · PDF p. 4](https://arxiv.org/pdf/2304.08485v2#page=4)
- [Train the model on the assistant side of a conversation](https://decodellms.com/papers/llava#paper-2) — [§4.2, Table 2 · PDF p. 5](https://arxiv.org/pdf/2304.08485v2#page=5)
- [Read ScienceQA as a particular benchmark](https://decodellms.com/papers/llava#paper-3) — [§5.3, Table 7 · PDF p. 9](https://arxiv.org/pdf/2304.08485v2#page=9)
- [Test whether the supplied scene supports an answer](https://decodellms.com/papers/llava#paper-4) — [§3, Table 1 · PDF p. 3](https://arxiv.org/pdf/2304.08485v2#page=3)

### [Gemini: A Family of Highly Capable Multimodal Models](https://decodellms.com/papers/gemini)

Gemini Team, Google · 2023 · [Original source](https://arxiv.org/abs/2312.11805v5)

Everyday example · [How do you answer a workshop group chat?](https://decodellms.com/papers/gemini#everyday)

- [Choose among the family sizes and purposes](https://decodellms.com/papers/gemini#paper-1) — [§2, Table 1, Figure 2 · PDF p. 4](https://arxiv.org/pdf/2312.11805v5#page=4)
- [Contrast a long-input loss with a retrieval test](https://decodellms.com/papers/gemini#paper-2) — [§5.1.5, Figure 4 · PDF p. 11](https://arxiv.org/pdf/2312.11805v5#page=11)
- [Compare models under a shared chart protocol](https://decodellms.com/papers/gemini#paper-3) — [§5.2.1, Table 7 · PDF p. 13](https://arxiv.org/pdf/2312.11805v5#page=13)
- [Interrogate an appealing qualitative example](https://decodellms.com/papers/gemini#paper-4) — [§1, Figure 1 · PDF p. 3](https://arxiv.org/pdf/2312.11805v5#page=3)

### [ColPali: Efficient Document Retrieval with Vision Language Models](https://decodellms.com/papers/colpali)

Manuel Faysse et al. · 2024 · [Original source](https://arxiv.org/abs/2407.01449v6)

Everyday example · [How do you find a receipt in a crowded folder?](https://decodellms.com/papers/colpali#everyday)

- [Compute a late interaction score by hand](https://decodellms.com/papers/colpali#paper-1) — [§4.1, scoring function · PDF p. 6](https://arxiv.org/pdf/2407.01449v6#page=6)
- [Learn from matched pages and other pages in the batch](https://decodellms.com/papers/colpali#paper-2) — [§4.2, Training · PDF p. 6](https://arxiv.org/pdf/2407.01449v6#page=6)
- [Measure performance across visual retrieval datasets](https://decodellms.com/papers/colpali#paper-3) — [§5.1, Table 2 · PDF p. 7](https://arxiv.org/pdf/2407.01449v6#page=7)
- [Trade index size for fine-grained matches](https://decodellms.com/papers/colpali#paper-4) — [Figure 3 (left), token pooling · PDF p. 9](https://arxiv.org/pdf/2407.01449v6#page=9)

### [Pixtral 12B](https://decodellms.com/papers/pixtral)

Mistral AI Science team · 2024 · [Original source](https://arxiv.org/abs/2410.07073v2)

Everyday example · [How would you compare two restaurant signs?](https://decodellms.com/papers/pixtral#everyday)

- [Keep each image separate inside pooled batching](https://decodellms.com/papers/pixtral#paper-1) — [§2.2, Figure 2, Table 1 · PDF p. 3](https://arxiv.org/pdf/2410.07073v2#page=3)
- [Evaluate a conversation that changes over turns](https://decodellms.com/papers/pixtral#paper-2) — [§3, Figure 4 · PDF p. 5](https://arxiv.org/pdf/2410.07073v2#page=5)
- [Inspect which answers the scorer accepts](https://decodellms.com/papers/pixtral#paper-3) — [§4, Table 2 · PDF p. 6](https://arxiv.org/pdf/2410.07073v2#page=6)
- [Specify the response format before measuring it](https://decodellms.com/papers/pixtral#paper-4) — [§4.2, Figure 5 · PDF p. 7](https://arxiv.org/pdf/2410.07073v2#page=7)

### [Molmo and PixMo: Open Weights and Open Data for State-of-the-Art Vision-Language Models](https://decodellms.com/papers/molmo)

Matt Deitke et al. · 2024 · [Original source](https://arxiv.org/abs/2409.17146v2)

Everyday example · [How could you check a friend's grocery count?](https://decodellms.com/papers/molmo#everyday)

- [Keep nearby content visible at crop boundaries](https://decodellms.com/papers/molmo#paper-1) — [§3, Figures 2–3 · PDF p. 3](https://arxiv.org/pdf/2409.17146v2#page=3)
- [Build a human supervision mixture for grounding](https://decodellms.com/papers/molmo#paper-2) — [§2, Figure 1 · PDF p. 2](https://arxiv.org/pdf/2409.17146v2#page=2)
- [Compare benchmark and human preference results](https://decodellms.com/papers/molmo#paper-3) — [§5, Table 1 · PDF p. 6](https://arxiv.org/pdf/2409.17146v2#page=6)
- [Interpret points as a position protocol](https://decodellms.com/papers/molmo#paper-4) — [§4, PixMo-Points · PDF p. 5](https://arxiv.org/pdf/2409.17146v2#page=5)

## Long Context

### [Train Short, Test Long: Attention with Linear Biases Enables Input Length Extrapolation](https://decodellms.com/papers/alibi)

Ofir Press et al. · 2021 · [Original source](https://arxiv.org/abs/2108.12409v2)

Everyday example · [How do you find a useful message in a group chat?](https://decodellms.com/papers/alibi#everyday)

- [Put the bias in the score matrix](https://decodellms.com/papers/alibi#paper-1) — [§3, Figure 3 · PDF p. 5](https://arxiv.org/pdf/2108.12409v2#page=5)
- [Control which predictions receive extra history](https://decodellms.com/papers/alibi#paper-2) — [Appendix B.1, Figure 10 · PDF p. 23](https://arxiv.org/pdf/2108.12409v2#page=23)
- [Compare shorter training with a longer baseline](https://decodellms.com/papers/alibi#paper-3) — [§4.2, Figure 5 · PDF p. 8](https://arxiv.org/pdf/2108.12409v2#page=8)
- [Ask where additional length stops helping](https://decodellms.com/papers/alibi#paper-4) — [§4.2, Figure 6 · PDF p. 8](https://arxiv.org/pdf/2108.12409v2#page=8)

### [YaRN: Efficient Context Window Extension of Large Language Models](https://decodellms.com/papers/yarn)

Bowen Peng, Jeffrey Quesnelle, Honglu Fan and Enrico Shippole · 2023 · [Original source](https://arxiv.org/abs/2309.00071v3)

Everyday example · [How would you fit a longer trip on one map?](https://decodellms.com/papers/yarn#everyday)

- [Count turns before choosing a scale](https://decodellms.com/papers/yarn#paper-1) — [§3.2, Equations 11–13 · PDF p. 5](https://arxiv.org/pdf/2309.00071v3#page=5)
- [Sharpen the competition for attention](https://decodellms.com/papers/yarn#paper-2) — [§3.3, Equations 14–15 · PDF p. 6](https://arxiv.org/pdf/2309.00071v3#page=6)
- [Train in stages and measure surprise](https://decodellms.com/papers/yarn#paper-3) — [Table 1 and Figure 3 · PDF p. 8](https://arxiv.org/pdf/2309.00071v3#page=8)
- [What would count as remembering the clue?](https://decodellms.com/papers/yarn#paper-4) — [Figure 3, passkey retrieval · PDF p. 8](https://arxiv.org/pdf/2309.00071v3#page=8)

### [LongBench v2: Towards Deeper Understanding and Reasoning on Realistic Long-context Multitasks](https://decodellms.com/papers/longbench-v2)

Yushi Bai et al. · 2024 · [Original source](https://arxiv.org/abs/2412.15204v2)

Everyday example · [Can the birthday cake be served to everyone?](https://decodellms.com/papers/longbench-v2#everyday)

- [What goes into the benchmark?](https://decodellms.com/papers/longbench-v2#paper-1) — [Table 1, task statistics · PDF p. 4](https://arxiv.org/pdf/2412.15204v2#page=4)
- [Follow a question through review](https://decodellms.com/papers/longbench-v2#paper-2) — [Figure 2, review process · PDF p. 5](https://arxiv.org/pdf/2412.15204v2#page=5)
- [Read the scores with the time limit attached](https://decodellms.com/papers/longbench-v2#paper-3) — [Table 2, overall accuracy · PDF p. 7](https://arxiv.org/pdf/2412.15204v2#page=7)
- [What happens if we retrieve a subset?](https://decodellms.com/papers/longbench-v2#paper-4) — [§4.2, Figure 4 · PDF p. 8](https://arxiv.org/pdf/2412.15204v2#page=8)

### [Retrieval Augmented Generation or Long-Context LLMs? A Comprehensive Study and Hybrid Approach](https://decodellms.com/papers/self-route)

Zhuowan Li, Cheng Li, Mingyang Zhang, Qiaozhu Mei and Michael Bendersky · 2024 · [Original source](https://arxiv.org/abs/2407.16833v2)

Everyday example · [Is a receipt enough to settle the refund?](https://decodellms.com/papers/self-route#everyday)

- [How does a passage earn a place?](https://decodellms.com/papers/self-route#paper-1) — [§3.2, retrieval setup · PDF p. 3](https://arxiv.org/pdf/2407.16833v2#page=3)
- [Agreement can hide a shared mistake](https://decodellms.com/papers/self-route#paper-2) — [Figure 2, prediction differences · PDF p. 3](https://arxiv.org/pdf/2407.16833v2#page=3)
- [Put the score beside the token bill](https://decodellms.com/papers/self-route#paper-3) — [Table 1, Gemini 1.5 Pro, rows 1-1 through 1-5 · PDF p. 4](https://arxiv.org/pdf/2407.16833v2#page=4)
- [Choose a retrieval budget experimentally](https://decodellms.com/papers/self-route#paper-4) — [Figure 3, varying the number of chunks · PDF p. 5](https://arxiv.org/pdf/2407.16833v2#page=5)
- [Which questions deserve extra scrutiny?](https://decodellms.com/papers/self-route#paper-5) — [Figure 4, failure reasons · PDF p. 6](https://arxiv.org/pdf/2407.16833v2#page=6)

### [Michelangelo: Long Context Evaluations Beyond Haystacks via Latent Structure Queries](https://decodellms.com/papers/michelangelo)

Kiran Vodrahalli et al. · 2024 · [Original source](https://arxiv.org/abs/2409.12640v2)

Everyday example · [Which receipt did you mean?](https://decodellms.com/papers/michelangelo#everyday)

- [Hide an ordered collection in the conversation](https://decodellms.com/papers/michelangelo#paper-1) — [§3.1.2 · PDF p. 10](https://arxiv.org/pdf/2409.12640v2#page=10)
- [Build a test across several context budgets](https://decodellms.com/papers/michelangelo#paper-2) — [§3.2–3.3 · PDF p. 11](https://arxiv.org/pdf/2409.12640v2#page=11)
- [Read the length curve as cumulative evidence](https://decodellms.com/papers/michelangelo#paper-3) — [Figure 3, §4.1 · PDF p. 12](https://arxiv.org/pdf/2409.12640v2#page=12)
- [Treat the scoring rule as part of the task](https://decodellms.com/papers/michelangelo#paper-4) — [Appendix B.1.1, Figure 15 · PDF p. 31](https://arxiv.org/pdf/2409.12640v2#page=31)

## Reasoning Models

### [Towards Large Reasoning Models: A Survey of Reinforced Reasoning with Large Language Models](https://decodellms.com/papers/reinforced-reasoning-survey)

Fengli Xu et al. · 2025 · [Original source](https://arxiv.org/abs/2501.09686v3)

Everyday example · [How should you plan a reunion?](https://decodellms.com/papers/reinforced-reasoning-survey#everyday)

- [Look at how demonstrations get assembled](https://decodellms.com/papers/reinforced-reasoning-survey#paper-1) — [§2, Figure 1 · PDF p. 5](https://arxiv.org/pdf/2501.09686v3#page=5)
- [Separate a reward from an action policy](https://decodellms.com/papers/reinforced-reasoning-survey#paper-2) — [Figure 2 · PDF p. 9](https://arxiv.org/pdf/2501.09686v3#page=9)
- [Compare the evidence each design can supply](https://decodellms.com/papers/reinforced-reasoning-survey#paper-3) — [Table 2 · PDF p. 15](https://arxiv.org/pdf/2501.09686v3#page=15)
- [Use a small test before scaling a search](https://decodellms.com/papers/reinforced-reasoning-survey#paper-4) — [Figure 5 · PDF p. 22](https://arxiv.org/pdf/2501.09686v3#page=22)

### [Reasoning Language Models: A Blueprint](https://decodellms.com/papers/reasoning-blueprint)

Maciej Besta et al. · 2025 · [Original source](https://arxiv.org/abs/2501.11223v5)

Everyday example · [How would you arrange a busy dining room?](https://decodellms.com/papers/reasoning-blueprint#everyday)

- [Name all four parts of the blueprint](https://decodellms.com/papers/reasoning-blueprint#paper-1) — [§4.1, Figure 5 · PDF p. 8](https://arxiv.org/pdf/2501.11223v5#page=8)
- [Distinguish proposal, value and reward](https://decodellms.com/papers/reasoning-blueprint#paper-2) — [§4.3 · PDF p. 10](https://arxiv.org/pdf/2501.11223v5#page=10)
- [Compare real designs through one vocabulary](https://decodellms.com/papers/reasoning-blueprint#paper-3) — [Table 1 · PDF p. 12](https://arxiv.org/pdf/2501.11223v5#page=12)
- [Use the blueprint to diagnose a failed run](https://decodellms.com/papers/reasoning-blueprint#paper-4) — [§9.1 · PDF p. 20](https://arxiv.org/pdf/2501.11223v5#page=20)

### [s1: Simple test-time scaling](https://decodellms.com/papers/s1)

Niklas Muennighoff et al. · 2025 · [Original source](https://arxiv.org/abs/2501.19393v3)

Everyday example · [Do you submit a crossword now?](https://decodellms.com/papers/s1#everyday)

- [Train with a carefully filtered thousand examples](https://decodellms.com/papers/s1#paper-1) — [§2, Figure 2 · PDF p. 3](https://arxiv.org/pdf/2501.19393v3#page=3)
- [Distinguish continuing from voting](https://decodellms.com/papers/s1#paper-2) — [Figure 4 · PDF p. 5](https://arxiv.org/pdf/2501.19393v3#page=5)
- [Read the comparison with and without forcing](https://decodellms.com/papers/s1#paper-3) — [Table 1 · PDF p. 5](https://arxiv.org/pdf/2501.19393v3#page=5)
- [Test for a point of diminishing returns](https://decodellms.com/papers/s1#paper-4) — [Table 4, Figure 6 · PDF p. 8](https://arxiv.org/pdf/2501.19393v3#page=8)

### [Kimi k1.5: Scaling Reinforcement Learning with LLMs](https://decodellms.com/papers/kimi-k15)

Kimi Team · 2025 · [Original source](https://arxiv.org/abs/2501.12599v4)

Everyday example · [Do you redo an entire jigsaw puzzle?](https://decodellms.com/papers/kimi-k15#everyday)

- [Keep policy updates anchored](https://decodellms.com/papers/kimi-k15#paper-1) — [§2.3.2, Equation 2 · PDF p. 5](https://arxiv.org/pdf/2501.12599v4#page=5)
- [Turn long traces into shorter useful ones](https://decodellms.com/papers/kimi-k15#paper-2) — [§3.4, with Figure 7 on p. 14 · PDF p. 13](https://arxiv.org/pdf/2501.12599v4#page=13)
- [Compare reported reasoning at two lengths](https://decodellms.com/papers/kimi-k15#paper-3) — [Tables 2–3 · PDF p. 12](https://arxiv.org/pdf/2501.12599v4#page=12)
- [Choose the budget for a new workload](https://decodellms.com/papers/kimi-k15#paper-4) — [Figures 6–7 · PDF p. 14](https://arxiv.org/pdf/2501.12599v4#page=14)

### [LIMO: Less is More for Reasoning](https://decodellms.com/papers/limo)

Yixin Ye et al. · 2025 · [Original source](https://arxiv.org/abs/2502.03387v3)

Everyday example · [What belongs in a chess practice book?](https://decodellms.com/papers/limo#everyday)

- [Calibrate challenge with actual attempts](https://decodellms.com/papers/limo#paper-1) — [§3.1.1, Figure 2 · PDF p. 4](https://arxiv.org/pdf/2502.03387v3#page=4)
- [Rank candidate traces before fine-tuning](https://decodellms.com/papers/limo#paper-2) — [§3.1.2 · PDF p. 5](https://arxiv.org/pdf/2502.03387v3#page=5)
- [Compare the held-out math scores](https://decodellms.com/papers/limo#paper-3) — [Table 1 · PDF p. 7](https://arxiv.org/pdf/2502.03387v3#page=7)
- [Look for the failure of a small-set slogan](https://decodellms.com/papers/limo#paper-4) — [§5, Figure 8 · PDF p. 10](https://arxiv.org/pdf/2502.03387v3#page=10)

### [Demystifying Long Chain-of-Thought Reasoning in LLMs](https://decodellms.com/papers/long-cot)

Edward Yeo et al. · 2025 · [Original source](https://arxiv.org/abs/2502.03373v1)

Everyday example · [When should you recount the boxes?](https://decodellms.com/papers/long-cot#everyday)

- [Read the two sides of the cosine reward](https://decodellms.com/papers/long-cot#paper-1) — [§4.2, Figure 3 · PDF p. 5](https://arxiv.org/pdf/2502.03373v1#page=5)
- [Watch the training window and verifier](https://decodellms.com/papers/long-cot#paper-2) — [§6, Table 3 · PDF p. 8](https://arxiv.org/pdf/2502.03373v1#page=8)
- [Compare initial traces under the same prompts](https://decodellms.com/papers/long-cot#paper-3) — [Table 1 · PDF p. 4](https://arxiv.org/pdf/2502.03373v1#page=4)
- [Inspect behaviors before claiming general reasoning](https://decodellms.com/papers/long-cot#paper-4) — [Figures 7–8 · PDF p. 9](https://arxiv.org/pdf/2502.03373v1#page=9)

## Quantization & Inference Optimization

### [GPTQ: Accurate Post-Training Quantization for Generative Pre-Trained Transformers](https://decodellms.com/papers/gptq)

Elias Frantar et al. · 2022 · [Original source](https://arxiv.org/abs/2210.17323v2)

Everyday example · [Can an estimate preserve the dinner bill?](https://decodellms.com/papers/gptq#everyday)

- [Measure sensitivity from the input matrix](https://decodellms.com/papers/gptq#paper-1) — [Equation 2, Figure 2 · PDF p. 4](https://arxiv.org/pdf/2210.17323v2#page=4)
- [Quantize a shared column order in blocks](https://decodellms.com/papers/gptq#paper-2) — [Algorithm 1 · PDF p. 5](https://arxiv.org/pdf/2210.17323v2#page=5)
- [Read timing under its actual configuration](https://decodellms.com/papers/gptq#paper-3) — [Table 6 · PDF p. 8](https://arxiv.org/pdf/2210.17323v2#page=8)
- [Calibrate before trusting an aggressive bit width](https://decodellms.com/papers/gptq#paper-4) — [Figure 3, Table 7 · PDF p. 9](https://arxiv.org/pdf/2210.17323v2#page=9)

### [AWQ: Activation-aware Weight Quantization for On-Device LLM Compression and Acceleration](https://decodellms.com/papers/awq)

Ji Lin et al. · 2023 · [Original source](https://arxiv.org/abs/2306.00978v6)

Everyday example · [Which mark matters most on a recipe scale?](https://decodellms.com/papers/awq#everyday)

- [Search the compromise on calibration data](https://decodellms.com/papers/awq#paper-1) — [§3.2–3.3 · PDF p. 5](https://arxiv.org/pdf/2306.00978v6#page=5)
- [Read the salience experiment as a clue](https://decodellms.com/papers/awq#paper-2) — [Figure 2 · PDF p. 3](https://arxiv.org/pdf/2306.00978v6#page=3)
- [Connect benchmark accuracy to device speed separately](https://decodellms.com/papers/awq#paper-3) — [Figure 10 · PDF p. 11](https://arxiv.org/pdf/2306.00978v6#page=11)
- [Verify the assumption when the workload changes](https://decodellms.com/papers/awq#paper-4) — [Figures 8–9 · PDF p. 10](https://arxiv.org/pdf/2306.00978v6#page=10)

### [Efficient Memory Management for Large Language Model Serving with PagedAttention](https://decodellms.com/papers/vllm)

Woosuk Kwon et al. · 2023 · [Original source](https://arxiv.org/abs/2309.06180v1)

Everyday example · [How would you store growing notebooks?](https://decodellms.com/papers/vllm#everyday)

- [Translate a logical token position before attention](https://decodellms.com/papers/vllm#paper-1) — [Figure 6 · PDF p. 6](https://arxiv.org/pdf/2309.06180v1#page=6)
- [Schedule a live batch without guessing reply lengths](https://decodellms.com/papers/vllm#paper-2) — [§4.3 · PDF p. 8](https://arxiv.org/pdf/2309.06180v1#page=8)
- [Read the gains at a latency target](https://decodellms.com/papers/vllm#paper-3) — [Figure 12, Figure 13 · PDF p. 10](https://arxiv.org/pdf/2309.06180v1#page=10)
- [Predict where paging helps least](https://decodellms.com/papers/vllm#paper-4) — [Figure 19, §6.5 · PDF p. 13](https://arxiv.org/pdf/2309.06180v1#page=13)

### [Fast Inference from Transformers via Speculative Decoding](https://decodellms.com/papers/speculative-decoding)

Yaniv Leviathan, Matan Kalman, and Yossi Matias · 2022 · [Original source](https://arxiv.org/abs/2211.17192v2)

Everyday example · [What can a junior editor prepare?](https://decodellms.com/papers/speculative-decoding#everyday)

- [Correct exactly where drafts overpredict](https://decodellms.com/papers/speculative-decoding#paper-1) — [§2.3, Algorithm 1 · PDF p. 3](https://arxiv.org/pdf/2211.17192v2#page=3)
- [Balance agreement and draft cost](https://decodellms.com/papers/speculative-decoding#paper-2) — [§3.1, Equation 1 and Figure 2, wall-time model on page 4 · PDF p. 3](https://arxiv.org/pdf/2211.17192v2#page=3)
- [Compare wall time by task](https://decodellms.com/papers/speculative-decoding#paper-3) — [§4.1, Table 2 · PDF p. 6](https://arxiv.org/pdf/2211.17192v2#page=6)
- [Trace the guarantee through a rejection](https://decodellms.com/papers/speculative-decoding#paper-4) — [§2.3, Algorithm 1 and Appendix A.1 · PDF p. 3](https://arxiv.org/pdf/2211.17192v2#page=3)

### [MEDUSA: Simple LLM Inference Acceleration Framework with Multiple Decoding Heads](https://decodellms.com/papers/medusa)

Tianle Cai et al. · 2024 · [Original source](https://arxiv.org/abs/2401.10774v3)

Everyday example · [How can a crossword solver prepare alternatives?](https://decodellms.com/papers/medusa#everyday)

- [Train a head for its own offset](https://decodellms.com/papers/medusa#paper-1) — [§2.2.1 and §2.2.2, Equations 1 and 2 · PDF p. 4](https://arxiv.org/pdf/2401.10774v3#page=4)
- [Exchange exact sampling for a tolerance rule](https://decodellms.com/papers/medusa#paper-2) — [§2.3.1, Typical Acceptance · PDF p. 5](https://arxiv.org/pdf/2401.10774v3#page=5)
- [Measure the extra heads against a baseline](https://decodellms.com/papers/medusa#paper-3) — [§3.1, Figure 3 · PDF p. 7](https://arxiv.org/pdf/2401.10774v3#page=7)
- [Spend tree slots where candidates are useful](https://decodellms.com/papers/medusa#paper-4) — [§3.3.1, Figure 4 · PDF p. 8](https://arxiv.org/pdf/2401.10774v3#page=8)

## Data Engineering & Evaluation

### [The FineWeb Datasets: Decanting the Web for the Finest Text Data at Scale](https://decodellms.com/papers/fineweb)

Guilherme Penedo et al. · 2024 · [Original source](https://arxiv.org/abs/2406.17557v2)

Everyday example · [How would you archive a repair forum?](https://decodellms.com/papers/fineweb#everyday)

- [Use downstream evaluation to choose filters](https://decodellms.com/papers/fineweb#paper-1) — [§3.4, Figures 3 and 4 · PDF p. 5](https://arxiv.org/pdf/2406.17557v2#page=5)
- [Scale one costly educational judgment](https://decodellms.com/papers/fineweb#paper-2) — [§4, FineWeb-Edu filtering · PDF p. 8](https://arxiv.org/pdf/2406.17557v2#page=8)
- [Compare equal training budgets](https://decodellms.com/papers/fineweb#paper-3) — [§4, Figure 11 · PDF p. 9](https://arxiv.org/pdf/2406.17557v2#page=9)
- [Audit a failure that survives the recipe](https://decodellms.com/papers/fineweb#paper-4) — [§4, Domain fit · PDF p. 9](https://arxiv.org/pdf/2406.17557v2#page=9)

### [Measuring Massive Multitask Language Understanding](https://decodellms.com/papers/mmlu)

Dan Hendrycks et al. · 2020 · [Original source](https://arxiv.org/abs/2009.03300v3)

Everyday example · [What should a school report from its exams?](https://decodellms.com/papers/mmlu#everyday)

- [Understand the benchmark splits](https://decodellms.com/papers/mmlu#paper-1) — [§3, A Multitask Test · PDF p. 3](https://arxiv.org/pdf/2009.03300v3#page=3)
- [Read the distribution behind the mean](https://decodellms.com/papers/mmlu#paper-2) — [§4.2, Figure 6 · PDF p. 6](https://arxiv.org/pdf/2009.03300v3#page=6)
- [Read the historical scores in context](https://decodellms.com/papers/mmlu#paper-3) — [§4.1, Table 1, expert estimate in §3 · PDF p. 5](https://arxiv.org/pdf/2009.03300v3#page=5)
- [Compare predicted confidence with accuracy](https://decodellms.com/papers/mmlu#paper-4) — [§4.2, Figure 8 · PDF p. 7](https://arxiv.org/pdf/2009.03300v3#page=7)

### [GPQA: A Graduate-Level Google-Proof Q&A Benchmark](https://decodellms.com/papers/gpqa)

David Rein et al. · 2023 · [Original source](https://arxiv.org/abs/2311.12022v1)

Everyday example · [Can a quiz judge a mechanic’s expertise?](https://decodellms.com/papers/gpqa#everyday)

- [Follow eligibility into the harder subsets](https://decodellms.com/papers/gpqa#paper-1) — [§3, Table 2 · PDF p. 6](https://arxiv.org/pdf/2311.12022v1#page=6)
- [Distinguish disagreement from flaws](https://decodellms.com/papers/gpqa#paper-2) — [§3.1, Objectivity · PDF p. 7](https://arxiv.org/pdf/2311.12022v1#page=7)
- [Compare models and humans on the same split](https://decodellms.com/papers/gpqa#paper-3) — [§4, Table 5 · PDF p. 10](https://arxiv.org/pdf/2311.12022v1#page=10)
- [Use hard questions to study oversight](https://decodellms.com/papers/gpqa#paper-4) — [§5, Scalable Oversight · PDF p. 11](https://arxiv.org/pdf/2311.12022v1#page=11)

### [Instruction-Following Evaluation for Large Language Models](https://decodellms.com/papers/ifeval)

Jeffrey Zhou et al. · 2023 · [Original source](https://arxiv.org/abs/2311.07911v1)

Everyday example · [Is a recipe card ready to print?](https://decodellms.com/papers/ifeval#everyday)

- [Curate combinations before grading models](https://decodellms.com/papers/ifeval#paper-1) — [§2.1, Table 2 · PDF p. 4](https://arxiv.org/pdf/2311.07911v1#page=4)
- [Let formatting repairs change the check](https://decodellms.com/papers/ifeval#paper-2) — [§2.2, Equations 1 and 2 · PDF p. 5](https://arxiv.org/pdf/2311.07911v1#page=5)
- [Read all four reported percentages](https://decodellms.com/papers/ifeval#paper-3) — [§3, Table 3 and Figure 2 · PDF p. 5](https://arxiv.org/pdf/2311.07911v1#page=5)
- [Find the boundary of automatic grading](https://decodellms.com/papers/ifeval#paper-4) — [§4, Discussion and Future Work · PDF p. 6](https://arxiv.org/pdf/2311.07911v1#page=6)

### [On the Measure of Intelligence](https://decodellms.com/papers/arc)

François Chollet · 2019 · [Original source](https://arxiv.org/abs/1911.01547v2)

Everyday example · [Could you infer the pattern on a new quilt?](https://decodellms.com/papers/arc#everyday)

- [Make prior knowledge explicit](https://decodellms.com/papers/arc#paper-1) — [§III.1.2, Figures 4 and 5 · PDF p. 48](https://arxiv.org/pdf/1911.01547v2#page=48)
- [Evaluate generalization beyond the developer](https://decodellms.com/papers/arc#paper-2) — [§II.3.2, Ideal Intelligence Benchmark · PDF p. 45](https://arxiv.org/pdf/1911.01547v2#page=45)
- [Read the corpus design as evidence](https://decodellms.com/papers/arc#paper-3) — [§III.1.1, corpus description continued on page 47 · PDF p. 46](https://arxiv.org/pdf/1911.01547v2#page=46)
- [Check what a puzzle score can establish](https://decodellms.com/papers/arc#paper-4) — [§III.1.3, ARC evaluation discussion · PDF p. 51](https://arxiv.org/pdf/1911.01547v2#page=51)
