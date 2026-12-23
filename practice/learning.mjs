export default [
  {
    id:'a3c',topic:2,heading:"How much of the endpoint reaches the first move?",
    text:"A worker earns zero for the first move and four for the second. The critic values the next state at eight. At discount one half, start from the endpoint and check how much return is attributed to each recorded move.",
    figure:{kind:'trace',label:'Return while stepping backward',names:['End estimate','Second move','First move'],frames:[[8,null,null],[8,8,null],[8,8,4]],
      captions:["The episode continues, so keep the critic’s value 8 at the segment boundary.","The second return is 4 + 0.5 × 8 = 8.","The first return is 0 + 0.5 × 8 = 4."],
      note:'Illustrative two-step return. The horizontal order runs backward through the recorded moves.'},
    after:"A critic estimate of three at the first state leaves advantage +1. If the drop-off had ended the episode, the second return would have been 4 and the first 2, giving advantage −1 at the same first-state forecast."
  },
  {
    id:'alphago',topic:3,heading:"Can the early favorite end with fewer visits?",
    text:"At an invented root, a supervised policy favors A. Simulations later reveal a strong opponent reply to A, and the search spends more of its budget on B. Follow the two visit totals without treating them as wins.",
    figure:{kind:'shares',label:'Search visits to two moves',names:['Move A','Move B'],frames:[[3,1],[4,4],[5,11]],
      captions:["The first four visits split three for A and one for B.","Four more visits take both branches to four.","Seven of the next eight go to B, so the counts finish at A = 5 and B = 11."],
      note:'A possible visit history, not match data. The strip shows fractions of the current total.'},
    after:"The final visit rule selects B. Eleven means the search followed that branch eleven times, with its choices shaped by both exploration bonuses and previous evaluations."
  },
  {
    id:'dqn',topic:2,heading:"What should survive a true terminal step?",
    text:"Two invented moves each pay two points. One reaches another state whose best estimated move is worth six. The other ends the game. With discount 0.5, compute the target for both moves.",
    figure:{kind:'grid',label:'Target for the same reward',names:['Playing','Game over'],rows:['Reward','Future','Target'],
      frames:[[[2,2],[null,null],[null,null]],[[2,2],[3,0],[null,null]],[[2,2],[3,0],[5,2]]],
      captions:["Both actions earned two real reward points.","The continuing state supplies 0.5 × 6 = 3 more points of estimated value. The terminal state supplies zero.","The training targets become 5 and 2."],
      note:'Illustrative rewards for a continuing position and a true terminal position.'},
    after:"The end of a replay batch does not by itself end a game. Use the transition’s terminal indication to tell whether to include a next-state estimate."
  },
  {
    id:'dreamer',topic:2,heading:"How much should a longer imagined route count?",
    text:"An invented short lookahead and critic estimate gives return 4, while a longer lookahead with a later critic estimate gives 8. Move weight from the short estimate to the long one and predict the blended return.",
    figure:{kind:'shares',label:'Weight on two return estimates',names:['Short','Long'],frames:[[100,0],[50,50],[25,75]],
      captions:["A 100% short estimate gives 4.","Half of 4 and half of 8 adds to 6.","One quarter of 4 and three quarters of 8 gives 7."],
      note:'Percentages are mixing weights in a two-horizon illustration of a lambda return.'},
    after:"The longer estimate has an extra chance to see a predicted reward, but also trusts one more prediction from the world model. The mixture sets how much the critic and rollout each influence this target."
  },
  {
    id:'ppo',topic:1,heading:"Can a quieter cart move still hit a plateau?",
    text:"Use a second invented observation where the old policy nudges with probability 20% and the sampled move has advantage +1. Try proposed probabilities of 20%, 24% and 30%. At each stop divide by the saved 20%, then compute the smaller clipped objective using the range 0.8–1.2.",
    figure:{kind:'grid',label:'Credit for one favorable move',names:['20%','24%','30%'],rows:['Ratio','Credit'],
      frames:[[[1,null,null],[1,null,null]],[[1,1.2,null],[1,1.2,null]],[[1,1.2,1.5],[1,1.2,1.2]]],
      captions:["The proposal matches the old policy. Ratio and credit both equal one.","24 ÷ 20 = 1.2. That reaches the upper edge, earning 1.2.","30 ÷ 20 = 1.5 before clipping. The smaller objective is still 1.2."],
      note:'One positive-advantage example of the clipped policy objective. Other loss terms are omitted.'},
    after:"The proposed chance is still 30%. The plateau only removes additional credit for this particular change. To favor a bad move becoming rarer instead, the advantage’s negative sign would move the plateau to the lower edge of the ratio interval."
  },
  {
    id:'dpo',topic:3,heading:"Can the chosen reply lose probability and still gain preference?",
    text:"A reference puts 0.4 on the chosen reply and 0.2 on the other. The trained model puts 0.3 on the chosen and 0.1 on the other. Both lost probability in absolute terms. Divide chosen by rejected in each model to see what the pair preference does.",
    figure:{kind:'grid',label:'Comparing two reply probabilities',names:['Reference','Trained'],rows:['Chosen','Other','Ratio'],
      frames:[[[0.4,0.3],[null,null],[null,null]],[[0.4,0.3],[0.2,0.1],[null,null]],[[0.4,0.3],[0.2,0.1],[2,3]]],
      captions:["The chosen reply falls from 0.4 to 0.3.","The other reply falls from 0.2 to 0.1.","The odds rise from 0.4/0.2 = 2 to 0.3/0.1 = 3."],
      note:'Toy probabilities for two fixed responses to the same prompt. The ratio is dimensionless.'},
    after:"The ratio of those odds is 3/2 = 1.5. Its log is a positive DPO margin before scaling. The pair score prefers this relative change even with a drop in the chosen reply’s absolute probability."
  },
  {
    id:'gan',topic:3,heading:"What do six real drawings tell the judge?",
    text:"Take equal-sized real and generated samples. Zoom into one region of picture space, such as cards that look like very slanted 7s. Exactly six real cards land there. As more generated cards look similar, what fraction of the cards in this region are real?",
    figure:{kind:'shares',label:'Origins in one neighborhood',names:['Real','Generated'],frames:[[6,2],[6,6],[6,12]],
      captions:["With two generated cards nearby, 6 of 8 are real, or 75%.","With six generated cards, 6 of 12 are real, or 50%.","With twelve generated cards, 6 of 18 are real, about 33%."],
      note:'Each frame is a separate toy sample with the same overall balance of real and generated pictures.'},
    after:"The real cards stay fixed. Moving more generated mass into this neighborhood lowers the judged probability that a card of this type is real. Other parts of the distribution could still look very different."
  },
  {
    id:'vae',topic:3,heading:"What does moving the cloud do to one fixed draw?",
    text:"Draw ε = +2 once. Multiply it by the standard deviation and add the center. First change the center alone and then widen the distribution. Predict each sample location before moving the diagram.",
    figure:{kind:'grid',label:'One draw through three settings',names:['Start','Shift','Widen'],rows:['Center','Spread','Sample'],
      frames:[[[1,null,null],[0.5,null,null],[2,null,null]],[[1,3,null],[0.5,0.5,null],[2,4,null]],[[1,3,3],[0.5,0.5,1],[2,4,5]]],
      captions:["At μ = 1 and σ = 0.5, the sample is 1 + 0.5 × 2 = 2.","Shift μ to 3 without changing σ. The sample becomes 4.","Keep μ at 3 and double σ to 1. The address becomes 5."],
      note:'The spread is the standard deviation in one dimension. The fixed offset isolates the effect of changing the parameters.'},
    after:"For this draw the address moves one unit for a one-unit change in μ and two units for a one-unit change in σ. Backpropagation uses those ordinary derivatives. The following update can use a different draw."
  },
  {
    id:'react',topic:1,heading:"Which line reserves the library book?",
    text:"A helper plans to look up a book, submits a search and receives “Shelf B.” It then asks for a hold. Track exactly what the real catalog would have received and returned at each point.",
    figure:{kind:'tokens',label:'Catalog interaction',names:['Plan','Search','Shelf B','Hold'],frames:[[1,0,0,0],[0,2,1,0],[0,2,0,1]],
      captions:["The note supplies a plan, and the catalog has no request yet.","A search reaches the catalog and returns Shelf B. The location is established.","The hold command requests a reservation. The receipt has yet to arrive."],
      note:'An invented tool interaction. The arrow follows the current line and a check marks an executed search.'},
    after:"The shelf reply can support an answer about location. A claim about the hold needs confirmation from the action that tries to reserve the copy."
  },
  {
    id:'react',topic:5,heading:"Which subgoals survive a rejected request?",
    text:"The first hold fails because another patron checked out that copy. The helper searches another branch and sends a second hold. Keep the discovered location separate from whether the reservation actually succeeded.",
    figure:{kind:'tokens',label:'Verified subgoals',names:['Find title','First hold','New copy','New hold'],frames:[[2,3,0,0],[2,3,2,1],[2,3,2,2]],
      captions:["The title search succeeds but the first hold fails.","The second branch has a copy. Its reservation is still pending.","The second branch sends a confirmation number. The hold is now established."],
      note:'A check records a confirmed subgoal. A cross records the failed request even after recovery.'},
    after:"Remember both the failed hold and the branch that confirmed. Both observations matter when deciding to continue searching or to tell the patron where the book is reserved."
  }
]
