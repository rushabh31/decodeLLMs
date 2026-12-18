# How Powerful are Graph Neural Networks?
Keyulu Xu, Weihua Hu, Jure Leskovec and Stefanie Jegelka. [Pinned arXiv v3](https://arxiv.org/pdf/1810.00826v3), 17 sheets. First posted in 2018 and later published at ICLR 2019.
- Figure 1 p. 3 gives the theoretical overview and rooted subtree view. Lemma 2 and Theorem 3 p. 4 bound 1-WL expressiveness and give injectivity conditions. Proofs appear in Appendices A–C, pp. 14–15.
- Lemma 5 and Corollary 6 p. 5 give a sum-based encoding construction and a separate root multiplier under countability and bounded multiset-size assumptions. Equation 4.1 gives the GIN layer. Equation 4.2 gives layered graph readout.
- Figures 2 and 3 p. 6 map sum, mean and max to the information they retain and illustrate graph collisions. Sections 5.1–5.4 and Appendices F–H expand those distinctions.
- Figure 4 p. 9 is training accuracy rather than held-out accuracy. The interactive uses selected approximate late-training readings. Table 1 p. 10 gives ten-fold comparison results. GIN-0 scores 92.4 ± 2.5% on REDDIT-BINARY while mean–MLP scores 50.0 ± 0.0%. On MUTAG, PATCHY-SAN scores 92.6 ± 4.2% while GIN-0 scores 89.4 ± 5.6%.
- The cable hubs, base-four numeric worked example and cycle/triangles comparison are teaching constructions. The cycle/triangles example assumes identical initial node features.
