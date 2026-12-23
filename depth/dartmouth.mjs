export default [
  {
    heading:'How could ten researchers test a conjecture together?',
    page:2,ref:'August 31, 1955 · opening and organization',
    text:'Read the dates in order. On August 31, 1955 the authors proposed bringing ten people to Hanover for two months in summer 1956. They conjectured that a precise description of intelligent behavior could make machine simulation possible. They hoped for progress on at least one problem and left the successful approach open.\nAn organizing committee would invite people for their potential contributions. Participants would circulate work and proposals before arriving. Regular seminars would connect individual research with informal work in small groups.\nImagine circulating a library floor plan and a list of legal moves. One group describes the words “reading room.” Another builds a rule for recognizing a book. A seminar could expose a gap between their plans. Does the recognizer send only the label, or also the evidence for it? The library groups are invented to illustrate the proposed organization. What actually happened that summer requires later records.'
  },
  {
    heading:'When does a room hint pay for itself?',
    page:2,ref:'Topics 1 and 4 · computers and calculation',
    text:'Assume a machine can check a candidate shelf mechanically. It could search every shelf. The authors ask how to compare the size of calculations that reach the same result. They acknowledge memory and speed limits while identifying the problem of programming available machines as a central obstacle.\nWith three shelves in each of two rooms, exhaustive search takes at most six checks. A trusted room hint leaves three. Increase the control to four shelves. The two plans now require at most eight and four checks, assuming each check costs the same.\nNow charge the hint itself the time of three checks. In the smaller library it consumes all three saved checks. In the larger library it still saves one. Faster hardware can shorten each check. Choosing the search procedure changes how many checks are necessary. The proposal describes partial work toward a wider theory of those costs.'
  },
  {
    heading:'Where did the library helper lose the request?',
    page:3,ref:'Topics 2, 3 and 6 · language, neuron nets and abstraction',
    text:'Try three failures. A dark object yields weak sensory evidence. With better lighting the helper recognizes something on the shelf but labels it only “container.” Finally it identifies a book correctly and still lacks permission to take it out. Which research question would each failure send you back to?\nThe proposal asks how networks of neurons could turn patterns of activity into concepts, acknowledging earlier experimental and theoretical work. It also connects learning a term with learning what follows from sentences containing it. A lending rule can make “loan item” useful by specifying which objects may leave a room.\nRecord the first failed transition for each errand. A new vocabulary entry still needs a route from sensation to a concept and from that concept to a licensed inference. Our helper assumes the lending rule was supplied. Learning one and handling unfamiliar objects would be further problems.'
  },
  {
    heading:'What would each author test in a second building?',
    page:8,ref:'Individual research statements · PDF sheets 8–19',
    text:'Shannon considers reliable computation from unreliable parts and matched pairs of environments and adaptive models, beginning simply. A library experiment in that spirit might combine several fallible reports about the same shelf and check whether the combined answer becomes more dependable.\nMinsky wants to connect abstractions of sensations with abstractions of actions. Can an internal model predict where a corridor leads before the machine takes it? Rochester also discusses internal simulation and asks how limited variation could uncover a better procedure. Compare a familiar route with small departures from it.\nMcCarthy asks how to describe and reason about the machine’s goals and environment. Write down the rooms, allowed moves and destination. Then lock a door. Finding a path on a fixed map and revising that map now become distinguishable tasks.\nMove the helper to another building. The meaning of “book” might carry over. The location of every shelf needs new evidence. These invented tests show why the environment matters in all four proposals.'
  },
  {
    heading:'What would count as a successful improvement?',
    page:4,ref:'Topics 5–7 · self-improvement, abstractions and randomness',
    text:"The proposal’s topics on self-improvement and randomness ask how a machine could revise its own procedures and use a guided guess to move beyond an unproductive one. To turn that into a test in our library, give the machine a chance to keep or revise its shelf order. Supply feedback from finding the book, then score its updated rule on fresh requests. The proposal offers directions for investigation, while this train-and-test split is a teaching example.\nTake eight requests with at most three checks in the reading room every time. The strict rule spends at most 8 × 3 = 24 shelf checks, but it cannot find two books left in the workroom. With a fallback, each workroom case can add three checks, bringing the worst-case total to 30. The actual searches can stop earlier if they encounter the book sooner. Reporting total effort alongside success keeps a policy that gives up early from looking artificially attractive."
  },
  {
    heading:'What does the funding request add up to?',
    page:7,ref:'Estimated Expenses · original proposal',
    text:'The request to the Rockefeller Foundation assumes some researchers will receive salaries through their own institutions. Other salaries and support for two graduate students appear in the proposed grant. Travel and rent bring people together. Administrative support and contingencies help organize the work on language, neural models and calculation.\nRead the entries as 1955 dollars. The salary lines total $8,600. Add $2,400 for travel and rent, $850 for organization and $1,150 for additional travel and contingencies. That gives $13,000. The typescript prints $13,500.\nKeep both totals visible. The $500 gap is a discrepancy in the written request. Actual attendance, spending and scientific progress each need evidence beyond this budget.',
    table:[
      ['Expense in proposal','Estimated cost'],
      ['Six salaries at $1,200','$7,200'],
      ['Two salaries at $700','$1,400'],
      ['Eight travel and rent allowances averaging $300','$2,400'],
      ['Secretarial and organizational expense','$850'],
      ['Additional travel and contingencies','$1,150'],
      ['Total printed in proposal','$13,500'],
      ['Sum of itemized amounts','$13,000']
    ]
  }
]
