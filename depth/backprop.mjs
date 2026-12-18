export default [
  {
    heading: 'Why does a hidden unit make symmetry possible?',
    ref: 'Figure 1 · discussion on p. 535',
    page: 3,
    text: 'Take just the last mirror pair, and hold the other two pairs equal. We need the same answer for 00 and 11, and the opposite answer for 01 and 10.\n\nThe middle of the line segment from 00 to 11 is also the middle of the line segment from 01 to 10. A single straight decision boundary cannot put both pairs of endpoints on opposite sides. This is what blocks a single weighted sum followed by a threshold.\nThe hidden units give the output two different clues. For the approximate 4, 2 and 1 weights in Figure 1, each half of the mirror becomes a different number from 0 to 7. Subtract the mirrored half.\n\nIf the difference is positive, one hidden unit becomes active. If it is negative, the other does. With a zero difference, both hidden units stay nearly off. The output can learn to signal symmetry only in that last case.\n\nPlot the two light states as four corners of a square. If coordinates are the two bits, the zero-bit corner and the two-bit corner both need the symmetry label. Their midpoint is (0.5, 0.5).\n\nThe same midpoint lies between the corners where only one light is on. A linear score at that midpoint must equal the average of the scores at either pair of endpoints. It cannot be both above and below a single threshold.\n\nTo trace the hidden solution, set the left three lights to 101. Reading corresponding positions from the outside in gives 4 + 0 + 1, or 5. The matching right half contributes −5. If only the outer light changes, that cancellation fails by four. The second hidden unit uses the opposite signs, so it tests a mismatch in the reverse direction.',
    after: 'The sigmoid is a smooth switch, so “off” means near zero. Keeping a slope through the switch gives gradient descent something to use as it learns the comparison.'
  },
  {
    heading: 'Add the slopes when a unit has two downstream effects',
    ref: 'Equations 5–7',
    page: 3,
    text: 'In the chapter’s first example, a single chain connects the weight to the loss. In a larger network, a hidden unit can send its output to several places. Equation 7 adds the contributions from all its outgoing arrows. Each contribution is the downstream sensitivity, the change in loss per unit change in the next unit’s total input, multiplied by the arrow’s weight.\nSuppose one of the next units has sensitivity +0.20 and is connected by weight 2. Its contribution is +0.40. The other has sensitivity −0.30 and weight 1. Its contribution is −0.30. The net sensitivity to the hidden unit’s output is +0.10. To continue backward, multiply by the hidden unit’s own activation slope. At activation 0.5, the sigmoid’s slope is 0.25 and the sensitivity to its total input is +0.025.\n\nIn the figure, try setting the second downstream sensitivity to −0.4. That stream then contributes −0.4 through its weight of one, while the first contributes +0.4. Their sum is zero. Each next unit responds to the hidden change, but the immediate effects on the combined loss cancel. A different input or a small finite change can shift the balance, because these are local slopes.\n\nThere is also a distinction between moving the unit’s output directly and moving a particular weight into that unit. The first move starts where the outgoing arrows split. The second passes through the hidden S-curve and the input multiplier first. Under the earlier +0.025 example, the derivative for an incoming weight on a lit input is +0.025. The derivative for a weight on a dark input is zero on that pattern.',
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
    text: 'Start two identical hidden units with identical connections and give them the same gradient. They stay identical after every update. The paper starts weights at small random values so different units can learn different roles. The mirror experiment used values drawn uniformly from −0.3 to +0.3.\nThe authors also add **momentum** to the update. Equation 9 takes the plain gradient step and adds a fraction of the previous weight change. If the gradient step is +0.02 and the previous change was +0.05, a momentum coefficient of 0.9 gives a total change of +0.065.\n\nA steady direction can accumulate across sweeps and opposite directions can partly cancel. Gradient descent still depends on where training starts and may settle in a local minimum.\n\nMove the current downhill step to −0.04 in the momentum figure. The carried change is +0.045, so the net update still nudges the weight upward by +0.005. A step of −0.05 instead gives −0.005. Momentum can smooth a brief reversal without guaranteeing a downhill movement on every update. Approaching a minimum, the same carried motion can overshoot before later gradients point it back.\n\nRandom starting values deal with a separate problem. If two units do exactly the same calculation and every connection receives the same update, nothing in the rule separates their responsibilities. Slightly different starting weights can create different responses to the same case. That lets the error give the units different gradients from the beginning.',
    after: 'The training runs accumulated the derivatives over the dataset before updating. The paper also describes updating after each case, which trades a full-data step for an immediate step based on one case.'
  },
  {
    heading: 'Read the family-tree experiment as a generalization test',
    ref: 'Figures 2–4',
    page: 3,
    text: 'The authors drew two family trees with the same relationships under different names. An input activates one person and one relationship. The target is the relevant person or people. Figure 3 uses Colin plus “has-aunt,” with two names counted as correct. The first internal layer learns six numerical features for the person and a separate six for the relationship. The input provides no generation or branch labels.\nFigure 4 shows the learned weights for the person features. One unit mostly distinguishes the two families. Another reflects a person’s generation and another the family branch. The two counterparts can therefore share most of their internal descriptions even though their names activate different inputs.\n\nThe network answered the four withheld triples correctly. Since it had already seen other relationships involving people in the same two closely matched trees, this result measures a narrow kind of generalization.\n\nImagine discovering two matching family positions under unfamiliar names. The relationship “has-aunt” would be easier to transfer if the learner already represented which family and generation the person belongs to. In the experiment, a person starts as a separate active input, with no explanation of where their name belongs. The middle-layer features help compress related cases into a shared description.\n\nSwitch the visual from the supplied names to the learned feature view and look for that reuse. The four hidden answers were held out as particular person–relationship combinations. Most of the ingredients were already present within the two training families. A stronger transfer test could hold out an entire new family with different relationships or test how the learner adapts when family structures stop matching.',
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
    text: 'A recurrent network uses the same transition again and again. Figure 5 draws three copies of that transition in a row, one for each time step. We can apply the chain rule to the resulting layered calculation if we save the intermediate outputs. The copies of each weight are tied together.\n\nThe paper averages their gradient contributions before applying one shared update. Summing them instead gives the gradient of the total loss with respect to the shared parameter, with a constant factor that can be absorbed into the learning rate for a fixed number of copies.\nAs a toy calculation, start with state 2 and multiply by a shared weight of 0.5 three times. The states are 1, 0.5 and 0.25. If the target is 1, the half-squared loss at the last state is 0.28125.\n\nEach copy of the weight contributes −0.375 to the derivative. The total derivative is −1.125, and the paper’s averaging rule would use −0.375 for the step. Earlier uses matter even though only the last state was scored.\n\nFor the middle use of the shared weight, the incoming state is one. A tiny increase in that copy raises the second state by the same tiny amount. The final multiplication by 0.5 cuts the effect in half.\n\nMultiplying that 0.5 sensitivity by the final loss slope of −0.75 gives −0.375 for this use. At the earliest use, the larger input of two is offset by two subsequent multiplications by 0.5. The last use has a smaller input but no later multipliers.\n\nWith multiple uses tied to the same number, changing that number changes all three paths at once. Compute each contribution with the other two temporarily held fixed, then combine them. Recycling the number at every time step is what makes a single set of weights govern a whole sequence.',
    after: 'The paper presents this mapping for a fixed unfolded history and notes the need to store it. It does not establish that very long sequences will train easily. The authors also distinguish this engineered learning procedure from a plausible account of learning in the brain.'
  },
]
