export default [
{
  heading: "Turn a spatial filter into a graph filter",
  ref: "§1, §4.4 · Figures 1–2",
  page: 1,
  text: "A convolutional image patch always gives a fixed set of pixel offsets from its center. On a cable graph, one switch can have two links and another five, and there are no obvious top-left and bottom-right offsets. PATCHY-SAN selects w centers and prepares k ordered node slots for each. Three centers with four slots give twelve slots, even if one device occurs in more than one patch. With a consistent order the one-dimensional convolution can learn a pattern across fields instead of receiving an arbitrary arrangement on every example.",
  after:"For an image grid, Theorem 3 uses (2m−1)² nodes, 1-WL labeling, a matching stride and no padding. At m = 2, both approaches use nine positions in a 3 × 3 window, equivalent up to one fixed permutation of the weights."
},
{
  heading: "Selecting centers is a separate decision from ordering neighbors",
  ref: "§4.1–4.3 · Algorithms 1–4 · Figures 2–3",
  page: 4,
  text: "Algorithm 1 ranks the graph’s nodes for center selection. Step along this list in jumps of s to select w fields. A separate breadth-first search in Algorithm 2 grows a selected center’s neighborhood one distance band at a time. Taking a full band can overshoot the requested field size k. Algorithm 4 applies the distance and label ranking to trim the candidate nodes or pads a short field with disconnected dummy nodes.\nThe chosen nodes induce a subgraph using only original links among them. For w fields, k slots, aᵥ node channels and aₑ edge channels, the node tensor has shape w × k × aᵥ. The edge tensor has w × k × k × aₑ. In an invented case with three fields of four devices and two measurements per node, there are 3 × 4 × 2 = 24 node values. A one-channel link value gives 3 × 4 × 4 = 48 edge positions. A zero in the slot for B to C records absence of that cable. Dropping absent positions would shift the remaining values and remove the fixed roles used by the filter.",
  after:"Give every ordered pair a second **channel** for cable length. The edge array doubles to 96 entries. The node array still contains 24."
},
{
  heading: "Why use a labeling heuristic and canonicalization?",
  ref: "§4.3 · Theorems 1–2 · Figure 3",
  page: 5,
  text: "Rename the devices while keeping their cables unchanged. Positions in the final field should describe roles, so the center stays first and further positions come from distance and a structural labeling. Weisfeiler–Lehman refinement updates a label from the node’s current label and the collection of labels around it. After trimming the selected neighbors, the algorithm recomputes ranking and uses NAUTY to find a canonical order respecting it. Isomorphic graphs can then get the same representation under consistent labeling even when initial device IDs differ.\n\nA tougher requirement is to preserve approximate similarity. Changing one cable can break an exact equivalence and reorder numerous positions. The normalization objective seeks a rule under which close graphs have relatively close ordered adjacency matrices. The paper proves finding an optimum is NP-hard. It proposes evaluating candidate labelings on sampled pairs under an assumption about the matrix distance bounding the graph distance.",
  after:"Read the sample adjacency table from a row device to a column device. A–C has a cable and B–C does not. Padding to five nodes makes the fifth row and column empty. Those consistent positions let a weight refer to the same pair roles across examples."
},
{
  heading: "What makes field construction fast or slow?",
  ref: "§5–6.1 · Figure 4",
  page: 6,
  text: "After selecting centers, separate workers can prepare individual fields. Small k makes much of that work local. Still, a hub can send hundreds of candidates into the frontier even when the normalized neighborhood needs only ten. Canonicalization can cost exponential time in k in the worst case. Figure 4 tests throughput on seven graph families including a torus, random graphs, email links and a power grid. Measure these rates as the cost of constructing the graph inputs before fitting the CNN.",
  after:"For the torus, raising the width from five to ten lowers the plotted rate from about 4,300 to 2,300 fields per second. Processing 23,000 fields at those rates takes about five versus ten seconds. The measured points are approximate readings. Doubling width also raises the possible ordered edge slots from 25 to 100."
},
{
  heading: "What do the learned field patterns show?",
  ref: "§6.2–6.3 · Figure 5 · Tables 1–2",
  page: 7,
  text: "An undirected star-shaped patch puts many ones down the center’s column and across its row. If the center aligns across examples, the same set of cells can encode that shape repeatedly. Figure 5 trains a restricted Boltzmann machine on ordered nine-node adjacency fields to reveal recurring patterns, including grid-like torus neighborhoods and stars from a preferential attachment graph. An unsupervised recurring pattern can be common across multiple classes. Its value for separating classes needs labeled tests.\n\nThe supervised ten-fold comparisons use a small CNN, 1-WL and five- or ten-node fields. They compare graph kernels and logistic regression from extracted fields as well. The results summarize each method’s test accuracy and timing on the selected families.",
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
  after: "On NCI1, adding edge attributes raises the ten-slot model from 76.34% to 78.59%. The graph kernel scores 1.63 points higher and runs in 375 seconds compared with 76 seconds. The reported splits and hardware matter to that accuracy and time tradeoff."
}
];
