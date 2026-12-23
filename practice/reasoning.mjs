export default [
  {
    id:'abstraction',topic:1,heading:"Whose waiting time did the dashboard miss?",
    text:"Twelve people try to book at an invented clinic. Three cannot complete the form and two more never get a booking. The dashboard times completed bookings. Count who reaches the metric after each barrier.",
    figure:{kind:'shares',label:'People included in the measure',names:['Still counted','Form barrier','No booking'],frames:[[12,0,0],[9,3,0],[7,3,2]],
      captions:["At the start, twelve people seek an appointment.","Three cannot submit the form, leaving nine in the booking record.","Two more never book, so seven remain in the waiting-time measurement."],
      note:'An invented clinic. Each step partitions the same twelve people.'},
    after:"Waits among the seven could fall while access for all twelve worsens. Record how many attempts end in booking, alongside the delay for those who did book. A broader study can also ask who was unable to try."
  },
  {
    id:'cards',topic:2,heading:"How many useful flags did the reviewer get?",
    text:"The detector requests eight inspections. Six flags identify items that needed review. An independent audit finds four other items that needed review and passed through. Use the same six successes for the queue question and the missed-damage question.",
    figure:{kind:'tiles',label:'Items behind the two rates',names:['Correct flags','All flags','All needed'],frames:[[6,0,0],[6,8,0],[6,8,10]],
      captions:["Six items were independently confirmed and flagged.","Six of eight flags are useful: 75% precision.","Six out of ten deserving items were flagged: 60% recall."],
      note:'Rows enter in sequence. They are overlapping sets, so adding their sizes would count some items repeatedly.'},
    after:"A reviewer allocating staff may compare the number of useful flags with the queue size. A team measuring missed damage compares useful flags with all deserving items. Show which rate a model card reports."
  },
  {
    id:'cards',topic:3,heading:"What does one corrected label do to accuracy?",
    text:"Two invented tests report 80% accuracy, one on five cases and one on 100. Correct one case that was counted as a success in each. How far apart do the percentages move?",
    figure:{kind:'grid',label:'Effect of one correction',names:['Small set','Large set'],rows:['Tests','Correct','Revised %'],
      frames:[[[5,100],[null,null],[null,null]],[[5,100],[4,80],[null,null]],[[5,100],[4,80],[60,79]]],
      captions:["There are five trials in one test and 100 in the other.","Four and eighty correct labels respectively both produce 80%.","Move one success to a failure. The revised rates are 60% and 79%."],
      note:'A sensitivity check on invented counts. The last row gives percentages after the correction.'},
    after:"One result moves the small test’s score by 20 points and the large test’s by 1. Show the counts and uncertainty method. A larger test can still misrepresent the conditions where the model is used."
  },
  {
    id:'cot',topic:5,heading:"Which wrong event can a correct final total hide?",
    text:"The shop records eight lamps, sells three and receives two. A written solution uses different quantities: it says four were sold and three arrived. Follow the actual and mistaken totals to find when they disagree.",
    figure:{kind:'grid',label:'Lamps left after each event',names:['Start','Sale','Delivery'],rows:['Record','Solution'],
      frames:[[[8,null,null],[8,null,null]],[[8,5,null],[8,4,null]],[[8,5,7],[8,4,7]]],
      captions:["Both accounts start at eight lamps.","The record drops to five and the written solution to four.","The incorrect extra arrival brings the written solution back to the right final total of seven."],
      note:'A constructed arithmetic problem. The lower row is a written explanation we can check.'},
    after:"Checking stock immediately after the sale would expose the error missed by final-answer scoring. A written trace supplies intermediate claims to verify. It need not faithfully report the model’s internal computation."
  },
  {
    id:'datasheets',topic:2,heading:"What does a count of twelve recordings omit?",
    text:"Twelve clips come from just three speakers. Imagine three ways that those clips could be distributed. Write the number of speakers and clips separately before using the collection to test recognition of unfamiliar voices.",
    figure:{kind:'shares',label:'Recordings by speaker',names:['A','B','C'],frames:[[4,4,4],[6,4,2],[9,2,1]],
      captions:["An even set gives 4 clips per speaker.","A second set gives A 6, B 4 and C 2.","A supplies 9 of 12 in the most uneven mix."],
      note:'Three possible datasets of equal size. The frames compare compositions rather than changes to one recording.'},
    after:"Two clips from one person can share clues that are absent from another voice. Group by speaker before splitting if the goal is testing unfamiliar speakers. Record contributor and clip counts together in the datasheet."
  },
  {
    id:'mythos',topic:2,heading:"Can the traveler check a score by hand?",
    text:"An invented gate awards 2 points for a ticket, subtracts 1 for an expired pass and adds 3 for a reservation. With all three present, replay the score and see if the traveler reaches the threshold of four.",
    figure:{kind:'trace',label:'Running score for one traveler',names:['Ticket','Expired pass','Reservation'],frames:[[2,null,null],[2,1,null],[2,1,4]],
      captions:["The ticket earns 2 points.","Subtract one for the expired pass, leaving 1.","Add 3 for the reservation. At 4 the rule accepts."],
      note:'A toy decision rule that fits on one line. The plotted points show a manual execution.'},
    after:"The completed score establishes that the computation is traceable in this example. The rule’s treatment of an expired pass is a policy decision."
  },
  {
    id:'mythos',topic:3,heading:"Which case distinguishes two candidate rules?",
    text:"One invented gate admits anyone with a ticket. Another looks for a reservation. The observed travelers so far have either both or neither. Find a case where the two rules make different predictions.",
    figure:{kind:'grid',label:'Predictions from two candidate rules',names:['Both','Neither','Ticket only'],rows:['Ticket','Booking'],
      frames:[[[1,null,null],[1,null,null]],[[1,0,null],[1,0,null]],[[1,0,1],[1,0,0]]],
      captions:["Both rules accept a traveler with both documents.","Both reject a traveler with neither. Those two outcomes leave the explanations tied.","A ticket alone is enough for one rule and insufficient for the other."],
      note:'One denotes acceptance and zero denotes rejection. The examples are invented.'},
    after:"The ticket-only case breaks the pattern in the observed travelers. A difference in predictions is what makes this case informative."
  },
  {
    id:'rag',topic:2,heading:"Can a shop leaflet beat the museum hours?",
    text:"We search for when a museum’s galleries close. Two invented hits come back: a heavily favored shop leaflet and a page listing the gallery hours. BART has already written “closes at” and is considering the next token “six.” Which passage supplies more of the mixed score?",
    figure:{kind:'grid',label:'Support for the token “six”',names:['Shop','Gallery'],rows:['Retrieval','Answer','Product'],
      frames:[[[0.8,0.2],[null,null],[null,null]],[[0.8,0.2],[0.1,0.9],[null,null]],[[0.8,0.2],[0.1,0.9],[0.08,0.18]]],
      captions:["The shop leaflet receives 0.8 of the search weight; the gallery page gets 0.2.","The gallery page makes “six” much more likely, at 0.9 compared with 0.1 for the shop.","Multiply down each column. The two contributions are 0.08 and 0.18."],
      note:'Invented probabilities for a two-passage mixture and a single answer token.'},
    after:"The two retained passages give “six” probability 0.26. The gallery produces 0.18 ÷ 0.26 ≈ 69% of that total. With only the top hit retained, the gallery would contribute zero. Checking whether the posted hours are current still requires a look at the source."
  },
  {
    id:'shades',topic:2,heading:"When do equal counts imply unequal risk?",
    text:"One group has two errors in ten images and another has two in ninety. The counts agree. Compute each rate from its own group, then combine the groups for the overall number.",
    figure:{kind:'grid',label:'Error rates by group',names:['A','B','All'],rows:['Errors','Images','Rate %'],
      frames:[[[2,2,4],[null,null,null],[null,null,null]],[[2,2,4],[10,90,100],[null,null,null]],[[2,2,4],[10,90,100],[20,2.22,4]]],
      captions:["Both groups record two mistakes.","Only 10 of the 100 images are in A. The other 90 are in B.","A has 20% error, B about 2.22% and the combined rate is 4%."],
      note:'Invented audit counts, separate from the product results in the paper. The second rate is rounded.'},
    after:"The pooled rate is close to B because most images are in B. A’s estimate changes by ten percentage points if one label judgment changes. Reporting the group counts alongside the disparity makes that sensitivity visible."
  },
  {
    id:'l2l',topic:1,heading:"Does the best last step win a trajectory comparison?",
    text:"The two toy optimizers begin at loss six. The fast one drops early and stalls, and the steady one keeps improving. Add losses after each of the three steps, then compare that winner with the winner if you grade only the last step.",
    figure:{kind:'grid',label:'Loss after each update',names:['First','Second','Third'],rows:['Fast','Steady'],
      frames:[[[2,null,null],[5,null,null]],[[2,2,null],[5,3,null]],[[2,2,2],[5,3,1]]],
      captions:["Fast reaches 2 and steady reaches 5.","Fast stays at 2. Steady falls to 3.","Steady finishes at 1, but its path sums to 9. Fast’s path sums to 6."],
      note:'A toy training history. Lower loss is better, and the starting value is common to both rules.'},
    after:"Equal weight on every measured step favors fast. A final-only objective favors steady. The outer loss specifies when progress along the trajectory is worth rewarding."
  },
  {
    id:'meta-lstm',topic:2,heading:"What if the update stays fixed and retention changes?",
    text:"Start with one invented learner weight of eight. Keep the learned correction fixed at −2. Change only the fraction of the prior weight that survives before applying the correction.",
    figure:{kind:'grid',label:'Retaining and updating a weight',names:['Keep all','Keep ¾','Keep ½'],rows:['Kept','New value'],
      frames:[[[8,null,null],[6,null,null]],[[8,6,null],[6,4,null]],[[8,6,4],[6,4,2]]],
      captions:["Full retention gives 8 − 2 = 6.","Three quarters retained gives 6 − 2 = 4.","Half retained gives 4 − 2 = 2."],
      note:'Simplified gate settings for one coordinate. Full retention is shown as a limiting case.'},
    after:"A learned optimizer can change the persistence of old weights as well as the direction and size of the new correction. A usual fixed-rate step keeps the full old weight and scales only the gradient."
  }
]
