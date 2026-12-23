export default [
  {
    heading: 'Why does the ratio refer to the policy that collected the data?',
    ref: '§2–3 · Equations 1–7',
    page: 3,
    text: "The log-probability gradient for an above-average action points toward a higher probability. Keep optimizing on the old batch and that can become a large change. PPO builds a **surrogate** objective for each recorded move: compare the proposal with the probability that originally produced the move and multiply by the estimated advantage. At 44% proposed versus 40% old, the sample’s ratio is 1.10.\nFor a continuous cart force of 0.4 newtons, the ratio uses two probability densities at 0.4. An exact force has zero probability under a continuous distribution. The density comparison captures how the two policies differ in a small neighborhood of the recorded force.\nReweighting the move tells us about the cart’s behavior at positions in the batch. If the new policy visits a new part of the track, this evidence is thin. Generating another batch supplies observations from places the updated policy now reaches."
  },
  {
    heading: 'How does PPO estimate an advantage from a short trajectory?',
    ref: '§5 · Equations 9–12 and Algorithm 1',
    page: 5,
    text: "A cart’s practice segment can end before the fall is over. At each recorded step compare the current value estimate with the observed reward plus the discounted value estimate for the next state. This is the **one-step value error**, δ. Generalized advantage estimation adds those errors from later steps with weights (γλ) raised to the number of steps ahead. At λ = 0 only the current error contributes. At λ = 1 the intermediate predictions cancel, leaving the discounted rewards plus any discounted boundary value, minus the starting estimate.\nFor the invented two-step segment, the critic predicts 3, then 4, then 2. The rewards are 0 and 3. With γ = 0.9 the errors are 0 + 0.9 × 4 − 3 = 0.6 and 3 + 0.9 × 2 − 4 = 0.8. The first move collected zero immediately but set up a better next state. Set λ = 0.8 and 0.9 × 0.8 = 0.72 of the second error reaches the first move. Its advantage is 0.6 + 0.72 × 0.8 = 1.176.\nNow let the episode end at the boundary. The final value becomes zero. The second error changes to 3 − 4 = −1, taking the first advantage to 0.6 + 0.72 × (−1) = −0.12. This choice can flip the learning signal even with the same rewards.",
    figure: {
      alt: 'A bar shows a fixed 0.6 contribution from the first error and a changing contribution from the later error.',
      label: 'Later error weight λ', min: 0, max: 1, step: .05, value: .8, h: 203,
      draw: (v,g)=>{
        const {text,rect}=g;
        const extra=.72*v;
        return text(320,27,'What contributes to the first advantage?',23)
          +rect(63,64,512,36,'#f1eef8',7)+rect(63,64,232,36,'#6746ce',7)
          +rect(295,64,387*extra,36,'#00796e',7)
          +text(175,132,'First error 0.600',23,'#6746ce')
          +text(446,132,'Later part '+extra.toFixed(3),23,'#00796e')
          +text(320,184,'Advantage '+(.6+extra).toFixed(3),25);
      },
      note: 'Toy two-step segment. Increasing λ lets the second error contribute more to the first action’s advantage.',
      readout: v => 'First advantage ' + (.6+.72*v).toFixed(3)
    },
    after: 'Ask why the trace stops. If we only cut the recording short, the episode can still earn rewards beyond the boundary. If the episode truly ends there, the future value is zero.'
  },
  {
    heading: 'What does optimizing the policy also involve?',
    ref: '§3 and §5 · Equation 9 and Algorithm 1',
    page: 5,
    text: "The cart’s policy decides which way to move, and the value head forecasts how much discounted reward remains. PPO can train both from the same collected experience. Its combined score adds the clipped policy term and, if used, an entropy bonus for more spread-out actions, and subtracts weighted squared value error. In the seven-task surrogate comparison the policy and value networks have separate parameters and the entropy bonus is omitted.\n\nOne update starts with N actors collecting T steps each. Estimate advantages on those N × T samples, then perform K epochs of minibatch updates. In each epoch, use the recorded old policy’s action probability in the ratio denominator. The new probability keeps changing as the optimizer advances. Other samples can still pull a shared parameter after one clipped sample stops rewarding movement in its helpful direction.\n\nFigure 2 freezes one Hopper batch and moves the parameters along the direction taken by its actual update. The clipped score reaches a maximum along the plotted direction, while the unclipped surrogate is more optimistic. The clipped objective is a lower bound on the unclipped surrogate evaluated on the same data. Actual return depends on what the new policy does in fresh experience."
  },
  {
    heading: 'What if you penalize overall change instead?',
    ref: '§2.2 and §4 · Equations 3–5 and 8',
    page: 4,
    text: "Keep the old cart policy at (0.40 right, 0.30 left, 0.30 wait). Two updates propose (0.44, 0.28, 0.28) and (0.44, 0.50, 0.06). Both give the sampled right action the same ratio, 0.44 ÷ 0.40 = 1.10, but the second proposal radically reduces waiting. KL divergence checks all three probabilities. TRPO constrains average divergence across sampled states. PPO’s penalty variant instead subtracts β times mean KL divergence from its surrogate.\n\nThe penalty coefficient adjusts between updates. With a toy target of 0.010, a measured 0.018 is above 1.5 times the target, so the next update doubles β. At 0.008 the coefficient stays put. Below 0.010 ÷ 1.5 it halves. In the paper’s seven-task comparison, the best of three tested adaptive-penalty settings scored 0.74 on its normalized measure. Clipping at ε = 0.20 gave 0.82 in that comparison."
  },
  {
    heading: 'What changes when success means learning sooner?',
    ref: '§6.2–6.4 · Figures 3–4 and Table 2',
    page: 8,
    text: "Invent two Atari agents. One scores 40 from early in training and stays there. The other scores 10 until the last 100 episodes and then reaches 40 as well. Their final averages tie. The first agent’s training-period average is higher because it performs well during more of the learning run. This is the difference between the two reward metrics in the paper’s 49-game comparison of PPO, A2C and ACER using the same policy architecture. For each game, winner counts use scores averaged over three trials. A close win and a large win each add one to the count, so inspect the scores for the size of the differences.\n\nThe continuous-control comparisons ask a different question. They show learning curves on seven MuJoCo tasks and further demonstrations on three Roboschool humanoid tasks. The changing-target humanoid has to redirect an ongoing run when its target moves. A plot of reward during training tells us how quickly that controller acquires the task’s reward under its particular setup.",
    table: [
      ['Games won by metric', 'A2C', 'ACER', 'PPO', 'Tie'],
      ['Average episode reward throughout training', '1', '18', '30', '0'],
      ['Average episode reward over last 100 episodes', '1', '28', '19', '1']
    ],
    after: "PPO wins more games on the full-training average. ACER wins more by last-100-episode performance. The MuJoCo result favoring ε = 0.20 uses a normalized score on seven particular tasks. Both the training budget and the scoring rule matter when carrying these comparisons to another control problem."
  }
];
