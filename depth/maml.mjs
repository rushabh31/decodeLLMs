export default [
  {
    heading: 'What is a training example at the outer level?',
    ref: '§2.1–2.2 · Figure 1 and Algorithm 1',
    page: 2,
    text: "A thousand tide readings from one harbor can teach its curve very well. Ten readings in each of a hundred harbors teach what happens when the learner starts again in a new one. For MAML, a task includes a source of observations and a loss. For control, it also includes an environment and reward. Meta-training samples those tasks. Choose support readings and different query readings in each harbor. Let every task start at the same weight vector θ. Then take its own ordinary support-gradient step to θ′ and score that copy on query observations from its harbor.\n\nThe outer update changes θ to reduce the average query loss of those adapted copies. At meta-test the tasks themselves are new, and the model again adapts a fresh copy using the new task’s support. In the picture, the two dimensions represent an entire parameter setting, and separate paths start from the same point.",
    after:"Trace one branch from the common point. It evaluates how a given initialization adapts to that branch’s problem. Reusing the end of this path as the start of the next would instead test a sequence of transfers."
  },
  {
    heading: 'What changes when you differentiate through the inner step?',
    ref: '§2.2–3.1 · Equation 1 and Algorithm 2',
    page: 3,
    text: "Write the common starting amplitude s and the local practice reading r. The inner step sets the adapted peak to s + 0.25(r − s) = 0.75s + 0.25r. Increasing the start by 0.1 therefore changes each adapted forecast by 0.075. The step itself changes as the start changes.\nAt shared start 2, Harbor A’s adapted peak of 2 exactly matches its held-out peak and supplies zero derivative. Harbor B’s adapted peak 2.5 misses its held-out 4. For a squared miss its derivative with respect to the copy is 2 × (2.5 − 4) = −3. The average of the two task slopes is −1.5. Multiply by 0.75 to propagate that slope through the adaptation into the start, giving −1.125. If the inner step closed the full gap on both noiseless tasks, both adapted forecasts would be fixed at the practice targets and the derivatives reaching the start would vanish.\nAn inner gradient step with learning rate α contributes one minus the product of α and the support loss curvature, written 1 − αH in one dimension. In many dimensions this involves a Hessian–vector product. First-order MAML keeps the loss gradient at the adapted weights but omits the derivative of the inner gradient, giving −1.5 in our toy calculation.",
    after:'A smaller adjustment leaves more of the starting value in each forecast. Change the fraction from one quarter to one half and the derivative of the adapted peak with respect to the start falls from 0.75 to 0.5.'
  },
  {
    heading: 'What does the sine-wave trial actually test?',
    ref: '§5.1 · Figures 2–3 and Appendix C Table 2',
    page: 6,
    text: "A weak tide reading could come from a shallow wave or from a tall wave near a crossing. The paper varies amplitude from 0.1 to 5 and phase from 0 to π, sampling inputs between −5 and 5. The harbor illustration fixes phase for the arithmetic. During meta-training, a neural predictor practices adapting with ten examples. Tests also use five observations and multiple steps. The baselines include regular fine-tuning from pooled pretraining and an oracle given the hidden phase and amplitude. Figure 2 shows that even when all observations come from one side of the plot, the adapted MAML curve can follow the wave farther away.",
    table: [
      ['Five-shot sine prediction', 'After 1 step', 'After 5 steps', 'After 10 steps'],
      ['Pretraining on all tasks then fine-tuning', '2.41', '2.23', '2.19'],
      ['Multi-task learning regularized toward mean weights', '2.91', '2.72', '2.71'],
      ['MAML', '0.67', '0.38', '0.35']
    ],
    after: "In Appendix C, hold the observations at five. Raising the inner update count from one to five lowers MAML mean squared error from 0.67 to 0.38. Going to ten lowers it another 0.03. Those steps reuse the same measurements. The result describes extrapolating within the practiced sine-wave family."
  },
  {
    heading: 'How does fast adaptation show up in image recognition?',
    ref: '§5.2 · Table 1',
    page: 7,
    text: "Each five-way recognition episode has five classes withheld from meta-training, with either one or five labeled supports per class. The inner cross-entropy step increases the classifier’s support-label probabilities, and its performance on fresh images grades the adapted model. Omniglot reaches 98.7% for one shot and 99.9% for five, with caveats about different splits in prior work. On miniImageNet, the intervals over episodes accompany each estimate.",
    table: [
      ['miniImageNet model', 'Five-way one-shot', 'Five-way five-shot'],
      ['Fine-tuning baseline', '28.86 ± 0.54%', '49.79 ± 0.79%'],
      ['Matching Networks', '43.56 ± 0.84%', '55.31 ± 0.73%'],
      ['MAML, first-order approximation', '48.07 ± 1.75%', '63.15 ± 0.91%'],
      ['MAML, full gradient', '48.70 ± 1.84%', '63.11 ± 0.92%']
    ],
    after: "For full MAML on miniImageNet, using four additional labeled photos per class raises the estimate 14.41 percentage points. At one support per class, full and first-order estimates differ by 0.63 points. The paper reports about a 33% speed-up in network computation from omitting the additional derivative pass. The test variation matters if comparing the small score differences."
  },
  {
    heading: 'What replaces the support examples for a controller?',
    ref: '§3.2 and §5.3 · Algorithm 3 and Figures 4–5',
    page: 8,
    text: "A controller’s support data are trajectories. Sample its actions from the current policy, record states, choices and rewards, then estimate a policy gradient for the specified target speed or direction. After changing the policy, start fresh trials to learn what the changed decisions actually earn. A right turn in the old rollouts might never have visited the part of the course reached by the adapted policy. The paper uses ordinary policy gradients inside and a trust-region policy optimization update outside, limiting average changes in action distributions for the latter.\n\nMAML tests hidden-target navigation and locomotion with different speed and direction goals. A gradient step in the latter settings generally takes 20 full trajectories, and the ant direction setting takes 40. Two or three adaptation steps are few optimizer calls and still use many episodes of fresh experience.",
    after:"For the point moving to a target, the mean return moves from −40.41 to −11.68 after one update, a gain of 28.73 as the distance penalty shrinks. The cheetah uses a different reward definition. Read the update gains within the selected task."
  }
];
