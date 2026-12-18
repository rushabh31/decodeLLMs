export default [
{
  heading: "A boundary is a choice about what counts",
  ref: "§2.1 and §3.1",
  page: 2,
  text: "The paper distinguishes an algorithmic frame, a data frame and a sociotechnical frame. An algorithmic frame concentrates on how inputs map to outputs. The data frame brings the provenance of inputs and labels into view. A sociotechnical frame follows people, rules and institutions through the decision and the downstream outcome.\nIn the pretrial example, a score can inform a judge’s decision while measuring something different, such as rearrest or failure to appear. To evaluate detention decisions, know who interprets the score and what events generated the labels. Heterogeneous engineering means investigating these social and technical relationships together.\nUse the library as a small audit. The algorithmic record starts from an accepted request and shows its award decision. Ask how many people never reach that first row. A person who does not have internet access and cannot get to the desk during its opening hours has no recorded request. The data frame looks at who is missing and how the entries were produced. The sociotechnical frame can ask whether an invitation was understood, confirmed and put to use.\nEach frame can make a valuable claim at its own scale. Equal awards among recorded requests are a property of one stage. An audit of room access needs a denominator that represents the people or opportunities relevant to that wider claim, along with downstream information. In pretrial, a historical record of rearrest is also an observation created under existing policing and court procedures. A score based on it can inform a decision. To say what happens after that decision, follow the people and institutions that act on it.",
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
  text: "A portable piece of code may run at another branch while its assumptions fail there. In the authors’ comparison, an algorithm borrowed from hiring could use a fairness definition or institution-specific assumption that makes little sense in pretrial risk assessment. A tool has an intended pattern of use, and its context gives that pattern meaning.\nThe paper suggests documenting user scripts, describing who is expected to use the system and how. A script for the library could say that borrowers can respond through an open desk before the deadline. That gives a second branch a concrete condition to check.\nStart the transfer assessment by rewriting the operating script in sequence. The system issues a Friday notice, the patron chooses a channel to respond, the desk or website logs the response, and the reservation remains active. At Branch A the desk is open within the deadline. At Branch B the same script fails between notice and response for anyone who needs an in-person action. The browser code and the award count could still match exactly.\nA **user script** makes assumptions like those visible enough for someone else to test. Document which actions are optional, which require staff, and what the fallback is when a step is unavailable. If Branch B extends the deadline to its next opening, verify whether the other steps now fit as well. A repair that addresses hours might leave language, phone access or appeal rules untouched. This is why checking software compatibility and checking local fit are separate tasks in the portability discussion."
},
{
  heading: "Keep disagreement about values visible",
  ref: "§2.3 and §3.3",
  page: 3,
  text: "Fairness can be contested by groups that rank objectives differently. A mathematical criterion is precise about what it measures, so it can help articulate a disagreement. Treating one criterion as the complete definition closes off other concerns, such as a chance to contest a decision before it takes effect.\nThe authors discuss interpretive flexibility in Science and Technology Studies. The meaning of a design can differ across groups, and closure can stabilize one meaning while those with less power go unheard. In the booking example, staff might optimize processing time while patrons need a reliable appeal. Both can be put into the design discussion before a procedure becomes fixed.\nImagine the library defines a successful program as “four awards per route.” That formal criterion can tell us whether the count meets the target, and the dashboard can make the result easy to verify. A patron who loses a reservation because a confirmation is wrongly marked late may want a fair chance to correct it before the room gets reassigned. Their concern is a different value. Equal awards could coexist with zero effective appeals.\nIn the paper’s account, **interpretive flexibility** means the same technology can serve different purposes or acquire different meanings for the people around it. A dashboard is an efficiency tool for one team and evidence for challenging a decision for another. **Closure** describes how one interpretation may become settled while alternatives lose influence. Before choosing a fairness metric, ask who can define it, who bears the cost of meeting it, and whether the procedure allows people to contest a failure. Those questions complement the number in the rule."
},
{
  heading: "Measure what changes after deployment",
  ref: "§2.4 and §3.4",
  page: 4,
  text: "The paper describes two channels of ripple effects. New tools can reinforce the authority of existing groups, and people can change what they do when they know how they are measured. A booking score could move discretion from desk staff to central administrators while encouraging reservations that never turn into visits.\nThe authors recommend consultation and pilots that track consequences in the setting itself. Monitoring should include whether people who act on a recommendation follow it, ignore it or adapt around it. A comparison before and after launch can expose changes. Additional design is needed to separate effects of the tool from other changes at the same time.\nTrack the sequence before and after a pilot. The baseline records four awards on each route and which people used them. When frequent reservation earns priority, patrons who learn the rule may book additional slots early. A staff member might also get less discretion to release a stale slot. More awards can now occur alongside more unused rooms. That change could be driven by conduct, institutional authority, or both.\nA pilot followed by interviews and booking logs can distinguish where the change appears. Check who received the explanation of the rule, who altered their behavior, and who now has the power to make corrections. A comparison library with no new scoring rule could help assess whether an external event such as a holiday also changed demand. This is an example of why a ripple-effect review follows actual practices over time rather than assuming that input records collected before deployment still mean the same thing afterward."
},
{
  heading: "Compare the model with changes to the institution",
  ref: "§2.5, §3.5 and proposed process",
  page: 8,
  text: "The authors propose beginning with the social objective and considering whether any technology is appropriate. For their pretrial example, they ask whether a new score helps the goal of reducing detention, compared with existing practice and different procedural rules. The analysis continues through unintended effects, formalizing values, fit to local context and the broad decision boundary.\nThe approach is an argument and a proposed process, not an experiment with measured treatment effects. When access to stakeholders or evidence is limited, the paper asks designers to spell out those limits. The library can then compare changes to opening hours, confirmation and a technical allocation rule against the same goal of usable room access.\nConsider three ways to remove the library’s observed barrier. A longer deadline gives time to act after a closure. Another confirmation route gives more people a usable channel. A new score changes which applications receive the invitation. If the central problem was accepting invitations within a closed weekend, only the first two options directly change that stage. If there also are not enough slots, compare those options with scheduling changes or more capacity.\nA structured comparison can leave the library with a technical choice once the social objective and local constraints are clear. The authors’ **solutionism trap** is the risk of starting from a proposed technology and then searching for a problem to match it. The research offers a conceptual process grounded in examples rather than measured proof that one intervention will always work. When making a decision, record what streams of evidence you have, whose experience is missing, and how you would see whether a change achieved the original goal."
}
];
