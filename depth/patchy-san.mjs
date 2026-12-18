export default [
{
  heading: "Turn a spatial filter into a graph filter",
  ref: "§1, §4.4 · Figures 1–2",
  page: 1,
  text: "Picture a stack of local readings on the technician’s desk. The number of cards in the stack is w. Each card has room for k devices. Three cards of four devices apiece always produce twelve device slots. The same switch might occupy a slot on several cards if their patches overlap.\nA pixel-centered square has a fixed number of positions ordered by coordinate offsets. The cable graph lacks those coordinates and its devices can have very different numbers of links. The PATCHY-SAN procedure creates a sequence of fields with fixed width w and k nodes per field, then lets a regular one-dimensional convolution process the ordered elements.\nFigure 1 illustrates the analogy. Theorem 3 proves a qualified connection for image grids. With a (2m−1)² field size, the structural ordering rule called 1-WL, matching stride and no padding, PATCHY-SAN matches the first image convolutional layer up to a fixed permutation of field positions. This grid result explains why position consistency matters.",
  after:"Take m = 2 in the grid result. The side length is 2 × 2 − 1 = 3, giving nine positions. One system might store the center first while another reads from the top left across the rows. If the rearrangement stays fixed, the weights can be rearranged once to match.\nTry the opposite experiment mentally. If the slot containing the top-left pixel changed every time the window moved, the weight for that pixel would have to move too. Reusing one fixed filter would lose the spatial pattern. A consistent ordering supplies exactly what this translation of the grid calculation needs."
},
{
  heading: "Selecting centers is a separate decision from ordering neighbors",
  ref: "§4.1–4.3 · Algorithms 1–4 · Figures 2–3",
  page: 4,
  text: "The graph is ranked once for selecting centers. Algorithm 1 samples the sequence at stride s until w fields have been produced. Then Algorithm 2 expands a selected center’s neighborhood with a breadth-first search, adding a whole distance band at a time. This is why the candidate list can exceed k. Neighbor selection trims it in Algorithm 4 after imposing distance and label ranking.\nThe selected nodes induce a subgraph that retains original links between them. If there are too few nodes, the procedure adds disconnected dummy nodes. Link features have one slot for each ordered pair of positions.\nA **tensor** here is a table with several indexing directions. The node tensor has shape w × k × aᵥ and the edge tensor is w × k × k × aₑ, where aᵥ and aₑ are numbers of feature channels.",
  after:"Think of a **channel** as one measurement per item. Suppose each of three fields stores four devices, each with a temperature and a voltage. The node table has 3 × 4 × 2 = 24 entries. A single measurement for each possible ordered pair of devices needs 3 × 4 × 4 = 48 entries in the link table.\nWhy reserve space for pairs with no cable? Keeping the cell for row A and column C at the same location lets the network see whether that particular cable is present. Removing empty cells would shift later entries and break the agreement between positions across fields."
},
{
  heading: "Why use a labeling heuristic and canonicalization?",
  ref: "§4.3 · Theorems 1–2 · Figure 3",
  page: 5,
  text: "Try renumbering the devices. A useful ordering keeps the root in the first slot even when the installer calls it device four. If two devices have the same distance from the root, examine their surrounding connections. A device with another branch beyond it can play a different role from one where the cable ends.\nThe paper defines the normalization objective as aligning structurally similar patches so distances between ordered adjacency matrices are close to distances between the graphs. The authors prove that finding an optimal rule is **NP-hard**. There is no known general algorithm that solves this optimization exactly with a running time bounded by a polynomial in the input size.\nTwo patches are **isomorphic** if renaming their devices can make every connection and feature match. A canonical form gives those equivalent patches the same representation. Even a tiny physical change to a patch can break that equivalence and allow the canonical order to change substantially.\nA **labeling** gives nodes structural descriptions. One example, Weisfeiler–Lehman refinement, repeatedly updates a node’s label from its old label and the labels around it. PATCHY-SAN uses a labeling to rank nodes at the same distance.\nAfter cropping the field, the algorithm recomputes the ranking. A program called NAUTY finds a canonical ordering while respecting that ranking.\nThe paper proposes comparing candidate labelings using sampled graph pairs under an assumption that the chosen matrix distance upper-bounds graph distance.",
  after:"Read the **adjacency matrix** by choosing a device on the left and another at the top. At size four, the cell for A and C contains 1. The cell for B and C contains 0. Increase the size to five and both the new row and the new column stay empty.\nA consistent name for every exact wiring pattern would solve the renumbering problem. A tougher requirement is to keep almost-matching diagrams aligned after changing a single wire. That wire can change the ordering of many nodes. The complexity result concerns finding the best alignment rule across graphs. It helps explain the use of a practical ranking shortcut."
},
{
  heading: "What makes field construction fast or slow?",
  ref: "§5–6.1 · Figure 4",
  page: 6,
  text: "Fields can be computed separately after choosing centers. Much of the work is local when the field size k is small. Worst-case canonicalization can be exponential in k, so throughput is an empirical question as well as a complexity result.\nFigure 4 measures receptive fields per second on seven graph families including a torus, a random graph, a power grid and the Enron email graph. The torus has orderly neighborhoods and the plotted rates drop as k grows across the graph families. The clock here measures field preparation. Training a network on those fields takes additional time.",
  after:"Pick the torus, a grid with opposite borders joined, and compare fields of five and ten nodes. The displayed rate falls from roughly 4,300 fields per second to 2,300. At those rates, preparing 23,000 fields would take about five seconds in the first case and ten in the second. Treat these as estimates read from the plot.\nThe node count doubled. Meanwhile the number of possible link slots rose from 5 × 5 = 25 to 10 × 10 = 100. A field can get expensive before the entire graph gets large. Neighborhood shape also matters. A hub with thousands of immediate neighbors can produce a large set of candidates even if the final patch keeps only ten."
},
{
  heading: "What do the learned field patterns show?",
  ref: "§6.2–6.3 · Figure 5 · Tables 1–2",
  page: 7,
  text: "First look for a recognizable shape in the table of links. A central node connected to many leaves puts a band of ones across its row and down its column on an undirected graph. The leaves have few other links. If that center usually occupies the same slot, a learning algorithm can discover the recurring band across examples.\nFigure 5 is a qualitative experiment with restricted Boltzmann machines trained on ordered adjacency fields of size nine. The authors show weight patterns and sample graphs that exemplify them. A torus gives grid-like neighborhoods, while a preferential-attachment graph can contain star-like fields. The example suggests that normalization makes structurally related patches line up. It is separate from supervised classification accuracy.\nFor classification, the authors report ten-fold comparisons using a common small CNN architecture, 1-WL labeling and field sizes of five or ten. They also evaluate logistic regression on the extracted fields and kernels working from graphs. Table 1 records means, spread and timings, which depend on the split, implementation and hardware.",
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
  after: "The supervised results compare complete graph classifiers. The paper does not establish that a single field width or normalization will lead on every graph family.\nThe restricted Boltzmann machine learns which patterns of cells tend to occur together without needing a class label for each graph. The later classifier uses labeled graphs. An attractive pattern in the first experiment can be common to several classes and therefore offer little help in the second.\nFor NCI1, adding edge attributes improves the ten-slot model by 78.59 − 76.34 = 2.25 percentage points. The graph kernel still wins by 1.63 points. Its reported run takes 375 seconds compared with 76 seconds for the field model. A team making this choice would need to compare both accuracy and time on its own graphs."
}
];
