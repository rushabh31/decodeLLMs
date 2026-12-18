# Vision and deep learning research notes

The paper years follow the repository’s curated list. Page numbers below are PDF pages, starting at 1. I retrieved and read the primary arXiv PDFs with `curl -LsSf` and `pdftotext -layout`. decodeLLMs's diagrams and teaching examples are original illustrations.

## ResNet

Kaiming He, Xiangyu Zhang, Shaoqing Ren, and Jian Sun. *Deep Residual Learning for Image Recognition*, 2015 preprint, CVPR 2016. [Primary paper](https://arxiv.org/abs/1512.03385) · [PDF, v1](https://arxiv.org/pdf/1512.03385v1)

- Figure 2 on p. 2 shows the two weighted layers and the identity shortcut joining at an elementwise sum. The original block uses an activation after the sum. The wheel maps and the scalar examples isolate the addition.
- Sections 3.1–3.2 and Equations 1–2 on p. 3 define the learned residual and show how a projection can match shapes. Table 2's first shortcut experiment used zero padding to handle increasing dimensions, so it required no extra learned parameters.
- Table 2 and Figure 4 on p. 5 compare plain and residual networks at 18 and 34 layers. Top-1 ImageNet validation errors under 10-crop testing were 27.94% and 28.54% for plain networks, and 27.88% and 25.03% for ResNets. The deeper plain network also had higher training error. Figure 4's validation trajectories use center crops and should be interpreted separately from Table 2’s 10-crop numbers.

## Generative adversarial nets

Ian J. Goodfellow, Jean Pouget-Abadie, Mehdi Mirza, Bing Xu, David Warde-Farley, Sherjil Ozair, Aaron Courville, and Yoshua Bengio. *Generative Adversarial Nets*, NeurIPS 2014. [Primary paper](https://arxiv.org/abs/1406.2661) · [PDF, v1](https://arxiv.org/pdf/1406.2661v1)

- Section 3, pp. 2–4, Equation 1, Figure 1, and Algorithm 1 show the separate generator and discriminator, alternating updates, and the generator's optional early-training objective with stronger gradients.
- Section 4.1, pp. 4–5, gives the optimal discriminator under balanced sampling in Equation 2, and Theorem 1 gives the ideal equilibrium when generator and data distributions match. The digit-stack slider is a discrete illustration with equal prior rates and digit identity as the only clue.
- Section 5 and Table 1 on p. 6 give the GAN's MNIST Parzen estimate of 225 ± 2. Each sample is surrounded by a smooth density bump and the authors explicitly warn that the estimator has high variance and performs poorly in high dimensions. Figure 2 on p. 6 shows random samples with a nearest training image in the rightmost column, and Figure 3 on p. 7 shows digit interpolations through seed space.

## BERT

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. *BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding*, 2018 preprint, NAACL 2019. [Primary paper](https://arxiv.org/abs/1810.04805) · [PDF, v2](https://arxiv.org/pdf/1810.04805v2)

- Figure 1 on p. 3 shows the shared architecture for pre-training and fine-tuning. Section 3.1 on p. 4 gives the 15% token selection rate and the 80% mask, 10% random, 10% unchanged treatment of selected tokens. It also describes next sentence prediction, with the positive class followed by the actual next sentence and the negative class followed by a randomly sampled one. Appendix A.1 on p. 12 gives more detail.
- Figure 2 on p. 5 shows the sum of token, segment and position embeddings. Section 3.2 on p. 5 and Figure 4 on p. 15 show the task-specific outputs with shared learned weights.
- Section 4.2 and Table 2 on p. 7 show extractive SQuAD 1.1 answer spans and report development-set F1 of 90.9 for BERT-Large (single), 88.5 for BERT-Base (single), and 85.6 for BiDAF+ELMo (single). Single BERT-Large development exact match is 84.1. The toy “Mira” sentences and attention arrows illustrate available context and span output.

## YOLO

Joseph Redmon, Santosh Divvala, Ross Girshick, and Ali Farhadi. *You Only Look Once: Unified, Real-Time Object Detection*, CVPR 2016. [Primary paper](https://arxiv.org/abs/1506.02640) · [PDF, v5](https://arxiv.org/pdf/1506.02640v5)

- Figure 1 on p. 1 shows one network execution followed by non-maximum suppression. Section 2 and Figure 2 on p. 2 give cell responsibility by object center, shared cell class probabilities, box confidence target, and the 7 × 7 grid with two boxes per cell for VOC.
- Sections 2.3–2.4 on pp. 3–4 discuss duplicate removal, nearby small objects, and localization errors. The bicycle and overlap diagrams use original geometry. With two identical-height boxes of width 140 and horizontal displacement v, the exact IoU is (140 − v) / (140 + v) over the range plotted.
- Table 1 on p. 6 reports results on VOC 2007. YOLO reaches 63.4 mAP and 45 FPS, Fast YOLO reaches 52.7 and 155 FPS, and Faster R-CNN VGG-16 reaches 73.2 and 7 FPS. Figure 4, also p. 6, compares the distribution of errors in the top N detections between YOLO and Fast R-CNN, with more localization errors and fewer background errors for YOLO.

## NeRF

Ben Mildenhall, Pratul P. Srinivasan, Matthew Tancik, Jonathan T. Barron, Ravi Ramamoorthi, and Ren Ng. *NeRF: Representing Scenes as Neural Radiance Fields for View Synthesis*, ECCV 2020. [Primary paper](https://arxiv.org/abs/2003.08934) · [PDF, v2](https://arxiv.org/pdf/2003.08934v2)

- Figure 2 and Section 3 on p. 5 show field queries and image supervision. Density depends on location, while color also depends on viewing direction. Figure 3 on p. 6 visualizes this behavior for the ship scene, and Figure 4 on p. 7 shows the benefit of view dependence for reflections.
- Section 4 and Equation 3 on p. 6 give rendering with transmittance times sample opacity. The mug scene and toy two-sample weights are explanatory graphics. Its rear sample has fixed opacity 0.75 and the remaining fraction contributes the background color.
- Section 6.1 on p. 9 gives the 100 input views and 200 held-out views per realistic synthetic scene. Table 1 on p. 10 reports mean PSNR of 31.01 for NeRF, 24.88 for LLFF, and 22.26 for SRN across the eight realistic synthetic scenes. The real forward-facing LPIPS favors LLFF at 0.212 versus 0.250. Section 6.3 on p. 13 notes that all methods fitting an individual scene took at least 12 hours per scene.

## Vision Transformer

Alexey Dosovitskiy, Lucas Beyer, Alexander Kolesnikov, Dirk Weissenborn, Xiaohua Zhai, Thomas Unterthiner, Mostafa Dehghani, Matthias Minderer, Georg Heigold, Sylvain Gelly, Jakob Uszkoreit, and Neil Houlsby. *An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale*, 2020 preprint, ICLR 2021. [Primary paper](https://arxiv.org/abs/2010.11929) · [PDF, v2](https://arxiv.org/pdf/2010.11929v2)

- Figure 1 and Section 3.1 on p. 3 show flattening of image patches, learned linear projection, a learned position embedding for every index, and a prepended classification token whose final state supplies the image representation. Figure 6 on p. 8 and the accompanying discussion analyze attention span across layers. The bird’s attention weights are illustrative, with the selected patch's self-attention omitted from the drawing.
- Table 2 on p. 6 gives mean ImageNet top-1 accuracy over three fine-tuning runs. ViT-L/16 reaches 87.76% pre-trained on JFT-300M and 85.30% pre-trained on ImageNet-21k, while BiT-L reaches 87.54% pre-trained on JFT-300M. Figure 3 on p. 7 and Section 4.3 show weaker results for large ViT models with ImageNet-only pre-training, and stronger gains as the pre-training dataset increases.
