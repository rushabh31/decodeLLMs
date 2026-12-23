export default [
  {
    heading: 'What counts as the same situation?',
    ref: '§2 and §4.1',
    page: 5,
    text: "One still frame of the parcel cart may look the same while it approaches or rolls away. The paper defines a state in terms of the whole observable history of images and actions, and approximates that for the network by four recent images. It converts a 210 × 160 color frame to grayscale, downsamples to 110 × 84 and crops to 84 × 84. Stack four frames as input planes so one filter position can detect a moving edge across successive times. Closely matching stacks can still hide a route choice made much earlier.\n\nThe first convolution takes steps of four pixels with 16 filters of size 8 × 8. The second takes steps of two with 32 filters of size 4 × 4. A 256-unit layer combines the feature maps and a final layer produces one action-value estimate per legal button, from 4 to 18 depending on the game. One pass through the stack supplies all estimates for comparing moves."
  },
  {
    heading: 'Why does the target use the best next move?',
    ref: '§2 · Equations 1–3',
    page: 3,
    text: "The **Bellman equation** for the optimal action value splits the return into the reward we observe now plus the discounted value from the next state. The future part assumes that, once the agent sees the next frame stack, it can choose the highest-valued move there. If the same turn leads with equal chances to two states whose best moves have values 8 and 2, then a zero-reward turn with γ = 0.90 has expected target 0.90 × (8 + 2)/2 = 4.5. One saved trial sees one of those states. Over many trials the replayed transitions provide evidence about the average. The best action can be different in the two states, so take the maximum before averaging.\nThe algorithm holds the target fixed when differentiating the squared gap for that gradient step. When it recomputes future values, they come from the learning system itself. This is **bootstrapping**. Overestimated future values can push earlier guesses too high. A true terminal transition drops the future estimate entirely. This 2013 algorithm predates the periodically copied target network of the later Nature version.",
    figure: {
      alt: 'Two possible post-turn views give sample targets of 7.2 or 1.8. The expected target weights them by how likely each view is.',
      label: 'Chance of clear road (%)', min: 0, max: 100, step: 5, value: 50, h: 217,
      draw: (v,g)=>{
        const {text,rect,arrow}=g;
        const branches=[['Clear road',v,'7.2','#c8f2e6','#00796e'],['Blocked road',100-v,'1.8','#e6ddff','#6746ce']];
        let svg=text(161,29,'Next view',23)+text(490,29,'Sample target',23);
        branches.forEach(([label,p,target,fill,ink],i)=>{
          const y=50+i*56;
          svg+=rect(46,y,280,44,fill,8)+text(64,y+29,label,23,ink,600,'start')
            +text(308,y+29,p+'%',22,ink,650,'end')+arrow(343,y+22,411,y+22,ink,3)
            +text(490,y+30,target,24,ink)
            +rect(46,y+43,2.8*p,6,ink,3)+rect(531,y+19,80*(p/100)*Number(target)/7.2,9,ink,3);
        });
        return svg+text(320,198,'Expected target '+(1.8+.054*v).toFixed(2),25);
      },
      note: 'Toy outcomes with a discount of 0.90. A line below each road shows its probability. A bar beside its target shows probability times target. Each sampled trip supplies just one target.',
      readout: v => 'Expected target = '+(v/100).toFixed(2)+' × 7.2 + '+(1-v/100).toFixed(2)+' × 1.8 = '+(1.8+.054*v).toFixed(2)
    },
    after: 'Replay stores outcomes, so a rare result may appear only a handful of times. Replaying one such trip twice supplies two gradient steps but only one observation of what happened.'
  },
  {
    heading: 'Who tried the move and who gets credit?',
    ref: '§4 · Algorithm 1',
    page: 5,
    text: "An early random lower turn still teaches the agent about that branch. Store the current frame stack, the selected move, the reward and the next stack. In a replay update, the selected move tells which of the old stack’s action values to correct. The target uses the highest value among actions at the new stack, even if the next actual move in the recorded play was random. This comparison of a greedy target with the behavior that collected the sample makes the rule **off-policy**.\n\nThe randomly initialized network can revisit an unusually successful delivery through uniform replay. Sampling entries from different times reduces the succession of near-identical camera views in a batch. Every stored entry has equal sampling chance, so frequent zero-reward views can still outnumber rare drop-offs. Older entries are replaced when the buffer fills."
  },
  {
    heading: 'What made the seven-game experiment comparable?',
    ref: '§5–5.2 · Figures 2–3',
    page: 6,
    text: "During training every positive game reward becomes +1 and every negative reward becomes −1. A score of +100 and one of +1 then contribute the same immediate reward target. That helps use one step-size setting while sacrificing the original reward magnitudes in the training objective. Evaluation reports ordinary game rewards. The runs use RMSProp, batches of 32, 10 million frames and a replay store described as the most recent million frames. Exploration decreases from 100% to 10% over the first million frames and keeps that setting thereafter.\n\nUsually one action is held for four emulator frames. In Space Invaders, blinking lasers were invisible at that sampling frequency, so the authors use three. The network needs the timing of the observations to expose the clue. To monitor training separately, the authors also fix a set of states collected under a random policy and plot mean maximum predicted value. Those traces are smoother than actual episode reward. The study reports no divergence on its seven games while leaving convergence and score calibration open."
  },
  {
    heading: 'How much did the result vary by game?',
    ref: '§5.3 · Table 1',
    page: 8,
    text: "Compare DQN with the learning baselines Sarsa and Contingency on each game. It scores higher in all seven. The human comparison asks a different question, and DQN exceeds the expert median on three. Use the regular DQN row for its mean over evaluation episodes. The separate best-episode rows for DQN and the evolutionary HNeat comparison score unusually successful individual games, so they can support a different ordering.",
    table: [
      ['Game', 'Sarsa', 'Contingency', 'DQN', 'Human median'],
      ['Beam Rider', '996', '1,743', '4,092', '7,456'],
      ['Breakout', '5.2', '6', '168', '31'],
      ['Enduro', '129', '159', '470', '368'],
      ['Pong', '−19', '−17', '20', '−3'],
      ['Q*bert', '614', '960', '1,952', '18,900'],
      ['Seaquest', '665', '723', '1,705', '28,010'],
      ['Space Invaders', '271', '268', '581', '3,690']
    ],
    after: "Regular evaluation retains a 5% chance of a random action. The expert human score is a median taken after about two hours per game. Compare each game on its own reward scale and with those protocols in view. The large human leads on Q*bert, Seaquest and Space Invaders show room for improvement on games the authors describe as needing longer strategies."
  }
];
