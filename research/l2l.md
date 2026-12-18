# Learning to learn by gradient descent by gradient descent

Andrychowicz et al., NeurIPS 2016. Verified the [arXiv v2 PDF](https://arxiv.org/pdf/1606.04474v2), 17 sheets. Poppler emitted one recoverable xref warning; the text and figure pages remained readable. The authors train a coordinate-wise optimizer, not a task model’s starting weights.

- Figure 1 (sheet 2) introduces the optimizer and optimizee. Figures 2–3 (4) trace gradients and the coordinate-wise architecture. Section 2, Equations 2–3 define the trajectory objective and truncated approximation.
- Figure 4 (5) compares quadratics and MNIST. Figures 5–6 (6) change MNIST architectures. Figure 7 (7) changes CIFAR datasets/label sets. Figures 8–9 (8) evaluate image styling. Images and performance curves are distinct evidence.
- Figures 10 (11), 11 (13), 12 (14), 13 (15) probe update behavior in Appendix B. Figures 14 (16) and 15 (17) present matrix-memory reads and writes. Unnumbered extra results in the appendix are discussed with the diagnostics.
- The numerical dial and stylized grids are invented. The exact image-channel counts follow the paper's stated resolutions and RGB input. The inner and outer optimizations are distinct.
