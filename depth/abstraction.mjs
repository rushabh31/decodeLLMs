export default [
{
  heading: "A boundary is a choice about what counts",
  ref: "§2.1 and §3.1",
  page: 2,
  text: "An **algorithmic frame** looks at inputs and outputs inside the booking rule. From recorded requests it can verify that web and desk entries receive equal numbers of awards. A **data frame** asks how those entries came to exist. A patron who cannot get online and cannot reach the desk at its opening times has no row. A **sociotechnical frame** follows people and institutions further, including whether the notice reaches the patron, whether they can confirm and what happens at the building door.\nThe pretrial example in the paper illustrates a similar boundary choice. A score can use an outcome such as rearrest or failure to appear, as recorded under existing policing and court procedures. A human may act on it when making a detention decision. Evaluating that decision calls for investigating what the label records, how decision-makers use the score and what happens after they act. The authors describe examining these relationships together as heterogeneous engineering.\nEach framing can support a claim appropriate to the stage it covers. If the library’s goal is entry, it needs a population and denominator suitable for access, along with observations beyond the award decision.",
  table: [
[
"Frame",
"Booking question",
"Evidence"
],
[
"Algorithmic",
"How are slots allocated?",
"Rule and awards"
],
[
"Data",
"Who becomes a recorded request?",
"Access and collection procedures"
],
[
"Sociotechnical",
"Who is able to use the room?",
"Confirmation, hours and corrections"
]
]
},
{
  heading: "Test assumptions before moving a rule",
  ref: "§2.2 and §3.2",
  page: 3,
  text: "Follow the script for using a library award. Send a Friday notice, let the patron confirm at a desk and keep the room once the response is logged. At Branch A the desk opens before the Sunday deadline. Branch B does not open until Monday. The same rule and the same notice leave the second branch without a way to confirm in time for patrons who need the desk. The authors call this kind of context mismatch the **portability trap**. A fairness criterion defined for a domain such as hiring can similarly assume different institutions or procedures from a new domain such as pretrial assessment.\n\nA **user script** describes who must act at each stage, by which channel and with what fallback. Revising Branch B’s deadline can repair the weekend problem. The script can expose other assumptions about language assistance, phone confirmation or appeals that need to be checked separately."
},
{
  heading: "Keep disagreement about values visible",
  ref: "§2.3 and §3.3",
  page: 3,
  text: "Staff say fairness requires four awards per route. A patron says fairness requires a chance to correct a wrongly recorded late confirmation before the room goes to someone else. Both ask for observable evidence, but one counts initial allocations and the other needs a log of timely corrections. The precision of an allocation count can make it easier to defend a narrow definition even when another group has a different account of the issue. This is the authors’ **formalism trap**.\n\nIn the Science and Technology Studies discussion, **interpretive flexibility** refers to a design’s different meanings for different groups. The dashboard is a throughput display for staff and potential evidence for a patron. **Closure** occurs as one meaning becomes settled, sometimes leaving the group with less influence unable to protect its objective. A design review can record disagreement about the outcomes, people and remedies each metric covers."
},
{
  heading: "Measure what changes after deployment",
  ref: "§2.4 and §3.4",
  page: 4,
  text: "Keep awarding eight room slots but add priority for patrons who reserve often. Some users may start booking rooms early just to keep their priority. Central administrators may now control a rule that local staff used to interpret case by case. A pilot could find the award count unchanged and the number of unused rooms rising. The history and interviews can show whether people changed when they applied, whether staff could release missed slots and which users learned the priority rule. The **ripple-effect trap** misses these changes when it treats deployment as a fixed input-to-output calculation.\n\nBefore and after counts give a starting point for the inquiry. A similar library without the new rule can help distinguish effects of the policy from a holiday or other common change in demand. Question what a booking means after introducing incentives that reward making one."
},
{
  heading: "Compare the model with changes to the institution",
  ref: "§2.5, §3.5 and proposed process",
  page: 8,
  text: "If patrons lose awards because the confirmation desk closes for the weekend, extend the deadline or add a staffed phone route and compare how many people can actually use their rooms. Replacing the allocation score changes who gets invitations without directly reopening confirmation. If insufficient room capacity is also a problem, assess that separately. The paper calls it the **solutionism trap** when a proposed technology comes first and the institution searches for a goal to justify it. In the authors’ pretrial example the objective is reducing detention, and existing procedures and reforms are part of the comparison with a new score.\n\nThe paper proposes an investigation rather than a measured intervention. Start with whose outcome matters, compare institutional and technical options on that outcome, then trace the procedure, foreseeable ripple effects, fairness definitions and local fit. If evidence or stakeholder access is incomplete, describe the gap in the comparison."
}
];
