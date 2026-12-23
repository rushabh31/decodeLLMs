export default [
  {
    heading: 'What does the world model remember?',
    ref: '§2 and §4 · Equations 1 and 9–10',
    page: 6,
    text: "An image catches the cup just before a raised arm blocks it. A recurrent state-space model carries deterministic history forward through the obstruction. Its stochastic state can express several plausible current positions or speeds. The transition produces a prior state distribution from the preceding state and push. The representation network then infers a posterior using the available observation as well. During training, the prior learns to agree with what the state becomes once the fresh image is available.\n\nDreamer fits both networks on real experience from a growing replay dataset. Reconstruction grades the pictured scene, reward prediction grades what the actor obtained, and a KL compares predicted and observed state distributions. A code that preserves every unpredictable detail of a single image is harder to roll forward from actions alone. The decoder helps train a useful code. During imagination the actor and critic can advance in that code space without reconstructing an image for each state."
  },
  {
    heading: 'What does the critic add to an imagined return?',
    ref: '§3 · Equations 4–6 and Figure 4',
    page: 4,
    text: "An invented two-step imagination gives rewards 0 and 1, with critic values 0.6 after step one and 0.4 after step two. Use discount 0.9. The one-step target is 0 + 0.9 × 0.6 = 0.54. Delay the critic estimate by one step, and the two-step target becomes 0 + 0.9 × 1 + 0.9² × 0.4 = 1.224. Even though the later value is lower, the extra predicted reward lifts the estimate. This use of an endpoint’s value for rewards beyond the rollout is **bootstrapping**.\nFor this two-step horizon, λ = 0.5 gives the two targets equal weight and delivers 0.882. At λ = 0 we get 0.54 and at λ = 1 we get 1.224. Longer rollouts can reveal a payoff the critic misses, and they depend more on the learned dynamics and rewards staying accurate. For a longer horizon the weights decay geometrically starting at (1 − λ), with the remaining mass on the longest target. In the paper’s continuous-control experiments the default is λ = 0.95 with horizon 15.",
    figure: {
      alt: 'The blended return moves on a line between the one-step estimate of 0.54 and the two-step estimate of 1.224.',
      label: 'Two-step weight λ', min: 0, max: 1, step: .05, value: .5, h: 193,
      draw: (v,g)=>{
        const {text,rect,line,circle}=g;
        const x=109+423*v;
        return text(110,31,'One step',23,'#285db5')+text(530,31,'Two steps',23,'#6746ce')
          +text(110,65,'0.540',22,'#285db5')+text(530,65,'1.224',22,'#6746ce')
          +rect(83,89,474,51,'#f2edff',10)+line(109,114,532,114,'#a49aca',3)
          +circle(109,114,8,'#285db5')+circle(532,114,8,'#6746ce')+circle(x,114,11,'#00796e','#fff',2)
          +text(320,175,'Blended target '+(.54+.684*v).toFixed(3),24,'#00796e');
      },
      note: 'Toy two-step example of Equation 6. Moving λ to 0 or 1 selects just one of the two targets.',
      readout: v => 'Blended return ' + (.54+.684*v).toFixed(3)
    },
    after: 'Try λ = 0. At that setting only the first target survives. Any payoff beyond the first imagined reward now has to enter through the critic.'
  },
  {
    heading: 'How can a future imagined reward change an early push?',
    ref: '§3 · Equations 3 and 7–8',
    page: 5,
    text: "Keep one random draw fixed and change the mean of a continuous push. If the actor has mean 0.5, standard deviation 0.4 and noise sample 0.5 as in the toy, the raw action is 0.7 and the command is tanh(0.7) ≈ 0.604. A small change to the mean now gives a small change to the command and the predicted next state. Squashing with tanh limits commands to the allowed range and reduces sensitivity near ±1. Reparameterizing a sampled continuous latent state similarly lets the later tray reward contribute a gradient through the earlier state and push.\n\nOptimize the actor by raising estimated returns along the imagined sequence. Train the critic by squared error to the fixed targets produced for that update. The world-model weights stay fixed during this behavior learning, while its derivative transmits how action changes might affect future states. Discrete actions use a straight-through approximation. Predicted continuation discounts can reduce the effect of later outcomes on trajectories likely to terminate."
  },
  {
    heading: 'Why learn an actor if the model can already plan?',
    ref: '§2–3, §6 and Appendix D · Figures 4 and 10',
    page: 17,
    text: "When the cup reaches the tray’s edge, PlaNet can propose multiple future push sequences, evaluate each in its model and choose a promising action now. Dreamer trains its actor on imagined trajectories beforehand. At decision time it infers the current state using real observations and makes a direct policy prediction. Earlier imagination can improve many later decisions. Planning spends computation after seeing a new state and can try alternatives specialized to that state.\n\nFigure 4 varies the prediction horizon to compare returns with and without a value model. A short rollout can stop before the tray reward. A learned critic can still estimate the worth of its final state. Across the fixed-horizon comparisons in Section 6, the authors report 16 of 20 tasks favoring Dreamer over both alternatives and four described as ties. Model and critic accuracy still determine how useful those far-reward estimates are."
  },
  {
    heading: 'Which parts of the evidence concern experience, compute or representation?',
    ref: '§6 · Figures 6 and 8',
    page: 8,
    text: "The main benchmark trains on 20 simulated control tasks with 64 × 64 RGB observations, one to twelve action coordinates and action repeat two. Episodes run 1,000 steps. Figure 6 averages scores over tasks and five seeds. Compare different methods at equal environment experience to assess sample efficiency, and separately ask how long collecting and training on that experience took. The paper reports about three hours per million environment steps for Dreamer and eleven for PlaNet in its implementations.",
    table: [
      ['Agent', 'Where actions are learned or chosen', 'Environment steps', 'Mean return'],
      ['Dreamer', 'Actor trained in latent imagination', '5 million', '823'],
      ['PlaNet', 'Search at action time with a world model', '5 million', '332'],
      ['D4PG', 'Model-free actor training', '100 million', '786']
    ],
    after: "The representation ablation compares reconstruction, contrastive learning and reward prediction. Reconstruction performs best on most tasks, contrastive prediction solves about half, and reward alone is insufficient here. In the cup example zero reward occurs both while approaching and while drifting away, so reward alone need not teach that distinction. The discrete appendix tests some games and levels. The main continuous-control average summarizes another evaluation."
  }
];
