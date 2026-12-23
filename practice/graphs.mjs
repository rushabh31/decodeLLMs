export default [
  {
    id:'gat',topic:2,heading:"Can a new sender dilute the most trusted neighbor?",
    text:"After exponentiation, suppose A has weight 3 and B has weight 1. A and B stay unchanged. Add eligible sender C with weight 2, then raise C to 8. Compute A’s normalized share at each stop.",
    figure:{kind:'shares',label:'Relative message weights',names:['A','B','C'],frames:[[3,1,0],[3,1,2],[3,1,8]],
      captions:["A begins with 3 out of 4 parts, or 75%.","C adds 2 parts to the denominator. A now gets 3 out of 6, or 50%.","At C = 8, A keeps its own numerator 3 and now gets just 25%."],
      note:'Numbers are unnormalized positive weights for one head. Strip widths show their normalized shares.'},
    after:"A’s attention share reflects the competition within a neighborhood. A new eligible sender can change its share without any change to A’s raw score or message."
  },
  {
    id:'gcn',topic:1,heading:"Can C see A in one layer?",
    text:"Put a clue at A in a three-node chain A–B–C. Every layer reads the previous rows at the node itself and the immediate neighbors. Decide where it is possible to see A’s original clue after each update.",
    figure:{kind:'tokens',label:'Reach of the original clue',names:['A','B','C'],frames:[[2,0,0],[2,2,0],[2,2,2]],
      captions:["At input, A alone has the clue.","In the first round B reads A. C reads B’s earlier row.","In the second round C can read the row B computed in round one."],
      note:'Checks mark possible influence. A check does not specify the numerical size of a feature.'},
    after:"Each layer sees one frozen set of earlier rows. The order of processing nodes does not make a new route available in the same round."
  },
  {
    id:'gin',topic:3,heading:"Which counter resolves a raw-sum collision?",
    text:"One bag contains types 1 and 3. Another contains two copies of type 2. Adding the labels gives four either way. Instead assign each type its own counter and add the corresponding indicator rows.",
    figure:{kind:'grid',label:'Counts by neighbor type',names:['Type 1','Type 2','Type 3'],rows:['Bag A','Bag B'],
      frames:[[[1,null,null],[0,null,null]],[[1,0,null],[0,2,null]],[[1,0,1],[0,2,0]]],
      captions:["The first bag has one copy of type 1 and the second has zero.","Only the second bag has type 2, with two occurrences.","Type 3 finishes the rows: [1, 0, 1] and [0, 2, 0]."],
      note:'A finite vocabulary with a separate indicator for each type. Blank columns are still being counted.'},
    after:"The separate counts keep the two bags distinct regardless of order. A sum can preserve multiplicity when the inputs encode the right categories."
  },
  {
    id:'patchy-san',topic:2,heading:"Which equally close neighbor misses the patch?",
    text:"A fixed three-slot field has a center and three distance-one neighbors. The given priority within the tie puts B first, C second and A last. Choose what stays before applying any convolutional weights.",
    figure:{kind:'tokens',label:'Three places in a graph patch',names:['Center','A','B','C'],frames:[[2,1,1,1],[2,0,2,1],[2,3,2,2]],
      captions:["The center occupies one slot. A, B and C compete for two.","B is first in the priority order and fills the next slot.","C fills the last slot. A is outside this local field."],
      note:'Checks mark selected nodes and a cross marks an excluded node. The ranking is supplied for this example.'},
    after:"A can still appear in another field. A consistent structural ranking ensures we did not exclude it just because the graph labels or drawing were rearranged."
  },
  {
    id:'patchy-san',topic:3,heading:"What does a weighted slot remember?",
    text:"Keep the same B and C readings, 2 and 5, in two possible orders. A fixed filter doubles the first neighbor’s value and adds the second. The center contributes zero. Compute the result after swapping the slots.",
    figure:{kind:'grid',label:'Effect of ordering the same neighbors',names:['B first','C first'],rows:['First','Second','Result'],
      frames:[[[2,5],[null,null],[null,null]],[[2,5],[5,2],[null,null]],[[2,5],[5,2],[9,12]]],
      captions:["The doubled slot contains 2 if B is first or 5 if C is first.","Fill the other slot with the remaining value. The same measurements are present.","The two scores are 2 × 2 + 5 = 9 and 2 × 5 + 2 = 12."],
      note:'An invented two-slot filter isolates the ordering issue after selecting nodes.'},
    after:"If both slots used multiplier one, both orders would give seven. Position-specific filters need consistent structural ordering because the learned coefficients can respond differently to identical sets of values."
  },
  {
    id:'sage',topic:1,heading:"When do six neighbor requests give five people?",
    text:"Start with one user, sample two different friends and then ask each for three contacts. Suppose one of the six contact slots refers to a person on both lists, with no other overlaps. Count lookup slots and distinct people separately.",
    figure:{kind:'grid',label:'Sample size by distance',names:['Start','Friends','Contacts'],rows:['Slots','People'],
      frames:[[[1,null,null],[1,null,null]],[[1,2,null],[1,2,null]],[[1,2,6],[1,2,5]]],
      captions:["One starting node supplies one row.","Two sampled friends add two different rows.","Six outer sample slots name five people because one contact appears twice."],
      note:'A two-hop sample with no other overlaps. The columns give counts at each distance.'},
    after:"There are eight distinct people but nine positions across the sample. An implementation can reuse the shared contact’s feature lookup while retaining both links from the two sampled friends."
  },
  {
    id:'maml',topic:1,heading:"Where will each copy land if it starts at five?",
    text:"Two invented tasks want a dial at 2 and 8. Each starts at the same shared value and moves halfway toward its own target. Set the shared dial at 5 and predict what the separate copied dials show after one step.",
    figure:{kind:'grid',label:'Two copies of one starting dial',names:['Task A','Task B'],rows:['Start','Target','Updated'],
      frames:[[[5,5],[null,null],[null,null]],[[5,5],[2,8],[null,null]],[[5,5],[2,8],[3.5,6.5]]],
      captions:["Both task copies start at 5.","The practice reading is 2 for A and 8 for B.","The two adapted dials read 3.5 and 6.5, each 1.5 from its target."],
      note:'A symmetric quadratic example with one adaptation step. Each task updates its own copy.'},
    after:"If held-out observations confirm the same targets, the two squared misses sum to 4.5. Starting at 2 instead would give zero miss for A and a gap of 3 for B, totaling 9. The shared start is graded by the two adapted outcomes."
  },
  {
    id:'matching',topic:1,heading:"How many apples outweigh a pear?",
    text:"The query photo sees three reference images. Its strongest individual match is a pear with 45% of the vote. Two apple references get 30% and 25%. Accumulate each vote by its label, then choose a class.",
    figure:{kind:'bars',label:'Accumulated label support out of 100',names:['Pear','Apple'],frames:[[45,0],[45,30],[45,55]],
      captions:["Pear begins with a single vote share of 45%.","The first apple gives the Apple label 30%.","The second apple contributes 25%, making Apple’s total 55%."],
      note:'Invented normalized attention shares added in sequence. The last frame contains all the evidence.'},
    after:"The nearest reference was the pear, but summing by label puts Apple first. Removing a support example can change everyone’s share because softmax normalizes across all available references."
  },
  {
    id:'proto',topic:1,heading:"Can an outlying shell move the mean past the query?",
    text:"Three invented support coordinates arrive in order: 2, 4 and 12. A query stays at 3. Recompute the prototype after each added reference and see which direction an unusually distant shell pulls it.",
    figure:{kind:'trace',label:'Running class center',names:['2 alone','Add 4','Add 12'],frames:[[2,null,null],[2,3,null],[2,3,6]],
      captions:["With only 2, the prototype is 2.","With 2 and 4, their mean is the query position 3.","Add 12 and the mean moves to (2 + 4 + 12)/3 = 6."],
      note:'One-dimensional teaching coordinates. The curve connects successive averages.'},
    after:"If another class has its center at 5, it becomes closer to the query than the updated center 6. One far reference can change the prediction even when it never becomes the query’s nearest example."
  }
]
