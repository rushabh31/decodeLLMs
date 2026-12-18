export default [
{
  heading: "A boundary is a choice about what counts",
  ref: "§2.1 and §3.1",
  page: 2,
  text: "The paper distinguishes an algorithmic frame, a data frame and a sociotechnical frame. An algorithmic frame concentrates on how inputs map to outputs. The data frame brings the provenance of inputs and labels into view. A sociotechnical frame follows people, rules and institutions through the decision and the downstream outcome.\nIn the pretrial example, a score can inform a judge’s decision while measuring something different, such as rearrest or failure to appear. To evaluate detention decisions, know who interprets the score and what events generated the labels. Heterogeneous engineering means investigating these social and technical relationships together.",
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
  text: "A portable piece of code may run at another branch while its assumptions fail there. In the authors’ comparison, an algorithm borrowed from hiring could use a fairness definition or institution-specific assumption that makes little sense in pretrial risk assessment. A tool has an intended pattern of use, and its context gives that pattern meaning.\nThe paper suggests documenting user scripts, describing who is expected to use the system and how. A script for the library could say that borrowers can respond through an open desk before the deadline. That gives a second branch a concrete condition to check."
},
{
  heading: "Keep disagreement about values visible",
  ref: "§2.3 and §3.3",
  page: 3,
  text: "Fairness can be contested by groups that rank objectives differently. A mathematical criterion is precise about what it measures, so it can help articulate a disagreement. Treating one criterion as the complete definition closes off other concerns, such as a chance to contest a decision before it takes effect.\nThe authors discuss interpretive flexibility in Science and Technology Studies. The meaning of a design can differ across groups, and closure can stabilize one meaning while those with less power go unheard. In the booking example, staff might optimize processing time while patrons need a reliable appeal. Both can be put into the design discussion before a procedure becomes fixed."
},
{
  heading: "Measure what changes after deployment",
  ref: "§2.4 and §3.4",
  page: 4,
  text: "The paper describes two channels of ripple effects. New tools can reinforce the authority of existing groups, and people can change what they do when they know how they are measured. A booking score could move discretion from desk staff to central administrators while encouraging reservations that never turn into visits.\nThe authors recommend consultation and pilots that track consequences in the setting itself. Monitoring should include whether people who act on a recommendation follow it, ignore it or adapt around it. A comparison before and after launch can expose changes. Additional design is needed to separate effects of the tool from other changes at the same time."
},
{
  heading: "Compare the model with changes to the institution",
  ref: "§2.5, §3.5 and proposed process",
  page: 8,
  text: "The authors propose beginning with the social objective and considering whether any technology is appropriate. For their pretrial example, they ask whether a new score helps the goal of reducing detention, compared with existing practice and different procedural rules. The analysis continues through unintended effects, formalizing values, fit to local context and the broad decision boundary.\nThe approach is an argument and a proposed process, not an experiment with measured treatment effects. When access to stakeholders or evidence is limited, the paper asks designers to spell out those limits. The library can then compare changes to opening hours, confirmation and a technical allocation rule against the same goal of usable room access."
}
];
