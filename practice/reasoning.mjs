export default [
  {
    id:'abstraction',topic:1,heading:'Who disappears before a waiting-time score is calculated?',
    text:'Imagine twelve people try to book a clinic appointment. Three cannot use the online form. Two more submit it but never receive a booking. A dashboard measures waiting time only for completed bookings. Who is represented by its average?',
    figure:{kind:'shares',label:'People included in the measure',names:['Still counted','Form barrier','No booking'],frames:[[12,0,0],[9,3,0],[7,3,2]],
      captions:['Start with all twelve people who sought care.','The form excludes three before they enter the booking records.','Two more receive no appointment. The dashboard describes only seven of the twelve.'],
      note:'An invented clinic. Each step partitions the same twelve people.'},
    after:'A shorter recorded wait could coincide with more people being turned away. Track successful bookings out of all attempts alongside the delay among successful applicants. Even then, asking who never tried to apply can reveal another boundary.'
  },
  {
    id:'cards',topic:2,heading:'Which question does the denominator answer?',
    text:'Imagine a detector flags eight items for review. Six really need review. A separate audit finds four more items that needed review but received no flag. Use the same six successes to answer two questions about the detector.',
    figure:{kind:'tiles',label:'Items behind the two rates',names:['Correct flags','All flags','All needed'],frames:[[6,0,0],[6,8,0],[6,8,10]],
      captions:['Six correct flags appear in both calculations.','Of eight flags, six are useful. Precision is six eighths, or 75%.','Ten items needed review. Finding six means recall is 60%.'],
      note:'Rows enter in sequence. They are overlapping sets, so adding their sizes would count some items repeatedly.'},
    after:'A reviewer budgeting staff time may care how many flags are useful. A person relying on the detector may first ask how many serious cases it misses. Record the question next to the rate on the card.'
  },
  {
    id:'cards',topic:3,heading:'Does the same percentage mean the same certainty?',
    text:'Two evaluations each report 80% correct. One tested five examples and the other tested a hundred. Imagine discovering that one result counted as correct in each study should be scored as wrong.',
    figure:{kind:'grid',label:'Effect of one correction',names:['Small set','Large set'],rows:['Tests','Correct','Revised %'],
      frames:[[[5,100],[null,null],[null,null]],[[5,100],[4,80],[null,null]],[[5,100],[4,80],[60,79]]],
      captions:['The test sets contain five and one hundred cases.','Four out of five and eighty out of a hundred give the same initial rate.','Change one success to a failure. The revised scores are 60% and 79%.'],
      note:'A sensitivity check on invented counts. The last row gives percentages after the correction.'},
    after:'One case moves the small score by twenty percentage points and the large score by one. Report counts and uncertainty so a reader can judge the precision of the comparison. More observations alone cannot fix a systematically unrepresentative sample.'
  },
  {
    id:'cot',topic:5,heading:'Can the right total hide two wrong steps?',
    text:'A shop has eight lamps. It sells three and receives two. The correct stock is seven. A written solution instead says that four were sold and three arrived. Follow both running totals and pause just before the end.',
    figure:{kind:'grid',label:'Lamps left after each event',names:['Start','Sale','Delivery'],rows:['Record','Solution'],
      frames:[[[8,null,null],[8,null,null]],[[8,5,null],[8,4,null]],[[8,5,7],[8,4,7]]],
      captions:['Both accounts start with eight lamps.','The record leaves five, but the solution leaves four. The first error is visible.','The extra invented arrival cancels the earlier error. Both totals finish at seven.'],
      note:'A constructed arithmetic problem. The lower row is a written explanation we can check.'},
    after:'Ask what the stock was immediately after the sale. That question exposes the disagreement a final-answer check misses. Inspecting the written steps can reveal errors while still leaving open how the model actually reached its answer.'
  },
  {
    id:'datasheets',topic:2,heading:'Why count contributors as well as recordings?',
    text:'A collection has twelve voice recordings from three people. If the collector describes only the clip count, a future user may assume the voices have similar representation. Count what each person contributed before planning a test on unfamiliar speakers.',
    figure:{kind:'shares',label:'Recordings by speaker',names:['A','B','C'],frames:[[4,4,4],[6,4,2],[9,2,1]],
      captions:['An even split would give four recordings per person.','A different twelve-clip collection could have six, four and two.','In the most uneven collection, one person supplies nine of twelve recordings.'],
      note:'Three possible datasets of equal size. The frames compare compositions rather than changes to one recording.'},
    after:'If clips from the same speaker appear in training and testing, a system might exploit a familiar voice. A datasheet can record contributor counts, the grouping rule used for the split and which identities or groups cannot be reliably distinguished.'
  },
  {
    id:'mythos',topic:2,heading:'Can a person reproduce the decision?',
    text:'A scorecard awards two points for a valid ticket, subtracts one for an expired pass and adds three for a confirmed reservation. Imagine all three conditions are present. Compute the score before reading the outcome. The rule accepts scores of four or more.',
    figure:{kind:'trace',label:'Running score for one traveler',names:['Ticket','Expired pass','Reservation'],frames:[[2,null,null],[2,1,null],[2,1,4]],
      captions:['The valid ticket contributes two points.','The expired pass removes one point. The total falls to one.','The confirmed reservation brings the total to four. The rule accepts the traveler.'],
      note:'A toy decision rule that fits on one line. The plotted points show a manual execution.'},
    after:'You have tested whether you can simulate this rule on a case. Deciding whether an expired pass should matter when a traveler already has a valid ticket requires a different argument about the policy.'
  },
  {
    id:'mythos',topic:3,heading:'Could two explanations fit the same predictions?',
    text:'One rule accepts any traveler with a ticket. Another accepts anyone with a reservation. Suppose the only people observed so far either have both or have neither. Which new case would distinguish the rules?',
    figure:{kind:'grid',label:'Predictions from two candidate rules',names:['Both','Neither','Ticket only'],rows:['Ticket','Booking'],
      frames:[[[1,null,null],[1,null,null]],[[1,0,null],[1,0,null]],[[1,0,1],[1,0,0]]],
      captions:['Both rules accept the traveler who has both documents.','Both rules reject the traveler who has neither. Agreement still leaves the rule uncertain.','With a ticket alone, one rule accepts and the other rejects.'],
      note:'One denotes acceptance and zero denotes rejection. The examples are invented.'},
    after:'A simple explanation can agree perfectly with a complex system on every observed example. Test a plausible case where competing explanations disagree before relying on one explanation to predict a change.'
  },
  {
    id:'rag',topic:2,heading:'Which passage contributed most to the answer?',
    text:'Two passages are retrieved for a question about a museum closing time. The first is more likely to be selected, but it describes the gift shop. The second explicitly lists gallery hours. Suppose the answer is a single token. Multiply each retrieval share by the chance of that token given the passage.',
    figure:{kind:'grid',label:'Support for the token “six”',names:['Shop','Gallery'],rows:['Retrieval','Answer','Product'],
      frames:[[[0.8,0.2],[null,null],[null,null]],[[0.8,0.2],[0.1,0.9],[null,null]],[[0.8,0.2],[0.1,0.9],[0.08,0.18]]],
      captions:['The shop passage receives four times the retrieval weight of the gallery passage.','With the gallery passage, the answer token has a much higher chance.','Multiplying down the columns gives 0.08 and 0.18. The gallery contributes more.'],
      note:'Invented probabilities for a two-passage mixture and a single answer token.'},
    after:'Adding the products gives 0.26. If we had kept only the top search result, this example would have lost the most useful evidence. The mixture still cannot verify whether the published gallery hours are current.'
  },
  {
    id:'shades',topic:2,heading:'What does a single overall rate conceal?',
    text:'Suppose a classifier makes two errors among ten images in one group and two among ninety in another. The count of errors is identical. Which group has the higher chance of an error within this sample?',
    figure:{kind:'grid',label:'Error rates by group',names:['A','B','All'],rows:['Errors','Images','Rate %'],
      frames:[[[2,2,4],[null,null,null],[null,null,null]],[[2,2,4],[10,90,100],[null,null,null]],[[2,2,4],[10,90,100],[20,2.22,4]]],
      captions:['Two errors in each group add up to four mistakes.','The groups have very different sizes. Only ten of the hundred images belong to A.','The overall error is 4%. Group A has 20% and B has about 2.22%.'],
      note:'Invented audit counts, separate from the product results in the paper. The second rate is rounded.'},
    after:'The overall number sits close to group B because that group supplies nine tenths of the examples. With only ten images in A, changing one judgment also moves its rate by ten percentage points. Report both the disparity and the small count.'
  },
  {
    id:'l2l',topic:1,heading:'Which optimizer would you teach from this run?',
    text:'Two update rules train identical small models. Both start with a loss of six. One makes rapid progress and then stalls. The other improves slowly but ends lower. Choose a winner first by final loss and then by adding losses across the run.',
    figure:{kind:'grid',label:'Loss after each update',names:['First','Second','Third'],rows:['Fast','Steady'],
      frames:[[[2,null,null],[5,null,null]],[[2,2,null],[5,3,null]],[[2,2,2],[5,3,1]]],
      captions:['The fast rule cuts the loss to two while the steady rule reaches five.','The fast rule stalls. The steady rule continues down to three.','The steady rule finishes at one, but its three losses sum to nine against six.'],
      note:'A toy training history. Lower loss is better, and the starting value is common to both rules.'},
    after:'An outer objective that gives all three updates equal weight favors the fast rule. Giving only the final update weight favors the steady one. Teaching an optimizer involves deciding when useful progress should count.'
  },
  {
    id:'meta-lstm',topic:2,heading:'How much of an old weight should survive?',
    text:'Suppose one classifier weight starts at eight. A learned gate decides what fraction of it to retain before applying a new correction of −2. Keep that correction fixed and vary only the retention gate.',
    figure:{kind:'grid',label:'Retaining and updating a weight',names:['Keep all','Keep ¾','Keep ½'],rows:['Kept','New value'],
      frames:[[[8,null,null],[6,null,null]],[[8,6,null],[6,4,null]],[[8,6,4],[6,4,2]]],
      captions:['Keep all eight units and subtract two. The new weight is six.','Retain three quarters of eight. Six minus two gives four.','Retain half. Four minus two leaves two.'],
      note:'Simplified gate settings for one coordinate. Full retention is shown as a limiting case.'},
    after:'A change in the final weight can come from retaining less of the previous value, changing the size of the correction, or both. Separating the two operations helps explain how a learned update can behave differently from a fixed learning rate.'
  }
]
