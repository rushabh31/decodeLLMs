export default [
  {
    heading: 'What is a training example at the outer level?',
    ref: '§2.1–2.2 · Figure 1 and Algorithm 1',
    page: 2,
    text: 'For the forecasting problem, one task is a particular sine curve. A task includes data and a way to score predictions. In control it also includes how the environment starts and changes after an action, plus the reward. MAML assumes related tasks are drawn from a task distribution and tries to learn one starting parameter vector that adapts across that distribution. The outer training set is a collection of tasks, even when each task itself contains only a few practice examples.\nFor every sampled task, start from the same weights θ. Compute an ordinary loss gradient on that task’s support examples and take one or more inner steps to get θ′ for the task. Score θ′ on fresh data from the same task. Average or sum these outer errors and update the original θ. A later task gets a fresh copy of the revised θ. Meta-test tasks are kept separate from meta-training tasks, and evaluation measures how well their adapted copies perform.'
  },
  {
    heading: 'What changes when you differentiate through the inner step?',
    ref: '§2.2–3.1 · Equation 1 and Algorithm 2',
    page: 3,
    text: 'An inner step subtracts α times the support gradient. The starting weights supply the point to update. They also determine the gradient used to adapt it. In one dimension, the outer gradient is the query loss slope at the adapted weights multiplied by 1 − α times the support loss curvature. For many parameters, the corresponding derivative is a matrix of second derivatives called the **Hessian**. The learning implementation only needs its product with a vector.\nIn the harbor toy, a change of 0.1 to the common start changes each forecast after adaptation by 0.075. This follows from the inner correction that closes 25% of the gap. At start 2 the two adapted forecasts are 2 and 2.5. The average slope of their squared query errors with respect to those adapted forecasts is −1.5. Multiply by 0.75 to get −1.125 for the slope with respect to the original start. First-order MAML would use −1.5 in this toy case. It still uses the gradient at the adapted weights and simply treats the inner step as a fixed shift when differentiating. Both use the loss after adaptation. The full method also differentiates through the inner gradient.'
  },
  {
    heading: 'What does the sine-wave trial actually test?',
    ref: '§5.1 · Figures 2–3 and Appendix C Table 2',
    page: 6,
    text: 'The paper varies both amplitude and phase of the sine wave, whereas the harbor example fixes the phase. Amplitude ranges from 0.1 to 5.0 and phase from 0 to π. The authors sample inputs from −5 to 5 and train a small neural network to predict the height. During meta-training, they evaluate an inner step using ten examples. At test time they also try five examples and multiple steps. They compare against pretraining one model across the tasks followed by ordinary fine-tuning, and include an oracle supplied with the actual amplitude and phase.\nExamples concentrated on one side of the input range test extrapolation. The adapted MAML model sometimes recovered the shape on the other side, as Figure 2 illustrates. Appendix C reports the following mean squared errors after adapting with five observations.',
    table: [
      ['Five-shot sine prediction', 'After 1 step', 'After 5 steps', 'After 10 steps'],
      ['Pretraining on all tasks then fine-tuning', '2.41', '2.23', '2.19'],
      ['Multi-task learning regularized toward mean weights', '2.91', '2.72', '2.71'],
      ['MAML', '0.67', '0.38', '0.35']
    ],
    after: 'The learned initialization still helped after additional steps even though meta-training optimized for one. Predicting a new curve unrelated to the training family would be a different test.'
  },
  {
    heading: 'How does fast adaptation show up in image recognition?',
    ref: '§5.2 · Table 1',
    page: 7,
    text: 'In five-way classification, every task presents five previously held-out classes. One-shot gives one labeled image per class and five-shot gives five. The classifier adapts its weights with cross-entropy on those labeled images and then predicts fresh images from the chosen classes. In Omniglot, MAML reports 98.7% and 99.9% for five-way one-shot and five-shot tasks. The paper cautions that earlier works could not all be run on the same train and test splits. The miniImageNet results below include 95% confidence intervals over tasks.',
    table: [
      ['miniImageNet model', 'Five-way one-shot', 'Five-way five-shot'],
      ['Fine-tuning baseline', '28.86 ± 0.54%', '49.79 ± 0.79%'],
      ['Matching Networks', '43.56 ± 0.84%', '55.31 ± 0.73%'],
      ['MAML, first-order approximation', '48.07 ± 1.75%', '63.15 ± 0.91%'],
      ['MAML, full gradient', '48.70 ± 1.84%', '63.11 ± 0.92%']
    ],
    after: 'Full and first-order MAML achieved similar estimates here. The authors report roughly a 33% speed-up in network computation when omitting the additional derivative pass. That trade-off depends on the application. Fractional differences in this table alone are little evidence that either variant is more accurate across tasks.'
  },
  {
    heading: 'What replaces the support examples for a controller?',
    ref: '§3.2 and §5.3 · Algorithm 3 and Figures 4–5',
    page: 8,
    text: 'A robot’s task might specify a direction or speed that is reflected in its reward. Roll out the starting policy on that task and use its observed rewards to estimate a policy gradient. Adapt the policy with that gradient, then collect **new rollouts from the adapted policy** to evaluate it and improve the shared start. Supervised learning can reuse the same support photos for multiple inner steps. The on-policy experiment collects fresh experience after each change to a policy.\nThe paper uses ordinary policy gradients for the inner update and trust-region policy optimization for the meta-update. It tests navigation to hidden targets and locomotion with different target directions or speeds. In the direction and speed tasks, one gradient step typically used 20 complete rollout trajectories, and the ant’s direction task used 40. The gains after two or three updates reflect rapid adaptation under a budget of dozens of complete trajectories. The approach still depends on the training tasks preparing the learner for feedback it will see later.'
  }
];
