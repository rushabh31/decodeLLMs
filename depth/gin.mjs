export default [
{
  heading: "Why graph identity becomes a comparison of bags",
  ref: "§2–3 · Figure 1 · Lemma 2",
  page: 3,
  text: "Node order is arbitrary. A graph classifier should give the same output after permuting vertex identifiers without changing edges or features. One way is to build node features with an order-invariant neighbor summary and then pool the node features with another order-invariant operation.\nFigure 1 links that computation to rooted subtrees. At each round, the root records a summary of its own prior state and the previous states of adjacent nodes. The tree is an unfolding of repeated walks through the graph, so the same original node may appear in several branches. An ordinary local update does not contain every fact about the full graph."
},
{
  heading: "What the one-dimensional WL comparison proves",
  ref: "§4 · Lemma 2 · Theorem 3 · Appendices A–C",
  page: 4,
  text: "Suppose two graphs have identical refinement colors at corresponding stages in the sense of the color histograms. If the neural model starts from the same features and each round depends only on a center feature and a bag of neighbor features, the same WL color implies the same neural representation at that round. An order-invariant readout cannot then split those matched bags of representations. This gives an upper bound.\nThe converse needs assumptions. With enough rounds and injective neighbor aggregation, center-and-bag combination and graph readout, an aggregation model can distinguish the graphs that 1-WL distinguishes. The theorem concerns existence and expressiveness. It does not guarantee learned weights, finite training, or differentiation of all nonisomorphic graphs."
},
{
  heading: "Construct a count-preserving sum",
  ref: "§4.1 · Lemma 5 and Corollary 6 · Appendix D",
  page: 5,
  text: "The proof can encode each feature category as a distinct place in a positional number system. Pick a base larger than the maximum count, so a repeated feature cannot carry into the next category. For example, with at most three items and base 4, use f(A) = 1/4 and f(B) = 1/16. Two A plus one B give 9/16. One A plus two B give 6/16. Their distinct counts survive addition.\nDistinguishing the center from its neighbor bag also matters. An unweighted sum would look identical on an A center with a B neighbor and a B center with an A neighbor. Corollary 6 gives an injective construction for infinitely many ε values including irrational ones, under its assumptions. Practical GIN-0 uses a fixed zero and GIN-ε learns the term. Those are empirical variants, not a claim that every epsilon and every learned representation achieves the theorem."
},
{
  heading: "Choose what information the summary retains",
  ref: "§5.1–5.4 · Figures 2–3 · Appendices F–H",
  page: 6,
  text: "For suitable encodings, sum can preserve distinct bags, mean can represent normalized feature distributions, and coordinatewise max can preserve the set of distinct feature values. Repeating the whole bag changes counts while preserving the distribution. Changing counts of some feature types changes that distribution while preserving which types appeared.\nThis is why the two kinds of examples in Figure 3 are useful. Mean can miss proportional duplication. Max can miss count changes even when proportions shift. A mean can still be appropriate when proportional composition matters more than total size. A maximum can capture whether a particular cue occurred at least once."
},
{
  heading: "Read training curves beside test scores",
  ref: "§4.2, §7–7.1 · Figure 4 · Table 1",
  page: 9,
  text: "GIN collects readouts from several layers so the final prediction can reflect both short-range and broader structure. The paper’s experiments use a common graph readout across variants, with sums for bioinformatics graphs and means for social graphs due to test performance. This experimental choice differs from requiring an injective readout for the formal guarantee.\nFigure 4 shows training accuracy. Sum–MLP variants fit many training sets better than the selected mean and max variants. The paper also reports ten-fold accuracies and variation for graph labeling. It selects an epoch from aggregate cross-validation accuracy. The resulting comparisons describe these models and datasets, not an independent guarantee that maximum expressiveness always generalizes best.",
  table: [
[
"Table 1 model",
"REDDIT-BINARY",
"MUTAG",
"NCI1"
],
[
"GIN-0",
"92.4 ± 2.5%",
"89.4 ± 5.6%",
"82.7 ± 1.7%"
],
[
"Mean–MLP",
"50.0 ± 0.0%",
"83.5 ± 6.3%",
"80.9 ± 1.8%"
],
[
"WL subtree kernel",
"81.0 ± 3.1%",
"90.4 ± 5.7%",
"86.0 ± 1.8%"
]
]
}
];
