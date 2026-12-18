export default [
{
  heading: "Why graph identity becomes a comparison of bags",
  ref: "§2–3 · Figure 1 · Lemma 2",
  page: 3,
  text: "Suppose a colleague redraws your circuit with different device numbers. Can you pair every dot on one drawing with exactly one dot on the other while preserving device types and every cable? If so, the graphs are **isomorphic**. Any wiring question whose answer depends only on those types and connections should give the same answer for both drawings.\nNode order is arbitrary. A graph classifier should give the same output after permuting vertex identifiers without changing edges or features. One way is to build node features with an order-invariant neighbor summary and then pool the node features with another order-invariant operation.\nFigure 1 links that computation to rooted subtrees. At each round, the root records a summary of its own prior state and the previous states of adjacent nodes. The tree is an unfolding of repeated walks through the graph, so the same original node may appear in several branches. An ordinary local update does not contain every fact about the full graph.",
  after:"Follow the two branches starting at H in the depth control. A can receive from H and C. B can receive from H and D. In the next round, both A and B send their summaries to H. Read from the bottom of the drawing upward to see what H can collect.\nThe repeated H marks two routes through which the original hub influences its own later description. Counting all the circles in this unfolded picture as separate physical devices would overstate the size of the installation. The unfolding records computations, and different computations can reuse a device."
},
{
  heading: "What the one-dimensional WL comparison proves",
  ref: "§4 · Lemma 2 · Theorem 3 · Appendices A–C",
  page: 4,
  text: "In the **1-WL test**, a color is shorthand for a description. Give matching initial features matching colors across both graphs. Then replace each distinct combination of old color and neighbor color bag with a fresh color, using the same dictionary for both drawings. Count how often each color occurs. That list of counts is a histogram.\nSuppose the two graphs have matching color counts at every round. If the neural model starts from the same features and each round depends only on a center feature and a bag of neighbor features, the same WL color implies the same neural representation at that round.\nAn order-invariant readout will then receive exactly the same collection of descriptions from each graph. It cannot give them different answers. This limit on what a model can distinguish is called an **upper bound**.\nCan a model reach that limit? The converse needs assumptions. With enough rounds and injective neighbor aggregation, center-and-bag combination and graph readout, an aggregation model can distinguish the graphs that 1-WL distinguishes.\nHere **expressiveness** means the ability to represent differences between graphs. The theorem says such a model exists. Whether a particular training run will discover the necessary weights is a separate question, and even 1-WL can miss some differences.",
  after:"The six-cycle and triangles show the first limit. Even a perfect dictionary has only one description to record per round. Now look at the copies control for a second way to fail.\nSuppose the local encoder has successfully preserved A and B. Pooling all the nodes by a mean still turns [2, 1] divided by 3 and [4, 2] divided by 6 into the same pair of proportions.\nThe operation that turns the collection of node descriptions into one graph description is the **readout**. Losing the count there can undo the benefit of keeping it inside every update."
},
{
  heading: "Construct a count-preserving sum",
  ref: "§4.1 · Lemma 5 and Corollary 6 · Appendix D",
  page: 5,
  text: "The proof can encode each feature category as a distinct place in a positional number system. Pick a base larger than the maximum count, so a repeated feature cannot carry into the next category.\nFor example, with at most three items and base 4, use f(A) = 1/4 and f(B) = 1/16. Two A plus one B give 9/16. One A plus two B give 6/16. Their distinct counts survive addition.\nDistinguishing the center from its neighbor bag also matters. An unweighted sum would look identical on an A center with a B neighbor and a B center with an A neighbor.\nCorollary 6 gives an injective construction for infinitely many ε values including irrational ones, under its assumptions. Practical GIN-0 uses a fixed zero and GIN-ε learns the term. The formal result leaves open whether the learned features and chosen multiplier preserve every distinction in practice.",
  after:"Try decoding the result without looking at the colored dots. Multiply 9/16 by 16 to obtain 9. Divide by 4 and keep the remainder. Two complete groups of four tell you there were two A devices. The remainder of one tells you there was one B.\nNow allow four B devices into a bag. They contribute 4/16, exactly the code for a single A. The limit of three items ruled out this carry. For a larger known limit, choose a larger base. This construction explains the word “bounded” in the theorem and why a raw sum of arbitrary measurements has no such protection."
},
{
  heading: "Choose what information the summary retains",
  ref: "§5.1–5.4 · Figures 2–3 · Appendices F–H",
  page: 6,
  text: "For suitable encodings, sum can preserve distinct bags, mean can represent normalized feature distributions, and coordinatewise max can preserve the set of distinct feature values. Repeating the whole bag changes counts while preserving the distribution. Changing counts of some feature types changes that distribution while preserving which types appeared.\nThis is why the two kinds of examples in Figure 3 are useful. Mean can miss proportional duplication. Max can miss count changes even when proportions shift. A mean can still be appropriate when proportional composition matters more than total size. A maximum can capture whether a particular cue occurred at least once.",
  after:"Suppose there are four A devices and two B devices. Their one-hot sum is [4, 2]. Their mean is [4/6, 2/6], which reduces to [2/3, 1/3]. Taking the largest value in each slot gives [1, 1]. Each summary would be enough to answer a different maintenance question.\nFor six devices, the sum tells us how many spare connectors to order for each type. The mean tells us what fraction of devices would need an A-specific update. The maximum tells us whether to pack both kinds of installation tools. Look for the first pair of graphs in the control where the required answer differs even though the chosen summary stays fixed."
},
{
  heading: "Read training curves beside test scores",
  ref: "§4.2, §7–7.1 · Figure 4 · Table 1",
  page: 9,
  text: "GIN collects readouts from several layers so the final prediction can reflect both short-range and broader structure. The paper’s experiments use a common graph readout across variants, with sums for bioinformatics graphs and means for social graphs due to test performance. This experimental choice differs from requiring an injective readout for the formal guarantee.\nFigure 4 shows training accuracy. Sum–MLP variants fit many training sets better than the selected mean and max variants. The paper also reports ten-fold accuracies and variation for graph labeling. It selects an epoch from aggregate cross-validation accuracy. That choice uses information from the evaluation folds. Testing the chosen training duration on entirely fresh graphs would be a stronger check on generalization.",
  after:"Training accuracy asks how many labels the network can reproduce after seeing the answers. In ten-fold evaluation, the data are divided into ten groups. Each group takes a turn providing graphs kept out of the fitting step. Variation across those groups gives a sense of how much the particular test graphs matter.\nOn NCI1, GIN-0 beats mean–MLP by 82.7 − 80.9 = 1.8 percentage points. The WL subtree kernel, which compares counts of patterns found by refinement, reaches 86.0%. Being able to distinguish the same graph pairs in principle leaves plenty of room for different predictions in a finite training run.\nThere is another distinction hidden in the table. A model can sum the neighbors of each node and later average the resulting node descriptions over an entire social graph. The first operation can still encode how many neighbors each individual had, even when the second discards how often a whole graph was duplicated.",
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
