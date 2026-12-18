export default [
  {
    id:'attention',topic:2,heading:'Does the biggest attention weight always contribute the most?',
    text:'Give one attention head three places to read from. Suppose it assigns them 60%, 30% and 10% of its attention. Look at just one coordinate of the information each place sends. The values in that coordinate are 1, 4 and 2. Which place will contribute the largest number?\nRead down each column. The first row shows each percentage as a fraction. For example, 60 ÷ 100 gives 0.6. Multiply each fraction by the value beneath it.',
    figure:{kind:'grid',label:'Contributions to one coordinate',names:['Place A','Place B','Place C'],rows:['Share','Value','Product'],
      frames:[[[0.6,0.3,0.1],[null,null,null],[null,null,null]],[[0.6,0.3,0.1],[1,4,2],[null,null,null]],[[0.6,0.3,0.1],[1,4,2],[0.6,1.2,0.2]]],
      captions:['A receives the largest share of attention, sixty percent.','B carries a value of four, four times as large as the value at A.','Multiplying each value by its share gives B the largest contribution, 1.2.'],
      note:'A small invented head. Each row uses its own units. Read the numbers down a column to follow the multiplication.'},
    after:'Add the products to get 0.6 + 1.2 + 0.2 = 2. Another coordinate could tell a different story, even with the same percentages. An attention map shows where the head looked. To reconstruct what came back, you also need the values.'
  },
  {
    id:'bert',topic:4,heading:'Should the reader point to a word or abstain?',
    text:'The passage says “Mira boarded the train at York.” The question asks where Mira got off. York is a place name and an easy span to select. But the passage gives only the departure station. Imagine a reader that assigns the best text span a score of 7 and the special no-answer position a score of 9.',
    figure:{kind:'bars',label:'Candidate answer scores',names:['York','No answer'],frames:[[7,0],[7,9],[11,9]],
      captions:['Among the words in the passage, York wins with a score of 7.','Include the no-answer choice. Its 9 beats 7, so with a zero threshold the reader abstains.','Ask where Mira boarded instead. The new score of 11 for York beats 9.'],
      note:'Illustrative scores, with the second option hidden as zero in the first step. The threshold can be tuned on development examples.'},
    after:'A two-point lead means different things depending on which option leads. Always write the subtraction in the same order. Here the no-answer score minus the best span score moves from +2 to −2 when the question changes.'
  },
  {
    id:'elmo',topic:2,heading:'How does a task choose a blend of layers?',
    text:'Imagine two layers describing the same word. One coordinate is 2 in the lower layer and 6 in the higher one. A task learns how much of each layer to keep. Hold the overall scale at one and shift the blend toward the higher layer.',
    figure:{kind:'shares',label:'Layer shares out of four parts',names:['Lower','Higher'],frames:[[3,1],[2,2],[1,3]],
      captions:['Three lower parts and one higher part give (6 + 6) ÷ 4 = 3.','Two parts from each layer give (4 + 12) ÷ 4 = 4.','One lower part and three higher parts give (2 + 18) ÷ 4 = 5.'],
      note:'Two layers stand in for the full set. The strip shows mixing weights, while the captions compute a feature.'},
    after:'The feature moves toward six as the upper layer gains influence. A different task can learn its own blend while reusing the same underlying language model.'
  },
  {
    id:'elmo',topic:1,heading:'What if the word stays the same but the sentence changes?',
    text:'Keep the same half-and-half blend. Compare “the bat flew” with “the bat cracked.” Suppose one coordinate responds to living things. Leave its first layer at 2 for both occurrences, then let the second layer read the surrounding words.',
    figure:{kind:'grid',label:'A feature for two uses of bat',names:['Flew','Cracked'],rows:['Lower','Higher','Blend'],
      frames:[[[2,2],[null,null],[null,null]],[[2,2],[6,0],[null,null]],[[2,2],[6,0],[4,1]]],
      captions:['Both occurrences start with the same lower coordinate, 2.','Reading different neighbors gives 6 in the flight sentence and 0 in the other.','The same averaging rule now gives 4 for one occurrence and 1 for the other.'],
      note:'Invented coordinates illustrate context dependence. Real features can distribute a distinction across many coordinates.'},
    after:'The mixing rule stayed fixed. The numbers supplied to it changed. That distinction explains how one task can use the same learned recipe for every sentence while representing each occurrence differently.'
  },
  {
    id:'glove',topic:1,heading:'Which clue separates two words?',
    text:'Imagine a small collection where “steam” and “ice” appear equally often. Count how often each appears near “hot” and near “water.” For each clue, divide the steam count by the ice count.',
    figure:{kind:'grid',label:'Context counts and ratios',names:['Hot','Water'],rows:['Steam','Ice','Ratio'],
      frames:[[[12,20],[null,null],[null,null]],[[12,20],[3,20],[null,null]],[[12,20],[3,20],[4,1]]],
      captions:['Steam appears beside hot twelve times and beside water twenty times.','Ice appears beside hot three times and beside water twenty times.','The ratios are four and one. Hot separates the words even though water is more frequent.'],
      note:'Invented counts with equal totals allow the raw ratios to stand in for ratios of conditional probabilities.'},
    after:'A ratio of one means the clue occurs equally often with both targets. That clue can still be useful for recognizing their shared subject. It simply does little to distinguish the pair.'
  },
  {
    id:'glove',topic:1,heading:'Can a popular word win on counts alone?',
    text:'Change the collection so steam now has four times as many opportunities to occur near hot. Keep the hot counts at 12 and 3. A fair comparison asks how often each opportunity produces the clue.',
    figure:{kind:'grid',label:'Hot per hundred opportunities',names:['Steam','Ice'],rows:['Hits','Chances','Rate %'],
      frames:[[[12,3],[null,null],[null,null]],[[12,3],[80,20],[null,null]],[[12,3],[80,20],[15,15]]],
      captions:['The raw counts still favor steam by four to one.','Steam had eighty chances to produce the clue and ice had only twenty.','Divide hits by chances. Both conditional rates are fifteen percent.'],
      note:'Illustrative context totals. A blank cell means the quantity has yet to be introduced.'},
    after:'Now the ratio of conditional probabilities is 0.15 ÷ 0.15 = 1. The earlier shortcut depended on equal totals. Checking the denominator first prevents a difference in popularity from masquerading as a difference in meaning.'
  },
  {
    id:'gpt2',topic:3,heading:'Can the words after a gap change the best guess?',
    text:'Complete “She picked up the ___ and unlocked the door.” Suppose a model given only the prefix favors “bag” with probability 0.6 over “key” with probability 0.4. To use the ending, try both complete sentences and score how naturally each continues.',
    figure:{kind:'grid',label:'Probability of the whole continuation',names:['Bag','Key'],rows:['First %','Rest %','Joint %'],
      frames:[[[60,40],[null,null],[null,null]],[[60,40],[10,75],[null,null]],[[60,40],[10,75],[6,30]]],
      captions:['Before seeing the ending, bag leads by twenty percentage points.','The ending has probability 0.10 after bag and 0.75 after key.','Multiply along each path. The key continuation scores 0.30 against 0.06.'],
      note:'Toy probabilities for two candidate continuations. The second row scores the entire remaining phrase given that choice.'},
    after:'The reader never saw future words while predicting the missing word. Instead, we compared two completed paths afterward. This costs additional scoring work, but it lets a left-to-right reader use evidence that arrives later.'
  },
  {
    id:'gpt3',topic:5,heading:'Did the examples teach the label convention?',
    text:'Invent a tiny task that labels a review with a shape. At first, happy reviews map to circles and unhappy reviews to squares. Then swap the labels in the demonstrations and ask about the very same happy review. What should change if the model follows the examples?',
    figure:{kind:'tokens',label:'Expected label for “I loved it”',names:['Circle','Square'],frames:[[1,1],[2,3],[3,2]],
      captions:['Without a convention either shape could name a happy review.','The first demonstrations use circles for praise, so choose circle.','Reverse the convention in the examples. Now square is the expected answer.'],
      note:'Ticks show the answers required by the invented task. This is a proposed test, with no model accuracy implied.'},
    after:'A system that always answers circle looks perfect on the first happy example. The reversal exposes that shortcut. Repeat with both sentiments and several phrasings to see whether predictions track the demonstrations.'
  },
  {
    id:'lora',topic:3,heading:'Where do the trainable numbers go?',
    text:'Picture a frozen block with four inputs and six outputs. A full update could change all 24 connections. A rank-one adapter first collects the four inputs into a single number, then distributes that number to six outputs.',
    figure:{kind:'tiles',label:'Parameters in two small factors',names:['Collect','Distribute','Total'],
      frames:[[4,0,0],[4,6,0],[4,6,10]],
      captions:['Four coefficients turn the four input values into one intermediate number.','Six more coefficients carry it to the six outputs.','Add the two groups. The adapter learns ten numbers for this block.'],
      note:'A small rank-one example without biases. The last row summarizes the first two.'},
    after:'The original 24 numbers are still needed to run the frozen block. What shrank is the set of numbers you train and save separately for a new task.'
  },
  {
    id:'lora',topic:2,heading:'When does a wider adapter stop saving space?',
    text:'Keep the same four inputs and six outputs. Add another intermediate channel and you need another four coefficients going in and six coming out. The count grows by ten for every extra channel.',
    figure:{kind:'trace',label:'Trainable values as rank increases',names:['Rank 1','Rank 2','Rank 3'],frames:[[10,null,null],[10,20,null],[10,20,30]],
      captions:['Rank one uses ten trainable values, fewer than the full 24.','Rank two uses twenty, saving four values.','Rank three uses thirty, six more than a direct update would require.'],
      note:'Counts for an invented 6 by 4 block. Larger real layers have different break-even ranks.'},
    after:'A low-rank factorization saves parameters here only while 10 times the rank is below 24. That arithmetic answers a storage question. Choosing a useful rank also requires checking how the adapted model performs.'
  },
  {
    id:'word2vec',topic:3,heading:'How often does a distant word join the lesson?',
    text:'Take “a small dog chased the ball” and focus on dog. The words chased, the and ball sit one, two and three places to its right. Suppose the training rule chooses a radius of one, two or three with equal probability.',
    figure:{kind:'tiles',label:'Inclusions across three radii',names:['Chased','The','Ball'],frames:[[1,0,0],[2,1,0],[3,2,1]],
      captions:['Radius one reaches chased and stops there.','Radius two reaches chased again and includes the for the first time.','Radius three includes all three. The nearest word appears three times and the farthest once.'],
      note:'One visit at each possible radius shows the expected proportions over many random draws.'},
    after:'The word at distance two is eligible in two of three cases. Its chance of joining a training pair is two thirds. A window can favor nearby evidence even when every pair it actually forms gets the same treatment.'
  },
  {
    id:'scaling',topic:8,heading:'How many updates fit under one budget?',
    text:'Imagine a fixed allowance of 120 compute units. For this exercise each update reads the same number of tokens. A small model costs two units per update, a medium model costs four and a large one costs eight.',
    figure:{kind:'bars',label:'Affordable updates',names:['Small','Medium','Large'],frames:[[60,0,0],[60,30,0],[60,30,15]],
      captions:['The small model can take 120 ÷ 2 = 60 updates.','Doubling the cost per update leaves the medium model 30 updates.','At eight units each, the large model has time for just 15 updates.'],
      note:'Invented costs at a fixed batch size. Rows enter one at a time.'},
    after:'Judging all three after 60 updates would grant the largest model four times the budget of the smallest. To choose among them, compare their validation losses at the stopping points that the same budget actually buys.'
  },
  {
    id:'chinchilla',topic:1,heading:'What can double when total work stays fixed?',
    text:'Use the rough training cost rule in which work grows with parameter count times training tokens. Hold that product at 120 in tiny invented units. If one model has twelve units of parameters and another has six, how much text can each afford?',
    figure:{kind:'grid',label:'Equal-work training plans',names:['Plan A','Plan B','Plan C'],rows:['Size','Tokens','Product'],
      frames:[[[12,6,3],[10,null,null],[120,null,null]],[[12,6,3],[10,20,null],[120,120,null]],[[12,6,3],[10,20,40],[120,120,120]]],
      captions:['Plan A spends twelve times ten units of work.','Halving size allows twice as many tokens. Six times twenty still gives 120.','Halve size again. Three times forty buys the same product.'],
      note:'The common cost multiplier is omitted because it cancels across these simplified plans.'},
    after:'There is no loss measurement in the grid. The arithmetic gives comparable candidates to train. Only a separate quality measurement can tell you whether more reading compensated for the smaller model.'
  },
  {
    id:'illustrated',topic:6,heading:'Which answer words may the decoder see?',
    text:'Switch from Spanish to a French example. Train a translator to produce “le chat dort,” meaning “the cat sleeps.” It receives a start symbol followed by earlier answer words. Imagine predicting each next word from a separate row. Mark the information available just before the prediction.',
    figure:{kind:'grid',label:'Visible answer positions',names:['Start','le','chat'],rows:['le','chat','dort'],
      frames:[[[1,0,0],[null,null,null],[null,null,null]],[[1,0,0],[1,1,0],[null,null,null]],[[1,0,0],[1,1,0],[1,1,1]]],
      captions:['To predict le, the answer side supplies only the start symbol.','To predict chat, the decoder may use the start symbol and le.','To predict dort, it may now also use chat. No row receives its own answer.'],
      note:'One means available and zero means blocked. Empty rows have yet to be inspected. The source sentence stays available separately.'},
    after:'During training the computer can evaluate these rows together because the correct earlier words are already known. During translation it must wait for its own choice of le before it can use that choice to produce chat.'
  }
]
