# Learning Convolutional Neural Networks for Graphs
Mathias Niepert, Mohamed Ahmed and Konstantin Kutzkov, ICML 2016. [Pinned arXiv v4](https://arxiv.org/pdf/1605.05273v4), ten sheets. The title includes Neural Networks in the original PDF.
- Figure 1 p. 1 compares a grid receptive field with a rooted graph field, and Figure 2 p. 2 gives the architecture. Figures 1–2 are shown as original process schematics.
- Algorithms 1–4 in §4, pp. 4–5, cover center selection, breadth-first expansion, fixed-size cropping or padding, labeling and canonicalization. Figure 3 p. 5 shows node and edge receptive fields. Theorems 1–3 explain normalization complexity and the grid correspondence.
- Figure 4 p. 6 reports receptive fields per second. Selected graphic readings are approximate. Figure 5 p. 7 shows learned restricted Boltzmann machine weights alongside sampled graph motifs. The guide visualizes illustrative motifs and explicitly does not reproduce weights or samples.
- Table 1 p. 8 reports benchmark accuracy and timings. For MUTAG, the WL baseline is 80.72% and PATCHY-SAN k = 10 with edges is 92.63%. For NCI1 the same comparison is 80.22% versus 78.59%. Table 2 gives social-graph results.
- The cable diagram and filter are invented. The example [1,1,0] dotted with [2,1,−1] is 3.
