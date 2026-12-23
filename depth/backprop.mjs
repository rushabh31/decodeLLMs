export default [
  {
    heading: 'Why does a hidden unit make symmetry possible?',
    ref: 'Figure 1 · discussion on p. 535',
    page: 3,
    text: "Hold two mirrored pairs equal and look only at the third. At (0, 0) and (1, 1) the remaining pair matches. At (0, 1) and (1, 0) it differs. Plot those four outcomes on a square. The matching corners’ midpoint is (0.5, 0.5), and the mismatched corners have the same midpoint. Any linear score at this point equals the average of each pair of scores, so a single linear threshold cannot put the two pairs on opposite sides.\nThe hidden layer in Figure 1 has two routes to an answer. First map the three left lights to a number from 0 to 7 with weights 4, 2 and 1. In the toy 101 example that is 4 + 0 + 1 = 5. A mirrored right half contributes −5. The reverse-signed unit computes the opposite difference. Turn off the outer lamp on one side and the two sums move from 0 to +4 and −4. After the negative biases and activation, one responds to the mismatch and the other stays quiet. A layer above them can learn to recognize the case where both are quiet.",
    after: 'Look at what happens near the off position. The sigmoid output approaches zero smoothly. While the slope is appreciable, a small weight change still moves the output enough to guide the next adjustment.'
  },
  {
    heading: 'Add the slopes when a unit has two downstream effects',
    ref: 'Equations 5–7',
    page: 3,
    text: "When one hidden activation feeds two units, an increase travels down both arrows. Suppose the first downstream total has loss slope +0.20 and its weight from our unit is 2. An extra unit of hidden activation adds twice as much to that total, contributing +0.40 to the loss slope. The second downstream total has slope −0.30 and its weight is 1, giving −0.30. The local effect on loss of moving the hidden output is their sum, +0.10. Equation 7 then multiplies the sum by the slope of the hidden unit’s sigmoid. If the hidden activation is 0.5, that slope is 0.25, giving +0.025 per unit of change in the hidden preactivation.\n\nNow take a weight coming into this unit. A lit input contributes its weight times one to the preactivation, so the derivative for that weight is +0.025. A dark input multiplies its weight by zero on this example and gives zero derivative. In the toy control, set the second downstream slope to −0.4 and the two effects cancel even before the sigmoid. That cancellation belongs to the current input and the current weights. The next pattern can change both slopes.",
    figure: {
      h: 211,
      alt: 'Two downstream paths send opposite gradients back to one hidden unit. Their weighted effects add.',
      draw: (_, g) => {
        const {text, tag, arrow} = g
        return tag(495, 49, '+0.20 × 2', '#dceaff', '#285db5', 192, 49, 24)
          + tag(495, 139, '−0.30 × 1', '#ffdeeb', '#b52e62', 192, 49, 24)
          + arrow(383, 49, 248, 85, '#285db5', 3)
          + arrow(383, 140, 248, 104, '#b52e62', 3)
          + tag(152, 95, '+0.10 total', '#c8f2e6', '#00796e', 179, 55, 24)
          + text(320, 193, 'One hidden output, two effects on the loss', 22)
      },
      note: 'Toy values applying Equation 7. Add the path contributions before multiplying by the hidden unit’s local slope.'
    }
  },
  {
    heading: 'Why start with different weights, and why use momentum?',
    ref: 'Equations 8–9 · Figure 1',
    page: 3,
    text: "Two hidden units with identical incoming and outgoing weights do the same computation. Backpropagation gives their matching weights identical updates, so the copies stay together. The mirror task starts weights at independent small random values drawn uniformly from −0.3 to +0.3. Different initial responses can give the units different error signals, letting them specialize.\n\nMomentum in Equation 9 adds a fraction of the previous weight change to the current downhill step. A +0.05 previous change at coefficient 0.9 supplies +0.045 this time. If the gradient step is +0.02, the combined move is +0.065. If the new step is −0.04, the result is still +0.005. At −0.05 the weight instead moves down by 0.005. The carried step can smooth a brief reversal, or overshoot near a minimum and take several updates to turn back. The starting point can still affect which local solution training reaches.",
    after: "The authors accumulated derivatives over the full training set before updating. They also describe applying a step after each case. In that version, the next example sees the weights already changed by the previous example."
  },
  {
    heading: 'Read the family-tree experiment as a generalization test',
    ref: 'Figures 2–4',
    page: 3,
    text: "Give the network Colin and “has-aunt.” Figure 3’s target lights two names. The input starts as one person indicator and one relationship indicator. Each is first mapped to six learned features, with no generation or branch field given to the model. The family-tree design includes two families with corresponding relationships under different names. In Figure 4, some learned person features tend to encode family, generation or branch. A person’s namesake in the other tree can share aspects of the representation and still activate a different name in the output.\n\nThe trained model answered all four withheld triples correctly. Those holes are individual name–relationship queries inside two families it has otherwise seen. The experiment shows that training can discover internal structure useful for filling those holes. A test on an entirely unfamiliar family or differently organized family trees would ask for additional transfer beyond these measured results.",
    table: [
      ['Reported quantity', 'Mirror task', 'Family-tree task'],
      ['Training cases', '64 of 64 patterns', '100 of 104 triples'],
      ['Training sweeps', '1,425', '1,500'],
      ['Held-out test in the paper', 'None in Figure 1', '4 triples, all correct'],
      ['Internal features highlighted', 'Two signs of a mismatch', 'Family, generation, branch'],
    ],
  },
  {
    heading: 'Reuse one weight over several time steps',
    ref: 'Figure 5 · Equations 5–7',
    page: 3,
    text: "Unfold the recurrent loop of Figure 5 by making one drawing of its calculation per time step. The copy at step 2 consumes the output saved from step 1. Each copy uses the same weight value. For a scalar made-up recurrence with starting state 2 and shared weight 0.5, the saved states are 1, 0.5 and 0.25. Score only the final state against target 1 with half squared loss, giving 0.28125 and a final loss slope of −0.75.\n\nTo differentiate through the middle copy, momentarily hold the other two copies fixed. Its input is 1. Raising just its copy by a little raises the step-2 state by that much, and the last multiplication by 0.5 halves the change. The middle copy therefore contributes −0.75 × 0.5 = −0.375. The first copy has input 2 and two later factors of 0.5, and the last has input 0.5 with no later factors. They each give the same derivative in this example. With the copies tied, the derivative of the total loss is their sum, −1.125. The paper averages the contributions before changing the shared weight, yielding −0.375 here. For a fixed history length the factor between a sum and a mean can be absorbed into the learning rate.",
    after: "This construction needs the intermediate forward states for the chosen unfolded history. The paper also separates the weight-update rule from an account of learning in the brain."
  },
]
