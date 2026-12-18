# Foundations and machine learning source notes

## Shannon

Claude E. Shannon, “A Mathematical Theory of Communication,” *Bell System Technical Journal* 27 (1948), 379–423 and 623–656. Primary text read as a [Harvard-hosted reprint](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf).

- Figure 1 (reprint p. 2) lays out the source, transmitter, channel, receiver and destination, with noise entering the signal. The guide uses a weather station and town as an original example of the system.
- Section 6 and Figure 7 (pp. 10–11) define entropy and show its binary form. Theorem 9 (p. 15) gives the noiseless coding limit. Section 10 (p. 18) works through four independent symbols with probabilities 1/2, 1/4, 1/8, 1/8 and the code 0, 10, 110, 111. The paper calculates an exact mean of 7/4 bits per source symbol. The forecast diagram uses these same initial probabilities and code. The alternate mixes are illustrative.
- Section 12 (p. 20) gives 1,000 equally likely binary digits per second with independent 1% errors. The conditional uncertainty is about 81 bits per second and transmission is about 919 bits per second. The guide calculates the full curve from 1,000 × [1 − H₂(p)]. The three-copy voting code is an elementary illustration.
- Theorem 11 and Figure 9 (p. 22) give the noisy channel coding result and attainable region. The guide states the low-error result for rates strictly below capacity to avoid suggesting a finite block achieves zero error at capacity.

## Backpropagation

David E. Rumelhart, Geoffrey E. Hinton and Ronald J. Williams, “Learning representations by back-propagating errors,” *Nature* 323 (1986), 533–536. [Nature publication](https://www.nature.com/articles/323533a0) and [authors’ scanned original](https://www.cs.toronto.edu/~hinton/absps/naturebp.pdf). The scan was read from page images with OCR.

- Equations 1–3 (pp. 533–534) cover weighted inputs, logistic activation and half squared output error. Equations 4–9 (pp. 534–535) show the chain rule and weight updates. The guide’s path uses h = sigmoid(w) and y = sigmoid(2h − 1) with target 1. At w = 0, the loss is 0.125 and the weight gradient is −0.0625.
- Figure 1 (p. 534) shows a six-input mirror-symmetry network with two hidden units, trained for 1,425 sweeps through all 64 patterns. Mirrored weights have opposite signs, with approximate magnitude ratio 1:2:4. The units have opposite weight patterns and negative biases. The guide uses an idealized ratio in its own schematic.
- Figures 2–4 (pp. 534–535) cover the analogous English and Italian family trees. Figure 4 reports generalization to four withheld triples and describes hidden units that encode generation or branch. No withheld mirror examples are implied.

## Attention

Ashish Vaswani et al., “Attention Is All You Need,” *Advances in Neural Information Processing Systems* 30 (2017). [arXiv record](https://arxiv.org/abs/1706.03762) and [primary v5 PDF](https://arxiv.org/pdf/1706.03762v5).

- Figure 1 and Section 3.1 (pp. 3–4) give the encoder-decoder architecture. Sections 3.2.1–3.2.3, Figure 2 and Equation 1 (pp. 4–5) give scaled dot-product attention, head projections and masking. Section 3.5 (p. 6) adds positional encodings. The guide uses a simplified German translation and invented attention scores.
- Figure 3 (p. 13) includes “making ... more difficult,” with several heads attending to the distant dependency. The opening graphic redraws the educational idea with fewer words and illustrative weights.
- Table 1 (p. 6) lists full self-attention complexity as O(n²d) per layer. Table 2 (p. 8) reports 26.36 BLEU for the ConvS2S ensemble, 27.3 for the base Transformer and 28.4 for the big Transformer in WMT 2014 English-to-German. Only this language pair appears in the guide.

## Support-vector networks

Corinna Cortes and Vladimir Vapnik, “Support-Vector Networks,” *Machine Learning* 20 (1995), 273–297. [Primary Springer PDF](https://link.springer.com/content/pdf/10.1007/BF00994018.pdf).

- Figure 2 (p. 275) distinguishes support vectors on the two edges of a maximal margin. Section 2.1 gives the geometry of the optimal hyperplane. The guide’s grain groups constrain an illustrative boundary to stay vertical.
- Section 3, Equations 22–24 (pp. 280–281), allows positive slack for examples that miss their margin and introduces C. The article gives the linear slack penalty specialization with F the identity.
- Sections 5.1–5.2 (pp. 283–285) formulate kernels as dot products in feature space and give polynomial and radial-basis examples. Figure 5 (p. 286) shows second-degree polynomial boundaries. The grain circle is an original feature-map example, with squared distance calculated from a chosen center.
- Section 6.2.1 and Table 2 (pp. 287–288) report test error by polynomial degree on the USPS digit dataset. It contains 7,300 training and 2,000 test images at 16 × 16 pixels. The paper trains one separator per digit and uses the maximum score. Compared values are 12.0%, 4.7% and 4.2% for degrees one, two and six. Preprocessing included centering, de-slanting and smoothing.

## Random forests

Leo Breiman, “Random Forests,” *Machine Learning* 45 (2001), 5–32. [Author-hosted primary manuscript](https://www.stat.berkeley.edu/~breiman/randomforest2001.pdf).

- Definition 1.1 and Section 2 use independent randomization across trees and vote margins. Theorem 2.3 bounds generalization error via strength and correlation. The guide uses toy trees and votes for sorting apples.
- Section 3.1 explains out-of-bag estimates and Section 4 describes random input selection. Each tree grows on its bootstrap draw and a new random feature subset is offered at each split. An observation misses each sampling draw with probability 1 − 1/n, giving the familiar limit e⁻¹ across n draws.
- Table 2 (manuscript p. 10) reports Forest-RI selected test errors of 3.4% for vowel and 15.9% for sonar. AdaBoost reports 4.1% and 15.6%. Section 4 details the 100 repetitions with 10% held-out test data, 100 trees per forest and 50 per AdaBoost run. The forest setting was selected using out-of-bag error.
- Section 6 and Figure 1 (manuscript p. 14 and end figures) detail the sonar strength and correlation experiment across randomized feature subset sizes. The paper says strength is approximately constant beyond about four inputs while correlation continues increasing.

## XGBoost

Tianqi Chen and Carlos Guestrin, “XGBoost: A Scalable Tree Boosting System,” *Proceedings of KDD* (2016), 785–794. [arXiv record](https://arxiv.org/abs/1603.02754) and [primary PDF](https://arxiv.org/pdf/1603.02754).

- Section 2 and Figure 1 (PDF p. 2) show summing scores from successive trees. Equations 2 and 4–7 (pp. 2–3) give the leaf and complexity penalties, optimal leaf score and split gain. In the guide’s two-order example, half squared error gives G = −10 and H = 2.
- Section 3.4, Figure 4 and Algorithm 3 (PDF pp. 4–5) give a learned default branch for missing values and the sparse scan. The guide’s original example uses observed left G,H = −10,2, observed right = 6,2, and missing = −4,1. With λ = 1 and γ = 0, Equation 7 gives gains 25.17 for left and 11.83 for right when rounded to two decimals.
- Sections 3.2 and 4.1 (PDF pp. 3–5) describe approximate split proposals and pre-sorted column blocks. Table 3 (PDF p. 8) compares exact greedy methods with 500 trees on Higgs-1M in the paper’s single-machine setting. XGBoost reports 0.6841 seconds per tree and 0.8304 test AUC. Scikit-learn reports 28.51 seconds per tree and 0.8302 test AUC. These values describe the paper’s older implementations on that configuration.
