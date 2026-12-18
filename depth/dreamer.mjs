export default [
  {
    heading: 'What does the world model remember?',
    ref: '§2 and §4 · Equations 1 and 9–10',
    page: 6,
    text: 'Dreamer trains on sequences sampled from a growing dataset of real observations, actions and rewards. Its **recurrent state-space model** includes a deterministic memory carried over from earlier steps and a stochastic state that can represent uncertainty. The transition predicts a prior from the previous state and action. The representation network infers a posterior using the same history plus the new image. A momentary obstruction can hide the cup without erasing the model’s memory of the last push.\nWith image reconstruction, the observation decoder tries to reproduce the camera image and the reward model tries to predict the observed reward. A KL term pushes the image-informed posterior and the predicted prior toward agreement. The objective balances fidelity with predictability. A state that memorizes private details of the most recent image is less useful if the model cannot predict those features on the next step without the image. The observation decoder supplies this training signal, then stays out of the imagination loop.\nThe deterministic memory is a history-dependent summary that the network updates in a predictable way. The stochastic part allows different plausible hidden states for the same available observations. For instance, a partially hidden cup might be moving slowly or more quickly after the same push.\nThe KL term measures disagreement between distributions. Training can reduce it by making the transition a better forecast and discouraging state features that depend too heavily on one unpredictable camera image. The reconstruction and reward terms give the state a reason to keep information useful for control as well as predictable.'
  },
  {
    heading: 'What does the critic add to an imagined return?',
    ref: '§3 · Equations 4–6 and Figure 4',
    page: 4,
    text: 'Imagine two steps with rewards 0 and 1. The episode continues after the second reward. Let the critic predict 0.6 after the first step and 0.4 after the second, using a discount of 0.9. A one-step target is 0 + 0.9 × 0.6 = 0.54. A two-step target is 0 + 0.9 × 1 + 0.9² × 0.4 = 1.224. These differ because the second sees one more predicted reward before relying on the critic. Rewards after the last imagined state are represented by its estimated value. This is **bootstrapping**.\nDreamer blends such targets over multiple lengths. For a two-step horizon and λ = 0.5, the two targets have equal weight, giving 0.882.\nAt one step, most of the estimate for this example comes from the critic’s early guess of 0.6. At two steps, the reward model has a chance to reveal the coming reward of one before using a later, smaller prediction of 0.4. The two-step return therefore rises even though the endpoint critic number is smaller.\nAt λ = 0 the blend is 0.54. At λ = 1 it is 1.224. If the reward model wrongly predicts the second step’s success, favoring the longer estimate can make the target worse despite using more simulated information.',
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
    after: 'For a longer horizon, the weights start at (1 − λ) and fall geometrically, with the remaining weight on the longest target. Shorter targets rely more heavily on the critic. Longer targets expose the estimate to more errors in the dynamics and reward model. The paper’s default for continuous control was λ = 0.95 with an imagination horizon of 15.'
  },
  {
    heading: 'How can a future imagined reward change an early push?',
    ref: '§3 · Equations 3 and 7–8',
    page: 5,
    text: 'In continuous control the actor predicts a mean and spread, samples standard Gaussian noise, and squashes the resulting action with tanh so it lies between −1 and 1. Holding the sampled noise fixed exposes how a small change to the actor changes that action. The same idea lets gradients flow through sampled continuous latent states. A change can propagate through the first action, the next predicted state, subsequent actions and later reward or value estimates. The actor increases the sum of the estimated returns along the imagined trajectory.\nThe critic’s separate job is to fit those same return targets by squared error. Its targets are treated as fixed for that update. The world model’s own weights also stay fixed during actor and critic learning, although gradients can pass through its calculations to reach the actor. For discrete choices the paper uses a straight-through approximation. In environments with early termination, the model predicts discount factors that downweight imagined paths unlikely to continue.\nA gradient tells the optimizer how a small change to an actor weight would change its objective. For a continuous push, take one sampled noise value and leave it fixed while changing the mean. The actual sampled push moves, even though the simulation drew no new noise. This lets the actor trace a small adjustment through the predicted dynamics.\nSquashing with tanh makes extreme unbounded samples approach the action limits smoothly. Near those limits, a similar change in the network’s output produces less change in the physical command.'
  },
  {
    heading: 'Why learn an actor if the model can already plan?',
    ref: '§2–3, §6 and Appendix D · Figures 4 and 10',
    page: 17,
    text: 'PlaNet uses a comparable world model and searches for action sequences at decision time. Dreamer uses imagined sequences to train an actor and can then choose a real action directly from its current inferred state. The training computation is shared across many later decisions. During real play, each image and observed action help the model infer the current state for the actor.\nThe paper compares a trained actor with a value model, an actor trained only on rewards within the imagined horizon, and PlaNet’s online planning. Figure 4 varies horizon length and shows why a value estimate helps when important rewards lie beyond a short rollout. The fixed-horizon comparison discussed in Section 6 reports 16 of 20 tasks favoring Dreamer over those alternatives, with four ties. These tasks show that the critic can help with delayed rewards. Its estimates still depend on the accuracy of the model.\nDecision-time planning starts fresh when the cup is seen near the tray, proposes several action sequences, and scores their predicted outcomes before choosing a push. A trained actor can reuse lessons from earlier imagined sequences and produce the next command in one calculation. That shifts much of the search-like work earlier into training.\nThis advantage also changes the chance of recovery. A decision-time plan can explore alternatives for a new state, while a trained actor relies on how well its learned policy generalizes to that state under the available observations.'
  },
  {
    heading: 'Which parts of the evidence concern experience, compute or representation?',
    ref: '§6 · Figures 6 and 8',
    page: 8,
    text: 'The main benchmark uses 20 simulated control tasks, 64 × 64 color images, continuous actions spanning one to twelve dimensions and a fixed action repeat of two. Episodes last 1,000 steps. Figure 6 summarizes the mean score over the tasks and five seeds. The paper also reports about three hours per million environment steps for its Dreamer implementation and about eleven for PlaNet. Those are implementation-specific wall-clock measurements, separate from sample efficiency.\nHold the goal of the cup example fixed but move the table behind it. A model that mostly remembers whether the wall is blue may reconstruct a recognizable scene without giving the actor a useful account of the cup’s direction. Comparing ways of training the representation tests what happens when the agent learns state from different kinds of feedback.\nThe reported task average can rise even if a few environments do not benefit. Seed averaging addresses some sensitivity to randomness under the chosen protocol, while performance outside those simulators remains an open question.',
    table: [
      ['Agent', 'Where actions are learned or chosen', 'Environment steps', 'Mean return'],
      ['Dreamer', 'Actor trained in latent imagination', '5 million', '823'],
      ['PlaNet', 'Search at action time with a world model', '5 million', '332'],
      ['D4PG', 'Model-free actor training', '100 million', '786']
    ],
    after: 'The authors also vary how the state is learned. Reconstruction worked best on most tasks. Contrastive prediction, which learns to recognize matching observations and states among alternatives, solved about half. Reward prediction alone was insufficient in their tests. \nA zero reward while the cup is far from the tray gives little information about whether it is moving toward or away from it. A better objective can preserve those clues. The discrete-action appendix tested a subset of games and levels and did not establish the same performance across the full Atari suite.'
  }
];
