# Faster R-CNN: Towards Real-Time Object Detection with Region Proposal Networks

Shaoqing Ren, Kaiming He, Ross Girshick, and Jian Sun. Original NeurIPS 2015 work. The reference used here is the 14-sheet expanded arXiv v3, dated January 2016. [Primary paper](https://arxiv.org/abs/1506.01497v3) · [PDF](https://arxiv.org/pdf/1506.01497v3)

| Figure · PDF sheet | Evidence inspected |
| --- | --- |
| 1 · 2 | Compare feature pyramids, filter pyramids, and anchor pyramids. Anchors vary while the feature-network pass and RPN filter size stay fixed. |
| 2 · 3 | Shared final convolutional features feed RPN and the Fast R-CNN head, with RPN proposals passed to the latter. |
| 3 · 4 | The 3 × 3 sliding feature head predicts class agnostic objectness and four offsets per anchor. The right panel illustrates final detections at several shapes and sizes. |
| 4 · 10 | Proposal recall against IoU threshold at 300, 1,000 and 2,000 proposals on VOC 2007 test. The animation uses qualitative trends, not approximated curve values. |
| 5 · 12 | Selected final results on VOC 2007 test. |
| 6 · 13 | Selected final results on COCO test-dev. |

Section 3.1 and Equation 2 define the 256-anchor training sample, positive/negative rules, offset parameterization, and cross-boundary treatment. Section 3.2 distinguishes four-step alternating training, approximate joint training, and a fully differentiable alternative discussed as beyond scope. Tables 2–5 and 8–12 underpin the matched comparison, ablations, timing and data-transfer results. In Table 5, reported times are for a K40 GPU except the CPU-based Selective Search stage. In Table 11 the COCO loss comparison uses the authors' Fast R-CNN implementation and COCO train with evaluation on test-dev. Rectangle positions and scores in the walkthrough are invented. No original detection photos are reproduced.
