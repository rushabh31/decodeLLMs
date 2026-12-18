export default [
{
  heading: "Turn a spatial filter into a graph filter",
  ref: "§1, §4.4 · Figures 1–2",
  page: 1,
  text: "A pixel-centered square has a fixed number of positions ordered by coordinate offsets. Graphs lack such coordinates and can have irregular degrees. The PATCHY-SAN pipeline creates a sequence of fields with fixed width w and k nodes per field, then lets a regular one-dimensional convolution process the ordered elements.\nFigure 1 illustrates the analogy. Theorem 3 proves a qualified connection for image grids. With a (2m−1)² field size, 1-WL normalization, matching stride and no padding, PATCHY-SAN matches the first image convolutional layer up to a fixed permutation of field positions. This grid result explains why position consistency matters."
},
{
  heading: "Selecting centers is a separate decision from ordering neighbors",
  ref: "§4.1–4.3 · Algorithms 1–4 · Figures 2–3",
  page: 4,
  text: "The graph is ranked once for selecting centers. Algorithm 1 samples the sequence at stride s until w fields have been produced. Then Algorithm 2 expands a selected center’s neighborhood with a breadth-first search, adding a whole distance band at a time. This is why the candidate list can exceed k. Neighbor selection trims it in Algorithm 4 after imposing distance and label ranking.\nThe selected nodes induce a subgraph that retains original links between them. If there are too few nodes, the procedure adds disconnected dummy nodes. Link features have one slot for each ordered pair of positions. The node tensor has shape w × k × aᵥ and the edge tensor is w × k × k × aₑ, where aᵥ and aₑ are numbers of feature channels."
},
{
  heading: "Why use a labeling heuristic and canonicalization?",
  ref: "§4.3 · Theorems 1–2 · Figure 3",
  page: 5,
  text: "The paper defines the normalization objective as aligning structurally similar patches so distances between ordered adjacency matrices are close to distances between the graphs. It proves that optimal graph normalization is NP-hard. A canonical form can make two isomorphic patches look the same. It does not guarantee similar ordering for nonisomorphic patches that are close under a graph-distance measure.\nPATCHY-SAN uses a graph labeling such as Weisfeiler–Lehman to rank roles under the distance constraint. It recomputes the ranking after cropping and invokes NAUTY for canonicalization subject to the prior colors. The paper proposes comparing candidate labelings using sampled graph pairs under an assumption that the chosen matrix distance upper-bounds graph distance."
},
{
  heading: "What makes field construction fast or slow?",
  ref: "§5–6.1 · Figure 4",
  page: 6,
  text: "Fields can be computed separately after choosing centers. Much of the work is local when the field size k is small. Worst-case canonicalization can be exponential in k, so throughput is an empirical question as well as a complexity result.\nFigure 4 measures receptive fields per second on seven graph families including a torus, a random graph, a power grid and the Enron email graph. The torus has orderly neighborhoods and the plotted rates drop as k grows across the graph families. The comparison measures field preparation, not end-to-end training throughput in a new deployment."
},
{
  heading: "What do the learned field patterns show?",
  ref: "§6.2–6.3 · Figure 5 · Tables 1–2",
  page: 7,
  text: "Figure 5 is a qualitative experiment with restricted Boltzmann machines trained on ordered adjacency fields of size nine. The authors show weight patterns and sample graphs that exemplify them. A torus gives grid-like neighborhoods, while a preferential-attachment graph can contain star-like fields. The example suggests that normalization makes structurally related patches line up. It is separate from supervised classification accuracy.\nFor classification, the authors report ten-fold comparisons using a common small CNN architecture, 1-WL labeling and field sizes of five or ten. They also evaluate logistic regression on the extracted fields and kernels working from graphs. Table 1 records means, spread and timings, which depend on the split, implementation and hardware.",
  table: [
[
"Table 1 method",
"MUTAG accuracy",
"NCI1 accuracy",
"NCI1 reported time"
],
[
"WL kernel",
"80.72 ± 3.00%",
"80.22 ± 0.51%",
"375 s"
],
[
"PSCN k = 10",
"88.95 ± 4.37%",
"76.34 ± 1.68%",
"76 s"
],
[
"PSCN k = 10 with edge attributes",
"92.63 ± 4.21%",
"78.59 ± 1.89%",
"76 s"
]
],
  after: "The supervised results compare complete graph classifiers. The paper does not establish that a single field width or normalization will lead on every graph family."
}
];
