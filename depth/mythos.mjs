export default [
{
  heading: "Which 90% accurate alarm should the grower choose?",
  ref: "§1–2 · Figure 1",
  page: 2,
  text: "Ten of 100 mornings bring frost. An alarm that stays silent gets the 90 warm mornings right and misses every frost. Another catches nine frosts and stays quiet on 81 warm mornings. Count its mistakes. It misses one frost and raises nine false alarms. Both systems score 90%.\nA grower may accept extra inspections to save a crop. A worker called in for those inspections may give false alarms more weight. Before delegating the decision, ask which errors remain and which ones an expert can catch. Changing the lighting in another greenhouse raises a further question about transfer.\nLipton separates trust, causality, transferability, informativeness and fair or ethical decision-making. Feeling comfortable with a tool, anticipating its prediction errors and knowing how to act on a warning each require different evidence.",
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
  text: "At exactly 3°C with wet leaves, someone can read the formula, calculate 6 − 3 + 1 = 4 and expect a check alert. This is one small example of **simulatability**. For a decision tree, a reader may be able to trace the eight decisions on one path even if the whole model has thousands of nodes. State whether the claim concerns one prediction or the entire fitted model.\nTest **decomposability** at the level of parts. Temperature, leaf wetness and each arithmetic step have recognizable roles. A model could be linear over a hundred anonymous features derived from pixels and still resist interpretation at that level.\nFinally ask about **algorithmic transparency**. A training objective that is convex can tell us how to reason about the optimizer’s solution, while providing little evidence about what those image features represent. These properties require different checks even when discussed for the same model."
},
{
  heading: "What does a highlighted patch let you test?",
  ref: "§3.2.1–3.2.4 · Figure 2",
  page: 6,
  text: "Figure 2 draws on saliency work by Wang and colleagues. A highlighted region suggests where a score is sensitive around this input. Imagine a report that editing a frost-like patch raises the alarm score. Repeat the edit on nearby, plausible pictures. If it destroys the natural lighting, the response may be to an artifact of the test.\nOther post-hoc methods answer different questions. A plot can reveal groups in an embedding. A retrieved greenhouse gives a reviewer a concrete precedent, subject to the representation’s definition of similarity. A second model can describe plausible reasons in words even when it cannot trace the first model’s calculation.\nTest **fidelity** by checking the specific claim about the fitted model. A local approximation might predict the effects of small edits accurately yet fail in another part of the input space. The same distinction applies to a clear picture or a persuasive explanation."
},
{
  heading: "What changes when staff act on the prediction?",
  ref: "§2.2–2.3",
  page: 3,
  text: "Lipton’s historical pneumonia example links a lower observed mortality among patients with asthma to the aggressive care they received. A decision rule that withdrew such care could change the conditions that produced the pattern.\nTrace the analogous sequence in the toy greenhouse. Staff anticipate frost, switch on a heater and inspect the plants. The record shows what happened after those precautions. A model that treats an active heater as a reason to skip inspection could remove one of the protections behind its training data.\nAn **intervention** changes a condition deliberately and asks what follows under comparable circumstances. Comparing old nights with and without heating mixes the effect of heating with the reasons staff switched it on. A controlled comparison or a justified observational design could test the hypothesis. Changing the heater flag in the model is useful for debugging. It measures the response of the software to the flag."
},
{
  heading: "What would disprove “the model notices heater failures”?",
  ref: "§4.1–4.3",
  page: 7,
  text: "Ask the speaker to choose a meaning. Does the score respond to a recorded fault flag? Hold a fictional image fixed and change that field. Does it respond to visible frost? Try controlled image edits. Does it warn staff in time? Collect records of functioning and failed equipment and measure the lead time of alerts under relevant conditions.\nModel type alone cannot settle which explanation a person can check. A linear score using hundreds of transformed variables can be difficult to reproduce, and coefficients can shift with correlated features. A complex network can still offer a useful diagnostic example while many internal steps remain obscure.\nMatch the evaluation to the decision. Someone disputing a sensor reading needs the input history and a way to correct it. Testing transfer requires observations in the new greenhouse. Measure time to review an alert, success at identifying a faulty sensor and physical frost outcomes separately. Faster review can be worthwhile even when preventing frost still requires a different intervention.\nState who can check the explanation, which outcome the study actually measured and what observation would make you revise the claim."
}
];
