export default [
  {
    heading: 'Why does a hidden unit make symmetry possible?',
    ref: 'Figure 1 · discussion on p. 535',
    page: 3,
    text: 'Take just the last mirror pair, and hold the other two pairs equal. We need the same answer for 00 and 11, and the opposite answer for 01 and 10. The middle of the line segment from 00 to 11 is also the middle of the line segment from 01 to 10. A single straight decision boundary cannot put both pairs of endpoints on opposite sides. This is what blocks a single weighted sum followed by a threshold.\nThe hidden units give the output two different clues. For the approximate 4, 2 and 1 weights in Figure 1, each half of the mirror becomes a different number from 0 to 7. Subtract the mirrored half. If the difference is positive, one hidden unit becomes active. If it is negative, the other does. With a zero difference, both hidden units stay nearly off. The output can learn to signal symmetry only in that last case.',
    after: 'The sigmoid is a smooth switch, so “off” means near zero. Keeping a slope through the switch gives gradient descent something to use as it learns the comparison.'
  },
  {
    heading: 'Add the slopes when a unit has two downstream effects',
    ref: 'Equations 5–7',
    page: 3,
    text: 'In the chapter’s first example, a single chain connects the weight to the loss. In a larger network, a hidden unit can send its output to several places. Equation 7 adds the contributions from all its outgoing arrows. Each contribution is the downstream sensitivity, the change in loss per unit change in the next unit’s total input, multiplied by the arrow’s weight.\nSuppose one of the next units has sensitivity +0.20 and is connected by weight 2. Its contribution is +0.40. The other has sensitivity −0.30 and weight 1. Its contribution is −0.30. The net sensitivity to the hidden unit’s output is +0.10. To continue backward, multiply by the hidden unit’s own activation slope. At activation 0.5, the sigmoid’s slope is 0.25 and the sensitivity to its total input is +0.025.',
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
    text: 'Start two identical hidden units with identical connections and give them the same gradient. They stay identical after every update. The paper starts weights at small random values so different units can learn different roles. The mirror experiment used values drawn uniformly from −0.3 to +0.3.\nThe authors also add **momentum** to the update. Equation 9 takes the plain gradient step and adds a fraction of the previous weight change. If the gradient step is +0.02 and the previous change was +0.05, a momentum coefficient of 0.9 gives a total change of +0.065. A steady direction can accumulate across sweeps and opposite directions can partly cancel. Gradient descent still depends on where training starts and may settle in a local minimum.',
    after: 'The training runs accumulated the derivatives over the dataset before updating. The paper also describes updating after each case, which trades a full-data step for an immediate step based on one case.'
  },
  {
    heading: 'Read the family-tree experiment as a generalization test',
    ref: 'Figures 2–4',
    page: 3,
    text: 'The authors drew two family trees with the same relationships under different names. An input activates one person and one relationship. The target is the relevant person or people. Figure 3 uses Colin plus “has-aunt,” with two names counted as correct. The first internal layer learns six numerical features for the person and a separate six for the relationship. The input provides no generation or branch labels.\nFigure 4 shows the learned weights for the person features. One unit mostly distinguishes the two families. Another reflects a person’s generation and another the family branch. The two counterparts can therefore share most of their internal descriptions even though their names activate different inputs. The network answered the four withheld triples correctly. Since it had already seen other relationships involving people in the same two closely matched trees, this result measures a narrow kind of generalization.',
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
    text: 'A recurrent network uses the same transition again and again. Figure 5 draws three copies of that transition in a row, one for each time step. We can apply the chain rule to the resulting layered calculation if we save the intermediate outputs. The copies of each weight are tied together. The paper averages their gradient contributions before applying one shared update. Summing them instead gives the gradient of the total loss with respect to the shared parameter, with a constant factor that can be absorbed into the learning rate for a fixed number of copies.\nAs a toy calculation, start with state 2 and multiply by a shared weight of 0.5 three times. The states are 1, 0.5 and 0.25. If the target is 1, the half-squared loss at the last state is 0.28125. Each copy of the weight contributes −0.375 to the derivative. The total derivative is −1.125, and the paper’s averaging rule would use −0.375 for the step. Earlier uses matter even though only the last state was scored.',
    after: 'The paper presents this mapping for a fixed unfolded history and notes the need to store it. It does not establish that very long sequences will train easily. The authors also distinguish this engineered learning procedure from a plausible account of learning in the brain.'
  },
]
