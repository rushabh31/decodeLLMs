export default [
  {
    id:'backprop',topic:2,heading:"Which path determines the weight update?",
    text:"Pretend one adjustable number reaches two predictions via different paths. Measured in the same units of total loss, a tiny increase contributes +3 through path A and −5 through path B. Start at zero and collect both derivatives before deciding which way to move.",
    figure:{
      kind:'trace',label:'Running slope at the dial',names:['Start','Path A','Path B'],
      frames:[[0,null,null],[0,3,null],[0,3,-2]],
      captions:["Before tracing either path, the running sum is zero.","The first path adds +3, so this path by itself would favor a decrease.","The second adds −5. Total slope is −2 and favors an increase."],
      note:'Illustrative slopes. Each segment adds a contribution to the same derivative.'
    },
    after:"At learning rate 0.1, subtracting 0.1 × (−2) raises the weight by 0.2. That direction applies locally; on the next pass, recompute the derivatives before moving again."
  },
  {
    id:'perceptron',topic:3,heading:"How much of a reinforced drawing carries over?",
    text:"A practice drawing activates a vertical stroke detector and a curve detector. Each reinforced connection contributes two points when active. A dot detector is available but receives no reinforcement. Compare the response as the later drawing keeps less of the familiar pattern.",
    figure:{
      kind:'tiles',label:'Points reaching the response',names:['Stroke','Curve','Dot'],
      frames:[[2,2,0],[2,0,0],[0,0,0]],
      captions:["The practice drawing activates both reinforced detectors, contributing four points.","A dotted stroke preserves the stroke response. Only two points reach the trained response.","A dot alone activates neither reinforced detector, so it contributes zero."],
      note:'A simplified overlap experiment. Each colored square contributes one point.'
    },
    after:"A familiar response can survive some change in the image if the new pixels still activate a useful detector. No amount of strengthening a completely silent connection helps on this trial."
  },
  {
    id:'shannon',topic:3,heading:"Why can three replies find one parcel?",
    text:"Take eight equally likely lockers and a clerk whose answers are correct. A “yes” to the first question leaves one half of the lockers. Ask again about half of the group left over, then about one of the final two. Predict how many lockers remain after each reply.",
    figure:{
      kind:'tiles',label:'Lockers still possible',names:['First reply','Second reply','Third reply'],
      frames:[[4,0,0],[4,2,0],[4,2,1]],
      captions:["The first answer rules out half the lockers, leaving four.","The second reply halves the current group again, leaving two.","The third reply picks one locker from that final pair."],
      note:'Only completed replies have colored squares. This example assumes equal probabilities and no errors.'
    },
    after:"Every reply halves the set of possible lockers and reduces the remaining entropy by one bit. Repeating an answer would leave the set of possible lockers unchanged. The quantity describes what the reply resolves, even if the clerk uses a full sentence."
  },
  {
    id:'svm',topic:2,heading:"When does a damaged grain stop costing slack?",
    text:"A damaged grain uses the positive label and a margin edge at +1. Try scores −0.5, +0.5 and +1.5. At each one decide which class the grain would enter, then subtract its signed score from the edge to see how much penalty remains.",
    figure:{
      kind:'trace',label:'Hinge loss as the score rises',names:['−0.5','+0.5','+1.5'],
      frames:[[1.5,null,null],[1.5,0.5,null],[1.5,0.5,0]],
      captions:["At −0.5 the grain is misclassified. The shortfall is 1.5.","At +0.5 the class is correct. There is still a 0.5 shortfall.","At +1.5 the score clears its margin edge. The penalty stays at zero."],
      note:'Three invented scores for a positive example. The height measures the penalty before its cost multiplier.'
    },
    after:"A grain far beyond the edge earns no offsetting negative penalty. A different term on the weight vector rewards wider margins, so the optimizer weighs slack near the boundary against that preference."
  },
  {
    id:'forest',topic:3,heading:"Which votes count when the inspector knows the label?",
    text:"The inspector kept this apple. All four trees vote, but the first two already saw its label in training. To check how an unfamiliar apple might fare, follow the sample history of each tree before counting its prediction.",
    figure:{
      kind:'tokens',label:'Trees eligible for this check',names:['Keep','Keep','Keep','Reject'],
      frames:[[1,1,0,0],[3,3,1,1],[3,3,2,2]],
      captions:["Both trees highlighted first saw this apple while they were growing.","Cross the first two out. Trees 3 and 4 trained on samples that omitted this case.","One eligible tree says keep. The other says reject. This apple’s internal check is tied."],
      note:'An invented four-tree forest. A tick marks eligibility even when the prediction is wrong.'
    },
    after:"All four votes would give keep by 3 to 1. Only two are out of bag, tied 1 to 1. Apply the stated tie rule or collect more eligible votes before comparing with the inspector’s label. For any new training apple, compute eligibility again."
  },
  {
    id:'xgboost',topic:3,heading:"How much miss remains after two shrunken corrections?",
    text:"An invented order took 18 minutes but its base estimate was 10. Suppose a new tree always proposes the full remaining miss for this order, and the learning rate admits half of each proposal. Check which miss the second tree gets to learn.",
    figure:{
      kind:'trace',label:'Predicted delivery time in minutes',names:['Start','Tree 1','Tree 2'],
      frames:[[10,null,null],[10,14,null],[10,14,16]],
      captions:["At the base estimate, the order ran 8 minutes later than predicted.","Admit half of the proposed 8. The running estimate becomes 14 minutes.","The second miss is now 4. Half of it raises the estimate to 16 minutes."],
      note:'A squared-error teaching example with a learning rate of 0.5 and idealized trees.'
    },
    after:"Two minutes remain and a third idealized update would add one. A real leaf provides one correction to multiple orders. A smaller learning rate reduces what an early group correction does to every order, leaving later trees to refine it."
  },
  {
    id:'lottery',topic:2,heading:"Which of the eight connections remain trainable?",
    text:"Save the original starting values of eight wires. Train, remove two low-magnitude wires and reset the other six. After retraining remove half of the survivors. How many entries of the original dense start are needed for the resulting sparse candidate?",
    figure:{
      kind:'tiles',label:'Connections still trainable',names:['Original','Round 1','Round 2'],
      frames:[[8,0,0],[8,6,0],[8,6,3]],
      captions:["All eight wires start trainable.","Two are removed after ranking trained magnitude. Reset the surviving six.","Removing half of the six leaves three original positions and three initial values."],
      note:'Colored tiles count surviving connections at each completed stage. The pruning rates here are illustrative.'
    },
    after:"The two cuts remove two and three wires, not a fixed fraction of eight at every pass. The final density is 3/8. A new training run must still show that this selected start works."
  },
  {
    id:'esl',topic:7,heading:"Which days can set the mean before testing?",
    text:"Take temperatures 10, 14 and 30 on three days. Reserve the third for testing. A predictor uses centered temperatures, so decide which data can determine the mean before applying the subtraction on the test day.",
    figure:{
      kind:'grid',label:'Centering a held-out day',names:['Day 1','Day 2','Test day'],rows:['Degrees','Mean used'],
      frames:[[[10,14,30],[null,null,null]],[[10,14,30],[12,12,null]],[[10,14,30],[12,12,12]]],
      captions:["Hold day 3 back from all preparation calculations.","Only days 1 and 2 set the mean: (10 + 14)/2 = 12.","Apply the mean of 12 to 30. The test input lies 18 degrees above the training center."],
      note:'An invented validation fold. Blank cells mean the preparation step has yet to be applied.'
    },
    after:"Including the held-out day would move the center to 18 and let the evaluation influence its own preprocessing. In every validation fold, fit centering on the training rows and carry the result into its held-out rows."
  },
  {
    id:'dartmouth',topic:5,heading:"What new sequence would test the helper’s rule?",
    text:"Give a learner one practice sequence, 2, 4, 6 followed by 8. A saved answer and a learned add-two rule both account for that one result. Test a different starting value and a descending sequence to see which regularity transfers.",
    figure:{
      kind:'tokens',label:'Tests of the add-two hypothesis',names:['2, 4, 6','5, 7, 9','8, 6, 4'],
      frames:[[2,0,0],[2,2,0],[2,2,3]],
      captions:["The learner answers 8 on the practice sequence.","It also gives 11 after 5, 7, 9. Remembering only the original answer would give 8.","It answers 6 after 8, 6, 4, where following the displayed descending pattern would give 2."],
      note:'A hypothetical research plan inspired by the proposal. Ticks show answers matching our chosen rule.'
    },
    after:"The learner can apply add-two beyond the practice sequence without inferring that some sequences decrease. A more varied set of trials tests how broadly the learned procedure transfers."
  }
]
