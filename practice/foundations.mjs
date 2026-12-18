export default [
  {
    id:'backprop',topic:2,heading:'Should a shared dial turn left or right?',
    text:'Imagine a dial feeding two displays. Turning it up a tiny amount makes one display more accurate but the other less accurate. To choose a direction, measure both changes in the same units of total error. A slope tells us how quickly that error changes as the dial increases.\nSuppose the first path contributes +3 and the second contributes −5. Follow the running sum from zero. Does counting one vote from each display give enough information?',
    figure:{
      kind:'trace',label:'Running slope at the dial',names:['Start','Path A','Path B'],
      frames:[[0,null,null],[0,3,null],[0,3,-2]],
      captions:['Before following either path, the accumulated slope is zero.','Path A adds 3. Acting on this path alone would turn the dial down.','Path B adds −5. The sum falls to −2, so a small increase now looks helpful.'],
      note:'Illustrative slopes. Each segment adds a contribution to the same derivative.'
    },
    after:'With a learning rate of 0.1, subtracting 0.1 × (−2) increases the dial by 0.2. The sign guides the direction near the current setting. After moving, the displays can respond differently, so the next step needs fresh slopes.'
  },
  {
    id:'perceptron',topic:3,heading:'Can a changed picture reuse a learned response?',
    text:'Give three detectors a simple job. One responds to a vertical stroke, another to a curve and the third to a dot. A practice drawing activates the first two. Suppose reinforcement leaves each of those active detectors with a connection worth two points to one response. The unused detector still contributes zero.\nNow change the drawing. Watch which learned connections can still carry a signal.',
    figure:{
      kind:'tiles',label:'Points reaching the response',names:['Stroke','Curve','Dot'],
      frames:[[2,2,0],[2,0,0],[0,0,0]],
      captions:['The practice drawing triggers both learned connections and brings four points.','A dotted stroke keeps one familiar feature. The dot adds no learned points, so two arrive.','A dot on its own shares neither reinforced feature and brings zero points.'],
      note:'A simplified overlap experiment. Each colored square contributes one point.'
    },
    after:'If the response requires at least two points, both of the first two drawings trigger it. Raise the threshold to three and only the practice drawing qualifies. Overlap supplies evidence, while the response rule determines how much evidence is enough.'
  },
  {
    id:'shannon',topic:3,heading:'How many questions locate a parcel?',
    text:'A parcel is in one of eight equally likely lockers. A clerk gives truthful yes-or-no answers. First ask whether the locker is in the left half, then whether it is in the upper half of the remaining group. Finally ask which of the two remaining lockers holds the parcel.\nWatch how many choices survive each reply. Each time the group halves, you learn one bit.',
    figure:{
      kind:'tiles',label:'Lockers still possible',names:['First reply','Second reply','Third reply'],
      frames:[[4,0,0],[4,2,0],[4,2,1]],
      captions:['Starting with eight lockers, the first reply leaves four.','The second reply cuts four possibilities to two.','One last answer leaves a single locker. Three balanced questions locate the parcel.'],
      note:'Only completed replies have colored squares. This example assumes equal probabilities and no errors.'
    },
    after:'A long sentence that repeats the first answer leaves all four lockers possible. A single “yes” to a fresh balanced question halves the search space. This is why the length of a message alone tells you so little about the uncertainty it resolves.'
  },
  {
    id:'svm',topic:2,heading:'When is a correct prediction still costly?',
    text:'Take an example whose correct label is positive. Its signed score is positive on the correct side of the dividing line. A score of 1 reaches the desired margin. Below that, a training penalty called hinge loss charges the shortfall.\nMove the example from a score of −0.5 to +0.5 and finally to +1.5. Before the last move, predict whether the penalty is already zero.',
    figure:{
      kind:'trace',label:'Hinge loss as the score rises',names:['−0.5','+0.5','+1.5'],
      frames:[[1.5,null,null],[1.5,0.5,null],[1.5,0.5,0]],
      captions:['A score of −0.5 lies on the wrong side. The shortfall from 1 is 1.5.','At +0.5 the label is correct, but half a unit of shortfall remains.','At +1.5 the point clears the margin. The loss stops at zero.'],
      note:'Three invented scores for a positive example. The height measures the penalty before its cost multiplier.'
    },
    after:'Moving this last point farther away cannot earn a negative penalty. That flat part of the rule lets the model focus on examples near the boundary or across it, while the separate penalty on weight size encourages a wider margin.'
  },
  {
    id:'forest',topic:3,heading:'Who gets to vote on a familiar apple?',
    text:'Four trees each predict whether to keep an apple. We know the inspector kept it. The first two trees saw that apple while growing. The other two trained on samples that happened to leave it out. Which votes would give us a fairer check on predicting an unseen apple?',
    figure:{
      kind:'tokens',label:'Trees eligible for this check',names:['Keep','Keep','Keep','Reject'],
      frames:[[1,1,0,0],[3,3,1,1],[3,3,2,2]],
      captions:['Trees 1 and 2 both trained on this apple. They may remember its label.','Cross out those two votes and inspect the trees that missed the apple.','Trees 3 and 4 qualify. One votes keep and the other reject.'],
      note:'An invented four-tree forest. A tick marks eligibility even when the prediction is wrong.'
    },
    after:'All four votes together give three keeps out of four. The out-of-bag check has one keep out of two, a tie. Use a specified tie rule or grow more trees. When you test the next apple, check the training samples all over again because a different set of trees may be eligible.'
  },
  {
    id:'xgboost',topic:3,heading:'Why leave some of a correction for later?',
    text:'A first estimate says a delivery takes 10 minutes. The measured time is 18. Imagine each new tree can supply exactly the remaining error for this example, but the learning rate allows only half of that correction into the running prediction. What will two trees achieve?',
    figure:{
      kind:'trace',label:'Predicted delivery time in minutes',names:['Start','Tree 1','Tree 2'],
      frames:[[10,null,null],[10,14,null],[10,14,16]],
      captions:['The first estimate is 10 minutes, eight short of the measured time.','Tree 1 proposes eight more minutes. Half of eight raises the prediction to 14.','Tree 2 sees a gap of four. Adding half of four gives 16 minutes.'],
      note:'A squared-error teaching example with a learning rate of 0.5 and idealized trees.'
    },
    after:'A third update under the same rule would add one minute. A real tree assigns one correction to a group of deliveries. Holding back part of its proposal gives later trees room to separate deliveries that need different adjustments.'
  },
  {
    id:'lottery',topic:2,heading:'Which weights survive two pruning rounds?',
    text:'Mark eight adjustable connections on a sheet and keep a copy of their starting values. After training, suppose you remove the two smallest connections by absolute value. Reset the survivors to their original starting values and train again. This time remove half of the remaining connections.',
    figure:{
      kind:'tiles',label:'Connections still trainable',names:['Original','Round 1','Round 2'],
      frames:[[8,0,0],[8,6,0],[8,6,3]],
      captions:['All eight connections begin available for learning.','Removing two connections leaves six to reset and retrain.','Half of those six remain. The final network uses three of the original eight.'],
      note:'Colored tiles count surviving connections at each completed stage. The pruning rates here are illustrative.'
    },
    after:'Three of eight means 37.5% survived. To isolate the role of initialization, keep exactly those three positions and try fresh random values there. Compare how fast and how well the two versions learn under the same training budget.'
  },
  {
    id:'esl',topic:7,heading:'Could the test answer travel through an average?',
    text:'Suppose three days have temperatures of 10, 14 and 30 degrees. The third day is held out for evaluation. A common way to prepare an input is to subtract the average of the training values. Which average should you carry into the test?',
    figure:{
      kind:'grid',label:'Centering a held-out day',names:['Day 1','Day 2','Test day'],rows:['Degrees','Mean used'],
      frames:[[[10,14,30],[null,null,null]],[[10,14,30],[12,12,null]],[[10,14,30],[12,12,12]]],
      captions:['Set aside day 3 before estimating the center of the input.','The training average is (10 + 14) ÷ 2, or 12 degrees.','Carry 12 into the test column. Day 3 sits 18 degrees above that center.'],
      note:'An invented validation fold. Blank cells mean the preparation step has yet to be applied.'
    },
    after:'Averaging all three days gives 18. That would move the training inputs in response to information from a day you planned to keep unseen. Even with rental counts hidden, that preprocessing step has learned about the test data. Fit it again inside every new training fold.'
  },
  {
    id:'dartmouth',topic:5,heading:'How could you tell a rule from a memorized list?',
    text:'Imagine proposing a machine that learns to complete sequences. Show it 2, 4, 6 followed by 8. Both a table of remembered answers and a program that adds two can pass that demonstration. Design another question where those explanations predict different behavior.',
    figure:{
      kind:'tokens',label:'Tests of the add-two hypothesis',names:['2, 4, 6','5, 7, 9','8, 6, 4'],
      frames:[[2,0,0],[2,2,0],[2,2,3]],
      captions:['The machine supplies 8 for the example used in practice.','It also supplies 11 for an unseen starting value. Simple recall of the first list is insufficient.','On a descending list it supplies 6 instead of the intended 2. The learned rule has a boundary.'],
      note:'A hypothetical research plan inspired by the proposal. Ticks show answers matching our chosen rule.'
    },
    after:'You could now distinguish “always add two” from “continue the most recent difference” with more descending lists. This is the useful part of designing a test before running it. A failure can tell the next investigator exactly which explanation to question.'
  }
]
