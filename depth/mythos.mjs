export default [
{
  heading: "What is missing from an accuracy score?",
  ref: "§1–2 · Figure 1",
  page: 2,
  text: "An accuracy score counts how many alerts match observed outcomes. Both a model that catches every dangerous night and one that mostly gets easy nights right can receive the same score on a particular batch. A grower choosing whether to delegate inspection also cares about which mistakes remain and whether expert review can catch them.\n\nLipton treats trust, causality, transferability, informativeness and fair or ethical decision-making as distinct motivations. Confidence in predictive performance, comfort with a tool and confidence in a real-world decision are different claims.",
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
  text: "Simulatability asks whether a person can follow the whole model or one prediction with reasonable effort. A tree might have a short path for an individual case while having far too many branches to understand as a whole. Decomposability asks whether each input, parameter and calculation has an intuitive interpretation. Anonymous latent features complicate this even in a linear model.\n\nAlgorithmic transparency concerns the training procedure and what can be proved about its solution. For example, convexity in some linear training problems lets us reason about optima. It says little about whether hundreds of feature values make sense to a reader. All three claims need their own scope."
},
{
  heading: "An explanation may be informative without replaying the model",
  ref: "§3.2.1–3.2.4 · Figure 2",
  page: 6,
  text: "Post-hoc methods in the paper include text explanations, visualizations, local explanations and explanation by example. A second model can generate plausible reasons in natural language. An embedding plot can summarize patterns. A local approximation or saliency map can show sensitivity near one input. Example-based explanations can point to similar prior cases according to a chosen representation.\n\nFigure 2 reproduces saliency work by Wang and colleagues. The visualization highlights image regions judged important to the current score. Moving in input space can change the sensitivity pattern. A persuasive sentence or patch of color needs separate evidence of fidelity to the claim it makes."
},
{
  heading: "An association can break when someone acts on it",
  ref: "§2.2–2.3",
  page: 3,
  text: "The paper cites a pneumonia model that associated asthma with lower mortality in historical data. Patients with asthma received more aggressive care in that setting. Using the association to give them less care could undermine the very conditions in which the association was measured.\n\nThe greenhouse heater is a toy parallel. Training observations may encode past staff interventions. Comparing nights with and without a logged heater is different from intervening on the heater under comparable conditions. A candidate relation can still be valuable for generating a hypothesis."
},
{
  heading: "Make a claim someone can check",
  ref: "§4.1–4.3",
  page: 7,
  text: "Lipton challenges the blanket idea that linear models are interpretable and neural networks are opaque. A linear score over hundreds of transformed inputs may be difficult to simulate and its coefficients can shift when correlated inputs change. A trained network can yield useful examples or visualizations while its computation remains hard to understand directly.\n\nStakeholders need different evidence. The grower who disputes a sensor reading needs a traceable input and a correction path. A team running a new trial needs a believable test of transfer. An attractive local explanation should be checked on nearby inputs before anyone relies on it for action."
}
];
