export default [
  {
    id:'attention',topic:2,heading:"What can a smaller share carry?",
    text:"Compare three invented input positions in one head. The first gets the greatest share, 60%. The second receives half as much, 30%, but its first value coordinate is 4, while the first position’s coordinate is 1. Predict the larger contribution and then multiply down the columns.",
    figure:{kind:'grid',label:'Contributions to one coordinate',names:['Place A','Place B','Place C'],rows:['Share','Value','Product'],
      frames:[[[0.6,0.3,0.1],[null,null,null],[null,null,null]],[[0.6,0.3,0.1],[1,4,2],[null,null,null]],[[0.6,0.3,0.1],[1,4,2],[0.6,1.2,0.2]]],
      captions:["The shares 0.6, 0.3 and 0.1 add to 1. A has the strongest weight.","The first coordinate in B is 4. A supplies 1 and C supplies 2.","B supplies 0.3 × 4 = 1.2. A contributes 0.6 and C contributes 0.2."],
      note:'A small invented head. Each row uses its own units. Read the numbers down a column to follow the multiplication.'},
    after:"Add the contributions and you get 2.0 in this coordinate. A different coordinate can favor a different position with these same weights. To reconstruct the contextual row, you need both the attention shares and the values."
  },
  {
    id:'bert',topic:4,heading:"When is York a good answer?",
    text:"The passage says “Mira boarded the train at York.” Begin with “Where did Mira get off?” York is the best available location span, with a toy score of 7. Now include the no-answer choice, scored at 9. Finally switch the question from getting off to boarding.",
    figure:{kind:'bars',label:'Candidate answer scores',names:['York','No answer'],frames:[[7,0],[7,9],[11,9]],
      captions:["York leads among passage spans, with score 7.","At a zero threshold, no-answer wins 9 to 7. The text supplies only a departure location.","Asking where Mira boarded raises the span score to 11, enough to beat no-answer."],
      note:'Illustrative scores, with the second option hidden as zero in the first step. The threshold can be tuned on development examples.'},
    after:"Keep the subtraction in one direction to interpret the threshold. No-answer minus best span is +2 for the unsupported question and −2 when the question asks about the stated boarding location."
  },
  {
    id:'elmo',topic:2,heading:"How far does the feature move toward the upper layer?",
    text:"For one invented word, the lower layer contributes 2 in a coordinate and the upper layer contributes 6. Start with three of four parts from the lower layer. Then give the upper layer more influence while keeping γ at 1.",
    figure:{kind:'shares',label:'Layer shares out of four parts',names:['Lower','Higher'],frames:[[3,1],[2,2],[1,3]],
      captions:["Three lower parts and one upper part give (3 × 2 + 6) ÷ 4 = 3.","Equal shares give (2 × 2 + 2 × 6) ÷ 4 = 4.","With three upper parts, (2 + 3 × 6) ÷ 4 = 5."],
      note:'Two layers stand in for the full set. The strip shows mixing weights, while the captions compute a feature.'},
    after:"The mixed coordinate approaches 6 as the upper layer gets more of the weight. A different task can choose different proportions while retaining the same underlying language model."
  },
  {
    id:'elmo',topic:1,heading:"What moves when “bat” stays in place?",
    text:"Use the same equal blend for “the bat flew” and “the bat cracked.” The invented lower layer returns 2 for both. The top layer supplies a coordinate that is stronger when the surrounding words suggest a living thing.",
    figure:{kind:'grid',label:'A feature for two uses of bat',names:['Flew','Cracked'],rows:['Lower','Higher','Blend'],
      frames:[[[2,2],[null,null],[null,null]],[[2,2],[6,0],[null,null]],[[2,2],[6,0],[4,1]]],
      captions:["The lower coordinate is 2 for both occurrences.","The top layer returns 6 with “flew” and 0 with “cracked.”","Equal weighting now gives (2 + 6) ÷ 2 = 4 or (2 + 0) ÷ 2 = 1."],
      note:'Invented coordinates illustrate context dependence. Real features can distribute a distinction across many coordinates.'},
    after:"The blend rule stayed fixed. Evidence from the two sentences made its inputs change. Actual language models can represent distinctions in many coordinates at once."
  },
  {
    id:'glove',topic:1,heading:"Which clue distinguishes steam from ice?",
    text:"Give the ice and steam rows the same total count of contexts. Compare “hot” with “water.” For each clue, use those equal denominators to find the ratio of steam’s rate to ice’s rate from the pair counts.",
    figure:{kind:'grid',label:'Context counts and ratios',names:['Hot','Water'],rows:['Steam','Ice','Ratio'],
      frames:[[[12,20],[null,null],[null,null]],[[12,20],[3,20],[null,null]],[[12,20],[3,20],[4,1]]],
      captions:["The steam row contains 12 observations of hot and 20 of water.","The ice row contains 3 observations of hot and 20 of water.","Hot gives rate ratio 4, while water gives 1. Hot better separates these targets."],
      note:'Invented counts with equal totals allow the raw ratios to stand in for ratios of conditional probabilities.'},
    after:"“Water” can help identify a shared subject while saying little about which row you chose. If the row totals differ, divide each cell by its own row total before comparing the two clues."
  },
  {
    id:'glove',topic:1,heading:"What if steam was four times as common?",
    text:"Hold the counts of “hot” at 12 for steam and 3 for ice. Now give steam 80 observed contexts and ice 20. Which clue would a new observation supply once we account for the different totals?",
    figure:{kind:'grid',label:'Hot per hundred opportunities',names:['Steam','Ice'],rows:['Hits','Chances','Rate %'],
      frames:[[[12,3],[null,null],[null,null]],[[12,3],[80,20],[null,null]],[[12,3],[80,20],[15,15]]],
      captions:["The count comparison still gives 12 to 3.","Read the number of contexts in each row. There are four times as many for steam.","Steam’s 12 ÷ 80 and ice’s 3 ÷ 20 both give 15%."],
      note:'Illustrative context totals. A blank cell means the quantity has yet to be introduced.'},
    after:"The conditional ratio is one. A difference in raw counts can come entirely from having more opportunities to see a clue."
  },
  {
    id:'gpt2',topic:3,heading:"Can the door ending make “key” beat “bag”?",
    text:"Fill the gap in “She picked up the ___ and unlocked the door.” The invented next-token predictor favors bag 0.60 to key 0.40 from the left prefix. Insert the candidates in separate prefixes and score the whole rest of the sentence to use evidence from the ending.",
    figure:{kind:'grid',label:'Probability of the whole continuation',names:['Bag','Key'],rows:['First %','Rest %','Joint %'],
      frames:[[[60,40],[null,null],[null,null]],[[60,40],[10,75],[null,null]],[[60,40],[10,75],[6,30]]],
      captions:["From the left alone, bag leads 0.60 to 0.40.","The remaining words score 0.10 given bag and 0.75 given key.","Multiply along each path. Bag scores 0.06 and key 0.30."],
      note:'Toy probabilities for two candidate continuations. The second row scores the entire remaining phrase given that choice.'},
    after:"The right-hand phrase was never visible to the predictor when it scored the gap token. It changes the final ranking through the later conditional probabilities on each completed path."
  },
  {
    id:'gpt3',topic:5,heading:"Would a new label convention change the same answer?",
    text:"Invent a test for in-context learning. The question always asks for the label of “I loved it.” First show examples pairing praise with circles and complaints with squares. Then reverse the labels without changing anything else. What would a model have to output to pass both?",
    figure:{kind:'tokens',label:'Expected label for “I loved it”',names:['Circle','Square'],frames:[[1,1],[2,3],[3,2]],
      captions:["Without demonstrations, both labels are possible conventions.","The first demonstrations assign praise to circle. The expected answer becomes circle.","After the reversal, square is the expected answer to the same question."],
      note:'Ticks show the answers required by the invented task. This is a proposed test, with no model accuracy implied.'},
    after:"A system that always outputs circle can pass the first trial and fail the second. Try both sentiments and several phrasings to check whether outputs consistently follow the supplied mapping."
  },
  {
    id:'lora',topic:3,heading:"How does four-by-six become four plus six?",
    text:"A frozen layer maps four inputs to six outputs. It keeps its original 24 weights. A rank-one branch makes one intermediate number and uses it to compute a correction with six entries. Count the two sets of trainable coefficients.",
    figure:{kind:'tiles',label:'Parameters in two small factors',names:['Collect','Distribute','Total'],
      frames:[[4,0,0],[4,6,0],[4,6,10]],
      captions:["The collecting factor has four weights, one per input.","The expanding factor has six weights, one per output.","The rank-one branch trains 4 + 6 = 10 weights."],
      note:'A small rank-one example without biases. The last row summarizes the first two.'},
    after:"An adapter for another task stores ten independent values for this invented layer. The frozen 24 still supply the base computation."
  },
  {
    id:'lora',topic:2,heading:"When do the factors cost more than a full update?",
    text:"Keep the same four inputs and six outputs. Every additional intermediate coordinate needs four coefficients to read the input and six to expand the result. Compare the resulting counts with a direct update of all 24 weights.",
    figure:{kind:'trace',label:'Trainable values as rank increases',names:['Rank 1','Rank 2','Rank 3'],frames:[[10,null,null],[10,20,null],[10,20,30]],
      captions:["Rank one needs 10 entries.","Rank two needs 20, four fewer than an unfactored update.","Rank three needs 30, already six more than the full matrix."],
      note:'Counts for an invented 6 by 4 block. Larger real layers have different break-even ranks.'},
    after:"Here low rank saves entries only for integer ranks below 2.4. Wider layers have other break-even ranks. Validation on the adapted task is needed to tell whether a small rank contains enough useful directions."
  },
  {
    id:'word2vec',topic:3,heading:"How often is “ball” close enough to teach “dog”?",
    text:"In “a small dog chased the ball,” the three words to the right of “dog” sit one, two and three positions away. Suppose the skip-gram radius is sampled uniformly from 1, 2 and 3. Count how often each right-hand word qualifies across the three possible radii.",
    figure:{kind:'tiles',label:'Inclusions across three radii',names:['Chased','The','Ball'],frames:[[1,0,0],[2,1,0],[3,2,1]],
      captions:["Radius one includes “chased.”","Radius two includes “chased” again and adds “the.”","Radius three adds “ball.” The counts across the possibilities are 3, 2 and 1."],
      note:'One visit at each possible radius shows the expected proportions over many random draws.'},
    after:"The nearest target is always eligible; “the” qualifies two times out of three, and “ball” only once. Varying window width admits more distant contexts without giving them as many training pairs."
  },
  {
    id:'scaling',topic:8,heading:"How many updates does a fixed budget actually buy?",
    text:"Spend 120 invented compute units with the same number of tokens per update. Compare a small model costing two units per update with medium and large models costing four and eight. Compute a fair stopping point for each budget.",
    figure:{kind:'bars',label:'Affordable updates',names:['Small','Medium','Large'],frames:[[60,0,0],[60,30,0],[60,30,15]],
      captions:["At cost two, the small model can train for 60 updates.","The medium model reaches only 30 updates at cost four.","The large model’s eight-unit updates use the budget in 15 steps."],
      note:'Invented costs at a fixed batch size. Rows enter one at a time.'},
    after:"Giving each model 60 updates would give the largest four times the small model’s work. Compare held-out loss at the stopping points allowed by the matching budgets."
  },
  {
    id:'chinchilla',topic:1,heading:"Which extra tokens fit the same arithmetic budget?",
    text:"Keep size times token count fixed at 120 in invented units. Begin with size 12. Then try size 6 and size 3. Divide the same work budget by each size before reading the result.",
    figure:{kind:'grid',label:'Equal-work training plans',names:['Plan A','Plan B','Plan C'],rows:['Size','Tokens','Product'],
      frames:[[[12,6,3],[10,null,null],[120,null,null]],[[12,6,3],[10,20,null],[120,120,null]],[[12,6,3],[10,20,40],[120,120,120]]],
      captions:["Size 12 gives room for 10 token units.","At size 6, double that allowance to 20. The product stays 120.","At size 3, another doubling gives 40 token units."],
      note:'The common cost multiplier is omitted because it cancels across these simplified plans.'},
    after:"Each plan spends comparable arithmetic in this simplified rule. Train and measure each plan at a comparable schedule endpoint to learn whether the smaller model’s extra token visits improve loss."
  },
  {
    id:'illustrated',topic:6,heading:"What part of the answer can each training row read?",
    text:"Translate “the cat sleeps” to “le chat dort.” Use the shifted answer sequence as input, beginning with Start. At each decoder row, mark which earlier French positions can affect the prediction under the causal mask.",
    figure:{kind:'grid',label:'Visible answer positions',names:['Start','le','chat'],rows:['le','chat','dort'],
      frames:[[[1,0,0],[null,null,null],[null,null,null]],[[1,0,0],[1,1,0],[null,null,null]],[[1,0,0],[1,1,0],[1,1,1]]],
      captions:["To predict “le,” the decoder can read Start.","For “chat,” the prefix now includes Start and “le.”","For “dort,” it also includes “chat.” The row does not have its own target as input."],
      note:'One means available and zero means blocked. Empty rows have yet to be inspected. The source sentence stays available separately.'},
    after:"Training can score all three rows in one pass because the correct earlier words are supplied and the mask preserves the allowed prefixes. At inference the model has to write “le” before it can use that token for the next guess."
  }
]
