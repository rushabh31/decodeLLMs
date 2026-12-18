export default [
  {
    heading:'How does a conjecture become a summer research plan?',
    page:2,ref:'August 31, 1955 · opening and organization',
    text:'The authors proposed a two-month, ten-person study in Hanover for summer 1956. The claim was about what might be possible in principle if a precise description could be found. They expected significant advance on one or more problems, leaving it open which lines would succeed. The next sheets give a working arrangement. An organizing committee would select participants based on their potential contribution, and members would circulate prior work and ideas ahead of time. Regular seminars would share those ideas alongside individual and informal small-group work.\nFor the library example, a formal statement of the search space could be shared before arrival. A group could then compare it with its separate ideas for representing requests and learning routes. Those are illustrative assignments, not activities documented in the proposal.'
  },
  {
    heading:'Separate the program from the machine that runs it',
    page:2,ref:'Topics 1 and 4 · computers and calculation',
    text:'The authors acknowledged limits in speed and memory but described figuring out how to program the available computers as the main obstacle. Their search example starts by assuming it is possible to check a candidate mechanically. A machine could then enumerate candidates, and a theory of the size of calculations would help distinguish procedures that do the same job with very different costs.\nConsider adding one shelf to each room. Checking both rooms now has up to eight candidates instead of six. Checking only one has up to four. This rough count holds constant the cost of each check. A full comparison would also count the cost of reading and applying the room rule. The proposal cites partial work and leaves the larger theory open.'
  },
  {
    heading:'Connect words, sensory evidence and rules',
    page:3,ref:'Topics 2, 3 and 6 · language, neuron nets and abstraction',
    text:'The proposal treats forming a term as connected with learning what follows from sentences using it. A label for lendable objects would be useful if it could participate in an inference, such as which objects are permitted to leave the room. At a different level, a neuron net would need to turn patterns of sensory activity into a recognizable concept. The authors credit prior experimental and theoretical work on those nets.\nOur toy helper can receive a sensation, form the label “book,” and apply a supplied lending rule. The document poses separate research questions for producing each transformation. Adding a word does not specify how to recognize an instance from pixels, how to learn the rule, or what to do when the sensed object is unfamiliar.'
  },
  {
    heading:'Compare the four proposed investigations',
    page:8,ref:'Individual research statements · PDF sheets 8–19',
    text:'Shannon proposes studying reliable computation with unreliable parts and building matched pairs of environments and adaptive models, starting simple. Minsky suggests linking sensory abstractions to abstractions of actions. An internal model could then predict the result of an action before the machine tried it. Rochester discusses simulating an environment internally and using deliberately limited variation to find promising departures from known procedures. McCarthy proposes working on ways to describe and reason about the purposes and environment of a machine.\nThese plans overlap in treating the environment as part of the problem. On a fixed library floor plan, making a route prediction is easier than updating the plan when a door locks. A model, its allowed actions and its test environment must all be specified to tell what the experiment measures.'
  },
  {
    heading:'What would count as a successful improvement?',
    page:4,ref:'Topics 5–7 · self-improvement, abstractions and randomness',
    text:'The self-improvement topic suggests that a machine might change how it works. The randomness topic proposes an educated guess as a controlled departure from orderly thinking and calls that idea incomplete. A library helper that chooses another shelf after a failure needs a criterion for keeping the new decision. Record the success rate and the time cost across many requests. Separate requests that shaped the rule from fresh ones used to test it.\nSuppose two of eight books are in the workroom. With the rule alone, the helper misses both. A fallback finds all eight and raises the worst-case total from 24 to 30 shelf checks. The proposal gives research questions, while these counts come from the toy exercise. It sketches a direction in which a group could formulate comparisons.'
  },
  {
    heading:'Read the budget as part of the proposed research design',
    page:7,ref:'Estimated Expenses · original proposal',
    text:'The full proposal requests funding from the Rockefeller Foundation. It anticipates that some participants would receive salaries from their own institutions and that the grant would cover the others. It includes support for two graduate students, travel and rent, administrative support and contingencies. These entries explain how the authors proposed to bring together work on language, neural modeling and calculation.\nThe amounts below are those requested in 1955 dollars. The total printed in the typescript is $500 higher than the sum of its entries. The document describes the planned study and leaves actual attendance and expenses to other records.',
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
