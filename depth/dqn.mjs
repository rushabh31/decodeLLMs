export default [
  {
    heading: 'What counts as the same situation?',
    ref: '§2 and §4.1',
    page: 5,
    text: 'A screen image is an observation. A full state would include everything needed to predict what happens after the next button press. The paper first describes the state as the complete history of images and actions, then uses a tractable substitute for the network. It converts 210 × 160 color frames to grayscale, downsamples to 110 × 84, crops to 84 × 84 and stacks the last four. The stack can reveal direction of motion even if it cannot summarize every relevant event in a long game.\nTwo convolutional layers move learned filters over that stack. The first layer has 16 filters of size 8 × 8 and stride 4. The second has 32 filters of size 4 × 4 and stride 2. A 256-unit layer combines the features. The final layer gives a score for each legal action, from 4 to 18 scores depending on the game. The system can compare all these scores from one pass through the image stack.\nThe four frames form four input planes. At one position, an image filter can read whether a dark edge moved between those planes. A **stride** of four means its successive positions are four pixels apart in the layer’s input. As layers combine such local patterns, later features can depend on a larger portion of the stack.\nTwo situations can nevertheless contain identical recent frames yet have different hidden backgrounds, such as a route choice made much earlier. If the relevant history is missing, the output can mix what those different situations are worth.'
  },
  {
    heading: 'Why does the target use the best next move?',
    ref: '§2 · Equations 1–3',
    page: 3,
    text: 'The optimal action value is expected total discounted reward after taking a specified first action and then acting optimally. Split that return into reward now and the best available return from whatever state you enter. The resulting equality is the **Bellman equation**. In an unpredictable environment, you average over possible next states after taking the maximum separately in each state.\nFor example, suppose the upper road pays 0 now and is equally likely to lead to two views. The best next move in one view is worth 8 and in the other is worth 2. The expected target is 0.90 × (8 + 2) ÷ 2 = 4.5.\nWhy take a maximum separately in each possible next state? The robot makes its next choice after seeing the new camera stack. It might turn right in a clear road state and go straight in a blocked state. Averaging the best value for each state reflects that opportunity to adapt the choice.\nA single recorded upper turn supplies one observation of which state followed. Repeated upper turns can gradually recover the average target. A next-state value from the same learning system can pass an overestimate backward to earlier decisions.',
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
    after: 'Replay does not know these probabilities. Over many trips, the recorded transitions supply evidence about the average. At a terminal state, the target is just the observed reward.\nThe network learns by reducing the squared gap between its prediction and the target. It holds the target constant for that gradient step, then recalculates targets as learning proceeds. The target therefore partly comes from the model itself, a technique called **bootstrapping**. This is the 2013 paper. The periodically copied target network appeared in the later Nature version.'
  },
  {
    heading: 'Who tried the move and who gets credit?',
    ref: '§4 · Algorithm 1',
    page: 5,
    text: 'First initialize the network with random weights. Play a step, save the current stack, chosen action, observed reward and next stack, then sample a mini-batch of stored transitions. Use the recorded action to select which output to update. Use the largest estimated score in the next stack for the target, even if the next actual move was exploratory. That separation between how the data were collected and which strategy the update values is **off-policy learning**.\nFor the robot, a random lower turn is valuable evidence about the lower branch. It does not force the model to assume every later move will be random. The buffer also reuses rare successes and mixes experiences that arrived at different times. Those are reasons to sample from memory instead of training only on the latest view. Uniform replay gives easy and rare transitions the same chance per stored item, and the oldest examples can disappear when the buffer fills.\nThere are two action choices in this update. One is the action stored in the record, perhaps a random turn left. That determines which value at the old view is corrected. The other is the maximizer among next-view outputs, which helps set the target even if the robot’s next real move went elsewhere.\nUniform sampling gives every stored transition the same chance of entering a batch. Rare drop-off records can still be outnumbered by nearby zero-reward views. Spreading practice across time makes examples less correlated. The mix still reflects which events were stored.'
  },
  {
    heading: 'What made the seven-game experiment comparable?',
    ref: '§5–5.2 · Figures 2–3',
    page: 6,
    text: 'The authors reported training for 10 million frames, with RMSProp, batches of 32 and a replay memory described as the most recent one million frames. The chance of a random action fell from 100% to 10% through the first million frames and remained at 10%. The agent usually chose once every four emulator frames and held its action in between. Space Invaders used three because sampling every fourth frame made blinking lasers invisible.\nDuring training, positive rewards became +1, negative rewards became −1 and zero stayed zero. That helped share one learning-rate setting across games. It also made +1 and +100 indistinguishable to the training objective. Evaluation used the ordinary game rewards.\nFor a second look at training, the authors collected a fixed panel of states under a random policy and plotted the average of their best predicted action values. These curves were smoother than actual episode scores. A smoother prediction curve does not certify better play or good calibration. The paper reports no divergence in its experiments on these seven games while noting the lack of a convergence guarantee for the method.\nAt the start the random action schedule lets the player encounter situations that would rarely arise from following an untrained network’s highest guess. As training proceeds, more of its actions follow its best estimated values. The memory can contain experience gathered under both behaviors.\nThere is also a timing distinction between frames and choices. Holding an action for four emulator frames advances the world repeatedly without asking the network for a different command each time. The blink example shows why that timing can remove relevant evidence even if the network has enough capacity to use it.'
  },
  {
    heading: 'How much did the result vary by game?',
    ref: '§5.3 · Table 1',
    page: 8,
    text: 'DQN exceeded Sarsa and Contingency, the learning baselines in the top part of the table, on all seven games. It exceeded the expert human median on three. The table below uses the regular DQN score throughout. The paper also reports a separate best-episode result for DQN and for the evolutionary HNeat comparisons. Mixing those with ordinary averages would change the comparison.\nThe evidence compares fixed game sets and evaluation procedures. It is possible to look better than a previous learner on all seven and still be far from the human score on an individual game. The two comparisons answer different performance questions.\nThe reported mean for a trained model summarizes many test episodes under its evaluation policy. A single best game can be higher simply because the starting conditions and later events went its way. Use the same statistic and the same game when asking whether one method’s typical play was stronger.',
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
    after: 'Learned agents used a 5% chance of sampling a random action during regular evaluation. The human statistic is a median after about two hours per game. Those are different protocols, and the scores have different units across games. The large human leads on Q*bert, Seaquest and Space Invaders show that good control from screens still left substantial room to improve, especially in the games the authors describe as demanding longer strategies.'
  }
];
