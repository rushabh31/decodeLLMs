# Histograms of Oriented Gradients for Human Detection

Navneet Dalal and Bill Triggs, CVPR 2005. Eight-page author-hosted copy. The paper's upstream entry is IEEE document 1467360. The guide links the immutable conference copy hosted by the authors' research group. [Primary PDF](https://lear.inrialpes.fr/people/triggs/pubs/Dalal-cvpr05.pdf) · [IEEE record](https://ieeexplore.ieee.org/document/1467360)

The full PDF was extracted and inspected by sheet. All diagram artwork is original. Numeric claims are tied to the marked study. In the introductory example, local contrast, angle, scores and positions are constructed.

| Figure and PDF sheet | What was checked |
| --- | --- |
| 1 · 2 | Gradient computation and weighted votes, overlapping local normalization, descriptor assembly, and linear classifier on scanned windows. |
| 2 · 3 | Upright but varied people in INRIA, including occlusions, different backgrounds and lighting. |
| 3 · 4 | MIT and INRIA DET plots. The introductory comparison follows the qualitative separation and does not digitize curve points. The reused historic MIT baselines have uncertain split and negatives. |
| 4 · 5 | Panels a–f test derivative scale, orientations, normalization, overlap, margin and classifier. The derivative comparison is 89% versus 80% recall at 10⁻⁴ FPPW, equivalent to 11% versus 20% miss. The caption summarizes approximate changes and the body distinguishes settings, especially the margin experiment. |
| 5 · 5 | Half-block stride sweep over cell width and block size. Lowest reported miss is 10.4% at 10⁻⁴ FPPW for 3 × 3 cells of 6 pixels per side. This is distinct from the default 2 × 2 configuration. |
| 6 · 8 | Average gradients, positive and negative weights, test image, descriptor and weighted descriptor. Outer head/shoulder/feet contours often register positively, and interior vertical gradients can count against the classifier. |

In §6 the default detector uses a 64 × 128 window, an 8-pixel cell stride, 8 × 8 pixel cells, 2 × 2 cell blocks and nine unsigned bins. The figure count is six. The descriptor length of 3,780 follows by multiplying 7 × 15 block positions by 36 entries per block. The reported detection results focus on mostly visible upright people. The paper discusses, but does not test here, a future articulated-parts alternative.
