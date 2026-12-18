export default [
{
  heading: "What is missing from an accuracy score?",
  ref: "§1–2 · Figure 1",
  page: 2,
  text: "An accuracy score counts how many alerts match observed outcomes. Both a model that catches every dangerous night and one that mostly gets easy nights right can receive the same score on a particular batch. A grower choosing whether to delegate inspection also cares about which mistakes remain and whether expert review can catch them.\n\nLipton treats trust, causality, transferability, informativeness and fair or ethical decision-making as distinct motivations. Confidence in predictive performance, comfort with a tool and confidence in a real-world decision are different claims.\nImagine a batch of 100 mornings, ten of them frosty. A system that never alerts is correct on ninety mornings and has 90% accuracy. A different system catches nine frosty mornings and correctly stays quiet on 81 warm ones. It also records 90 correct decisions. The first misses ten dangerous nights, while the second misses one and produces nine unnecessary alerts. The aggregate score cannot tell a grower which failure pattern is safer.\nLook at the stakeholder’s practical goal. A grower might accept extra checks to avoid losing a crop. A worker whose shifts are affected may reasonably care about the number of false alarms. Separately, a new greenhouse with different lighting might produce inputs unlike either system’s test data. Lipton’s argument is that a useful interpretation starts by naming the purpose, because stronger evidence for one of these concerns does not by itself answer questions about the others.",
  table: [
[
"Question",
"Evidence needed"
],
[
"Can I anticipate misses?",
"Errors separated by weather or equipment state"
],
[
"Will adding heat help?",
"A causal design or justified intervention assumptions"
],
[
"Will it transfer?",
"Evaluation under the new operating conditions"
],
[
"Can I contest an error?",
"Traceable inputs and a correction procedure"
]
]
},
{
  heading: "Three properties can make a model transparent",
  ref: "§3.1.1–3.1.3",
  page: 4,
  text: "Simulatability asks whether a person can follow the whole model or one prediction with reasonable effort. A tree might have a short path for an individual case while having far too many branches to understand as a whole. Decomposability asks whether each input, parameter and calculation has an intuitive interpretation. Anonymous latent features complicate this even in a linear model.\n\nAlgorithmic transparency concerns the training procedure and what can be proved about its solution. For example, convexity in some linear training problems lets us reason about optima. It says little about whether hundreds of feature values make sense to a reader. All three claims need their own scope.\nTry asking a colleague to reproduce an alert with just the two inputs and the point formula. If they calculate six minus temperature, add the wet-leaf point, and compare with four, they can simulate this whole decision. For a decision tree with several thousand nodes, a single case may follow eight clear branches. That is different from being able to understand the whole rule book at once.\nDecomposability asks whether individual pieces mean something intelligible. A coefficient on measured temperature has a recognizable role. A coefficient on an unnamed combination of dozens of camera features may not. Algorithmic transparency asks what we understand about how training finds its fitted solution, for example whether trained values minimize a well-specified convex objective. A guarantee about the solver does not reveal what a complicated input feature represents. State which of the three you tested and keep the scope of that claim visible."
},
{
  heading: "An explanation may be informative without replaying the model",
  ref: "§3.2.1–3.2.4 · Figure 2",
  page: 6,
  text: "Post-hoc methods in the paper include text explanations, visualizations, local explanations and explanation by example. A second model can generate plausible reasons in natural language. An embedding plot can summarize patterns. A local approximation or saliency map can show sensitivity near one input. Example-based explanations can point to similar prior cases according to a chosen representation.\n\nFigure 2 reproduces saliency work by Wang and colleagues. The visualization highlights image regions judged important to the current score. Moving in input space can change the sensitivity pattern. A persuasive sentence or patch of color needs separate evidence of fidelity to the claim it makes.\nA local model report might say that small edits to a frost-like patch were associated with a rise in the output score. To check that claim, repeat the perturbation with nearby valid images and measure the change. If the edit destroys the image’s natural lighting, the resulting score could reveal an artifact of the probe rather than something the deployed system sees.\nText summaries, nearest examples and saliency maps expose different evidence. For example, retrieving a visually similar frosty greenhouse gives a human something concrete to compare. It relies on which values the model representation regards as similar. A text explanation may be a useful communication tool, and a second model can produce it even when it cannot trace the original scoring path. Check **fidelity**, how faithfully the explanation supports its claim about the fitted model, before treating persuasive wording or clear colors as evidence of the actual mechanism."
},
{
  heading: "An association can break when someone acts on it",
  ref: "§2.2–2.3",
  page: 3,
  text: "The paper cites a pneumonia model that associated asthma with lower mortality in historical data. Patients with asthma received more aggressive care in that setting. Using the association to give them less care could undermine the very conditions in which the association was measured.\n\nThe greenhouse heater is a toy parallel. Training observations may encode past staff interventions. Comparing nights with and without a logged heater is different from intervening on the heater under comparable conditions. A candidate relation can still be valuable for generating a hypothesis.\nDraw the staff decision that comes before the observed frost outcome. Anticipated risk causes them to switch on the heater. Actual heating may change whether the plants freeze. The training record contains the result after staff acted. If a new tool reads the heater’s status as a sign that immediate inspection is unnecessary, staff may stop carrying out the very checks that kept the risk low.\nAn **intervention** deliberately changes a condition and asks what outcome follows under comparable circumstances. Predicting outcomes from historical associations operates on data produced by an earlier policy. Use controlled comparisons or an appropriate design for observational evidence to study the intervention. A local explanation that says the heater-status flag strongly influenced the score tells you something useful for debugging the model. It does not establish what installing, turning on, or replacing physical heat would do."
},
{
  heading: "Make a claim someone can check",
  ref: "§4.1–4.3",
  page: 7,
  text: "Lipton challenges the blanket idea that linear models are interpretable and neural networks are opaque. A linear score over hundreds of transformed inputs may be difficult to simulate and its coefficients can shift when correlated inputs change. A trained network can yield useful examples or visualizations while its computation remains hard to understand directly.\n\nStakeholders need different evidence. The grower who disputes a sensor reading needs a traceable input and a correction path. A team running a new trial needs a believable test of transfer. An attractive local explanation should be checked on nearby inputs before anyone relies on it for action.\nMake the proposed claim specific enough to fail a test. “The model notices heater failures” could mean it reads a logged flag, responds to images of frost, or actually gives warning before a broken unit matters. For the first claim, change the flag while holding the fictional image fixed and check the score. For the operational claim, test greenhouses with well-recorded working and failed equipment under relevant conditions, and measure whether the alert arrives early enough to act.\nA simple model can be a sensible choice when a person needs to reproduce the rule, but its feature definitions still matter. A complex model may help a reviewer through a good diagnostic without revealing all its internal operations. Tell the reader which kind of explanation is being offered, who can check it, and what observation would cause you to revise it.\nFor a practical comparison, record separate outcomes for reviewing an alert, detecting a faulty sensor, and preventing frost. Improving the first may give staff a faster way to check records. Improving the second might require better measurements. Preventing frost requires a choice about interventions and a comparison of ensuing physical outcomes. A shared accuracy number could be useful in all three discussions, but each claim needs support from the corresponding outcome, and the study can state which of those outcomes it measured."
}
];
