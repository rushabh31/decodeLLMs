export default [
{
  heading: "Which parts of a circuit survive a redraw?",
  ref: "§2–3 · Figure 1 · Lemma 2",
  page: 3,
  text: "A technician renumbers every device. Can you pair each old device with exactly one new one while preserving every type and cable? If so, the two drawings describe **isomorphic** graphs. A classifier answering a wiring question should give the same answer after this relabeling.\nOne way to ignore numbering is to summarize incoming features as a bag, preserving repeats while ignoring order. Combine that bag with the center’s previous state. A second order-independent operation combines the node descriptions for the whole graph.\nFigure 1 unfolds this local computation into a rooted tree. Each level records one more round of messages. A walk can revisit a node, so the same device can appear on several branches. The tree reveals what reached the root within those rounds.",
  after:"Trace the picture from the bottom up. A reads H and C. B reads H and D. Their summaries both reach H. The two occurrences of H below the root describe different routes by which the same hub influenced its later state. Counting the circles as physical devices would overstate the installation."
},
{
  heading: "What limits the distinctions a local update can learn?",
  ref: "§4 · Lemma 2 · Theorem 3 · Appendices A–C",
  page: 4,
  text: "In the **1-WL test**, give matching initial features matching colors. Use a shared dictionary for both graphs. Each old color together with its bag of neighbor colors receives a new color. After each round count occurrences of every color to form a histogram.\nSuppose both histograms always match. Start the neural network from the same features and allow each update to use only the center and its neighbor bag. Nodes sharing a WL color start alike and receive equivalent inputs each round, so their representations remain alike. An order-independent graph summary then sees identical collections. This is an **upper bound** on which graphs the model can distinguish.\nWith enough rounds, an injective aggregator, an injective combination with the center and an injective graph summary, the model can reach the distinctions 1-WL makes. Injective means different allowed inputs retain different outputs. This result concerns **expressiveness**. Training still has to find suitable weights.",
  after:"The six-cycle and two triangles defeat 1-WL itself. The copies control illustrates a loss that happens later. Even if the local encoder preserves A and B, averaging [2, 1] over three devices or [4, 2] over six gives the same proportions. That final graph summary, the **readout**, has discarded the count."
},
{
  heading: "Construct a count-preserving sum",
  ref: "§4.1 · Lemma 5 and Corollary 6 · Appendix D",
  page: 5,
  text: "Suppose a bag has at most three members and a feature is either A or B. Pick base 4 and give A code 1/4 and B code 1/16. Two As plus one B give 9/16. Multiply by 16 to read the number 9. Dividing by 4 gives quotient 2 and remainder 1, the two original counts. The other bag, one A and two Bs, gives 6/16 and yields quotient 1 and remainder 2. No digit can reach four under the size bound. Let four Bs into the bag and they carry into A’s slot, exposing why the proof needs this assumption.\nA separate issue is identifying the root. An equally weighted sum sends A-with-B-neighbor and B-with-A-neighbor to the same result. Corollary 6 shows that infinitely many ε choices, including irrational ones under the stated assumptions, can distinguish the root and neighbor bag together. GIN-0 fixes ε at zero and GIN-ε learns it. These implementations can still lose distinctions if their learned encodings or chosen multiplier do not meet the theoretical construction.",
  after:"Try redesigning the code for a maximum of four devices. In base five, four Bs contribute 4/25 while a single A contributes 5/25. Raising the base prevents a carry at the new limit. An arbitrary sum of raw measurements has no comparable guarantee."
},
{
  heading: "What should the technician pack?",
  ref: "§5.1–5.4 · Figures 2–3 · Appendices F–H",
  page: 6,
  text: "A site has four A devices and two Bs. Give each its own type slot. Adding the one-hot rows gives [4, 2], enough to order one spare connector per device. Averaging gives [2/3, 1/3], enough to estimate the fraction needing an A-specific update. Taking each slot’s maximum gives [1, 1], enough to pack both kinds of tools.\nDouble the entire installation. Only the sum changes. Now change the mix while retaining both types. The mean moves and the maximum stays still. These are the two ways Figure 3 exposes lost information.",
  after:"With suitable encodings, sums can preserve bags, means their relative composition and maxima which values occur. Pick one maintenance question. Find the first two settings where the required answer changes while the chosen summary stays fixed."
},
{
  heading: "Can a model sum locally and average globally?",
  ref: "§4.2, §7–7.1 · Figure 4 · Table 1",
  page: 9,
  text: "GIN combines readouts from several depths to retain both nearby and more distant structure. A node can sum its neighbors and retain a degree signal even when the graph later averages the node vectors. That last step can lose the difference between one installation and two identical copies.\nThe authors used the same graph readout across variants within a task. They chose sums on bioinformatics graphs and means on social graphs based on performance. A mean needn’t meet the theorem’s injectivity condition. Figure 4 shows how well each model fit known labels. Sum–MLP often fits better than the selected mean and max variants.\nIn ten-fold evaluation each group takes a turn outside the fitting data. The spread reflects variation among folds. Selecting an epoch by aggregate cross-validation accuracy also uses information from those folds. A fresh set of graphs would provide a stronger test of the chosen duration.",
  after:"On NCI1, GIN-0 improves on mean–MLP by 82.7 − 80.9 = 1.8 points. The WL subtree kernel compares counts of refined patterns and reaches 86.0%. Sharing a theoretical ability to distinguish graph pairs leaves room for different predictions after finite training.",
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
