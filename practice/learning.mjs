export default [
  {
    id:'a3c',topic:2,heading:'How does tomorrow’s reward reach today’s move?',
    text:'A worker records two moves. The first earns nothing, the second earns four points, and the critic estimates another eight points from the resulting position. Count a future point as half a present one at each step. Work backward from the end of the recording.',
    figure:{kind:'trace',label:'Return while stepping backward',names:['End estimate','Second move','First move'],frames:[[8,null,null],[8,8,null],[8,8,4]],
      captions:['The recording ends before the game does. Start with the critic’s estimate of eight.','The second move earns four plus half of eight. That gives eight again.','The first move earns zero plus half of eight, giving a return of four.'],
      note:'Illustrative two-step return. The horizontal order runs backward through the recorded moves.'},
    after:'If the critic originally expected three at the first position, the observed return beats that expectation by one. That positive advantage encourages the chosen move. A terminal position would start the backward calculation with zero future reward.'
  },
  {
    id:'alphago',topic:3,heading:'Can search overturn a favorite opening?',
    text:'Imagine two legal moves on a small board. The policy favors A before any simulations. As search explores continuations, A repeatedly permits a strong reply. Watch the visit counts rather than the initial ranking.',
    figure:{kind:'shares',label:'Search visits to two moves',names:['Move A','Move B'],frames:[[3,1],[4,4],[5,11]],
      captions:['The first four visits favor A by three to one.','After four more visits, both moves have been explored four times.','Of the next eight visits, seven go to B. It now leads eleven to five.'],
      note:'A possible visit history, not match data. The strip shows fractions of the current total.'},
    after:'Selecting the more visited move now gives B. Eleven visits do not mean eleven wins. The counts record where search spent effort, guided by both the outcomes it estimated and the incentive to try alternatives.'
  },
  {
    id:'dqn',topic:2,heading:'When should the next score disappear?',
    text:'A game move earns two points. The target network estimates that the best following move is worth six. With a discount of one half, how much should the model aim to predict for the original move? Try it once during play and once when the game ends.',
    figure:{kind:'grid',label:'Target for the same reward',names:['Playing','Game over'],rows:['Reward','Future','Target'],
      frames:[[[2,2],[null,null],[null,null]],[[2,2],[3,0],[null,null]],[[2,2],[3,0],[5,2]]],
      captions:['Both moves pay the same two points immediately.','While playing, half of six adds three. After a true game ending there is no future move.','Add the rows. The two targets are five and two.'],
      note:'Illustrative rewards for a continuing position and a true terminal position.'},
    after:'A training batch can stop in the middle of a game. That boundary alone does not make the game over. Carrying a terminal flag with each stored transition tells the learner when the next score really should disappear.'
  },
  {
    id:'dreamer',topic:2,heading:'How much trust goes to a longer imagined path?',
    text:'Imagine one action with two possible estimates of its return. A short look ahead followed by the critic gives four points. Looking one step farther and then asking the critic gives eight. For a two-horizon example, use a mixing weight to decide how much of the longer estimate to include.',
    figure:{kind:'shares',label:'Weight on two return estimates',names:['Short','Long'],frames:[[100,0],[50,50],[25,75]],
      captions:['Using only the short estimate gives four points.','An even blend gives half of four plus half of eight, or six.','Assign three quarters to the longer estimate. One plus six gives seven.'],
      note:'Percentages are mixing weights in a two-horizon illustration of a lambda return.'},
    after:'A longer path can reveal rewards the critic undervalues. It also gives the world model more chances to imagine a mistaken state. The mixing weight controls which source of error matters more.'
  },
  {
    id:'ppo',topic:1,heading:'When does a good action stop earning extra credit?',
    text:'A move was chosen with probability 0.20 by the policy that supplied the training data. Its estimated advantage is +1. Divide each new probability by 0.20 and use a clip range of 0.8 to 1.2. Compare the raw ratio with the training contribution.',
    figure:{kind:'grid',label:'Credit for one favorable move',names:['20%','24%','30%'],rows:['Ratio','Credit'],
      frames:[[[1,null,null],[1,null,null]],[[1,1.2,null],[1,1.2,null]],[[1,1.2,1.5],[1,1.2,1.2]]],
      captions:['The initial ratio is one because the two policies agree.','A probability of 0.24 gives a ratio of 1.2, right at the upper edge.','At 0.30 the ratio reaches 1.5, but this term still awards only 1.2.'],
      note:'One positive-advantage example of the clipped policy objective. Other loss terms are omitted.'},
    after:'The last column still has a probability of 30%. Clipping flattened the incentive for this example. Updates from other examples can continue to move the probability because the model shares parameters across decisions.'
  },
  {
    id:'dpo',topic:3,heading:'Can a preferred reply lose probability and still gain ground?',
    text:'A reference model assigns probabilities of 0.4 and 0.2 to two complete replies. A reviewer prefers the first. Suppose training changes their probabilities to 0.3 and 0.1. Other possible replies take the remaining mass. Is the relative preference stronger?',
    figure:{kind:'grid',label:'Comparing two reply probabilities',names:['Reference','Trained'],rows:['Chosen','Other','Ratio'],
      frames:[[[0.4,0.3],[null,null],[null,null]],[[0.4,0.3],[0.2,0.1],[null,null]],[[0.4,0.3],[0.2,0.1],[2,3]]],
      captions:['The chosen reply falls from 0.4 to 0.3. That alone cannot settle the comparison.','The rejected reply falls faster, from 0.2 to 0.1.','Divide chosen by rejected. The ratio rises from two to three.'],
      note:'Toy probabilities for two fixed responses to the same prompt. The ratio is dimensionless.'},
    after:'Relative to the reference, the new preference ratio is 3 ÷ 2 = 1.5. Taking its logarithm gives a positive margin before scaling. That explains why a pairwise objective can reward this change even though the chosen reply itself became less likely.'
  },
  {
    id:'gan',topic:3,heading:'Why might a discriminator prefer a real example here?',
    text:'Combine equal-sized samples from a real collection and a generator. Inspect only pictures that fall into a very small neighborhood of similar images. Imagine that six real examples land there. What fraction should a classifier label as the chance of a real origin?',
    figure:{kind:'shares',label:'Origins in one neighborhood',names:['Real','Generated'],frames:[[6,2],[6,6],[6,12]],
      captions:['Six of eight nearby images are real. The empirical fraction is 75%.','With six of each kind the same neighborhood is now split evenly.','When twelve generated images land here, only six of eighteen are real.'],
      note:'Each frame is a separate toy sample with the same overall balance of real and generated pictures.'},
    after:'The real examples stayed put. As the generator began producing this kind of picture more often, seeing it became weaker evidence of a real origin. Equal proportions in just one neighborhood cannot establish a match across all possible pictures.'
  },
  {
    id:'vae',topic:3,heading:'Can you move the sample while keeping the luck fixed?',
    text:'Draw a random offset of +2 once. To turn it into a latent coordinate, multiply it by a spread and then add a center. Hold the random draw fixed so you can see exactly what changing each learned quantity does.',
    figure:{kind:'grid',label:'One draw through three settings',names:['Start','Shift','Widen'],rows:['Center','Spread','Sample'],
      frames:[[[1,null,null],[0.5,null,null],[2,null,null]],[[1,3,null],[0.5,0.5,null],[2,4,null]],[[1,3,3],[0.5,0.5,1],[2,4,5]]],
      captions:['Start at 1 and add half of 2. The sample is 2.','Move the center to 3. With the same offset, the sample moves to 4.','Double the spread to 1. The sample now reaches 5.'],
      note:'The spread is the standard deviation in one dimension. The fixed offset isolates the effect of changing the parameters.'},
    after:'For this draw, increasing the center by one moves the sample by one, and increasing the spread by one moves it by two. Those ordinary slopes let a reconstruction error travel back through a sample. Training uses fresh draws over time.'
  },
  {
    id:'react',topic:1,heading:'Which line can actually change the world?',
    text:'A helper needs a library book. It writes “look in the catalog,” submits a search, receives a shelf number and then requests a hold. Separate private planning, external actions and returned evidence before deciding whether anything has been reserved.',
    figure:{kind:'tokens',label:'Catalog interaction',names:['Plan','Search','Shelf B','Hold'],frames:[[1,0,0,0],[0,2,1,0],[0,2,0,1]],
      captions:['The plan names a useful next step. The catalog has received nothing yet.','Search runs and returns Shelf B. The observation reveals where to look.','A hold request is the first action intended to reserve a copy. Confirmation is still missing.'],
      note:'An invented tool interaction. The arrow follows the current line and a check marks an executed search.'},
    after:'The note can guide a later action, and the shelf number can support an answer about location. Neither is a reservation receipt. A reliable helper waits for the result of the hold request before promising a book.'
  },
  {
    id:'react',topic:5,heading:'What survives a failed action?',
    text:'Continue the library example. The catalog rejects the hold because the chosen copy is already on loan. The helper finds another branch with a copy and submits a new request. Keep track of which goals now have evidence.',
    figure:{kind:'tokens',label:'Verified subgoals',names:['Find title','First hold','New copy','New hold'],frames:[[2,3,0,0],[2,3,2,1],[2,3,2,2]],
      captions:['Finding the title succeeded, but the first reservation failed.','A second copy is available. The new hold is pending.','A confirmation number arrives for the second hold. The reservation is now supported.'],
      note:'A check records a confirmed subgoal. A cross records the failed request even after recovery.'},
    after:'Preserving the failed attempt helps the agent avoid repeating it. Preserving the successful lookup saves it from starting over. The final answer should name the branch that actually confirmed the hold.'
  }
]
