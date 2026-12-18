export default [
  {
    id:'gat',topic:2,heading:'Can an unchanged neighbor lose attention?',
    text:'Suppose a node can read two incoming messages. After converting their scores to positive weights, A has 3 and B has 1. Add a third neighbor C with weight 2. Keep both earlier scores fixed. Will A still have the same influence?',
    figure:{kind:'shares',label:'Relative message weights',names:['A','B','C'],frames:[[3,1,0],[3,1,2],[3,1,8]],
      captions:['A gets three of four parts, or 75% of the mix. C is absent.','With C present, A gets three of six parts. Its share falls to 50%.','Raise C to eight parts and A gets only three of twelve, or 25%.'],
      note:'Numbers are unnormalized positive weights for one head. Strip widths show their normalized shares.'},
    after:'The numerator for A stayed at three. The denominator grew from four to six to twelve. A change in the neighborhood can therefore change the mixture even when the original pair of nodes stays exactly the same.'
  },
  {
    id:'gcn',topic:1,heading:'How quickly can a clue travel down a chain?',
    text:'Join three nodes in a line, A to B to C. Only A starts with a clue. In each layer a node reads itself and its immediate neighbors from the previous layer. Track where the clue could have an effect, regardless of its strength.',
    figure:{kind:'tokens',label:'Reach of the original clue',names:['A','B','C'],frames:[[2,0,0],[2,2,0],[2,2,2]],
      captions:['At the input only A knows the clue.','After one layer B can read A, but C read the earlier version of B.','After two layers C can read the updated B. The clue has a route to all three nodes.'],
      note:'Checks mark possible influence. A check does not specify the numerical size of a feature.'},
    after:'If C used B’s newly updated value during the first pass, information could travel farther just because of the order in which nodes were processed. Reading a frozen copy of the previous layer keeps the computation independent of that order.'
  },
  {
    id:'gin',topic:3,heading:'Can different bags produce the same sum?',
    text:'A node has neighbors with type codes one and three. Another has two neighbors of type two. Both sums are four. Instead, give each type its own counter and add the counters. What survives this change of representation?',
    figure:{kind:'grid',label:'Counts by neighbor type',names:['Type 1','Type 2','Type 3'],rows:['Bag A','Bag B'],
      frames:[[[1,null,null],[0,null,null]],[[1,0,null],[0,2,null]],[[1,0,1],[0,2,0]]],
      captions:['The first counter separates one occurrence of type one from none.','The second records both copies of type two in bag B.','The last counter completes the two different signatures, (1, 0, 1) and (0, 2, 0).'],
      note:'A finite vocabulary with a separate indicator for each type. Blank columns are still being counted.'},
    after:'Reordering the neighbors cannot change these totals, but adding another copy of a type changes one counter. This example shows why the representation sent into a sum matters as much as the choice to sum.'
  },
  {
    id:'patchy-san',topic:2,heading:'What if there are more neighbors than places?',
    text:'A graph filter accepts a center and two neighbors. The center has three immediate neighbors called A, B and C. Use a fixed priority ordering with B first, C second and A last. Follow the choices before applying any learned weights.',
    figure:{kind:'tokens',label:'Three places in a graph patch',names:['Center','A','B','C'],frames:[[2,1,1,1],[2,0,2,1],[2,3,2,2]],
      captions:['Reserve one place for the center. Three neighbors compete for the remaining two.','B takes the first free place. C is next in the priority order.','C fills the last place. A falls outside this patch.'],
      note:'Checks mark selected nodes and a cross marks an excluded node. The ranking is supplied for this example.'},
    after:'A can still appear in another patch. Exclusion only says that this particular application of the filter receives no direct measurement from A. A consistent selection policy makes patches comparable across graphs.'
  },
  {
    id:'patchy-san',topic:3,heading:'Why would exchanging two slots change the answer?',
    text:'Keep B and C from the previous patch. Let their values be 2 and 5. A filter doubles its first neighbor value and adds the second. The center contributes zero. Try both possible orders.',
    figure:{kind:'grid',label:'Effect of ordering the same neighbors',names:['B first','C first'],rows:['First','Second','Result'],
      frames:[[[2,5],[null,null],[null,null]],[[2,5],[5,2],[null,null]],[[2,5],[5,2],[9,12]]],
      captions:['The first slot contains either two or five. This is the slot that gets doubled.','Place the remaining neighbor in the second slot. Both columns now contain the same values.','Two times two plus five gives nine. Two times five plus two gives twelve.'],
      note:'An invented two-slot filter isolates the ordering issue after selecting nodes.'},
    after:'If both multipliers were one, both columns would give seven. Different learned multipliers make the slots meaningful. A consistent ordering helps the filter encounter comparable structural roles in comparable positions.'
  },
  {
    id:'sage',topic:1,heading:'How many people does a two-hop sample reach?',
    text:'Start with one user. Sample two friends and then three contacts of each friend. One contact appears on both lists. Count requests first and distinct people second, assuming everyone else appears only once.',
    figure:{kind:'grid',label:'Sample size by distance',names:['Start','Friends','Contacts'],rows:['Slots','People'],
      frames:[[[1,null,null],[1,null,null]],[[1,2,null],[1,2,null]],[[1,2,6],[1,2,5]]],
      captions:['The starting user takes one place.','Sampling two friends adds two different people.','Two lists of three give six slots but only five different contacts because one appears twice.'],
      note:'A two-hop sample with no other overlaps. The columns give counts at each distance.'},
    after:'You need features for eight distinct people across nine slots. An implementation may reuse the duplicated contact’s features, yet each friend still has a connection to that contact. Reusing a lookup need not erase either relationship.'
  },
  {
    id:'maml',topic:1,heading:'Is the best starting point the best final answer?',
    text:'Imagine two tasks. One wants a dial at 2 and the other wants it at 8. Each task gets one update that moves halfway toward its own target. Start both copies at 5 and compare them only after each has practiced.',
    figure:{kind:'grid',label:'Two copies of one starting dial',names:['Task A','Task B'],rows:['Start','Target','Updated'],
      frames:[[[5,5],[null,null],[null,null]],[[5,5],[2,8],[null,null]],[[5,5],[2,8],[3.5,6.5]]],
      captions:['Both tasks inherit the same starting value of five.','The practice examples pull one dial toward two and the other toward eight.','Halfway updates leave both copies 1.5 units from their targets.'],
      note:'A symmetric quadratic example with one adaptation step. Each task updates its own copy.'},
    after:'The sum of squared gaps is 1.5² + 1.5² = 4.5. Starting at 2 instead leaves gaps of zero and three, giving nine. The shared starting point is useful because of where it lets each task arrive.'
  },
  {
    id:'matching',topic:1,heading:'Can two weaker matches beat the closest picture?',
    text:'Three reference images show one pear and two apples. A query image gives the pear the largest individual attention share. The prediction adds the shares of all references with the same label. Follow the running total for each fruit.',
    figure:{kind:'bars',label:'Accumulated label support out of 100',names:['Pear','Apple'],frames:[[45,0],[45,30],[45,55]],
      captions:['The pear starts with the strongest single match, worth 45 points.','The first apple contributes 30 points, still below the pear.','The second apple adds 25 more. Apples now lead 55 to 45.'],
      note:'Invented normalized attention shares added in sequence. The last frame contains all the evidence.'},
    after:'Choosing only the nearest reference would give pear. Combining the two supports for apple changes the decision. If you replace a reference, the weights may also change because the model normalizes them over the whole support set.'
  },
  {
    id:'proto',topic:1,heading:'Can a distant example move the class center?',
    text:'Put three images of the same kind on a number line. Their learned coordinates are 2, 4 and 12. Build the class prototype by averaging the points seen so far. Compare its location with a query at 3.',
    figure:{kind:'trace',label:'Running class center',names:['2 alone','Add 4','Add 12'],frames:[[2,null,null],[2,3,null],[2,3,6]],
      captions:['One example places the center at two.','The mean of two and four is three, exactly on the query.','Adding twelve brings the sum to eighteen. Dividing by three moves the center to six.'],
      note:'One-dimensional teaching coordinates. The curve connects successive averages.'},
    after:'Suppose another class has a center at 5. With two examples, the first class wins at distance zero. With three, the other class is closer to the query. A mislabeled or unusual support example can matter greatly when the reference set is small.'
  }
]
