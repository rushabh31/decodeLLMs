export default [
  {
    heading: 'Why does the ratio refer to the policy that collected the data?',
    ref: '§2–3 · Equations 1–7',
    page: 3,
    text: 'A policy gradient uses an advantage estimate to raise the log probability of actions that worked better than expected and lower it for actions that worked worse. The paper argues that repeating that plain update on the same trajectories can move the policy too far. PPO optimizes a **surrogate**, a score computed on the old batch that stands in for how much the proposed policy is expected to improve. It divides the proposed policy’s probability by the old policy’s probability for the same recorded move in the same state.\nFor a continuous nudge, such as a force of 0.4 newtons, the ratio uses probability densities. A density tells you about relative probability in a small neighborhood of that force. In that case the ratio compares the two densities at the very same force value. A single exact force in a continuous distribution has zero probability. Reweighting a recorded action gives information about visited states, and collecting new trajectories lets the cart see what happens under the updated policy.\nIf an action occurred under a policy that chose it 40 percent of the time, a proposal of 44 percent gives the specific recorded example a factor of 1.10. That adjustment captures a change in how often the action would happen at this visited state. The states in the batch still reflect the collection policy.\nA large update can make the cart visit positions that rarely appeared in the earlier batch. At those positions the old evidence is thin, which explains why the procedure repeatedly returns to the simulator for fresh experience.'
  },
  {
    heading: 'How does PPO estimate an advantage from a short trajectory?',
    ref: '§5 · Equations 9–12 and Algorithm 1',
    page: 5,
    text: 'Each actor runs the old policy for T steps. Episodes can be longer than this segment. At every step compute a **one-step value error**, δ = immediate reward + discounted next value − current value. Generalized advantage estimation combines these errors at later steps, weighting them by successive powers of γλ. The discount γ makes future rewards count less. The setting λ influences how far a later error reaches backward. \nAt λ = 0 the estimate uses one error. At λ = 1 the interior value predictions cancel, leaving observed rewards and a value forecast at the segment boundary.\nTake a continuing two-step toy segment. The critic predicts 3 at the start, 4 at the next state and 2 at the segment boundary. The two rewards are 0 and 3. With γ = 0.9 the errors are 0 + 0.9 × 4 − 3 = 0.6 and 3 + 0.9 × 2 − 4 = 0.8. With λ = 0.8, the first advantage is 0.6 + 0.72 × 0.8 = 1.176.\nThe value error asks whether a one-step look ahead was better or worse than the critic’s initial expectation. The 0.6 positive error at the first step can result even with zero immediate reward because the estimated next state is better. At the next step, the observed three points partly replace reliance on that earlier prediction.\nWith a terminal end instead of the stated continuing segment, use zero for the last value. The second error becomes 3 − 4 = −1, so the first advantage with the same λ becomes 0.6 − 0.72 = −0.12. The distinction can reverse the learning signal.',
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
    after: 'The boundary value matters because the segment stopped before the episode ended. A terminal state would carry zero future value.'
  },
  {
    heading: 'What does optimizing the policy also involve?',
    ref: '§3 and §5 · Equation 9 and Algorithm 1',
    page: 5,
    text: 'The paper’s combined objective maximizes the clipped policy score, subtracts a weighted value prediction error and can add an **entropy bonus**. The value error trains the critic’s estimates. Entropy gives a more spread-out action distribution a larger bonus to encourage exploration. In the seven-task surrogate comparison, policy and value networks use separate parameters and there is no entropy bonus.\nEach update collects N × T samples with N actors and T time steps, estimates their advantages, and then optimizes mini-batches for K passes. The old policy remains fixed in the ratio until those passes end. The policy score for a favorable increase is capped per sample, but a shared parameter can also affect many other samples. \nFigure 2 shows the clipped and unclipped objectives for a single Hopper update as the weights move away from their starting point. The clipped score has a maximum along that example direction. It is a lower bound on the **unclipped surrogate** on the same data, not a guaranteed lower bound on the true return of every proposed policy.\nThink of the policy and value parts as assigning different jobs to the same experience. The critic predicts how much reward the cart can still earn from a view. The actor uses a discrepancy from that prediction to decide if the sampled move deserves more chance. Improving the critic’s prediction reduces a squared error, while the actor balances the advantages of all the sampled moves.\nThe entropy bonus is optional because some tasks need encouragement to sample alternatives while others already explore sufficiently. The paper keeps this choice visible when comparing objectives.'
  },
  {
    heading: 'What if you penalize overall change instead?',
    ref: '§2.2 and §4 · Equations 3–5 and 8',
    page: 4,
    text: 'Trust Region Policy Optimization, or TRPO, constrains the average KL divergence between the old and new policies. KL divergence measures how much one probability distribution differs from another in a specified direction. It checks the whole action distribution at a sampled state. PPO’s adaptive-penalty variant subtracts β times this divergence from the surrogate and adjusts β between updates. If observed divergence is above 1.5 times its target, double β so movement costs more next time. If divergence is below the target divided by 1.5, halve β.\nFor example, with target 0.01 and measured divergence 0.018, double the penalty. With measured divergence 0.008, keep it. In the seven-task comparison, the best of the three tested adaptive settings scored 0.74, while clipping at ε = 0.20 scored 0.82. That comparison motivates the paper’s emphasis on clipping without ruling out the penalty approach in other settings.\nImagine the old policy puts 40 percent on right, 30 on left and 30 on wait. Two policies can both move the right chance to 44 percent while making quite different changes to left and wait. The sampled right ratio is identical in both, but their full distributions can have different KL divergence.\nUnlike the clip on one sample’s score, a KL penalty adds a cost that depends on all probabilities at a state. When a measured change exceeds the chosen target by enough, increasing the coefficient means similar movement makes the next training objective need to gain more elsewhere.'
  },
  {
    heading: 'What changes when success means learning sooner?',
    ref: '§6.2–6.4 · Figures 3–4 and Table 2',
    page: 8,
    text: 'The continuous-control tests covered seven MuJoCo tasks and three additional humanoid demonstrations in Roboschool. The separate Atari study compared PPO, A2C and ACER on 49 games with the same policy-network architecture. Each game’s winner was decided by scores averaged over three trials. One metric averages reward over the whole training period, giving credit for earlier progress. The second uses only the last 100 episodes.\nConsider two invented training runs at the same final score. One starts scoring well early and remains there. The other reaches that score only near the end. Their last hundred episodes may look alike, but the early-run leader earns more total reward during learning. A practical question about time or experience needed to acquire a skill should distinguish these outcomes.\nA one-point winner and a hundred-point winner each contribute one win to a game count. Use the actual score differences to compare the size of the gains.',
    table: [
      ['Games won by metric', 'A2C', 'ACER', 'PPO', 'Tie'],
      ['Average episode reward throughout training', '1', '18', '30', '0'],
      ['Average episode reward over last 100 episodes', '1', '28', '19', '1']
    ],
    after: 'PPO won more often on the full-training average, while ACER won more often by final performance. Neither count measures the size of each win. The MuJoCo result that favored clipping ε = 0.20 compares tuned variants on seven particular tasks and uses a different score scale. These tests provide evidence about both learning speed and final reward under their stated conditions.'
  }
];
